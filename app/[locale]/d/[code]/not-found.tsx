"use client";

import Link from "next/link";
import { useLocale, useTranslations } from "next-intl";
import { ArrowLeft, SearchX, ShieldCheck } from "lucide-react";
import PageShell from "@/components/layout/PageShell";
import CodeInput from "@/components/shared/CodeInput";
import { Button } from "@/components/ui/button";

export default function NotFound() {
  const locale = useLocale();
  const t = useTranslations("NotFound");

  return (
    <PageShell className="mx-auto flex max-w-md flex-col gap-4 px-4 pt-4 pb-16 sm:pt-10">
      <section className="overflow-hidden rounded-(--comp-panel-radius) border border-border bg-card shadow-sm animate-in fade-in slide-in-from-bottom-2 duration-(--sys-motion-slow)">
        <div className="flex flex-col items-center gap-4 border-b border-border-subtle bg-muted/60 px-(--comp-panel-padding) py-7 text-center">
          <span className="flex size-12 items-center justify-center rounded-lg bg-destructive-soft text-destructive">
            <SearchX className="size-5" />
          </span>
          <div className="flex flex-col gap-1.5">
            <h1 className="text-xl font-bold">{t("codeTitle")}</h1>
            <p className="text-sm text-balance text-muted-foreground">
              {t("codeDescription")}
            </p>
          </div>
        </div>

        <div className="flex flex-col gap-5 p-(--comp-panel-padding)">
          <CodeInput />
          <p className="flex items-start gap-2 rounded-(--comp-control-radius) bg-muted px-3.5 py-3 text-xs text-subtle-foreground ring-1 ring-border-subtle ring-inset">
            <ShieldCheck className="mt-px size-3.5 shrink-0 text-success" />
            {t("securityNote")}
          </p>
        </div>
      </section>

      <Button variant="ghost" asChild className="self-center">
        <Link href={`/${locale}`}>
          <ArrowLeft />
          {t("home")}
        </Link>
      </Button>
    </PageShell>
  );
}
