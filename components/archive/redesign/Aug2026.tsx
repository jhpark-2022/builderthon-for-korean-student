"use client";

// DECIDED 2026-11-13 (사용자: "naru.community에 맞추어서 8월까지 다 update"): 8월 기록(/2026-08)의 새 화면.
// 나루 홈, 크로싱 서울과 같은 종이 체계(components/shared/redesign)입니다. 그 전 화면(components/journey/Journey.tsx)은 그대로 둡니다.
//
//   #top       날짜, 이름, 시작한 이야기, 사진 한 장
//   #numbers   74명, 25팀, 21팀, 9팀
//   #days      8일
//   #photos    사진 열두 장(naru.record.photos)
//   #awards    순위 대신 부문으로
//   #people    연사, 피드백 패널, 멘토
//   #partners  그때의 표기 그대로
//   #media     제로백 빌더톤 기사(components/shared/MediaSection)
//   #thanks    고마운 이름들, 다음 자리
import { useState, type ReactNode } from "react";
import Image from "next/image";
import Link from "next/link";
import { useLocale } from "@/lib/LocaleContext";
import { naru } from "@/data/naru";
import Collapse from "@/components/shared/Collapse";
import PhotoLightbox, { warmPhoto } from "@/components/shared/PhotoLightbox";
import MediaSection from "@/components/shared/MediaSection";
import { SiteFooter } from "@/components/shared/SiteChrome";
import { TITLE, LEAD, HEADING, BODY, META, INK, SOFT, NAVY, RULE, FRAME, BTN_PRIMARY, Lines } from "@/components/shared/redesign";
import { aug as C } from "./copy";
import { dayNotes, preNotes, type Talk } from "./dayNotes";
import { partnerInfo } from "@/data/partnerInfo";

const ZOOM = "relative block aspect-[4/3] w-full cursor-zoom-in overflow-hidden bg-[#F6F4EE] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-naru-navy";
// DECIDED 2026-11-15 (사용자: "https://naru.community/crossing 이거 대로 내 version update 해줘"): naru.community 판. 소제목은 HEADING,
// 로고 칸은 흰 면 없이 선만, 로고 파일은 최적화 없이 그대로(unoptimized), 날짜는 08.22 꼴(copy.ts).
const SUB = `${HEADING} ${INK}`;
const CARD = "flex h-[5.5rem] items-center justify-center rounded-card px-4 ring-1 ring-[#E3E0D8] lg:h-24";
const LOGO = "block h-auto max-h-10 w-auto max-w-[8.5rem] object-contain brightness-0 opacity-75";

type Logo = { name: string; src: string; w: number; h: number };

function Chapter({ id, title, lead, last, children }: { id: string; title: string; lead?: string; last?: boolean; children: React.ReactNode }) {
  return (
    <section id={id} aria-labelledby={`${id}-title`} className={`mt-14 lg:mt-20 ${last ? "pb-16 lg:pb-20" : ""}`}>
      <div className={FRAME}>
        <div className="grid gap-4 lg:grid-cols-12 lg:gap-12">
          <h2 id={`${id}-title`} className={`break-keep ${TITLE} ${NAVY} lg:col-span-5`}>{title}</h2>
          {lead && <p className={`break-keep ${BODY} ${SOFT} lg:col-span-7 lg:pt-2`}><Lines text={lead} /></p>}
        </div>
        <div className="mt-6 lg:mt-8">{children}</div>
      </div>
    </section>
  );
}

