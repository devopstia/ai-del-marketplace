import type { Metadata } from "next";
import { pageMeta } from "@/lib/seo";
import { WaitlistAction } from "./_action";

export const metadata: Metadata = pageMeta({ title: "Course launch email", description: "Confirm or stop the email that tells you when a course opens.", path: "/waitlist", noindex: true });

/**
 * The links in waitlist emails land here (owner 2026-11-28; docs/COMING_SOON.md). Nothing changes until the button is
 * pressed, so email scanners that open links can't confirm or stop anything.
 */
export default async function WaitlistPage({ searchParams }: { searchParams: Promise<{ t?: string; a?: string }> }) {
  const { t, a } = await searchParams;
  return (
    <div className="container-x py-14 md:py-20">
      <div className="mx-auto max-w-lg">
        <WaitlistAction token={typeof t === "string" ? t : ""} action={a === "stop" ? "stop" : "confirm"} />
      </div>
    </div>
  );
}
