"use client";

import { useTranslations } from "next-intl";
import { Badge } from "@/components/ui/badge";

export default function HomeHero() {
  const t = useTranslations("Home");

  return (
    <section className="flex flex-col items-start gap-5 lg:pt-10">
      <Badge variant="neutral" className="gap-2 py-1.5 pr-3 pl-2.5">
        <span className="relative flex size-(--comp-status-dot)">
          <span className="absolute inset-0 animate-ping rounded-(--comp-status-dot-radius) bg-success opacity-60" />
          <span className="relative size-(--comp-status-dot) rounded-(--comp-status-dot-radius) bg-success" />
        </span>
        {t("heroEyebrow")}
      </Badge>

      <h1 className="text-display font-bold whitespace-pre-line text-balance">
        {t.rich("heroTitle", {
          accent: (chunks) => <span className="text-primary">{chunks}</span>,
        })}
      </h1>

      <p className="max-w-md text-base text-muted-foreground sm:text-lg sm:font-normal sm:tracking-normal">
        {t("heroDescription")}
      </p>
    </section>
  );
}
