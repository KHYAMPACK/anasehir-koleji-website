import type { Metadata } from "next";
import { BelgeSorgula } from "@/components/campaign/BelgeSorgula";
import { Section } from "@/components/PageHero";
import { bursluluk } from "@/lib/campaign";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: `${bursluluk.pageTitle} Giriş Belgesi`,
  description: `${site.name} ${bursluluk.pageTitle} giriş belgesi sorgulama.`,
  robots: { index: false },
};

export default function GirisBelgesiPage() {
  return (
    <Section
      tone="ice"
      eyebrow={bursluluk.pageTitle}
      title="Giriş Belgesi Sorgula"
      lead="Başvuru numaranızı ve başvuruda verdiğiniz veli telefonunu girerek giriş belgenizi görüntüleyebilir, yazdırabilir veya PDF olarak kaydedebilirsiniz. Belge sınav günü öğrencimizin yanında bulunmalıdır."
    >
      <BelgeSorgula />
    </Section>
  );
}
