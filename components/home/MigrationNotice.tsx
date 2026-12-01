"use client";

import { useEffect, useState } from "react";
import { useSearchParams } from "next/navigation";
import { useTranslations } from "next-intl";
import { Info, X } from "lucide-react";
import { Button } from "@/components/ui/button";

const FALLBACK_BASE_URL = "https://nemodrop.nemokoala.com";

function getDisplaySiteUrl(url: string) {
  const normalized = /^https?:\/\//i.test(url) ? url : `https://${url}`;
  try {
    return new URL(normalized).origin;
  } catch {
    return normalized;
  }
}

export default function MigrationNotice() {
  const searchParams = useSearchParams();
  const t = useTranslations("Home");
  const [isMigrated] = useState(() => searchParams.get("migrated") === "1");
  const [isVisible, setIsVisible] = useState(isMigrated);

  useEffect(() => {
    if (!isMigrated) return;

    const nextParams = new URLSearchParams(window.location.search);
    nextParams.delete("migrated");

    const nextQuery = nextParams.toString();
    const nextUrl = `${window.location.pathname}${nextQuery ? `?${nextQuery}` : ""}${window.location.hash}`;

    window.history.replaceState(window.history.state, "", nextUrl);
  }, [isMigrated]);

  if (!isMigrated || !isVisible) return null;

  const baseUrl = process.env.NEXT_PUBLIC_BASE_URL || FALLBACK_BASE_URL;
  const siteUrl = getDisplaySiteUrl(baseUrl);

  return (
    <div
      role="status"
      className="relative mb-4 flex gap-3 rounded-lg border border-primary/25 bg-primary-soft py-3.5 pr-10 pl-4 animate-in fade-in slide-in-from-top-1"
    >
      <Info className="mt-0.5 size-4 shrink-0 text-primary" />
      <div className="flex min-w-0 flex-col gap-1 text-sm">
        <p className="font-semibold text-foreground">{t("migrationBadge")}</p>
        <p className="text-pretty text-muted-foreground">
          {t("migrationNoticeLead")}
          <span className="mx-0.5 font-mono font-semibold break-all text-primary-soft-foreground">
            {siteUrl}
          </span>
          {t("migrationNoticeTail")}
        </p>
        <p className="text-xs text-subtle-foreground">{t("migrationExpiry")}</p>
      </div>
      <Button
        type="button"
        variant="ghost"
        size="icon-xs"
        className="absolute top-2.5 right-2.5"
        onClick={() => setIsVisible(false)}
        aria-label={t("migrationDismiss")}
      >
        <X />
      </Button>
    </div>
  );
}
