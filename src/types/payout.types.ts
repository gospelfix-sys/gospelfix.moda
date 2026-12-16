// 판매자 정산 계좌. 조회는 끝 4자리만 준다. 구매자에게는 보이지 않고 판매대금 정산에만 쓴다.
export interface PayoutAccount {
  bankName: string;
  accountHolder: string;
  accountLast4: string;
  // 정산 조건(수수료 차감·정산 일정·환불 상계)에 동의했는지.
  // cms.api 컬럼명은 아직 제3자 제공 동의 시절의 consented/thirdPartyConsent라 이름만 그대로 쓴다.
  consented: boolean;
  updatedAt: string;
}

export interface PayoutAccountInput {
  bankName: string;
  accountHolder: string;
  accountNumber: string;
  // 정산 조건 동의 값. cms.api가 컬럼명을 바꾸기 전까지 기존 필드명으로 보낸다.
  thirdPartyConsent: boolean;
}

// 입금 안내 모달에서 구매자에게 보여주는 가스펄픽스 입금 계좌(전체 번호 포함).
export interface TransferAccount {
  bankName: string;
  accountNumber: string;
  accountHolder: string;
}
