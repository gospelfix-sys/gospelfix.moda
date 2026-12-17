import type { Product } from "@/types/product.types";

/**
 * 공개 응답에서 코드 미리보기 원문을 제거하고 존재 여부만 남긴다.
 * 서버 컴포넌트가 클라이언트 컴포넌트에 product를 넘기면 전 필드가 HTML의 RSC 페이로드로
 * 직렬화되어 검색엔진·비로그인 사용자의 소스 보기에 코드가 그대로 노출되므로,
 * 코드는 로그인 전용 라우트(/api/products/[slug]/code-preview)로만 내려준다.
 */
export function stripCodePreview<T extends Product>(product: T): T {
  const hasCodePreview = (product.code_preview ?? []).some(
    (item) => (item.code ?? "").trim().length > 0,
  );
  return { ...product, code_preview: [], has_code_preview: hasCodePreview };
}
