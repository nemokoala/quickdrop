"use client";

import Link from "next/link";
import { useCallback, useEffect, useState } from "react";
import { useLocale, useTranslations } from "next-intl";
import { Check, Clock3, Copy, Files, FileText, Trash2 } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  getUploadHistory,
  removeUploadHistoryItem,
  UPLOAD_HISTORY_EVENT,
  type UploadHistoryItem,
} from "@/lib/upload-history";
import { formatBytes, formatExpiry, isExpired } from "@/lib/format";
import { cn } from "@/lib/utils";

function formatSavedAt(savedAt: string, locale: string) {
  return new Intl.DateTimeFormat(locale === "en" ? "en-US" : "ko-KR", {
    month: "short",
    day: "numeric",
    hour: "2-digit",
    minute: "2-digit",
  }).format(new Date(savedAt));
}

function getStoredFileCount(item: UploadHistoryItem) {
  if (typeof item.fileCount === "number") return item.fileCount;

  const match = item.detail.match(/\d+/);
  return match ? Number(match[0]) : 1;
}

export default function UploadHistory() {
  const [items, setItems] = useState<UploadHistoryItem[]>([]);
  const [copiedCode, setCopiedCode] = useState<string | null>(null);
  const locale = useLocale();
  const t = useTranslations("History");

  const refreshHistory = useCallback(() => {
    setItems(getUploadHistory());
  }, []);

  useEffect(() => {
    window.queueMicrotask(refreshHistory);

    window.addEventListener(UPLOAD_HISTORY_EVENT, refreshHistory);
    window.addEventListener("storage", refreshHistory);

    return () => {
      window.removeEventListener(UPLOAD_HISTORY_EVENT, refreshHistory);
      window.removeEventListener("storage", refreshHistory);
    };
  }, [refreshHistory]);

  const handleCopy = async (code: string) => {
    await navigator.clipboard.writeText(`${window.location.origin}/d/${code}`);
    setCopiedCode(code);
    window.setTimeout(() => setCopiedCode(null), 2000);
  };

  const handleRemove = (code: string) => {
    removeUploadHistoryItem(code);
  };

  if (items.length === 0) return null;

  return (
    <section className="mt-8 animate-in fade-in slide-in-from-bottom-2 duration-(--sys-motion-slow)">
      <div className="mb-3 flex items-end justify-between gap-3 px-1">
        <div>
          <h2 className="text-sm font-semibold">{t("title")}</h2>
          <p className="mt-0.5 text-xs text-subtle-foreground">
            {t("description")}
          </p>
        </div>
        <Badge variant="neutral" className="shrink-0">
          {t("recent", { count: items.length })}
        </Badge>
      </div>

      <ul className="divide-y divide-border-subtle overflow-hidden rounded-(--comp-panel-radius) border border-border bg-card shadow-xs">
        {items.map((item) => {
          const Icon = item.kind === "text" ? FileText : Files;
          const title =
            item.kind === "text" && !item.title ? t("sharedText") : item.title;
          const detail =
            item.kind === "text"
              ? t("textDetail")
              : t("fileDetail", { count: getStoredFileCount(item) });
          const expired = isExpired(item.expiresAt);

          return (
            <li
              key={item.code}
              className="group relative flex items-center gap-3 px-3.5 py-3 transition-colors hover:bg-muted"
            >
              <span className="flex size-(--comp-icon-tile) shrink-0 items-center justify-center rounded-sm bg-primary-soft text-primary">
                <Icon className="size-4" />
              </span>

              <div className="min-w-0 flex-1">
                <Link
                  href={`/${locale}/d/${item.code}`}
                  className="block truncate text-sm font-semibold outline-none after:absolute after:inset-0 hover:text-primary focus-visible:underline"
                >
                  {title}
                </Link>
                <div className="mt-1 flex flex-wrap items-center gap-x-2 gap-y-1 text-xs text-subtle-foreground">
                  <span className="rounded-xs bg-muted px-1.5 py-px font-mono font-semibold tracking-wider text-foreground ring-1 ring-border-subtle ring-inset">
                    {item.code}
                  </span>
                  <span>{detail}</span>
                  <span aria-hidden="true">·</span>
                  <span className="font-mono">
                    {formatBytes(item.totalSize)}
                  </span>
                  <span aria-hidden="true">·</span>
                  <span>{formatSavedAt(item.savedAt, locale)}</span>
                </div>
                <div
                  className={cn(
                    "mt-1.5 inline-flex items-center gap-1 text-xs",
                    expired ? "text-destructive" : "text-subtle-foreground",
                  )}
                >
                  <Clock3 className="size-3" />
                  {formatExpiry(item.expiresAt, locale)}
                </div>
              </div>

              <div className="relative z-10 flex shrink-0 items-center gap-0.5">
                <Button
                  type="button"
                  variant="ghost"
                  size="icon-sm"
                  onClick={() => handleCopy(item.code)}
                  aria-label={t("copyLink")}
                >
                  {copiedCode === item.code ? (
                    <Check className="text-success" />
                  ) : (
                    <Copy />
                  )}
                </Button>
                <Button
                  type="button"
                  variant="ghost"
                  size="icon-sm"
                  onClick={() => handleRemove(item.code)}
                  aria-label={t("remove")}
                  className="hover:bg-destructive-soft hover:text-destructive"
                >
                  <Trash2 />
                </Button>
              </div>
            </li>
          );
        })}
      </ul>
    </section>
  );
}
