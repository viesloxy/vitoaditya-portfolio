/* eslint-disable @next/next/no-img-element */
"use client";

import { useLang } from "@/components/language-provider";
import { Button } from "@/components/ui/button";
import pages from "@/data/cv-pages.json";
import { cn } from "@/lib/utils";
import { ArrowUpRight, DownloadIcon, X, ZoomIn, ZoomOut } from "lucide-react";
import {
  createContext,
  useCallback,
  useContext,
  useId,
  useRef,
  useState,
  type ReactNode,
} from "react";

const ResumePreviewContext = createContext<(() => void) | null>(null);

/**
 * Holds the single CV dialog shared by every CV button on the site.
 * Pages are images because phone browsers cannot show a PDF inside a page.
 */
export function ResumePreviewProvider({ children }: { children: ReactNode }) {
  const { copy, t } = useLang();
  const dialog = useRef<HTMLDialogElement>(null);
  const heading = useId();
  const [open, setOpen] = useState(false);
  const [zoomed, setZoomed] = useState(false);

  const openPreview = useCallback(() => {
    if (dialog.current?.open) return;
    setOpen(true);
    dialog.current?.showModal();
  }, []);

  const zoomLabel = zoomed ? t("Zoom out", "Perkecil") : t("Zoom in", "Perbesar");

  return (
    <ResumePreviewContext.Provider value={openPreview}>
      {children}
      <dialog
        ref={dialog}
        aria-labelledby={heading}
        className="m-auto h-[94dvh] max-h-none w-[calc(100%-1rem)] max-w-4xl overflow-hidden rounded-xl border bg-background p-0 text-foreground shadow-xl backdrop:bg-black/55 backdrop:backdrop-blur-sm open:flex open:flex-col"
        onClose={() => {
          setOpen(false);
          setZoomed(false);
        }}
        onClick={(event) => {
          if (event.target === event.currentTarget) event.currentTarget.close();
        }}
      >
        <header className="flex items-center justify-between gap-2 border-b py-2 pr-2 pl-4 sm:pl-6">
          <h2 id={heading} className="truncate font-semibold tracking-tight">
            {t("Resume", "CV")}
            <span className="hidden sm:inline"> · {copy.name}</span>
          </h2>
          <div className="flex shrink-0 items-center gap-1">
            <Button
              variant="ghost"
              size="icon"
              className="size-11"
              aria-label={zoomLabel}
              title={zoomLabel}
              onClick={() => setZoomed((value) => !value)}
            >
              {zoomed ? <ZoomOut aria-hidden /> : <ZoomIn aria-hidden />}
            </Button>
            <Button asChild variant="ghost" className="h-11 px-3">
              <a href={copy.resumeUrl} target="_blank" rel="noopener noreferrer">
                {t("Open PDF", "Buka PDF")}
                <ArrowUpRight aria-hidden />
              </a>
            </Button>
            <Button asChild variant="outline" className="h-11 w-11 px-0 sm:w-auto sm:px-4">
              <a href={copy.resumeUrl} download aria-label={t("Download PDF", "Unduh PDF")}>
                <DownloadIcon aria-hidden />
                <span className="hidden sm:inline">{t("Download", "Unduh")}</span>
              </a>
            </Button>
            <Button
              variant="ghost"
              size="icon"
              className="size-11"
              aria-label={t("Close preview", "Tutup pratinjau")}
              onClick={() => dialog.current?.close()}
            >
              <X aria-hidden />
            </Button>
          </div>
        </header>
        {open && (
          <div
            data-lenis-prevent
            tabIndex={0}
            role="region"
            aria-label={t("Resume pages", "Halaman CV")}
            className="flex-1 overflow-auto overscroll-contain bg-muted p-2 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-inset sm:p-4"
          >
            <div className={cn("space-y-2 sm:space-y-4", zoomed ? "w-[220%] sm:w-[150%]" : "w-full")}>
              {pages.map((page, index) => (
                <div key={page.src} className="relative bg-white shadow-sm">
                  <img
                    src={page.src}
                    width={page.width}
                    height={page.height}
                    loading={index === 0 ? "eager" : "lazy"}
                    alt={t(
                      `Resume of ${copy.name}, page ${index + 1} of ${pages.length}. Open the PDF for selectable text.`,
                      `CV ${copy.name}, halaman ${index + 1} dari ${pages.length}. Buka PDF untuk teks yang bisa dipilih.`
                    )}
                    className="block h-auto w-full"
                  />
                  {page.links.map((link) => (
                    <a
                      key={`${link.top}-${link.left}`}
                      href={link.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`${link.label}: ${link.href}`}
                      title={link.href}
                      className="absolute rounded-xs hover:bg-blue-500/15 focus-visible:outline-2 focus-visible:outline-blue-600"
                      style={{
                        left: `${link.left}%`,
                        top: `${link.top}%`,
                        width: `${link.width}%`,
                        height: `${link.height}%`,
                      }}
                    />
                  ))}
                </div>
              ))}
            </div>
          </div>
        )}
      </dialog>
    </ResumePreviewContext.Provider>
  );
}

export function useResumePreview() {
  const openPreview = useContext(ResumePreviewContext);
  if (!openPreview) {
    throw new Error("useResumePreview must be used within a ResumePreviewProvider");
  }
  return openPreview;
}
