"use client";

import { useEffect, useState, useSyncExternalStore } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, BadgeCheck, BookOpen, CalendarClock, HeartHandshake, Phone, Play } from "lucide-react";
import { BtnLine, BtnPrimary } from "./Buttons";
import { Wordmark } from "./Logo";
import { bursluluk, examDateLabel } from "@/lib/campaign";
import { useCampaignPhase } from "@/lib/useCampaignPhase";
import { site, telHref } from "@/lib/site";

/**
 * Homepage hero = banner slider (client, Nov 2026):
 *   1. Bursluluk Sınavı banner (only while applications are open) — built in
 *      code from the client's banner, with real school photos instead of the
 *      AI-generated student and only confirmed facts.
 *   2–4. The client's three grade banners (5., 6–7., 8. sınıf; Nov 2026),
 *      shown whole over a blurred copy of themselves, each linking to the
 *      bursluluk form — also only while applications are open.
 *   5. Campus hero — aerial photo under a navy fade, per the client reference.
 * Crossfade, auto-advance every 6 s (client: banners should move on their
 * own — so no pause on mouse hover, which kept it still whenever the cursor
 * sat on the full-screen hero). Pauses only while a keyboard user is focused
 * inside it; no auto-play under reduced motion.
 * Bursluluk slide type and spacing scale with viewport height so the
 * Başvur button is visible without scrolling on short laptop screens.
 */
const INTERVAL_MS = 6000;
const MOBILE_QUERY = "(max-width: 639px)";
const subscribe = (cb: () => void) => {
  const mq = window.matchMedia(MOBILE_QUERY);
  mq.addEventListener("change", cb);
  return () => mq.removeEventListener("change", cb);
};
const useIsMobile = () => useSyncExternalStore(subscribe, () => window.matchMedia(MOBILE_QUERY).matches, () => false);

const values = [
  { icon: BookOpen, label: "Nitelikli Eğitim" },
  { icon: HeartHandshake, label: "Güçlü Değerler" },
  { icon: BadgeCheck, label: "Mutlu Bireyler" },
];

const NAVY = "#0b2144";
const yearsSinceFounding = new Date().getFullYear() - site.founded;

