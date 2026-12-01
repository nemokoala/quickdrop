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
    <PageShell className="mx-auto grid max-w-6xl gap-8 px-4 pt-4 pb-16 sm:px-8 sm:pt-8 lg:grid-cols-[minmax(0,1fr)_30rem] lg:grid-rows-[auto_1fr] lg:gap-x-16 lg:gap-y-10 lg:pt-14">
      {/* 모바일: 소개 → 패널 → 기능 / 데스크톱: 왼쪽 소개·기능, 오른쪽 패널 */}
      <div className="lg:col-start-1 lg:row-start-1">
        <HomeHero />
      </div>

      <div className="min-w-0 lg:col-start-2 lg:row-span-2 lg:row-start-1">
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

          <TabsContent
            value="send"
            className="p-(--comp-panel-padding) animate-in fade-in duration-(--sys-motion-base)"
          >
            <SendTabContent />
          </TabsContent>

          <TabsContent
            value="receive"
            className="p-(--comp-panel-padding) animate-in fade-in duration-(--sys-motion-base)"
          >
            <ReceiveTabContent />
          </TabsContent>
        </Tabs>

        <UploadHistory />
      </div>

      <div className="lg:col-start-1 lg:row-start-2 lg:self-start">
        <HomeFeatures />
      </div>
    </PageShell>
  );
}
