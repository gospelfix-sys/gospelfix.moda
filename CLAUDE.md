# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## 프로젝트 개요

GOSPELFIX MODA(가스펄픽스 모다) 사용자 앱. 브랜딩 디자인 소재 마켓플레이스로 `moda.<정식 도메인>` 서브도메인에서 서비스한다. 에이전시 사이트와 `/reelsfactory`는 별도 저장소 `gospelfix`에 있다. Next.js 14.2 (App Router) + React 18 + Tailwind + shadcn/ui(base-nova, `@base-ui/react`) + Recoil + axios. 이 저장소는 `gospelfix`에서 git 이력을 보존해 분리했다. 로그인 세션은 `gospelfix`와 공유하지 않는다(쿠키는 호스트 전용). 관리자 기능과 DB(Supabase)는 별도 저장소 `gospelfix.cms.api`에 있고, **이 앱은 Supabase를 직접 호출하지 않는다.** (따라서 `SUPABASE_*` 키는 이 앱에 필요 없다.)

## 상세 규칙 문서 (`.claude/rules/`)

이 문서는 요약이고, 예시와 근거가 담긴 상세판은 아래 문서에 있다. 해당 작업을 하기 전에 먼저 읽는다. 문서 간 내용이 어긋나면 이 `CLAUDE.md`를 먼저 고치고 상세 문서를 맞춘다.

| 문서 | 언제 읽나 |
|------|-----------|
| [`code-conventions.md`](.claude/rules/code-conventions.md) | 코드 작성 전반 — 포맷·네이밍·TypeScript·Tailwind·모션·BFF·Route Handler·인증·보안·커밋 규칙 |
| [`component-layers.md`](.claude/rules/component-layers.md) | 새 컴포넌트를 만들 때 — `ui` / `layout` / `[domain]` / `page.tsx` 중 어디에 둘지 판단 |
| [`shared-component-changes.md`](.claude/rules/shared-component-changes.md) | `components/ui/*`, 공용 훅·유틸·스타일을 고칠 때 — 호출부가 아니라 정의 파일을 수정 |

## 명령어

패키지 매니저는 **yarn** (npm 금지). Node 24.x.

```bash
yarn dev          # http://localhost:3000 (cms.api가 CMS_API_BASE_URL에 떠 있어야 함, 기본 :3001)
yarn build
yarn lint         # next lint
npx tsc --noEmit  # 타입 체크
yarn pretty       # src 전체 prettier --write (아래 주의 참고)
```

테스트 스위트는 없다. 검증은 `tsc --noEmit` + `yarn lint` + `yarn build`로 한다. 환경변수는 `.env`에 둔다 (`CMS_API_BASE_URL`, `CMS_API_KEY`, `KAKAO_*`, `NEXT_PUBLIC_*`). `.env.example`은 저장소에 없다(로컬 전용, 커밋 금지).

의존성 설치는 `yarn install --frozen-lockfile`을 쓴다. 락파일이 재생성되면 `@types/react`가 두 벌 설치돼 `ReactNode` 타입 에러(`bigint is not assignable to ReactNode`)가 난다(`package.json`의 `resolutions`로 `@types/react-syntax-highlighter`만 18.3.28에 고정). `git diff --stat yarn.lock`이 크게 바뀌었다면 되돌린다.

## 작업·배포 방식

1인 프로젝트라 **브랜치/PR 없이 `main`에서 직접 커밋하고 푸시한다.** 커밋 전에는 `code-reviewer` 에이전트의 APPROVED가 필요하다(아래 "기타 주의" 참고).

배포는 Vercel. 환경변수는 Production/Preview 등 환경별로 설정되며 **변경 후 재배포해야 반영**된다. 프로덕션에서 서버 컴포넌트가 던진 에러는 화면에 `Application error ... Digest: NNN`만 표시되므로, 실제 원인은 Vercel Runtime Logs에서 본다. 홈(`/`)은 `/api/products` 실패 시 HTTP 200으로도 에러 화면이 된다(스트리밍). `CMS_API_BASE_URL`은 호스트까지만 넣는다(코드가 `/api/v1/...`을 붙임).

## 아키텍처: BFF 데이터 흐름

cms.api 호출은 **오직 `src/app/api/*/route.ts` Route Handler 안에서만** 일어난다.

```
Server Component ─ serverFetch() ─┐
                                  ├─> /api/* Route Handler ─ cmsApiFetch() ─> cms.api (/api/v1/*)
Client Component ─ axiosInstance ─┘
```

