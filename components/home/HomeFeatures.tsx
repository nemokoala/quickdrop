"use client";

import { useTranslations } from "next-intl";
import { FileArchive, Hash, QrCode, Timer } from "lucide-react";
import { MAX_FILE_SIZE_LABEL } from "@/lib/config";

const FEATURES = [
  { key: "Code", icon: Hash },
  { key: "Qr", icon: QrCode },
  { key: "Expiry", icon: Timer },
  { key: "Size", icon: FileArchive },
] as const;

/** 기능 네 가지를 머리카락 선으로 나눈 2×2 네모 격자에 담는다. */
export default function HomeFeatures() {
  const t = useTranslations("Home");

  return (
    <ul className="grid grid-cols-2 gap-px overflow-hidden rounded-(--comp-panel-radius) border border-border bg-border-subtle lg:max-w-xl">
      {FEATURES.map(({ key, icon: Icon }) => (
        <li
          key={key}
          className="flex flex-col gap-3 bg-card/85 p-4 backdrop-blur-sm sm:p-5"
        >
          <span className="flex size-(--comp-icon-tile-sm) items-center justify-center rounded-sm bg-primary-soft text-primary">
            <Icon className="size-4" />
          </span>
          <div className="flex flex-col gap-0.5">
            <p className="text-sm font-semibold">
              {t(`feature${key}Title`, { maxSize: MAX_FILE_SIZE_LABEL })}
            </p>
            <p className="text-xs text-muted-foreground">
              {t(`feature${key}Body`)}
            </p>
          </div>
        </li>
      ))}
    </ul>
  );
}
