"use client";

import Image from "next/image";

/**
 * Desktop Applications visual: brighter, whiter, more lively desktop
 * software interface, no women. Fills its allocated area completely,
 * edge to edge, with no margin, frame, or overlay.
 */
export function DesktopAppComposition({
  variant = "hero",
}: {
  variant?: "hero" | "form";
}) {
  return (
    <figure
      className={
        variant === "hero"
          ? "relative aspect-[2048/1152] w-full overflow-hidden"
          : "relative aspect-[4/3] w-full overflow-hidden"
      }
    >
      <Image
        src="/images/desktop-application.webp"
        alt="Bright desktop application interface with project timeline and operational tools"
        fill
        priority={variant === "hero"}
        quality={92}
        sizes={variant === "hero" ? "100vw" : "(max-width: 1024px) 96vw, 720px"}
        className="object-cover object-center"
      />
    </figure>
  );
}