- `src/lib/serverFetch.ts`: Server Component/Action이 자기 앱의 `/api/*`를 호출. host 헤더로 절대 URL을 만들고, 원본 `cookie` 헤더를 전달해 `gf_at`가 handler에 도달하게 한다. axios 기반이라 Next fetch 캐시를 타지 않으며 React `cache()`로 요청 내 메모이제이션을 복원한다. 실패 시 `ServerFetchError`.
- `src/lib/cmsApi/client.ts`: `cmsApiFetch()`. `X-API-Key: CMS_API_KEY` + 선택적 `Authorization: Bearer`. 실패 시 `CmsApiError(status, message, field?)`. 서버 전용 — `CMS_API_KEY`가 클라이언트 번들에 노출되면 안 된다. 응답이 없는 네트워크 오류(DNS/연결 거부/타임아웃)는 status가 500으로 기록되어 cms.api의 500과 구분되지 않는다.
- `src/lib/axios/instance.ts`: 브라우저 전용 (`baseURL: "/api"`, 401이면 `/login` 리다이렉트). **`axiosInstance`와 cms.api 클라이언트는 보안 경계상 절대 통합 금지.**
- `src/lib/api/*`: `serverFetch`를 감싼 서버측 getter (`getMe()`는 실패 시 throw 대신 `null`).
- Route Handler 관례: `getAccessToken()` → 없으면 `{error}` 401 → `cmsApiFetch(..., {accessToken})` → `catch`에서 `CmsApiError`면 같은 status로 `{error: message}`, 그 외 `console.error("[api/xxx]")` + 500(한국어 메시지). 검증은 수동(`if (!x)` → 400)이며 handler에서 zod를 쓰지 않는다. 동적 handler는 `export const dynamic = "force-dynamic"`.

### 인증

- 결제: 구매자는 **가스펄픽스 회사 계좌**(`lib/companyAccount.ts`, `NEXT_PUBLIC_COMPANY_BANK/ACCOUNT/HOLDER`)로 입금하고 "입금했어요" 신고 → 관리자 수동 승인. 판매자에게는 회사가 입금 확인 뒤 수수료를 뺀 금액을 정산한다. 판매자 계좌(`my-payout-account`)는 구매자에게 보이지 않는 "정산 계좌"이고, 환경변수가 비면 주문 생성 전에 "결제 준비 중"으로 막는다. 수수료율은 공개 저장소라 코드·문서에 쓰지 않는다.
- 쿠키(`src/lib/cmsApi/cookies.ts`): `gf_at`(access), `gf_rt`(refresh, 30일), `gf_exp`(만료 unix초), `gf_oauth`(소셜 로그인 state·provider, 5분). httpOnly/sameSite=lax. 이 파일은 Edge middleware도 import하므로 `next/headers`를 import하면 안 된다. 서버 쿠키 헬퍼는 `session.ts`.
- `src/middleware.ts`: 보호 경로는 `/mypage` 뿐. 만료 300초 미만이면 cms.api `/auth/refresh`를 직접 호출(1.5초 타임아웃). matcher가 `/api`를 제외하는 이유는 `serverFetch` 자기호출이 중복 refresh를 일으키기 때문.
- 그 외 refresh는 `/api/auth/refresh`(AuthProvider가 마운트 시 fire-and-forget 호출).
- `/login`, `/register`는 페이지가 아니라 `openAuthModal()`을 열고 `/`로 `replace`한다. `?next=`는 `sanitizeInternalPath`로 검증.
- 소셜 로그인은 `/api/auth/{kakao,google}` → `/api/auth/{provider}/callback`이며 시작·콜백 로직은 `src/lib/cmsApi/oauth.ts`에 provider 설정으로 공유한다. 카카오 scope는 `account_email`만, 구글은 `openid email profile`. 실패는 `/login?oauthError=&provider=`로 돌아와 모달에 표시되고, 신규가입은 `?newUser=1`로 쿠폰 안내를 트리거한다.
- 로그인 모달은 구글·카카오 소셜 화면(`social`)이 첫 화면이고, "다른 방법으로 로그인"으로 기존 이메일 화면(`login`/`signup`)에 간다. `openAuthModal`은 view와 무관하게 항상 소셜 화면을 열고, 모달 안 전환은 `switchAuthModalView`를 쓴다.

### 라우트/레이아웃

