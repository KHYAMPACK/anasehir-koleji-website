"use client";

import Image from "next/image";
import { useEffect, useSyncExternalStore } from "react";
import { createPortal } from "react-dom";
import { Printer } from "lucide-react";
import { bursluluk, examDateLabel } from "@/lib/campaign";
import { campuses } from "@/lib/campuses";
import { site } from "@/lib/site";

/** What the panel gives us for one application. */
export type BelgeData = {
  basvuruNo: string;
  ogrenciAd: string;
  sinif: string;
  /** "10:00" / "14:00" as stored by the form. */
  seans: string;
  salon: string | null;
  sira: string | null;
};

const RED = "#e30613";
const BLUE = "#0a8fd1";
const LABEL_BG = "#d8eaf6";

/** "14:00" → "2. Seans · 14.00" (falls back to the raw value). */
function seansLabel(v: string) {
  const time = v.replace(":", ".");
  const s = bursluluk.sessions.find((x) => x.time === time);
  return s ? `${s.label} · ${s.time}` : time;
}

function Rows({ rows }: { rows: [string, React.ReactNode][] }) {
  return (
    <dl className="grid grid-cols-[minmax(0,38%)_minmax(0,1fr)] border-t border-l border-[#b9cbe0] text-[13px] leading-snug print:text-[11px]">
      {rows.map(([k, v]) => (
        <div key={k} className="contents">
          <dt className="border-r border-b border-[#b9cbe0] px-3 py-1.5 font-bold print:py-[3px]" style={{ background: LABEL_BG }}>
            {k}:
          </dt>
          <dd className="border-r border-b border-[#b9cbe0] px-3 py-1.5 break-words print:py-[3px]">{v}</dd>
        </div>
      ))}
    </dl>
  );
}

