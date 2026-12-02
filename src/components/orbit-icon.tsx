import type { CSSProperties } from "react";

/**
 * Renders a brand SVG as a monochrome icon that follows currentColor,
 * matching the previous social icons (GitHub / Email / LinkedIn).
 */
export function OrbitIcon({ slug, name }: { slug: string; name: string }) {
  const style = {
    maskImage: `url(/icons/${slug}.svg)`,
    WebkitMaskImage: `url(/icons/${slug}.svg)`,
    maskSize: "contain",
    WebkitMaskSize: "contain",
    maskRepeat: "no-repeat",
    WebkitMaskRepeat: "no-repeat",
    maskPosition: "center",
    WebkitMaskPosition: "center",
  } as CSSProperties;

  return (
    <span
      role="img"
      aria-label={name}
      className="block size-4 bg-current"
      style={style}
    />
  );
}
