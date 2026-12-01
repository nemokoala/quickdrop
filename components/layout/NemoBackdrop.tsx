import { cn } from "@/lib/utils";

interface NemoBackdropProps {
  /** 띠의 위치·크기. 홈은 소개까지 덮는 넓은 띠, 나머지 화면은 헤더 높이만큼의 띠다. */
  className?: string;
}

/** 화면 위쪽의 브랜드 색 띠. 장식이라 스크린 리더와 포인터에서 뺀다. */
export default function NemoBackdrop({ className }: NemoBackdropProps) {
  return (
    <div
      aria-hidden="true"
      className={cn("pointer-events-none -z-10 bg-backdrop", className)}
    />
  );
}
