// 판매자에게 보여주는 판매 수수료율(%). 공개 저장소라 숫자를 코드에 쓰지 않고 환경변수로 받는다.
// process.env.NEXT_PUBLIC_*는 Next가 정적으로 치환하므로 동적 키로 읽으면 안 된다.
// 값이 없거나 0~100 범위의 숫자가 아니면 null이고, 화면은 수수료율 문구를 생략한다.
export function getSellerFeeRate(): number | null {
  const raw = process.env.NEXT_PUBLIC_SELLER_FEE_RATE?.trim();
  if (!raw) return null;
  const rate = Number(raw);
  if (!Number.isFinite(rate) || rate < 0 || rate > 100) return null;
  return rate;
}
