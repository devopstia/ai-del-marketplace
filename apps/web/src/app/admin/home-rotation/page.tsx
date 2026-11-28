"use client";
import { useEffect, useMemo, useState } from "react";
import { Loader2, Pin, Plus, Shuffle, Trash2 } from "lucide-react";
import { api, errMsg } from "@/lib/api";
import { list, obj, toCourseCard } from "@/lib/normalize";
import { money } from "@/lib/format";
import type { CourseCard } from "@/lib/types";
import { useApi } from "@/lib/useApi";
import { PageHead } from "@/components/shell/AppShell";
import { Panel } from "@/components/dashboard/Panel";
import { EmptyNote, ErrorNote, PanelSkeleton } from "@/components/dashboard/States";
import { CourseCover } from "@/components/CourseCover";
import { CardPrice } from "@/components/CourseViews";
import { ComingSoonBadge } from "@/components/ComingSoon";
import { useToast } from "@/components/Toast";
import { useAuth } from "@/components/AuthProvider";

type Section = "hero" | "start" | "side";
interface Settings { enabled: boolean; intervals: Record<Section, number>; includeComingSoon: boolean; eligible: "all" | string[]; excluded: string[]; pins: { courseId: string; section: Section; until?: string | null }[]; freeSharePct: number }
interface AdminCourse { id: string; title: string; slug: string; level: string; priceCents: number; comingSoon: boolean; category: string | null }
interface Preview { hero: CourseCard[]; start: CourseCard[]; side: CourseCard[][] }
const SECTIONS: [Section, string, string][] = [
  ["hero", "Hero banner card", "The course card in the top banner"],
  ["start", "Start here: our pick", "The large course under Start here (beginner-friendly, published first)"],
  ["side", "Start here: two more", "The two smaller cards beside it"],
];

/**
 * Super Admin › Homepage rotation (owner 2026-11-28; docs/HOMEPAGE_ROTATION.md). Which courses the three featured
 * places rotate through, how fast, pins and the free/paid balance, with a live preview of unsaved settings. Every
 * change is validated and audited on the server.
 */
