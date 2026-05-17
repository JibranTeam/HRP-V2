import * as React from "react";
import { Slot } from "@radix-ui/react-slot";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";

const buttonVariants = cva(
  "inline-flex items-center justify-center gap-2 whitespace-nowrap text-sm font-medium tracking-wide uppercase transition-all duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50",
  {
    variants: {
      variant: {
        default:
          "bg-forest-600 text-cream-50 hover:bg-forest-700 shadow-[0_1px_0_0_rgba(0,0,0,0.1)] hover:shadow-[0_8px_24px_-12px_rgba(31,66,32,0.6)]",
        outline:
          "border border-forest-600 text-forest-700 hover:bg-forest-600 hover:text-cream-50",
        ghost: "text-forest-700 hover:bg-forest-50",
        gold: "bg-gold text-cream-50 hover:bg-bark shadow-[0_1px_0_0_rgba(0,0,0,0.1)]",
        link: "text-forest-700 underline-offset-4 hover:underline lowercase tracking-normal",
      },
      size: {
        default: "h-12 px-7 py-3 rounded-sm",
        sm: "h-9 px-4 rounded-sm text-xs",
        lg: "h-14 px-10 rounded-sm text-base",
        icon: "h-10 w-10 rounded-sm",
      },
    },
    defaultVariants: {
      variant: "default",
      size: "default",
    },
  }
);

export interface ButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement>,
    VariantProps<typeof buttonVariants> {
  asChild?: boolean;
}

const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant, size, asChild = false, ...props }, ref) => {
    const Comp = asChild ? Slot : "button";
    return (
      <Comp
        className={cn(buttonVariants({ variant, size, className }))}
        ref={ref}
        {...props}
      />
    );
  }
);
Button.displayName = "Button";

export { Button, buttonVariants };
