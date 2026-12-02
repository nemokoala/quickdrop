"use client";

import { useEffect, useRef, useState, type FormEvent } from "react";
import { useRouter } from "next/navigation";
import { useLocale, useTranslations } from "next-intl";
import { REGEXP_ONLY_DIGITS } from "input-otp";
import { ArrowRight, Delete } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  InputOTP,
  InputOTPGroup,
  InputOTPSlot,
} from "@/components/ui/input-otp";
import { cn } from "@/lib/utils";

interface CodeInputProps {
  className?: string;
  /** true 가 되는 순간 입력칸에 포커스를 준다(처음부터 true 면 그릴 때). */
  autoFocus?: boolean;
  /** 처음 채워 둘 코드. 없는 코드 화면에서 방금 입력한 번호를 이어서 고칠 수 있게 넘긴다. */
  initialCode?: string;
}

export default function CodeInput({
  className,
  autoFocus = false,
  initialCode = "",
}: CodeInputProps) {
  const [code, setCode] = useState(initialCode);
  const router = useRouter();
  const locale = useLocale();
  const t = useTranslations("CodeInput");
  const isComplete = code.length === 6;
  const formRef = useRef<HTMLFormElement>(null);

  // HTML autoFocus 는 처음 그릴 때만 동작한다. 숨겨 둔 탭이 나중에 보일 때도 포커스를 주려고 직접 맞춘다.
  // 탭은 마우스를 누르는 순간 바뀌고, 그 뒤 브라우저가 누른 탭 버튼으로 포커스를 옮기므로 한 프레임 미룬다.
  useEffect(() => {
    if (!autoFocus) return;
    const frame = requestAnimationFrame(() =>
      formRef.current?.querySelector("input")?.focus(),
    );
    return () => cancelAnimationFrame(frame);
  }, [autoFocus]);

  const handleGo = (event?: FormEvent) => {
    event?.preventDefault();
    if (isComplete) {
      router.push(`/${locale}/d/${code}`);
    }
  };

  return (
    <form
      ref={formRef}
      onSubmit={handleGo}
      className={cn("flex flex-col items-center gap-7", className)}
    >
      <InputOTP
        maxLength={6}
        value={code}
        onChange={setCode}
        pattern={REGEXP_ONLY_DIGITS}
        inputMode="numeric"
        containerClassName="justify-center"
      >
        <InputOTPGroup>
          {[0, 1, 2, 3, 4, 5].map((index) => (
            <InputOTPSlot key={index} index={index} />
          ))}
        </InputOTPGroup>
      </InputOTP>

      <div className="flex w-full gap-2">
        <Button
          type="submit"
          size="lg"
          disabled={!isComplete}
          className="flex-1"
        >
          {t("open")}
          <ArrowRight />
        </Button>
        <Button
          type="button"
          variant="outline"
          size="icon-lg"
          onClick={() => setCode("")}
          disabled={code.length === 0}
          aria-label={t("clear")}
        >
          <Delete />
        </Button>
      </div>
    </form>
  );
}
