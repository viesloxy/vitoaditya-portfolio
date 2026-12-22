"use client";

import BlurFade from "@/components/magicui/blur-fade";
import { MoreCard } from "@/components/more-card";
import { useLang } from "@/components/language-provider";
import { ArrowLeftIcon } from "lucide-react";
import Link from "next/link";
import { CredentialCard } from "@/components/credential-card";

const BLUR_FADE_DELAY = 0.04;

export default function CertificatesPage() {
  const { copy, t } = useLang();

  const allCertificates = [
    ...copy.detailedCertificates,
    ...copy.certifications,
  ];

  return (
    <main className="flex min-h-dvh flex-col gap-10">
      <section>
        <BlurFade delay={BLUR_FADE_DELAY}>
          <Link
            href="/"
            className="inline-flex items-center gap-1.5 text-sm text-muted-foreground transition-colors hover:text-foreground"
          >
            <ArrowLeftIcon className="size-3.5" aria-hidden />
            {t("Back to home", "Kembali ke beranda")}
          </Link>
        </BlurFade>
      </section>

      <section>
        <div className="flex flex-col items-center justify-center gap-y-4">
          <div className="flex w-full items-center">
            <div className="h-px flex-1 bg-linear-to-r from-transparent from-5% via-border via-95% to-transparent" />
            <div className="z-10 rounded-xl border bg-primary px-4 py-1">
              <span className="text-sm font-medium text-background">
                {t("Licenses & Certifications", "Lisensi & Sertifikasi")}
              </span>
            </div>
            <div className="h-px flex-1 bg-linear-to-l from-transparent from-5% via-border via-95% to-transparent" />
          </div>
          <BlurFade delay={BLUR_FADE_DELAY * 3}>
            <h1 className="text-center text-2xl font-bold tracking-tighter sm:text-3xl">
              {t(
                "All Certificates & Credentials",
                "Semua Sertifikat & Kredensial"
              )}
            </h1>
          </BlurFade>
          <BlurFade delay={BLUR_FADE_DELAY * 4}>
            <p className="max-w-lg text-balance text-center text-muted-foreground">
              {t(
                "A collection of professional certifications, course completions, and credentials earned through continuous learning.",
                "Kumpulan sertifikasi profesional, penyelesaian kursus, dan kredensial yang diperoleh lewat pembelajaran berkelanjutan."
              )}
            </p>
          </BlurFade>
        </div>
      </section>

      <section>
        <div className="mx-auto grid max-w-[800px] auto-rows-fr grid-cols-1 gap-3 sm:grid-cols-2">
          {allCertificates.map((cert, id) => (
            <BlurFade
              key={`${cert.title}-${id}`}
              delay={BLUR_FADE_DELAY * 5 + id * 0.04}
              className="h-full"
            >
              <CredentialCard item={cert} />
            </BlurFade>
          ))}
        </div>
      </section>

      <section>
        <BlurFade delay={BLUR_FADE_DELAY * 12}>
          <MoreCard
            text={t(
              "More credentials and certificates can be found on my LinkedIn profile.",
              "Kredensial dan sertifikat lainnya dapat dilihat di profil LinkedIn saya."
            )}
            linkLabel={t("View on LinkedIn", "Lihat di LinkedIn")}
            href={copy.contact.social.LinkedIn.url}
          />
        </BlurFade>
      </section>
    </main>
  );
}
