/* eslint-disable @next/next/no-img-element */
"use client";

import { useState } from "react";
import Markdown from "react-markdown";
import { ItemPreview } from "./item-preview";
import { useLang } from "./language-provider";

interface Credential {
  title: string;
  place: string;
  dates: string;
  description: string;
  images: readonly string[];
  link: string;
}

export function CredentialCard({ item }: { item: Credential }) {
  const { t } = useLang();
  const [imageError, setImageError] = useState(false);
  const { title, place, dates, description, images, link } = item;
  const subtitle = `${place} · ${dates}`;
  const label = link.startsWith("https://www.linkedin.com/")
    ? t("View on LinkedIn", "Lihat di LinkedIn")
    : t("View certificate", "Lihat sertifikat");

  return (
    <article className="relative flex h-full cursor-pointer flex-col overflow-hidden rounded-xl border border-border transition-all duration-200 hover:ring-2 hover:ring-muted">
      {images[0] && !imageError ? (
        <img
          src={images[0]}
          alt={title}
          loading="lazy"
          className="h-48 w-full shrink-0 object-cover"
          onError={() => setImageError(true)}
        />
      ) : (
        <div className="flex h-48 items-center justify-center bg-muted/20 text-4xl font-semibold text-muted-foreground/40">
          {title.charAt(0)}
        </div>
      )}
      <div className="flex flex-1 flex-col gap-3 p-6">
        <div className="flex items-start justify-between gap-2">
          <div className="flex flex-col gap-1">
            <h3 className="font-semibold">{title}</h3>
            <p className="text-xs text-muted-foreground">{subtitle}</p>
          </div>
          <ItemPreview
            title={title}
            subtitle={subtitle}
            description={description}
            actions={[{ href: link, label }]}
            media={images.map((src, i) => (
              <img
                key={src}
                src={src}
                alt={`${title} (${i + 1}/${images.length})`}
                className="w-full rounded-lg border"
              />
            ))}
          />
        </div>
        {description && (
          <div className="prose max-w-full flex-1 text-pretty font-sans text-xs leading-relaxed text-muted-foreground dark:prose-invert">
            <Markdown>{description}</Markdown>
          </div>
        )}
      </div>
    </article>
  );
}
