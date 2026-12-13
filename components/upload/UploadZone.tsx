"use client";

import { useCallback, useRef, useState } from "react";
import { useTranslations } from "next-intl";
import { ArrowUpFromLine } from "lucide-react";
import { MAX_FILE_SIZE_LABEL } from "@/lib/config";
import { cn } from "@/lib/utils";

interface UploadZoneProps {
  onFilesSelected: (files: File[]) => void;
  disabled?: boolean;
  /** 파일을 이미 고른 뒤에는 한 줄짜리로 접는다 */
  compact?: boolean;
}

export default function UploadZone({
  onFilesSelected,
  disabled,
  compact = false,
}: UploadZoneProps) {
  const inputRef = useRef<HTMLInputElement>(null);
  const [isDragging, setIsDragging] = useState(false);
  const t = useTranslations("UploadZone");

  const handleFiles = useCallback(
    (files: FileList | null) => {
      if (!files || files.length === 0) return;
      onFilesSelected(Array.from(files));
    },
    [onFilesSelected],
  );

  const handleDragOver = (event: React.DragEvent) => {
    event.preventDefault();
    if (!disabled) setIsDragging(true);
  };

  const handleDragLeave = () => setIsDragging(false);

  const handleDrop = (event: React.DragEvent) => {
    event.preventDefault();
    setIsDragging(false);
    if (!disabled) handleFiles(event.dataTransfer.files);
  };

  return (
    <>
      {/* eslint-disable-next-line no-restricted-syntax -- 드롭존 전체가 파일 선택 버튼이다. */}
      <button
        type="button"
        data-dragging={isDragging}
        data-compact={compact}
        disabled={disabled}
        onDragOver={handleDragOver}
        onDragLeave={handleDragLeave}
        onDrop={handleDrop}
        onClick={() => inputRef.current?.click()}
        className={cn(
          "group corner-frame flex w-full cursor-pointer items-center outline-none select-none bg-muted",
          compact
            ? "gap-3.5 px-4 py-3.5 text-left"
            : "min-h-(--comp-dropzone-min-h) flex-col justify-center gap-4 px-6 py-8 text-center",
          "hover:[--corner-color:var(--sys-color-primary)] hover:[--corner-length:var(--comp-corner-length-active)]",
          "focus-visible:[--corner-color:var(--sys-color-ring)] focus-visible:[--corner-length:var(--comp-corner-length-active)]",
          "data-[dragging=true]:bg-primary-soft data-[dragging=true]:[--corner-color:var(--sys-color-primary)] data-[dragging=true]:[--corner-length:50%]",
          "disabled:pointer-events-none disabled:opacity-50",
        )}
      >
        <span
          className={cn(
            "flex shrink-0 items-center justify-center rounded-lg bg-card text-primary shadow-xs ring-1 ring-border transition-transform duration-(--sys-motion-slow) ease-emphasized group-hover:-translate-y-0.5 group-data-[dragging=true]:-translate-y-1 group-data-[dragging=true]:scale-105",
            compact ? "size-(--comp-icon-tile)" : "size-14",
          )}
        >
          <ArrowUpFromLine className={compact ? "size-4" : "size-6"} />
        </span>
        <span className="flex min-w-0 flex-col gap-1">
          <span
            className={cn(
              "font-semibold text-foreground",
              compact ? "text-sm" : "text-base",
            )}
          >
            {t("title")}
          </span>
          <span
            className={cn(
              "text-muted-foreground",
              compact ? "text-xs" : "text-sm",
            )}
          >
            {t("description", { maxSize: MAX_FILE_SIZE_LABEL })}
          </span>
        </span>
      </button>
      {/* eslint-disable-next-line no-restricted-syntax -- 드롭존 뒤에 숨긴 파일 선택 input이다. */}
      <input
        ref={inputRef}
        type="file"
        multiple
        className="hidden"
        tabIndex={-1}
        onChange={(event) => {
          handleFiles(event.target.files);
          event.target.value = "";
        }}
        disabled={disabled}
      />
    </>
  );
}
