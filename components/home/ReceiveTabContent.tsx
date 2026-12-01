"use client";

import { useTranslations } from "next-intl";
import CodeInput from "@/components/shared/CodeInput";

export default function ReceiveTabContent() {
  const t = useTranslations("Receive");

  return (
    <div className="flex flex-col gap-6 py-2">
      <div className="flex flex-col gap-1 text-center">
        <h2 className="text-lg font-semibold">{t("title")}</h2>
        <p className="text-sm text-balance text-muted-foreground">
          {t("description")}
        </p>
      </div>
      <CodeInput autoFocus />
    </div>
  );
}
