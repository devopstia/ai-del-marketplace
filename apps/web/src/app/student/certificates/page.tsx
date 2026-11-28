"use client";
import Link from "next/link";
import { useEffect, useState } from "react";
import { Award, BookOpen, Check, Download, ExternalLink, Link2, MessageCircle } from "lucide-react";
import { api, errMsg } from "@/lib/api";
import { API_URL } from "@/lib/config";
import { date } from "@/lib/format";
import { list, obj } from "@/lib/normalize";
import { Empty, Skeleton } from "@/components/Empty";
import { PageHead } from "@/components/shell/AppShell";
import { SOCIAL } from "@/components/SocialLinks";

type MyCert = { code: string; issuedAt: string; status: "valid" | "revoked"; url: string; linkedInUrl: string; course: { slug: string; title: string } };
const s = (v: unknown) => (typeof v === "string" ? v : "");
const LINKEDIN_PATH = SOCIAL.find((x) => x.key === "linkedin")?.path ?? "";

/**
 * Student Studio › My certificates (owner 2026-11-28; docs/CERTIFICATES.md). Every certificate the learner earned, kept for
 * good (also after the course's access period); each one: view, PDF, copy the public verification link, add to LinkedIn,
 * share on WhatsApp, open the course. Revoked certificates are listed as revoked, without sharing.
 */
export default function MyCertificates() {
  const [items, setItems] = useState<MyCert[] | null>(null);
  const [err, setErr] = useState<string | null>(null);
  useEffect(() => {
    api("/me/certificates")
      .then((r) => setItems(list(r, "items").map((x) => {
        const o = obj(x); const c = obj(o.course);
        return { code: s(o.code), issuedAt: s(o.issuedAt), status: o.status === "revoked" ? "revoked" : "valid", url: s(o.url), linkedInUrl: s(o.linkedInUrl), course: { slug: s(c.slug), title: s(c.title) } };
      })))
      .catch((e) => setErr(errMsg(e)));
  }, []);

  return (
    <div className="max-w-[1600px]">
      <PageHead title="My certificates" sub="Every certificate you earned. They stay yours after a course's access period ends, and anyone can verify them from the link or the QR code." />
      {err ? <p className="text-rose" role="alert">{err}</p> : null}
      {!items && !err ? <Skeleton className="h-56" /> : null}
      {items && !items.length ? <Empty icon={Award} title="No certificates yet" body="Finish every lesson of a course and your certificate of completion appears here automatically." href="/student/courses" cta="Continue learning" /> : null}
      {items && items.length ? (
        <ul className="grid gap-4 xl:grid-cols-2" data-testid="my-certificates">
          {items.map((c) => <CertCard key={c.code} c={c} />)}
        </ul>
      ) : null}
    </div>
  );
}

function CertCard({ c }: { c: MyCert }) {
  const [copied, setCopied] = useState<"yes" | "no" | null>(null);
  const valid = c.status === "valid";
  const file = `${API_URL}/certificates/${encodeURIComponent(c.code)}`;
  async function copy() {
    try { await navigator.clipboard.writeText(c.url); setCopied("yes"); } catch { setCopied("no"); }
    window.setTimeout(() => setCopied(null), 4000);
  }
  const wa = `https://wa.me/?text=${encodeURIComponent(`I completed ${c.course.title} on DevOps Easy Learning: ${c.url}`)}`;
  return (
    <li className="panel grid gap-4 p-4 sm:grid-cols-[minmax(0,13rem)_minmax(0,1fr)] sm:p-5" data-testid="cert-card" data-code={c.code}>
      <Link href={`/certificates/${encodeURIComponent(c.code)}`} className="block self-start overflow-hidden rounded-lg border border-line bg-white" aria-label={`View the certificate for ${c.course.title}`}>
        {/* The real certificate drawing (same as the PDF), small. */}
        {/* eslint-disable-next-line @next/next/no-img-element -- API-rendered SVG, no optimisation needed */}
        <img src={`${file}/certificate.svg`} alt="" className={`aspect-[11/8.5] w-full object-cover ${valid ? "" : "opacity-50 grayscale"}`} loading="lazy" />
      </Link>
      <div className="min-w-0">
        <p className="font-display text-lg font-bold leading-snug">{c.course.title}</p>
        <p className="mt-1 flex flex-wrap items-center gap-x-2 gap-y-1 text-sm text-ink-2">
          <span>Issued {date(c.issuedAt)}</span><span aria-hidden="true">·</span><span className="font-mono text-[0.82rem]">{c.code}</span>
          <span className={`rounded-full px-2 py-0.5 text-xs font-bold ${valid ? "bg-mint-soft text-mint" : "bg-rose-soft text-rose"}`}>{valid ? "Valid" : "Revoked"}</span>
        </p>
        <div className="mt-4 flex flex-wrap gap-2">
          <Link href={`/certificates/${encodeURIComponent(c.code)}`} className="btn btn-primary btn-sm"><Award className="size-4" aria-hidden="true" />View</Link>
          {valid ? (
            <>
              <a href={`${file}/certificate.pdf`} className="btn btn-outline btn-sm" data-testid="cert-pdf"><Download className="size-4" aria-hidden="true" />PDF</a>
              <button type="button" className="btn btn-outline btn-sm" onClick={() => void copy()} data-testid="cert-copy">
                {copied === "yes" ? <Check className="size-4" aria-hidden="true" /> : <Link2 className="size-4" aria-hidden="true" />}{copied === "yes" ? "Link copied" : "Copy verification link"}
              </button>
              {c.linkedInUrl ? (
                <a href={c.linkedInUrl} target="_blank" rel="noopener noreferrer" className="btn btn-outline btn-sm" data-testid="cert-linkedin">
                  <svg viewBox="0 0 24 24" className="size-4" fill="currentColor" aria-hidden="true"><path d={LINKEDIN_PATH} /></svg>Add to LinkedIn
                </a>
              ) : null}
              <a href={wa} target="_blank" rel="noopener noreferrer" className="btn btn-outline btn-sm" data-testid="cert-whatsapp"><MessageCircle className="size-4" aria-hidden="true" />WhatsApp</a>
            </>
          ) : null}
          {c.course.slug ? <Link href={`/learn/${c.course.slug}`} className="btn btn-ghost btn-sm"><BookOpen className="size-4" aria-hidden="true" />Open course</Link> : null}
        </div>
        {copied === "no" ? <p className="mt-2 text-sm text-ink-2" role="status">Copy this link: <span className="break-all font-bold text-ink">{c.url}</span></p> : null}
        <span className="sr-only" role="status">{copied === "yes" ? "Verification link copied" : ""}</span>
        {valid && c.url ? <p className="mt-3 flex items-center gap-1 text-xs text-muted"><ExternalLink className="size-3.5" aria-hidden="true" />Public verification: <span className="break-all">{c.url}</span></p> : null}
      </div>
    </li>
  );
}
