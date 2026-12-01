import NemoBackdrop from "@/components/layout/NemoBackdrop";
import SiteFooter from "@/components/layout/SiteFooter";
import SiteHeader from "@/components/layout/SiteHeader";
import { cn } from "@/lib/utils";

interface PageShellProps {
  children: React.ReactNode;
  className?: string;
  /** 헤더 뒤의 얇은 브랜드 띠. 홈처럼 페이지가 직접 띠를 그리면 끈다. */
  backdrop?: boolean;
}

/** 헤더 + 본문 + 푸터. 모든 화면이 같은 틀을 쓴다.
 *  isolate 로 쌓임 맥락을 새로 만들어, 배경 띠(-z-10)가 body 배경 뒤로 숨지 않게 한다. */
export default function PageShell({
  children,
  className,
  backdrop = true,
}: PageShellProps) {
  return (
    <div className="relative isolate flex min-h-dvh flex-col overflow-x-clip">
      {backdrop && (
        <NemoBackdrop className="band-fade absolute inset-x-0 top-0 h-[calc(var(--comp-header-h)+var(--comp-band-fade))]" />
      )}
      <SiteHeader />
      <main className={cn("w-full flex-1", className)}>{children}</main>
      <SiteFooter />
    </div>
  );
}