export default function HomeRotationAdmin() {
  const { me } = useAuth();
  const sup = !!me?.roles.includes("super_admin");
  const toast = useToast();
  const s = useApi(sup ? "/admin/home-rotation" : null, (r) => ({ settings: obj(r).settings as Settings, courses: list(obj(r).courses).map((x) => obj(x) as unknown as AdminCourse) }));
  const [d, setD] = useState<Settings | null>(null);
  const [busy, setBusy] = useState(false);
  const [preview, setPreview] = useState<Preview | null>(null);
  const [previewBusy, setPreviewBusy] = useState(false);
  const [previewErr, setPreviewErr] = useState<string | null>(null);
  // eslint-disable-next-line react-hooks/set-state-in-effect -- the form starts from the loaded settings
  useEffect(() => { if (s.data) setD(s.data.settings); }, [s.data]);
  const dirty = useMemo(() => !!d && !!s.data && JSON.stringify(d) !== JSON.stringify(s.data.settings), [d, s.data]);
  const courses = s.data?.courses ?? [];

  const runPreview = async (settings: Settings) => {
    setPreviewBusy(true); setPreviewErr(null);
    try {
      const r = obj(await api("/admin/home-rotation/preview", { method: "POST", body: { ...settings, seed: Math.floor(Math.random() * 2 ** 31) } }));
      setPreview({ hero: list(r.hero).map(toCourseCard), start: list(r.start).map(toCourseCard), side: list(r.side).map((p) => list(p).map(toCourseCard)) });
    } catch (e) { setPreviewErr(errMsg(e)); } finally { setPreviewBusy(false); }
  };
  // eslint-disable-next-line react-hooks/set-state-in-effect -- first preview once the settings arrive
  useEffect(() => { if (s.data) void runPreview(s.data.settings); }, [s.data]);

  if (!sup) return <><PageHead title="Homepage rotation" /><EmptyNote>Only a super admin can manage the homepage rotation.</EmptyNote></>;
  if (s.error && !d) return <><PageHead title="Homepage rotation" /><ErrorNote message={s.error} onRetry={s.reload} /></>;
  if (!d) return <><PageHead title="Homepage rotation" /><PanelSkeleton className="h-64" /></>;

  const save = async () => {
    setBusy(true);
    try {
      const saved = (await api("/admin/home-rotation", { method: "PUT", body: d })) as Settings;
      s.setData({ settings: saved, courses });
      toast("ok", "Saved. The homepage uses the new settings within a minute.");
    } catch (e) { toast("error", errMsg(e)); } finally { setBusy(false); }
  };
  const allEligible = d.eligible === "all";
  const isEligible = (id: string) => allEligible || (d.eligible as string[]).includes(id);
  const toggleEligible = (id: string) => {
    const cur = allEligible ? courses.map((c) => c.id) : [...(d.eligible as string[])];
    setD({ ...d, eligible: cur.includes(id) ? cur.filter((x) => x !== id) : [...cur, id] });
  };
  const toggleExcluded = (id: string) => setD({ ...d, excluded: d.excluded.includes(id) ? d.excluded.filter((x) => x !== id) : [...d.excluded, id] });
  const firstFree = courses.find((c) => !d.pins.some((p) => p.courseId === c.id));

  return (
    <>
      <PageHead title="Homepage rotation" sub="The homepage's featured course places cycle through the whole catalogue, so every course gets seen: free and paid, new and older, published and coming soon." />
      <div className="mb-4 flex flex-wrap items-center gap-3">
        <button type="button" className="btn btn-primary" onClick={save} disabled={!dirty || busy} data-testid="rot-save">{busy ? <Loader2 className="size-4 animate-spin" /> : null}Save changes</button>
        {dirty ? <button type="button" className="btn btn-outline" onClick={() => setD(s.data!.settings)}>Discard</button> : null}
        {dirty ? <span className="text-sm text-ink-2">Unsaved changes. The preview below already uses them.</span> : null}
      </div>
      <div className="grid gap-4 xl:grid-cols-2">
        <Panel title="Rotation" id="rot-main-h">
          <label className="flex items-center gap-3"><input type="checkbox" className="size-4 accent-violet" checked={d.enabled} onChange={(e) => setD({ ...d, enabled: e.target.checked })} data-testid="rot-enabled" /><span><span className="font-bold">Rotate the featured courses</span><span className="block text-sm text-ink-2">Off: one fixed selection, no automatic changes.</span></span></label>
          <label className="mt-3 flex items-center gap-3"><input type="checkbox" className="size-4 accent-violet" checked={d.includeComingSoon} onChange={(e) => setD({ ...d, includeComingSoon: e.target.checked })} data-testid="rot-coming-soon" /><span><span className="font-bold">Include Coming soon courses</span><span className="block text-sm text-ink-2">They keep their label and can never be bought from these cards.</span></span></label>
          <div className="mt-4">
            <label className="label" htmlFor="rot-free">Free courses in the banner and side cards: {d.freeSharePct}%</label>
            <input id="rot-free" type="range" min={0} max={100} step={10} className="w-full accent-violet" value={d.freeSharePct} onChange={(e) => setD({ ...d, freeSharePct: Number(e.target.value) })} />
            <p className="mt-1 text-xs text-muted">“Our pick to start with” always prefers beginner-friendly courses people can start today.</p>
          </div>
        </Panel>
        <Panel title="How often each place changes" id="rot-int-h">
          <ul className="divide-y divide-line">
            {SECTIONS.map(([k, name, help]) => (
              <li key={k} className="flex flex-wrap items-center justify-between gap-3 py-2.5">
                <span className="min-w-0"><span className="font-bold">{name}</span><span className="block text-xs text-muted">{help}</span></span>
                <label className="flex items-center gap-2 text-sm text-ink-2">Every<input type="number" min={4} max={120} className="field !w-20" value={d.intervals[k]} onChange={(e) => setD({ ...d, intervals: { ...d.intervals, [k]: Number(e.target.value) } })} aria-label={`${name}: seconds between changes`} />seconds</label>
              </li>
            ))}
          </ul>
        </Panel>
        <Panel title="Pinned courses" id="rot-pins-h">
          <p className="mb-3 text-sm text-ink-2">A pinned course is shown first in its place, until the date you choose (or until you unpin it).</p>
          {d.pins.length ? (
            <ul className="divide-y divide-line">
              {d.pins.map((p, i) => (
                <li key={i} className="grid gap-2 py-2.5 sm:grid-cols-[1fr_auto_auto_auto] sm:items-center">
                  <select className="field" value={p.courseId} aria-label="Pinned course" onChange={(e) => setD({ ...d, pins: d.pins.map((x, j) => (j === i ? { ...x, courseId: e.target.value } : x)) })}>
                    {courses.map((c) => <option key={c.id} value={c.id}>{c.title}</option>)}
                  </select>
                  <select className="field" value={p.section} aria-label="Place" onChange={(e) => setD({ ...d, pins: d.pins.map((x, j) => (j === i ? { ...x, section: e.target.value as Section } : x)) })}>
                    {SECTIONS.map(([k, name]) => <option key={k} value={k}>{name}</option>)}
                  </select>
                  <input type="date" className="field" aria-label="Pinned until" value={p.until ? p.until.slice(0, 10) : ""} onChange={(e) => setD({ ...d, pins: d.pins.map((x, j) => (j === i ? { ...x, until: e.target.value ? new Date(`${e.target.value}T23:59:59Z`).toISOString() : null } : x)) })} />
                  <button type="button" className="btn btn-ghost btn-sm" onClick={() => setD({ ...d, pins: d.pins.filter((_, j) => j !== i) })} aria-label="Unpin"><Trash2 className="size-4" /></button>
                </li>
              ))}
            </ul>
          ) : <EmptyNote>No pinned courses: every place rotates freely.</EmptyNote>}
          {firstFree && d.pins.length < 12 ? <button type="button" className="btn btn-outline btn-sm mt-3" onClick={() => setD({ ...d, pins: [...d.pins, { courseId: firstFree.id, section: "hero", until: null }] })}><Plus className="size-4" />Pin a course</button> : null}
        </Panel>
        <Panel title="Courses in the rotation" id="rot-courses-h">
          <label className="mb-3 flex items-center gap-3"><input type="checkbox" className="size-4 accent-violet" checked={allEligible} onChange={(e) => setD({ ...d, eligible: e.target.checked ? "all" : courses.map((c) => c.id) })} data-testid="rot-all" /><span><span className="font-bold">Every listed course, automatically</span><span className="block text-sm text-ink-2">New courses join on their own. Untick to choose by hand.</span></span></label>
          <ul className="max-h-80 divide-y divide-line overflow-y-auto">
            {courses.map((c) => (
              <li key={c.id} className="flex flex-wrap items-center justify-between gap-2 py-2">
                <label className="flex min-w-0 items-center gap-3"><input type="checkbox" className="size-4 accent-violet" disabled={allEligible} checked={isEligible(c.id) && !d.excluded.includes(c.id)} onChange={() => (allEligible ? toggleExcluded(c.id) : toggleEligible(c.id))} /><span className="min-w-0"><span className="block truncate font-bold">{c.title}</span><span className="text-xs text-muted">{c.comingSoon ? "Coming soon" : "Published"} · {c.priceCents ? money(c.priceCents) : "Free"} · {c.level}{c.category ? ` · ${c.category}` : ""}</span></span></label>
                <button type="button" className={`btn btn-sm ${d.excluded.includes(c.id) ? "btn-outline" : "btn-ghost"}`} onClick={() => toggleExcluded(c.id)}>{d.excluded.includes(c.id) ? "Excluded: include" : "Exclude"}</button>
              </li>
            ))}
          </ul>
        </Panel>
      </div>

      <Panel title="Preview" id="rot-preview-h" className="mt-4" actions={<button type="button" className="btn btn-outline btn-sm" onClick={() => runPreview(d)} disabled={previewBusy} data-testid="rot-preview"><Shuffle className="size-4" />Another visitor</button>}>
        <p className="mb-3 text-sm text-ink-2">What one visitor would see with these settings (saved or not). Each place shows its first course, then cycles through the rest.</p>
        {previewErr ? <ErrorNote message={previewErr} onRetry={() => runPreview(d)} /> : !preview ? <PanelSkeleton className="h-40" /> : (
          <div className="grid gap-4 lg:grid-cols-3">
            <PreviewColumn title="Hero banner card" items={preview.hero} pinned={d.pins.filter((p) => p.section === "hero").map((p) => p.courseId)} />
            <PreviewColumn title="Start here: our pick" items={preview.start} pinned={d.pins.filter((p) => p.section === "start").map((p) => p.courseId)} />
            <PreviewColumn title="Start here: two more (pairs)" items={preview.side.flat()} pairs pinned={d.pins.filter((p) => p.section === "side").map((p) => p.courseId)} />
          </div>
        )}
      </Panel>
    </>
  );
}

