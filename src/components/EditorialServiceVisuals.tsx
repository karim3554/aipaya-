"use client";

import {
  WebsiteEditorialVisual,
  WebAppEditorialVisual,
} from "./editorial-visuals/WebAndSaasVisuals";
import {
  DesktopEditorialVisual,
  MobileEditorialVisual,
} from "./editorial-visuals/DesktopAndMobileVisuals";
import {
  AiAutomationEditorialVisual,
  AiVideoEditorialVisual,
} from "./editorial-visuals/AiAndVideoVisuals";

export function EditorialServiceVisual({
  slug,
  surface = "light",
}: {
  slug: string;
  surface?: "light" | "dark";
}) {
  switch (slug) {
    case "website-development":
      return <WebsiteEditorialVisual surface={surface} />;
    case "web-application-development":
      return <WebAppEditorialVisual surface={surface} />;
    case "desktop-application-development":
      return <DesktopEditorialVisual surface={surface} />;
    case "mobile-app-development":
      return <MobileEditorialVisual surface={surface} />;
    case "ai-business-automation":
      return <AiAutomationEditorialVisual surface={surface} />;
    case "ai-video-creative-production":
      return <AiVideoEditorialVisual surface={surface} />;
    default:
      return <WebsiteEditorialVisual surface={surface} />;
  }
}
