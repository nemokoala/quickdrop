import { cn } from "@/lib/utils";
import {
  buttonStyles,
  card,
  field as commonField,
  fieldHeight,
  fieldShape,
  fieldStates,
  inlineLink,
  pressable,
  textarea,
} from "@/components/ui/appearance-base";

// 공통 스타일은 appearance-base.ts, 값은 styles/nemo.css의 --comp-*에 있다.
// 이 파일에는 NemoDrop만의 상태 표현(눌림, 비활성, 변형별 hover)만 둔다.
export const buttonVariants = buttonStyles({
  base: cn(pressable, "disabled:opacity-45"),
  variant: {
    default: "disabled:shadow-none",
    secondary:
      "ring-1 ring-(--sys-color-border-subtle) ring-inset hover:bg-(--sys-color-accent)",
    outline: "hover:ring-(--comp-button-outline-border-hover)",
    link: inlineLink.variant,
  },
  compoundVariants: inlineLink.compoundVariants,
});

const field = cn(commonField, fieldStates);

// 높이는 input에서만 붙인다.
export const fieldClassName = cn(field, fieldShape);

export const appearance = {
  buttonVariants,
  input: cn(fieldClassName, fieldHeight),
  textarea: cn(field, textarea, "scrollbar-thin"),
  ...card,
};

// 앱에서는 선택한 테마만 포함하고 카탈로그에서는 같은 인터페이스로 전환한다.
export function useAppearance() {
  return appearance;
}