- 루트 레이아웃 Provider 중첩: `PostHogProvider > RecoilProvider > AuthProvider > CartProvider`, `CookieConsentBanner`는 RecoilProvider 안 형제. **새 추적 SDK는 `CookieConsentBanner`/`useCookieConsent` 게이팅부터 연동.**
- `(public)/@modal` 병렬 라우트: `(.)detail/[slug]`, `(.)blog/[slug]`는 `RouteModal` 인터셉트, 전체 페이지 버전도 별도 존재. 목록에서는 모달, 직접 진입하면 풀 페이지.
- `LayerShell`(`components/layer/`)을 쓰는 페이지(`/`, `introduce`, `resources`, `blog`, `blog/[slug]`; `upload` 에디터는 LayerShell 없이 자체 상단바만 쓴다): **새 페이지를 추가하면 `layerNav.ts`의 `LAYER_NAV_ITEMS`에 반드시 등록**해야 한다(안 하면 고아 라우트).
- 라우트 이력: `/mall` → `/`, `/creator`·`/free-resources` → `/resources`(통합, 영구 리다이렉트). `/`는 브랜딩 디자인 소재(CI 로고·목업·홈페이지·대시보드·이커머스 템플릿·광고 소재 PSD/AI) 마켓. 코드 곳곳의 "layer"(`components/layer/*`, `LayerShell`, `LAYER_NAV_ITEMS`)는 모다를 뜻하는 레거시 이름이다.
- `(mypage)/layout.tsx`는 `force-dynamic` 서버 레이아웃.
- 루트 레이아웃에 상주하는 모달(`BatchPaymentModal` 등)은 페이지 이동만 하지 말고 **모든 종료 액션에서 `onClose` 호출**.
- Server Action은 `src/app/actions/`.

### 상태/타입

- Recoil: `src/store/atoms/<domain>Atom.ts` (atom 이름 `xxxAtom`, selector `xxxSelector`, key는 이름과 동일 문자열). 훅은 `src/hooks/` (모두 `"use client"`). 타입은 `src/types/<domain>.types.ts`.
- `redirect()`를 try/catch 안에서 쓰면 `isRedirectError(err)`는 반드시 re-throw.

## 코드 컨벤션

- Prettier: 쌍따옴표, 세미콜론, 100자, 2칸, trailing comma all. **문구 몇 줄 수정에 파일 전체 `prettier --write` 금지** (diff 노이즈) — Edit으로 hunk만 수정.
- 인라인 `style=` 금지 → `className`만. 조건부/병합은 `cn()`(`lib/utils.ts`, clsx+tailwind-merge). 임의값은 Tailwind arbitrary value 또는 `tailwind.config.ts` 토큰(`text-gf-orange` 등).
- **인터랙션·모션·움직이는 모든 UI는 `motion` 라이브러리(`motion/react`)로 구현**한다. CSS `@keyframes`/`tailwindcss-animate`로 새 애니메이션을 만들지 않는다 (Tailwind 3.4라 `data-open:animate-in` 같은 v4 문법은 CSS가 생성되지 않음). 기존 CSS 애니메이션은 해당 코드를 수정할 때 함께 옮기고, 일괄 리팩터링은 요청 시에만. motion은 `transform`을 인라인으로 쓰므로 Tailwind `-translate-*`와 충돌하니 위치 잡기는 flex 래퍼에 맡긴다. 기준 구현은 `components/ui/dialog.tsx`.
- **UI 작업 중 motion 인터랙션·움직임에 해당하는 요청(등장/퇴장, 전환, 호버·탭 피드백, 로딩 표시, 스크롤 연동, 기존 CSS 애니메이션의 motion 이전 등)이 있으면 반드시 `motion-designer` 에이전트(`.claude/agents/motion-designer.md`)를 사용한다.** 메인 세션이 직접 구현하지 않는다. 컴포넌트 작업에 모션이 섞여 있으면 구조/스타일은 `component-writer`, 모션 부분은 `motion-designer`가 맡는다.
- **저작권·라이선스(상품 등록 폼의 "저작권 및 라이선스", `LICENSE_OPTIONS`, CC/상용 라이선스 정책, 이용약관 제9조, 환불·청약철회 문구, 제3자 소재·코드 미리보기 노출 범위)에 관한 작업이나 지시는 반드시 `license-counsel` 에이전트(`.claude/agents/license-counsel.md`)를 호출해서 처리한다.** 메인 세션이 직접 구현하지 않는다. 민감하거나 법적으로 문제가 될 것 같은 기능·정책이 있으면 구현 전에 사용자에게 먼저 알린다(에이전트 보고의 `⚠️ 법적 리스크 사전 고지`를 그대로 전달).
- **에이전트 오케스트레이션은 메인 세션이 역할별 에이전트를 직접 부르는 1단계 구조다**(서브에이전트는 하위 에이전트를 부르지 않는다). 서로 독립이고 수정할 파일이 겹치지 않는 작업(예: 서로 다른 컴포넌트를 `component-writer` 둘이 작성, 약관 검토와 로드맵 갱신, 읽기 전용 조사)은 **한 메시지에서 `Agent`를 여러 개 호출해 병렬로** 돌리고 메인이 결과를 취합한다. 앞 결과가 필요한 작업(구현 → `code-reviewer` → 커밋)이나 같은 파일을 고치는 작업은 순차로 한다. 병렬로 돌리기 전에 에이전트별 파일 범위를 나눠 지시한다.
- **`asChild` 사용 금지** (shadcn base-nova는 `@base-ui/react` 기반). 링크 버튼은 `<Link className={buttonVariants({variant})}>`. 토스트는 `sonner`. `components/ui/form.tsx`는 수작업 구현.
- **`npx shadcn add`로 받은 파일은 그대로 커밋 금지.** CLI가 `cn`을 npm 패키지 `"cn"`에서 import해 `package.json`·`yarn.lock`을 오염시키고, 인라인 `style=`·Tailwind v4 문법·Radix 속성(`data-[state=on]`)을 섞는다. 추가 전에 두 파일이 깨끗한 상태여야 하고(아니면 다른 미커밋 변경까지 되돌아간다), 추가 직후 `git checkout package.json yarn.lock` → `yarn install --frozen-lockfile`, `cn`은 `@/lib/utils`로, base-ui 눌림 상태는 `data-[pressed]`로 고치고 새 파일에만 `prettier --write`를 돌린다.
- `any` 금지, props interface 필수, `types/` 재사용. 주석은 한국어, 식별자는 영어.
- 서버 컴포넌트 기본, 훅/핸들러/Recoil/브라우저 API가 필요할 때만 `"use client"`. 위젯급 UI를 `page.tsx`에 인라인하지 말고 `components/`로 분리. 같은 JSX가 2곳 이상 반복되면 추출.
- 컴포넌트 위치: `components/ui/`(원자, 도메인 지식 없음) / `components/[domain]/`(도메인) / `components/layout/`·`widgets/`(복합) / `app/**/page.tsx`(조합·데이터 페칭). 자세한 판단 순서는 `.claude/rules/component-layers.md`.
- 선택 전환 UI: 항상 하나가 켜지는 필터·구분 전환은 `ui/toggle-group`(`aria-pressed`, 가격표 `PricingSection` 참고), 탭과 패널을 연결하는 `role="tab"` 구조는 `ui/Tab`(`variant`: underline·segment). `Tab`의 활성/비활성 색은 배경별 팔레트가 달라 호출부가 `className`으로 넘기지만, 크기·형태는 `variant`로 정의 파일에서 분리한다.
- **공용 컴포넌트·훅·유틸·스타일은 호출부가 아니라 정의 파일을 고친다** (`.claude/rules/shared-component-changes.md`). 예: `dialog.tsx`는 여백을 flex 래퍼의 `p-4`(padding)로, 너비를 팝업의 `sm:max-w-*`로 분리해 호출부 오버라이드가 서로 침범하지 않게 했다.
- cms.api의 nullable 필드도 실제 DB는 NOT NULL일 수 있으므로 `null` 대신 `[]`/`0`/`false`를 보낸다.
- Swiper `loop` + `centeredSlides`는 슬라이드가 적으면 멈춘다 → 슬라이드 배열 자체를 반복. SSR 직후 FOUC는 `onSwiper` 전까지 `opacity-0`.
- 브랜드 한글 표기는 "가스펄픽스" (전환 진행 중).