function PreviewColumn({ title, items, pinned, pairs = false }: { title: string; items: CourseCard[]; pinned: string[]; pairs?: boolean }) {
  return (
    <div className="min-w-0">
      <h3 className="mb-2 font-display font-bold">{title}</h3>
      {items.length ? (
        <ol className="grid gap-2">
          {items.map((c, i) => (
            <li key={c.slug} className={`flex items-center gap-3 rounded-tile border border-line p-2 ${pairs && i % 2 === 1 ? "-mt-1" : ""}`}>
              <CourseCover slug={c.slug} title={c.title} thumbnailUrl={c.thumbnailUrl} size="sm" showTitle={false} className="!w-20 shrink-0 !rounded-md" />
              <span className="min-w-0">
                <span className="line-clamp-2 text-sm font-bold leading-snug">{c.title}</span>
                <span className="mt-0.5 flex flex-wrap items-center gap-2 text-xs">{c.comingSoon ? <ComingSoonBadge /> : null}<CardPrice c={c} className="text-sm" />{pinned.includes(c.id ?? "") ? <span className="inline-flex items-center gap-1 text-violet"><Pin className="size-3" />Pinned</span> : null}</span>
              </span>
            </li>
          ))}
        </ol>
      ) : <EmptyNote>No course for this place with these settings.</EmptyNote>}
    </div>
  );
}
