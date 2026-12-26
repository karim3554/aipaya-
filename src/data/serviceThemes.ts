export interface ServiceVisualTheme {
  slug: string;
  disciplineTag: string;
  shortLabel: string;
  accent: string;
  accentBright: string;
  accentSoft: string;
  accentInk: string;
  secondaryAccent: string;
  surfaceBlock: string;
  surfaceBlockText: string;
  glowRgba: string;
  pillBgLight: string;
  pillBorderLight: string;
  surfaceTintLight: string;
}

/**
 * Curated AIPaya Studio Color System:
 * Foundation: Warm Ivory (#F4F1EA), Deep Charcoal (#111318), Electric Cobalt (#2447F9)
 * Complementary Studio Pigments: Signal Terracotta (#D95D39), Mineral Jade (#0F8C79),
 * Studio Ochre (#C98A18), Deep Cobalt-Slate (#1B39CE), Cinema Vermilion (#C93B2B).
 * Zero generic purple gradients.
 */
export const SERVICE_THEMES: Record<string, ServiceVisualTheme> = {
  "website-development": {
    slug: "website-development",
    disciplineTag: "Web Architecture & Brand Systems",
    shortLabel: "Websites",
    accent: "#D95D39",
    accentBright: "#E86F4B",
    accentSoft: "#FAD7CC",
    accentInk: "#A63E20",
    secondaryAccent: "#111318",
    surfaceBlock: "#D95D39",
    surfaceBlockText: "#FAF8F3",
    glowRgba: "rgba(217, 93, 57, 0.26)",
    pillBgLight: "rgba(217, 93, 57, 0.10)",
    pillBorderLight: "rgba(166, 62, 32, 0.25)",
    surfaceTintLight: "#FAF8F3",
  },
  "web-application-development": {
    slug: "web-application-development",
    disciplineTag: "Cloud Platforms & SaaS",
    shortLabel: "Web Applications",
    accent: "#2447F9",
    accentBright: "#3D5EFF",
    accentSoft: "#CED8FF",
    accentInk: "#1B38CA",
    secondaryAccent: "#111318",
    surfaceBlock: "#2447F9",
    surfaceBlockText: "#FAF8F3",
    glowRgba: "rgba(36, 71, 249, 0.28)",
    pillBgLight: "rgba(36, 71, 249, 0.09)",
    pillBorderLight: "rgba(27, 56, 202, 0.24)",
    surfaceTintLight: "#F7F8FC",
  },
  "desktop-application-development": {
    slug: "desktop-application-development",
    disciplineTag: "Windows & macOS Software",
    shortLabel: "Desktop Software",
    accent: "#0F8C79",
    accentBright: "#15A892",
    accentSoft: "#C2F0E8",
    accentInk: "#0B6B5C",
    secondaryAccent: "#111318",
    surfaceBlock: "#0F8C79",
    surfaceBlockText: "#FAF8F3",
    glowRgba: "rgba(15, 140, 121, 0.26)",
    pillBgLight: "rgba(15, 140, 121, 0.10)",
    pillBorderLight: "rgba(11, 107, 92, 0.24)",
    surfaceTintLight: "#F6FAF9",
  },
  "mobile-app-development": {
    slug: "mobile-app-development",
    disciplineTag: "iOS & Android Products",
    shortLabel: "Mobile Apps",
    accent: "#C98A18",
    accentBright: "#E09F24",
    accentSoft: "#FCE8BE",
    accentInk: "#8F5F08",
    secondaryAccent: "#111318",
    surfaceBlock: "#E09F24",
    surfaceBlockText: "#111318",
    glowRgba: "rgba(224, 159, 36, 0.26)",
    pillBgLight: "rgba(201, 138, 24, 0.12)",
    pillBorderLight: "rgba(143, 95, 8, 0.26)",
    surfaceTintLight: "#FBF9F3",
  },
  "ai-business-automation": {
    slug: "ai-business-automation",
    disciplineTag: "AI Agents & Process Workflows",
    shortLabel: "AI & Automation",
    accent: "#2447F9",
    accentBright: "#3D5EFF",
    accentSoft: "#D4DEFF",
    accentInk: "#1B38CA",
    secondaryAccent: "#0F8C79",
    surfaceBlock: "#111318",
    surfaceBlockText: "#FAF8F3",
    glowRgba: "rgba(36, 71, 249, 0.26)",
    pillBgLight: "rgba(36, 71, 249, 0.09)",
    pillBorderLight: "rgba(27, 56, 202, 0.24)",
    surfaceTintLight: "#F8F8FA",
  },
  "ai-video-creative-production": {
    slug: "ai-video-creative-production",
    disciplineTag: "Commercial Film & Motion",
    shortLabel: "AI Video & Film",
    accent: "#C93B2B",
    accentBright: "#DF4B3A",
    accentSoft: "#FAD1CC",
    accentInk: "#9E281B",
    secondaryAccent: "#C98A18",
    surfaceBlock: "#C93B2B",
    surfaceBlockText: "#FAF8F3",
    glowRgba: "rgba(201, 59, 43, 0.26)",
    pillBgLight: "rgba(201, 59, 43, 0.09)",
    pillBorderLight: "rgba(158, 40, 27, 0.24)",
    surfaceTintLight: "#FBF7F5",
  },
};

export function getServiceTheme(slug: string): ServiceVisualTheme {
  return SERVICE_THEMES[slug] ?? SERVICE_THEMES["web-application-development"];
}
