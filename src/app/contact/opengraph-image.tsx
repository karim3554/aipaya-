import { renderAipayaOgImage } from "@/lib/ogImage";

export const alt = "Contact AIPaya — Start a Conversation About Your Project";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpenGraphImage() {
  return renderAipayaOgImage({
    eyebrow: "Contact AIPaya",
    title: "Start a Direct Conversation About Your Project",
    subtitle:
      "Share what you are building, modernizing, or automating so our team can review your requirements directly.",
  });
}
