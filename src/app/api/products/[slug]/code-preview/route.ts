import { NextResponse } from "next/server";
import { cmsApiFetch, CmsApiError } from "@/lib/cmsApi/client";
import { getAccessToken } from "@/lib/cmsApi/session";
import { unwrapDetail } from "@/lib/cmsApi/unwrapDetail";
import type { Product, ProductCodePreviewItem } from "@/types/product.types";

export const dynamic = "force-dynamic";

// 코드 미리보기 원문은 로그인 사용자에게만 내려준다(공개 상품 응답에서는 제거됨).
export async function GET(_request: Request, { params }: { params: Promise<{ slug: string }> }) {
  const accessToken = await getAccessToken();
  if (!accessToken) {
    return NextResponse.json({ error: "로그인이 필요합니다." }, { status: 401 });
  }

  const { slug } = await params;

  try {
    const body = await cmsApiFetch<unknown>(`/api/v1/products/${encodeURIComponent(slug)}`, {
      accessToken,
    });
    const product = unwrapDetail<Product | null>(body);
    const items: ProductCodePreviewItem[] = (product?.code_preview ?? []).filter(
      (item) => (item.code ?? "").trim().length > 0,
    );
    return NextResponse.json(
      { data: items },
      { headers: { "Cache-Control": "private, no-store" } },
    );
  } catch (error) {
    if (error instanceof CmsApiError) {
      return NextResponse.json({ error: error.message }, { status: error.status });
    }
    console.error("[api/products/[slug]/code-preview]", error);
    return NextResponse.json({ error: "코드 미리보기를 불러오지 못했습니다." }, { status: 500 });
  }
}
