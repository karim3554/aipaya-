"use client";

import { WebAppDashboardComposition } from "./WebAppDashboardComposition";

export function WebApplicationDashboardPreview() {
  return (
    <div className="w-full min-w-0">
      <div className="full-bleed-visual overflow-hidden">
        <WebAppDashboardComposition variant="hero" />
      </div>
      <p className="mt-3 text-center text-[11.5px] font-medium text-[#363D4E]/75">
        Illustrative concept showcase · a business analytics dashboard composed by AIPaya
      </p>
    </div>
  );
}
