"use client";

import { useEffect, useMemo, useState } from "react";
import { useLocale, useTranslations } from "next-intl";
import { ArrowRight, X } from "lucide-react";
import ExpirySelect from "@/components/shared/ExpirySelect";
import FileTypeTile from "@/components/shared/FileTypeTile";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogTitle,
} from "@/components/ui/dialog";
import { Progress } from "@/components/ui/progress";
import TermsConsent from "@/components/upload/TermsConsent";
import { formatBytes } from "@/lib/format";
import { formatUploadExpiryMinutes } from "@/lib/upload-expiry";
import type { UploadProgress } from "@/types/nemodrop";

interface FileListProps {
  files: File[];
  progress: UploadProgress | null;
  isUploading: boolean;
  expiryMinutes: number;
  termsAccepted: boolean;
  onExpiryChange: (minutes: number) => void;
  onTermsAcceptedChange: (accepted: boolean) => void;
  onRemove: (index: number) => void;
  onUpload: () => void;
  onReset: () => void;
}

export default function FileList({
  files,
  progress,
  isUploading,
  expiryMinutes,
  termsAccepted,
  onExpiryChange,
  onTermsAcceptedChange,
  onRemove,
  onUpload,
  onReset,
}: FileListProps) {
  const [overlayUrl, setOverlayUrl] = useState<string | null>(null);
  const locale = useLocale();
  const t = useTranslations("FileList");

  const previews = useMemo(() => {
    const urls: Record<string, string> = {};

    files.forEach((file) => {
      if (file.type.startsWith("image/")) {
        urls[`${file.name}-${file.size}`] = URL.createObjectURL(file);
      }
    });

    return urls;
  }, [files]);

  useEffect(() => {
    return () => {
      Object.values(previews).forEach((url) => URL.revokeObjectURL(url));
    };
  }, [previews]);

  if (files.length === 0) return null;

  const totalSize = files.reduce((sum, file) => sum + file.size, 0);
  const duration = formatUploadExpiryMinutes(expiryMinutes, locale);

  return (
    <>
      <div className="flex flex-col gap-5 animate-in fade-in slide-in-from-bottom-1 duration-(--sys-motion-base)">
        <div className="flex flex-col gap-2">
          <div className="flex items-center justify-between gap-3">
            <span className="text-sm font-semibold text-muted-foreground">
              {t("summary", {
                count: files.length,
                size: formatBytes(totalSize),
              })}
            </span>
            {!isUploading && (
              <Button variant="ghost" size="xs" onClick={onReset}>
                {t("removeAll")}
              </Button>
            )}
          </div>

          <ul className="scrollbar-thin -mr-1 flex max-h-64 flex-col gap-1.5 overflow-y-auto pr-1">
            {files.map((file, index) => {
              const previewUrl = previews[`${file.name}-${file.size}`];

              return (
                <li
                  key={`${file.name}-${index}`}
                  className="flex items-center gap-3 rounded-(--comp-control-radius) border border-border-subtle bg-card p-2 pr-2.5"
                >
                  {previewUrl ? (
                    // eslint-disable-next-line no-restricted-syntax -- 미리보기 썸네일 전체가 눌리는 영역이다.
                    <button
                      type="button"
                      className="size-(--comp-icon-tile) shrink-0 cursor-zoom-in overflow-hidden rounded-sm ring-1 ring-border outline-none focus-visible:ring-2 focus-visible:ring-ring"
                      onClick={() => setOverlayUrl(previewUrl)}
                      aria-label={t("previewTitle")}
                    >
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img
                        src={previewUrl}
                        alt={file.name}
                        className="size-full object-cover"
                      />
                    </button>
                  ) : (
                    <FileTypeTile fileName={file.name} />
                  )}

                  <div className="min-w-0 flex-1">
                    <p className="truncate text-sm font-medium">{file.name}</p>
                    <p className="font-mono text-xs text-subtle-foreground">
                      {formatBytes(file.size)}
                    </p>
                  </div>

                  {!isUploading && (
                    <Button
                      variant="ghost"
                      size="icon-xs"
                      onClick={() => onRemove(index)}
                      aria-label={t("remove", { name: file.name })}
                    >
                      <X />
                    </Button>
                  )}
                </li>
              );
            })}
          </ul>
        </div>

        <ExpirySelect
          value={expiryMinutes}
          title={t("expiryTitle")}
          description={t("expiryDescription", { duration })}
          disabled={isUploading}
          onChange={onExpiryChange}
        />

        {isUploading && progress !== null ? (
          <div className="flex flex-col gap-2 rounded-(--comp-control-radius) bg-muted p-3.5 ring-1 ring-border-subtle ring-inset">
            <div className="flex justify-between text-sm font-semibold">
              <span>{t("uploading")}</span>
              <span className="font-mono text-primary tabular-nums">
                {progress.percent}%
              </span>
            </div>
            <Progress value={progress.percent} />
          </div>
        ) : (
          <div className="flex flex-col gap-3">
            <TermsConsent
              checked={termsAccepted}
              disabled={isUploading}
              onCheckedChange={onTermsAcceptedChange}
            />
            <Button
              onClick={onUpload}
              disabled={!termsAccepted}
              className="w-full"
              size="lg"
            >
              {t("upload")}
              <ArrowRight />
            </Button>
          </div>
        )}
      </div>

      <Dialog
        open={!!overlayUrl}
        onOpenChange={(open) => !open && setOverlayUrl(null)}
      >
        <DialogContent
          showCloseButton={false}
          variant="media"
          aria-describedby={undefined}
          className="place-items-center sm:max-w-[90vw]"
        >
          <DialogTitle className="sr-only">{t("previewTitle")}</DialogTitle>
          {overlayUrl && (
            <div className="relative w-fit">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={overlayUrl}
                alt={t("previewAlt")}
                className="block max-h-[85vh] max-w-[90vw] rounded-lg object-contain shadow-lg"
              />
              <DialogClose asChild>
                <Button
                  variant="glass"
                  size="icon-sm"
                  shape="round"
                  aria-label={t("closePreview")}
                  className="absolute top-2 right-2"
                >
                  <X className="size-4" />
                </Button>
              </DialogClose>
            </div>
          )}
        </DialogContent>
      </Dialog>
    </>
  );
}
