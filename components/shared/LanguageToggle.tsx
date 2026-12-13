"use client";

import { useLocale, useTranslations } from "next-intl";
import { usePathname, useRouter } from "next/navigation";
import { routing, type AppLocale } from "@/i18n/routing";
import { cn } from "@/lib/utils";

export default function LanguageToggle() {
  const locale = useLocale() as AppLocale;
  const pathname = usePathname();
  const router = useRouter();
  const t = useTranslations("Language");

  const switchLocale = (nextLocale: AppLocale) => {
    if (nextLocale === locale) return;

    const segments = pathname.split("/");
    segments[1] = nextLocale;
    router.push(segments.join("/") || `/${nextLocale}`);
  };

  return (
    <div
      role="group"
      aria-label={t("label")}
      className="flex h-(--comp-control-h-sm) items-center gap-0.5 rounded-(--comp-control-radius) bg-muted p-0.5 ring-1 ring-border ring-inset"
    >
      {routing.locales.map((item) => {
        const isActive = item === locale;

        return (
          // eslint-disable-next-line no-restricted-syntax -- 두 칸짜리 언어 토글의 칸. Button 변형과 모양이 다르다.
          <button
            key={item}
            type="button"
            lang={item}
            aria-pressed={isActive}
            title={t(item)}
            onClick={() => switchLocale(item)}
            className={cn(
              "h-full cursor-pointer rounded-[calc(var(--comp-control-radius)-2px)] px-2.5 font-mono text-xs font-semibold tracking-wide transition-colors outline-none focus-visible:ring-2 focus-visible:ring-ring",
              isActive
                ? "bg-card text-foreground shadow-xs ring-1 ring-border"
                : "text-subtle-foreground hover:text-foreground",
            )}
          >
            {item.toUpperCase()}
          </button>
        );
      })}
    </div>
  );
}
