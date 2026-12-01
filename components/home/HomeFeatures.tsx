"use client";

import { useTranslations } from "next-intl";
import { MAX_FILE_SIZE_LABEL } from "@/lib/config";

const FEATURES = ["Code", "Qr", "Expiry", "Size"] as const;

/** 기능 네 가지를 2행 2열로 보여 준다. 카드·아이콘 타일 없이 글자만 둔다.
 *  소개·폼이 가운데 정렬이라 칸 안의 글자도 가운데에 맞춘다(왼쪽 정렬이면 왼쪽으로 쏠려 보인다). */
export default function HomeFeatures() {
  const t = useTranslations("Home");

  return (
    <dl className="grid grid-cols-2 gap-x-8 gap-y-6 border-t border-border-subtle pt-6 text-center">
      {FEATURES.map((key) => (
        <div key={key} className="flex flex-col gap-1">
          <dt className="text-sm font-semibold">
            {t(`feature${key}Title`, { maxSize: MAX_FILE_SIZE_LABEL })}
          </dt>
          <dd className="text-sm text-balance text-muted-foreground">
            {t(`feature${key}Body`)}
          </dd>
        </div>
      ))}
    </dl>
  );
}
