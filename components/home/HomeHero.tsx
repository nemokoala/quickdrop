"use client";

import { useTranslations } from "next-intl";

export default function HomeHero() {
  const t = useTranslations("Home");

  return (
    <section className="flex flex-col items-center gap-4 text-center">
      <h1 className="text-display font-bold whitespace-pre-line text-balance">
        {t("heroTitle")}
      </h1>

      <p className="max-w-md text-base text-muted-foreground sm:text-lg">
        {t("heroDescription")}
      </p>
    </section>
  );
}
