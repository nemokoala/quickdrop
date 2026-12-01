import { cn } from "@/lib/utils";

interface CodeCellsProps {
  code: string;
  size?: "md" | "sm";
  /** outline: 테두리 칸(기본) · soft: 테두리 없는 옅은 브랜드 색 칸.
   *  soft 는 입력칸(InputOTPSlot)과 헷갈리면 안 되는 예시·장식에 쓴다. */
  tone?: "outline" | "soft";
  /** 전체 칸 수. code 보다 길면 남는 칸을 빈 네모로 그린다(기본: code 길이). */
  length?: number;
  /** 칸마다 조금씩 늦게 나타나게 한다. 한 자리씩 채우는 화면에서는 끈다. */
  stagger?: boolean;
  className?: string;
}

/** 공유 코드를 숫자마다 네모 한 칸씩 보여준다. 입력칸(InputOTPSlot)과 치수 토큰을 공유한다. */
export default function CodeCells({
  code,
  size = "md",
  tone = "outline",
  length = code.length,
  stagger = true,
  className,
}: CodeCellsProps) {
  const cells = Array.from({ length }, (_, index) => code[index] ?? "");

  return (
    <div
      className={cn("flex items-center gap-(--comp-code-cell-gap)", className)}
    >
      <span className="sr-only">{code}</span>
      {cells.map((digit, index) => (
        <span
          // 숫자가 바뀌면 칸을 새로 그려 나타나는 움직임을 다시 보여 준다.
          key={`${digit || "empty"}-${index}`}
          aria-hidden="true"
          style={
            digit && stagger ? { animationDelay: `${index * 45}ms` } : undefined
          }
          className={cn(
            "flex items-center justify-center border font-mono font-semibold tabular-nums",
            digit &&
              "animate-in fade-in slide-in-from-bottom-1.5 fill-mode-both duration-(--sys-motion-slow)",
            tone === "outline" &&
              cn(
                "bg-card text-foreground shadow-xs",
                digit ? "border-border-strong" : "border-border",
              ),
            tone === "soft" &&
              cn(
                "border-transparent text-primary-soft-foreground",
                digit ? "bg-primary-soft" : "bg-primary-soft/50",
              ),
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