/** The belge itself: A4-proportioned, fixed colours so it prints the same on every device. */
export function Belge({ d }: { d: BelgeData }) {
  const b = bursluluk.belge;
  const date = bursluluk.details.find((x) => x.label === "Sınav tarihi")?.value ?? examDateLabel() ?? "";
  const assigned = Boolean(d.salon && d.sira);
  const sinif = /^\d+$/.test(d.sinif) ? `${d.sinif}. Sınıf` : d.sinif;
  const box = (v: string | null) => (
    // Salon is text like "1. Kat 1. Salon"; sıra is short like "01".
    <span
      className={`inline-flex min-w-14 justify-center rounded-md bg-[#d8eaf6] px-4 py-0.5 font-extrabold text-[#14233a] ${
        (v ?? "").length > 4 ? "text-base sm:text-lg print:text-base" : "text-2xl"
      }`}
    >
      {v ?? "—"}
    </span>
  );

  return (
    <article
      className="belge mx-auto w-full max-w-[794px] bg-white p-5 text-[#14233a] sm:p-8 print:p-0"
      style={{ printColorAdjust: "exact", WebkitPrintColorAdjust: "exact" }}
    >
      <header className="text-center">
        <Image src="/brand/anasehir-logo.png" alt={site.name} width={1384} height={416} className="mx-auto h-12 w-auto sm:h-14 print:h-11" />
        <p className="display mt-4 text-2xl font-extrabold tracking-tight sm:text-3xl print:mt-2 print:text-[1.6rem]" style={{ color: RED }}>
          ANAŞEHİR KOLEJİ
        </p>
        <p className="display text-xl font-extrabold tracking-tight sm:text-[1.7rem] print:text-[1.45rem]" style={{ color: BLUE }}>
          BURSLULUK SINAVI GİRİŞ BELGESİ
        </p>
        <p className="mt-1 text-sm italic print:text-xs">Bu belge sınav günü öğrencimizin yanında bulunmalıdır.</p>
      </header>

      <section className="mt-5 rounded-xl border-2 p-3 sm:p-4 print:mt-3 print:p-2.5" style={{ borderColor: RED }}>
        <Rows
          rows={[
            ["Başvuru No", <strong key="n">{d.basvuruNo}</strong>],
            ["Öğrenci Adı Soyadı", d.ogrenciAd],
            ["Sınıfı", sinif],
          ]}
        />
        <div
          className="my-3 flex flex-wrap items-center justify-center gap-x-8 gap-y-2 rounded-lg px-4 py-2 text-white print:my-2 print:py-1.5"
          style={{ background: RED }}
        >
          <span className="flex items-center gap-3 text-lg font-bold">Salon No: {box(d.salon)}</span>
          <span className="flex items-center gap-3 text-lg font-bold">Sıra No: {box(d.sira)}</span>
        </div>
        {!assigned && <p className="mb-3 text-center text-xs font-semibold" style={{ color: RED }}>{b.pendingNote}</p>}
        <Rows
          rows={[
            ["Sınav Tarihi", <strong key="t">{date}</strong>],
            ["Seans", seansLabel(d.seans)],
            ["Sınav Süresi", b.duration],
            ["Sınav Yeri", b.place],
            ["Kampüs", b.campus],
            ["Adres", campuses[0].address],
            ["İletişim", site.phoneDisplay],
            ["Web", site.web],
          ]}
        />
      </section>

      <div className="mt-4 grid gap-3 sm:grid-cols-2 print:mt-3">
        <section className="overflow-hidden rounded-xl border-2" style={{ borderColor: RED }}>
          <p className="px-4 py-2 text-sm font-extrabold text-white print:py-1 print:text-xs" style={{ background: RED }}>
            SINAV GÜNÜ HATIRLATMALARI
          </p>
          <ul className="list-disc space-y-1 py-3 pr-3 pl-8 text-[12px] leading-snug print:space-y-0.5 print:py-2 print:text-[10.5px] marker:text-[#e30613]">
            {b.reminders.map((r) => (
              <li key={r}>{r}</li>
            ))}
          </ul>
        </section>
        <section className="overflow-hidden rounded-xl border-2" style={{ borderColor: BLUE }}>
          <p className="px-4 py-2 text-sm font-extrabold text-white print:py-1 print:text-xs" style={{ background: BLUE }}>
            ÖNEMLİ NOTLAR
          </p>
          <ul className="list-disc space-y-1 py-3 pr-3 pl-8 text-[12px] leading-snug print:space-y-0.5 print:py-2 print:text-[10.5px] marker:text-[#0a8fd1]">
            {b.notes.map((r) => (
              <li key={r}>{r}</li>
            ))}
            <li>
              Sınav ile ilgili her türlü soru ve bilgi için <strong>{site.phoneDisplay}</strong> numaralı telefonu
              arayabilir veya {site.web} adresini ziyaret edebilirsiniz.
            </li>
          </ul>
        </section>
      </div>

      {/* Tear-off card handed in at the door */}
      <p className="mt-4 print:mt-3 border-t-2 border-dashed border-[#e30613] pt-1 text-[10px]" style={{ color: RED }} aria-hidden>
        ✂
      </p>
      <section className="mt-1 grid items-center gap-4 rounded-xl border-2 p-3 sm:grid-cols-[9rem_minmax(0,1fr)]" style={{ borderColor: RED }}>
        <Image src="/brand/anasehir-stacked.png" alt="" width={977} height={885} className="mx-auto h-20 w-auto print:h-16" />
        <div>
          <p className="display mb-2 rounded-md py-1 text-center text-lg print:mb-1.5 print:py-0.5 print:text-base font-extrabold text-white" style={{ background: RED }}>
            SINAV GİRİŞ KARTI
          </p>
          <Rows
            rows={[
              ["Başvuru No", d.basvuruNo],
              ["Öğrenci Adı Soyadı", d.ogrenciAd],
              ["Sınıfı", sinif],
              ["Salon No", <strong key="s">{d.salon ?? "—"}</strong>],
              ["Sıra No", <strong key="r">{d.sira ?? "—"}</strong>],
              ["Sınav Tarihi", <strong key="t">{date}</strong>],
              ["Seans", seansLabel(d.seans)],
              ["Kurum", site.name],
            ]}
          />
        </div>
      </section>
    </article>
  );
}

/**
 * On-screen preview + "Yazdır / PDF olarak kaydet". The print copy is portalled
 * straight into <body> so it prints on its own (outside dialogs/sheets); see
 * the `printing-belge` rules in globals.css.
 */
export function GirisBelgesi({ data }: { data: BelgeData }) {
  // false during SSR / hydration, true on the client (portal target exists).
  const mounted = useSyncExternalStore(
    () => () => {},
    () => true,
    () => false,
  );
  useEffect(() => {
    const done = () => document.body.classList.remove("printing-belge");
    window.addEventListener("afterprint", done);
    return () => window.removeEventListener("afterprint", done);
  }, []);

  const print = () => {
    document.body.classList.add("printing-belge");
    window.print();
  };

  return (
    <div className="grid gap-4">
      <button
        type="button"
        onClick={print}
        className="inline-flex items-center justify-center gap-2 justify-self-start rounded-full bg-red px-5 py-2.5 text-sm font-semibold text-white hover:bg-red-hover"
      >
        <Printer className="h-4 w-4" aria-hidden />
        Yazdır / PDF olarak kaydet
      </button>
      <div className="overflow-x-auto rounded-[14px] shadow-sm ring-1 ring-line">
        <Belge d={data} />
      </div>
      {mounted &&
        createPortal(
          <div className="belge-print hidden">
            <Belge d={data} />
          </div>,
          document.body,
        )}
    </div>
  );
}
