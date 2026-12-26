import { renderAipayaOgImage } from "@/lib/ogImage";

export const alt = "AIPaya FAQ — Straight Answers on How AIPaya Works";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpenGraphImage() {
  return renderAipayaOgImage({
    eyebrow: "Frequently Asked Questions",
    title: "Straight Answers on How AIPaya Works",
    subtitle:
      "Timelines, source code ownership, software modernization, AI guardrails, and how to request a project estimate.",
  });
}
