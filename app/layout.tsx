import { IBM_Plex_Mono, IBM_Plex_Sans_KR } from "next/font/google";
import { headers } from "next/headers";
import { Suspense } from "react";
import GoogleAnalytics from "@/components/analytics/GoogleAnalytics";
import QueryProviders from "@/providers/QueryProviders";
import "./globals.css";

// 한글·영문이 한 가족인 IBM Plex. Inter(Pretendard 의 영문)·Geist 처럼 흔한 템플릿 글꼴을 피한다.
// 한글 글리프는 unicode-range 조각으로 나뉘어 화면에 나온 글자만 내려받는다.
// preload 를 끈다: 켜 두면 조각 수십 개가 응답 헤더(Link)에 실려 nginx 헤더 버퍼를 넘기고 502 가 난다.
const plexSans = IBM_Plex_Sans_KR({
  variable: "--font-plex-sans",
  weight: ["400", "500", "600", "700"],
  subsets: ["latin"],
  display: "swap",
  preload: false,
});

const plexMono = IBM_Plex_Mono({
  variable: "--font-plex-mono",
  weight: ["400", "500", "600", "700"],
  subsets: ["latin"],
  display: "swap",
});

export default async function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const locale = (await headers()).get("x-next-intl-locale") ?? "ko";

  return (
    // 글꼴 변수는 <html> 에 둔다. 토큰(--ref-font-*)이 :root 에서 이 변수를 읽기 때문에
    // <body> 에 두면 :root 에서는 정의되지 않은 변수가 되어 토큰 전체가 무효가 된다.
    <html
      lang={locale}
      className={`${plexSans.variable} ${plexMono.variable}`}
      suppressHydrationWarning
    >
      <body className="antialiased overflow-x-hidden">
        <QueryProviders>{children}</QueryProviders>
        <Suspense fallback={null}>
          <GoogleAnalytics measurementId={process.env.NEXT_PUBLIC_GA_ID} />
        </Suspense>
      </body>
    </html>
  );
}
