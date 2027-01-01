import * as React from "react";
import { cva, type VariantProps } from "class-variance-authority";
import { Loader2 } from "lucide-react";
import { cn, type ArbsKitTheme } from "@/lib/utils";

export const buttonVariants = cva(
  "relative inline-flex shrink-0 cursor-pointer items-center justify-center gap-2 overflow-hidden font-semibold whitespace-nowrap transition-all duration-200 outline-none select-none focus-visible:ring-2 focus-visible:ring-[#7df4ff] focus-visible:ring-offset-2 focus-visible:ring-offset-[#0a0c1c] disabled:pointer-events-none disabled:opacity-45 active:scale-[0.97]",
  {
    variants: {
      kit: {
        hud: "rounded-lg font-[Rajdhani,sans-serif] tracking-wide",
        untitled: "rounded-lg shadow-[0_0_0_1px_rgba(255,255,255,0.12)_inset,0_-2px_0_0_rgba(0,0,0,0.2)_inset]",
        shadcn: "rounded-md",
      },
      variant: {
        primary: "",
        secondary: "",
        outline: "border border-white/20 bg-transparent text-[#f2f5ff] hover:bg-white/10",
        ghost: "bg-transparent text-[#aab3d1] hover:bg-white/10 hover:text-[#f2f5ff]",
        destructive: "bg-[#ff4d6d] text-white hover:bg-[#ff4d6d]/90 hover:shadow-[0_0_18px_#ff4d6d66]",
        link: "bg-transparent p-0 text-[#7df4ff] underline-offset-4 hover:underline",
      },
      size: {
        xs: "h-7 px-2.5 text-xs",
        sm: "h-8 px-3 text-sm",
        md: "h-9.5 px-4 text-sm",
        lg: "h-11 px-5 text-base",
        icon: "size-9.5 p-0",
      },
    },
    compoundVariants: [
      {
        kit: "hud",
        variant: "primary",
        className:
          "bg-gradient-to-r from-[#7df4ff] via-[#9b7bff] to-[#ff5fa2] text-[#0a0c1c] font-bold hover:-translate-y-0.5 hover:shadow-[0_0_20px_#7df4ff88]",
      },
      {
        kit: "hud",
        variant: "secondary",
        className: "border border-white/20 bg-white/10 text-[#f2f5ff] backdrop-blur-md hover:bg-white/18",
      },
      {
        kit: "untitled",
        variant: "primary",
        className: "bg-[#7f56d9] text-white hover:bg-[#6941c6]",
      },
      {
        kit: "untitled",
        variant: "secondary",
        className: "border border-white/15 bg-white/8 text-[#f2f5ff] hover:bg-white/14",
      },
      {
        kit: "shadcn",
        variant: "primary",
        className: "bg-[#f2f5ff] text-[#0a0c1c] hover:bg-[#f2f5ff]/90",
      },
      {
        kit: "shadcn",
        variant: "secondary",
        className: "bg-white/12 text-[#f2f5ff] hover:bg-white/20",
      },
    ],
    defaultVariants: {
      kit: "hud",
      variant: "primary",
      size: "md",
    },
  }
);

export interface ButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement>,
    VariantProps<typeof buttonVariants> {
  isLoading?: boolean;
  iconLeading?: React.ReactNode;
  iconTrailing?: React.ReactNode;
  ripple?: boolean;
  kit?: ArbsKitTheme;
}

export const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  (
    {
      className,
      kit = "hud",
      variant = "primary",
      size = "md",
      isLoading = false,
      iconLeading,
      iconTrailing,
      ripple = true,
      children,
      onClick,
      disabled,
      ...props
    },
    ref
  ) => {
    const handleClick = (e: React.MouseEvent<HTMLButtonElement>) => {
      if (ripple && kit === "hud") {
        const btn = e.currentTarget;
        const rect = btn.getBoundingClientRect();
        const span = document.createElement("span");
        span.className = "ripple";
        span.style.left = `${e.clientX - rect.left}px`;
        span.style.top = `${e.clientY - rect.top}px`;
        btn.appendChild(span);
        setTimeout(() => span.remove(), 600);
      }
      onClick?.(e);
    };

    return (
      <button
        ref={ref}
        type={props.type ?? "button"}
        disabled={disabled || isLoading}
        onClick={handleClick}
        className={cn(buttonVariants({ kit, variant, size }), className)}
        {...props}
      >
        {isLoading ? <Loader2 className="size-4 animate-spin" /> : iconLeading}
        {children}
        {!isLoading && iconTrailing}
      </button>
    );
  }
);
Button.displayName = "Button";
