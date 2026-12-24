import { quizUI } from "@/data/quiz";

// ─────────────────────────────────────────────────────────────────────────────
// SERVER-RENDERED INTRO SHELL - what /quiz paints before any JS runs.
//
// Quiz reads useSearchParams (the ?r= deep link), which opts its whole subtree
// out of server rendering. The Suspense fallback was `min-h-screen bg-naru-ink`,
// i.e. a black rectangle: someone tapping through from the home page got a blank
// screen until the bundle landed, which is a hard place to lose a visitor who
// was only mildly curious in the first place.
//
// This renders the same first frame the real Landing does - eyebrow, title,
// subtitle, logo row, button - from static markup, so the page is legible
// immediately and hydration swaps like-for-like.
//
// LOCALE: both. This page is statically generated, so the HTML cannot know a
// preference that lives in localStorage - and unlike the home page, where the
// pre-hydration frame is a frame, here the shell is what an English visitor
// READS for the entire time the bundle is downloading.
//
// So every string ships twice and CSS shows one, keyed off the `data-locale`
// that app/layout.tsx's bootstrap script stamps on <html> before the body is
// parsed. See the [data-l] rules in globals.css.
//
// Both variants must be bare <span>s: the CSS out-specifies Tailwind's display
// utilities, so hanging [data-l] on the styled element itself would reset it to
// inline. Wrap the TEXT, never the box.
//
// Keep the box metrics (chip height, title clamp, button min-height) in step
// with Landing in components/Quiz.tsx - that is what keeps the handover from
// shifting anything.
// ─────────────────────────────────────────────────────────────────────────────
const SHELL_LOGOS = ["🐋", "✳️", "🤖", "✨", "🦙", "❓"];

// One string, both languages, hidden/shown by CSS before paint.
function Both({ phrase }: { phrase: { ko: string; en: string } }) {
  return (
    <>
      <span data-l="ko">{phrase.ko}</span>
      <span data-l="en">{phrase.en}</span>
    </>
  );
}

// 2026-11-05 (사이트 점검, 종이): 시작 화면 껍데기의 보라-시안 그라데이션과 보라 알약을 종이 값으로. Quiz 본체와 같은 나루 스킨.
export default function QuizIntroShell() {
  return (
    <main id="main" tabIndex={-1} className="relative min-h-screen overflow-hidden bg-naru-ink text-white focus:outline-none">
      <div aria-hidden className="grid-bg pointer-events-none absolute inset-0 opacity-50" />
      <div className="relative z-10 mx-auto flex min-h-screen max-w-2xl flex-col px-6 pb-12">
        <div className="h-20 shrink-0" />
        <div className="flex flex-1 flex-col items-center justify-center text-center">
          <span className="mb-5 inline-flex items-center gap-2 text-body font-semibold text-accent">
            ✦ <Both phrase={quizUI.eyebrow} />
          </span>
          <h1 className="text-title font-black leading-[1.05] tracking-tight">
            <span className="pb-[0.12em] text-naru-navy">
              <Both phrase={quizUI.title} />
            </span>
          </h1>
          <p className="mx-auto mt-5 max-w-md text-body leading-relaxed text-white/70">
            <Both phrase={quizUI.subtitle} />
          </p>
          <div className="mx-auto mt-9 grid w-fit grid-cols-3 place-items-center gap-2.5 sm:flex sm:flex-wrap sm:items-center sm:justify-center">
            {SHELL_LOGOS.map((e, i) => (
              <span
                key={i}
                aria-hidden
                className="flex h-12 w-12 items-center justify-center rounded-card border border-white/10 bg-white/[0.05] text-heading"
              >
                {e}
              </span>
            ))}
          </div>
          {/* Shaped like the real button but inert - it cannot start the quiz
              before the bundle lands, and a control that looks pressable and
              isn't is worse than one that reads as still loading. */}
          <div
            aria-hidden
            className="mt-10 flex min-h-[56px] w-full max-w-sm items-center justify-center rounded-full bg-cta/70 px-9 py-4 text-body font-bold text-[#fff] sm:w-auto"
          >
            <Both phrase={quizUI.start} />
          </div>
          <p className="mt-5 text-body font-medium text-white/55"><Both phrase={quizUI.meta} /></p>
        </div>
      </div>
    </main>
  );
}
