"use client";

import Image from "next/image";

/**
 * Web Applications visual supplied by Akram.
 * The uploaded dashboard fills its allocated area completely, edge to edge,
 * with no added overlay, margin, frame, or substitute imagery.
 */
export function WebAppDashboardComposition({
  variant = "hero",
}: {
  variant?: "hero" | "form";
}) {
  return (
    <figure
      className={
        variant === "hero"
          ? "relative h-[52svh] min-h-[340px] max-h-[620px] w-full overflow-hidden sm:h-[58svh]"
          : "relative aspect-[16/10] w-full overflow-hidden"
      }
    >
      <Image
        src="/images/web-application-dashboard.png"
        alt="Business analytics dashboard with revenue chart, clients and project distribution"
        fill
        priority={variant === "hero"}
        quality={92}
        sizes={variant === "hero" ? "100vw" : "(max-width: 1024px) 96vw, 720px"}
        className="object-cover object-center"
      />
    </figure>
  );
}
