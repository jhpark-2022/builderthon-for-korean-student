"use client";

// DECIDED 2026-12-23 (사용자: "12월은 클릭하면 먼저 뜨는걸로", 이어서 "회고를 아래로, 그리고 너무 양이 많음"):
// /crossing 맨 위에는 RetroNotice(안내 한 줄과 링크), 페이지 맨 아래에는 RetroDecember(회고 한 장).
// 글은 ./retroCopy.ts, 브리프는 docs/december-retro-brief.md. 글자 크기는 페이지의 넷(TITLE, HEADING, BODY, META)만.

import { useLocale } from "@/lib/LocaleContext";
import { TITLE, HEADING, BODY, META, INK, SOFT, NAVY, RULE, FRAME, LINK, Lines } from "@/components/shared/redesign";
import { retro as R } from "./retroCopy";

export function RetroNotice() {
  const { t } = useLocale();
  return (
    <div className={`flex flex-wrap items-center gap-x-4 gap-y-1 rounded-card border ${RULE} bg-[#FFFFFF] px-5 py-3`}>
      <p className={`break-keep ${BODY} font-semibold ${INK}`}>{t(R.notice)}</p>
      <a href="#retro" className={LINK}>{t(R.noticeCta)}</a>
    </div>
  );
}

export default function RetroDecember() {
  const { t } = useLocale();

  return (
    <section id="retro" aria-labelledby="retro-title" className="mt-14 last:pb-16 lg:mt-20 lg:last:pb-20">
      <div className={FRAME}>
        <div className={`rounded-panel px-4 py-8 ring-1 ring-[#E3E0D8] sm:px-10 sm:py-10 lg:px-12 lg:py-12`}>
          <h2 id="retro-title" className={`break-keep ${TITLE} ${NAVY}`}>{t(R.heading)}</h2>
          <p className={`mt-4 max-w-[48rem] break-keep ${HEADING} ${INK}`}>
            <Lines text={t(R.lead)} />
          </p>

          <ol className={`mt-8 border-t ${RULE}`}>
            {R.why.map((w, i) => (
              <li key={w.title.en} className={`grid gap-2 border-b ${RULE} py-5 lg:grid-cols-[4rem_minmax(0,1fr)] lg:gap-6`}>
                <span className={`${META} font-semibold tabular-nums ${SOFT}`}>{String(i + 1).padStart(2, "0")}</span>
                <div>
                  <h3 className={`break-keep ${BODY} font-bold ${INK}`}>{t(w.title)}</h3>
                  {w.body && <p className={`mt-1 max-w-[48rem] break-keep ${BODY} ${SOFT}`}>{t(w.body)}</p>}
                  {w.believed && w.said && (
                    <dl className="mt-3 grid gap-3 sm:grid-cols-2">
                      <div className={`rounded-card border ${RULE} px-4 py-3`}>
                        <dt className={`${META} font-semibold ${SOFT}`}>{t(R.believedLabel)}</dt>
                        <dd className={`mt-1 break-keep ${BODY} ${INK}`}>{t(w.believed)}</dd>
                      </div>
                      <div className={`rounded-card border ${RULE} px-4 py-3`}>
                        <dt className={`${META} font-semibold ${NAVY}`}>{t(R.saidLabel)}</dt>
                        <dd className={`mt-1 break-keep ${BODY} ${INK}`}>{t(w.said)}</dd>
                      </div>
                    </dl>
                  )}
                </div>
              </li>
            ))}
          </ol>

          <div className="mt-8">
            <h3 className={`${BODY} font-bold ${INK}`}>{t(R.againHeading)}</h3>
            <ul className="mt-3 grid gap-2">
              {R.again.map((line) => (
                <li key={line.en} className="flex gap-3">
                  <span aria-hidden className="mt-[0.7em] block h-1.5 w-1.5 shrink-0 rounded-full bg-naru-navy" />
                  <span className={`break-keep ${BODY} ${INK}`}>{t(line)}</span>
                </li>
              ))}
            </ul>
          </div>

          <p className={`mt-8 break-keep ${BODY} ${SOFT}`}>{t(R.left)}</p>
        </div>
      </div>
    </section>
  );
}
