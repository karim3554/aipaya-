"use client";

import { WebsiteBrowserComposition } from "./WebsiteBrowserComposition";

export function WebsiteDevelopmentPreview() {
  return (
    <div className="w-full min-w-0">
      <div className="full-bleed-visual overflow-hidden">
        <WebsiteBrowserComposition variant="hero" />
      </div>
      <p className="mt-3 text-center text-[11.5px] font-medium text-[#363D4E]/75">
        Illustrative concept showcase · an architectural studio website composed by AIPaya
      </p>
    </div>
  );
}
