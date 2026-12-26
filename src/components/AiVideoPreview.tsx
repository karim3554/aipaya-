"use client";

import { AiVideoComposition } from "./AiVideoComposition";

export function AiVideoPreview() {
  return (
    <div className="w-full min-w-0">
      <div className="full-bleed-visual overflow-hidden">
        <AiVideoComposition variant="hero" />
      </div>
      <p className="mt-3 text-center text-[11.5px] font-medium text-[#363D4E]/75">
        Illustrative concept showcase · a cinematic editing workspace composed by AIPaya
      </p>
    </div>
  );
}
