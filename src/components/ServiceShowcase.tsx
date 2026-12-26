"use client";

import { WebsiteDevelopmentPreview } from "./WebsiteDevelopmentPreview";
import { WebApplicationDashboardPreview } from "./WebApplicationDashboardPreview";
import { DesktopApplicationPreview } from "./DesktopApplicationPreview";
import { MobileApplicationPreview } from "./MobileApplicationPreview";
import { AiAutomationPreview } from "./AiAutomationPreview";
import { AiVideoPreview } from "./AiVideoPreview";

interface ServiceShowcaseProps {
  slug: string;
}

export function ServiceShowcase({ slug }: ServiceShowcaseProps) {
  if (slug === "website-development") {
    return <WebsiteDevelopmentPreview />;
  }

  if (slug === "web-application-development") {
    return <WebApplicationDashboardPreview />;
  }

  if (slug === "desktop-application-development") {
    return <DesktopApplicationPreview />;
  }

  if (slug === "mobile-app-development") {
    return <MobileApplicationPreview />;
  }

  if (slug === "ai-business-automation") {
    return <AiAutomationPreview />;
  }

  return <AiVideoPreview />;
}
