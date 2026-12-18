import * as React from "react";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";

const buttonVariants = cva(
  "inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-lg text-sm font-semibold transition-all focus-ring disabled:opacity-50 disabled:pointer-events-none active:scale-[0.98]",
  {
    variants: {
      variant: {
        primary:
          "bg-primary text-white hover:bg-primary-hover shadow-[inset_0_1px_0_rgba(255,255,255,0.18),0_8px_22px_-12px_rgba(48,32,144,0.55)]",
        gold:
          "bg-gold-500 text-navy-950 hover:bg-gold-400 shadow-[inset_0_1px_0_rgba(255,255,255,0.35),0_8px_22px_-12px_rgba(154,124,0,0.5)]",
        outline:
          "border border-primary/25 bg-white/60 text-primary hover:bg-primary hover:text-white",
        ghost:
          "bg-transparent text-navy-900 hover:bg-navy-900/5",
        danger:
          "bg-terracotta-500 text-white hover:bg-terracotta-600",
      },
      size: {
        sm: "h-9 px-4",
        md: "h-11 px-6",
        lg: "h-12 px-8 text-base",
        icon: "h-10 w-10",
      },
    },
    defaultVariants: { variant: "primary", size: "md" },
  }
);

export interface ButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement>,
    VariantProps<typeof buttonVariants> {}

export const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant, size, ...props }, ref) => (
    <button
      ref={ref}
      className={cn(buttonVariants({ variant, size }), className)}
      {...props}
    />
  )
);
Button.displayName = "Button";

export { buttonVariants };
