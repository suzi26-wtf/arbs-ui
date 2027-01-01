import * as React from "react";
import { cva, type VariantProps } from "class-variance-authority";
import { cn, type ArbsKitTheme } from "@/lib/utils";

const cardVariants = cva("rounded-2xl transition-all", {
  variants: {
    kit: {
      hud: "arbs-glass text-[#f2f5ff]",
      untitled: "border border-white/12 bg-[#12152b] text-[#f2f5ff] shadow-lg",
      shadcn: "border border-white/15 bg-[#0f1225] text-[#f2f5ff] shadow-sm",
    },
    borderEffect: {
      none: "",
      gradient: "arbs-grad-border",
      animated: "arbs-grad-border arbs-anim-border",
    },
  },
  defaultVariants: {
    kit: "hud",
    borderEffect: "none",
  },
});

export interface CardProps
  extends React.HTMLAttributes<HTMLDivElement>,
    VariantProps<typeof cardVariants> {
  kit?: ArbsKitTheme;
}

export const Card = React.forwardRef<HTMLDivElement, CardProps>(
  ({ className, kit = "hud", borderEffect = "none", ...props }, ref) => (
    <div ref={ref} className={cn(cardVariants({ kit, borderEffect }), className)} {...props} />
  )
);
Card.displayName = "Card";

export const CardHeader = React.forwardRef<HTMLDivElement, React.HTMLAttributes<HTMLDivElement>>(
  ({ className, ...props }, ref) => (
    <div ref={ref} className={cn("flex flex-col gap-1.5 p-5 pb-3", className)} {...props} />
  )
);
CardHeader.displayName = "CardHeader";

export const CardTitle = React.forwardRef<HTMLHeadingElement, React.HTMLAttributes<HTMLHeadingElement>>(
  ({ className, ...props }, ref) => (
    <h3 ref={ref} className={cn("text-lg font-bold tracking-tight text-[#f2f5ff]", className)} {...props} />
  )
);
CardTitle.displayName = "CardTitle";

export const CardDescription = React.forwardRef<HTMLParagraphElement, React.HTMLAttributes<HTMLParagraphElement>>(
  ({ className, ...props }, ref) => (
    <p ref={ref} className={cn("text-sm text-[#aab3d1]", className)} {...props} />
  )
);
CardDescription.displayName = "CardDescription";

export const CardContent = React.forwardRef<HTMLDivElement, React.HTMLAttributes<HTMLDivElement>>(
  ({ className, ...props }, ref) => <div ref={ref} className={cn("p-5 pt-2", className)} {...props} />
);
CardContent.displayName = "CardContent";

export const CardFooter = React.forwardRef<HTMLDivElement, React.HTMLAttributes<HTMLDivElement>>(
  ({ className, ...props }, ref) => (
    <div ref={ref} className={cn("flex items-center gap-2 border-t border-white/10 p-5 pt-3", className)} {...props} />
  )
);
CardFooter.displayName = "CardFooter";
