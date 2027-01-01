import * as React from "react";
import { cva, type VariantProps } from "class-variance-authority";
import { cn, type ArbsKitTheme } from "@/lib/utils";

const badgeVariants = cva(
  "inline-flex items-center gap-1.5 rounded-full border px-2.5 py-0.5 text-xs font-semibold transition-colors",
  {
    variants: {
      kit: {
        hud: "backdrop-blur-md",
        untitled: "shadow-xs",
        shadcn: "",
      },
      variant: {
        default: "border-[#7df4ff]/35 bg-[#7df4ff]/15 text-[#7df4ff]",
        pink: "border-[#ff5fa2]/40 bg-[#ff5fa2]/20 text-[#ff9ec7]",
        purple: "border-[#9b7bff]/40 bg-[#9b7bff]/20 text-[#c8b6ff]",
        success: "border-[#5dffa0]/40 bg-[#5dffa0]/15 text-[#5dffa0]",
        warning: "border-[#ffc14d]/40 bg-[#ffc14d]/15 text-[#ffc14d]",
        danger: "border-[#ff4d6d]/40 bg-[#ff4d6d]/15 text-[#ff4d6d]",
        outline: "border-white/25 bg-transparent text-[#f2f5ff]",
      },
    },
    defaultVariants: {
      kit: "hud",
      variant: "default",
    },
  }
);

export interface BadgeProps
  extends React.HTMLAttributes<HTMLSpanElement>,
    VariantProps<typeof badgeVariants> {
  kit?: ArbsKitTheme;
  dot?: boolean;
}

export function Badge({ className, kit = "hud", variant = "default", dot, children, ...props }: BadgeProps) {
  return (
    <span className={cn(badgeVariants({ kit, variant }), className)} {...props}>
      {dot && <span className="size-1.5 rounded-full bg-current shadow-[0_0_8px_currentColor]" />}
      {children}
    </span>
  );
}

export interface StatusDotProps extends React.HTMLAttributes<HTMLSpanElement> {
  status?: "online" | "away" | "busy" | "offline";
  label?: string;
}

const statusColors: Record<NonNullable<StatusDotProps["status"]>, string> = {
  online: "bg-[#5dffa0] shadow-[0_0_10px_#5dffa0]",
  away: "bg-[#ffc14d] shadow-[0_0_10px_#ffc14d]",
  busy: "bg-[#ff4d6d] shadow-[0_0_10px_#ff4d6d]",
  offline: "bg-[#aab3d1]",
};

export function StatusDot({ status = "online", label, className, ...props }: StatusDotProps) {
  return (
    <span className={cn("inline-flex items-center gap-2 text-sm text-[#f2f5ff]", className)} {...props}>
      <span className={cn("size-2.5 rounded-full", statusColors[status])} />
      {label}
    </span>
  );
}