// DECIDED 2026-12-23 (사용자: "브랜드들은 클릭하면 거기 웹사이트로 이동, 그리고 회사 소개도 나오면 좋겠음"): /crossing의 함께하는 곳과 같은 카드. 링크와 소개는 data/partnerInfo.ts.
function Logos({ list, cols }: { list: Logo[]; cols: string }) {
  const { t } = useLocale();
  return (
    <ul className={`mt-3 grid grid-cols-2 gap-x-3 gap-y-5 ${cols}`}>
      {list.map((l) => {
        const info = partnerInfo[l.name];
        // DECIDED 2026-12-23 (화면 점검 중 7): 정사각에 가까운 인장, 글자 덩어리(NUS, NTU KSA)는 높이 40px에서 작은 점처럼 보여 64px까지.
        const img = <Image src={l.src} alt={l.name} width={l.w} height={l.h} unoptimized className={l.w / l.h < 1.4 ? LOGO.replace("max-h-10", "max-h-16") : LOGO} />;
        return (
          <li key={l.name}>
            {info?.url ? (
              <a href={info.url} target="_blank" rel="noopener noreferrer" className={`${CARD} transition-colors hover:bg-[#F6F4EE] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-naru-navy`}>
                {img}<span className="sr-only">{t({ ko: ", 새 창", en: ", opens in a new tab" })}</span>
              </a>
            ) : (
              <div className={CARD}>{img}</div>
            )}
            {info?.aug && <p className={`mt-2 break-keep ${META} font-semibold ${INK}`}>{t(info.aug)}</p>}
            {info && <p className={`${info.aug ? "mt-1" : "mt-2"} line-clamp-4 min-h-[6.2em] break-keep ${META} ${SOFT} lg:line-clamp-3 lg:min-h-[4.65em]`}>{info.ko && info.en ? t({ ko: info.ko, en: info.en }) : ""}</p>}
          </li>
        );
      })}
    </ul>
  );
}

const DAY_COLS = "sm:grid-cols-[11rem_minmax(0,1fr)]";

