import { renderAipayaOgImage } from "@/lib/ogImage";

export const alt = "About AIPaya — Digital Development & Creative Technology Agency";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpenGraphImage() {
  return renderAipayaOgImage({
    eyebrow: "About AIPaya",
    title: "Clarity Before Code. Built to Last.",
    subtitle:
      "A creative technology agency focused on maintainable software architecture, guarded AI automation, and art-directed media.",
  });
}
