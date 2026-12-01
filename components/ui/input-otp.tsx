"use client";

import * as React from "react";
import { OTPInput, OTPInputContext } from "input-otp";

import { cn } from "@/lib/utils";

function InputOTP({
  className,
  containerClassName,
  ...props
}: React.ComponentProps<typeof OTPInput> & {
  containerClassName?: string;
}) {
  return (
    <OTPInput
      data-slot="input-otp"
      containerClassName={cn(
        "flex items-center gap-(--comp-code-cell-gap) has-disabled:opacity-50",
        containerClassName,
      )}
      className={cn("disabled:cursor-not-allowed", className)}
      {...props}
    />
  );
}

function InputOTPGroup({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="input-otp-group"
      className={cn("flex items-center gap-(--comp-code-cell-gap)", className)}
      {...props}
    />
  );
}

/** 코드 한 칸. 표시용 CodeCells 와 같은 치수 토큰을 쓴다. */
function InputOTPSlot({
  index,
  className,
  ...props
}: React.ComponentProps<"div"> & {
  index: number;
}) {
  const inputOTPContext = React.useContext(OTPInputContext);
  const { char, hasFakeCaret, isActive } = inputOTPContext?.slots[index] ?? {};

  return (
    <div
      data-slot="input-otp-slot"
      data-active={isActive}
      data-filled={Boolean(char)}
      className={cn(
        "relative flex size-(--comp-code-cell-size) items-center justify-center rounded-(--comp-code-cell-radius) border border-border bg-muted font-mono text-(length:--comp-code-cell-font) font-semibold text-foreground tabular-nums transition-[border-color,box-shadow,background-color] duration-(--sys-motion-fast)",
        "data-[filled=true]:border-border-strong data-[filled=true]:bg-card",
        "data-[active=true]:z-10 data-[active=true]:border-primary data-[active=true]:bg-card data-[active=true]:ring-4 data-[active=true]:ring-primary-soft",
        className,
      )}
      {...props}
    >
      {char}
      {hasFakeCaret && (
        <div className="pointer-events-none absolute inset-0 flex items-center justify-center">
          <div className="h-[42%] w-0.5 animate-caret-blink rounded-full bg-primary duration-1000" />
        </div>
      )}
    </div>
  );
}

export { InputOTP, InputOTPGroup, InputOTPSlot };
