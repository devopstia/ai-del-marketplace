"use client";
import { useEffect, useState } from "react";
import { BellRing, CircleDashed, Loader2, Rocket, Undo2 } from "lucide-react";
import { api, errMsg } from "@/lib/api";
import { obj } from "@/lib/normalize";
import { useApi } from "@/lib/useApi";
import { useToast } from "@/components/Toast";

type Roadmap = { module: string; lessons: string[] }[];
interface SoonState { comingSoon: boolean; roadmap: Roadmap; waitlist: { confirmed: number; pending: number; stopped: number; notified: number } }

const toState = (r: unknown): SoonState => {
  const o = obj(r);
  const w = obj(o.waitlist);
  return {
    comingSoon: o.comingSoon === true,
    roadmap: (Array.isArray(o.roadmap) ? o.roadmap : []).map((m) => ({ module: String(obj(m).module ?? ""), lessons: (Array.isArray(obj(m).lessons) ? (obj(m).lessons as unknown[]) : []).map(String) })),
    waitlist: { confirmed: Number(w.confirmed ?? 0), pending: Number(w.pending ?? 0), stopped: Number(w.stopped ?? 0), notified: Number(w.notified ?? 0) },
  };
};
/** The roadmap as plain text: "# Module" lines, then one lesson title per line. */
const toText = (r: Roadmap) => r.map((m) => [`# ${m.module}`, ...m.lessons].join("\n")).join("\n\n");
const fromText = (t: string): Roadmap => {
  const out: Roadmap = [];
  for (const raw of t.split("\n")) {
    const line = raw.trim();
    if (!line) continue;
    if (line.startsWith("#")) out.push({ module: line.replace(/^#+\s*/, ""), lessons: [] });
    else if (out.length) out[out.length - 1]!.lessons.push(line.replace(/^[-*]\s*/, ""));
    else out.push({ module: "Module 1", lessons: [line] });
  }
  return out.filter((m) => m.module);
};

/**
 * Super Admin › Courses › a course: Coming soon (owner 2026-11-28; docs/COMING_SOON.md). Show a planned course as
 * Coming soon with its roadmap, see the "Notify me" list, launch it (publish: the list gets one email), or take it back.
 */
export function ComingSoonAdmin({ courseId, status, onChanged }: { courseId: string; status: string; onChanged: () => void }) {
  const toast = useToast();
  const soon = useApi(`/admin/courses/${courseId}/coming-soon`, toState);
  const [text, setText] = useState("");
  const [busy, setBusy] = useState<string | null>(null);
  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect -- start the editor from the saved roadmap
    if (soon.data) setText(toText(soon.data.roadmap));
  }, [soon.data]);
  const s = soon.data;
  const canAnnounce = ["draft", "changes_requested", "unpublished", "rejected"].includes(status);
  if (!s || (!s.comingSoon && !canAnnounce)) return null;

  async function run(key: string, fn: () => Promise<unknown>, ok: string) {
    setBusy(key);
    try { await fn(); toast("ok", ok); soon.reload(); onChanged(); } catch (e) { toast("error", errMsg(e)); } finally { setBusy(null); }
  }
  const roadmap = fromText(text);
  const spin = (k: string, icon: React.ReactNode) => (busy === k ? <Loader2 className="size-4 animate-spin" /> : icon);

  return (
    <section className="rounded-panel border border-line bg-surface p-5" aria-labelledby="soon-h" data-testid="coming-soon-admin">
      <h2 id="soon-h" className="flex items-center gap-2 font-display text-lg font-bold"><CircleDashed className="size-5 text-violet" aria-hidden="true" />Coming soon</h2>
      <p className="mt-1 text-sm text-ink-2">{s.comingSoon ? "Listed on /courses with the Coming soon label and the plan below. Nobody can buy or enrol until you launch it." : "Show this planned course on /courses as Coming soon, with its plan and “Notify me”. Nothing can be bought or enrolled in."}</p>
      {s.comingSoon ? (
        <dl className="mt-3 grid grid-cols-2 gap-2 text-sm" data-testid="waitlist-counts">
          <div className="rounded-tile bg-surface-2/60 p-2.5"><dt className="text-xs text-muted">On the list</dt><dd className="font-display text-xl font-extrabold tabular-nums text-ink">{s.waitlist.confirmed}</dd></div>
          <div className="rounded-tile bg-surface-2/60 p-2.5"><dt className="text-xs text-muted">Waiting to confirm</dt><dd className="font-display text-xl font-extrabold tabular-nums text-ink">{s.waitlist.pending}</dd></div>
        </dl>
      ) : null}
      <label className="label mt-3" htmlFor="soon-roadmap">The plan: “# Module” lines, then one lesson per line</label>
      <textarea id="soon-roadmap" className="field min-h-[10rem] font-mono text-xs" value={text} onChange={(e) => setText(e.target.value)} spellCheck={false} />
      <p className="mt-1 text-xs text-muted">{roadmap.length} modules, {roadmap.reduce((n, m) => n + m.lessons.length, 0)} lessons. Text only: no lessons are created.</p>
      <div className="mt-3 space-y-2">
        {s.comingSoon ? (
          <>
            <button type="button" className="btn btn-outline w-full" disabled={!!busy} onClick={() => void run("roadmap", () => api(`/admin/courses/${courseId}/roadmap`, { method: "PUT", body: { roadmap } }), "Plan saved. It is live on the course page.")} data-testid="save-roadmap">{spin("roadmap", null)}Save the plan</button>
            <button type="button" className="btn btn-primary w-full" disabled={!!busy} onClick={() => void run("launch", () => api(`/admin/courses/${courseId}/publish`, { method: "POST", body: {} }), `Launched. ${s.waitlist.confirmed} ${s.waitlist.confirmed === 1 ? "person gets" : "people get"} one email.`)} data-testid="launch-course">{spin("launch", <Rocket className="size-4" />)}Launch now (publish)</button>
            <p className="flex items-start gap-1.5 text-xs text-muted"><BellRing className="mt-0.5 size-3.5 shrink-0" aria-hidden="true" />Launching publishes the course and sends one email to everyone on the list.</p>
            <button type="button" className="btn btn-ghost w-full" disabled={!!busy} onClick={() => void run("off", () => api(`/admin/courses/${courseId}/coming-soon`, { method: "POST", body: { on: false } }), "Taken off the catalogue. It is a draft again.")} data-testid="coming-soon-off">{spin("off", <Undo2 className="size-4" />)}Take it off the catalogue</button>
          </>
        ) : (
          <button type="button" className="btn btn-primary w-full" disabled={!!busy || !roadmap.length} onClick={() => void run("on", () => api(`/admin/courses/${courseId}/coming-soon`, { method: "POST", body: { on: true, roadmap } }), "Now listed as Coming soon.")} data-testid="coming-soon-on">{spin("on", <CircleDashed className="size-4" />)}Show as Coming soon</button>
        )}
      </div>
    </section>
  );
}
