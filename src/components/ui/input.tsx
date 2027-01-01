import * as React from "react";
import { cn, type ArbsKitTheme } from "@/lib/utils";

export interface InputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  label?: string;
  hint?: string;
  error?: string;
  leadingIcon?: React.ReactNode;
  trailingIcon?: React.ReactNode;
  kit?: ArbsKitTheme;
}

export const Input = React.forwardRef<HTMLInputElement, InputProps>(
  ({ className, label, hint, error, leadingIcon, trailingIcon, kit = "hud", id, ...props }, ref) => {
    const generatedId = React.useId();
    const inputId = id ?? generatedId;

    const wrapperStyle =
      kit === "hud"
        ? "bg-black/30 border-white/20 focus-within:border-[#7df4ff] focus-within:shadow-[0_0_0_2px_rgba(125,244,255,0.2)]"
        : kit === "untitled"
          ? "bg-[#0d1024] border-white/15 shadow-xs focus-within:border-[#7f56d9] focus-within:ring-2 focus-within:ring-[#7f56d9]/30"
          : "bg-transparent border-white/20 focus-within:border-white/50 focus-within:ring-2 focus-within:ring-white/20";

    return (
      <div className="flex w-full flex-col gap-1.5">
        {label && (
          <label htmlFor={inputId} className="text-sm font-medium text-[#f2f5ff]">
            {label}
          </label>
        )}
        <div
          className={cn(
            "flex items-center gap-2 rounded-lg border px-3 py-2 text-sm text-[#f2f5ff] transition-all",
            wrapperStyle,
            error && "border-[#ff4d6d] focus-within:border-[#ff4d6d] focus-within:ring-[#ff4d6d]/25",
            className
          )}
        >
          {leadingIcon && <span className="shrink-0 text-[#aab3d1]">{leadingIcon}</span>}
          <input
            ref={ref}
            id={inputId}
            className="w-full bg-transparent text-sm text-[#f2f5ff] placeholder:text-[#aab3d1]/60 focus:outline-none disabled:cursor-not-allowed disabled:opacity-50"
            aria-invalid={Boolean(error)}
            {...props}
          />
          {trailingIcon && <span className="shrink-0 text-[#aab3d1]">{trailingIcon}</span>}
        </div>
        {(error || hint) && (
          <p className={cn("text-xs", error ? "text-[#ff4d6d]" : "text-[#aab3d1]")}>{error ?? hint}</p>
        )}
      </div>
    );
  }
);
Input.displayName = "Input";

export interface TextareaProps extends React.TextareaHTMLAttributes<HTMLTextAreaElement> {
  label?: string;
  hint?: string;
  error?: string;
  kit?: ArbsKitTheme;
}

export const Textarea = React.forwardRef<HTMLTextAreaElement, TextareaProps>(
  ({ className, label, hint, error, kit = "hud", id, ...props }, ref) => {
    const generatedId = React.useId();
    const areaId = id ?? generatedId;

    return (
      <div className="flex w-full flex-col gap-1.5">
        {label && (
          <label htmlFor={areaId} className="text-sm font-medium text-[#f2f5ff]">
            {label}
          </label>
        )}
        <textarea
          ref={ref}
          id={areaId}
          className={cn(
            "min-h-24 w-full rounded-lg border px-3 py-2 text-sm text-[#f2f5ff] placeholder:text-[#aab3d1]/60 transition-all focus:outline-none",
            kit === "hud"
              ? "border-white/20 bg-black/30 focus:border-[#7df4ff]"
              : "border-white/15 bg-[#0d1024] focus:border-[#7f56d9]",
            error && "border-[#ff4d6d]",
            className
          )}
          {...props}
        />
        {(error || hint) && (
          <p className={cn("text-xs", error ? "text-[#ff4d6d]" : "text-[#aab3d1]")}>{error ?? hint}</p>
        )}
      </div>
    );
  }
);
Textarea.displayName = "Textarea";
