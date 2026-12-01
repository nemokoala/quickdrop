import SiteFooter from "@/components/layout/SiteFooter";
import SiteHeader from "@/components/layout/SiteHeader";
import { cn } from "@/lib/utils";

interface PageShellProps {
  children: React.ReactNode;
  className?: string;
}

/** 모눈 배경 + 헤더 + 푸터. 모든 화면이 같은 틀을 쓴다. */
export default function PageShell({ children, className }: PageShellProps) {
  return (
    <div className="relative isolate flex min-h-dvh flex-col overflow-x-clip">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 -z-10 h-[46rem] bg-grid [mask-image:radial-gradient(ellipse_75%_65%_at_50%_0%,black_25%,transparent_75%)]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-[-14rem] left-1/2 -z-10 h-[30rem] w-[min(64rem,120vw)] -translate-x-1/2 rounded-full bg-(--sys-color-glow) blur-3xl"
      />

      <SiteHeader />
      <main className={cn("w-full flex-1", className)}>{children}</main>
      <SiteFooter />
    </div>
  );
}