// DECIDED 2026-12-25 (사용자: "각날을 클릭하면 좀 디테일하게"): 한 줄 전체가 버튼이고, 누르면 그날 나눈 이야기(dayNotes.ts)가 아래로 펼쳐집니다.
// 여러 날을 같이 열어 둘 수 있습니다. 접혀 있어도 글은 서버 HTML에 있습니다.
function DayRow({ id, dot, label, date, what, line, talks }: { id: string; dot: string; label: string; date: string; what: string; line?: ReactNode; talks: Talk[] }) {
  const { t } = useLocale();
  const [open, setOpen] = useState(false);
  return (
    <li className={`relative border-b ${RULE} pl-8`}>
      <span aria-hidden="true" className={`absolute left-0 top-[24px] z-10 block h-3 w-3 rounded-full ${dot}`} />
      <button
        type="button"
        aria-expanded={open}
        aria-controls={id}
        onClick={() => setOpen((v) => !v)}
        className="group flex w-full items-start justify-between gap-3 rounded-control py-4 text-left focus-visible:outline focus-visible:outline-2 focus-visible:outline-naru-navy"
      >
        <span className={`grid min-w-0 flex-1 gap-x-8 ${DAY_COLS}`}>
          <span className={`${BODY} font-bold tabular-nums ${NAVY}`}>
            {label} <span className={`ml-2 whitespace-nowrap font-semibold ${SOFT}`}>{date}</span>
          </span>
          <span className={`break-keep ${BODY} ${INK} group-hover:underline group-hover:decoration-naru-navy/30 group-hover:underline-offset-[5px]`}>{what}</span>
        </span>
        <svg aria-hidden width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" className={`mt-[6px] shrink-0 ${SOFT} transition-transform duration-fast motion-reduce:transition-none ${open ? "rotate-180" : ""}`}>
          <path d="m6 9 6 6 6-6" />
        </svg>
      </button>
      <Collapse id={id} open={open}>
        <div className={`grid gap-x-8 pb-6 pr-6 ${DAY_COLS}`}>
          <div className="flex max-w-[46rem] flex-col gap-6 sm:col-start-2">
            {line && <p className={`break-keep ${BODY} ${SOFT}`}>{line}</p>}
            {talks.map((k) => (
              <div key={k.title.en}>
                <h3 className={`break-keep ${HEADING} ${INK}`}>{t(k.title)}</h3>
                {k.by && <p className={`break-keep ${META} ${SOFT}`}>{t(k.by)}</p>}
                {k.lead && <p className={`mt-2 break-keep ${BODY} ${INK}`}>{t(k.lead)}</p>}
                <ul className={`mt-2 flex list-disc flex-col gap-2 pl-5 marker:text-naru-navy/40 ${BODY} ${INK}`}>
                  {k.points.map((pt) => (
                    <li key={pt.en} className="break-keep">{t(pt)}</li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </Collapse>
    </li>
  );
}

export default function Aug2026() {
  const { t } = useLocale();
  const photos = naru.record.photos;
  const hero = naru.eventHero;
  const [open, setOpen] = useState<number | null>(null);

  return (
    <>
      <main id="main" tabIndex={-1} className="naru-min12 bg-[#FCFBF8] focus:outline-none">
        {/* ── 히어로 ─────────────────────────────────────────────── */}
        <section id="top" aria-labelledby="aug-title" className="pt-[calc(var(--site-header-height,96px)+28px)] lg:pt-[calc(var(--site-header-height,96px)+40px)]">
          <div className={FRAME}>
            {/* DECIDED 2026-12-25 (사용자: "제로백 로고를 쓰고, 그리고 너무 아래가 비어 있음"): 제목은 제로백 워드마크(원래 색 그대로), 이름은 날짜 줄에 글자로.
                데스크톱에서 사진 위끝은 날짜 줄, 아래끝은 주최 줄과 맞습니다. */}
            <div className="grid gap-8 lg:grid-cols-12 lg:gap-12">
              <div className="flex flex-col lg:col-span-6">
                <p className={`break-keep ${HEADING} ${INK}`}>{t(C.title)}, {t(C.date)}</p>
                <h1 id="aug-title" className="mt-4">
                  <Image src="/partners/zero100-wordmark.png" alt={t(C.title)} width={602} height={127} priority unoptimized className="h-11 w-auto lg:h-16" />
                </h1>
                <p className={`mt-7 break-keep lg:mt-9 ${LEAD} ${INK}`}><Lines text={t(C.lead)} /></p>
                <p className={`mt-5 max-w-[34rem] break-keep lg:mt-auto lg:pt-5 ${BODY} ${SOFT}`}>{t(C.host)}</p>
              </div>
              <figure className="lg:col-span-6">
                <button type="button" aria-haspopup="dialog" onPointerEnter={() => warmPhoto(photos[0].src)} onClick={() => setOpen(0)} className={`${ZOOM} rounded-card`}>
                  <Image src={photos[0].src} alt={t(photos[0].alt)} fill priority sizes="(max-width: 1023px) 100vw, 560px" className="object-cover" />
                </button>
              </figure>
            </div>
          </div>
        </section>

        {/* ── 숫자 ─────────────────────────────────────────────── */}
        <Chapter id="numbers" title={t(C.numbersTitle)}>
          {/* DECIDED 2026-11-15 (naru.community 판): 숫자 넷은 네 칸 격자가 아니라 한 줄씩(숫자, 무엇, 한마디). */}
          <ol className={`border-t ${RULE}`}>
            {C.numbers.map((n, i) => (
              <li key={i} className={`flex flex-wrap items-baseline gap-x-4 gap-y-1 border-b ${RULE} py-4 lg:py-5`}>
                <span className={`w-[4.5rem] shrink-0 ${LEAD} tabular-nums ${NAVY}`}>{t(n.value)}</span>
                <span className={`break-keep ${BODY} font-semibold ${INK}`}>{t(n.label)}</span>
                {n.note && <span className={`${META} ${SOFT}`}>{t(n.note)}</span>}
              </li>
            ))}
          </ol>
        </Chapter>

        {/* ── 8일 ─────────────────────────────────────────────── */}
        <Chapter id="days" title={t(C.daysTitle)} lead={t(C.daysLead)}>
          <ol className="relative">
            <span aria-hidden="true" className="absolute bottom-6 left-[5px] top-6 w-px bg-naru-navy/25" />
            <DayRow
              id="aug-day-pre"
              dot="border-[1.5px] border-dashed border-naru-navy bg-[#FCFBF8]"
              label={t(C.pre.label)}
              date={`${C.pre.date} ${t(C.pre.dow)}`}
              what={t(C.pre.what)}
              line={<Lines text={t(C.pre.line)} />}
              talks={preNotes}
            />
            {C.days.map((d, i) => (
              <DayRow
                key={d.date}
                id={`aug-day-${i + 1}`}
                dot={i === C.days.length - 1 ? "bg-naru-orange" : "border-[1.5px] border-naru-navy bg-[#FCFBF8]"}
                label={`Day ${i + 1}`}
                date={`${d.date} ${t(d.dow)}`}
                what={t(d.what)}
                talks={dayNotes[i]}
              />
            ))}
          </ol>
        </Chapter>

        {/* ── 사진 ─────────────────────────────────────────────── */}
        <Chapter id="photos" title={t(C.photosTitle)}>
          <ul className="grid grid-cols-2 gap-2 sm:gap-3 lg:grid-cols-3">
            {photos.map((ph, i) => (
              <li key={ph.src}>
                <button type="button" aria-haspopup="dialog" onPointerEnter={() => warmPhoto(ph.src)} onClick={() => setOpen(i)} className={`${ZOOM} rounded-card`}>
                  <Image src={ph.src} alt={t(ph.alt)} fill sizes="(max-width: 1023px) 50vw, 380px" className="object-cover" />
                </button>
              </li>
            ))}
          </ul>
        </Chapter>

        {/* ── 부문 ─────────────────────────────────────────────── */}
        <Chapter id="awards" title={t(C.awardsTitle)} lead={t(C.awardsLead)}>
          <ul className={`grid border-t ${RULE} lg:grid-cols-2 lg:gap-x-12`}>
            {C.awards.map((a) => (
              <li key={a.name.en} className={`border-b ${RULE} py-5`}>
                <p className={`${HEADING} ${INK}`}>{t(a.name)}</p>
                <p className={`mt-1 break-keep ${BODY} ${SOFT}`}>{t(a.line)}</p>
              </li>
            ))}
          </ul>
        </Chapter>

        {/* ── 사람들 ─────────────────────────────────────────────── */}
        <Chapter id="people" title={t(C.peopleTitle)} lead={t(C.peopleLead)}>
          <div className="grid gap-10 lg:grid-cols-3 lg:gap-12">
            {C.people.map((g) => (
              <div key={g.label.en}>
                <h3 className={SUB}>{t(g.label)}</h3>
                <ul className={`mt-3 border-t ${RULE}`}>
                  {g.list.map((m) => (
                    // DECIDED 2026-12-23 (사용자: "여기에 사람들 얼굴 이미지들도 다 넣어줘"): 이름 앞에 얼굴 사진. 사진이 없는 분은 같은 크기의 빈 원.
                    <li key={m.name.en} className={`flex items-center gap-3 border-b ${RULE} py-3`}>
                      {m.photo ? (
                          <Image src={m.photo} alt="" width={96} height={96} className="block h-11 w-11 shrink-0 rounded-full object-cover ring-1 ring-[#E3E0D8]" />
                        ) : (
                          <span aria-hidden className="block h-11 w-11 shrink-0 rounded-full bg-[#F0EEE8] ring-1 ring-[#E3E0D8]" />
                        )}
                      <span className="min-w-0">
                        {m.linkedin ? (
                          <a href={m.linkedin} target="_blank" rel="noopener noreferrer" className={`group/in -my-2 inline-flex min-h-[44px] items-center gap-1.5 whitespace-nowrap py-2 ${BODY} font-semibold ${INK} hover:text-[#12246B]`}>
                            {t(m.name)}
                            <svg aria-hidden viewBox="0 0 16 16" className="h-3.5 w-3.5 shrink-0 text-[#6B6964] group-hover/in:text-[#12246B]"><path fill="currentColor" d="M3.6 5.9h-2v8.6h2V5.9zM2.6 1.5a1.2 1.2 0 1 0 0 2.4 1.2 1.2 0 0 0 0-2.4zM14.4 9.6c0-2.3-1.2-3.9-3.3-3.9-1.1 0-1.8.6-2.1 1.1v-.9H7v8.6h2V10c0-1.1.4-2.1 1.6-2.1s1.6 1 1.6 2.2v4.4h2.2V9.6z" /></svg>
                            <span className="sr-only">{t({ ko: "LinkedIn 프로필, 새 창", en: "LinkedIn profile, opens in a new tab" })}</span>
                          </a>
                        ) : (
                          <span className={`whitespace-nowrap ${BODY} font-semibold ${INK}`}>{t(m.name)}</span>
                        )}
                        <span className={`mt-0.5 block break-keep ${META} ${SOFT}`}>{t(m.org)}</span>
                      </span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </Chapter>

        {/* ── 함께한 곳 ─────────────────────────────────────────────── */}
        <Chapter id="partners" title={t(C.partnersTitle)} lead={t(C.partnersLead)}>
          <div className="flex flex-col gap-8">
            <div>
              <h3 className={SUB}>{t(C.hostLabel)}</h3>
              <div className="mt-3 flex items-center gap-5 rounded-card bg-[#F0EEE8] px-5 py-4 lg:px-7">
                <Image src={C.hostMark.src} alt={C.hostMark.name} width={C.hostMark.w} height={C.hostMark.h} unoptimized className="block h-7 w-auto shrink-0" />
                <span className={`min-w-0 break-keep ${META} ${SOFT}`}>{t(C.hostLine)}</span>
              </div>
              <Logos list={C.hosts} cols="sm:grid-cols-5" />
            </div>
            <div className={`border-t ${RULE} pt-6`}>
              <h3 className={SUB}>{t(C.organizersLabel)}</h3>
              <Logos list={C.organizers} cols="sm:grid-cols-3 lg:grid-cols-4" />
            </div>
            <div className={`border-t ${RULE} pt-6`}>
              <h3 className={SUB}>{t(C.sponsorsLabel)}</h3>
              <Logos list={C.sponsors} cols="sm:grid-cols-3 lg:grid-cols-4" />
            </div>
          </div>
        </Chapter>

        <MediaSection only="zero100" chapter />

        {/* ── 고마운 이름들 ─────────────────────────────────────────────── */}
        <Chapter id="thanks" title={t(C.thanksTitle)} last>
          <ul className={`border-t ${RULE}`}>
            {C.thanks.map((line) => (
              <li key={line.en} className={`border-b ${RULE} py-3 break-keep ${BODY} ${INK}`}>{t(line)}</li>
            ))}
          </ul>
          <p className={`mt-6 break-keep ${HEADING} ${NAVY}`}>{t(C.thanksClose)}</p>
          {/* DECIDED 2026-12-23 (사용자, 폰 점검 뒤 "make those edits"): 홈과 같이 열지 않았다는 문장을 빼고 회고 보기 버튼만. */}
          <div className="mt-10">
            <Link href="/crossing#retro" className={`${BTN_PRIMARY} w-full sm:w-auto`}>{t(C.nextCta)}</Link>
          </div>
        </Chapter>
      </main>

      <SiteFooter page="aug" />

      <PhotoLightbox
        photos={photos.map((ph) => ({ src: ph.src, alt: t(ph.alt), width: ph.width, height: ph.height, caption: ph.day && `${t(C.title)} ${t(ph.day)}` }))}
        index={open}
        onIndex={setOpen}
        onClose={() => setOpen(null)}
        labels={{ close: t(hero.photoClose), prev: t(hero.photoPrev), next: t(hero.photoNext) }}
      />
    </>
  );
}
