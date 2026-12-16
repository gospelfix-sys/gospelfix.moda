import LegalSection from "@/components/legal/LegalSection";
import ContactCard from "@/components/legal/ContactCard";

const SECTIONS = [
  { id: "article-1", title: "제1조 (목적)" },
  { id: "article-2", title: "제2조 (용어의 정의)" },
  { id: "article-3", title: "제3조 (약관의 게시와 개정)" },
  { id: "article-4", title: "제4조 (서비스의 제공 및 변경)" },
  { id: "article-5", title: "제5조 (회원가입)" },
  { id: "article-6", title: "제6조 (회원 탈퇴 및 자격 상실)" },
  { id: "article-7", title: "제7조 (구매 계약 체결)" },
  { id: "article-7-2", title: "제7조의2 (판매대금 수령과 정산)" },
  { id: "article-8", title: "제8조 (디지털 콘텐츠 환불 및 청약철회)" },
  { id: "article-9", title: "제9조 (저작권 및 이용 제한)" },
  { id: "article-10", title: "제10조 (책임 제한)" },
  { id: "article-11", title: "제11조 (분쟁 해결)" },
  { id: "article-12", title: "제12조 (준거법 및 관할 법원)" },
  { id: "contact", title: "문의처" },
];

export default function TermsContent() {
  return (
    <>
      <p className="text-sm text-gf-gray1 mb-8 leading-relaxed">
        {
          "가스펄픽스(GOSPELFIX, 이하 '회사')가 제공하는 서비스 이용에 관한 약관입니다. 서비스 이용 전 반드시 읽어주세요."
        }
      </p>

      {/* 통신판매중개자 고지(전자상거래법 제20조①). 약관에도 넣어 청약 전에 확인할 수 있게 한다 */}
      <div className="mb-8 rounded-xl border border-gf-line bg-gf-orange-bg px-6 py-5 text-sm text-gf-gray1 leading-relaxed">
        <p className="font-semibold text-gf-black mb-2">통신판매중개자 고지</p>
        <p>
          회사는 판매자와 구매자 사이의 거래를 중개하는 통신판매중개자로서 통신판매의 당사자가
          아닙니다. 상품 정보와 거래에 관한 의무와 책임은 각 상품을 등록한 판매자에게 있습니다. 다만
          이 약관에서 회사가 직접 하기로 정한 구매 대금 수령, 환불, 판매대금 정산 업무는 회사가
          책임지고 처리합니다.
        </p>
      </div>

      {/* 목차 */}
      <nav aria-label="목차" className="mb-12 rounded-2xl border border-gf-border bg-gf-bg p-6">
        <p className="mb-3 text-sm font-bold text-gf-black">목차</p>
        <ol className="grid grid-cols-1 gap-x-6 gap-y-2 text-sm text-gf-gray1 sm:grid-cols-2">
          {SECTIONS.map((section) => (
            <li key={section.id}>
              <a
                href={`#${section.id}`}
                className="no-underline transition-colors hover:text-gf-orange"
              >
                {section.title}
              </a>
            </li>
          ))}
        </ol>
      </nav>

      <div className="flex flex-col gap-12">
        {/* 제1조 목적 */}
        <LegalSection id="article-1" title="제1조 (목적)">
          <p className="text-sm text-gf-gray1 leading-relaxed">
            이 약관은 GOSPELFIX(이하 &ldquo;회사&rdquo;)가 운영하는 모다(MODA)(이하
            &ldquo;몰&rdquo;)에서 제공하는 인터넷 관련 서비스(이하 &ldquo;서비스&rdquo;)를 이용함에
            있어 회사, 판매자, 구매자 등 이용자의 권리·의무 및 책임 사항을 규정함을 목적으로 합니다.
          </p>
        </LegalSection>

        {/* 제2조 용어의 정의 */}
        <LegalSection id="article-2" title="제2조 (용어의 정의)">
          <ul className="flex flex-col gap-3 text-sm text-gf-gray1">
            <li className="flex gap-2">
              <span className="shrink-0">①</span>
              <span>
                <strong className="text-gf-black">&ldquo;몰&rdquo;</strong>이란 회사가 판매자와
                구매자 사이에 재화 또는 용역(이하 &ldquo;재화 등&rdquo;)의 거래를 중개하기 위하여
                컴퓨터 등 정보통신설비를 이용하여 재화 등을 거래할 수 있도록 설정한 가상의 영업장을
                말합니다.
              </span>
            </li>
            <li className="flex gap-2">
              <span className="shrink-0">②</span>
              <span>
                <strong className="text-gf-black">&ldquo;이용자&rdquo;</strong>란 몰에 접속하여 이
                약관에 따라 회사가 제공하는 서비스를 받는 회원 및 비회원을 말합니다.
              </span>
            </li>
            <li className="flex gap-2">
              <span className="shrink-0">③</span>
              <span>
                <strong className="text-gf-black">&ldquo;회원&rdquo;</strong>이란 회사에 개인정보를
                제공하여 회원 등록을 한 자로서 회사의 정보를 지속적으로 제공받으며 회사가 제공하는
                서비스를 계속적으로 이용할 수 있는 자를 말합니다.
              </span>
            </li>
            <li className="flex gap-2">
              <span className="shrink-0">④</span>
              <span>
                <strong className="text-gf-black">&ldquo;디지털 콘텐츠&rdquo;</strong>란 판매자가
                몰에 등록하여 제공하는 웹 템플릿·디자인 소재 등 디지털 형태의 결과물 및 관련
                소스코드를 말합니다.
              </span>
            </li>
            <li className="flex gap-2">
              <span className="shrink-0">⑤</span>
              <span>
                <strong className="text-gf-black">&ldquo;판매자&rdquo;</strong>란 몰에 디지털
                콘텐츠를 등록하여 판매하는 회원을 말합니다.
              </span>
            </li>
            <li className="flex gap-2">
              <span className="shrink-0">⑥</span>
              <span>
                <strong className="text-gf-black">&ldquo;구매자&rdquo;</strong>란 몰에서 디지털
                콘텐츠를 구매하는 이용자를 말합니다.
              </span>
            </li>
            <li className="flex gap-2">
              <span className="shrink-0">⑦</span>
              <span>
                <strong className="text-gf-black">&ldquo;정산&rdquo;</strong>이란 회사가 구매자에게
                받은 판매대금에서 수수료를 뺀 금액을 판매자에게 지급하는 것을 말합니다.
              </span>
            </li>
          </ul>
        </LegalSection>

        {/* 제3조 약관의 게시와 개정 */}
        <LegalSection id="article-3" title="제3조 (약관의 게시와 개정)">
          <ul className="flex flex-col gap-3 text-sm text-gf-gray1">
            <li className="flex gap-2">
              <span className="shrink-0">①</span>
              <span>
                회사는 이 약관의 내용을 이용자가 쉽게 알 수 있도록 서비스 초기 화면에 게시합니다.
              </span>
            </li>
            <li className="flex gap-2">
              <span className="shrink-0">②</span>
              <span>
                회사는 「전자상거래 등에서의 소비자 보호에 관한 법률」, 「약관의 규제에 관한 법률」
                등 관련 법령에 위배되지 않는 범위에서 약관을 개정할 수 있습니다.
              </span>
            </li>
            <li className="flex gap-2">
              <span className="shrink-0">③</span>
              <span>
                약관 변경 시 적용 일자와 변경 사유를 명시하여 현행 약관과 함께 서비스 초기 화면에 그
                적용 일자 7일 전부터 공지합니다. 다만 이용자에게 불리하게 변경하는 경우에는 최소
                30일 이상 공지합니다.
              </span>
            </li>
          </ul>
        </LegalSection>

        {/* 제4조 서비스의 제공 및 변경 */}
        <LegalSection id="article-4" title="제4조 (서비스의 제공 및 변경)">
          <p className="text-sm text-gf-gray1 mb-4 leading-relaxed">
            회사는 다음과 같은 업무를 수행합니다.
          </p>
          <ul className="flex flex-col gap-2 text-sm text-gf-gray1">
            <li className="flex gap-2">
              <span className="shrink-0">•</span>
              <span>판매자와 구매자 사이의 디지털 콘텐츠 거래를 위한 몰 운영(통신판매중개)</span>
            </li>
            <li className="flex gap-2">
              <span className="shrink-0">•</span>
              <span>판매자가 등록한 재화 등에 관한 정보 게재와 구매 신청 접수</span>
            </li>
            <li className="flex gap-2">
              <span className="shrink-0">•</span>
              <span>구매 대금 수령, 환불, 판매자에 대한 판매대금 정산(제7조의2)</span>
            </li>
            <li className="flex gap-2">
              <span className="shrink-0">•</span>
              <span>입금이 확인된 주문의 판매자 전달과 결과물 전달에 필요한 기능 제공</span>
            </li>
            <li className="flex gap-2">
              <span className="shrink-0">•</span>
              <span>기타 회사가 정하는 업무</span>
            </li>
          </ul>
        </LegalSection>

        {/* 제5조 회원가입 */}
        <LegalSection id="article-5" title="제5조 (회원가입)">
          <ul className="flex flex-col gap-3 text-sm text-gf-gray1">
            <li className="flex gap-2">
              <span className="shrink-0">①</span>
              <span>
                이용자는 회사가 정한 양식에 따라 회원 정보를 기입하고 이 약관에 동의한다는
                의사표시를 함으로써 회원가입을 신청합니다.
              </span>
            </li>
            <li className="flex gap-2">
              <span className="shrink-0">②</span>
              <span>
                회원은 등록된 정보에 변경이 있는 경우, 즉시 이메일 등의 방법으로 회사에 변경 사항을
                알려야 합니다.
              </span>
            </li>
            <li className="flex gap-2">
              <span className="shrink-0">③</span>
              <span>
                회원가입 시 소셜 로그인(Google, Kakao 등)을 이용하는 경우 해당 소셜 서비스가
                제공하는 정보를 기반으로 회원 계정이 생성됩니다.
              </span>
            </li>
          </ul>
        </LegalSection>

        {/* 제6조 회원 탈퇴 및 자격 상실 */}
        <LegalSection id="article-6" title="제6조 (회원 탈퇴 및 자격 상실)">
          <ul className="flex flex-col gap-3 text-sm text-gf-gray1">
            <li className="flex gap-2">
              <span className="shrink-0">①</span>
              <span>
                회원은 회사에 언제든지 탈퇴를 요청할 수 있으며, 회사는 즉시 회원 탈퇴를 처리합니다.
              </span>
            </li>
            <li className="flex gap-2">
              <span className="shrink-0">②</span>
              <span>
                회원이 다음 각 호의 사유에 해당하는 경우 회사는 회원 자격을 제한 또는 정지시킬 수
                있습니다.
              </span>
            </li>
          </ul>
          <ul className="flex flex-col gap-2 mt-3 ml-5 text-sm text-gf-gray1">
            <li className="flex gap-2">
              <span className="shrink-0">•</span>
              <span>가입 신청 시 허위 내용을 등록한 경우</span>
            </li>
            <li className="flex gap-2">
              <span className="shrink-0">•</span>
              <span>타인의 서비스 이용을 방해하거나 정보를 도용하는 경우</span>
            </li>
            <li className="flex gap-2">
              <span className="shrink-0">•</span>
              <span>관련 법령 또는 이 약관이 금지하거나 공서양속에 반하는 행위를 하는 경우</span>
            </li>
          </ul>
        </LegalSection>

        {/* 제7조 구매 계약 체결 */}
        <LegalSection id="article-7" title="제7조 (구매 계약 체결)">
          <ul className="flex flex-col gap-3 text-sm text-gf-gray1">
            <li className="flex gap-2">
              <span className="shrink-0">①</span>
              <span>
                이용자는 몰에서 다음과 같은 방법으로 구매를 신청하며, 회사는 이용자가 구매 신청을
                함에 있어서 다음의 각 내용을 알기 쉽게 제공하여야 합니다.
              </span>
            </li>
          </ul>
          <ul className="flex flex-col gap-2 mt-3 ml-5 text-sm text-gf-gray1">
            <li className="flex gap-2">
              <span className="shrink-0">•</span>
              <span>재화 등의 검색 및 선택</span>
            </li>
            <li className="flex gap-2">
              <span className="shrink-0">•</span>
              <span>결제 수단 선택 및 결제</span>
            </li>
            <li className="flex gap-2">
              <span className="shrink-0">•</span>
              <span>구매 신청 내용의 확인 또는 회사의 확인에 대한 동의</span>
            </li>
          </ul>
          <ul className="flex flex-col gap-3 mt-3 text-sm text-gf-gray1">
            <li className="flex gap-2">
              <span className="shrink-0">②</span>
              <span>
                구매 계약은 구매자와 판매자 사이에 체결되며, 구매자가 회사가 안내한 가스펄픽스 명의
                계좌로 주문 금액을 입금하고 회사가 입금을 확인한 때에 체결됩니다. 회사는 이메일 또는
                서비스 내 알림을 통해 주문 확인 내역을 발송합니다.
              </span>
            </li>
            <li className="flex gap-2">
              <span className="shrink-0">③</span>
              <span>
                회사는 판매자를 대신하여 구매 대금을 받습니다. 구매자가 가스펄픽스 명의 계좌로
                입금한 대금은 판매자에게 지급한 것으로 봅니다.
              </span>
            </li>
            <li className="flex gap-2">
              <span className="shrink-0">④</span>
              <span>
                구매자는 판매자 개인 계좌 등 회사가 안내하지 않은 계좌로 대금을 보내지 않아야
                합니다. 이 경우 회사가 입금 사실을 확인할 수 없어 주문이 처리되지 않습니다.
              </span>
            </li>
          </ul>
        </LegalSection>

        {/* 제7조의2 판매대금 수령과 정산 — 정산 계좌 카드의 동의 문구가 이 조를 가리킨다 */}
        <LegalSection id="article-7-2" title="제7조의2 (판매대금 수령과 정산)">
          <ul className="flex flex-col gap-3 text-sm text-gf-gray1">
            <li className="flex gap-2">
              <span className="shrink-0">①</span>
              <span>
                판매자는 정산 계좌를 등록할 때 이 조의 정산 조건에 동의합니다. 동의하지 않으면
                판매대금을 정산받을 수 없습니다.
              </span>
            </li>
            <li className="flex gap-2">
              <span className="shrink-0">②</span>
              <span>
                구매자가 낸 판매대금은 가스펄픽스 명의 계좌로 먼저 입금됩니다. 회사는 입금을 확인한
                날부터 영업일 기준 3일 이내에 판매대금에서 수수료를 뺀 금액을 판매자가 등록한 정산
                계좌로 지급하며, 입금 확인 순서에 따라 순차적으로 정산합니다. 영업일은 토요일,
                일요일, 공휴일을 제외한 날을 말합니다.
              </span>
            </li>
            <li className="flex gap-2">
              <span className="shrink-0">③</span>
              <span>
                수수료율과 부과 기준은 판매자 신청을 승인할 때 이메일로 따로 알리며, 판매자는 정산
                계좌를 등록하기 전에 이를 확인할 수 있습니다. 수수료를 올리는 등 판매자에게 불리하게
                바꾸는 경우에는 제3조에 따라 적용 30일 전부터 공지합니다.
              </span>
            </li>
            <li className="flex gap-2">
              <span className="shrink-0">④</span>
              <span>
                정산 계좌의 예금주는 판매자 본인(사업자는 사업자 명의)이어야 합니다. 등록한 계좌
                정보가 사실과 다르거나 예금주가 판매자와 다르면 확인될 때까지 정산이 보류될 수
                있습니다.
              </span>
            </li>
            <li className="flex gap-2">
              <span className="shrink-0">⑤</span>
              <span>
                이미 정산된 주문에 대해 제8조에 따라 환불이 확정되면, 회사가 구매자에게 먼저
                환불하고, 그 주문으로 판매자가 실제로 정산받은 금액(수수료를 뺀 금액) 중 환불된
                비율만큼을 해당 판매자의 다음 정산금에서 뺍니다(상계). 상계 금액은 판매자가 그
                주문으로 실제로 정산받은 금액을 넘지 않습니다.
              </span>
            </li>
            <li className="flex gap-2">
              <span className="shrink-0">⑥</span>
              <span>
                다음 정산금이 없거나 뺄 금액보다 적으면, 회사는 판매자에게 부족한 금액의 반환을
                요청할 수 있으며 판매자는 요청을 받은 날부터 7일 이내에 반환합니다.
              </span>
            </li>
            <li className="flex gap-2">
              <span className="shrink-0">⑦</span>
              <span>
                쿠폰 할인액은 회사가 부담합니다. 판매자는 쿠폰 적용 여부와 관계없이 할인 전 판매가를
                기준으로 수수료를 계산한 정산금을 받으며, 쿠폰 할인 때문에 정산금이 줄지 않습니다.
                쿠폰이 적용된 주문이 정산 후 환불되면 구매자에게는 실제로 낸 금액을 환불하고,
                판매자의 정산금에서는 ⑤에 따라 판매자가 그 주문으로 실제로 정산받은 금액의
                범위에서만 뺍니다.
              </span>
            </li>
            <li className="flex gap-2">
              <span className="shrink-0">⑧</span>
              <span>
                판매자가 이메일로 요청하면 회사는 주문별 판매 금액, 수수료, 정산 금액, 상계 금액을
                이메일로 알려 드립니다.
              </span>
            </li>
            <li className="flex gap-2">
              <span className="shrink-0">⑨</span>
              <span>
                판매대금에 대한 세금 신고와 납부는 판매자가 합니다. 회사는 수수료에 대하여 관련
                법령에 따른 증빙을 발행합니다.
              </span>
            </li>
          </ul>
        </LegalSection>

        {/* 제8조 디지털 콘텐츠 환불 및 청약철회 */}
        <LegalSection id="article-8" title="제8조 (디지털 콘텐츠 환불 및 청약철회)">
          <div className="rounded-xl border border-gf-line bg-gf-orange-bg px-6 py-5 text-sm text-gf-gray1 leading-relaxed mb-4">
            <p className="font-semibold text-gf-black mb-2">중요 안내</p>
            <p>
              디지털 콘텐츠 및 제작 용역은 전자상거래법 제17조 제2항 제5호에 따라 구매 후 제작(용역)
              제공이 개시된 경우 청약철회가 제한될 수 있습니다.
            </p>
          </div>
          <ul className="flex flex-col gap-3 text-sm text-gf-gray1">
            <li className="flex gap-2">
              <span className="shrink-0">①</span>
              <span>
                이용자는 구매 계약 체결일로부터 7일 이내에 청약철회를 할 수 있습니다. 단, 제작(용역)
                제공이 개시된 건에 대해서는 청약철회가 불가능합니다.
              </span>
            </li>
            <li className="flex gap-2">
              <span className="shrink-0">②</span>
              <span>
                몰에서 판매하는 구매 옵션은 &ldquo;단순복사&rdquo;와 &ldquo;커스터마이징&rdquo;으로
                구분되며, 두 옵션 모두 제1항의 청약철회 제한 대상인 용역에 해당합니다. 다만
                제작(용역) 제공이 개시되는 시점은 다음과 같이 옵션별로 다르게 판단합니다.
              </span>
            </li>
          </ul>
          <ul className="flex flex-col gap-2 mt-3 ml-5 text-sm text-gf-gray1">
            <li className="flex gap-2">
              <span className="shrink-0">•</span>
              <span>
                <strong className="text-gf-black">단순복사:</strong> 결제 완료 후 담당자가 실제
                제작(적용) 작업에 착수하는 시점부터 제공이 개시된 것으로 봅니다.
              </span>
            </li>
            <li className="flex gap-2">
              <span className="shrink-0">•</span>
              <span>
                <strong className="text-gf-black">커스터마이징:</strong> 구매 전 카카오 채널을 통한
                상담 및 견적 협의 단계는 제공 개시 전으로 보며, 협의가 완료되어 담당자가 실제 디자인
                수정 작업에 착수하는 시점부터 제공이 개시된 것으로 봅니다.
              </span>
            </li>
          </ul>
          <ul className="flex flex-col gap-3 mt-3 text-sm text-gf-gray1">
            <li className="flex gap-2">
              <span className="shrink-0">③</span>
              <span>
                콘텐츠 또는 결과물 자체의 결함 등 판매자 또는 회사의 귀책 사유로 인한 경우에는 제작
                진행 여부와 관계없이 환불이 가능합니다.
              </span>
            </li>
            <li className="flex gap-2">
              <span className="shrink-0">④</span>
              <span>
                환불 요청은{" "}
                <a
                  href="https://pf.kakao.com/_CqKlX/chat"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-gf-orange no-underline hover:underline"
                >
                  카카오 채널
                </a>
                로 주문 번호와 함께 문의해 주세요. 회사는 판매자에게 제작 진행 상황을 확인한 뒤 환불
                가능 여부를 안내합니다.
              </span>
            </li>
            <li className="flex gap-2">
              <span className="shrink-0">⑤</span>
              <span>
                환불은 회사가 구매자에게 직접 합니다. 환불이 확정되면 회사는 확정일부터 영업일 기준
                3일 이내에 구매자(입금자) 명의 계좌로 환불 금액을 입금합니다. 판매자에게 이미 정산된
                주문도 같으며, 이 경우 판매자와의 정산은 제7조의2에 따릅니다.
              </span>
            </li>
          </ul>
        </LegalSection>

        {/* 제9조 저작권 */}
        <LegalSection id="article-9" title="제9조 (저작권 및 이용 제한)">
          <ul className="flex flex-col gap-3 text-sm text-gf-gray1">
            <li className="flex gap-2">
              <span className="shrink-0">①</span>
              <span>
                몰에서 판매되는 모든 디지털 콘텐츠의 저작권 및 지식재산권은 회사 또는 해당 콘텐츠
                제작자에게 귀속됩니다.
              </span>
            </li>
            <li className="flex gap-2">
              <span className="shrink-0">②</span>
              <span>
                구매한 콘텐츠는 개인적·비상업적 용도에 한해 사용할 수 있습니다. 다음 행위는 엄격히
                금지됩니다.
              </span>
            </li>
          </ul>
          <ul className="flex flex-col gap-2 mt-3 ml-5 text-sm text-gf-gray1">
            <li className="flex gap-2">
              <span className="shrink-0">•</span>
              <span>콘텐츠의 무단 복제, 배포, 전송 및 재판매</span>
            </li>
            <li className="flex gap-2">
              <span className="shrink-0">•</span>
              <span>콘텐츠를 이용한 2차 저작물 생성 및 상업적 활용</span>
            </li>
            <li className="flex gap-2">
              <span className="shrink-0">•</span>
              <span>구매 계정 외 타인과의 파일 공유</span>
            </li>
          </ul>
          <ul className="flex flex-col gap-3 mt-3 text-sm text-gf-gray1">
            <li className="flex gap-2">
              <span className="shrink-0">③</span>
              <span>
                다만, 상품 상세 페이지에 안내된 라이선스(저작권표시 CC BY 등)가 상업적 이용, 2차
                저작물 제작, 재배포를 명시적으로 허용하는 경우에는 해당 라이선스 조건이 전항에
                우선하여 적용됩니다.
              </span>
            </li>
          </ul>
        </LegalSection>

        {/* 제10조 책임 제한 */}
        <LegalSection id="article-10" title="제10조 (책임 제한)">
          <ul className="flex flex-col gap-3 text-sm text-gf-gray1">
            <li className="flex gap-2">
              <span className="shrink-0">①</span>
              <span>
                회사는 천재지변, 전쟁, 기간통신사업자의 서비스 중단, 제3자의 해킹 등 불가항력적
                사유로 인해 서비스를 제공할 수 없는 경우 서비스 제공에 대한 책임을 지지 않습니다.
              </span>
            </li>
            <li className="flex gap-2">
              <span className="shrink-0">②</span>
              <span>
                회사는 이용자의 귀책 사유로 인한 서비스 이용 장애에 대하여 책임을 지지 않습니다.
              </span>
            </li>
            <li className="flex gap-2">
              <span className="shrink-0">③</span>
              <span>
                회사는 이용자가 서비스를 이용하여 기대하는 수익을 얻지 못하거나 서비스를 통해 얻은
                자료로 인한 손해에 관하여 책임을 지지 않습니다.
              </span>
            </li>
            <li className="flex gap-2">
              <span className="shrink-0">④</span>
              <span>
                회사는 통신판매중개자로서 통신판매의 당사자가 아니며, 판매자가 등록한 상품 정보의
                정확성과 상품의 품질·적법성에 대한 책임은 판매자에게 있습니다. 다만 회사는 이
                약관에서 직접 하기로 정한 구매 대금 수령, 환불, 판매대금 정산 업무에 대해서는 책임을
                집니다.
              </span>
            </li>
            <li className="flex gap-2">
              <span className="shrink-0">⑤</span>
              <span>
                제1항부터 제4항까지의 규정에도 불구하고 회사의 고의 또는 과실로 이용자에게 손해가
                생긴 경우 회사는 관련 법령에 따라 책임을 집니다.
              </span>
            </li>
            <li className="flex gap-2">
              <span className="shrink-0">⑥</span>
              <span>
                회사는 몰 이용과 관련한 불만이나 분쟁이 생기면 그 원인과 피해를 파악하는 등 필요한
                조치를 신속히 합니다.
              </span>
            </li>
          </ul>
        </LegalSection>

        {/* 제11조 분쟁 해결 */}
        <LegalSection id="article-11" title="제11조 (분쟁 해결)">
          <p className="text-sm text-gf-gray1 leading-relaxed">
            회사와 이용자 사이에 발생한 전자상거래 분쟁과 관련하여 이용자의 피해 구제 신청이 있는
            경우에는 공정거래위원회 또는 시·도지사가 의뢰하는 분쟁조정기관의 조정에 따를 수
            있습니다.
          </p>
        </LegalSection>

        {/* 제12조 준거법 및 관할 법원 */}
        <LegalSection id="article-12" title="제12조 (준거법 및 관할 법원)">
          <p className="text-sm text-gf-gray1 leading-relaxed">
            회사와 이용자 간에 발생한 분쟁에 관한 소송은 대한민국 법을 준거법으로 하며, 회사의 본사
            소재지를 관할하는 법원을 합의 관할 법원으로 합니다.
          </p>
        </LegalSection>

        {/* 문의처 */}
        <LegalSection id="contact" title="문의처">
          <ContactCard>
            <p>상호: GOSPELFIX</p>
            <p>
              문의:{" "}
              <a
                href="https://pf.kakao.com/_CqKlX/chat"
                target="_blank"
                rel="noopener noreferrer"
                className="text-gf-orange no-underline hover:underline"
              >
                카카오 채널
              </a>
            </p>
          </ContactCard>
        </LegalSection>

        {/* 시행일 */}
        <section>
          <p className="text-sm font-bold text-gf-black">시행일: 2027년 1월 5일</p>
          <p className="mt-1 text-sm text-gf-gray2">이전 약관 시행일: 2026년 6월 18일</p>
        </section>
      </div>
    </>
  );
}
