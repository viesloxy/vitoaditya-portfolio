"use client";

import { useLang } from "@/components/language-provider";
import { Button } from "@/components/ui/button";
import { ArrowUpRight, Eye, X } from "lucide-react";
import { useId, useRef, useState, type ReactNode } from "react";
import Markdown from "react-markdown";

interface PreviewProps {
  title: string;
  subtitle: string;
  description: string;
  media: ReactNode;
  tags?: ReactNode;
  actions: readonly { href: string; label: string }[];
}

export function ItemPreview({ title, subtitle, description, media, tags, actions }: PreviewProps) {
  const { t } = useLang();
  const dialog = useRef<HTMLDialogElement>(null);
  const heading = useId();
  const [open, setOpen] = useState(false);

  return (
    <>
      <button
        type="button"
        aria-haspopup="dialog"
        aria-label={`${t("Preview", "Pratinjau")}: ${title}`}
        className="cursor-pointer text-muted-foreground after:absolute after:inset-0 after:rounded-xl hover:text-foreground focus-visible:outline-none focus-visible:after:ring-2 focus-visible:after:ring-ring focus-visible:after:ring-inset"
        onClick={() => {
          setOpen(true);
          dialog.current?.showModal();
        }}
      >
        <Eye className="size-4" aria-hidden />
      </button>
      <dialog
        ref={dialog}
        aria-labelledby={heading}
        className="m-auto max-h-[90dvh] w-[calc(100%-2rem)] max-w-2xl cursor-auto overflow-hidden rounded-xl border bg-background p-0 text-foreground shadow-xl backdrop:bg-black/55 backdrop:backdrop-blur-sm open:flex open:flex-col"
        onClose={() => setOpen(false)}
        onClick={(event) => {
          if (event.target === event.currentTarget) event.currentTarget.close();
        }}
      >
        <header className="flex items-start justify-between gap-3 border-b p-4 sm:px-6">
          <div>
            <h2 id={heading} className="text-lg font-semibold tracking-tight">{title}</h2>
            <p className="mt-1 text-xs text-muted-foreground">{subtitle}</p>
          </div>
          <Button variant="ghost" size="icon" className="size-11 shrink-0" aria-label={t("Close preview", "Tutup pratinjau")} onClick={() => dialog.current?.close()}>
            <X aria-hidden />
          </Button>
        </header>
        {open && (
          <div className="space-y-4 overflow-y-auto overscroll-contain p-4 sm:p-6">
            {media}
            {description && <div className="prose max-w-none text-sm leading-relaxed text-muted-foreground dark:prose-invert"><Markdown>{description}</Markdown></div>}
            {tags}
          </div>
        )}
        {actions.length > 0 && (
          <footer className="flex flex-wrap justify-end gap-2 border-t px-4 py-3 sm:px-6">
            {actions.map(({ href, label }, index) => (
              <Button key={href} asChild variant={index ? "outline" : "default"} className="min-h-11">
                <a href={href} target="_blank" rel="noopener noreferrer">{label}<ArrowUpRight aria-hidden /></a>
              </Button>
            ))}
          </footer>
        )}
      </dialog>
    </>
  );
}
