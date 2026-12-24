// DECIDED 2026-11-07 (redesign/crossing 브랜치): 세 페이지(나루 홈, 크로싱 서울, 8월 기록)가 같이 쓰는 글자 단과 부품.
// DECIDED 2026-12-24 (사용자: "only three font sizes only for the whole website"): 크기는 셋뿐입니다. 값은 app/globals.css의
// --fs-title, --fs-heading, --fs-body이고 Tailwind에도 이 셋(text-title, text-heading, text-body)만 있습니다.
// 크기는 중요도로 정합니다(같은 날 사용자). 1등급 DISPLAY: 로고 글자와 페이지 이름, 한 페이지에 하나.
// 2등급 TITLE(장 제목)과 LEAD(히어로 문장, 코어 둘, 단계 이름, 숫자): 같은 크기. 3등급 HEADING(항목 이름), BODY, META: 같은 크기이고
// HEADING은 굵기로만 구분합니다. 두 언어, 모든 페이지가 같은 값입니다.
export const DISPLAY = "text-title font-black leading-[1.08] tracking-[-0.04em]";
export const TITLE = "text-heading font-bold leading-[1.25] tracking-[-0.03em]";
export const LEAD = "text-heading font-bold leading-[1.35] tracking-[-0.025em]";
export const HEADING = "text-body font-bold leading-[1.5] tracking-[-0.01em]";
export const BODY = "text-body leading-[1.6]";
export const META = "text-body leading-[1.5]";

export const INK = "text-naru-text";
export const SOFT = "text-naru-muted";
export const NAVY = "text-naru-navy";
export const RULE = "border-[#E3E0D8]";
export const FRAME = "mx-auto w-full max-w-[75rem] px-5 sm:px-8 lg:px-10";

export const BTN = "inline-flex min-h-[48px] items-center justify-center rounded-control px-6 text-body font-bold transition-[background-color,border-color] duration-fast focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-naru-navy";
export const BTN_PRIMARY = `${BTN} bg-naru-navy text-[#fff] hover:bg-[#1D338A]`;
// DECIDED 2026-11-15 (naru.community 판): 고스트 버튼은 흰 면 없이 바탕 그대로.
export const BTN_GHOST = `${BTN} border ${RULE} bg-transparent ${INK} hover:border-naru-navy/40`;
export const LINK = `inline-flex min-h-[44px] items-center ${META} font-semibold ${NAVY} underline decoration-naru-navy/30 underline-offset-[5px] transition-colors hover:decoration-naru-navy`;

/** 문구의 "\n"마다 데스크톱(lg 이상)에서 줄을 나눕니다. 폰에서는 한 문단으로 이어서 흐릅니다. */
export function Lines({ text }: { text: string }) {
  return (
    <>
      {text.split("\n").map((part, i) => (
        <span key={i} className="lg:block">{i > 0 && " "}{part}</span>
      ))}
    </>
  );
}

/**
 * "2026-12-17", "2026-12-21" → "2026.12.17–12.21". 끝 날이 없으면 "2026.12.17".
 * DECIDED 2026-11-15 (사용자: "https://naru.community/crossing 이거 대로 내 version update 해줘"): /crossing 히어로 날짜 줄(naru.community 판).
 */
export function formatDotRange(start: string, end?: string | null): string {
  const [y, m, d] = start.split("-");
  if (!end) return `${y}.${m}.${d}`;
  const [, m2, d2] = end.split("-");
  return `${y}.${m}.${d}–${m2}.${d2}`;
}
