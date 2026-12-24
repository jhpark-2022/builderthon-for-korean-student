// ─────────────────────────────────────────────────────────────────────────────
// 크로싱 서울의 제목, 설명, 공유 카드 문구(2026-10-26, naru-first). 값과 그 이유는 app/layout.tsx에 있던 것 그대로입니다.
// 레이아웃의 기본 메타와 크로싱 서울 페이지(app/crossing/page.tsx)가 같이 씁니다.
// ─────────────────────────────────────────────────────────────────────────────
import { DECEMBER_EVENT_NAME } from "@/lib/naruDates";

export const SITE_NAME = "나루 NARU";
export const HOME_TITLE = `${DECEMBER_EVENT_NAME?.ko ?? "크로싱 서울"} 2026 | ${SITE_NAME}`;
// DECIDED 2026-12-25 (사용자: "make every proposed edits", docs/past-tense-brief.md): 12월은 열지 않아, 설명을 계획과 회고로 바꿨습니다. 그 전 문장은 git 588ada3.
export const SITE_DESCRIPTION =
  "2026년 12월 17~21일 서울에서 열려던 크로싱 서울입니다. 닷새를 어떻게 계획했고 왜 열지 않았는지 적었습니다. 나루는 한국에 뿌리를 두고 학생이 직접 운영하는, 영리를 목적으로 하지 않는 그룹입니다.";
export const OG_TITLE = `${DECEMBER_EVENT_NAME?.ko ?? "크로싱 서울"}, 닷새의 계획과 회고`;
// DECIDED 2026-11-15 (사용자: "https://naru.community/crossing 이거 대로 내 version update 해줘"): naru.community 판. 2026-11-11에 앞에 붙였던 캐치프레이즈 첫 줄을 뗌(영문도).
export const OG_DESCRIPTION =
  "2026년 12월 서울에서 열려던 닷새를 어떻게 계획했고, 왜 열지 않았는지 적었습니다.";

// 영문 공유 카드(2026-10-14, app/en/crossing/page.tsx에 있던 값 그대로). 2026-11-03: /crossing/team, /crossing/mentor,
// /crossing/vote, /match의 영문 사본도 같은 값을 씁니다.
export const EN_OG_TITLE = "CROSSING SEOUL, the plan and the look-back";
export const EN_OG_DESCRIPTION =
  "We planned five days in Seoul for December 2026 and did not run them. Here is the plan, and why.";
// 사본이 openGraph를 직접 적으면 부모 폴더의 카드 그림을 물려받지 않아, 그림 주소도 같이 적습니다.
export const EN_OG_IMAGE = {
  url: "/en/crossing/opengraph-image",
  width: 1200,
  height: 630,
  alt: "CROSSING SEOUL, the plan and the look-back. NARU.",
};
