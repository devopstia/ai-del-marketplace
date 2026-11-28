"use client";
import Link from "next/link";
import { useCallback, useEffect, useRef, useState } from "react";
import { Award, CheckCircle2, Download, LayoutDashboard, Loader2, RefreshCw, Share2, Star } from "lucide-react";
import { api } from "@/lib/api";
import { API_URL } from "@/lib/config";
import { date } from "@/lib/format";
import { obj, toCertificate } from "@/lib/normalize";
import type { Certificate } from "@/lib/types";
import { useAuth } from "../AuthProvider";
import { CertificateShare } from "../CertificateShare";
import { Recommendations } from "../Recommendations";
import { ShareButtons } from "../ShareButtons";
import { Confetti, Trophy } from "./Confetti";

type State = { kind: "loading" } | { kind: "error" } | { kind: "ready"; cert: Certificate; celebrate: boolean };

/**
 * The completion moment (owner 2026-11-28, approved design: trophy, confetti, "Congratulations", certificate first,
 * then what's next; docs/CERTIFICATES.md › Completion moment). The certificate is issued by the API automatically; this
 * asks for it (idempotent) and shows:
 *  - the celebration the first time (confetti, animated trophy, name, course, date, 100 %, certificate actions,
 *    recommendations, dashboard). Recorded on the server (`celebrated`), so it plays once on any device;
 *  - afterwards a calm "Course completed" panel with the same actions.
 * Reduced motion: no confetti and no animation. Errors offer Retry; nothing here can issue a second certificate.
 */