## 기타 주의

- `next.config.mjs`의 `images.unoptimized: true`는 Vercel Image Optimization 402 임시 우회 (결제수단 등록 후 원복 여부 결정 대기).
- `public/llms.txt`(AI 크롤러용 사이트 요약)는 사이트 정체성·소개가 바뀔 때 `lib/siteMetadata.ts`의 `SITE_DESCRIPTION`, README와 함께 갱신한다.
- 이 저장소에서 cms.api 쪽 DB 스키마/공유 테이블(profiles 등 5개)은 변경 불가. DB 변경은 cms.api 저장소에서만.
- 커밋 요청 시 `code-reviewer` 에이전트가 먼저 APPROVED를 내야 한다. `git-commit-pusher` 에이전트는 Bash가 없어 실제 커밋을 못 한다 → 리뷰(APPROVED) 후 메인 세션이 직접 커밋/푸시하고 `git log`로 검증.
- `pkill -f "next dev"`는 형제 저장소(cms.api) 서버까지 죽인다 → `lsof -i :포트`로 PID 지정.
- 여러 저장소를 오갈 때 `pwd`로 cwd를 확인한 뒤 tsc/lint 실행.
- `.claude/agents/`에는 핵심 5개(`code-reviewer`, `component-writer`, `motion-designer`, `license-counsel`, `git-commit-pusher`)와 기획용 3개(`development-planner`, `prd-generator`, `prd-validator`; 뒤 둘은 `agents/docs/` 아래, 에이전트 메모리 공통 가이드는 `rules/agent-memory-guide.md`)가 있다(과거 모노레포 시절 에이전트는 삭제). 어긋나는 내용이 보이면 이 문서와 `.claude/rules/`를 우선한다.
- `.claude/memory/MEMORY.md`에 프로젝트 히스토리/결정 사항 인덱스가 있다. 날짜가 박힌 `project_*.md`는 당시 기준이며 최신 리네임/스왑 항목을 먼저 확인할 것.
