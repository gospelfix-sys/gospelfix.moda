"use client";

import { useRef, useState } from "react";
import { useRouter } from "next/navigation";
import { useRecoilValue } from "recoil";
import Link from "next/link";
import { CheckCircle } from "lucide-react";
import { isAuthenticatedSelector } from "@/store/selectors/authSelector";
import { Button, buttonVariants } from "@/components/ui/button";
import { cn, formatPrice } from "@/lib/utils";
import axiosInstance, { isAxiosError } from "@/lib/axios/instance";
import { useAuth } from "@/hooks/useAuth";
import { DownloadButton } from "@/components/products/DownloadButton";
import PaymentPreparingDialog from "@/components/orders/PaymentPreparingDialog";
import { Dialog, DialogContent, DialogDescription, DialogTitle } from "@/components/ui/dialog";
import { NoticeDialog } from "@/components/ui/notice-dialog";
import { getCompanyAccount } from "@/lib/companyAccount";
import { isPaymentPreparingError } from "@/lib/paymentPreparing";
import PaymentModal from "./PaymentModal";

interface BuyButtonProps {
  productId: string;
  productSlug: string;
  productName: string;
  // 결제 총액. 일반과세자 상품이면 부가세가 이미 더해진 금액이다
  price: number;
  // price에 포함된 부가세(없으면 0)
  vatAmount?: number;
  agreedToWithdrawalNotice: boolean;
  couponCode?: string;
}

export function BuyButton({
  productId,
  productSlug,
  productName,
  price,
  vatAmount = 0,
  agreedToWithdrawalNotice,
  couponCode,
}: BuyButtonProps) {
  const isAuthenticated = useRecoilValue(isAuthenticatedSelector);
  const { openAuthModal } = useAuth();
  const router = useRouter();
  const [loading, setLoading] = useState(false);
  const [orderId, setOrderId] = useState<string | null>(null);
  const [alreadyPurchased, setAlreadyPurchased] = useState(false);
  const [freeOrderCompleted, setFreeOrderCompleted] = useState(false);
  // 닫힘 애니메이션 동안 팝업 내용이 바뀌지 않도록 종류 플래그는 유지하고 열림 상태만 끈다
  const [completionOpen, setCompletionOpen] = useState(false);
  const [preparingNotice, setPreparingNotice] = useState(false);
  // 닫힘 애니메이션 동안 문구가 비지 않도록 메시지는 유지하고 열림 상태만 끈다
  const [notice, setNotice] = useState({ open: false, message: "", redirectToMypage: false });
  const isRequestingRef = useRef(false);

  function showNotice(message: string, redirectToMypage = false) {
    setNotice({ open: true, message, redirectToMypage });
  }

  function closeNotice() {
    setNotice((prev) => ({ ...prev, open: false }));
    if (notice.redirectToMypage) router.push("/mypage");
  }

  function closeCompletionModal() {
    setCompletionOpen(false);
  }

  async function handleClick() {
    if (isRequestingRef.current || !agreedToWithdrawalNotice) return;

    if (!isAuthenticated) {
      openAuthModal("login", `/detail/${productSlug}`);
      return;
    }

    // 회사 입금 계좌가 아직 없으면 주문을 만들기 전에 막아 입금할 곳 없는 주문이 쌓이지 않게 한다
    if (price > 0 && !getCompanyAccount()) {
      setPreparingNotice(true);
      return;
    }

    isRequestingRef.current = true;
    setLoading(true);
    try {
      const res = await axiosInstance.post("/orders/create", {
        productId,
        amount: price,
        agreedToWithdrawalNotice,
        couponCode,
      });
      const newOrderId = res.data.orderId as string;

      if (price === 0) {
        try {
          await axiosInstance.post("/orders/notify-payment", { orderId: newOrderId });
          setFreeOrderCompleted(true);
          setAlreadyPurchased(false);
          setCompletionOpen(true);
        } catch {
          showNotice(
            "주문은 생성되었지만 완료 처리에 실패했습니다. 마이페이지에서 다시 시도해주세요.",
            true,
          );
        }
        return;
      }

      setOrderId(newOrderId);
    } catch (error) {
      if (isPaymentPreparingError(error)) {
        setPreparingNotice(true);
        return;
      }
      if (isAxiosError(error) && error.response) {
        const data = error.response.data as { error?: string } | undefined;
        // 409는 "이미 구매한 상품" 외에 "쿠폰 중복 사용" 등 다른 사유로도 발생하므로
        // 상태 코드만으로 판단하지 않고 서버가 내려준 메시지로 구분한다.
        if (error.response.status === 409 && data?.error === "이미 구매한 상품입니다.") {
          setAlreadyPurchased(true);
          setFreeOrderCompleted(false);
          setCompletionOpen(true);
          return;
        }
        showNotice(data?.error ?? "주문 생성에 실패했습니다.");
        return;
      }
      showNotice("네트워크 오류가 발생했습니다. 다시 시도해주세요.");
    } finally {
      isRequestingRef.current = false;
      setLoading(false);
    }
  }

  return (
    <>
      <Button
        onClick={handleClick}
        disabled={loading || !agreedToWithdrawalNotice}
        size="lg"
        className="h-14 w-full rounded-2xl bg-black text-base font-bold text-gf-orange"
      >
        {loading
          ? "처리 중..."
          : price === 0
            ? "무료로 받기"
            : `${formatPrice(price)} 구매하기${vatAmount > 0 ? " (VAT 포함)" : ""}`}
      </Button>

      <NoticeDialog open={notice.open} message={notice.message} onClose={closeNotice} />

      <PaymentPreparingDialog open={preparingNotice} onClose={() => setPreparingNotice(false)} />

      {orderId && (
        <PaymentModal
          orderId={orderId}
          productName={productName}
          amount={price}
          vatAmount={vatAmount}
          onClose={() => setOrderId(null)}
        />
      )}

      <Dialog open={completionOpen} onOpenChange={(next) => !next && closeCompletionModal()}>
        <DialogContent showCloseButton={false} className="gap-0 p-6 text-center sm:max-w-sm">
          <CheckCircle className="mx-auto mb-3 h-12 w-12 text-green-500" />
          <DialogTitle className="mb-1 text-lg font-bold text-gray-900">
            {alreadyPurchased ? "이미 구매한 상품입니다" : "무료 상품을 받았습니다"}
          </DialogTitle>
          <DialogDescription className="mb-5 text-sm text-gray-500">
            {freeOrderCompleted
              ? "바로 다운로드하거나 마이페이지 구매 / 혜택에서 다시 받을 수 있습니다."
              : "마이페이지에서 진행 상황을 확인하실 수 있습니다."}
          </DialogDescription>
          <div className="flex flex-col gap-2">
            {freeOrderCompleted && <DownloadButton productId={productId} hasFile />}
            <Link href="/mypage/orders" className={cn(buttonVariants({ size: "lg" }), "w-full")}>
              마이페이지에서 확인하기
            </Link>
            <Button
              variant="ghost"
              size="lg"
              className="w-full text-gray-500"
              onClick={closeCompletionModal}
            >
              닫기
            </Button>
          </div>
        </DialogContent>
      </Dialog>
    </>
  );
}
