import * as React from "react";
import { Check } from "lucide-react";
import { cn, type ArbsKitTheme } from "@/lib/utils";

export interface SwitchProps {
  checked?: boolean;
  defaultChecked?: boolean;
  onCheckedChange?: (checked: boolean) => void;
  label?: string;
  disabled?: boolean;
  kit?: ArbsKitTheme;
  className?: string;
}

export function Switch({
  checked,
  defaultChecked = false,
  onCheckedChange,
  label,
  disabled,
  kit = "hud",
  className,
}: SwitchProps) {
  const [internal, setInternal] = React.useState(defaultChecked);
  const isChecked = checked ?? internal;

  const toggle = () => {
    if (disabled) return;
    const next = !isChecked;
    if (checked === undefined) setInternal(next);
    onCheckedChange?.(next);
  };

  return (
    <label className={cn("inline-flex cursor-pointer items-center gap-2.5 select-none", disabled && "opacity-50", className)}>
      <button
        type="button"
        role="switch"
        aria-checked={isChecked}
        disabled={disabled}
        onClick={toggle}
        className={cn(
          "relative inline-flex h-6 w-11 shrink-0 cursor-pointer items-center rounded-full border border-white/20 transition-colors focus-visible:outline-2 focus-visible:outline-[#7df4ff]",
          isChecked
            ? kit === "hud"
              ? "bg-[#00a7b8] shadow-[0_0_12px_rgba(125,244,255,0.45)]"
              : kit === "untitled"
                ? "bg-[#7f56d9]"
                : "bg-[#f2f5ff]"
            : "bg-black/40"
        )}
      >
        <span
          className={cn(
            "pointer-events-none block size-4.5 rounded-full transition-transform",
            kit === "shadcn" && isChecked ? "bg-[#0a0c1c]" : "bg-white",
            isChecked ? "translate-x-5.5" : "translate-x-0.5"
          )}
        />
      </button>
      {label && <span className="text-sm text-[#f2f5ff]">{label}</span>}
    </label>
  );
}

export interface CheckboxProps {
  checked?: boolean;
  defaultChecked?: boolean;
  onCheckedChange?: (checked: boolean) => void;
  label?: string;
  disabled?: boolean;
  kit?: ArbsKitTheme;
  className?: string;
}

export function Checkbox({
  checked,
  defaultChecked = false,
  onCheckedChange,
  label,
  disabled,
  kit = "hud",
  className,
}: CheckboxProps) {
  const [internal, setInternal] = React.useState(defaultChecked);
  const isChecked = checked ?? internal;

  const toggle = () => {
    if (disabled) return;
    const next = !isChecked;
    if (checked === undefined) setInternal(next);
    onCheckedChange?.(next);
  };

  return (
    <label className={cn("inline-flex cursor-pointer items-center gap-2.5 select-none", disabled && "opacity-50", className)}>
      <button
        type="button"
        role="checkbox"
        aria-checked={isChecked}
        disabled={disabled}
        onClick={toggle}
        className={cn(
          "flex size-5 items-center justify-center rounded-md border transition-all",
          isChecked
            ? kit === "hud"
              ? "border-[#7df4ff] bg-[#7df4ff] text-[#0a0c1c]"
              : kit === "untitled"
                ? "border-[#7f56d9] bg-[#7f56d9] text-white"
                : "border-[#f2f5ff] bg-[#f2f5ff] text-[#0a0c1c]"
            : "border-white/25 bg-black/30 text-transparent"
        )}
      >
        <Check className="size-3.5 stroke-[3]" />
      </button>
      {label && <span className="text-sm text-[#f2f5ff]">{label}</span>}
    </label>
  );
}

export interface RadioOption {
  value: string;
  label: string;
  description?: string;
}

export interface RadioGroupProps {
  options: RadioOption[];
  value?: string;
  defaultValue?: string;
  onValueChange?: (value: string) => void;
  kit?: ArbsKitTheme;
  className?: string;
}

export function RadioGroup({
  options,
  value,
  defaultValue,
  onValueChange,
  kit = "hud",
  className,
}: RadioGroupProps) {
  const [internal, setInternal] = React.useState(defaultValue ?? options[0]?.value ?? "");
  const current = value ?? internal;

  const select = (val: string) => {
    if (value === undefined) setInternal(val);
    onValueChange?.(val);
  };

  return (
    <div role="radiogroup" className={cn("flex flex-wrap gap-3", className)}>
      {options.map((opt) => {
        const active = current === opt.value;
        return (
          <button
            key={opt.value}
            type="button"
            role="radio"
            aria-checked={active}
            onClick={() => select(opt.value)}
            className={cn(
              "inline-flex cursor-pointer items-center gap-2 rounded-lg border px-3 py-2 text-sm transition-all",
              active
                ? kit === "hud"
                  ? "border-[#7df4ff] bg-[#7df4ff]/15 text-[#7df4ff]"
                  : "border-[#7f56d9] bg-[#7f56d9]/20 text-white"
                : "border-white/15 bg-black/25 text-[#aab3d1] hover:border-white/30"
            )}
          >
            <span
              className={cn(
                "grid size-4 place-items-center rounded-full border",
                active ? "border-current" : "border-white/30"
              )}
            >
              {active && <span className="size-2 rounded-full bg-current" />}
            </span>
            <span>{opt.label}</span>
          </button>
        );
      })}
    </div>
  );
}
