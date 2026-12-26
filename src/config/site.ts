export interface SocialProfile {
  key: "linkedin" | "instagram" | "facebook" | "youtube" | "x";
  label: string;
  href: string;
}

export const SITE_URL = (
  process.env.NEXT_PUBLIC_SITE_URL || "https://www.aipaya.com"
).replace(/\/$/, "");

export const SITE_CONFIG = {
  name: "AIPaya",
  legalName: "AIPaya",
  domain: "aipaya.com",
  tagline: "Digital Development & Creative Technology Agency",
  description:
    "AIPaya designs, engineers, and delivers custom websites, web applications, desktop software, mobile apps, AI business automation, and AI video production for businesses and founders worldwide.",
  contactEmail: process.env.NEXT_PUBLIC_CONTACT_EMAIL || "hello@aipaya.com",
  defaultOgImage: "/images/poster-webapp-dev-v2.jpg",
} as const;

const RAW_SOCIALS: { key: SocialProfile["key"]; label: string; envUrl?: string }[] = [
  { key: "linkedin", label: "LinkedIn", envUrl: process.env.NEXT_PUBLIC_SOCIAL_LINKEDIN },
  { key: "instagram", label: "Instagram", envUrl: process.env.NEXT_PUBLIC_SOCIAL_INSTAGRAM },
  { key: "facebook", label: "Facebook", envUrl: process.env.NEXT_PUBLIC_SOCIAL_FACEBOOK },
  { key: "youtube", label: "YouTube", envUrl: process.env.NEXT_PUBLIC_SOCIAL_YOUTUBE },
  { key: "x", label: "X", envUrl: process.env.NEXT_PUBLIC_SOCIAL_X },
];

/**
 * Only returns social accounts that have a real configured URL.
 * Never fabricates URLs, followers, or social proof.
 */
export function getConfiguredSocials(): SocialProfile[] {
  return RAW_SOCIALS.filter(
    (s): s is { key: SocialProfile["key"]; label: string; envUrl: string } =>
      Boolean(s.envUrl && /^https?:\/\//i.test(s.envUrl.trim()))
  ).map((s) => ({
    key: s.key,
    label: s.label,
    href: s.envUrl.trim(),
  }));
}

export const PLANNED_SOCIAL_PLATFORMS = RAW_SOCIALS.map((s) => ({
  key: s.key,
  label: s.label,
}));

