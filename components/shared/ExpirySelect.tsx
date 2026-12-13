"use client";

import { useId } from "react";
import { useLocale } from "next-intl";
import {
  formatUploadExpiryShort,
  UPLOAD_EXPIRY_OPTIONS,
} from "@/lib/upload-expiry";

interface ExpirySelectProps {
  value: number;
  title: string;
  description: string;
  disabled?: boolean;
  onChange: (minutes: number) => void;
}

/** 만료 시간 선택. 30분 단위 6칸이라 슬라이더 대신 칸을 고르는 라디오 그룹으로 둔다. */
export default function ExpirySelect({
  value,
  title,
  description,
  disabled = false,
  onChange,
}: ExpirySelectProps) {
  const locale = useLocale();
  const name = useId();
  const titleId = `${name}-title`;

  return (
    <div className="flex flex-col gap-2.5">
      <div className="flex flex-col gap-0.5">
        <p id={titleId} className="text-sm font-semibold">
          {title}
        </p>
        <p className="text-xs text-subtle-foreground">{description}</p>
      </div>

      <div
        role="radiogroup"
        aria-labelledby={titleId}
        className="grid grid-cols-6 gap-1 rounded-(--comp-control-radius) bg-muted p-1 ring-1 ring-border-subtle ring-inset"
      >
        {UPLOAD_EXPIRY_OPTIONS.map((minutes) => (
          <label key={minutes} className="relative">
            {/* eslint-disable-next-line no-restricted-syntax -- 칩 모양 선택지 뒤에 숨긴 라디오. 공통 Input은 글자 입력칸이다. */}
            <input
              type="radio"
              name={name}
              value={minutes}
              checked={value === minutes}
              disabled={disabled}
              onChange={() => onChange(minutes)}
              className="peer sr-only"
            />
            <span className="flex h-9 cursor-pointer items-center justify-center rounded-[calc(var(--comp-control-radius)-3px)] text-xs font-semibold whitespace-nowrap text-subtle-foreground tabular-nums transition-[color,background-color,box-shadow] duration-(--sys-motion-fast) hover:text-foreground peer-checked:bg-card peer-checked:text-foreground peer-checked:shadow-xs peer-checked:ring-1 peer-checked:ring-border peer-focus-visible:ring-2 peer-focus-visible:ring-ring peer-disabled:cursor-not-allowed peer-disabled:opacity-50 sm:text-sm">
              {formatUploadExpiryShort(minutes, locale)}
            </span>
          </label>
        ))}
      </div>
    </div>
  );
}
