import * as React from "react";
import { cva, type VariantProps } from "class-variance-authority";
import { Slot } from "radix-ui";

import { cn } from "@/lib/utils";

const buttonVariants = cva(
  [
    "relative inline-flex shrink-0 cursor-pointer items-center justify-center gap-2 whitespace-nowrap rounded-(--comp-control-radius) font-semibold outline-none select-none",
    "transition-[background-color,color,box-shadow,transform] duration-(--sys-motion-fast) active:scale-[0.98]",
    "focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-card",
    "disabled:pointer-events-none disabled:opacity-45",
    "[&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-4",
  ],
  {
    variants: {
      variant: {
        default:
          "bg-primary text-primary-foreground shadow-brand hover:bg-primary-hover disabled:shadow-none",
        secondary:
          "bg-secondary text-secondary-foreground ring-1 ring-border-subtle ring-inset hover:bg-accent",
        outline:
          "bg-card text-foreground shadow-xs ring-1 ring-border ring-inset hover:bg-accent hover:ring-border-strong",
        ghost: "text-muted-foreground hover:bg-accent hover:text-foreground",
        soft: "bg-primary-soft text-primary-soft-foreground hover:bg-primary-soft-hover",
        destructive:
          "bg-destructive text-destructive-foreground hover:bg-destructive-hover",
        link: "h-auto px-0 text-primary underline-offset-4 hover:underline",
      },
      size: {
        default: "h-(--comp-control-h-md) px-4 text-sm",
        xs: "h-7 gap-1 rounded-sm px-2 text-xs [&_svg:not([class*='size-'])]:size-3.5",
        sm: "h-(--comp-control-h-sm) gap-1.5 px-3 text-sm",
        lg: "h-(--comp-control-h-lg) px-5 text-base",
        icon: "size-(--comp-control-h-md)",
        "icon-xs": "size-7 rounded-sm [&_svg:not([class*='size-'])]:size-3.5",
        "icon-sm": "size-(--comp-control-h-sm)",
        "icon-lg": "size-(--comp-control-h-lg)",
      },
    },
    compoundVariants: [{ variant: "link", className: "h-auto px-0" }],
    defaultVariants: {
      variant: "default",
      size: "default",
    },
  },
);

function Button({
  className,
  variant = "default",
  size = "default",
  asChild = false,
  ...props
}: React.ComponentProps<"button"> &
  VariantProps<typeof buttonVariants> & {
    asChild?: boolean;
  }) {
  const Comp = asChild ? Slot.Root : "button";

  return (
    <Comp
      data-slot="button"
      data-variant={variant}
      data-size={size}
      className={cn(buttonVariants({ variant, size, className }))}
      {...props}
    />
  );
}

export { Button, buttonVariants };
