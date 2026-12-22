/* eslint-disable @next/next/no-img-element */
"use client";

import { cn } from "@/lib/utils";
import { GlobeIcon } from "lucide-react";
import { ItemPreview } from "./item-preview";
import { useLang } from "./language-provider";
import { useState } from "react";
import Markdown from "react-markdown";

function getInitials(title: string) {
  const words = title
    .replace(/[^\p{L}\p{N}\s]/gu, " ")
    .split(/\s+/)
    .filter(Boolean);
  if (words.length === 0) return "";
  if (words.length === 1) return words[0].slice(0, 1).toUpperCase();
  return (words[0][0] + words[1][0]).toUpperCase();
}

function ProjectMedia({
  src,
  video,
  poster,
  alt,
  title,
  expanded = false,
}: {
  src: string;
  video?: string;
  poster?: string;
  alt: string;
  title: string;
  expanded?: boolean;
}) {
  const [imageError, setImageError] = useState(false);
  const style = expanded ? "max-h-[50dvh] w-full rounded-lg bg-muted object-contain" : "h-48 w-full object-cover";

  if (video && poster) {
    return (
      <video
        className={style}
        controls={expanded}
        src={video}
        poster={poster}
        muted
        loop
        autoPlay
        playsInline
        preload="metadata"
        aria-label={`${title} preview`}
      />
    );
  }

  if (!src || imageError) {
    return (
      <div className="relative flex h-48 w-full items-center justify-center overflow-hidden bg-muted/20">
        <div
          aria-hidden
          className="absolute inset-0 bg-linear-to-br from-muted/60 via-transparent to-transparent"
        />
        <span className="relative text-4xl font-semibold tracking-tighter text-muted-foreground/40">
          {getInitials(title)}
        </span>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      loading="lazy"
      className={style}
      onError={() => setImageError(true)}
    />
  );
}

function LinkIcon({ icon }: { icon: string }) {
  if (icon === "figma") {
    return (
      <svg className="size-3" viewBox="0 0 24 24" fill="currentColor" aria-hidden>
        <path d="M15.852 8.981h-4.588V0h4.588c2.476 0 4.49 2.014 4.49 4.49s-2.014 4.491-4.49 4.491zM12.735 7.51h3.117c1.665 0 3.019-1.355 3.019-3.019s-1.355-3.019-3.019-3.019h-3.117V7.51zm0 1.471H8.148c-2.476 0-4.49-2.014-4.49-4.49S5.672 0 8.148 0h4.588v8.981zm-4.587-7.51c-1.665 0-3.019 1.355-3.019 3.019s1.354 3.02 3.019 3.02h3.117V1.471H8.148zm4.587 15.019H8.148c-2.476 0-4.49-2.014-4.49-4.49s2.014-4.49 4.49-4.49h4.588v8.98zM8.148 8.981c-1.665 0-3.019 1.355-3.019 3.019s1.355 3.019 3.019 3.019h3.117V8.981H8.148zM8.172 24c-2.489 0-4.515-2.014-4.515-4.49s2.014-4.49 4.49-4.49h4.588v4.441c0 2.503-2.047 4.539-4.563 4.539zm-.024-7.51a3.023 3.023 0 0 0-3.019 3.019c0 1.665 1.365 3.019 3.044 3.019 1.705 0 3.093-1.376 3.093-3.068v-2.97H8.148zm7.704 0h-.098c-2.476 0-4.49-2.014-4.49-4.49s2.014-4.49 4.49-4.49h.098c2.476 0 4.49 2.014 4.49 4.49s-2.014 4.49-4.49 4.49zm-.097-7.509c-1.665 0-3.019 1.355-3.019 3.019s1.355 3.019 3.019 3.019h.098c1.665 0 3.019-1.355 3.019-3.019s-1.355-3.019-3.019-3.019h-.098z" />
      </svg>
    );
  }
  if (icon === "github") {
    return (
      <svg className="size-3" viewBox="0 0 24 24" fill="currentColor" aria-hidden>
        <path d="M12 .5C5.65.5.5 5.65.5 12c0 5.08 3.29 9.39 7.86 10.91.58.11.79-.25.79-.55v-2.15c-3.2.7-3.87-1.36-3.87-1.36-.52-1.33-1.28-1.69-1.28-1.69-1.05-.72.08-.7.08-.7 1.16.08 1.77 1.19 1.77 1.19 1.03 1.77 2.7 1.26 3.36.96.1-.75.4-1.26.73-1.55-2.55-.29-5.23-1.28-5.23-5.68 0-1.26.45-2.29 1.19-3.09-.12-.29-.52-1.46.11-3.05 0 0 .97-.31 3.18 1.18a11 11 0 0 1 5.79 0c2.2-1.49 3.17-1.18 3.17-1.18.63 1.59.24 2.76.12 3.05.74.8 1.18 1.83 1.18 3.09 0 4.41-2.69 5.38-5.25 5.66.41.36.78 1.05.78 2.12v3.15c0 .31.21.67.8.56A11.52 11.52 0 0 0 23.5 12C23.5 5.65 18.35.5 12 .5Z" />
      </svg>
    );
  }
  return <GlobeIcon className="size-3" aria-hidden />;
}

interface ProjectLink {
  type: string;
  href: string;
  icon: string;
}

interface Props {
  title: string;
  href?: string;
  description: string;
  dates: string;
  tags: readonly string[];
  image?: string;
  video?: string;
  poster?: string;
  links?: readonly ProjectLink[];
  className?: string;
}

export function ProjectCard({
  title,
  href,
  description,
  dates,
  tags,
  image,
  video,
  poster,
  links,
  className,
}: Props) {
  const { t } = useLang();
  const media = { src: image || "", video, poster, alt: title, title };
  const actions = (links ?? []).map(({ type, href }) => ({
    href,
    label: type === "Source" ? t("Source code", "Kode sumber") : type,
  }));
  if (href && !actions.some((action) => action.href === href)) {
    actions.push({ href, label: t("Open project", "Buka proyek") });
  }
  const badges = tags.length > 0 && (
    <div className="mt-auto flex flex-wrap gap-1">
      {tags.map((tag) => (
        <span key={tag} className="h-6 w-fit rounded-md border border-border px-2 text-[11px] leading-6 font-medium text-muted-foreground">
          {tag}
        </span>
      ))}
    </div>
  );
  return (
    <div
      className={cn(
        "relative flex h-full cursor-pointer flex-col overflow-hidden rounded-xl border border-border transition-all duration-200 hover:ring-2 hover:ring-muted",
        className
      )}
    >
      <div className="relative shrink-0">
        <ProjectMedia {...media} />
        {links && links.length > 0 && (
          <div className="absolute top-2 right-2 flex flex-wrap gap-2">
            {links.map((link) => (
              <span key={link.href} className="flex items-center gap-1.5 rounded-md bg-primary px-2 py-1 text-xs text-primary-foreground">
                <LinkIcon icon={link.icon} />
                {link.type}
              </span>
            ))}
          </div>
        )}
      </div>
      <div className="flex flex-1 flex-col gap-3 p-6">
        <div className="flex items-start justify-between gap-2">
          <div className="flex flex-col gap-1">
            <h3 className="font-semibold">{title}</h3>
            <time className="text-xs text-muted-foreground">{dates}</time>
          </div>
          <ItemPreview
            title={title}
            subtitle={dates}
            description={description}
            media={<ProjectMedia {...media} expanded />}
            tags={badges}
            actions={actions}
          />
        </div>
        <div className="prose max-w-full flex-1 text-pretty font-sans text-xs leading-relaxed text-muted-foreground dark:prose-invert">
          <Markdown>{description}</Markdown>
        </div>
        {badges}
      </div>
    </div>
  );
}
