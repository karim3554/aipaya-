import type { Metadata } from "next";
import { getServiceBySlug } from "@/data/services";
import { ServicePageTemplate } from "@/components/ServicePageTemplate";

const service = getServiceBySlug("ai-video-creative-production")!;

export const metadata: Metadata = {
  title: service.searchTitle,
  description: service.metaDescription,
  alternates: { canonical: `/services/${service.slug}` },
};

export default function AiVideoCreativeProductionPage() {
  return <ServicePageTemplate service={service} />;
}