/* ── Slide: Bursluluk Sınavı ─────────────────────────────────────────────── */
function BurslulukSlide({ priority }: { priority: boolean }) {
  const [day, ...rest] = (examDateLabel() ?? "").split(" ");
  const month = rest[0] ?? "";
  return (
    <div className="relative flex h-full items-end overflow-hidden sm:items-center" style={{ background: NAVY }}>
      {/* Real student photo, cut diagonally on the right (desktop) */}
      <div className="absolute inset-0 sm:right-auto sm:w-[52%] sm:[clip-path:polygon(0_0,100%_0,78%_100%,0_100%)]">
        <Image src="/hero/hero-2.jpg" alt="Anaşehir Koleji öğrencileri" fill priority={priority} sizes="(max-width: 640px) 100vw, 52vw" className="object-cover object-[72%_center]" />
        <div className="absolute inset-0 bg-gradient-to-t from-[#0b2144] via-[#0b2144]/70 to-[#0b2144]/20 sm:bg-gradient-to-r sm:from-transparent sm:via-transparent sm:to-[#0b2144]/40" />
      </div>
      {/* Accent stripes along the cut */}
      <span className="absolute inset-y-0 left-[38%] hidden w-3 -skew-x-[12deg] bg-red sm:block lg:left-[40.2%]" aria-hidden />
      <span className="absolute inset-y-0 left-[39.6%] hidden w-1.5 -skew-x-[12deg] bg-blue sm:block lg:left-[41.8%]" aria-hidden />

      <div className="tone-dark relative z-10 mx-auto w-full max-w-[1280px] px-4 pt-28 pb-16 sm:px-6 sm:py-[clamp(1.5rem,6vh,4rem)] lg:px-12">
        <div className="sm:ml-auto sm:w-[54%] lg:w-[50%]">
          {/* 21. yıl · Bağlıca'nın ilk özel okulu */}
          <div className="flex items-center gap-4">
            <span className="flex h-16 w-16 shrink-0 flex-col items-center justify-center rounded-full ring-2 ring-red/80 sm:h-[clamp(3.5rem,9vh,5rem)] sm:w-[clamp(3.5rem,9vh,5rem)]">
              <span className="display text-2xl leading-none font-extrabold italic sm:text-3xl">{yearsSinceFounding}.</span>
              <span className="text-[0.65rem] font-bold tracking-[0.2em] uppercase">Yıl</span>
            </span>
            <span className="h-12 w-px bg-white/30" aria-hidden />
            <span className="display text-sm leading-tight font-bold tracking-wide uppercase sm:text-base">{site.tagline}</span>
          </div>

          <h2 className="display mt-6 text-[2.6rem] leading-[0.95] font-extrabold tracking-tight uppercase sm:mt-[clamp(0.75rem,3vh,1.5rem)] sm:text-[clamp(2.6rem,8.5vh,3.75rem)] lg:text-[clamp(3rem,9vh,4.6rem)]">
            Bursluluk
            <br />
            Sınavı
          </h2>
          <span className="mt-4 block h-1.5 w-40 rounded-full bg-red sm:mt-[clamp(0.5rem,2vh,1rem)]" aria-hidden />

          {/* Date band */}
          <div className="mt-6 flex items-stretch sm:mt-[clamp(0.75rem,3vh,1.5rem)]">
            <span className="display -skew-x-[10deg] bg-red px-6 py-2.5 text-4xl leading-none font-extrabold uppercase shadow-[0_14px_30px_-12px_rgba(227,6,19,0.7)] sm:px-8 sm:text-[clamp(2.4rem,7vh,3.75rem)]">
              <span className="inline-block skew-x-[10deg]">
                {day} {month}
              </span>
            </span>
            <span className="ml-2 w-3 -skew-x-[10deg] bg-blue" aria-hidden />
          </div>

          {/* Sessions + grades */}
          <div className="mt-6 flex flex-wrap items-center gap-x-6 gap-y-4 sm:mt-[clamp(0.75rem,3vh,1.5rem)]">
            <span className="flex items-center gap-3">
              <CalendarClock className="h-9 w-9 text-white/90" strokeWidth={1.5} aria-hidden />
              <span className="h-10 w-px bg-white/30" aria-hidden />
              <span>
                <span className="block text-xs font-bold tracking-[0.18em] text-white/70 uppercase">Seanslar</span>
                <span className="display block text-2xl font-extrabold sm:text-3xl">
                  {bursluluk.sessions.map((s) => s.time).join(" · ")}
                </span>
              </span>
            </span>
            <span className="display -skew-x-[10deg] bg-blue px-5 py-2 text-lg font-extrabold text-[#0b2144] uppercase sm:text-2xl">
              <span className="inline-block skew-x-[10deg]">{bursluluk.grades.join(" · ")}. Sınıflar</span>
            </span>
          </div>

          {/* Actions */}
          <div className="mt-8 flex flex-wrap items-center gap-3 sm:mt-[clamp(1rem,4vh,2rem)]">
            <BtnPrimary href={bursluluk.href} size="lg">Bursluluk Sınavına Başvur</BtnPrimary>
            <a
              href={telHref(site.phoneTel)}
              className="hidden min-h-[52px] items-center gap-2.5 rounded-full px-6 sm:inline-flex font-bold text-white no-underline ring-2 ring-white/70 transition-colors hover:bg-white/10 sm:text-lg"
            >
              <Phone className="h-5 w-5 text-red" strokeWidth={2} aria-hidden />
              {site.phoneDisplay}
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}

/* ── Slide: client banner image ──────────────────────────────────────────── */
function BannerSlide({ banner, priority }: { banner: (typeof bursluluk.banners)[number]; priority: boolean }) {
  const href = `${bursluluk.href}#basvuru`;
  return (
    <div className="relative flex h-full flex-col items-center justify-center overflow-hidden" style={{ background: NAVY }}>
      {/* Same image, blurred, fills the space the wide banner leaves free */}
      <Image src={banner.src} alt="" fill sizes="50vw" className="scale-110 object-cover opacity-60 blur-2xl" aria-hidden />
      <div className="absolute inset-0 bg-[#0b2144]/40" aria-hidden />
      <Link
        href={href}
        aria-label={`${banner.alt} — başvur`}
        className="relative z-10 block w-full max-w-[1600px] px-0 sm:px-6 lg:px-12"
      >
        <Image
          src={banner.src}
          alt={banner.alt}
          width={banner.width}
          height={banner.height}
          priority={priority}
          sizes="(max-width: 1600px) 100vw, 1600px"
          className="h-auto w-full sm:rounded-[18px] sm:shadow-[0_30px_80px_-20px_rgba(0,0,0,0.6)]"
        />
      </Link>
      <div className="relative z-10 mt-8 sm:mt-[clamp(1rem,4vh,2.5rem)]">
        <BtnPrimary href={href} size="lg">Bursluluk Sınavına Başvur</BtnPrimary>
      </div>
    </div>
  );
}

/* ── Slide: campus hero (client reference) ───────────────────────────────── */
function CampusSlide({ priority, isMobile, campaignOpen }: { priority: boolean; isMobile: boolean; campaignOpen: boolean }) {
  // Client's photo of the building (Nov 2026); on phones it is cropped to the entrance.
  const img = isMobile
    ? { src: "/kampus/bina.jpg", alt: "Anaşehir Koleji binası", position: "34% 50%" }
    : { src: "/kampus/bina.jpg", alt: "Anaşehir Koleji binası", position: "50% 50%" };
  return (
    <div className="relative flex h-full items-end overflow-hidden sm:items-center" style={{ background: NAVY }}>
      {/* Photo sits in the right ~3/4 on large screens so the building clears the text */}
      <div className="absolute inset-0 lg:left-[22%]">
        <Image key={img.position} src={img.src} alt={img.alt} fill priority={priority} sizes="(max-width: 1024px) 100vw, 78vw" className="object-cover" style={{ objectPosition: img.position }} />
      </div>
      <div className="pointer-events-none absolute inset-0 bg-[linear-gradient(90deg,rgba(11,33,68,1)_0%,rgba(11,33,68,0.95)_24%,rgba(11,33,68,0.55)_45%,rgba(11,33,68,0)_68%)] max-sm:hidden" />
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#0b2144] via-[#0b2144]/70 to-[#0b2144]/10 sm:from-[#0b2144]/60 sm:via-transparent sm:to-transparent" />

      <div className="tone-dark relative z-10 mx-auto w-full max-w-[1280px] px-4 pt-28 pb-16 sm:px-6 sm:py-[clamp(1.5rem,6vh,4rem)] lg:px-12">
        <div className="flex items-center gap-4">
          <p className="text-xs font-bold tracking-[0.22em] text-blue uppercase sm:text-sm">Anaşehir Koleji | 2005’ten beri</p>
          <span className="hidden h-px w-20 bg-blue/60 sm:block" aria-hidden />
        </div>

        <h1 className="display mt-5 text-[2.3rem] leading-[1.06] font-bold tracking-tight sm:text-[3.4rem] lg:text-[4rem]">
          {site.heroHeadline.map((line) => (
            <span key={line} className="block">
              {line}
            </span>
          ))}
        </h1>

        <div className="relative mt-5 inline-block">
          <p className="display text-[1.75rem] text-blue italic sm:text-[2.4rem]">{site.slogan}</p>
          <svg viewBox="0 0 400 18" preserveAspectRatio="none" className="absolute -bottom-3 left-0 h-3 w-[105%] text-red" aria-hidden>
            <path d="M2 14 C 90 4, 240 2, 398 6" fill="none" stroke="currentColor" strokeWidth="4.5" strokeLinecap="round" />
          </svg>
        </div>

        <div className="mt-10 flex flex-wrap items-center gap-3 sm:gap-4">
          {campaignOpen ? (
            <>
              <BtnPrimary href={bursluluk.href} size="lg">Bursluluk Sınavına Başvur</BtnPrimary>
              <BtnLine href="/kayit-iletisim#kampus-turu" size="lg">Kampüsü Keşfet</BtnLine>
            </>
          ) : (
            <>
              <BtnPrimary href="/kayit-iletisim#kampus-turu" size="lg">Kampüsü Keşfet</BtnPrimary>
              <BtnLine href="/kayit-iletisim#on-kayit" size="lg">Kayıt Görüşmesi Planla</BtnLine>
            </>
          )}
          <span className="flex items-center gap-3 pl-1 font-semibold text-white/95 sm:text-lg">
            <span className="flex h-12 w-12 items-center justify-center rounded-full ring-2 ring-white/70">
              <Play className="h-4 w-4 translate-x-[1px]" fill="currentColor" aria-hidden />
            </span>
            Tanıtım Filmi — Yakında
          </span>
        </div>

        <ul className="mt-12 flex flex-wrap items-center gap-y-3">
          {values.map((v, i) => (
            <li key={v.label} className={`flex items-center gap-2.5 pr-6 font-semibold sm:text-lg ${i > 0 ? "border-l border-white/25 pl-6" : ""}`}>
              <v.icon className="h-6 w-6 text-blue" strokeWidth={1.7} aria-hidden />
              {v.label}
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}

/* ── Slider ──────────────────────────────────────────────────────────────── */
export function HomeHero() {
  const campaignOpen = useCampaignPhase() === "open";
  const isMobile = useIsMobile();
  const bannerKeys = bursluluk.banners.map((_, i) => `banner-${i}` as const);
  const slides: string[] = campaignOpen ? ["bursluluk", ...bannerKeys, "campus"] : ["campus"];
  const [current, setCurrent] = useState(0);
  const [paused, setPaused] = useState(false);
  const active = current % slides.length;

  useEffect(() => {
    if (slides.length < 2 || paused) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const t = setInterval(() => setCurrent((c) => (c + 1) % slides.length), INTERVAL_MS);
    return () => clearInterval(t);
  }, [slides.length, paused]);

  const label = (key: string) =>
    key === "campus" ? "Anaşehir Koleji" : key === "bursluluk" ? "Bursluluk Sınavı" : `Bursluluk Sınavı afişi ${Number(key.slice(7)) + 1}`;

  return (
    <section
      className="relative isolate grid min-h-[calc(100svh-var(--header))] overflow-hidden text-white"
      onFocus={(e) => e.target.matches(":focus-visible") && setPaused(true)}
      onBlur={() => setPaused(false)}
      aria-roledescription="carousel"
      aria-label="Öne çıkanlar"
      style={{ background: NAVY }}
    >
      {slides.map((key, i) => {
        const on = i === active;
        return (
          <div
            key={key}
            role="group"
            aria-roledescription="slide"
            aria-label={`${i + 1} / ${slides.length}: ${label(key)}`}
            aria-hidden={!on}
            inert={!on}
            className={`col-start-1 row-start-1 transition-opacity duration-1000 ease-in-out ${on ? "z-10 opacity-100" : "z-0 opacity-0"}`}
          >
            {key === "bursluluk" ? (
              <BurslulukSlide priority={i === 0} />
            ) : key.startsWith("banner-") ? (
              <BannerSlide banner={bursluluk.banners[Number(key.slice(7))]} priority={i === 0} />
            ) : (
              <CampusSlide priority={i === 0} isMobile={isMobile} campaignOpen={campaignOpen} />
            )}
          </div>
        );
      })}

      <div className="pointer-events-none absolute inset-x-0 top-6 z-20 flex justify-center sm:hidden">
        <Wordmark className="h-9 w-auto brightness-0 invert" />
      </div>

      {slides.length > 1 && (
        <div className="absolute inset-x-0 bottom-5 z-20 flex justify-center gap-2.5">
          {slides.map((key, i) => (
            <button
              key={key}
              type="button"
              onClick={() => setCurrent(i)}
              aria-label={`${label(key)} — ${i + 1}. görsel`}
              aria-current={i === active}
              className={`h-2 rounded-full transition-all duration-300 ${i === active ? "w-10 bg-white" : "w-5 bg-white/40 hover:bg-white/70"}`}
            />
          ))}
        </div>
      )}

      {/* Link for screen readers / keyboard to the campaign page */}
      {campaignOpen && (
        <Link href={bursluluk.href} className="sr-only">
          {bursluluk.pageTitle} sayfasına git <ArrowRight aria-hidden />
        </Link>
      )}
    </section>
  );
}
