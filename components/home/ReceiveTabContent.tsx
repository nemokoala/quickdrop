"use client";

import { useTranslations } from "next-intl";
import CodeInput from "@/components/shared/CodeInput";

interface ReceiveTabContentProps {
  /** 탭이 보이는 동안 true. 미리 그려 둔 채 숨겨 두므로, 보일 때만 코드 입력칸에 포커스를 준다. */
  active: boolean;
}

export default function ReceiveTabContent({ active }: ReceiveTabContentProps) {
  const t = useTranslations("Receive");

  return (
    <div className="flex flex-col gap-6 py-2">
      <div className="flex flex-col gap-1 text-center">
        <h2 className="text-lg font-semibold">{t("title")}</h2>
        <p className="text-sm text-balance text-muted-foreground">
          {t("description")}
        </p>
      </div>
      <CodeInput autoFocus={active} />
    </div>
  );
}
