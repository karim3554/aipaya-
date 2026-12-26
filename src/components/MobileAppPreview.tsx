"use client";

import { MobileAppComposition } from "./MobileAppComposition";

export function MobileAppPreview() {
  return (
    <div className="w-full min-w-0">
      <div className="full-bleed-visual overflow-hidden">
        <MobileAppComposition variant="hero" />
      </div>
      <p className="mt-3 text-center text-[11.5px] font-medium text-[#363D4E]/75">
        Illustrative concept showcase · a mobile application interface composed by AIPaya
      </p>
    </div>
  );
}
