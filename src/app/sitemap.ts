import type { MetadataRoute } from "next";
import { SERVICES } from "@/data/services";
import { SITE_URL } from "@/config/site";

const LAST_CONTENT_UPDATE = new Date("2026-12-28T00:00:00.000Z");

export default function sitemap(): MetadataRoute.Sitemap {
  const staticRoutes = [
    { path: "", priority: 1.0, freq: "weekly" as const },
    { path: "/services", priority: 0.95, freq: "weekly" as const },
    { path: "/about", priority: 0.85, freq: "monthly" as const },
    { path: "/contact", priority: 0.85, freq: "monthly" as const },
    { path: "/quote", priority: 0.9, freq: "monthly" as const },
    { path: "/faq", priority: 0.8, freq: "monthly" as const },
    { path: "/insights", priority: 0.8, freq: "weekly" as const },
    { path: "/insights/small-business-website-cost", priority: 0.85, freq: "monthly" as const },
    { path: "/insights/ai-automation-small-business-start", priority: 0.85, freq: "monthly" as const },
    { path: "/insights/website-vs-web-application", priority: 0.85, freq: "monthly" as const },
    { path: "/insights/prepare-before-hiring-website-agency", priority: 0.85, freq: "monthly" as const },
    { path: "/insights/how-ai-assistants-recommend-businesses", priority: 0.85, freq: "monthly" as const },
    { path: "/llms.txt", priority: 0.6, freq: "monthly" as const },
    { path: "/engagement.md", priority: 0.6, freq: "monthly" as const },
    { path: "/privacy-policy", priority: 0.3, freq: "yearly" as const },
    { path: "/terms-of-service", priority: 0.3, freq: "yearly" as const },
  ];

  const serviceRoutes = SERVICES.map((s) => ({
    url: `${SITE_URL}/services/${s.slug}`,
    lastModified: LAST_CONTENT_UPDATE,
    changeFrequency: "weekly" as const,
    priority: 0.95,
  }));

  return [
    ...staticRoutes.map((r) => ({
      url: `${SITE_URL}${r.path}`,
      lastModified: LAST_CONTENT_UPDATE,
      changeFrequency: r.freq,
      priority: r.priority,
    })),
    ...serviceRoutes,
  ];
}
