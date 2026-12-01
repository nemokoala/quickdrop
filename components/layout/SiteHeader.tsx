"use client";

import Image from "next/image";
import Link from "next/link";
import { useLocale } from "next-intl";
import LanguageToggle from "@/components/shared/LanguageToggle";
import ThemeToggle from "@/components/shared/ThemeToggle";

export default function SiteHeader() {
  const locale = useLocale();

  return (
    <header className="relative z-20 mx-auto flex h-(--comp-header-h) w-full max-w-6xl items-center justify-between px-4 sm:px-8">
      <Link
        href={`/${locale}`}
        className="-mx-1.5 flex items-center gap-2.5 rounded-sm px-1.5 py-1 outline-none focus-visible:ring-2 focus-visible:ring-ring"
      >
        <Image
          src="/icon.svg"
          alt=""
          aria-hidden="true"
          width={28}
          height={28}
          priority
          className="size-7 rounded-sm shadow-xs"
        />
        <span className="text-lg font-bold tracking-tight">NemoDrop</span>
      </Link>

      <div className="flex items-center gap-2">
        <LanguageToggle />
        <ThemeToggle />
      </div>
    </header>
  );
}
