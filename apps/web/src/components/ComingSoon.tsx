"use client";
import { useEffect, useState } from "react";
import { BellRing, Check, CircleDashed, Loader2, Mail, MonitorPlay, PlayCircle } from "lucide-react";
import { api, errMsg } from "@/lib/api";
import { obj } from "@/lib/normalize";
import { money, plural } from "@/lib/format";
import type { CourseDetail, SectionOutline } from "@/lib/types";
import { useAuth } from "./AuthProvider";
import { CourseCover } from "./CourseCover";
import { PreviewButton } from "./PreviewContext";

/**
 * Coming soon courses (owner 2026-11-28; docs/COMING_SOON.md): listed and clearly labelled, with the planned roadmap and
 * "Notify me". Nothing here can buy, enrol or add to a cart; the API refuses those for a coming-soon course anyway.
 */
export function ComingSoonBadge({ className = "", tone = "page" }: { className?: string; tone?: "page" | "stage" }) {
  const look = tone === "stage" ? "bg-white/12 text-white ring-1 ring-white/25" : "bg-violet-soft text-violet";
  return (
    <span className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-0.5 text-xs font-bold ${look} ${className}`} data-testid="coming-soon-badge">
      <CircleDashed className="size-3.5" aria-hidden="true" />Coming soon · being recorded
    </span>
  );
}

/** The planned price: "Free" for a free course, "Launch price $49.99" otherwise (never a sale while nothing is on sale). */
export function PlannedPrice({ cents, currency, className = "" }: { cents: number; currency?: string; className?: string }) {
  if (!cents) return <span className={`font-display font-extrabold text-mint ${className}`}>Free</span>;
  return <span className={`font-display font-extrabold text-ink ${className}`}><span className="font-sans text-[0.8em] font-bold text-ink-2">Launch price </span>{money(cents, currency)}</span>;
}

type NotifyState = "idle" | "loading" | "on_list" | "check_email";

/** "Notify me when it launches": one click when signed in, email + confirmation email for guests. */
export function NotifyMe({ course, compact = false }: { course: Pick<CourseDetail, "slug" | "title">; compact?: boolean }) {
  const { me, loading: authLoading } = useAuth();
  const [state, setState] = useState<NotifyState>("idle");
  const [email, setEmail] = useState("");
  const [busy, setBusy] = useState(false);
  const [err, setErr] = useState<string | null>(null);

  useEffect(() => {
    if (!me) return;
    let alive = true;
    api(`/courses/${encodeURIComponent(course.slug)}/waitlist`).then((r) => { if (alive && obj(r).onList) setState("on_list"); }).catch(() => {});
    return () => { alive = false; };
  }, [me, course.slug]);

  async function join(e?: React.FormEvent) {
    e?.preventDefault();
    setBusy(true);
    setErr(null);
    try {
      const r = obj(await api(`/courses/${encodeURIComponent(course.slug)}/waitlist`, { method: "POST", body: me ? {} : { email } }));
      setState(r.state === "on_list" ? "on_list" : "check_email");
    } catch (x) {
      setErr(errMsg(x));
    }
    setBusy(false);
  }
  async function leave() {
    setBusy(true);
    try { await api(`/courses/${encodeURIComponent(course.slug)}/waitlist`, { method: "DELETE" }); setState("idle"); } catch (x) { setErr(errMsg(x)); }
    setBusy(false);
  }

  if (state === "on_list") {
    return (
      <div className="rounded-lg border border-line bg-surface-2/60 p-3.5" data-testid="notify-on-list" role="status">
        <p className="flex items-center gap-2 font-bold text-ink"><Check className="size-4 text-mint" aria-hidden="true" />You’re on the list</p>
        <p className="mt-1 text-sm text-ink-2">One email when the course opens. Nothing else.</p>
        {me ? <button type="button" className="link mt-1.5 text-sm" onClick={leave} disabled={busy}>Stop the launch email</button> : null}
      </div>
    );
  }
  if (state === "check_email") {
    return (
      <div className="rounded-lg border border-line bg-surface-2/60 p-3.5" data-testid="notify-check-email" role="status">
        <p className="flex items-center gap-2 font-bold text-ink"><Mail className="size-4 text-violet" aria-hidden="true" />Check your email</p>
        <p className="mt-1 text-sm text-ink-2">Click the link we sent to confirm. Without the click you won’t hear from us.</p>
      </div>
    );
  }
  return (
    <div data-testid="notify-me">
      {me || authLoading ? (
        <button type="button" className="btn btn-primary w-full" onClick={() => join()} disabled={busy || authLoading} data-testid="notify-button">
          {busy ? <Loader2 className="size-4 animate-spin" /> : <BellRing className="size-4" />}Notify me when it launches
        </button>
      ) : (
        <form onSubmit={join} className={compact ? "flex flex-col gap-2 sm:flex-row" : "grid gap-2"}>
          <label htmlFor={`notify-email-${course.slug}`} className="sr-only">Your email</label>
          <input id={`notify-email-${course.slug}`} type="email" required autoComplete="email" placeholder="you@example.com" value={email} onChange={(e) => setEmail(e.target.value)} className="field min-w-0 flex-1" data-testid="notify-email" />
          <button type="submit" className="btn btn-primary" disabled={busy} data-testid="notify-button">
            {busy ? <Loader2 className="size-4 animate-spin" /> : <BellRing className="size-4" />}Notify me
          </button>
        </form>
      )}
      {err ? <p className="mt-2 text-sm font-bold text-rose" role="alert">{err}</p> : null}
      {!compact ? <p className="mt-2 text-center text-xs text-muted">No payment, no account needed. One email on launch day.</p> : null}
    </div>
  );
}

/** The side card of a Coming soon course page, in the place and frame of the purchase card. */
export function ComingSoonCard({ course, firstPreviewId }: { course: CourseDetail; firstPreviewId?: string }) {
  const lessons = course.sections.flatMap((s) => s.lectures).filter((l) => l.type !== "quiz");
  const recorded = lessons.filter((l) => !l.planned).length;
  const planned = lessons.length ? lessons.length : course.roadmap.reduce((n, m) => n + m.lessons.length, 0);
  const modules = lessons.length ? course.sections.filter((s) => s.lectures.length).length : course.roadmap.length;
  return (
    <div className="overflow-hidden rounded-panel border border-line bg-surface shadow-float" data-testid="coming-soon-card">
      <div className="relative" data-qa-on-media>
        <CourseCover slug={course.slug} title={course.title} category={course.category?.name} thumbnailUrl={course.thumbnailUrl} className="!rounded-none" priority />
        {firstPreviewId ? (
          <PreviewButton lectureId={firstPreviewId} className="group absolute inset-0 flex items-end justify-center bg-gradient-to-t from-black/70 via-black/10 to-transparent pb-4 font-bold text-white transition-colors hover:from-black/80">
            <span className="inline-flex items-center gap-2 rounded-full bg-white py-1.5 pl-1.5 pr-4 text-sm text-[#141833] shadow-float transition-transform group-hover:scale-[1.03]">
              <span className="grid size-7 place-items-center rounded-full bg-[#141833] text-white"><PlayCircle className="size-4" /></span>
              Watch a recorded lesson
            </span>
          </PreviewButton>
        ) : null}
      </div>
      <div className="p-5 sm:p-6">
        <ComingSoonBadge />
        <p className="mt-3 leading-none" data-testid="course-price"><PlannedPrice cents={course.listPriceCents ?? course.priceCents} currency={course.currency} className="text-[1.75rem] leading-none" /></p>
        <p className="mt-2 text-sm text-ink-2">This course is being recorded now. It isn’t open yet, so there is nothing to buy or enrol in.</p>
        <div className="mt-4"><NotifyMe course={course} /></div>
        <h3 className="mt-6 font-display text-sm font-bold text-ink">The plan</h3>
        <ul className="mt-2.5 space-y-2 text-sm text-ink-2">
          {planned ? <li className="flex items-center gap-2.5"><CircleDashed className="size-4 text-muted" />{plural(modules, "module")}, {plural(planned, "lesson")} in the plan</li> : null}
          <li className="flex items-center gap-2.5"><MonitorPlay className="size-4 text-muted" />{recorded ? `${recorded} of ${plural(planned, "lesson")} recorded so far` : "Recording has started"}</li>
          <li className="flex items-center gap-2.5"><BellRing className="size-4 text-muted" />One email when it opens, if you ask for it</li>
        </ul>
      </div>
    </div>
  );
}

const norm = (t: string) => t.toLowerCase().replace(/[^a-z0-9]+/g, " ").trim();

/** The planned modules and lessons. A lesson already recorded (same title as a real lesson) is marked Recorded. */
export function Roadmap({ roadmap, sections }: { roadmap: CourseDetail["roadmap"]; sections: SectionOutline[] }) {
  const recorded = new Set(sections.flatMap((s) => s.lectures.map((l) => norm(l.title))));
  const lessons = roadmap.reduce((n, m) => n + m.lessons.length, 0);
  return (
    <div data-testid="course-roadmap">
      <p className="mb-3 text-sm text-ink-2">{plural(roadmap.length, "module")}, {plural(lessons, "lesson")} planned. Titles can still change while the course is recorded.</p>
      <ol className="overflow-hidden rounded-tile border border-line bg-surface">
        {roadmap.map((m, i) => (
          <li key={`${i}-${m.module}`} className={i ? "border-t border-line" : ""}>
            <details open={i === 0} className="group">
              <summary className="flex cursor-pointer list-none items-center gap-3 bg-surface-2/60 px-4 py-3.5 hover:bg-surface-2">
                <span className="grid size-6 shrink-0 place-items-center rounded-full bg-surface text-xs font-bold tabular-nums text-ink-2 ring-1 ring-line">{i + 1}</span>
                <span className="flex-1 font-display font-bold text-ink">{m.module}</span>
                <span className="hidden text-sm text-muted sm:inline">{plural(m.lessons.length, "lesson")}</span>
              </summary>
              <ul className="py-1.5">
                {m.lessons.map((l, j) => {
                  const done = recorded.has(norm(l));
                  return (
                    <li key={`${j}-${l}`} className="flex items-center gap-3 px-4 py-2 text-[0.95rem]">
                      {done ? <MonitorPlay className="size-4 shrink-0 text-mint" aria-hidden="true" /> : <CircleDashed className="size-4 shrink-0 text-muted" aria-hidden="true" />}
                      <span className={`flex-1 ${done ? "text-ink" : "text-ink-2"}`}>{l}</span>
                      <span className={`text-xs font-bold ${done ? "text-mint" : "text-muted"}`}>{done ? "Recorded" : "Planned"}</span>
                    </li>
                  );
                })}
              </ul>
            </details>
          </li>
        ))}
      </ol>
    </div>
  );
}