export function CompletionMoment({ slug, courseId, courseTitle, lessons, reviewed, canReview, onRate }: {
  slug: string; courseId: string; courseTitle: string; lessons: number; reviewed: boolean; canReview: boolean; onRate: () => void;
}) {
  const { me } = useAuth();
  const [state, setState] = useState<State>({ kind: "loading" });
  const [sharing, setSharing] = useState(false);
  const marked = useRef(false);

  const load = useCallback(async () => {
    try {
      const issued = obj(await api(`/courses/${encodeURIComponent(slug)}/certificate`, { method: "POST" }));
      const code = typeof issued.code === "string" ? issued.code : "";
      if (!code) throw new Error("no code");
      const cert = toCertificate(await api(`/certificates/${encodeURIComponent(code)}`));
      const celebrate = !issued.celebratedAt;
      setState({ kind: "ready", cert, celebrate });
      if (celebrate && !marked.current) {
        marked.current = true;
        // Best effort: if it fails, the learner simply sees the celebration once more next time.
        void api(`/courses/${encodeURIComponent(slug)}/certificate/celebrated`, { method: "POST" }).catch(() => undefined);
      }
    } catch {
      setState({ kind: "error" });
    }
  }, [slug]);
  // eslint-disable-next-line react-hooks/set-state-in-effect -- the state is set after the request answers, not synchronously
  useEffect(() => { void load(); }, [load]);

  const cert = state.kind === "ready" ? state.cert : null;
  const celebrate = state.kind === "ready" && state.celebrate;
  const valid = cert?.status !== "revoked";
  const first = (me?.name ?? "").trim().split(/\s+/)[0] ?? "";
  const pdf = cert ? `${API_URL}/certificates/${encodeURIComponent(cert.code)}/certificate.pdf` : "";
  const completedOn = cert?.issuedAt ? date(cert.issuedAt) : "";

  const actions = cert && valid ? (
    <>
      <div className={`grid gap-2.5 ${celebrate ? "mx-auto max-w-xl sm:grid-cols-2" : "sm:grid-cols-3"}`}>
        <Link href={`/certificates/${encodeURIComponent(cert.code)}`} className={`btn btn-primary min-h-11 ${celebrate ? "text-base sm:col-span-2" : ""}`} data-testid="completion-view">
          <Award className="size-5" aria-hidden="true" />View my certificate
        </Link>
        <a href={pdf} className="btn btn-outline min-h-11" data-testid="completion-pdf"><Download className="size-4" aria-hidden="true" />Download PDF</a>
        <button type="button" className="btn btn-outline min-h-11" aria-expanded={sharing} aria-controls="completion-share" onClick={() => setSharing((v) => !v)} data-testid="completion-share">
          <Share2 className="size-4" aria-hidden="true" />Share achievement
        </button>
      </div>
      {sharing && cert.url ? (
        <div id="completion-share" className={`mt-3 flex flex-wrap items-center gap-3 rounded-xl border border-line bg-paper p-3 ${celebrate ? "mx-auto max-w-xl justify-center" : ""}`}>
          <CertificateShare url={cert.url} linkedInUrl={cert.linkedInUrl} />
          <ShareButtons title={`I completed ${courseTitle}`} url={cert.url} />
        </div>
      ) : null}
    </>
  ) : null;

  const status = (
    <div role="status" aria-live="polite" className={celebrate ? "mx-auto max-w-xl" : ""}>
      {state.kind === "loading" ? (
        <p className="flex items-center justify-center gap-2 py-2 text-sm text-ink-2"><Loader2 className="size-4 animate-spin" aria-hidden="true" />Preparing your certificate…</p>
      ) : state.kind === "error" ? (
        <div className="flex flex-wrap items-center justify-center gap-3 py-1 text-sm text-ink-2" data-testid="completion-error">
          <span>Your certificate couldn&rsquo;t be loaded just now.</span>
          <button type="button" className="btn btn-outline btn-sm" onClick={() => { setState({ kind: "loading" }); void load(); }}><RefreshCw className="size-4" aria-hidden="true" />Retry</button>
          <Link href="/student/certificates" className="link">My certificates</Link>
        </div>
      ) : cert && !valid ? (
        <p className="py-1 text-sm text-ink-2">This certificate was revoked. Contact support if you think this is a mistake.</p>
      ) : null}
    </div>
  );

  const rate = canReview && !reviewed ? (
    <p className={`text-sm text-ink-2 ${celebrate ? "mt-5 text-center" : "mt-4"}`} data-testid="completion-rate">
      How was the course? <button type="button" className="link font-bold" onClick={onRate}><Star className="mb-0.5 mr-1 inline size-4" aria-hidden="true" />Rate it</button>
    </p>
  ) : null;

  const next = (
    <div className="mt-6 border-t border-line pt-5 text-left">
      <Recommendations location="completion" sourceIds={[courseId]} variant="compact" bare title="What's next" intro="Keep building your skills with courses that build on this one." linkLabel="Explore course" />
    </div>
  );

  if (!celebrate) {
    // Calm panel: the course is done, the certificate is one click away; no animation.
    return (
      <section className="mt-8 rounded-panel border border-line bg-surface p-5 sm:p-6" aria-labelledby="done-h" data-testid="completion-moment" data-mode={state.kind === "ready" ? "calm" : state.kind}>
        <div className="flex items-start gap-4">
          <div className="shrink-0"><Trophy animate={false} size={56} /></div>
          <div className="min-w-0 flex-1">
            <h2 id="done-h" className="font-display text-xl font-extrabold">Course completed</h2>
            <p className="mt-1 text-ink-2">
              You finished <b className="text-ink">{courseTitle}</b>{completedOn ? <> on {completedOn}</> : null}.{cert && valid ? " Your certificate is ready." : null}
            </p>
            <div className="mt-3 flex items-center gap-3">
              <div className="h-2 flex-1 overflow-hidden rounded-full bg-surface-2"><div className="h-full w-full rounded-full bg-mint" /></div>
              <span className="text-sm font-bold text-ink">100%</span>
            </div>
          </div>
        </div>
        <div className="mt-5">{status}{actions}</div>
        {rate}
        {next}
      </section>
    );
  }

  return (
    <section className="relative mt-8 overflow-hidden rounded-panel border border-line bg-surface px-4 pb-6 pt-7 text-center sm:px-8" aria-labelledby="done-h" data-testid="completion-moment" data-mode="celebrate">
      <Confetti play />
      <div className="relative">
        <Trophy animate />
        <h2 id="done-h" className="mt-3 font-display text-[clamp(1.6rem,3vw,2.1rem)] font-extrabold leading-tight">
          Congratulations{first ? `, ${first}` : ""}!
        </h2>
        <p className="mx-auto mt-2 max-w-[52ch] text-ink-2">
          Your hard work has paid off. You completed every lesson of this course and took another real step forward in your technical skills.
        </p>
        <div className="mx-auto mt-6 max-w-xl text-left">
          <div className="flex flex-wrap justify-between gap-x-4 text-sm text-ink-2"><span className="font-bold">Course completed</span>{completedOn ? <span>{completedOn}</span> : null}</div>
          <p className="mt-1 font-display text-lg font-bold text-ink">{courseTitle}</p>
          <div className="mt-2 h-2 overflow-hidden rounded-full bg-surface-2"><div className="completion-fill h-full w-full rounded-full bg-mint" /></div>
          <div className="mt-1.5 flex justify-between text-sm font-bold text-mint">
            <span className="inline-flex items-center gap-1"><CheckCircle2 className="size-4" aria-hidden="true" />{lessons} of {lessons} lessons</span><span>100%</span>
          </div>
        </div>
        {cert && valid ? (
          <div className="mx-auto mt-5 flex max-w-xl items-center gap-3 rounded-xl border border-line bg-paper px-4 py-3 text-left">
            <span className="grid size-10 shrink-0 place-items-center rounded-full bg-[color-mix(in_srgb,#e9a81b_22%,transparent)] text-star"><Award className="size-5" aria-hidden="true" /></span>
            <div className="min-w-0">
              <p className="font-bold text-ink">You&rsquo;ve earned your certificate!</p>
              <p className="text-sm text-ink-2">Celebrate your achievement and showcase your new skills. Certificate {cert.code}, verifiable by anyone with its QR code or link.</p>
            </div>
          </div>
        ) : null}
        <div className="mt-4">{status}{actions}</div>
        {rate}
        {next}
        <Link href="/student" className="btn btn-ghost mt-4" data-testid="completion-dashboard"><LayoutDashboard className="size-4" aria-hidden="true" />Return to my dashboard</Link>
      </div>
    </section>
  );
}
