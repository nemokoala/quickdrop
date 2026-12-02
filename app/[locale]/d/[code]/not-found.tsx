"use client";

import Link from "next/link";
import { useParams } from "next/navigation";
import { useLocale, useTranslations } from "next-intl";
import { ArrowLeft, SearchX, ShieldCheck } from "lucide-react";
import PageShell from "@/components/layout/PageShell";
import CodeInput from "@/components/shared/CodeInput";
import { Button } from "@/components/ui/button";

export default function NotFound() {
  const locale = useLocale();
  const t = useTranslations("NotFound");
  // 틀린 코드를 입력해 이 화면에 오면 방금 입력한 번호를 그대로 채워 둬서 한두 자리만 고치면 되게 한다.
  // 주소를 직접 쳐서 오면 아무 값이나 올 수 있으므로 6자리 숫자일 때만 채운다.
  const { code } = useParams<{ code?: string }>();
  const wrongCode = code && /^\d{6}$/.test(code) ? code : "";

  return (
    <PageShell className="mx-auto flex max-w-md flex-col gap-4 px-4 pt-4 pb-16 sm:pt-10">
      <section className="overflow-hidden rounded-(--comp-panel-radius) border border-border bg-card shadow-sm animate-in fade-in slide-in-from-bottom-2 duration-(--sys-motion-slow)">
        <div className="flex flex-col items-center gap-4 border-b border-border-subtle bg-muted/60 px-(--comp-panel-padding) py-7 text-center">
          <span className="flex size-12 items-center justify-center rounded-lg bg-destructive-soft text-destructive">
            <SearchX className="size-5" />
          </span>
          <div className="flex flex-col gap-1.5">
            <h1 className="text-xl font-bold">{t("codeTitle")}</h1>
            <p className="text-sm text-balance text-muted-foreground">
              {t("codeDescription")}
            </p>
          </div>
        </div>

        <div className="flex flex-col gap-5 p-(--comp-panel-padding)">
          {/* key: 뒤로·앞으로 가기로 다른 틀린 코드 화면에 가도 칸이 주소의 코드와 맞게 새로 채워지게 한다. */}
          <CodeInput key={wrongCode} initialCode={wrongCode} />
          <p className="flex items-start gap-2 rounded-(--comp-control-radius) bg-muted px-3.5 py-3 text-xs text-subtle-foreground ring-1 ring-border-subtle ring-inset">
            <ShieldCheck className="mt-px size-3.5 shrink-0 text-success" />
            {t("securityNote")}
          </p>
        </div>
      </section>

      <Button variant="ghost" asChild className="self-center">
        <Link href={`/${locale}`}>
          <ArrowLeft />
          {t("home")}
        </Link>
      </Button>
    </PageShell>
  );
}
