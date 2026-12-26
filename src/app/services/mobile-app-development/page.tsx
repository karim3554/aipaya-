import type { Metadata } from "next";
import { getServiceBySlug } from "@/data/services";
import { ServicePageTemplate } from "@/components/ServicePageTemplate";

const service = getServiceBySlug("mobile-app-development")!;

export const metadata: Metadata = {
  title: service.searchTitle,
  description: service.metaDescription,
  alternates: { canonical: `/services/${service.slug}` },
};

export default function MobileAppDevelopmentPage() {
  return <ServicePageTemplate service={service} />;
}

