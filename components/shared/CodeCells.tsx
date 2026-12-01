import { cn } from "@/lib/utils";

interface CodeCellsProps {
  code: string;
  size?: "md" | "sm";
  className?: string;
}

/** 공유 코드를 숫자마다 네모 한 칸씩 보여준다. 입력칸(InputOTPSlot)과 치수 토큰을 공유한다. */
export default function CodeCells({
  code,
  size = "md",
  className,
}: CodeCellsProps) {
  return (
    <div
      className={cn("flex items-center gap-(--comp-code-cell-gap)", className)}
    >
      <span className="sr-only">{code}</span>
      {code.split("").map((digit, index) => (
        <span
          key={`${digit}-${index}`}
          aria-hidden="true"
          style={{ animationDelay: `${index * 45}ms` }}
          className={cn(
            "flex items-center justify-center border border-border-strong bg-card font-mono font-semibold text-foreground tabular-nums shadow-xs",
            "animate-in fade-in slide-in-from-bottom-1.5 fill-mode-both duration-(--sys-motion-slow)",
            size === "md"
              ? "size-(--comp-code-cell-size) rounded-(--comp-code-cell-radius) text-(length:--comp-code-cell-font)"
              : "size-(--comp-code-cell-size-sm) rounded-sm text-sm",
          )}
        >
          {digit}
        </span>
      ))}
    </div>
  );
}
