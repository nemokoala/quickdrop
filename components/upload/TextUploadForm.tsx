"use client";

import { useLocale, useTranslations } from "next-intl";
import { ArrowRight, RotateCcw } from "lucide-react";
import ExpirySelect from "@/components/shared/ExpirySelect";
import { Button } from "@/components/ui/button";
import { Input, Textarea } from "@/components/ui/input";
import TermsConsent from "@/components/upload/TermsConsent";
import { MAX_TEXT_BYTES, MAX_TEXT_BYTES_LABEL } from "@/lib/config";
import { formatBytes } from "@/lib/format";
import { formatUploadExpiryMinutes } from "@/lib/upload-expiry";
import { cn } from "@/lib/utils";

interface TextUploadFormProps {
  title: string;
  content: string;
  expiryMinutes: number;
  isUploading: boolean;
  termsAccepted: boolean;
  onTitleChange: (value: string) => void;
  onContentChange: (value: string) => void;
  onExpiryChange: (minutes: number) => void;
  onTermsAcceptedChange: (accepted: boolean) => void;
  onUpload: () => void;
  onReset: () => void;
}

export default function TextUploadForm({
  title,
  content,
  expiryMinutes,
  isUploading,
  termsAccepted,
  onTitleChange,
  onContentChange,
  onExpiryChange,
  onTermsAcceptedChange,
  onUpload,
  onReset,
}: TextUploadFormProps) {
  const locale = useLocale();
  const t = useTranslations("TextUpload");
  const textSize = new TextEncoder().encode(content).length;
  const isTooLarge = textSize > MAX_TEXT_BYTES;
  const canUpload =
    content.trim().length > 0 && !isUploading && !isTooLarge && termsAccepted;
  const duration = formatUploadExpiryMinutes(expiryMinutes, locale);

  return (
    <div className="flex flex-col gap-5">
      <div className="flex items-center justify-between gap-3">
        <p className="text-xs text-subtle-foreground">
          {t("description", { maxSize: MAX_TEXT_BYTES_LABEL })}
        </p>
        <Button
          type="button"
          variant="ghost"
          size="xs"
          onClick={onReset}
          disabled={isUploading}
        >
          <RotateCcw />
          {t("reset")}
        </Button>
      </div>

      <div className="flex flex-col gap-2">
        <label htmlFor="text-xl" className="text-sm font-semibold">
          {t("titleLabel")}
        </label>
        <Input
          id="text-xl"
          value={title}
          onChange={(event) => onTitleChange(event.target.value)}
          placeholder={t("titlePlaceholder")}
          maxLength={80}
          disabled={isUploading}
        />
      </div>

      <div className="flex flex-col gap-2">
        <div className="flex items-center justify-between">
          <label htmlFor="text-content" className="text-sm font-semibold">
            {t("contentLabel")}
          </label>
          <span
            className={cn(
              "font-mono text-xs tabular-nums",
              isTooLarge
                ? "font-semibold text-destructive"
                : "text-subtle-foreground",
            )}
          >
            {formatBytes(textSize)}
            {isTooLarge
              ? t("contentLimit", { maxSize: MAX_TEXT_BYTES_LABEL })
              : ""}
          </span>
        </div>
        <Textarea
          variant="code"
          id="text-content"
          value={content}
          onChange={(event) => onContentChange(event.target.value)}
          placeholder={t("contentPlaceholder")}
          disabled={isUploading}
          aria-invalid={isTooLarge || undefined}
          className="min-h-56"
        />
      </div>

      <ExpirySelect
        value={expiryMinutes}
        title={t("expiryTitle")}
        description={t("expiryDescription", { duration })}
        disabled={isUploading}
        onChange={onExpiryChange}
      />

      <div className="flex flex-col gap-3">
        <TermsConsent
          checked={termsAccepted}
          disabled={isUploading}
          onCheckedChange={onTermsAcceptedChange}
        />
        <Button
          onClick={onUpload}
          disabled={!canUpload}
          className="w-full"
          size="lg"
        >
          {isUploading ? t("uploading") : t("submit")}
          {!isUploading && <ArrowRight />}
        </Button>
      </div>
    </div>
  );
}
