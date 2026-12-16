// 루트 레이아웃(OG·Twitter 포함)과 RSS가 같은 설명을 쓰므로 한 곳에서 관리한다
export const SITE_DESCRIPTION =
  "CI 로고, 목업, 홈페이지·대시보드·이커머스 템플릿, 광고 소재까지. 브랜딩에 필요한 디자인 소재를 사고파는 가스펄픽스 모다 마켓입니다.";

const DEFAULT_SITE_URL = "https://moda.xn--o39aj34ba393o94b.com";

// 빈 문자열·끝 슬래시까지 걸러서 metadataBase·sitemap URL이 깨지지 않게 한다
export const SITE_URL = (process.env.NEXT_PUBLIC_SITE_URL?.trim() || DEFAULT_SITE_URL).replace(
  /\/+$/,
  "",
);
