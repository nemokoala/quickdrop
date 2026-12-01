import * as React from "react";

import { cn } from "@/lib/utils";

/** Input · Textarea 가 같이 쓰는 필드 모양 */
export const fieldClassName = cn(
  "w-full min-w-0 rounded-(--comp-control-radius) border border-border bg-muted px-3.5 text-base text-foreground outline-none",
  "transition-[border-color,box-shadow,background-color] duration-(--sys-motion-fast)",
  "placeholder:text-subtle-foreground hover:border-border-strong",
  "focus-visible:border-primary focus-visible:bg-card focus-visible:ring-4 focus-visible:ring-primary-soft",
  "disabled:cursor-not-allowed disabled:opacity-50",
  "aria-invalid:border-destructive aria-invalid:ring-destructive-soft",
);

function Input({ className, type, ...props }: React.ComponentProps<"input">) {
  return (
    <input
      type={type}
      data-slot="input"
      className={cn(fieldClassName, "h-(--comp-control-h-lg)", className)}
      {...props}
    />
  );
}

function Textarea({ className, ...props }: React.ComponentProps<"textarea">) {
  return (
    <textarea
      data-slot="textarea"
      className={cn(
        fieldClassName,
        "scrollbar-thin py-3 leading-relaxed",
        className,
      )}
      {...props}
    />
  );
}

export { Input, Textarea };
