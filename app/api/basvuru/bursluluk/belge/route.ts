import { phoneDigits } from "@/lib/formValidation";
import { lookupBelge } from "@/lib/panel";

/**
 * Giriş belgesi sorgulama: başvuru no + veli telefonu → the belge data from
 * the panel. POST so neither value ends up in URLs / access logs.
 */

const NOT_FOUND = "Bu bilgilerle eşleşen bir başvuru bulunamadı. Başvuru numaranızı ve başvuruda verdiğiniz telefonu kontrol edin.";
const SERVER = "Giriş belgesi şu anda sorgulanamıyor. Lütfen biraz sonra tekrar deneyin veya bizi arayın.";
const LIMITED = "Çok fazla deneme yaptınız. Lütfen birkaç dakika sonra tekrar deneyin.";

// Best-effort per-instance limit (the panel should limit too): 10 tries / 10 min per IP.
const WINDOW = 10 * 60 * 1000;
const MAX = 10;
const hits = new Map<string, number[]>();
function limited(ip: string) {
  const now = Date.now();
  const list = (hits.get(ip) ?? []).filter((t) => now - t < WINDOW);
  list.push(now);
  hits.set(ip, list);
  if (hits.size > 5000) hits.clear();
  return list.length > MAX;
}

export async function POST(request: Request) {
  const ip = request.headers.get("x-forwarded-for")?.split(",")[0]?.trim() || "unknown";
  if (limited(ip)) return Response.json({ error: LIMITED }, { status: 429 });

  let data: Record<string, unknown>;
  try {
    data = await request.json();
  } catch {
    return Response.json({ error: NOT_FOUND }, { status: 400 });
  }
  const basvuruNo = String(data.basvuruNo ?? "").trim().toUpperCase().replace(/\s+/g, "");
  const telefon = phoneDigits(String(data.telefon ?? ""));
  const fields: Record<string, string> = {};
  if (!/^[A-Z]{1,4}\d{4}-?\d{1,8}$/.test(basvuruNo)) fields.basvuruNo = "Başvuru numarasını BS2027-000123 biçiminde girin.";
  if (telefon.length < 10 || telefon.length > 12) fields.telefon = "Başvuruda verdiğiniz telefon numarasını girin.";
  if (Object.keys(fields).length) return Response.json({ error: "Lütfen bilgileri kontrol edin.", fields }, { status: 400 });

  try {
    const belge = await lookupBelge(basvuruNo, telefon);
    if (!belge) return Response.json({ error: NOT_FOUND }, { status: 404 });
    return Response.json({ belge });
  } catch (err) {
    console.error("[panel] belge lookup failed", err);
    return Response.json({ error: SERVER }, { status: 502 });
  }
}
