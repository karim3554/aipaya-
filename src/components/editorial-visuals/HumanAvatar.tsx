"use client";

export type AvatarPersona =
  | "maya"
  | "elena"
  | "alex"
  | "sam"
  | "claire"
  | "david";

const MONOGRAMS: Record<
  AvatarPersona,
  {
    bg: string;
    fg: string;
    initials: string;
    label: string;
  }
> = {
  maya: {
    bg: "#E0ECFF",
    fg: "#1D4ED8",
    initials: "OR",
    label: "Omar Rami",
  },
  elena: {
    bg: "#DCFCE7",
    fg: "#047857",
    initials: "DK",
    label: "Dr. Karim Mansour",
  },
  alex: {
    bg: "#DBEAFE",
    fg: "#1E40AF",
    initials: "AK",
    label: "Alex Kim",
  },
  sam: {
    bg: "#FEF3C7",
    fg: "#B45309",
    initials: "SL",
    label: "Sami Lin",
  },
  claire: {
    bg: "#E0E7FF",
    fg: "#4338CA",
    initials: "TB",
    label: "Tariq Bennett",
  },
  david: {
    bg: "#CCFBF1",
    fg: "#0F766E",
    initials: "DR",
    label: "David Ross",
  },
};

export function HumanAvatar({
  persona,
  size = "sm",
  online = false,
  className = "",
}: {
  persona: AvatarPersona;
  size?: "xs" | "sm" | "md";
  online?: boolean;
  className?: string;
}) {
  const m = MONOGRAMS[persona];
  const dims =
    size === "xs"
      ? "h-5 w-5 text-[8px]"
      : size === "md"
        ? "h-8 w-8 text-[11px]"
        : "h-6 w-6 text-[9px]";
  const dotDims = size === "xs" ? "h-1.5 w-1.5" : "h-2 w-2";

  return (
    <span
      title={m.label}
      style={{ backgroundColor: m.bg, color: m.fg }}
      className={`relative inline-flex shrink-0 items-center justify-center rounded-full font-display font-bold tracking-[-0.02em] ring-2 ring-white/95 ${dims} ${className}`}
    >
      <span aria-hidden="true">{m.initials}</span>
      {online && (
        <span
          aria-hidden="true"
          className={`absolute -right-0.5 -bottom-0.5 rounded-full bg-[#10B981] ring-[1.5px] ring-white ${dotDims}`}
        />
      )}
    </span>
  );
}
