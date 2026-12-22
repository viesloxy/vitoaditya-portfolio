"use client";

import { Button } from "@/components/ui/button";
import { useLang } from "@/components/language-provider";
import { useState } from "react";

export type ProjectCategory = "fullstack" | "frontend" | "backend" | "uiux";

interface ProjectFilterProps {
  counts: Record<"all" | ProjectCategory, number>;
  onChange: (category: "all" | ProjectCategory) => void;
  selected: "all" | ProjectCategory;
}

export function ProjectFilter({ counts, onChange, selected }: ProjectFilterProps) {
  const { t } = useLang();
  const [announcement, setAnnouncement] = useState("");
  const options = [
    { id: "all", en: "All", idLabel: "Semua" },
    { id: "fullstack", en: "Full-stack", idLabel: "Full-stack" },
    { id: "frontend", en: "Frontend", idLabel: "Frontend" },
    { id: "backend", en: "Backend", idLabel: "Backend" },
    { id: "uiux", en: "UI/UX", idLabel: "UI/UX" },
  ] as const;

  return (
    <div className="w-full space-y-2" aria-label={t("Filter projects by type", "Filter proyek berdasarkan jenis")}>
      <div className="flex flex-wrap justify-center gap-2" role="group" aria-label={t("Project type", "Jenis proyek")}>
        {options.map(({ id, en, idLabel }) => (
          <Button
            key={id}
            type="button"
            variant={selected === id ? "default" : "outline"}
            aria-pressed={selected === id}
            className="min-h-11"
            onClick={() => {
              onChange(id);
              setAnnouncement(t(`${counts[id]} projects`, `${counts[id]} proyek`));
            }}
          >
            {t(en, idLabel)}
            <span className="text-xs tabular-nums opacity-75">{counts[id]}</span>
          </Button>
        ))}
      </div>
      <p className="sr-only" role="status" aria-live="polite">{announcement}</p>
    </div>
  );
}
