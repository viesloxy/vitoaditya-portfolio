"use client";

import BlurFade from "@/components/magicui/blur-fade";
import { ProjectCard } from "@/components/project-card";
import { ProjectFilter, type ProjectCategory } from "@/components/project-filter";
import { MoreCard } from "@/components/more-card";
import { useLang } from "@/components/language-provider";
import { sortByNewest } from "@/lib/project-date";
import { ArrowLeftIcon } from "lucide-react";
import Link from "next/link";
import { useState } from "react";

const BLUR_FADE_DELAY = 0.04;

export default function ProjectsPage() {
  const { copy, t } = useLang();
  const [selectedCategory, setSelectedCategory] = useState<"all" | ProjectCategory>("all");

  const allProjects = sortByNewest([
    ...copy.projects
      .filter((project) => project.showInProjectsPage)
      .map((project) => ({ ...project, category: getProjectCategory(project.title) })),
    ...copy.designProjects
      .filter((project) => project.showInProjectsPage)
      .map((project) => ({ ...project, category: "uiux" as const })),
  ]);
  const projects = selectedCategory === "all"
    ? allProjects
    : allProjects.filter((project) => project.category === selectedCategory);
  const counts = allProjects.reduce(
    (result, project) => {
      result[project.category] += 1;
      return result;
    },
    { fullstack: 0, frontend: 0, backend: 0, uiux: 0 }
  );
  const filterCounts = { all: allProjects.length, ...counts };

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
                {t("My Projects", "Proyek Saya")}
              </span>
            </div>
            <div className="h-px flex-1 bg-linear-to-l from-transparent from-5% via-border via-95% to-transparent" />
          </div>
          <BlurFade delay={BLUR_FADE_DELAY * 2}>
            <h1 className="text-center text-2xl font-bold tracking-tighter sm:text-3xl">
              {t("All Projects", "Semua Proyek")}
            </h1>
          </BlurFade>
          <BlurFade delay={BLUR_FADE_DELAY * 3}>
            <p className="max-w-lg text-balance text-center text-muted-foreground">
              {t(
                "From open-source UMKM tools to AI platforms and award-winning class projects, here are all of my works.",
                "Dari tools UMKM open source sampai platform AI dan proyek kelas yang meraih penghargaan, berikut semua karya saya."
              )}
            </p>
          </BlurFade>
          <BlurFade delay={BLUR_FADE_DELAY * 4} className="w-full max-w-2xl">
            <ProjectFilter
              counts={filterCounts}
              onChange={setSelectedCategory}
              selected={selectedCategory}
            />
          </BlurFade>
        </div>
      </section>

      <section>
        <div className="mx-auto grid max-w-[800px] auto-rows-fr grid-cols-1 gap-3 sm:grid-cols-2">
          {projects.map((project, id) => (
            <BlurFade
              key={project.href || project.title}
              delay={BLUR_FADE_DELAY * 4 + id * 0.05}
              className="h-full"
            >
              <ProjectCard
                href={project.href}
                title={project.title}
                description={project.description}
                dates={project.dates}
                tags={project.technologies}
                image={"image" in project ? project.image : undefined}
                video={"video" in project ? project.video : undefined}
                poster={"poster" in project ? project.poster : undefined}
                links={project.links}
              />
            </BlurFade>
          ))}
        </div>
      </section>

      <section>
        <BlurFade delay={BLUR_FADE_DELAY * 12}>
          <MoreCard
            text={t(
              "More repositories and source code can be found on my GitHub profile.",
              "Lebih banyak repositori dan kode sumber dapat ditemukan di profil GitHub saya."
            )}
            linkLabel={t("View on GitHub", "Lihat di GitHub")}
            href={copy.contact.social.GitHub.url}
          />
        </BlurFade>
      </section>
    </main>
  );
}

function getProjectCategory(title: string): ProjectCategory {
  if (title === "NgawiMusical Backend") return "backend";
  if (title === "E-Ticketing Helpdesk Mobile App") return "fullstack";
  if (
    title === "Srikana Go" ||
    title === "Pastibelajarin Web" ||
    title === "CreTechin UI Design" ||
    title === "LiverCheck" ||
    title === "Personal Portfolio v1" ||
    title === "Personal Portfolio (Current)" ||
    title === "Formulir Pendaftaran IMPHNEN" ||
    title === "Top Elitis Film" ||
    title === "CreTechin Landing Page" ||
    title === "Rico & Afifa 3D Wedding Invitation" ||
    title === "Kantongek"
  ) {
    return "frontend";
  }
  return "fullstack";
}
