import { renderAipayaOgImage } from "@/lib/ogImage";

export const alt = "AIPaya — Digital Development & Creative Technology Studio";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpenGraphImage() {
  return renderAipayaOgImage({
    eyebrow: "Digital Development & AI Studio",
    title: "Websites, Software, AI Automation & AI Video",
    subtitle:
      "Custom digital products, guarded AI workflows, and commercial creative production engineered for modern businesses.",
  });
}
