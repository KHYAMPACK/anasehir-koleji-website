"use client";

import { useState } from "react";
import { FieldError, fieldProps, readErrorResponse, useFieldErrors } from "../FormErrors";
import { GirisBelgesi, type BelgeData } from "./GirisBelgesi";

const GENERIC = "Giriş belgesi şu anda sorgulanamıyor. Lütfen biraz sonra tekrar deneyin veya bizi arayın.";

/** Başvuru no + veli telefonu → the printable giriş belgesi (with salon/sıra once assigned). */
export function BelgeSorgula() {
  const [belge, setBelge] = useState<BelgeData | null>(null);
  const [sending, setSending] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const { errors, show, clear, reset } = useFieldErrors();

  const field = "w-full min-w-0 rounded-xl border border-line bg-canvas px-3 py-2.5 text-ink";
  const fp = (name: string) => fieldProps(name, errors, field);

  if (belge) {
    return (
      <div className="grid gap-4">
        {!(belge.salon && belge.sira) && (
          <p role="status" className="rounded-[12px] border-l-4 border-blue bg-blue-soft px-4 py-3 text-sm text-ink">
            Salon ve sıra numaranız henüz belirlenmedi. Belirlendiğinde bu sayfadan tekrar sorgulayarak güncel belgenizi
            alabilirsiniz.
          </p>
        )}
        <GirisBelgesi data={belge} />
        <button type="button" onClick={() => setBelge(null)} className="justify-self-start text-sm font-semibold text-blue">
          Başka bir başvuru sorgula
        </button>
      </div>
    );
  }

  return (
    <form
      noValidate
      onChange={(e) => {
        const t = e.target as unknown as { name?: string };
        if (t.name) clear(t.name);
      }}
      onSubmit={async (e) => {
        e.preventDefault();
        if (sending) return;
        const form = e.currentTarget;
        const fd = new FormData(form);
        setError(null);
        reset();
        setSending(true);
        try {
          const res = await fetch("/api/basvuru/bursluluk/belge", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ basvuruNo: fd.get("basvuruNo"), telefon: fd.get("telefon") }),
          });
          if (res.ok) {
            const { belge } = (await res.json()) as { belge: BelgeData };
            setBelge(belge);
          } else {
            const { message, fields } = await readErrorResponse(res, GENERIC);
            setError(message);
            show(form, fields);
          }
        } catch {
          setError(GENERIC);
        } finally {
          setSending(false);
        }
      }}
      className="tone-paper grid max-w-xl gap-4 rounded-[16px] bg-panel p-5 text-ink shadow-sm sm:p-6"
    >
      <label className="grid min-w-0 gap-1 text-sm">
        Başvuru numarası *
        <input required autoComplete="off" placeholder="BS2027-000123" style={{ textTransform: "uppercase" }} {...fp("basvuruNo")} />
        <FieldError name="basvuruNo" errors={errors} />
      </label>
      <label className="grid min-w-0 gap-1 text-sm">
        Başvuruda verdiğiniz veli telefonu *
        <input required type="tel" autoComplete="tel" placeholder="0532 123 45 67" {...fp("telefon")} />
        <FieldError name="telefon" errors={errors} />
      </label>
      {error && (
        <p role="alert" className="rounded-[12px] border-l-4 border-red bg-blush px-4 py-3 text-sm font-semibold text-ink">
          {error}
        </p>
      )}
      <button
        type="submit"
        disabled={sending}
        className="rounded-full bg-red px-5 py-2.5 text-sm font-semibold text-white hover:bg-red-hover disabled:cursor-wait disabled:opacity-60"
      >
        {sending ? "Sorgulanıyor…" : "Giriş Belgemi Göster"}
      </button>
    </form>
  );
}
