"use client";

import BlurFade from "@/components/magicui/blur-fade";
import { Button } from "@/components/ui/button";
import { useLang } from "@/components/language-provider";
import { ArrowRightIcon } from "lucide-react";
import Link from "next/link";
import { CredentialCard } from "@/components/credential-card";

const BLUR_FADE_DELAY = 0.04;

export default function CertificationsSection() {
  const { copy, t } = useLang();
  const maxPreview = 2;

  const previewItems = [
    copy.detailedCertificates.find(
      (c) =>
        c.title === "Junior Web Developer (Vocational School Graduate Academy)" &&
        c.dates === "Sep 2025"
    ),
    copy.certifications.find(
      (c) => c.title === "Graphic and Multimedia Designer"
    ),
  ].filter((c): c is NonNullable<typeof c> => !!c).slice(0, maxPreview);

  return (
    <section id="certifications">
      <div className="flex min-h-0 flex-col gap-y-8">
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
          <div className="flex flex-col items-center justify-center gap-y-3">
            <h2 className="text-center text-3xl font-bold tracking-tighter sm:text-4xl">
              {t(
                "Professional Credentials",
                "Kredensial Profesional"
              )}
            </h2>
            <p className="text-balance text-center text-muted-foreground md:text-lg/relaxed lg:text-base/relaxed xl:text-lg/relaxed">
              {t(
                "Nationally recognized certifications from BNSP and industry training programs, plus recent development credentials.",
                "Sertifikasi yang diakui secara nasional dari BNSP dan program pelatihan industri, serta kredensial pengembangan terbaru."
              )}
            </p>
          </div>
        </div>
        <div className="mx-auto grid max-w-[800px] auto-rows-fr grid-cols-1 gap-3 sm:grid-cols-2">
          {previewItems.map((cert, id) => (
            <BlurFade
              key={cert.title}
              delay={BLUR_FADE_DELAY * 15 + id * 0.05}
              className="h-full"
            >
              <CredentialCard item={cert} />
            </BlurFade>
          ))}
        </div>
        <div className="flex justify-center pt-2">
          <Button asChild variant="outline" className="gap-2">
            <Link href="/certificates">
              {t("View all certificates", "Lihat semua sertifikat")}
              <ArrowRightIcon className="size-4" aria-hidden />
            </Link>
          </Button>
        </div>
      </div>
    </section>
  );
}
