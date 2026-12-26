"use client";

import { WebsiteBrowserComposition } from "./WebsiteBrowserComposition";

export function WebsiteDevelopmentPreview() {
  return (
    <div className="w-full min-w-0">
      <div className="overflow-hidden rounded-[22px] border border-slate-300/70 shadow-[0_34px_76px_-35px_rgba(15,35,65,0.35)]">
        <WebsiteBrowserComposition variant="hero" />
      </div>
      <p className="mt-3 text-center text-[11.5px] font-medium text-[#363D4E]/75">
        Illustrative concept showcase · an architectural studio website composed by AIPaya
      </p>
    </div>
  );
}
