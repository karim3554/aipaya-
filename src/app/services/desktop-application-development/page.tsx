import type { Metadata } from "next";
import { getServiceBySlug } from "@/data/services";
import { ServicePageTemplate } from "@/components/ServicePageTemplate";

const service = getServiceBySlug("desktop-application-development")!;

export const metadata: Metadata = {
  title: service.searchTitle,
  description: service.metaDescription,
  alternates: { canonical: `/services/${service.slug}` },
};

export default function DesktopApplicationDevelopmentPage() {
  return <ServicePageTemplate service={service} />;
}

