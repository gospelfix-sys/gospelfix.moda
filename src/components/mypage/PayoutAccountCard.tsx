"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { toast } from "sonner";
import { Info } from "lucide-react";
import axiosInstance from "@/lib/axios/instance";
import { getErrorMessage } from "@/lib/axios/getErrorMessage";
import { PAYOUT_BANKS } from "@/lib/payoutBanks";
import { getSellerFeeRate } from "@/lib/sellerFee";
import type { PayoutAccount } from "@/types/payout.types";
import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import { Input } from "@/components/ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";

interface PayoutAccountCardProps {
  account: PayoutAccount | null;
}

// 판매자 전용 "정산 계좌" 카드. 구매자는 가스펄픽스 계좌로 입금하고, 회사가 입금을 확인한 뒤
// 수수료를 뺀 금액을 이 계좌로 정산한다. 계좌는 구매자에게 보이지 않는다.
// 정산 조건(수수료 차감·정산 일정·환불 상계)은 별도 계약 동의라 동의 사실이 기록돼야 한다.
// 서버는 이 화면에 전체 번호를 돌려주지 않으므로 수정할 때 번호는 새로 입력해야 한다.
export function PayoutAccountCard({ account }: PayoutAccountCardProps) {
  const router = useRouter();
  const feeRate = getSellerFeeRate();
  const [editing, setEditing] = useState(account === null);
  const [bankName, setBankName] = useState(account?.bankName ?? "");
  const [accountHolder, setAccountHolder] = useState(account?.accountHolder ?? "");
  const [accountNumber, setAccountNumber] = useState("");
  const [accountNumberConfirm, setAccountNumberConfirm] = useState("");
  const [confirmedOwner, setConfirmedOwner] = useState(false);
  const [consented, setConsented] = useState(false);
  const [confirmedInput, setConfirmedInput] = useState(false);
  const [saving, setSaving] = useState(false);

  const cleanNumber = accountNumber.replace(/[\s-]/g, "");
  const cleanConfirm = accountNumberConfirm.replace(/[\s-]/g, "");
  const holderValid = accountHolder.trim().length >= 2;
  // 서버(cms.api)와 같은 기준. 은행별 자릿수는 은행이 바꾸면 정상 계좌를 막으므로 두지 않는다
  const numberValid = /^\d{8,20}$/.test(cleanNumber);
  const numberMatches = cleanConfirm !== "" && cleanConfirm === cleanNumber;

  const canSave =
    bankName !== "" &&
    holderValid &&
    numberValid &&
    numberMatches &&
    confirmedInput &&
    confirmedOwner &&
    consented;

  async function handleSave() {
    setSaving(true);
    try {
      await axiosInstance.put("/my-payout-account", {
        bankName,
        accountHolder: accountHolder.trim(),
        accountNumber: cleanNumber,
        thirdPartyConsent: consented,
      });
      toast.success("정산 계좌가 저장되었습니다.");
      // 입력한 번호가 화면 상태에 남지 않도록 바로 비운다
      setAccountNumber("");
      setAccountNumberConfirm("");
      setConfirmedOwner(false);
      setConsented(false);
      setConfirmedInput(false);
      setEditing(false);
      router.refresh();
    } catch (error) {
      toast.error(getErrorMessage(error, "정산 계좌 저장에 실패했습니다."));
    } finally {
      setSaving(false);
    }
  }

  async function handleDelete() {
    setSaving(true);
    try {
      await axiosInstance.delete("/my-payout-account");
      toast.success("정산 계좌를 삭제했습니다.");
      setBankName("");
      setAccountHolder("");
      setEditing(true);
      router.refresh();
    } catch (error) {
      toast.error(getErrorMessage(error, "정산 계좌 삭제에 실패했습니다."));
    } finally {
      setSaving(false);
    }
  }

  return (
    <Card>
      <CardHeader className="pb-2">
        <CardDescription>정산 계좌</CardDescription>
        <CardTitle className="text-base">정산받을 계좌</CardTitle>
      </CardHeader>
      <CardContent className="space-y-4">
        <div className="flex gap-3 rounded-xl border border-border bg-muted/60 p-4">
          <Info className="mt-0.5 h-5 w-5 shrink-0 text-muted-foreground" aria-hidden />
          <div className="space-y-1.5 text-sm">
            <p className="font-medium">구매자는 가스펄픽스 계좌로 입금해요</p>
            <p>
              가스펄픽스가 입금을 확인한 뒤, 수수료를 뺀 금액을 이 계좌로 정산해 드려요. 이 계좌는
              구매자에게 보이지 않아요.
            </p>
            {feeRate !== null && (
              <p className="font-medium">판매 수수료는 판매 금액의 {feeRate}%예요.</p>
            )}
            <p>예금주는 판매자 본인(사업자는 사업자 명의)이어야 합니다.</p>
            <p className="text-muted-foreground">
              계좌번호는 암호화해 저장하며, 화면에는 끝 4자리만 표시해요. 정산 계좌 정보는 판매대금
              정산 목적으로만 쓰고, 판매 계약이 끝난 뒤에도 관련 법령이 정한 기간 동안 보관해요.
            </p>
          </div>
        </div>

        {!editing && account ? (
          <div className="space-y-3">
            {!account.consented && (
              <p role="alert" className="rounded-lg bg-gf-orange-bg p-3 text-sm text-gf-orange">
                정산 조건에 동의해야 판매대금을 받을 수 있어요. 동의하고 다시 저장해주세요.
              </p>
            )}
            <div>
              <dl className="min-w-0 divide-y divide-border rounded-xl border border-border p-4 text-sm">
                <div className="flex items-center justify-between gap-3 py-2 first:pt-0">
                  <dt className="text-xs text-muted-foreground">은행</dt>
                  <dd className="font-medium">{account.bankName}</dd>
                </div>
                <div className="flex items-center justify-between gap-3 py-2">
                  <dt className="text-xs text-muted-foreground">계좌번호</dt>
                  <dd
                    className="flex items-center gap-2 font-medium"
                    aria-label={`끝 4자리 ${account.accountLast4}`}
                  >
                    {/* 글자 "•"는 폰트마다 세로 위치가 숫자와 어긋나서 원을 직접 그려 가운데를 맞춘다 */}
                    <span className="flex items-center gap-0.5" aria-hidden>
                      {Array.from({ length: 8 }, (_, i) => (
                        <span key={i} className="h-1 w-1 rounded-full bg-foreground" />
                      ))}
                    </span>
                    <span>{account.accountLast4}</span>
                  </dd>
                </div>
                <div className="flex items-center justify-between gap-3 py-2 last:pb-0">
                  <dt className="text-xs text-muted-foreground">예금주</dt>
                  <dd className="font-medium">{account.accountHolder}</dd>
                </div>
              </dl>
            </div>
            <div className="flex justify-end gap-2">
              <Button
                type="button"
                variant="outline"
                size="sm"
                onClick={handleDelete}
                disabled={saving}
              >
                삭제
              </Button>
              <Button type="button" size="sm" onClick={() => setEditing(true)} disabled={saving}>
                {account.consented ? "변경" : "동의하고 다시 저장"}
              </Button>
            </div>
          </div>
        ) : (
          <div className="space-y-4">
            <div className="space-y-1.5">
              <label htmlFor="payoutBank" className="text-sm font-medium">
                은행
              </label>
              <Select value={bankName} onValueChange={(value) => setBankName(value ?? "")}>
                <SelectTrigger id="payoutBank" className="w-full data-[size=default]:h-11">
                  <SelectValue placeholder="은행을 선택해주세요" />
                </SelectTrigger>
                <SelectContent>
                  {PAYOUT_BANKS.map((bank) => (
                    <SelectItem key={bank} value={bank}>
                      {bank}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
            <div className="space-y-1.5">
              <label htmlFor="payoutNumber" className="text-sm font-medium">
                계좌번호
              </label>
              <Input
                id="payoutNumber"
                className="h-11"
                inputMode="numeric"
                autoComplete="off"
                placeholder="숫자만 입력 (하이픈 없이)"
                maxLength={24}
                value={accountNumber}
                onChange={(e) => setAccountNumber(e.target.value)}
                aria-invalid={accountNumber !== "" && !numberValid}
              />
              {accountNumber !== "" && !numberValid && (
                <p role="alert" className="text-xs text-destructive">
                  계좌번호는 숫자 8~20자리로 입력해주세요. (공백·하이픈은 자동으로 제거돼요)
                </p>
              )}
              {account && (
                <p className="text-xs text-muted-foreground">
                  보안을 위해 기존 번호는 보여드리지 않아요. 변경하려면 번호를 다시 입력해주세요.
                </p>
              )}
            </div>
            <div className="space-y-1.5">
              <label htmlFor="payoutNumberConfirm" className="text-sm font-medium">
                계좌번호 확인
              </label>
              <Input
                id="payoutNumberConfirm"
                className="h-11"
                inputMode="numeric"
                autoComplete="off"
                placeholder="계좌번호를 한 번 더 입력해주세요"
                maxLength={24}
                value={accountNumberConfirm}
                onChange={(e) => setAccountNumberConfirm(e.target.value)}
                aria-invalid={accountNumberConfirm !== "" && !numberMatches}
              />
              {accountNumberConfirm !== "" && !numberMatches && (
                <p role="alert" className="text-xs text-destructive">
                  위에 입력한 계좌번호와 달라요.
                </p>
              )}
            </div>
            <div className="space-y-1.5">
              <label htmlFor="payoutHolder" className="text-sm font-medium">
                예금주
              </label>
              <Input
                id="payoutHolder"
                className="h-11"
                autoComplete="off"
                maxLength={30}
                value={accountHolder}
                onChange={(e) => setAccountHolder(e.target.value)}
              />
            </div>
            <label className="flex items-start gap-2.5 text-sm">
              <Checkbox
                checked={confirmedInput}
                onCheckedChange={(checked) => setConfirmedInput(checked === true)}
                className="mt-0.5"
              />
              <span>입력한 은행, 계좌번호, 예금주가 내 계좌와 정확히 같은지 확인했어요.</span>
            </label>
            <label className="flex items-start gap-2.5 text-sm">
              <Checkbox
                checked={confirmedOwner}
                onCheckedChange={(checked) => setConfirmedOwner(checked === true)}
                className="mt-0.5"
              />
              <span>예금주가 판매자 본인(사업자는 사업자 명의)임을 확인했어요.</span>
            </label>
            <label className="flex items-start gap-2.5 text-sm">
              <Checkbox
                checked={consented}
                onCheckedChange={(checked) => setConsented(checked === true)}
                className="mt-0.5"
              />
              <span>
                [필수] 판매대금은 가스펄픽스 계좌로 먼저 입금되고, 입금 확인 뒤 수수료를 뺀 금액이
                정산되며, 정산 후 환불된 금액은 다음 정산금에서 뺄 수 있다는 정산 조건(이용약관
                제7조의2)을 확인하고 동의해요.
              </span>
            </label>
            <div className="flex justify-end gap-2">
              {account && (
                <Button
                  type="button"
                  variant="outline"
                  size="sm"
                  onClick={() => {
                    setAccountNumber("");
                    setAccountNumberConfirm("");
                    setConfirmedOwner(false);
                    setConsented(false);
                    setConfirmedInput(false);
                    setEditing(false);
                  }}
                  disabled={saving}
                >
                  취소
                </Button>
              )}
              <Button type="button" size="sm" onClick={handleSave} disabled={saving || !canSave}>
                {saving ? "저장 중..." : "계좌 저장"}
              </Button>
            </div>
          </div>
        )}
      </CardContent>
    </Card>
  );
}
