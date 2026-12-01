"use client";

import { Suspense } from "react";
import { useTranslations } from "next-intl";
import { ArrowDownToLine, ArrowUpFromLine } from "lucide-react";
import HomeFeatures from "@/components/home/HomeFeatures";
import HomeHero from "@/components/home/HomeHero";
import MigrationNotice from "@/components/home/MigrationNotice";
import ReceiveTabContent from "@/components/home/ReceiveTabContent";
import SendTabContent from "@/components/home/SendTabContent";
import UploadHistory from "@/components/home/UploadHistory";
import PageShell from "@/components/layout/PageShell";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";

export default function HomePage() {
  const t = useTranslations("Home");

  return (
    <PageShell
      backdrop={false}
      className="mx-auto max-w-xl px-4 pt-4 pb-16 sm:px-8 sm:pt-8 lg:pt-14"
    >
      {/* 한 열 가운데 배치: 소개 → 폼 → 기능 설명. 모바일과 데스크톱 순서가 같다. */}
      <div className="flex flex-col gap-10">
        <HomeHero />

        <div className="min-w-0">
          <Suspense fallback={null}>
            <MigrationNotice />
          </Suspense>

          <Tabs
            defaultValue="send"
            className="gap-0 rounded-(--comp-panel-radius) border border-border bg-card shadow-sm"
          >
            <div className="border-b border-border-subtle p-2">
              <TabsList className="w-full">
                <TabsTrigger value="send">
                  <ArrowUpFromLine />
                  {t("sendTab")}
                </TabsTrigger>
                <TabsTrigger value="receive">
                  <ArrowDownToLine />
                  {t("receiveTab")}
                </TabsTrigger>
              </TabsList>
            </div>

            <TabsContent value="send" className="p-(--comp-panel-padding)">
              <SendTabContent />
            </TabsContent>

            <TabsContent value="receive" className="p-(--comp-panel-padding)">
              <ReceiveTabContent />
            </TabsContent>
          </Tabs>

          <UploadHistory />
        </div>

        <HomeFeatures />
      </div>
    </PageShell>
  );
}
