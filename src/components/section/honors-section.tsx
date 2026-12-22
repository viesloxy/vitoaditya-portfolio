"use client";

import BlurFade from "@/components/magicui/blur-fade";
import { Button } from "@/components/ui/button";
import { useLang } from "@/components/language-provider";
import { ArrowRightIcon } from "lucide-react";
import Link from "next/link";
import { CredentialCard } from "@/components/credential-card";

const BLUR_FADE_DELAY = 0.04;

export default function HonorsSection() {
  const { copy, t } = useLang();
  const maxPreview = 2;

  return (
    <section id="honors">
      <div className="flex min-h-0 flex-col gap-y-8">
        <div className="flex flex-col items-center justify-center gap-y-4">
          <div className="flex w-full items-center">
            <div className="h-px flex-1 bg-linear-to-r from-transparent from-5% via-border via-95% to-transparent" />
            <div className="z-10 rounded-xl border bg-primary px-4 py-1">
              <span className="text-sm font-medium text-background">
                {t("Honors & Awards", "Gelar Kehormatan & Penghargaan")}
              </span>
            </div>
            <div className="h-px flex-1 bg-linear-to-l from-transparent from-5% via-border via-95% to-transparent" />
          </div>
          <div className="flex flex-col items-center justify-center gap-y-3">
            <h2 className="text-center text-3xl font-bold tracking-tighter sm:text-4xl">
              {t("Awards & Recognitions", "Penghargaan & Pengakuan")}
            </h2>
            <p className="text-balance text-center text-muted-foreground md:text-lg/relaxed lg:text-base/relaxed xl:text-lg/relaxed">
              {t(
                "National filmmaking honors and software development achievements earned through competition and creativity.",
                "Penghargaan film nasional dan prestasi software development yang diraih lewat kompetisi dan kreativitas."
              )}
            </p>
          </div>
        </div>
        <div className="mx-auto grid max-w-[800px] auto-rows-fr grid-cols-1 gap-3 sm:grid-cols-2">
          {copy.honors.slice(0, maxPreview).map((honor, id) => (
            <BlurFade
              key={honor.title}
              delay={BLUR_FADE_DELAY * 14 + id * 0.05}
              className="h-full"
            >
              <CredentialCard item={honor} />
            </BlurFade>
          ))}
        </div>
        <div className="flex justify-center pt-2">
          <Button asChild variant="outline" className="gap-2">
            <Link href="/honors">
              {t("View all honors", "Lihat semua penghargaan")}
              <ArrowRightIcon className="size-4" aria-hidden />
            </Link>
          </Button>
        </div>
      </div>
    </section>
  );
}
