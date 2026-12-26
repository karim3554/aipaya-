"use client";

import { DesktopAppComposition } from "./DesktopAppComposition";

export function DesktopAppPreview() {
  return (
    <div className="w-full min-w-0">
      <div className="full-bleed-visual overflow-hidden">
        <DesktopAppComposition variant="hero" />
      </div>
      <p className="mt-3 text-center text-[11.5px] font-medium text-[#363D4E]/75">
        Illustrative concept showcase · a desktop application interface composed by AIPaya
      </p>
    </div>
  );
}
