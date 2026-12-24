"use client";

// DECIDED 2026-11-07 (redesign/crossing 브랜치): 나루 홈(/)의 새 화면. 크로싱 서울(components/crossing/redesign)과 같은 체계입니다.
// 종이 바탕, 글자 다섯 단(components/shared/redesign.tsx), 본문과 같은 왼쪽 선, 데스크톱에서 문장 단위로 줄 나눔.
// 데이터와 링크는 data/naru.ts 그대로이고, 한국어 문구만 ./copy.ts에서 덮어씁니다. 그 전 화면은 git 588ada3의 components/naru/NaruPage.tsx에 있습니다.
//
//   #top        인장, 태그라인, 나루 소개
//   #events     함께한 곳, 함께할 곳(크로싱 서울, #record 8월, 다음)
//   #core       변하지 않는 두 개, 경첩, 방법은 바뀝니다
//   #how        세 층, 회사가 얻는 것, 연락
//   #why        왜 이런 자리가 필요한가
//   #media      미디어(2026-11-13, components/shared/MediaSection)
//   #join-ways  매니페스토
import Image from "next/image";
import Link from "next/link";
import { track } from "@vercel/analytics";
import { useLocale } from "@/lib/LocaleContext";
import { links } from "@/data/dictionaryCore";
import { naru, naruLinks, openChatLabels } from "@/data/naru";
import { trackOpenChat } from "@/lib/openChatCount";
import { decemberEventLabel, formatDecemberRange, DECEMBER_CITY } from "@/lib/naruDates";
import MobileChatBar from "@/components/shared/MobileChatBar";
import ManifestoViewer from "@/components/naru/ManifestoViewer";
import { SiteFooter } from "@/components/home/shared";
import { DISPLAY, TITLE, LEAD, HEADING, BODY, META, INK, SOFT, NAVY, RULE, FRAME, BTN_PRIMARY, BTN_GHOST, LINK, Lines } from "@/components/shared/redesign";
import MediaSection from "@/components/shared/MediaSection";
import { copy as C } from "./copy";
import { retro } from "@/components/crossing/redesign/retroCopy";
import { aug } from "@/components/archive/redesign/copy";

/** "주최 HOST"에서 한국어 이름만. 영문 화면은 "Host"처럼 첫 글자만 크게. */
function roleName(text: string) {
  const parts = text.trim().split(/\s+/);
  return parts.length < 2 ? parts[0].charAt(0) + parts[0].slice(1).toLowerCase() : parts.slice(0, -1).join(" ");
}

/** 왼쪽 11rem 이름 칸과 오른쪽 내용. 크로싱 서울의 일정표, 사실 줄과 같은 왼쪽 선입니다. */
const ROW = `grid gap-2 border-b ${RULE} py-5 lg:grid-cols-[11rem_minmax(0,1fr)] lg:gap-8 lg:py-6`;

