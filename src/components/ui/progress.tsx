import * as React from "react";
import { cn, type ArbsKitTheme } from "@/lib/utils";

export interface ProgressProps {
  value: number;
  max?: number;
  variant?: "linear" | "segmented" | "ring";
  healthColors?: boolean;
  label?: string;
  kit?: ArbsKitTheme;
  className?: string;
}

export function Progress({
  value,
  max = 100,
  variant = "linear",
  healthColors = false,
  label,
  kit = "hud",
  className,
}: ProgressProps) {
  const pct = Math.max(0, Math.min(100, Math.round((value / max) * 100)));

  const fillColor = healthColors
    ? pct < 30
      ? "bg-[#ff4d6d]"
      : pct < 60
        ? "bg-[#ffc14d]"
        : "bg-[#5dffa0]"
    : kit === "hud"
      ? "bg-gradient-to-r from-[#7df4ff] via-[#9b7bff] to-[#ff5fa2]"
      : kit === "untitled"
        ? "bg-[#7f56d9]"
        : "bg-[#f2f5ff]";

  if (variant === "ring") {
    return (
      <div
        className={cn("relative grid size-16 place-items-center rounded-full text-xs font-bold text-[#f2f5ff]", className)}
        style={{
          background: `radial-gradient(closest-side, #141834 76%, transparent 78%), conic-gradient(${
            healthColors ? (pct < 30 ? "#ff4d6d" : pct < 60 ? "#ffc14d" : "#5dffa0") : "#7df4ff"
          } ${pct}%, rgba(255,255,255,0.14) 0)`,
        }}
        role="progressbar"
        aria-valuenow={pct}
        aria-valuemin={0}
        aria-valuemax={100}
      >
        {label ?? `${pct}%`}
      </div>
    );
  }

  return (
    <div
      role="progressbar"
      aria-valuenow={pct}
      aria-valuemin={0}
      aria-valuemax={100}
      className={cn(
        "h-2.5 w-full overflow-hidden rounded-full bg-black/40",
        variant === "segmented" && "[mask:repeating-linear-gradient(90deg,#000_0_9%,transparent_9%_10%)]",
        className
      )}
    >
      <div className={cn("h-full transition-all duration-300", fillColor)} style={{ width: `${pct}%` }} />
    </div>
  );
}

export interface SliderProps extends Omit<React.InputHTMLAttributes<HTMLInputElement>, "type" | "onChange"> {
  value?: number;
  defaultValue?: number;
  min?: number;
  max?: number;
  onValueChange?: (value: number) => void;
  showValue?: boolean;
  label?: string;
}

export function Slider({
  value,
  defaultValue = 50,
  min = 0,
  max = 100,
  onValueChange,
  showValue = true,
  label,
  className,
  ...props
}: SliderProps) {
  const [internal, setInternal] = React.useState(defaultValue);
  const current = value ?? internal;

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const next = Number(e.target.value);
    if (value === undefined) setInternal(next);
    onValueChange?.(next);
  };

  return (
    <div className={cn("flex w-full flex-col gap-1.5", className)}>
      {(label || showValue) && (
        <div className="flex items-center justify-between text-xs text-[#aab3d1]">
          <span>{label}</span>
          {showValue && <span className="font-semibold text-[#7df4ff]">{current}%</span>}
        </div>
      )}
      <input
        type="range"
        min={min}
        max={max}
        value={current}
        onChange={handleChange}
        className="w-full cursor-pointer accent-[#7df4ff]"
        {...props}
      />
    </div>
  );
}

export function Spinner({ dual = false, className }: { dual?: boolean; className?: string }) {
  return (
    <span
      className={cn(
        "inline-block size-9 animate-spin rounded-full border-3 border-white/15 border-t-[#7df4ff]",
        dual && "border-b-[#ff5fa2]",
        className
      )}
      aria-label="Loading"
    />
  );
}

export function Skeleton({ className }: { className?: string }) {
  return (
    <div
      className={cn(
        "h-3 w-full animate-pulse rounded-md bg-gradient-to-r from-white/8 via-white/20 to-white/8",
        className
      )}
    />
  );
}
