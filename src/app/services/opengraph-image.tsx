import { renderAipayaOgImage } from "@/lib/ogImage";

export const alt = "AIPaya Services — Web, Software, Mobile, AI Automation & AI Video";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpenGraphImage() {
  return renderAipayaOgImage({
    eyebrow: "Six Core Disciplines",
    title: "Full-Stack Engineering & Applied AI Services",
    subtitle:
      "Custom websites, web applications, desktop software, mobile apps, AI business automation, and commercial AI video production.",
  });
}