export default function NaruHome() {
  const { t, locale } = useLocale();
  const crew = naru.how.layers.find((l) => l.join.id === "join-crew");
  const photo = naru.eventHero.photos.find((p) => !!p.src);

  return (
    <>
      <main id="main" tabIndex={-1} className="naru-min12 bg-[#FCFBF8] focus:outline-none">
        {/* ── 히어로 ─────────────────────────────────────────────── */}
        <section id="top" aria-labelledby="naru-title" className="pt-[calc(var(--site-header-height,96px)+28px)] lg:pt-[calc(var(--site-header-height,96px)+40px)]">
          <div className={FRAME}>
            {/* DECIDED 2026-11-13 (사용자: naru.community에 맞춤): 인장을 오른쪽 위에 크게, 태그라인이 그 위로 겹쳐 지나갑니다.
                DECIDED 2026-12-10 (사용자: "overlap 된 부분들이 많음"): 겹침을 걷습니다. 1024, 768 폭에서는 태그라인이 인장 안의 "나루"를
                덮어 둘 다 읽히지 않았습니다. 인장은 오른쪽 위 그대로이고, 제목은 인장 아래에서 시작합니다. xl부터는 두 언어 모두 인장이 제목 오른쪽에 섭니다
                (제목 폭은 인장 280px과 틈 40px을 뺀 만큼). 2026-12-10 뒤 사용자("english and korean version 에 위치가 너무 바뀜"): 영문만
                인장 아래로 내려가 첫 화면이 비었습니다. 영문은 낱말이 길어 xl에서 80px로 줄여 네 줄 안에 듭니다.
                DECIDED 2026-12-23 (사용자, 스크린숏: "높이가 안맞음"): xl에서 인장 위끝은 0, 제목은 120px 아래에서 시작해 높이가 어긋났습니다.
                같은 날 사용자(1174px 스크린숏: "로고 사이즈를 줄이면 안되고 ... 동일선상에 있어야지"): lg부터 제목과 인장을 한 줄에 두고 세로 가운데를 맞춥니다.
                인장 크기는 그대로(lg 200px, xl 280px)이고, 1024px 근처에서 둘째 줄이 모자라면 제목 글자만 폭에 맞춰 100px 아래로 줄어듭니다. */}
            <div className="relative lg:flex lg:items-center lg:justify-between lg:gap-8 xl:gap-10">
              <Image
                src={locale === "en" ? "/naru/naru-master-en-v4-paper.svg" : "/naru/naru-master-v4-paper.png"}
                alt={t(naru.hero.logoAlt)}
                width={900}
                height={900}
                unoptimized={locale === "en"}
                priority
                className="absolute right-0 top-0 block h-auto w-[120px] sm:w-[200px] lg:static lg:order-2 lg:shrink-0 xl:w-[280px]"
              />
              <h1 id="naru-title" className={`relative z-10 break-keep pt-[136px] sm:pt-[216px] lg:min-w-0 lg:pt-0 ${DISPLAY} ${NAVY}`}>
                <span className="block">{t(naru.hero.titleLine1)}</span>{" "}
                <span className="block text-[#845185]">{t(naru.hero.titleLine2)}</span>
              </h1>
            </div>
            <div className="relative z-10 mt-12 lg:mt-[60px]">
              <p className={`break-keep ${LEAD} ${INK}`}><Lines text={t(C.groupIntro)} /></p>
              {/* DECIDED 2026-12-24 (사용자: "make every proposed edits", docs/home-proof-brief.md B): 첫 화면에 행동 하나. 12월이 끝나 나루가 보여 줄 첫 무대는 8월 기록입니다. */}
              <div className="mt-8">
                <Link href={naruLinks.archive} onClick={() => track("naru_cta", { src: "home-hero", to: "archive" })} className={`${BTN_PRIMARY} w-full sm:w-auto`}>{t(C.recordCta)}</Link>
              </div>
            </div>
          </div>
        </section>

        {/* ── 함께한 곳, 함께할 곳 ─────────────────────────────────────────────── */}
        <section id="events" aria-labelledby="events-title" className="mt-12 lg:mt-16">
          <div className={FRAME}>
            <h2 id="events-title" className={`break-keep ${TITLE} ${NAVY}`}>{t(C.eventsHeading)}</h2>
            <ol className={`mt-6 border-t ${RULE}`}>
              <li className={ROW}>
                <div className="flex flex-wrap items-baseline gap-x-3 lg:flex-col lg:gap-1">
                  <span className={`${BODY} font-bold ${INK}`}>{decemberEventLabel(locale)}</span>
                  <span className={`${META} tabular-nums ${SOFT}`}>{formatDecemberRange(locale)}, {DECEMBER_CITY[locale]}</span>
                </div>
                <div>
                  <p className={`break-keep ${HEADING} ${INK}`}>{t(C.decemberLine)}</p>
                  {/* DECIDED 2026-12-23 (사용자: "12월은 클릭하면 먼저 뜨는걸로"): 마감 안내 대신 열지 않았다는 한 줄. 누르면 /crossing 맨 위의 회고가 먼저 섭니다. */}
                  <div className="mt-5 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
                    <Link href="/crossing#retro" onClick={() => track("naru_cta", { src: "home-crossing", to: "crossing-retro" })} className={BTN_PRIMARY}>
                      {t(retro.homeCta)}
                    </Link>
                  </div>
                </div>
              </li>
              <li id="record" className={ROW}>
                <div className="flex flex-wrap items-baseline gap-x-3 lg:flex-col lg:gap-1">
                  <span className={`${BODY} font-bold ${INK}`}>{t(naru.events.zero100Name)}</span>
                  <span className={`${META} tabular-nums ${SOFT}`}>{t(naru.events.zero100When)}</span>
                </div>
                <div>
                  <p className={`break-keep ${BODY} ${SOFT}`}>{t(C.recordLine)}</p>
                  {/* DECIDED 2026-12-24 (사용자: "make every proposed edits", docs/home-proof-brief.md A): 홈에 8월 장면 하나. 사진 한 장과 brand 8장의 숫자 넷,
                      9팀 줄 아래 "아무도 시키지 않았어요"가 사람 이야기를 받습니다(brand 3장 원칙 4). 숫자와 글은 8월 기록(components/archive/redesign/copy.ts)과 같은 값. */}
                  <div className="mt-5 grid gap-6 sm:grid-cols-2 sm:items-start lg:gap-8">
                    {photo && (
                      <Link href={naruLinks.archive} className="relative block aspect-[4/3] overflow-hidden rounded-card bg-[#F6F4EE]">
                        <Image src={photo.src} alt={t(photo.alt)} fill sizes="(max-width: 639px) 100vw, 420px" className="object-cover" />
                      </Link>
                    )}
                    <dl className={`border-t ${RULE}`}>
                      {aug.numbers.map((n) => (
                        <div key={n.value.en} className={`grid grid-cols-[4.5rem_minmax(0,1fr)] items-baseline gap-3 border-b ${RULE} py-3`}>
                          <dt className={`${LEAD} tabular-nums ${NAVY}`}>{t(n.value)}</dt>
                          <dd className={`break-keep ${BODY} ${INK}`}>
                            {t(n.label)}
                            {"note" in n && n.note && <span className={`block ${META} ${SOFT}`}>{t(n.note)}</span>}
                          </dd>
                        </div>
                      ))}
                    </dl>
                  </div>
                  <Link href={naruLinks.archive} onClick={() => track("naru_cta", { src: "record", to: "archive" })} className={`mt-4 inline-flex ${LINK}`}>{t(C.recordCta)}</Link>
                </div>
              </li>
              <li className={ROW}>
                <span className={`${BODY} font-bold ${INK}`}>{t(naru.events.nextName)}</span>
                {/* DECIDED 2026-12-25 (사용자: "make every proposed edits"): 다음 자리를 기다리는 사람이 누를 것 하나. */}
                <div>
                  <p className={`break-keep ${BODY} ${SOFT}`}>{t(C.next)}</p>
                  <a href={links.openChat} target="_blank" rel="noopener noreferrer" onClick={() => trackOpenChat("naru-join")} className={`mt-1 ${LINK}`}>
                    {t(openChatLabels.december)}<span className="sr-only">{t({ ko: ", 새 창", en: ", opens in a new tab" })}</span>
                  </a>
                </div>
              </li>
            </ol>
          </div>
        </section>

        {/* ── 변하지 않는 두 개 ─────────────────────────────────────────────── */}
        <section id="core" aria-labelledby="core-title" className="mt-14 lg:mt-20">
          <div className={FRAME}>
            <h2 id="core-title" className={`break-keep ${TITLE} ${NAVY}`}>{t(C.coreHeading)}</h2>
            <ol className={`mt-6 border-t ${RULE}`}>
              {naru.why.cores.map((core, i) => (
                <li key={core.index} className={`grid gap-5 border-b ${RULE} py-6 lg:grid-cols-[minmax(0,1fr)_26rem] lg:gap-12 lg:py-7`}>
                  <div>
                    <h3 className={`break-keep ${LEAD} ${INK}`}>{t(C.coreTitles[i])}</h3>
                    <p className={`mt-3 break-keep ${BODY} ${SOFT}`}><Lines text={t(C.coreLines[i])} /></p>
                  </div>
                  <dl className="rounded-card bg-[#F6F4EE] px-5 py-4 lg:self-start">
                    <dt className={`${META} font-bold text-[#845185]`}>{t(naru.why.keepsLabel)}</dt>
                    <dd className={`mt-1 break-keep ${BODY} ${INK}`}><Lines text={t(C.coreKeeps[i])} /></dd>
                  </dl>
                </li>
              ))}
            </ol>
            <div className={ROW}>
              <p className={`${META} font-bold ${INK} lg:pt-1.5`}>{t({ ko: "둘이 같이 있어야 하는 이유", en: "Why the two go together" })}</p>
              <div>
                <p className={`break-keep ${HEADING} ${INK}`}>{t(C.note)}</p>
                <p className={`mt-2 break-keep ${BODY} ${SOFT}`}>{t(C.noteBody)}</p>
              </div>
            </div>
            <div className={ROW}>
              <p className={`${META} font-bold ${INK} lg:pt-1`}>{t(C.agendaLabel)}</p>
              <p className={`break-keep ${BODY} ${SOFT}`}><Lines text={t(C.agenda)} /></p>
            </div>
          </div>
        </section>

        {/* ── 일하는 방식 ─────────────────────────────────────────────── */}
        <section id="how" aria-labelledby="how-title" className="mt-14 lg:mt-20">
          <div className={FRAME}>
            <h2 id="how-title" className={`break-keep ${TITLE} ${NAVY}`}>{t(C.howHeading)}</h2>
            <ol className={`mt-6 border-t ${RULE}`}>
              {naru.how.layers.map((layer, k) => (
                <li key={layer.join.id} className={`grid gap-4 border-b ${RULE} py-5 lg:grid-cols-[11rem_minmax(0,1fr)_minmax(0,1fr)] lg:gap-8 lg:py-6`}>
                  <p className={`${META} font-bold ${k === 0 ? NAVY : INK} lg:pt-1`}>{roleName(t(layer.role))}</p>
                  <div>
                    {k === 0 ? (
                      <Image
                        src={locale === "en" ? "/naru/naru-name-en-paper.svg" : "/naru/naru-name-paper.png"}
                        alt={t({ ko: "나루", en: "NARU" })}
                        width={locale === "en" ? 857 : 604}
                        height={locale === "en" ? 142 : 168}
                        unoptimized={locale === "en"}
                        className="block h-7 w-auto"
                      />
                    ) : (
                      <h3 className={`break-keep ${HEADING} ${INK}`}>{t(layer.who)}</h3>
                    )}
                    <p className={`mt-2 break-keep ${BODY} ${SOFT}`}><Lines text={t(C.brings[k])} /></p>
                  </div>
                  <div>
                    <p className={`${META} font-bold ${INK}`}>{t({ ko: "얻는 것", en: "Gets" })}</p>
                    <p className={`mt-1 break-keep ${BODY} ${SOFT}`}><Lines text={t(C.gets[k])} /></p>
                  </div>
                </li>
              ))}
            </ol>

            {/* DECIDED 2026-12-24 (사용자: "make every proposed edits", docs/home-proof-brief.md C): 회사용 넷은 접어 둡니다. 학생에게는 길고, 회사는 눌러서 봅니다(brand 4장 홈의 기업 말). */}
            <details className="group mt-10">
              <summary className={`flex min-h-[44px] cursor-pointer list-none items-center justify-between gap-4 border-b ${RULE} pb-3 [&::-webkit-details-marker]:hidden`}>
                <h3 className={`${HEADING} ${INK}`}>{t(C.companyLabel)}</h3>
                <span className={`inline-flex items-center gap-1 ${META} font-semibold ${NAVY}`}>
                  <span className="group-open:hidden">{t({ ko: "펼쳐 보기", en: "Show" })}</span>
                  <span className="hidden group-open:inline">{t({ ko: "접기", en: "Hide" })}</span>
                  <svg aria-hidden width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" className="transition-transform duration-fast group-open:rotate-180 motion-reduce:transition-none"><path d="m6 9 6 6 6-6" /></svg>
                </span>
              </summary>
            <dl>
              {naru.how.company.map((c, i) => (
                <div key={i} className={`grid gap-1 border-b ${RULE} py-5 sm:grid-cols-[minmax(0,15rem)_minmax(0,1fr)] sm:gap-x-10 lg:grid-cols-[minmax(0,17rem)_minmax(0,1fr)] lg:py-6`}>
                  <dt className={`break-keep ${BODY} font-bold ${INK}`}>{t(c.title)}</dt>
                  <dd className={`break-keep ${BODY} ${SOFT}`}>{t(C.companyBodies[i])}</dd>
                </div>
              ))}
            </dl>
            </details>

            {/* DECIDED 2026-11-15 (사용자: "https://naru.community/crossing 이거 대로 내 version update 해줘"): naru.community 판. 운영진 줄은 버튼이
                아니라 위 목록과 같은 한 줄(이름과 부탁, 그 아래 메일 주소). */}
            <dl className={`border-b ${RULE}`}>
              <div className="grid gap-1 py-5 sm:grid-cols-[minmax(0,15rem)_minmax(0,1fr)] sm:gap-x-10 lg:grid-cols-[minmax(0,17rem)_minmax(0,1fr)] lg:py-6">
                <dt className={`break-keep ${BODY} font-bold ${INK}`}>{crew ? t(crew.join.label) : null}</dt>
                <dd className={`break-keep ${BODY} ${SOFT}`}>
                  {t(C.ask)}
                  <span className="mt-2 block">
                    {/* DECIDED 2026-12-24 (home-proof-brief D): 개인 주소를 화면 글자로 두지 않고 메일 버튼으로. 역할 주소가 생기면 data/naru.ts naruLinks.contact만 바꿉니다. */}
                    <a href={`mailto:${naruLinks.contact}`} className={`-my-3 inline-flex min-h-[44px] items-center py-3 font-semibold ${NAVY} underline decoration-naru-navy/30 underline-offset-4 hover:decoration-naru-navy`}>{t({ ko: "메일 보내기", en: "Send an email" })}</a>
                  </span>
                </dd>
              </div>
            </dl>
          </div>
        </section>

        {/* ── 왜 이런 자리가 필요한가 ─────────────────────────────────────────────── */}
        <section id="why" aria-labelledby="why-title" className="mt-14 lg:mt-20">
          <div className={FRAME}>
            <h2 id="why-title" className={`break-keep ${TITLE} ${NAVY}`}>{t(C.whyHeading)}</h2>
            <p className={`mt-4 break-keep ${HEADING} ${INK}`}>{t(C.whyLead)}</p>
            <ul className={`mt-6 border-t ${RULE}`}>
              {naru.join.needs.map((need, i) => (
                <li key={need.place.en} className={ROW}>
                  <h3 className={`${BODY} font-bold ${INK}`}>{t(need.place)}</h3>
                  <p className={`break-keep ${BODY} ${SOFT}`}>{t(C.lacks[i])}</p>
                </li>
              ))}
            </ul>
            <div className="mt-10 grid gap-6 lg:mt-12 lg:grid-cols-12 lg:gap-12">
              <p className={`break-keep ${TITLE} ${NAVY} lg:col-span-5`}><Lines text={t(C.closingStatement)} /></p>
              <div className={`flex flex-col gap-4 break-keep ${BODY} ${SOFT} lg:col-span-7 lg:pt-2`}>
                <p><Lines text={t(C.milestones)} /></p>
                {C.closingBody.map((line, i) => <p key={i}><Lines text={t(line)} /></p>)}
              </div>
            </div>
          </div>
        </section>

        <MediaSection />

        {/* ── 매니페스토 ─────────────────────────────────────────────── */}
        <section id="join-ways" aria-labelledby="manifesto-title" className="mt-14 pb-16 lg:mt-20 lg:pb-20">
          <div className={FRAME}>
            {/* DECIDED 2026-12-23 (사용자, 스크린숏: "파일이 너무 옆에 가있음"): 왼쪽 5칸 글, 오른쪽 7칸 넘기는 줄로 나눠 쪽이 상자 오른쪽 끝에 붙었습니다.
                글을 위에 두고 넘기는 줄은 상자 폭 전체에서 가운데에 섭니다. */}
            <div className="rounded-panel px-6 py-10 ring-1 ring-[#E3E0D8] sm:px-10 lg:px-12 lg:py-12">
              <div>
                <h2 id="manifesto-title" className={`${TITLE} ${INK}`}>{t(naru.join.manifesto.label)}</h2>
                <p className={`mt-3 break-keep ${BODY} ${SOFT}`}><Lines text={t(C.manifestoBody)} /></p>
              </div>
              <div className="mt-8">
                <ManifestoViewer locale={locale === "en" ? "en" : "ko"} t={t} />
              </div>
            </div>
          </div>
        </section>

        <MobileChatBar afterId="record" endId="site-footer" phone />
      </main>
      <SiteFooter page="naru" />
    </>
  );
}
