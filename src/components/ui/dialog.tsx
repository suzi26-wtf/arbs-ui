import * as React from "react";
import { X } from "lucide-react";
import { cn, type ArbsKitTheme } from "@/lib/utils";

export interface DialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  title?: string;
  description?: string;
  kit?: ArbsKitTheme;
  children?: React.ReactNode;
  footer?: React.ReactNode;
  className?: string;
}

export function Dialog({
  open,
  onOpenChange,
  title,
  description,
  kit = "hud",
  children,
  footer,
  className,
}: DialogProps) {
  React.useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onOpenChange(false);
    };
    if (open) window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open, onOpenChange]);

  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-50 grid place-items-center bg-black/60 p-4 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      onClick={(e) => {
        if (e.target === e.currentTarget) onOpenChange(false);
      }}
    >
      <div
        className={cn(
          "relative w-full max-w-md rounded-2xl p-6 text-[#f2f5ff] shadow-2xl",
          kit === "hud"
            ? "arbs-glass bg-[#1a1f40]/85"
            : kit === "untitled"
              ? "border border-white/15 bg-[#12152b]"
              : "border border-white/20 bg-[#0d1024]",
          className
        )}
      >
        <button
          type="button"
          aria-label="Close dialog"
          onClick={() => onOpenChange(false)}
          className="absolute top-4 right-4 cursor-pointer rounded-md p-1 text-[#aab3d1] hover:bg-white/10 hover:text-white"
        >
          <X className="size-4" />
        </button>

        {(title || description) && (
          <div className="mb-4 flex flex-col gap-1 pr-6">
            {title && <h2 className="text-lg font-bold">{title}</h2>}
            {description && <p className="text-sm text-[#aab3d1]">{description}</p>}
          </div>
        )}

        {children && <div className="text-sm text-[#f2f5ff]">{children}</div>}

        {footer && <div className="mt-5 flex flex-wrap justify-end gap-2">{footer}</div>}
      </div>
    </div>
  );
}
