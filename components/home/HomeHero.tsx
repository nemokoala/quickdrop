"use client";

import { useTranslations } from "next-intl";
import HeroCodeDemo from "@/components/home/HeroCodeDemo";
import NemoBackdrop from "@/components/layout/NemoBackdrop";

export default function HomeHero() {
  const t = useTranslations("Home");

  return (
    <section className="relative flex flex-col items-center gap-4 pb-8 text-center">
      {/* 브랜드 띠: 페이지 맨 위(헤더 뒤)부터 이 소개 아래까지 덮고, 끝은 배경으로 녹아든다.
          글자 길이·줄바꿈이 달라져도 띠 끝이 소개 아래에 맞도록 위로 넉넉히 뻗게 둔다. */}
      <NemoBackdrop className="band-fade absolute -bottom-(--comp-band-overhang) left-1/2 h-[100rem] w-screen -translate-x-1/2" />

      <h1 className="text-display font-bold whitespace-pre-line text-balance">
        {t("heroTitle")}
      </h1>

      <p className="max-w-md text-base text-muted-foreground sm:text-lg">
        {t("heroDescription")}
      </p>

      <HeroCodeDemo />
    </section>
  );
}
