import * as React from "react";
import { ChevronDown } from "lucide-react";
import { cn, type ArbsKitTheme } from "@/lib/utils";

export interface SelectOption {
  value: string;
  label: string;
}

export interface SelectProps {
  options: SelectOption[];
  value?: string;
  defaultValue?: string;
  onValueChange?: (value: string) => void;
  label?: string;
  kit?: ArbsKitTheme;
  className?: string;
}

export function Select({
  options,
  value,
  defaultValue,
  onValueChange,
  label,
  kit = "hud",
  className,
}: SelectProps) {
  const [internal, setInternal] = React.useState(defaultValue ?? options[0]?.value ?? "");
  const current = value ?? internal;

  const handleChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    const next = e.target.value;
    if (value === undefined) setInternal(next);
    onValueChange?.(next);
  };

  return (
    <div className={cn("flex w-full flex-col gap-1.5", className)}>
      {label && <label className="text-sm font-medium text-[#f2f5ff]">{label}</label>}
      <div className="relative">
        <select
          value={current}
          onChange={handleChange}
          className={cn(
            "w-full appearance-none rounded-lg border px-3 py-2 pr-9 text-sm text-[#f2f5ff] focus:outline-none",
            kit === "hud"
              ? "border-white/20 bg-black/35 focus:border-[#7df4ff]"
              : "border-white/15 bg-[#0d1024] focus:border-[#7f56d9]"
          )}
        >
          {options.map((opt) => (
            <option key={opt.value} value={opt.value} className="bg-[#161a33] text-[#f2f5ff]">
              {opt.label}
            </option>
          ))}
        </select>
        <ChevronDown className="pointer-events-none absolute top-1/2 right-3 size-4 -translate-y-1/2 text-[#aab3d1]" />
      </div>
    </div>
  );
}

export interface DropdownMenuProps {
  trigger: React.ReactNode;
  items: { label: string; onSelect: () => void }[];
  className?: string;
}

export function DropdownMenu({ trigger, items, className }: DropdownMenuProps) {
  const [open, setOpen] = React.useState(false);
  const ref = React.useRef<HTMLDivElement>(null);

  React.useEffect(() => {
    const onDocClick = (e: MouseEvent) => {
      if (ref.current && !ref.current.contains(e.target as Node)) setOpen(false);
    };
    document.addEventListener("mousedown", onDocClick);
    return () => document.removeEventListener("mousedown", onDocClick);
  }, []);

  return (
    <div ref={ref} className={cn("relative inline-block", className)}>
      <div onClick={() => setOpen((o) => !o)}>{trigger}</div>
      {open && (
        <div className="arbs-glass absolute left-0 z-40 mt-2 grid min-w-44 gap-1 rounded-xl p-1.5 shadow-xl">
          {items.map((item) => (
            <button
              key={item.label}
              type="button"
              onClick={() => {
                item.onSelect();
                setOpen(false);
              }}
              className="cursor-pointer rounded-lg px-3 py-1.5 text-left text-sm text-[#f2f5ff] transition-colors hover:bg-white/12"
            >
              {item.label}
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
