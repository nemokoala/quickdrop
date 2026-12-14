"use client";

import { Suspense, useState } from "react";
import { useTranslations } from "next-intl";
import { ArrowDownToLine, ArrowUpFromLine } from "lucide-react";
import HomeFeatures from "@/components/home/HomeFeatures";
import HomeHero from "@/components/home/HomeHero";
import MigrationNotice from "@/components/home/MigrationNotice";
import ReceiveTabContent from "@/components/home/ReceiveTabContent";
import SendTabContent from "@/components/home/SendTabContent";
import UploadHistory from "@/components/home/UploadHistory";
import PageShell from "@/components/layout/PageShell";
import { Card } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";

export default function HomePage() {
  const t = useTranslations("Home");
  const [tab, setTab] = useState("send");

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

          <Card variant="flush" className="overflow-hidden">
            <Tabs value={tab} onValueChange={setTab} className="gap-0">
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

              {/* 두 탭 내용을 한 칸에 겹쳐 둔다. 안 보이는 쪽도 자리는 지켜서, 탭을 바꿔도
                카드 높이가 둘 중 큰 쪽에 맞춰진 채 그대로다(아래 내용이 들썩이지 않는다).
                숨길 때는 visibility 대신 opacity-0 + inert 를 쓴다. 안쪽 탭의 밑줄처럼 스스로 visible 을
                거는 요소가 비쳐 나오지 않고, inert 가 포커스·클릭·스크린 리더에서 뺀다.
                transition-none: 들어올 때 붙는 duration 이 숨김 해제까지 늦추지 않게 한다. */}
              <div className="grid p-(--comp-panel-padding)">
                <TabsContent
                  value="send"
                  forceMount
                  inert={tab !== "send"}
                  className="transition-none [grid-area:1/1]"
                >
                  <div className={tab === "send" ? undefined : "opacity-0"}>
                    <SendTabContent />
                  </div>
                </TabsContent>

                <TabsContent
                  value="receive"
                  forceMount
                  inert={tab !== "receive"}
                  className="flex flex-col justify-center transition-none [grid-area:1/1]"
                >
                  <div className={tab === "receive" ? undefined : "opacity-0"}>
                    <ReceiveTabContent active={tab === "receive"} />
                  </div>
                </TabsContent>
              </div>
            </Tabs>
          </Card>

          <UploadHistory />
        </div>

        <HomeFeatures />
      </div>
    </PageShell>
  );
}
