"use client";
import { Suspense, useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { ArrowDown, ArrowUp, GripVertical, Loader2, Plus, RotateCcw, Trash2 } from "lucide-react";
import { api, errMsg } from "@/lib/api";
import { list, obj, toRelatedCourse } from "@/lib/normalize";
import { compact, moneyExact } from "@/lib/format";
import { REC_LABELS } from "@/lib/recommendations";
import type { RelatedCourse } from "@/lib/types";
import { useApi } from "@/lib/useApi";
import { PageHead } from "@/components/shell/AppShell";
import { KpiStrip, type Kpi } from "@/components/dashboard/KpiStrip";
import { Panel } from "@/components/dashboard/Panel";
import { RangePicker } from "@/components/dashboard/RangePicker";
import { useRangeParam } from "@/components/dashboard/useRangeParam";
import { TimeChart } from "@/components/dashboard/TimeChart";
import { BarList } from "@/components/dashboard/BarList";
import { DataTable } from "@/components/dashboard/DataTable";
import { EmptyNote, ErrorNote, PanelSkeleton } from "@/components/dashboard/States";
import { CourseCover } from "@/components/CourseCover";
import { Price } from "@/components/CourseViews";
import { useToast } from "@/components/Toast";
import { useAuth } from "@/components/AuthProvider";

type Loc = "course" | "cart" | "confirmation" | "student" | "completion" | "module";
const LOCS: [Loc, string, string][] = [
  ["course", "Course page", "You may also like"],
  ["cart", "Shopping cart", "Complement your learning"],
  ["confirmation", "Purchase confirmation", "Continue your learning journey"],
  ["student", "Student Studio", "Recommended for you"],
  ["completion", "Course completion", "What to learn next"],
  ["module", "After a module from another course", "Explore this topic further"],
];
interface Settings { enabled: boolean; automatic: boolean; minScore: number; attributionDays: number; excluded: string[]; locations: Record<Loc, { enabled: boolean; max: number }> }
interface AdminCourse { id: string; slug: string; title: string; status: string; manual: number }
const TABS = [["performance", "Performance"], ["relations", "Relations"], ["preview", "Preview"], ["settings", "Settings"]] as const;
type Tab = (typeof TABS)[number][0];

/**
 * Super Admin › Course Recommendations (owner 2026-11-28; docs/COURSE_PLATFORM_REFERENCE.md › Recommendations).
 * Performance (real events only), relations for any course (manual first, then automatic), a preview of what a visitor
 * sees and why, and the switches. Every change is audited on the server.
 */
function RecommendationsAdmin() {
  const sp = useSearchParams(), router = useRouter(), path = usePathname();
  const tab = (TABS.find(([k]) => k === sp.get("tab"))?.[0] ?? "performance") as Tab;
  const courseParam = sp.get("course") ?? "";
  const go = (t: Tab, course?: string) => router.replace(`${path}?${new URLSearchParams({ tab: t, ...(course ? { course } : courseParam ? { course: courseParam } : {}) })}`, { scroll: false });
  const { me } = useAuth();
  const sup = !!me?.roles.includes("super_admin");
  const courses = useApi(sup ? "/admin/recommendations/courses" : null, (r) => list(r, "items").map((x) => obj(x) as unknown as AdminCourse));
  if (!sup) return <><PageHead title="Course Recommendations" /><EmptyNote>Only a super admin can manage course recommendations.</EmptyNote></>;
  return (
    <>
      <PageHead title="Course Recommendations" sub="Which courses each course leads to, where they appear, and whether students follow them." />
      <div role="tablist" aria-label="Course recommendations" className="-mt-2 mb-5 flex gap-1 overflow-x-auto border-b border-line">
        {TABS.map(([k, l]) => (
          <button key={k} role="tab" type="button" aria-selected={tab === k} onClick={() => go(k)} data-testid={`rec-tab-${k}`}
            className={`-mb-px whitespace-nowrap border-b-2 px-4 py-2.5 text-sm font-bold ${tab === k ? "border-violet text-ink" : "border-transparent text-muted hover:text-ink"}`}>{l}</button>
        ))}
      </div>
      {tab === "performance" ? <Performance /> : null}
      {tab === "relations" || tab === "preview" ? (
        <CoursePicker courses={courses.data ?? []} value={courseParam} onChange={(id) => go(tab, id)} />
      ) : null}
      {tab === "relations" ? (courseParam ? <Relations key={courseParam} courseId={courseParam} onPreview={() => go("preview")} /> : <EmptyNote>Choose a course to manage the courses it recommends.</EmptyNote>) : null}
      {tab === "preview" ? (courseParam ? <Preview key={courseParam} courseId={courseParam} /> : <EmptyNote>Choose a course to see what visitors are recommended, and why.</EmptyNote>) : null}
      {tab === "settings" ? <SettingsTab courses={courses.data ?? []} /> : null}
    </>
  );
}

function CoursePicker({ courses, value, onChange }: { courses: AdminCourse[]; value: string; onChange: (id: string) => void }) {
  return (
    <div className="mb-5 max-w-xl">
      <label className="label" htmlFor="rec-course">Course</label>
      <select id="rec-course" className="field" value={value} onChange={(e) => onChange(e.target.value)}>
        <option value="">Choose a course</option>
        {courses.map((c) => <option key={c.id} value={c.id}>{c.title}{c.status !== "published" ? ` (${c.status})` : ""}{c.manual ? ` · ${c.manual} set` : ""}</option>)}
      </select>
    </div>
  );
}

// ---------------- Performance ----------------
interface Totals { impressions: number; clicks: number; addToCart: number; purchases: number; revenueCents: number; enrollments: number }
interface Perf {
  currency: string; totals: Totals; previous: Totals;
  series: { date: string; impressions: number; clicks: number; purchases: number }[];
  byLocation: ({ location: Loc } & Omit<Totals, "enrollments">)[];
  byCourse: { courseId: string; title: string; impressions: number; clicks: number; purchases: number; revenueCents: number }[];
  byRelation: { from: string; to: string; impressions: number; clicks: number; purchases: number; revenueCents: number }[];
}
const ctr = (c: number, i: number) => (i ? `${((c / i) * 100).toFixed(1)}%` : "—");

function Performance() {
  const [range, setRange, qs] = useRangeParam();
  const p = useApi(`/admin/recommendations/performance?${qs}`, (r) => r as Perf);
  const d = p.data;
  const kpis: Kpi[] = d ? [
    { label: "Impressions", value: compact(d.totals.impressions), current: d.totals.impressions, previous: d.previous.impressions },
    { label: "Clicks", value: compact(d.totals.clicks), current: d.totals.clicks, previous: d.previous.clicks, note: `CTR ${ctr(d.totals.clicks, d.totals.impressions)}` },
    { label: "Added to cart", value: compact(d.totals.addToCart), current: d.totals.addToCart, previous: d.previous.addToCart },
    { label: "Purchases", value: compact(d.totals.purchases), current: d.totals.purchases, previous: d.previous.purchases, note: "credited to a click" },
    { label: "Revenue from recommendations", value: moneyExact(d.totals.revenueCents, d.currency), current: d.totals.revenueCents, previous: d.previous.revenueCents },
    { label: "Enrolments", value: compact(d.totals.enrollments), current: d.totals.enrollments, previous: d.previous.enrollments, note: "after a click" },
  ] : [];
  const none = d && !d.totals.impressions && !d.totals.clicks;
  return (
    <>
      <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
        <RangePicker value={range} onChange={setRange} />
        <p className="text-sm text-muted">Revenue is the paid price of order lines credited to a recommendation click. Finance figures are not changed by it.</p>
      </div>
      {p.error && !d ? <ErrorNote message={p.error} onRetry={p.reload} /> : null}
      {d ? <KpiStrip items={kpis} /> : !p.error ? <PanelSkeleton className="h-24" /> : null}
      {none ? <div className="mt-4"><EmptyNote>No recommendation activity in this period yet. Figures appear as visitors see and click recommendations.</EmptyNote></div> : null}
      {d && !none ? (
        <>
          <div className="mt-4 grid items-start gap-4 xl:grid-cols-[minmax(0,1.6fr)_minmax(0,1fr)]">
            <Panel title="Impressions and clicks" id="rec-series-h">
              <p className="mb-1 flex gap-4 text-xs text-muted"><span className="inline-flex items-center gap-1.5"><span className="h-0.5 w-3 rounded bg-violet" />Impressions</span><span className="inline-flex items-center gap-1.5"><span className="h-0.5 w-3 rounded bg-cyan" />Clicks</span></p>
              <TimeChart points={d.series.map((s) => ({ date: s.date, a: s.impressions, b: s.clicks }))} labelA="Impressions" labelB="Clicks" format={(v) => compact(v)} ariaLabel="Recommendation impressions and clicks per day" />
            </Panel>
            <Panel title="By place" id="rec-loc-h">
              <p className="mb-2 text-xs text-muted">Times seen, with the share that was clicked.</p>
              <BarList items={d.byLocation.filter((l) => l.impressions || l.clicks).map((l) => ({ key: l.location, label: `${LOCS.find((x) => x[0] === l.location)?.[1] ?? l.location} · ${compact(l.clicks)} ${l.clicks === 1 ? "click" : "clicks"} (CTR ${ctr(l.clicks, l.impressions)})`, value: l.impressions }))} format={(v) => compact(v)} />
            </Panel>
          </div>
          <div className="mt-4 grid items-start gap-4 xl:grid-cols-2">
            <Panel title="Recommended courses" id="rec-course-h">
              <DataTable label="Recommended courses" minWidth={560} rows={d.byCourse} rowKey={(r) => r.courseId} initialSort={{ key: "clicks", dir: -1 }}
                columns={[
                  { key: "title", label: "Course", sort: (r) => r.title, render: (r) => <span className="font-bold">{r.title}</span> },
                  { key: "impressions", label: "Seen", num: true, sort: (r) => r.impressions, render: (r) => compact(r.impressions) },
                  { key: "clicks", label: "Clicks", num: true, sort: (r) => r.clicks, render: (r) => compact(r.clicks) },
                  { key: "ctr", label: "CTR", num: true, sort: (r) => (r.impressions ? r.clicks / r.impressions : 0), render: (r) => ctr(r.clicks, r.impressions) },
                  { key: "purchases", label: "Bought", num: true, sort: (r) => r.purchases, render: (r) => compact(r.purchases) },
                ]} />
            </Panel>
            <Panel title="Best course relationships" id="rec-rel-h">
              <DataTable label="Course relationships" minWidth={560} rows={d.byRelation} rowKey={(r) => `${r.from}>${r.to}`} initialSort={{ key: "purchases", dir: -1 }}
                columns={[
                  { key: "pair", label: "From → to", sort: (r) => r.from, render: (r) => <span><span className="text-ink-2">{r.from}</span> → <span className="font-bold">{r.to}</span></span> },
                  { key: "clicks", label: "Clicks", num: true, sort: (r) => r.clicks, render: (r) => compact(r.clicks) },
                  { key: "purchases", label: "Bought", num: true, sort: (r) => r.purchases, render: (r) => compact(r.purchases) },
                  { key: "revenue", label: "Revenue", num: true, sort: (r) => r.revenueCents, render: (r) => moneyExact(r.revenueCents, d.currency) },
                ]} />
            </Panel>
          </div>
        </>
      ) : null}
    </>
  );
}

// ---------------- Relations ----------------
interface RelItem { courseId: string; slug: string; title: string; status: string; label: string; reason: string }

function Relations({ courseId, onPreview }: { courseId: string; onPreview: () => void }) {
  const toast = useToast();
  const [items, setItems] = useState<RelItem[] | null>(null);
  const [candidates, setCandidates] = useState<{ id: string; title: string }[]>([]);
  const [title, setTitle] = useState("");
  const [pick, setPick] = useState("");
  const [drag, setDrag] = useState<number | null>(null);
  const [saving, setSaving] = useState(false);
  useEffect(() => {
    api(`/admin/courses/${courseId}/recommendations`).then((r) => {
      const o = obj(r);
      setTitle(String(obj(o.course).title ?? ""));
      setItems(list(r, "items").map((x) => obj(x) as unknown as RelItem));
      setCandidates(list(o, "candidates").map((x) => { const c = obj(x); return { id: String(c.id), title: String(c.title) }; }));
    }).catch((e) => { toast("error", errMsg(e)); setItems([]); });
  }, [courseId, toast]);
  if (!items) return <PanelSkeleton className="h-48" />;
  const available = candidates.filter((c) => c.id !== courseId && !items.some((i) => i.courseId === c.id));
  const moveTo = (from: number, to: number) => setItems((cur) => { if (!cur || to < 0 || to >= cur.length) return cur; const n = [...cur]; const [x] = n.splice(from, 1); n.splice(to, 0, x!); return n; });
  const patch = (id: string, p: Partial<RelItem>) => setItems(items.map((x) => (x.courseId === id ? { ...x, ...p } : x)));
  const save = async () => {
    setSaving(true);
    try {
      await api(`/admin/courses/${courseId}/recommendations`, { method: "PUT", body: { items: items.map((i) => ({ courseId: i.courseId, label: i.label, ...(i.reason.trim() ? { reason: i.reason.trim() } : {}) })) } });
      toast("ok", "Recommendations saved. They show at once.");
    } catch (e) { toast("error", errMsg(e)); } finally { setSaving(false); }
  };
  return (
    <Panel title={`Recommended from “${title}”`} id="rec-rel-edit-h" actions={<button type="button" className="link text-sm" onClick={onPreview}>Preview</button>}>
      <p className="mb-4 max-w-3xl text-sm text-ink-2">These courses come first, in this order, with their label on the card. Matching courses found automatically follow, up to each place&rsquo;s maximum. Drag a row (or use the arrows) to reorder.</p>
      {items.length ? (
        <ol className="space-y-3" data-testid="rec-relations">
          {items.map((it, i) => (
            <li key={it.courseId} draggable onDragStart={() => setDrag(i)} onDragOver={(e) => e.preventDefault()} onDrop={() => { if (drag !== null) moveTo(drag, i); setDrag(null); }}
              className={`rounded-tile border bg-surface p-3 ${drag === i ? "border-violet" : "border-line"}`}>
              <div className="flex items-center gap-2">
                <GripVertical className="size-4 shrink-0 cursor-grab text-muted" aria-hidden="true" />
                <span className="w-6 shrink-0 text-sm font-bold tabular-nums text-muted">{i + 1}</span>
                <span className="min-w-0 flex-1 font-bold text-ink">{it.title}{it.status !== "published" ? <span className="ml-2 text-xs font-normal text-muted">(not published: hidden)</span> : null}</span>
                <button type="button" className="btn btn-ghost btn-sm" aria-label={`Move ${it.title} up`} disabled={i === 0} onClick={() => moveTo(i, i - 1)}><ArrowUp className="size-4" /></button>
                <button type="button" className="btn btn-ghost btn-sm" aria-label={`Move ${it.title} down`} disabled={i === items.length - 1} onClick={() => moveTo(i, i + 1)}><ArrowDown className="size-4" /></button>
                <button type="button" className="btn btn-ghost btn-sm" aria-label={`Remove ${it.title}`} onClick={() => setItems(items.filter((x) => x.courseId !== it.courseId))}><Trash2 className="size-4" /></button>
              </div>
              <div className="mt-2 grid gap-2 sm:grid-cols-[14rem_1fr]">
                <div>
                  <label className="sr-only" htmlFor={`l-${it.courseId}`}>How it connects</label>
                  <select id={`l-${it.courseId}`} className="field" value={it.label} onChange={(e) => patch(it.courseId, { label: e.target.value })}>
                    {REC_LABELS.map((l) => <option key={l.key} value={l.key}>{l.key ? l.text : "Label: automatic"}</option>)}
                  </select>
                </div>
                <div>
                  <label className="sr-only" htmlFor={`r-${it.courseId}`}>Why (optional, shown on the card)</label>
                  <input id={`r-${it.courseId}`} className="field" maxLength={200} value={it.reason} placeholder="Optional: why take it next" onChange={(e) => patch(it.courseId, { reason: e.target.value })} />
                </div>
              </div>
            </li>
          ))}
        </ol>
      ) : <p className="text-sm text-muted">No courses set by hand: only automatic matches are shown.</p>}
      <div className="mt-4 flex flex-wrap items-end gap-2">
        <div className="min-w-0 flex-1">
          <label className="label" htmlFor="rec-add">Add a published course</label>
          <select id="rec-add" className="field" value={pick} onChange={(e) => setPick(e.target.value)} disabled={items.length >= 6 || !available.length}>
            <option value="">{available.length ? "Choose a course" : "No other published courses"}</option>
            {available.map((c) => <option key={c.id} value={c.id}>{c.title}</option>)}
          </select>
        </div>
        <button type="button" className="btn btn-outline" disabled={!pick || items.length >= 6} onClick={() => { const c = candidates.find((x) => x.id === pick); if (c) setItems([...items, { courseId: c.id, slug: "", title: c.title, status: "published", label: "", reason: "" }]); setPick(""); }}><Plus className="size-4" />Add</button>
        <button type="button" className="btn btn-primary" onClick={save} disabled={saving} data-testid="rec-save">{saving ? <Loader2 className="size-4 animate-spin" /> : null}Save</button>
      </div>
    </Panel>
  );
}

// ---------------- Preview ----------------
interface Candidate { courseId: string; title: string; score: number; labelText: string; reasons: string[]; manual: boolean; excluded: boolean; shown: boolean }

function Preview({ courseId }: { courseId: string }) {
  const p = useApi(`/admin/recommendations/preview/${courseId}`, (r) => { const o = obj(r); return { published: o.published === true, minScore: Number(obj(o.settings).minScore ?? 0), items: list(o, "items").map(toRelatedCourse), candidates: list(o, "candidates").map((x) => obj(x) as unknown as Candidate) }; });
  const d = p.data;
  if (p.error && !d) return <ErrorNote message={p.error} onRetry={p.reload} />;
  if (!d) return <PanelSkeleton className="h-64" />;
  if (!d.published) return <EmptyNote>This course isn&rsquo;t published, so it has no public page and no recommendations yet.</EmptyNote>;
  return (
    <div className="grid gap-4">
      <Panel title="What a visitor sees on the course page" id="rec-prev-h">
        {d.items.length ? (
          <ul className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
            {d.items.map((r: RelatedCourse) => (
              <li key={r.id} className="min-w-0">
                <p className="mb-2 text-[0.82rem] font-bold text-violet">{r.labelText}{r.relation === "manual" ? <span className="ml-2 font-normal text-muted">set by hand</span> : null}</p>
                <div className="overflow-hidden rounded-tile border border-line bg-surface">
                  <CourseCover slug={r.slug} title={r.title} thumbnailUrl={r.coverUrl} className="!rounded-none" />
                  <div className="p-3"><Link href={`/courses/${r.slug}`} className="line-clamp-2 font-bold hover:text-violet">{r.title}</Link><div className="mt-1"><Price cents={r.priceCents} listCents={r.listPriceCents} currency={r.currency} /></div></div>
                </div>
              </li>
            ))}
          </ul>
        ) : <EmptyNote>Nothing is relevant enough, so the section is hidden on this course&rsquo;s page.</EmptyNote>}
      </Panel>
      <Panel title="How every course scores" id="rec-score-h">
        <p className="mb-3 text-sm text-ink-2">Automatic matches need a score of at least {d.minScore}. Courses set by hand always come first.</p>
        <DataTable label="Candidate courses" minWidth={640} rows={d.candidates} rowKey={(r) => r.courseId}
          columns={[
            { key: "title", label: "Course", sort: (r) => r.title, render: (r) => <span className="font-bold">{r.title}</span> },
            { key: "score", label: "Score", num: true, sort: (r) => r.score, render: (r) => r.score },
            { key: "label", label: "Label", render: (r) => r.labelText },
            { key: "why", label: "Why", render: (r) => <span className="text-sm text-ink-2">{r.reasons.join("; ") || "—"}</span> },
            { key: "state", label: "Shown", render: (r) => (r.excluded ? "Excluded" : r.shown ? (r.manual ? "Yes, set by hand" : "Yes") : r.manual ? "Set by hand" : "No") },
          ]} />
      </Panel>
    </div>
  );
}

// ---------------- Settings ----------------
function SettingsTab({ courses }: { courses: AdminCourse[] }) {
  const toast = useToast();
  const s = useApi("/admin/recommendations", (r) => obj(r).settings as Settings);
  const [d, setD] = useState<Settings | null>(null);
  const [busy, setBusy] = useState<"save" | "restore" | null>(null);
  // eslint-disable-next-line react-hooks/set-state-in-effect -- the form starts from the loaded settings
  useEffect(() => { if (s.data) setD(s.data); }, [s.data]);
  const dirty = useMemo(() => !!d && !!s.data && JSON.stringify(d) !== JSON.stringify(s.data), [d, s.data]);
  if (s.error && !d) return <ErrorNote message={s.error} onRetry={s.reload} />;
  if (!d) return <PanelSkeleton className="h-64" />;
  const save = async () => {
    setBusy("save");
    try { s.setData((await api("/admin/recommendations", { method: "PUT", body: d })) as Settings); toast("ok", "Saved. Recommendations update at once."); } catch (e) { toast("error", errMsg(e)); } finally { setBusy(null); }
  };
  const restore = async () => {
    setBusy("restore");
    try { s.setData((await api("/admin/recommendations/restore-defaults", { method: "POST", body: {} })) as Settings); toast("ok", "Default settings restored."); } catch (e) { toast("error", errMsg(e)); } finally { setBusy(null); }
  };
  const published = courses.filter((c) => c.status === "published");
  return (
    <div className="grid gap-4 xl:grid-cols-2">
      <Panel title="Recommendations" id="rec-set-h">
        <label className="flex items-center gap-3"><input type="checkbox" className="size-4 accent-violet" checked={d.enabled} onChange={(e) => setD({ ...d, enabled: e.target.checked })} data-testid="rec-enabled" /><span className="font-bold">Show recommendations</span></label>
        <label className="mt-3 flex items-center gap-3"><input type="checkbox" className="size-4 accent-violet" checked={d.automatic} onChange={(e) => setD({ ...d, automatic: e.target.checked })} /><span><span className="font-bold">Add automatic matches</span><span className="block text-sm text-ink-2">After the courses set by hand, from category, topics, level and career paths.</span></span></label>
        <div className="mt-4 grid gap-3 sm:grid-cols-2">
          <div><label className="label" htmlFor="rec-min">Minimum match score</label><input id="rec-min" type="number" min={1} max={30} className="field" value={d.minScore} onChange={(e) => setD({ ...d, minScore: Number(e.target.value) })} /><p className="mt-1 text-xs text-muted">Higher = fewer, closer matches.</p></div>
          <div><label className="label" htmlFor="rec-days">Credit a purchase to a click within</label><div className="flex items-center gap-2"><input id="rec-days" type="number" min={1} max={30} className="field" value={d.attributionDays} onChange={(e) => setD({ ...d, attributionDays: Number(e.target.value) })} /><span className="text-sm text-ink-2">days</span></div></div>
        </div>
      </Panel>
      <Panel title="Where they appear" id="rec-places-h">
        <ul className="divide-y divide-line">
          {LOCS.map(([k, name, heading]) => (
            <li key={k} className="flex flex-wrap items-center justify-between gap-3 py-2.5">
              <label className="flex min-w-0 items-center gap-3"><input type="checkbox" className="size-4 accent-violet" checked={d.locations[k].enabled} onChange={(e) => setD({ ...d, locations: { ...d.locations, [k]: { ...d.locations[k], enabled: e.target.checked } } })} /><span className="min-w-0"><span className="font-bold">{name}</span><span className="block text-xs text-muted">“{heading}”</span></span></label>
              <label className="flex items-center gap-2 text-sm text-ink-2">Up to<select className="field !w-auto" value={d.locations[k].max} onChange={(e) => setD({ ...d, locations: { ...d.locations, [k]: { ...d.locations[k], max: Number(e.target.value) } } })} aria-label={`Maximum on ${name}`}>{[1, 2, 3, 4, 5, 6].map((n) => <option key={n} value={n}>{n}</option>)}</select></label>
            </li>
          ))}
        </ul>
      </Panel>
      <Panel title="Never recommend" id="rec-excl-h">
        <p className="mb-3 text-sm text-ink-2">Excluded courses still sell normally; they are only left out of recommendations.</p>
        {published.length ? (
          <ul className="grid gap-2 sm:grid-cols-2">
            {published.map((c) => (
              <li key={c.id}><label className="flex items-start gap-2 text-sm"><input type="checkbox" className="mt-0.5 size-4 accent-violet" checked={d.excluded.includes(c.id)} onChange={(e) => setD({ ...d, excluded: e.target.checked ? [...d.excluded, c.id] : d.excluded.filter((x) => x !== c.id) })} /><span>{c.title}</span></label></li>
            ))}
          </ul>
        ) : <p className="text-sm text-muted">No published courses yet.</p>}
      </Panel>
      <div className="flex flex-wrap items-start gap-2 xl:col-span-2">
        <button type="button" className="btn btn-primary" disabled={!dirty || !!busy} onClick={save} data-testid="rec-settings-save">{busy === "save" ? <Loader2 className="size-4 animate-spin" /> : null}Save settings</button>
        <button type="button" className="btn btn-outline" disabled={!!busy} onClick={restore}>{busy === "restore" ? <Loader2 className="size-4 animate-spin" /> : <RotateCcw className="size-4" />}Restore defaults</button>
      </div>
    </div>
  );
}

export default function Page() {
  return <Suspense><RecommendationsAdmin /></Suspense>;
}
