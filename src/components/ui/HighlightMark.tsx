"use client";

import type { ReactNode } from "react";
import { motion, MotionConfig, type Variants } from "motion/react";
import { cn } from "@/lib/utils";

interface HighlightMarkProps {
  children: ReactNode;
  className?: string;
}

// 형광펜이 왼쪽에서 오른쪽으로 그어지듯 한 번 칠해지는 강조. 글자는 처음부터 보이고 밑줄 띠만 움직인다.
// 강조 구간이 화면에 다 들어온 뒤 시선이 닿을 즈음 시작하도록 약간 늦춘다.
const SWEEP_VARIANTS: Variants = {
  hidden: { scaleX: 0 },
  shown: { scaleX: 1, transition: { duration: 0.45, ease: "easeOut", delay: 0.2 } },
};

export function HighlightMark({ children, className }: HighlightMarkProps) {
  return (
    // 이 컴포넌트를 쓰는 페이지에 MotionConfig가 없을 수 있어 직접 감싼다.
    // 움직임 감소 설정이면 scaleX 전환이 생략되어 띠가 바로 칠해진 상태로 보인다.
    <MotionConfig reducedMotion="user">
      {/* 강조 구간 중간에서 줄이 바뀌면 띠가 끊겨 보여 한 덩어리로 묶는다.
          scaleX 0인 띠는 면적이 0이라 IntersectionObserver가 감지하지 못하므로 바깥 mark가 트리거한다. */}
      <motion.mark
        className={cn(
          "relative inline-block bg-transparent text-inherit whitespace-nowrap",
          className,
        )}
        initial="hidden"
        whileInView="shown"
        viewport={{ once: true, amount: 1 }}
      >
        <motion.span
          aria-hidden="true"
          className="absolute inset-x-[-0.15em] bottom-[0.05em] h-[0.5em] origin-left rounded-sm bg-gf-orange opacity-20"
          variants={SWEEP_VARIANTS}
        />
        <span className="relative">{children}</span>
      </motion.mark>
    </MotionConfig>
  );
}

interface HighlightedTextProps {
  text: string;
  // text 안에서 형광펜으로 강조할 구간. text에 그대로 들어 있어야 한다
  highlight?: string;
  className?: string;
}

// 문자열 데이터에서 highlight 구간만 HighlightMark로 감싼다.
// 문구를 고치다 구간이 어긋나면 강조 없이 원문을 그대로 보인다.
export function HighlightedText({ text, highlight, className }: HighlightedTextProps) {
  const start = highlight ? text.indexOf(highlight) : -1;
  if (!highlight || start < 0) return <>{text}</>;

  return (
    <>
      {text.slice(0, start)}
      <HighlightMark className={cn("font-bold text-gf-orange", className)}>
        {highlight}
      </HighlightMark>
      {text.slice(start + highlight.length)}
    </>
  );
}
