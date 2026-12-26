"use client";

import { AiAutomationComposition } from "./AiAutomationComposition";

export function AiAutomationPreview() {
  return (
    <div className="w-full min-w-0">
      <div className="full-bleed-visual overflow-hidden">
        <AiAutomationComposition variant="hero" />
      </div>
      <p className="mt-3 text-center text-[11.5px] font-medium text-[#363D4E]/75">
        Illustrative concept showcase · an AI automation workflow interface composed by AIPaya
      </p>
    </div>
  );
}
