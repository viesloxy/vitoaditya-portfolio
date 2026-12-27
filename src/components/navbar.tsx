"use client";

import { Dock, DockIcon } from "@/components/magicui/dock";
import { Separator } from "@/components/ui/separator";
import {
  Tooltip,
  TooltipArrow,
  TooltipContent,
  TooltipTrigger,
} from "@/components/ui/tooltip";
import { useLang } from "@/components/language-provider";
import { useResumePreview } from "@/components/resume-preview";
import { useEffect, useState } from "react";
import { Languages, MoonIcon, SunIcon } from "lucide-react";
import { useTheme } from "next-themes";
import { useModeAnimation } from "react-theme-switch-animation";

export default function Navbar() {
  const { resolvedTheme, setTheme } = useTheme();
  const isDark = resolvedTheme === "dark";

  const { ref, toggleSwitchTheme } = useModeAnimation({
    isDarkMode: isDark,
    onDarkModeChange: (dark) => setTheme(dark ? "dark" : "light"),
  });
  const { lang, setLang, copy, t } = useLang();
  const openResume = useResumePreview();
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect -- standard next-themes mounted guard against hydration mismatch
    setMounted(true);
  }, []);

  return (
    <>
      {/* Frosted glass backdrop behind/below the dock */}
      <div
        aria-hidden
        className="pointer-events-none fixed inset-x-0 bottom-0 z-20 h-32"
      >
        <div className="absolute inset-0 bg-linear-to-t from-background via-background/70 to-transparent" />
        <div
          className="absolute inset-0 backdrop-blur-md"
          style={{
            maskImage: "linear-gradient(to bottom, transparent, black 70%)",
            WebkitMaskImage:
              "linear-gradient(to bottom, transparent, black 70%)",
          }}
        />
      </div>

      <div className="pointer-events-none fixed inset-x-0 bottom-4 z-30 origin-bottom scale-[0.82] sm:scale-100">
        <Dock className="z-50 pointer-events-auto relative h-14 w-fit mx-auto gap-1 sm:gap-2 rounded-3xl border bg-card/90 p-2 shadow-[0_0_10px_3px] shadow-primary/5 backdrop-blur-3xl">
          {copy.navbar.map((item) => {
            const isExternal = item.href.startsWith("http");
            return (
              <Tooltip key={item.href}>
                <TooltipTrigger asChild>
                  <a
                    href={item.href}
                    target={isExternal ? "_blank" : undefined}
                    rel={isExternal ? "noopener noreferrer" : undefined}
                  >
                    <DockIcon className="cursor-pointer rounded-3xl border border-border bg-background p-0 text-muted-foreground backdrop-blur-3xl transition-colors hover:bg-muted hover:text-foreground">
                      <item.icon className="size-full" />
                    </DockIcon>
                  </a>
                </TooltipTrigger>
                <TooltipContent
                  side="top"
                  sideOffset={8}
                  className="rounded-xl bg-primary px-4 py-2 text-sm text-primary-foreground shadow-[0_10px_40px_-10px_rgba(0,0,0,0.3)] dark:shadow-[0_10px_40px_-10px_rgba(0,0,0,0.5)]"
                >
                  <p>{item.label}</p>
                  <TooltipArrow className="fill-primary" />
                </TooltipContent>
              </Tooltip>
            );
          })}
          <Separator
            orientation="vertical"
            className="h-2/3 m-auto w-px bg-border"
          />
          {Object.entries(copy.contact.social)
            .filter(([, social]) => social.navbar)
            .map(([name, social], index) => {
              const isExternal = social.url.startsWith("http");
              const IconComponent = social.icon;
              const icon = (
                <DockIcon className="cursor-pointer rounded-3xl border border-border bg-background p-0 text-muted-foreground backdrop-blur-3xl transition-colors hover:bg-muted hover:text-foreground">
                  <IconComponent className="size-full" />
                </DockIcon>
              );
              return (
                <Tooltip key={`social-${name}-${index}`}>
                  <TooltipTrigger asChild>
                    {name === "resume" ? (
                      <button
                        type="button"
                        aria-label={social.name}
                        aria-haspopup="dialog"
                        onClick={openResume}
                        className="hidden sm:block"
                      >
                        {icon}
                      </button>
                    ) : (
                      <a
                        href={social.url}
                        aria-label={social.name}
                        target={isExternal ? "_blank" : undefined}
                        rel={isExternal ? "noopener noreferrer" : undefined}
                        className="hidden sm:block"
                      >
                        {icon}
                      </a>
                    )}
                  </TooltipTrigger>
                  <TooltipContent
                    side="top"
                    sideOffset={8}
                    className="rounded-xl bg-primary px-4 py-2 text-sm text-primary-foreground shadow-[0_10px_40px_-10px_rgba(0,0,0,0.3)] dark:shadow-[0_10px_40px_-10px_rgba(0,0,0,0.5)]"
                  >
                    <p>{social.name}</p>
                    <TooltipArrow className="fill-primary" />
                  </TooltipContent>
                </Tooltip>
              );
            })}
          <Separator
            orientation="vertical"
            className="m-auto hidden h-2/3 w-px bg-border sm:block"
          />
          <Tooltip>
            <TooltipTrigger asChild>
              <button
                type="button"
                onClick={() => setLang(lang === "en" ? "id" : "en")}
                aria-label={
                  lang === "en"
                    ? "Beralih ke Bahasa Indonesia"
                    : "Switch to English"
                }
              >
                <DockIcon className="cursor-pointer rounded-3xl border border-border bg-background p-0 text-muted-foreground backdrop-blur-3xl transition-colors hover:bg-muted hover:text-foreground">
                  <Languages className="size-full" aria-hidden />
                </DockIcon>
              </button>
            </TooltipTrigger>
            <TooltipContent
              side="top"
              sideOffset={8}
              className="rounded-xl bg-primary px-4 py-2 text-sm text-primary-foreground shadow-[0_10px_40px_-10px_rgba(0,0,0,0.3)] dark:shadow-[0_10px_40px_-10px_rgba(0,0,0,0.5)]"
            >
              <p>{lang === "en" ? "Bahasa Indonesia" : "Switch to English"}</p>
              <TooltipArrow className="fill-primary" />
            </TooltipContent>
          </Tooltip>
          <Separator
            orientation="vertical"
            className="h-2/3 m-auto w-px bg-border"
          />
          <Tooltip>
            <TooltipTrigger asChild>
              <button
                ref={ref}
                type="button"
                onClick={toggleSwitchTheme}
                aria-label={
                  mounted && resolvedTheme === "dark"
                    ? t("Switch to light mode", "Beralih ke mode terang")
                    : t("Switch to dark mode", "Beralih ke mode gelap")
                }
              >
                <DockIcon className="cursor-pointer rounded-3xl border border-border bg-background p-0 text-muted-foreground backdrop-blur-3xl transition-colors hover:bg-muted hover:text-foreground">
                  {mounted && resolvedTheme === "dark" ? (
                    <SunIcon className="size-full" />
                  ) : (
                    <MoonIcon className="size-full" />
                  )}
                </DockIcon>
              </button>
            </TooltipTrigger>
            <TooltipContent
              side="top"
              sideOffset={8}
              className="rounded-xl bg-primary px-4 py-2 text-sm text-primary-foreground shadow-[0_10px_40px_-10px_rgba(0,0,0,0.3)] dark:shadow-[0_10px_40px_-10px_rgba(0,0,0,0.5)]"
            >
              <p>
                {mounted && resolvedTheme === "dark"
                  ? t("Switch to light mode", "Beralih ke mode terang")
                  : t("Switch to dark mode", "Beralih ke mode gelap")}
              </p>
              <TooltipArrow className="fill-primary" />
            </TooltipContent>
          </Tooltip>
        </Dock>
      </div>
    </>
  );
}
