"use client";

import { useEffect, useState } from "react";
import { Check, Copy } from "lucide-react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { QrCode } from "@/components/ui/QrCode";
import { buildTransferQr } from "@/lib/transferQr";
import type { TransferAccount } from "@/types/payout.types";

interface AccountTransferCardProps {
  account: TransferAccount;
}

// 구매자에게 보여주는 입금 정보. 가스펄픽스 회사 계좌이며, 입금 확인 후 판매자에게 정산된다.
export default function AccountTransferCard({ account }: AccountTransferCardProps) {
  // 부모가 렌더마다 새 객체를 넘겨도 QR이 다시 만들어지지 않도록 값 단위로 의존한다
  const { bankName, accountNumber, accountHolder } = account;
  const [copied, setCopied] = useState(false);
  const [qrMatrix, setQrMatrix] = useState<boolean[][] | null>(null);

  // origin은 브라우저에서만 알 수 있어 마운트 후에 만든다(SSR 불일치 방지)
  useEffect(() => {
    setQrMatrix(
      buildTransferQr(window.location.origin, { bankName, accountNumber, accountHolder }),
    );
  }, [bankName, accountNumber, accountHolder]);

  useEffect(() => {
    if (!copied) return;
    const timer = setTimeout(() => setCopied(false), 1500);
    return () => clearTimeout(timer);
  }, [copied]);

  async function handleCopyAccount() {
    const digitsOnly = account.accountNumber.replace(/[^0-9]/g, "");
    try {
      await navigator.clipboard.writeText(digitsOnly);
      setCopied(true);
    } catch {
      toast.error("복사에 실패했습니다. 계좌번호를 직접 입력해주세요.");
    }
  }

  return (
    <>
      <div className="mb-3 overflow-hidden rounded-xl border border-gray-200">
        <div className="bg-gf-orange py-2.5 text-center text-sm font-bold text-white">
          가스펄픽스 입금 계좌
        </div>
        <div className="divide-y divide-gray-200 bg-gray-50">
          <div className="flex items-center justify-between px-4 py-3 text-[13px]">
            <span className="text-gray-500">받는 은행</span>
            <span className="font-bold text-gf-orange">{account.bankName}</span>
          </div>
          <div className="flex items-center justify-between gap-2 px-4 py-3 text-[13px]">
            <span className="text-gray-500">계좌번호</span>
            <span className="flex items-center gap-2">
              <span className="font-mono font-bold text-gray-900">{account.accountNumber}</span>
              <Button
                type="button"
                variant="ghost"
                onClick={handleCopyAccount}
                className="h-auto gap-1 rounded-full bg-gf-orange-bg px-2.5 py-1 text-xs font-semibold text-gf-orange hover:bg-gf-orange-bg hover:text-gf-orange"
                aria-label="계좌번호 복사"
              >
                {copied ? <Check className="h-3 w-3" /> : <Copy className="h-3 w-3" />}
                {copied ? "복사됨" : "복사"}
              </Button>
            </span>
          </div>
          <div className="flex items-center justify-between px-4 py-3 text-[13px]">
            <span className="text-gray-500">예금주</span>
            <span className="font-bold text-gray-900">{account.accountHolder}</span>
          </div>
        </div>
        {qrMatrix && (
          <div className="flex flex-col items-center gap-2 bg-gray-50 px-4 py-4">
            <QrCode matrix={qrMatrix} className="border border-gray-200" />
            <p className="text-[11px] text-gray-500">
              휴대폰 카메라로 스캔하면 송금 안내 화면이 열려요
            </p>
          </div>
        )}
      </div>

      <ul className="mb-4 list-disc space-y-1 pl-4 text-[11px] leading-relaxed text-gray-500">
        <li>이 계좌는 가스펄픽스 명의 계좌이며, 판매자 개인 계좌로는 입금하지 마세요.</li>
        <li>입금자명에 주문번호를 함께 적어주세요.</li>
        <li>입금이 확인되면 주문이 완료되고, 판매자 정산은 가스펄픽스가 따로 진행해요.</li>
        <li>안내된 계좌가 아닌 곳으로 보낸 돈은 주문 내역에 남지 않아 확인이 어려워요.</li>
      </ul>
    </>
  );
}
