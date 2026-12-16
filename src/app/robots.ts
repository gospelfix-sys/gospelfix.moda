import type { MetadataRoute } from "next";
import { SITE_URL } from "@/lib/siteMetadata";

// 검색·AI 크롤러 모두 공개 페이지는 허용하고, 로그인 영역과 BFF API(/api/ 전체)를 막는다.
// 단 /api/auth/me는 AuthProvider가 모든 페이지에서 호출해, 막으면 네이버 서치어드바이저가
// "접근 제한된 리소스"로 진단한다. 비로그인에는 { user: null }만 돌려주므로 열어 둔다.
// 더 긴(구체적인) 경로가 우선하므로 /api/ 차단보다 이 허용이 이긴다.
export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      {
        userAgent: "*",
        allow: ["/", "/api/auth/me"],
        disallow: ["/api/", "/mypage", "/upload", "/login", "/register"],
      },
    ],
    sitemap: `${SITE_URL}/sitemap.xml`,
  };
}
