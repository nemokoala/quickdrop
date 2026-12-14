"use client";

import { useState } from "react";
import { useLocale, useTranslations } from "next-intl";
import { Dialog, DialogContent, DialogTitle } from "@/components/ui/dialog";
import LegalContent, {
  type LegalSection,
} from "@/components/legal/LegalContent";

type LegalModal = "terms" | "privacy";

interface TermsConsentProps {
  checked: boolean;
  disabled?: boolean;
  onCheckedChange: (checked: boolean) => void;
}

function LegalModalContent({ type }: { type: LegalModal }) {
  const locale = useLocale();
  const namespace = type === "terms" ? "TermsPage" : "PrivacyPage";
  const t = useTranslations(namespace);
  const sections = t.raw("sections") as LegalSection[];

  return (
    <>
      <DialogTitle className="sr-only">{t("title")}</DialogTitle>
      <LegalContent
        title={t("title")}
        updatedAt={t("updatedAt")}
        sections={sections}
        fullPageHref={`/${locale}/${type}`}
        fullPageLabel={
          locale === "ko" ? "전체 페이지로 열기" : "Open full page"
        }
        scrollable
      />
    </>
  );
}

export default function TermsConsent({
  checked,
  disabled = false,
  onCheckedChange,
}: TermsConsentProps) {
  const t = useTranslations("LegalConsent");
  const [openModal, setOpenModal] = useState<LegalModal | null>(null);

  const openLegalModal = (
    event: React.MouseEvent<HTMLButtonElement>,
    type: LegalModal,
  ) => {
    event.preventDefault();
    event.stopPropagation();
    setOpenModal(type);
  };

  return (
    <>
      <label className="flex cursor-pointer items-start gap-3 rounded-(--comp-control-radius) bg-muted px-3.5 py-3 text-sm ring-1 ring-border-subtle ring-inset transition-colors hover:ring-border has-checked:bg-primary-soft has-checked:ring-transparent">
        {/* eslint-disable-next-line no-restricted-syntax -- nd-checkbox 전용 체크박스. 공통 Input은 글자 입력칸이다. */}
        <input
          type="checkbox"
          checked={checked}
          disabled={disabled}
          onChange={(event) => onCheckedChange(event.target.checked)}
          className="nd-checkbox mt-px"
          aria-describedby="upload-legal-consent-description"
        />
        <span
          id="upload-legal-consent-description"
          className="text-muted-foreground"
        >
          {t.rich("agreement", {
            terms: (chunks) => (
              // eslint-disable-next-line no-restricted-syntax -- 문장 안의 링크형 버튼이다.
              <button
                type="button"
                className="cursor-pointer font-semibold text-primary-soft-foreground underline decoration-primary/30 underline-offset-4 transition-colors hover:decoration-primary"
                onClick={(event) => openLegalModal(event, "terms")}
              >
                {chunks}
              </button>
            ),
            privacy: (chunks) => (
              // eslint-disable-next-line no-restricted-syntax -- 문장 안의 링크형 버튼이다.
              <button
                type="button"
                className="cursor-pointer font-semibold text-primary-soft-foreground underline decoration-primary/30 underline-offset-4 transition-colors hover:decoration-primary"
                onClick={(event) => openLegalModal(event, "privacy")}
              >
                {chunks}
              </button>
            ),
          })}
        </span>
      </label>

      <Dialog
        open={openModal !== null}
        onOpenChange={(open) => !open && setOpenModal(null)}
      >
        <DialogContent variant="flush" className="max-w-2xl sm:max-w-2xl">
          <div className="px-2 py-8 sm:px-4">
            {openModal && <LegalModalContent type={openModal} />}
          </div>
        </DialogContent>
      </Dialog>
    </>
  );
}
