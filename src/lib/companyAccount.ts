import type { TransferAccount } from "@/types/payout.types";

// 구매자가 입금하는 가스펄픽스 회사 계좌. 공개되는 입금 안내 값이라 NEXT_PUBLIC_*로 둔다.
// process.env.NEXT_PUBLIC_*는 Next가 정적으로 치환하므로 동적 키로 읽으면 안 된다.
// 하나라도 비어 있으면 null이고, 호출부는 주문을 만들기 전에 "결제 준비 중" 안내로 막는다.
export function getCompanyAccount(): TransferAccount | null {
  const bankName = process.env.NEXT_PUBLIC_COMPANY_BANK?.trim();
  const accountNumber = process.env.NEXT_PUBLIC_COMPANY_ACCOUNT?.trim();
  const accountHolder = process.env.NEXT_PUBLIC_COMPANY_HOLDER?.trim();
  if (!bankName || !accountNumber || !accountHolder) return null;
  return { bankName, accountNumber, accountHolder };
}
