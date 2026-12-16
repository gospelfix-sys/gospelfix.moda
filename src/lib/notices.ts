import type { Notice } from "@/types/notice.types";

// 공지사항 게시판(cms.api)이 생기기 전까지 쓰는 정적 목록. 게시판이 생기면 이 파일을
// serverFetch getter로 교체한다. 수수료율 등 내부 정산 수치는 공개 저장소라 적지 않는다.
const NOTICES: Notice[] = [
  {
    id: "payment-settlement-2027-01-05",
    category: "결제·정산",
    title: "결제·정산 방식 변경 안내 (2027년 1월 5일 시행)",
    publishedAt: "2026-12-04",
    pinned: true,
    body: [
      "2027년 1월 5일부터 결제·정산 방식이 아래와 같이 변경됩니다.",
      "구매자는 판매자 계좌가 아니라 가스펄픽스 계좌로 입금합니다. 입금이 확인되면 주문이 완료됩니다.",
      "판매자 정산은 입금 확인일부터 영업일 기준 3일 이내에 수수료를 차감한 금액으로 진행됩니다. 정산을 받으려면 마이페이지에서 정산받을 계좌를 등록하고 정산 조건에 동의해야 합니다.",
      "환불이 필요한 경우 가스펄픽스가 먼저 구매자에게 환불하고, 이미 정산된 금액은 다음 정산금에서 상계합니다. 쿠폰 할인액은 가스펄픽스가 부담하며 판매자 정산금은 줄어들지 않습니다.",
      "수수료율은 마이페이지의 정산받을 계좌 화면과 판매자 승인 안내 메일에서 확인하실 수 있습니다.",
      "자세한 내용은 이용약관 제7조의2(정산)를 확인해 주세요.",
    ],
  },
];

// 고정 공지가 먼저, 그다음 최신순
export function getNotices(): Notice[] {
  return [...NOTICES].sort((a, b) => {
    if (!!a.pinned !== !!b.pinned) return a.pinned ? -1 : 1;
    return b.publishedAt.localeCompare(a.publishedAt);
  });
}
