import { clsx, type ClassValue } from "clsx";
import { extendTailwindMerge } from "tailwind-merge";

/**
 * tailwind-merge 는 globals.css 의 @theme 을 읽지 못한다.
 * 표준 단계 이름(text-sm, rounded-md, shadow-lg …)은 원래 알지만, 이 프로젝트에서 더한 이름은 알려 줘야 한다.
 * 알려 주지 않으면 text-display 를 "색"으로 오인해 text-foreground 와 충돌시키고 지워 버린다.
 * 여기 목록은 globals.css 의 @theme inline 에서 더한 --text-* · --shadow-* · --ease-* 와 같아야 한다.
 */
const twMerge = extendTailwindMerge({
  extend: {
    theme: {
      text: ["display"],
      shadow: ["brand"],
      ease: ["standard", "emphasized"],
    },
  },
});

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}
