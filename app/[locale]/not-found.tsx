"use client";

import Link from "next/link";
import { useLocale, useTranslations } from "next-intl";
import { ArrowLeft } from "lucide-react";
import PageShell from "@/components/layout/PageShell";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

export default function GlobalNotFound() {
  const locale = useLocale();
  const t = useTranslations("NotFound");

  return (
    <PageShell className="flex items-center justify-center px-4 py-16">
      <div className="flex max-w-md flex-col items-center gap-7 text-center animate-in fade-in slide-in-from-bottom-4 duration-(--sys-motion-slow)">
        {/* 404 도 네모 세 칸 */}
        <div aria-hidden="true" className="flex gap-2.5">
          {["4", "0", "4"].map((digit, index) => (
            <span
              key={index}
              style={{ animationDelay: `${index * 80}ms` }}
              className={cn(
                "flex size-20 items-center justify-center rounded-lg border font-mono text-display font-bold shadow-sm animate-in fade-in zoom-in-90 fill-mode-both duration-(--sys-motion-slow) ease-emphasized sm:size-24",
                index === 1
                  ? "border-transparent bg-primary text-primary-foreground"
                  : "border-border-strong bg-card text-foreground",
              )}
            >
              {digit}
            </span>
          ))}
        </div>

        <div className="flex flex-col gap-2">
          <h1 className="text-xl font-bold">{t("pageTitle")}</h1>
          <p className="text-base text-balance text-muted-foreground">
            {t("pageDescription")}
          </p>
        </div>

        <Button asChild size="lg">
          <Link href={`/${locale}`}>
            <ArrowLeft />
            {t("home")}
          </Link>
        </Button>
      </div>
    </PageShell>
  );
}
