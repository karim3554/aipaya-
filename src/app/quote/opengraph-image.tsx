import { renderAipayaOgImage } from "@/lib/ogImage";

export const alt = "Get a Project Quote — AIPaya Project Scoping";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpenGraphImage() {
  return renderAipayaOgImage({
    eyebrow: "Project Scoping",
    title: "Get a Structured Project Quote",
    subtitle:
      "Complete our two-step project brief to scope your architecture, milestone timeline, and budget range accurately.",
  });
}
