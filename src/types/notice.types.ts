export type NoticeCategory = "결제·정산" | "서비스" | "이벤트";

export interface Notice {
  id: string;
  category: NoticeCategory;
  title: string;
  // YYYY-MM-DD
  publishedAt: string;
  // 상단 고정 여부
  pinned?: boolean;
  // 문단 단위 본문
  body: string[];
}
