import SiteFooter from "@/components/layout/SiteFooter";
import SiteHeader from "@/components/layout/SiteHeader";
import { cn } from "@/lib/utils";

interface PageShellProps {
  children: React.ReactNode;
  className?: string;
}

/** 헤더 + 본문 + 푸터. 모든 화면이 같은 틀을 쓴다. 배경 장식은 두지 않는다. */
export default function PageShell({ children, className }: PageShellProps) {
  return (
    <div className="flex min-h-dvh flex-col">
      <SiteHeader />
      <main className={cn("w-full flex-1", className)}>{children}</main>
      <SiteFooter />
    </div>
  );
}
