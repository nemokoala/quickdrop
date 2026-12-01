"use client";

import { useState, type FormEvent } from "react";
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
  autoFocus?: boolean;
}

export default function CodeInput({
  className,
  autoFocus = false,
}: CodeInputProps) {
  const [code, setCode] = useState("");
  const router = useRouter();
  const locale = useLocale();
  const t = useTranslations("CodeInput");
  const isComplete = code.length === 6;

  const handleGo = (event?: FormEvent) => {
    event?.preventDefault();
    if (isComplete) {
      router.push(`/${locale}/d/${code}`);
    }
  };

  return (
    <form
      onSubmit={handleGo}
      className={cn("flex flex-col items-center gap-5", className)}
    >
      <InputOTP
        maxLength={6}
        value={code}
        onChange={setCode}
        autoFocus={autoFocus}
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
