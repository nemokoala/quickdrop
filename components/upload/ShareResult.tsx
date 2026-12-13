"use client";

import { useState } from "react";
import { useLocale, useTranslations } from "next-intl";
import QRCodeSVG from "react-qr-code";
import { Check, Clock3, Copy, RefreshCw } from "lucide-react";
import CodeCells from "@/components/shared/CodeCells";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { BASE_URL } from "@/lib/config";
import { formatBytes, formatExpiry } from "@/lib/format";
import { cn } from "@/lib/utils";
import type { UploadResult } from "@/types/nemodrop";

interface ShareResultProps {
  result: UploadResult;
  onReset: () => void;
}

export default function ShareResult({ result, onReset }: ShareResultProps) {
  const [copied, setCopied] = useState(false);
  const [urlCopied, setUrlCopied] = useState(false);
  const locale = useLocale();
  const t = useTranslations("ShareResult");
  const tSend = useTranslations("Send");
  const shareUrl = `${BASE_URL}/${locale}/d/${result.code}`;

  const summary =
    result.kind === "text" && result.text
      ? `${result.text.title} · ${formatBytes(result.text.size)}`
      : t("fileSummary", { count: result.files.length });

  const handleCopyCode = async () => {
    await navigator.clipboard.writeText(result.code);
    setCopied(true);
    window.setTimeout(() => setCopied(false), 2000);
  };

  const handleCopyUrl = async () => {
    await navigator.clipboard.writeText(shareUrl);
    setUrlCopied(true);
    window.setTimeout(() => setUrlCopied(false), 2000);
  };

  return (
    <div className="flex flex-col gap-5 animate-in fade-in zoom-in-[0.98] duration-(--sys-motion-slow)">
      <div className="flex items-center justify-between gap-3">
        <div className="flex min-w-0 items-center gap-3">
          <span className="flex size-(--comp-icon-tile) shrink-0 items-center justify-center rounded-lg bg-success-soft text-success animate-in zoom-in-50 duration-(--sys-motion-slow) ease-emphasized">
            <Check className="size-5" strokeWidth={2.5} />
          </span>
          <div className="min-w-0">
            <p className="text-lg font-semibold">{t("ready")}</p>
            <p className="truncate text-xs text-muted-foreground">{summary}</p>
          </div>
        </div>
        <Badge variant="neutral" className="shrink-0">
          <Clock3 />
          {formatExpiry(result.expiresAt, locale)}
        </Badge>
      </div>

      {/* 공유 코드 */}
      <div className="flex flex-col items-center gap-4 rounded-lg bg-muted px-4 py-6 ring-1 ring-border-subtle ring-inset">
        <p className="text-xs font-semibold text-subtle-foreground">
          {tSend("shareCode")}
        </p>
        <CodeCells code={result.code} />
        <div className="flex flex-col items-center gap-1">
          <Button variant="soft" size="sm" onClick={handleCopyCode}>
            {copied ? <Check /> : <Copy />}
            {copied ? t("codeCopied") : t("copyCode")}
          </Button>
          <p className="mt-1 text-center text-xs text-subtle-foreground">
            {t("instruction")}
          </p>
        </div>
      </div>

      {/* QR · 링크 */}
      <div className="grid items-center gap-4 sm:grid-cols-[auto_minmax(0,1fr)] sm:gap-5">
        <div className="corner-frame mx-auto p-2 [--corner-color:var(--sys-color-primary)]">
          <div className="rounded-xs bg-qr p-2.5 text-qr-foreground">
            <QRCodeSVG
              value={shareUrl}
              size={136}
              fgColor="currentColor"
              bgColor="transparent"
              className="block size-(--comp-qr-size)"
            />
          </div>
        </div>

        <div className="flex min-w-0 flex-col gap-2">
          <p className="text-sm font-semibold">{t("qrInstruction")}</p>
          {/* eslint-disable-next-line no-restricted-syntax -- 주소 상자 전체가 복사 동작이다. 여러 줄 왼쪽 정렬이라 Button 모양과 다르다. */}
          <button
            type="button"
            onClick={handleCopyUrl}
            aria-label={t("copyLink")}
            className="group flex cursor-pointer items-start gap-2 rounded-(--comp-control-radius) border border-border bg-muted px-3 py-2.5 text-left transition-colors outline-none hover:border-border-strong focus-visible:ring-2 focus-visible:ring-ring"
          >
            <span className="min-w-0 flex-1 font-mono text-xs leading-relaxed break-all text-muted-foreground group-hover:text-foreground">
              {shareUrl}
            </span>
            <span
              className={cn(
                "mt-0.5 shrink-0 transition-colors",
                urlCopied
                  ? "text-success"
                  : "text-subtle-foreground group-hover:text-foreground",
              )}
            >
              {urlCopied ? (
                <Check className="size-4" />
              ) : (
                <Copy className="size-4" />
              )}
            </span>
          </button>
          <p
            aria-live="polite"
            className={cn(
              "min-h-4 text-xs font-semibold text-success transition-opacity",
              urlCopied ? "opacity-100" : "opacity-0",
            )}
          >
            {t("linkCopied")}
          </p>
        </div>
      </div>

      <Button variant="outline" onClick={onReset} className="w-full">
        <RefreshCw />
        {t("newUpload")}
      </Button>
    </div>
  );
}
