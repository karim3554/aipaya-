import { getConfiguredSocials, SITE_CONFIG, SITE_URL } from "@/config/site";

interface JsonLdProps {
  data: Record<string, unknown> | Record<string, unknown>[];
}

export function JsonLd({ data }: JsonLdProps) {
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }}
    />
  );
}

export { SITE_URL };

export function organizationSchema() {
  const socials = getConfiguredSocials();
  return {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: SITE_CONFIG.name,
    url: SITE_URL,
    description: SITE_CONFIG.description,
    areaServed: ["US", "Worldwide"],
    founder: {
      "@type": "Person",
      name: "Akram",
      jobTitle: "Founder",
    },
    contactPoint: {
      "@type": "ContactPoint",
      contactType: "sales",
      email: SITE_CONFIG.contactEmail,
      availableLanguage: ["English", "Arabic", "French"],
    },
    ...(SITE_CONFIG.contactEmail ? { email: SITE_CONFIG.contactEmail } : {}),
    ...(socials.length > 0 ? { sameAs: socials.map((s) => s.href) } : {}),
    knowsAbout: [
      "Website Development",
      "Custom Business Websites",
      "Web Application Development",
      "SaaS Platform Development",
      "Desktop Application Development",
      "Mobile App Development",
      "AI & Business Automation",
      "AI Agent Development",
      "AI Video & Creative Production",
    ],
  };
}

export function websiteSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    name: SITE_CONFIG.name,
    url: SITE_URL,
    publisher: {
      "@type": "Organization",
      name: SITE_CONFIG.name,
      url: SITE_URL,
    },
  };
}

export function breadcrumbSchema(items: { name: string; path: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, idx) => ({
      "@type": "ListItem",
      position: idx + 1,
      name: item.name,
      item: `${SITE_URL}${item.path}`,
    })),
  };
}
