"use client";
import Link from "next/link";
import { useState } from "react";
import { BellOff, BellRing, Check, Loader2 } from "lucide-react";
import { api, errMsg } from "@/lib/api";
import { obj } from "@/lib/normalize";

export function WaitlistAction({ token, action }: { token: string; action: "confirm" | "stop" }) {
  const [busy, setBusy] = useState(false);
  const [done, setDone] = useState<{ slug: string; title: string } | null>(null);
  const [err, setErr] = useState<string | null>(token ? null : "This link is incomplete. Open it again from the email.");
  const confirm = action === "confirm";

  async function go() {
    setBusy(true);
    setErr(null);
    try {
      const r = obj(await api(`/waitlist/${confirm ? "confirm" : "stop"}`, { method: "POST", body: { token } }));
      const c = obj(r.course);
      setDone({ slug: String(c.slug ?? ""), title: String(c.title ?? "the course") });
    } catch (x) {
      setErr(errMsg(x));
    }
    setBusy(false);
  }

  return (
    <section className="rounded-panel border border-line bg-surface p-6 md:p-8" data-testid="waitlist-action">
      {done ? (
        <div role="status">
          <p className="flex items-center gap-2 font-display text-2xl font-extrabold text-ink"><Check className="size-6 text-mint" aria-hidden="true" />{confirm ? "You’re on the list" : "Done: no launch email"}</p>
          <p className="mt-3 text-ink-2">{confirm ? <>We’ll send you one email when <b className="text-ink">{done.title}</b> opens. Nothing else.</> : <>You won’t get the launch email for <b className="text-ink">{done.title}</b>.</>}</p>
          {done.slug ? <Link href={`/courses/${done.slug}`} className="btn btn-outline mt-6">See the course</Link> : null}
        </div>
      ) : (
        <>
          <h1 className="font-display text-2xl font-extrabold text-ink">{confirm ? "Confirm the launch email" : "Stop the launch email"}</h1>
          <p className="mt-3 text-ink-2">{confirm ? "Press the button and we’ll send you one email when the course opens." : "Press the button and we won’t email you when the course opens."}</p>
          <button type="button" className={`btn ${confirm ? "btn-primary" : "btn-outline"} mt-6`} onClick={go} disabled={busy || !token} data-testid="waitlist-go">
            {busy ? <Loader2 className="size-4 animate-spin" /> : confirm ? <BellRing className="size-4" /> : <BellOff className="size-4" />}
            {confirm ? "Yes, notify me" : "Stop the email"}
          </button>
          {err ? <p className="mt-4 text-sm font-bold text-rose" role="alert">{err}</p> : null}
        </>
      )}
    </section>
  );
}
