import type { Metadata } from "next";
import "./globals.css";
import RecoilProvider from "@/components/providers/RecoilProvider";
import PostHogProvider from "@/components/providers/PostHogProvider";
import AuthProvider from "@/components/auth/AuthProvider";
import CartProvider from "@/components/cart/CartProvider";
import CookieConsentBanner from "@/components/layout/CookieConsentBanner";
import ThemeSync from "@/components/providers/ThemeSync";
import { Toaster } from "@/components/ui/sonner";
import { SITE_DESCRIPTION, SITE_URL } from "@/lib/siteMetadata";
import { THEME_INIT_SCRIPT } from "@/lib/theme";

// 네이버 서치어드바이저 소유확인 값. 미설정이면 meta 태그를 아예 출력하지 않는다
const NAVER_SITE_VERIFICATION = process.env.NEXT_PUBLIC_NAVER_SITE_VERIFICATION?.trim();

export const metadata: Metadata = {
  title: "GOSPELFIX MODA",
  description: SITE_DESCRIPTION,
  metadataBase: new URL(SITE_URL),
  // "./"는 페이지마다 자기 경로(쿼리 제외)로 풀려, 홈의 ?category=·?sort= 변형과
  // vercel.app 중복 문서를 정식 도메인 URL 하나로 모은다
  alternates: { canonical: "./", types: { "application/rss+xml": "/rss.xml" } },
  ...(NAVER_SITE_VERIFICATION && {
    other: { "naver-site-verification": NAVER_SITE_VERIFICATION },
  }),
  icons: {
    icon: "/logo.webp",
  },
  openGraph: {
    title: "GOSPELFIX MODA — 브랜딩 디자인 소재 마켓",
    description: SITE_DESCRIPTION,
    url: SITE_URL,
    siteName: "GOSPELFIX",
    images: [
      {
        url: "/og-image.v5.jpg",
        width: 984,
        height: 477,
        alt: "GOSPELFIX MODA — 브랜딩 디자인 소재 마켓",
      },
    ],
    locale: "ko_KR",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "GOSPELFIX MODA — 브랜딩 디자인 소재 마켓",
    description: SITE_DESCRIPTION,
    images: ["/og-image.v5.jpg"],
  },
};

interface RootLayoutProps {
  children: React.ReactNode;
}

export default function RootLayout({ children }: RootLayoutProps) {
  return (
    // 초기화 스크립트가 hydration 전에 html에 data-gf-theme를 붙이므로 속성 불일치 경고를 끈다.
    <html lang="ko" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: THEME_INIT_SCRIPT }} />
      </head>
      <body className="gf-themed">
        <PostHogProvider>
          <RecoilProvider>
            <AuthProvider>
              <CartProvider>{children}</CartProvider>
            </AuthProvider>
            <CookieConsentBanner />
          </RecoilProvider>
        </PostHogProvider>
        <ThemeSync />
        <Toaster />
      </body>
    </html>
  );
}
