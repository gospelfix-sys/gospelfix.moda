import type { Transition } from "motion/react";

// 여러 컴포넌트가 공유하는 모션 타이밍. 같은 종류의 UI는 같은 속도·이징을 쓰도록 여기서만 고친다.
// 등장은 감속(easeOut), 퇴장은 등장보다 빠른 가속(easeIn) — 닫힘이 굼뜨게 느껴지지 않게 한다.

// 드로어·패널처럼 화면 일부를 덮는 큰 요소
export const PANEL_ENTER_TRANSITION = { duration: 0.3, ease: "easeOut" } satisfies Transition;
export const PANEL_EXIT_TRANSITION = { duration: 0.2, ease: "easeIn" } satisfies Transition;

// 드롭다운·검색창 전환처럼 작은 요소
export const POPOVER_ENTER_TRANSITION = { duration: 0.2, ease: "easeOut" } satisfies Transition;
export const POPOVER_EXIT_TRANSITION = { duration: 0.15, ease: "easeIn" } satisfies Transition;

// 같은 자리에 겹친 두 요소가 교대할 때(위 요소만 사라지고 아래 요소가 드러남). 두 요소가 동시에
// 선명하게 보이는 시간을 줄이려고 패널 등장보다 짧게 잡는다.
export const CROSSFADE_TRANSITION = { duration: 0.18, ease: "easeInOut" } satisfies Transition;

// 탭·프레스 즉각 피드백
export const PRESS_TRANSITION = { duration: 0.15, ease: "easeOut" } satisfies Transition;
export const PRESS_SCALE = 0.96;

// 세그먼트 토글·탭의 활성 배경이 항목 사이를 미끄러지는 이동(layoutId). 사용자 조작에 대한
// 반응이라 스프링을 쓰되 바운스는 없다(약 0.3초 안에 정착).
export const SEGMENT_INDICATOR_TRANSITION = {
  type: "spring",
  stiffness: 400,
  damping: 34,
} satisfies Transition;
