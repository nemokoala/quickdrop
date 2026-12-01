import { getTranslations } from "next-intl/server";
import PageShell from "@/components/layout/PageShell";
import LegalContent, {
  type LegalSection,
} from "@/components/legal/LegalContent";

interface LegalPageProps {
  params: Promise<{ locale: string }>;
}

export default async function PrivacyPage({ params }: LegalPageProps) {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "PrivacyPage" });
  const sections = t.raw("sections") as LegalSection[];

  return (
    <PageShell className="mx-auto max-w-3xl px-4 pt-6 pb-16 sm:px-8 sm:pt-12">
      <article className="rounded-(--comp-panel-radius) border border-border bg-card p-6 shadow-sm sm:p-10">
        <LegalContent
          title={t("title")}
          updatedAt={t("updatedAt")}
          sections={sections}
          backHref={`/${locale}`}
          backLabel={t("backHome")}
        />
      </article>
    </PageShell>
  );
}
