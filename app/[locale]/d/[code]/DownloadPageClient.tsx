"use client";

import { useState } from "react";
import Link from "next/link";
import { useLocale, useTranslations } from "next-intl";
import { ArrowLeft, Check, Clock3, Copy, TimerOff } from "lucide-react";
import DownloadActions from "@/components/download/DownloadActions";
import FileTable from "@/components/download/FileTable";
import PageShell from "@/components/layout/PageShell";
import CodeCells from "@/components/shared/CodeCells";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/input";
import { formatBytes, formatExpiry } from "@/lib/format";
import type { FileInfo, SessionKind, TextInfo } from "@/types/nemodrop";

interface Props {
  code: string;
  kind: SessionKind;
  expiresAt: string;
  expired: boolean;
  files: FileInfo[];
  text: TextInfo | null;
}

export default function DownloadPageClient({
  code,
  kind,
  expiresAt,
  expired,
  files,
  text,
}: Props) {
  const [copied, setCopied] = useState(false);
  const locale = useLocale();
  const t = useTranslations("Download");
  const totalSize = files.reduce((sum, file) => sum + file.size, 0);

  const handleCopy = async () => {
    if (!text) return;

    await navigator.clipboard.writeText(text.content);
    setCopied(true);
    window.setTimeout(() => setCopied(false), 2000);
  };

  return (
    <PageShell className="mx-auto flex max-w-xl flex-col gap-4 px-4 pt-4 pb-16 sm:px-8 sm:pt-10">
      <section className="overflow-hidden rounded-(--comp-panel-radius) border border-border bg-card shadow-sm animate-in fade-in slide-in-from-bottom-2 duration-(--sys-motion-slow)">
        <header className="flex flex-col items-center gap-4 border-b border-border-subtle bg-muted/60 px-(--comp-panel-padding) py-7 text-center">
          <div className="flex flex-col items-center gap-1">
            <p className="text-xs font-semibold tracking-[0.14em] text-subtle-foreground uppercase">
              {t("codeLabel")}
            </p>
            <h1 className="text-xl font-bold">
              {kind === "text" ? t("sharedText") : t("receiveFile")}
            </h1>
          </div>
          <CodeCells code={code} />
          <Badge variant={expired ? "destructive" : "neutral"}>
            <Clock3 />
            {formatExpiry(expiresAt, locale)}
          </Badge>
        </header>

        <div className="flex flex-col gap-4 p-(--comp-panel-padding)">
          {expired ? (
            <div className="flex flex-col items-center gap-3 py-6 text-center">
              <span className="flex size-12 items-center justify-center rounded-lg bg-destructive-soft text-destructive">
                <TimerOff className="size-5" />
              </span>
              <div className="flex flex-col gap-1">
                <p className="text-lg font-semibold">{t("expiredTitle")}</p>
                <p className="text-sm text-balance text-muted-foreground">
                  {t("expiredDescription")}
                </p>
              </div>
            </div>
          ) : kind === "text" && text ? (
            <>
              <div className="flex items-center justify-between gap-3">
                <div className="min-w-0">
                  <p className="truncate text-sm font-semibold">{text.title}</p>
                  <p className="font-mono text-xs text-subtle-foreground">
                    {formatBytes(text.size)}
                  </p>
                </div>
                <Button
                  onClick={handleCopy}
                  size="sm"
                  variant={copied ? "soft" : "default"}
                >
                  {copied ? <Check /> : <Copy />}
                  {copied ? t("copied") : t("copyText")}
                </Button>
              </div>
              <Textarea
                readOnly
                value={text.content}
                className="min-h-72 font-mono text-sm"
              />
            </>
          ) : (
            <>
              <p className="text-sm font-semibold text-muted-foreground">
                {t("fileSummary", {
                  count: files.length,
                  size: formatBytes(totalSize),
                })}
              </p>
              <FileTable files={files} />
              {files.length > 1 && (
                <DownloadActions code={code} fileCount={files.length} />
              )}
            </>
          )}
        </div>
      </section>

      <Button variant="ghost" asChild className="self-center">
        <Link href={`/${locale}`}>
          <ArrowLeft />
          {t("backHome")}
        </Link>
      </Button>
    </PageShell>
  );
}
