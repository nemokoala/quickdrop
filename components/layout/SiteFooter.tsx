"use client";

import Link from "next/link";
import { useLocale, useTranslations } from "next-intl";

const linkClassName =
  "rounded-xs transition-colors outline-none hover:text-foreground focus-visible:ring-2 focus-visible:ring-ring";

export default function SiteFooter() {
  const locale = useLocale();
  const t = useTranslations("Footer");
  const terms = useTranslations("TermsPage");
  const privacy = useTranslations("PrivacyPage");

  return (
    <footer className="mx-auto w-full max-w-6xl px-4 sm:px-8">
      <div className="flex flex-col gap-3 border-t border-border-subtle py-6 text-xs text-subtle-foreground sm:flex-row sm:items-center sm:justify-between">
        <p>
          <span className="font-semibold text-muted-foreground">NemoDrop</span>
          <span aria-hidden="true"> · </span>
          {t("tagline")}
        </p>
        <nav className="flex gap-4">
          <Link href={`/${locale}/terms`} className={linkClassName}>
            {terms("title")}
          </Link>
          <Link href={`/${locale}/privacy`} className={linkClassName}>
            {privacy("title")}
          </Link>
        </nav>
      </div>
    </footer>
  );
}
