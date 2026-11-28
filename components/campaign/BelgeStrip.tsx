"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { FileText } from "lucide-react";
import { useCampaignPhase } from "@/lib/useCampaignPhase";

export const BELGE_HREF = "/bursluluk/giris-belgesi";

/**
 * Phone-only thin strip under the header: "Giriş Belgesi Sorgula". Shown
 * until the exam is over (applicants need the belge after applications
 * close too); hidden on the lookup page itself. Tablets/desktops reach it
 * from the /bursluluk hero.
 */
export function BelgeStrip() {
  const pathname = usePathname();
  const phase = useCampaignPhase();
  if (phase === "over" || pathname === BELGE_HREF) return null;

  return (
    <div className="tone-navy sm:hidden">
      <Link
        href={BELGE_HREF}
        className="flex h-8 items-center justify-center gap-1.5 px-4 text-xs font-semibold text-white no-underline"
      >
        <FileText className="h-3.5 w-3.5 text-blue" aria-hidden />
        Bursluluk Sınavı · Giriş Belgesi Sorgula →
      </Link>
    </div>
  );
}
