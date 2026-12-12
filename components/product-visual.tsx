import { Gamepad2, Gift, Monitor, Music, Play, Sparkles } from "lucide-react";
import { cn, initials } from "@/lib/utils";
import type { IconKey } from "@/lib/types";

const ICONS = {
  gamepad: Gamepad2,
  play: Play,
  monitor: Monitor,
  music: Music,
  gift: Gift,
  sparkles: Sparkles,
} as const;

const SIZES = {
  sm: { box: "h-14 w-14 rounded-xl", icon: "h-6 w-6", text: "text-[10px]" },
  md: { box: "h-20 w-20 rounded-2xl", icon: "h-8 w-8", text: "text-xs" },
  lg: { box: "h-28 w-28 rounded-3xl", icon: "h-12 w-12", text: "text-sm" },
} as const;

export function ProductVisual({
  icon,
  accent,
  brand,
  size = "md",
  className,
}: {
  icon: IconKey | string;
  accent: string;
  brand: string;
  size?: keyof typeof SIZES;
  className?: string;
}) {
  const Icon = ICONS[(icon as IconKey) in ICONS ? (icon as IconKey) : "gift"];
  const dims = SIZES[size];

  return (
    <div
      className={cn(
        "flex flex-col items-center justify-center gap-1 bg-gradient-to-br text-white shadow-inner",
        accent,
        dims.box,
        className,
      )}
    >
      <Icon className={dims.icon} strokeWidth={1.6} />
      <span className={cn("font-semibold uppercase tracking-wider opacity-90", dims.text)}>
        {initials(brand)}
      </span>
    </div>
  );
}
