"use client";

import dynamic from "next/dynamic";
import { CodePreviewSectionSkeleton } from "./CodePreviewSectionSkeleton";

// react-syntax-highlighter(6개 언어 모듈 + 테마)는 순수 클라이언트 인터랙션(탭 전환, 복사)이고
// 코드 원문은 로그인 후 전용 라우트로만 받아 검색엔진에 노출되지 않으므로 SEO 가치가 없다.
// ssr:false로 서버 렌더링 비용과 초기 클라이언트 번들에서 제외하고, 별도 청크로 불러온다.
export const CodePreviewSectionLazy = dynamic(
  () => import("./CodePreviewSection").then((m) => m.CodePreviewSection),
  { ssr: false, loading: () => <CodePreviewSectionSkeleton /> },
);
