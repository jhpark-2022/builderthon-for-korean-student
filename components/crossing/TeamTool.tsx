"use client";

// ─────────────────────────────────────────────────────────────────────────────
// /crossing/team. 모든 팀이 같이 보는 멘토 시간표와 Day 2, Day 3 미션 인증(2026-10-17).
//
// DECIDED 2026-10-17 (사용자: "너무 뭐가 많은데? 그냥 timetable where team can put in their available, 다른 팀과 공유"):
// wejoinin처럼 표 하나입니다. 줄은 한 시간(정각, 2026-11-02), 칸은 멘토. 팀을 고르고 빈 칸을 누르면 그 팀 이름이 40분 들어가고,
// 앞뒤 10분은 "쉬는 10분"으로 막힙니다(규칙의 정본은 DB 제약, lib/crossingOps.ts). 팀 코드는 없습니다.
// 고른 팀은 이 기기의 localStorage에만 둡니다. 폰에서 표가 넓으면 표만 옆으로 밉니다(페이지는 밀리지 않음).
// DECIDED 2026-10-18 (사용자: "멘토링 슬롯을 넣을때도 무슨 트랙인지에 따라서 슬롯 색깔이 달라졌으면"): 넣은 칸은 그 팀의
// 트랙 색(lib/crossingOps.ts TRACK_TINTS)으로 칠합니다. 우리 팀은 주황 대신 흰 테두리로 가립니다(주황은 트랙 색과 겹침).
// ─────────────────────────────────────────────────────────────────────────────

import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { useLocale } from "@/lib/LocaleContext";
import { BODY, META, SUBTITLE } from "@/components/ui/typography";
import { buttonClass } from "@/components/ui/Button";
import LocaleToggle from "@/components/LocaleToggle";
import { teamCopy as c, mentorTitle } from "@/data/crossingTeam";
import {
  BUFFER_MINUTES, bookingGate, isPhoneUA, PROOF_DAYS, PROOF_MAX_BYTES, PROOF_TYPES, dayDate, fitsWindow, fmtKst, isProofDay, proofKindsFor, slotClosed, slotState, slotStarts, trackTint,
  type ProofDay, type ProofKind, type Track, type Window,
} from "@/lib/crossingOps";

const TEAM_KEY = "crossing-team";
// 2026-10-26 (사용자: "색깔이 좀 더 다채로우면 좋을거 같기는 함 for the teams"): 팀 칸의 트랙 색을 더 진하게.
// 그 전 22%(38) 한 겹. 이제 왼쪽 위 45%에서 오른쪽 아래 25%로(brand 10장 그라데이션 방향), 왼쪽 띠 4px. 색은 그대로 트랙 네 색입니다.
// 2026-11-05 (종이): 칸은 그라데이션 대신 트랙 색 12% 단색, 왼쪽 띠 4px. "우리 팀"은 남색 2px 테두리.
const SLOT_ALPHA = "1F", SLOT_ALPHA_END = "1F";
const MIN = 60_000;
type Bk = { id: string; team: string; track: string; startsAt: string; endsAt: string };
type Mentor = { id: string; name: string; nameEn?: string; field: string | null; place?: string | null; windows: Window[]; bookings: Bk[] };
type Proof = { id: string; day: number; kind: ProofKind; createdAt: string; sizeBytes?: number };

const load = (k: string) => { try { return localStorage.getItem(k) ?? ""; } catch { return ""; } };
const save = (k: string, v: string) => { try { localStorage.setItem(k, v); } catch { /* 저장 못 해도 화면은 돕니다 */ } };

export default function TeamTool() {
  const { t, locale } = useLocale();
  const [day, setDay] = useState<ProofDay>(2);
  const [teams, setTeams] = useState<string[]>([]);
  const [tracks, setTracks] = useState<Track[]>([]);
  const [teamTracks, setTeamTracks] = useState<Record<string, string>>({});
  const [mentors, setMentors] = useState<Mentor[] | null>(null);
  const [team, setTeam] = useState(""); // 팀 이름. 따로 만드는 ID는 없습니다
  const [pending, setPending] = useState<{ m: string; r: number } | null>(null); // 넣기 전에 한 번 묻는 칸
  const [msg, setMsg] = useState<string | null>(null);
  const [busy, setBusy] = useState(false);
  const [loaded, setLoaded] = useState(false); // 2026-11-06 (F5): 팀 목록을 한 번 읽은 뒤에만 "팀 없음"을 그립니다.

  useEffect(() => {
    setTeam(load(TEAM_KEY));
    // 홈의 Day 1, 2, 3 카드 버튼이 ?day=N으로 엽니다(2026-10-17).
    const d = Number(new URLSearchParams(window.location.search).get("day"));
    if (isProofDay(d)) setDay(d);
  }, []);
  // DECIDED 2026-10-26 (사용자: "여기에 있는 기능들은 폰으로는 할 수 없도록 for the participants", 이어서 사진과 PDF는 폰에서도):
  // 폰에서는 칸을 넣지 못하고 시간표는 보기만 합니다. 판정은 서버(app/api/crossing/mentoring, isPhoneUA)와 같은 기준입니다.
  const [phone, setPhone] = useState(false);
  useEffect(() => { setPhone(isPhoneUA(navigator.userAgent)); }, []);
  // DECIDED 2026-10-17 (사용자: "day 1으로 들어왔을때는 timetable은 disable, 팀 이름을 넣던 말던"): Day 1 탭에서는 시간표가 늘 잠깁니다.
  const timetableLocked = day === 1;
  // 2026-10-26: 안내 줄에 쓰는 지금 상태. 칸마다의 판정은 bookingGate가 합니다. 시간표를 다시 읽을 때(20초) 같이 새로 셉니다.
  // 2026-11-03 (끝에서 끝 시험): 이 페이지는 빌드 때 미리 그려져서, 렌더 중에 Date.now()를 읽으면 빌드 시각이 HTML에 박힙니다
  // (12.18 12:00이 지나도 첫 화면에 "아직 열리지 않았습니다"). 지금 시각은 화면이 뜬 뒤 브라우저에서 읽고, 시간표를 다시 읽을 때 같이 새로 셉니다.
  const [now, setNow] = useState(0);
  useEffect(() => { setNow(Date.now()); }, [mentors]);
  const notYet = now > 0 && bookingGate(now) === "not_yet";

  // 2026-11-06: ?day=3으로 들어오면 첫 그림의 Day 2 응답이 Day 3 응답보다 늦게 와서 Day 3 탭에 Day 2 멘토가 남을 수 있었습니다. 지금 탭이 아닌 날의 응답은 버립니다.
  const dayNow = useRef(day);
  dayNow.current = day;
  const refresh = useCallback(async () => {
    const r = await fetch(`/api/crossing/mentoring?day=${day}`, { cache: "no-store" });
    if (dayNow.current !== day) return;
    if (!r.ok) { setMsg(t(c.errGeneric)); return; }
    const j = await r.json();
    if (dayNow.current !== day) return;
    setTeams(j.teams ?? []); setTracks(j.tracks ?? []); setTeamTracks(j.teamTracks ?? {}); setMentors(j.mentors ?? []);
    setLoaded(true);
  }, [day]);
  useEffect(() => { setMentors(null); setMsg(null); setPending(null); void refresh(); }, [refresh]);
  // 다른 팀이 넣은 칸이 보이도록 20초마다 다시 읽습니다.
  useEffect(() => { const id = setInterval(refresh, 20_000); return () => clearInterval(id); }, [refresh]);

  // DECIDED 2026-11-03 (사용자): 줄은 멘토들의 칸 시작 시각을 모은 것입니다(정각, 2026-11-02). 줄은 10시부터 15시까지 여섯이 이어집니다(점심 없음, 0019).
  const rows = useMemo(() => [...new Set((mentors ?? []).flatMap((m) => slotStarts(m.windows)))].sort((a, b) => a - b), [mentors]);

  // DECIDED 2026-10-17 (사용자: "팀 선택을 해야 업로드나 시간표에 슬롯 넣는 것이 풀리는 걸로"): 목록에 있는 팀을 골라야
  // 인증 올리기와 칸 넣기가 풀립니다. 그 전에는 두 영역이 보이되 잠겨 있습니다.
  const picked = teams.includes(team) ? team : "";
  const noTeams = loaded && teams.length === 0;
  const mine = (mentors ?? []).flatMap((m) => m.bookings.filter((b) => b.team === picked));
  const trackOf = (id: string | undefined) => tracks.find((x) => x.id === id);
  const tintOf = (id: string | undefined) => trackTint(trackOf(id)?.color);
  const myTint = tintOf(teamTracks[picked]);

  const call = async (method: "POST" | "DELETE", body: object) => {
    setBusy(true); setMsg(null);
    const r = await fetch("/api/crossing/mentoring", { method, headers: { "content-type": "application/json" }, body: JSON.stringify(body) });
    if (!r.ok) {
      const e = (await r.json().catch(() => ({}))).error;
      setMsg(t(e === "taken" ? c.errTaken : e === "team_gap" ? c.errGap : e === "closed" ? c.errClosed : e === "past" ? c.errPast
        : e === "not_yet" ? c.errNotYet : e === "phone" ? c.errPhone : c.errGeneric));
    }
    setPending(null); setBusy(false); void refresh();
  };

  const cell = (m: Mentor, r: number) => {
    const b = m.bookings.find((x) => Date.parse(x.startsAt) <= r && r < Date.parse(x.endsAt));
    // 2026-11-03: 그 멘토가 받지 않는 시간(다른 반나절)은 "지남"보다 먼저 빈칸으로 끝냅니다.
    if (!b && !fitsWindow(r, m.windows)) return <td key={m.id} className="border-l border-white/5 bg-naru-ink/60" />;
    if (b) {
      // DECIDED 2026-10-18 (사용자: "두개의 상자 불편함. 하나의 상자면 좋겠음"): 40분 칸이 30분 줄 둘에 걸쳐도
      // 첫 줄의 칸이 그 줄들을 합쳐(rowSpan) 상자 하나로 그립니다. 뒤 줄에는 칸을 그리지 않습니다.
      const s = Date.parse(b.startsAt), e = Date.parse(b.endsAt);
      const span = rows.filter((x) => s <= x && x < e);
      if (span[0] !== r) return null;
      const ours = b.team === picked;
      // 칸의 색은 그 팀의 트랙(2026-10-18). 왼쪽 띠는 진하게, 바탕은 옅게. 우리 팀은 흰 테두리.
      const tint = tintOf(b.track);
      return (
        <td key={m.id} rowSpan={span.length} className="border-l border-white/5 p-0 align-top">
          <div title={trackOf(b.track) ? t(trackOf(b.track)!.label) : undefined}
            // 띠와 흰 테두리를 한 그림자에 둡니다(Tailwind ring도 그림자라 따로 쓰면 하나가 지워짐).
            // DECIDED 2026-10-21 (시각 통일): 예약 높이는 걸친 45px 시간표 줄 수입니다.
            className="rounded-control"
            style={{ minHeight: `${span.length * 45}px`, background: `${tint}${SLOT_ALPHA}`, boxShadow: `inset 4px 0 0 ${tint}${ours ? ", inset 0 0 0 2px #12246B" : ""}` }}>
            {/* 한 번 넣은 칸은 바꾸지 못합니다(2026-10-17). 우리 팀 칸도 이름만 보입니다. */}
            <span className={`block truncate py-1.5 pl-2.5 pr-1 ${META} font-bold ${ours ? "text-white" : "text-white/85"}`}>{b.team}</span>
            <span className={`block pb-1.5 pl-2.5 ${META} tabular-nums text-white/70`}>{fmtKst(s)}~{fmtKst(e)}</span>
          </div>
        </td>
      );
    }
    const gap = m.bookings.some((x) => {
      const s = Date.parse(x.startsAt), e = Date.parse(x.endsAt);
      return (r >= s - BUFFER_MINUTES * MIN && r < s) || (r >= e && r < e + BUFFER_MINUTES * MIN);
    });
    if (gap) return <td key={m.id} className={`border-l border-white/5 bg-[repeating-linear-gradient(45deg,rgba(20,20,24,0.07)_0_4px,transparent_4px_8px)] px-2 ${META} text-white/70`}>{t(c.gap)}</td>;
    // 2026-10-26 (사용자: 지난 칸이 막힌 것이 보이게, 넣은 팀의 칸은 그대로 남게): 시작 시각이 지난 빈칸은 빗금과 "지남"입니다.
    // 쉬는 10분과 같은 빗금이되 더 흐립니다. 팀이 넣은 칸은 위에서 먼저 그려져 시간이 지나도 그대로 남습니다.
    if (r < (now || Date.now())) return <td key={m.id} className={`border-l border-white/5 bg-[repeating-linear-gradient(45deg,rgba(20,20,24,0.045)_0_4px,transparent_4px_8px)] px-2 ${META} text-white/55`}>{t(c.past)}</td>;
    // DECIDED 2026-11-08 (docs/booking-cutoff-brief.md C4, D4): 닫힌 칸(오전은 전날, 오후는 그날 12:00)은 빗금 없이 회색 글자 "닫힘", "+"는 없습니다.
    // 지금 시각을 읽기 전(now 0)에는 닫힘을 그리지 않습니다(빌드 시각이 박히지 않게, 아래 gated).
    if (now > 0 && (day === 2 || day === 3) && slotClosed(day, r, now)) return <td key={m.id} className={`border-l border-white/5 px-2 ${META} text-caption`}>{t(c.legendClosed)}</td>;
    const free = fitsWindow(r, m.windows) && slotState(r, m.bookings, [], now || Date.now()) === "open";
    // 2026-10-26: Day 1 12:00 전에는 닫혀 있습니다(bookingGate). 닫힌 칸도 흐린 "+"로 보입니다.
    const gated = now === 0 || notYet; // 지금 시각을 읽기 전(첫 그림)에는 잠가 둡니다
    const ok = !phone && !timetableLocked && !gated && !!picked && free && slotState(r, m.bookings, mine, now) === "open";
    const asking = pending?.m === m.id && pending.r === r;
    const locked = (phone || timetableLocked || gated || !picked) && free; // 팀을 고르면 열릴 칸: "+"를 흐리게 보여 줍니다
    return (
      <td key={m.id} className="border-l border-white/5 p-0">
        <button type="button" disabled={!ok || busy} aria-label={`${m.name} ${fmtKst(r)}`}
          // 바꿀 수 없으니 두 번 누릅니다: 처음은 "넣기?"로 묻고, 같은 칸을 한 번 더 누르면 넣습니다.
          onClick={() => (asking ? (setPending(null), call("POST", { team: picked, mentorId: m.id, startsAt: new Date(r).toISOString() })) : setPending({ m: m.id, r }))}
          // 묻는 칸은 우리 팀의 트랙 색으로 미리 칠합니다(넣으면 이 색이 됩니다).
          style={asking ? { background: `${myTint}${SLOT_ALPHA}`, borderColor: myTint } : undefined}
          // 2026-11-06 (사용자, 스크린숏: "오전에 되는 분이 있고, 오후에 되는 분들이 나누어져있는데, 그 구분이 없는거 같음"): F6로 "+"를 지우자 받는 칸과
          // 받지 않는 시간이 똑같이 비어 보였습니다. 그 멘토가 받는 칸은 아직 못 눌러도 테두리 상자로 그립니다(멘토 페이지의 "빈 칸" 상자와 같은 모양).
          className={`min-h-[44px] w-full rounded-control px-1 py-2 ${META} transition-colors duration-fast ${asking ? "border font-bold text-white" : ok ? "border border-white/10 bg-white/[0.02] text-naru-muted hover:border-accent/40 hover:bg-accent/10 hover:text-accent" : locked ? "cursor-default border border-white/10 bg-white/[0.02]" : "text-transparent"}`}>
          {/* DECIDED 2026-11-06 (docs/first-click-brief.md F6, D4 빈 칸): 누를 수 없는 칸에는 "+"를 그리지 않습니다. 열리는 시각은 위 안내 줄이 말합니다. */}
          {asking ? t(c.confirmPut) : ok ? "+" : ""}
        </button>
      </td>
    );
  };

  // DECIDED 2026-10-26 (사용자: "main에 있는 웹사이트 디자인 기준으로 시간표와 인증 페이지의 UI/UX를 바꿔줘"): 2026-10-26 kwan-design의 문법을 따릅니다.
  // 뉴트럴 잉크 바탕, 면은 card-base/card-sunken/card-tint, 강조는 블루(accent) 하나, 캡션 톤(naru-muted). 주황 안내 글씨는 없앴습니다.
  // 규칙 여섯은 같은 모양 카드 여섯 장(UI Craft가 꼽는 템플릿 문법)이 아니라 한 판 안의 목록입니다. 글자 크기는 SUBTITLE, BODY, META.
  const dayLabel = (d: number) => dayDate(d).slice(5).replace("-", ".");
  // 맡은 반나절: "오전 10:00~13:00". 시작이 KST 12시 전이면 오전.
  const halfDay = (ws: Window[]) => ws.map((w) => {
    const a = Date.parse(w.startsAt), b = Date.parse(w.endsAt);
    const am = new Date(a + 9 * 3600_000).getUTCHours() < 12;
    return `${t(am ? { ko: "오전", en: "AM" } : { ko: "오후", en: "PM" })} ${fmtKst(a)}~${fmtKst(b)}`;
  }).join(", ");
  return (
    <main id="main" className="min-h-screen bg-naru-ink px-4 pb-24 pt-4 text-naru-text">
      <div className="mx-auto flex max-w-5xl flex-col gap-[32px]">
        {/* 2026-10-23 (모바일 점검): /match와 같은 머리(돌아가기, EN/KR). */}
        <header className="flex min-h-[44px] items-center justify-between">
          <a href="/crossing" className={`-my-3 inline-flex min-h-[44px] items-center py-3 ${BODY} font-semibold text-naru-muted transition-colors hover:text-white`}>← {t(c.back)}</a>
          <LocaleToggle />
        </header>

        <div className="flex flex-col gap-[16px]">
          <h1 className={`${SUBTITLE} font-bold tracking-[-0.02em] text-white`}>{t(c.title)}</h1>
          {/* 팀과 날 고르기: 한 판 안에 셀렉트와 세그먼트 */}
          <div className="card-base flex flex-col gap-[16px] rounded-card p-[20px] sm:flex-row sm:items-end sm:justify-between sm:p-[24px]">
            <div className="flex flex-col gap-[8px]">
              <label htmlFor="team" className={`${META} font-semibold text-naru-muted`}>{t(c.teamLabel)}</label>
              <div className="relative">
                <select id="team" disabled={noTeams} aria-describedby={noTeams ? "team-later" : undefined} value={teams.includes(team) ? team : ""} onChange={(e) => { setTeam(e.target.value); save(TEAM_KEY, e.target.value); }}
                  className={`min-h-[44px] w-full min-w-[14rem] appearance-none rounded-control border border-white/10 bg-naru-surface-2 py-2 pl-3 pr-10 ${BODY} text-white transition-colors focus-visible:border-accent/60 focus-visible:outline-none disabled:cursor-default disabled:opacity-60 sm:w-auto`}>
                  <option value="">{t(c.teamPick)}</option>
                  {teams.map((x) => <option key={x} value={x}>{trackOf(teamTracks[x]) ? `${x} (${t(trackOf(teamTracks[x])!.label)})` : x}</option>)}
                </select>
                {!noTeams && <svg aria-hidden width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 text-naru-muted"><path d="m6 9 6 6 6-6" /></svg>}
              </div>
              {/* DECIDED 2026-11-06 (docs/first-click-brief.md F5): 팀이 0이면 select를 끄고 왜 비었는지 한 줄. */}
              {noTeams && <p id="team-later" className={`${META} text-naru-muted`}>{t(c.teamsLater)}</p>}
            </div>
            <div role="tablist" aria-label="Day" className="card-sunken inline-flex w-full rounded-full p-1 sm:w-auto">
              {PROOF_DAYS.map((d) => (
                <button key={d} role="tab" aria-selected={day === d} type="button" onClick={() => setDay(d)}
                  className={`min-h-[44px] flex-1 rounded-full px-4 ${BODY} font-semibold transition-colors duration-fast sm:flex-none ${day === d ? "bg-naru-surface-2 text-white shadow-[0_1px_2px_rgb(0_0_0/0.4)]" : "text-naru-muted hover:text-white"}`}>
                  <span className={day === d ? "text-accent" : ""}>{t(c.dayTab)} {d}</span> <span className={`${META} font-normal text-naru-muted`}>{dayLabel(d)}</span>
                </button>
              ))}
            </div>
          </div>
          {!picked && <Note>{t(timetableLocked ? c.pickFirstDay1 : c.pickFirst)}</Note>}
        </div>

        {msg && <p role="alert" className={`${META} text-rose-300`}>{msg}</p>}
        {/* DECIDED 2026-10-26 (사용자: "1일차에는 멘토 시간표가 없어야함"): Day 1 탭에서는 시간표 절 전체를 그리지 않습니다. */}
        {timetableLocked && <Note>{t(c.day1BookHint)}</Note>}
        {!timetableLocked && (
        <section aria-labelledby="tt-h" className="flex flex-col gap-[16px]">
          <div className="flex flex-col gap-[8px]">
            <h2 id="tt-h" className={`${SUBTITLE} font-bold tracking-[-0.02em] text-white`}>{t(c.timetableHeading)}</h2>
            <p className={`flex items-center gap-[8px] ${META} text-naru-muted`}>
              <span aria-hidden className="text-accent"><RuleIcon name="doc" size={16} /></span>{t(c.carry)}
            </p>
          </div>

          {/* DECIDED 2026-11-03 (사용자): 규칙 카드 여섯 장을 한 줄 안내로. 남긴 규칙은 한 번에 한 칸(40분), 12.18 12:00 열림, 넣으면 못 바꿈.
              두 번 눌러 넣기, 정각과 앞뒤 10분은 표가 보여 주므로 설명하지 않습니다. 이동 시간 한 줄을 더합니다(같은 날 사용자).
              2026-11-08 (docs/booking-cutoff-brief.md): 첫 줄을 마감과 2시간 간격으로(한 번에 한 칸은 없앰). */}
          <div className="card-sunken flex flex-col gap-[8px] rounded-card px-[20px] py-[16px]">
            <p className={`flex items-start gap-[10px] ${BODY} text-white`}>
              <span aria-hidden className="mt-[3px] shrink-0 text-naru-muted"><RuleIcon name="clock" size={18} /></span>{t(c.rulesLine)}
            </p>
            <p className={`flex items-start gap-[10px] ${META} leading-relaxed text-naru-muted`}>
              <span aria-hidden className="mt-[1px] shrink-0"><RuleIcon name="walk" size={16} /></span>{t(c.travelLine)}
            </p>
          </div>

          {phone && <Note tone="accent">{t(c.phoneNotice)}</Note>}
          {!phone && notYet && <Note tone="accent">{t(c.notYet)}</Note>}

          {/* 2026-11-08 (C4): 범례에 "닫힘"을 더합니다. 칸에 그리는 글자와 같은 모양(회색 글자)입니다. */}
          {(tracks.length > 0 || !!rows.length) && (
            <div className="flex flex-wrap items-center gap-x-4 gap-y-2">
              {tracks.map((x) => (
                <span key={x.id} className={`flex items-center gap-2 ${META} ${teamTracks[picked] === x.id ? "font-semibold text-white" : "text-naru-muted"}`}>
                  <span aria-hidden className="h-3 w-5 rounded-inner" style={{ background: `${trackTint(x.color)}${SLOT_ALPHA}`, boxShadow: `inset 4px 0 0 ${trackTint(x.color)}` }} />
                  {t(x.label)}
                </span>
              ))}
              {tracks.length > 0 && <span className={`${META} text-naru-muted`}>{t(c.trackLegend)}</span>}
              {!!rows.length && <span className={`${META} text-caption`}>{t(c.legendClosed)}</span>}
            </div>
          )}

          {mentors && !rows.length && !timetableLocked && <p className={`${BODY} text-naru-muted`}>{t(c.noMentors)}</p>}
          {/* 2026-10-23 (모바일 점검): 폰에서 표가 옆으로 굴러간다는 한 줄과 오른쪽 끝 페이드. */}
          {!!rows.length && <p className={`${META} text-naru-muted sm:hidden`}>{t(c.swipeHint)}</p>}
          {!!rows.length && (
            <div className="card-base overflow-x-auto rounded-card max-sm:[mask-image:linear-gradient(to_right,#000_calc(100%_-_32px),transparent)]">
              <table className="w-full min-w-max border-collapse">
                <thead>
                  <tr className="bg-naru-surface-2">
                    <th className={`sticky left-0 z-10 bg-naru-surface-2 px-3 py-3 text-left ${META} font-semibold text-naru-muted`}>{t(c.time)}</th>
                    {mentors!.map((m) => (
                      <th key={m.id} className="min-w-[120px] border-l border-white/5 px-2 py-3 text-left align-bottom">
                        <span className={`block ${META} font-semibold text-white`}>{mentorTitle(m.name, locale, m.nameEn)}</span>
                        {/* 2026-11-06 (사용자: 오전, 오후 멘토의 구분): 그날 맡은 반나절. 안내 PDF 4쪽(멘토님별 맡으신 시간)과 같은 말. */}
                        {m.windows.length > 0 && <span className={`block ${META} font-normal tabular-nums text-accent`}>{halfDay(m.windows)}</span>}
                        {m.field && <span className={`block ${META} font-normal text-naru-muted`}>{m.field}</span>}
                        {/* DECIDED 2026-11-08 (docs/booking-cutoff-brief.md C6): 팀이 고를 근거가 이름뿐이라 소속 아래 장소(0022 place). 비어 있으면 그리지 않습니다. */}
                        {m.place && <span className={`block ${META} font-normal text-naru-muted`}>{m.place}</span>}
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {rows.map((r) => (
                    <tr key={r} className="h-[45px] border-t border-white/5">
                      <th scope="row" className={`sticky left-0 z-10 bg-naru-surface px-3 py-1 text-left ${META} font-normal tabular-nums text-naru-muted`}>{fmtKst(r)}</th>
                      {mentors!.map((m) => cell(m, r))}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </section>
        )}

        {/* DECIDED 2026-11-06 (docs/first-click-brief.md F4, D3 순서 바꾸기): 팀 고르기 → 멘토 시간표 → 미션 인증. 버튼과 제목은 시간표를 먼저 말하는데
            업로드 상자가 먼저 보였습니다. 그 전(2026-10-17 사용자: "인증 올리는 거를 테이블 위로")은 인증이 위. Day 1 탭은 시간표가 없어 PDF 올리기만. */}
        <Proofs team={picked} day={day} phone={phone} />
      </div>
    </main>
  );
}

/** 한 줄 안내. 기본은 캡션 톤, accent는 블루 점과 옅은 블루 면(상태 안내). 주황은 쓰지 않습니다(2026-10-26 뉴트럴 UI). */
function Note({ children, tone = "muted" }: { children: React.ReactNode; tone?: "muted" | "accent" }) {
  return (
    <p className={`flex items-start gap-[10px] rounded-card px-[14px] py-[10px] ${META} leading-relaxed ${tone === "accent" ? "card-tint text-white" : "card-sunken text-naru-text"}`}>
      <span aria-hidden className={`mt-[6px] h-[6px] w-[6px] shrink-0 rounded-full ${tone === "accent" ? "bg-accent" : "bg-naru-muted"}`} />
      <span>{children}</span>
    </p>
  );
}

/** 시간표 규칙 카드의 아이콘(2026-10-26). 선 두께 2, 20px. */
function RuleIcon({ name, size = 20 }: { name: string; size?: number }) {
  const p = { width: size, height: size, viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: 2, strokeLinecap: "round" as const, strokeLinejoin: "round" as const };
  switch (name) {
    case "tap": return <svg {...p}><path d="M9 11V5a2 2 0 0 1 4 0v6" /><path d="M13 10a2 2 0 0 1 4 0v2" /><path d="M17 11a2 2 0 0 1 4 0v4a7 7 0 0 1-7 7h-1a7 7 0 0 1-5.6-2.8L4 15.5a2 2 0 0 1 3-2.6L9 15" /></svg>;
    case "clock": return <svg {...p}><circle cx="12" cy="12" r="9" /><path d="M12 7v5l3 2" /></svg>;
    case "two": return <svg {...p}><rect x="3" y="4" width="18" height="6" rx="2" /><rect x="3" y="14" width="18" height="6" rx="2" /></svg>;
    case "lock": return <svg {...p}><rect x="5" y="11" width="14" height="9" rx="2" /><path d="M8 11V8a4 4 0 0 1 8 0v3" /></svg>;
    case "open": return <svg {...p}><rect x="3" y="5" width="18" height="16" rx="2" /><path d="M3 10h18M8 3v4M16 3v4" /><path d="m9 15 2 2 4-4" /></svg>;
    case "today": return <svg {...p}><circle cx="12" cy="12" r="4" /><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4" /></svg>;
    case "upload": return <svg {...p}><path d="M12 15V4" /><path d="m7 9 5-5 5 5" /><path d="M5 15v3a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2v-3" /></svg>;
    case "image": return <svg {...p}><rect x="3" y="4" width="18" height="16" rx="2" /><circle cx="9" cy="10" r="2" /><path d="m21 16-5-5-9 9" /></svg>;
    case "check": return <svg {...p}><path d="m5 12.5 4.5 4.5L19 7.5" /></svg>;
    case "walk": return <svg {...p}><circle cx="13" cy="4" r="2" /><path d="m9 20 3-6 3 3v4M6 12l3-4 4 1 3 4M12 14l-2-3" /></svg>;
    default: return <svg {...p}><path d="M14 3H7a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V8z" /><path d="M14 3v5h5M9 13h6M9 17h4" /></svg>;
  }
}

/** 사진은 긴 변 2000px JPEG로 줄여 올립니다. 브라우저가 못 여는 형식(HEIC 등)은 그대로. */
async function shrink(file: File): Promise<Blob> {
  if (!file.type.startsWith("image/") || file.type.includes("heic") || file.type.includes("heif")) return file;
  try {
    const bmp = await createImageBitmap(file);
    const k = Math.min(1, 2000 / Math.max(bmp.width, bmp.height));
    const cv = document.createElement("canvas");
    cv.width = Math.round(bmp.width * k); cv.height = Math.round(bmp.height * k);
    cv.getContext("2d")!.drawImage(bmp, 0, 0, cv.width, cv.height);
    const out = await new Promise<Blob | null>((res) => cv.toBlob(res, "image/jpeg", 0.85));
    return out && out.size < file.size ? out : file;
  } catch {
    return file;
  }
}

function Proofs({ team, day, phone }: { team: string; day: ProofDay; phone: boolean }) {
  const { t } = useLocale();
  const [proofs, setProofs] = useState<Proof[]>([]);
  const [state, setState] = useState<Record<ProofKind, "idle" | "uploading">>({ photo: "idle", pdf: "idle" });
  const [msg, setMsg] = useState<string | null>(null);

  const refresh = useCallback(async () => {
    if (!team) { setProofs([]); return; } // 팀을 고르기 전에는 잠겨 있습니다
    const r = await fetch(`/api/crossing/proofs?team=${encodeURIComponent(team)}`, { cache: "no-store" });
    if (r.ok) setProofs((await r.json()).proofs);
  }, [team]);
  useEffect(() => { void refresh(); }, [refresh]);

  // DECIDED 2026-10-26 (사용자: "업로드는 한번만 가능하도록 해, 그러니까 하루 끝나기 전에 신중한 업로드 부탁"):
  // 파일을 고르면 바로 올리지 않고 이름과 크기를 보여 주며 한 번 더 묻습니다("이 파일로 올리기"). 올린 뒤에는 고르기 버튼이 사라집니다.
  // 서버도 팀, 날, 종류마다 한 번만 받습니다(app/api/crossing/proofs, already).
  const [picked, setPicked] = useState<Partial<Record<ProofKind, { name: string; blob: Blob; type: string }>>>({});
  const tooBig = (kind: ProofKind) => t(c.proofTooBig).replace("{mb}", String(PROOF_MAX_BYTES[kind] / 1024 / 1024));
  const errOf = (e: unknown, kind: ProofKind) => (e === "too_big" ? tooBig(kind) : e === "already" ? t(c.proofAlready) : null);

  const choose = async (kind: ProofKind, file: File) => {
    setMsg(null);
    if (!PROOF_TYPES[kind].includes(file.type)) { setMsg(t(c.proofBadType)); return; }
    const blob = kind === "photo" ? await shrink(file) : file;
    if (blob.size > PROOF_MAX_BYTES[kind]) { setMsg(tooBig(kind)); return; }
    setPicked((p) => ({ ...p, [kind]: { name: file.name, blob, type: blob.type || file.type } }));
  };

  const upload = async (kind: ProofKind) => {
    const f = picked[kind];
    if (!f) return;
    setMsg(null);
    setState((s) => ({ ...s, [kind]: "uploading" }));
    try {
      const post = (body: object) => fetch("/api/crossing/proofs", { method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify({ team, ...body }) });
      const s = await post({ action: "sign", day, kind, contentType: f.type, size: f.blob.size });
      if (!s.ok) { setMsg(errOf((await s.json().catch(() => ({}))).error, kind)); throw new Error("sign"); }
      const { path, signedUrl } = await s.json();
      if (!(await fetch(signedUrl, { method: "PUT", headers: { "content-type": f.type }, body: f.blob })).ok) throw new Error("put");
      const cf = await post({ action: "confirm", path });
      if (!cf.ok) { setMsg(errOf((await cf.json().catch(() => ({}))).error, kind)); throw new Error("confirm"); }
      setPicked((p) => ({ ...p, [kind]: undefined }));
    } catch {
      setMsg((m) => m ?? t(c.errGeneric));
    }
    void refresh();
    setState((x) => ({ ...x, [kind]: "idle" }));
  };
  // 날이나 팀을 바꾸면 골라 둔 파일은 버립니다(다른 날 상자에 올라가지 않게).
  useEffect(() => { setPicked({}); setMsg(null); }, [day, team]);

  const [dragOver, setDragOver] = useState<ProofKind | null>(null);

  const slot = (kind: ProofKind) => {
    const latest = proofs.find((p) => p.day === day && p.kind === kind);
    const up = state[kind] === "uploading";
    const off = up || !team;
    // DECIDED 2026-11-06 (docs/first-click-brief.md F7): 팀이 없으면 고르기 알약을 숨기고 "팀을 고르면 올릴 수 있습니다", 커서 기본. 눌러도 조용했습니다.
    const noTeam = !team && !up;
    const f = picked[kind];
    const mb = (n: number) => `${(n / 1024 / 1024).toFixed(1)}MB`;
    const limit = t(kind === "photo" ? c.proofLimitPhoto : c.proofLimitPdf).replace("{mb}", String(PROOF_MAX_BYTES[kind] / 1024 / 1024));
    const title = t(kind === "photo" ? c.proofPhoto : day === 1 ? c.proofPdfDay1 : day === 3 ? c.proofPdfDay3 : c.proofPdf);
    // 폰: 사진은 갤러리(accept image/*), PDF는 파일 앱. 노트북: 끌어다 놓기 또는 고르기(2026-10-26).
    const pickLabel = phone ? t(kind === "photo" ? c.proofPickPhotoPhone : c.proofPickPdfPhone) : t(c.proofPick);
    const input = (
      <input type="file" className="sr-only" disabled={off} accept={kind === "photo" ? "image/*" : "application/pdf,.pdf"}
        onChange={(e) => { const x = e.target.files?.[0]; e.target.value = ""; if (x) void choose(kind, x); }} />
    );
    const drop = {
      onDragOver: (e: React.DragEvent) => { if (off) return; e.preventDefault(); setDragOver(kind); },
      onDragLeave: () => setDragOver((k) => (k === kind ? null : k)),
      onDrop: (e: React.DragEvent) => { e.preventDefault(); setDragOver(null); if (off) return; const x = e.dataTransfer.files?.[0]; if (x) void choose(kind, x); },
    };
    return (
      <div key={kind} className="card-base flex flex-col gap-[14px] rounded-card p-[20px] sm:p-[24px]">
        <div className="flex items-start justify-between gap-[12px]">
          <h3 className={`${BODY} font-semibold leading-snug tracking-[-0.01em] text-white`}>{title}</h3>
          {latest
            ? <span className={`inline-flex shrink-0 items-center gap-[4px] rounded-full bg-accent/15 px-[10px] py-[3px] ${META} font-semibold text-accent`}><RuleIcon name="check" size={14} />{t(c.proofDoneChip)}</span>
            : <span className={`shrink-0 ${META} text-naru-muted`}>{t(c.proofNone)}</span>}
        </div>
        {kind === "pdf" && day !== 1 && <p className={`${META} leading-relaxed text-naru-muted`}>{t(day === 3 ? c.proofPdfHintDay3 : c.proofPdfHint)}</p>}
        {/* 2026-10-26: 낸 파일은 이 페이지에서 보이지 않습니다(사진 미리보기, 보기 링크 없음). 멘토 페이지에서만 열립니다. */}
        {latest ? (
          // DECIDED 2026-10-26 (사용자: "너무 상자가 비어있음"): 제출한 상자는 "제출 완료" 패널이 남은 자리를 채웁니다. 색은 블루(뉴트럴 UI의 강조 하나).
          <div className="card-tint flex flex-1 items-center gap-[14px] rounded-card p-[16px] sm:p-[18px]">
            <span aria-hidden className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-accent/20 text-accent"><RuleIcon name="check" size={22} /></span>
            <span className="flex flex-col gap-[3px]">
              <span className={`${BODY} font-semibold text-white`}>{t(c.proofDone)}</span>
              <span className={`${META} tabular-nums text-naru-text`}>
                {dayDate(day).slice(5).replace("-", ".")} {fmtKst(latest.createdAt)}{latest.sizeBytes ? `, ${mb(latest.sizeBytes)}` : ""}
              </span>
              <span className={`${META} leading-relaxed text-naru-muted`}>{t(c.proofLocked)}</span>
            </span>
          </div>
        ) : f ? (
          // 고른 파일: 이름과 크기를 보여 주고 한 번 더 묻습니다(한 번만 제출, 2026-10-26).
          <div className="card-sunken flex flex-1 flex-col gap-[12px] rounded-card p-[14px] sm:p-[16px]">
            <div className="flex items-center gap-[10px]">
              <span aria-hidden className="flex h-9 w-9 shrink-0 items-center justify-center rounded-control bg-naru-surface-2 text-naru-text"><RuleIcon name={kind === "photo" ? "image" : "doc"} size={18} /></span>
              <span className="min-w-0">
                <span className={`block truncate ${META} font-semibold text-white`}>{f.name}</span>
                <span className={`block ${META} tabular-nums text-naru-muted`}>{mb(f.blob.size)}</span>
              </span>
            </div>
            {/* 2026-11-05 (사이트 점검, UX): 올린 뒤에는 바꿀 수 없어, 어느 팀으로 올리는지 버튼 바로 위에 한 줄. */}
            <p className={`${META} font-semibold text-white`}>{t(c.proofTeamCheck).replace("{team}", team)}</p>
            <div className="flex flex-wrap gap-[8px]">
              <button type="button" disabled={off} onClick={() => void upload(kind)} className={`${buttonClass("primary", "naru")} justify-center ${off ? "opacity-50" : ""}`}>
                {up ? t(c.proofUploading) : t(c.proofConfirm)}
              </button>
              <button type="button" disabled={up} onClick={() => setPicked((p) => ({ ...p, [kind]: undefined }))} className={`${buttonClass("secondary", "naru")} justify-center`}>
                {t(c.proofCancel)}
              </button>
            </div>
          </div>
        ) : phone ? (
          // 폰: 끌어다 놓기가 없으므로 큰 고르기 버튼 하나.
          <label aria-disabled={off} className={`card-sunken flex flex-1 flex-col items-center justify-center gap-[8px] rounded-card border border-dashed border-white/15 px-[16px] py-[22px] text-center transition-colors ${off ? "pointer-events-none cursor-default" : "cursor-pointer active:bg-accent/10"}`}>
            <span aria-hidden className={noTeam ? "text-naru-muted opacity-50" : "text-accent"}><RuleIcon name={kind === "photo" ? "image" : "upload"} size={24} /></span>
            <span className={`${BODY} font-semibold ${noTeam ? "text-naru-muted" : "text-white"}`}>{noTeam ? t(c.proofNeedTeam) : pickLabel}</span>
            <span className={`${META} text-naru-muted`}>{limit}</span>
            {input}
          </label>
        ) : (
          // 노트북: 상자 전체가 끌어다 놓는 자리. 안의 버튼으로 고를 수도 있습니다.
          <div {...drop} className={`flex flex-1 flex-col items-center justify-center gap-[8px] rounded-card border border-dashed px-[16px] py-[22px] text-center transition-colors duration-fast ${dragOver === kind ? "border-accent bg-accent/10" : "card-sunken border-white/15"}`}>
            {/* 2026-11-05 (사이트 점검, 접근성 1.4.3): 팀을 고르기 전에는 고르기 줄만 흐리고, 형식과 용량 안내(아래 limit)는 그대로 읽히게 둡니다. */}
            <span aria-hidden className={`${dragOver === kind ? "text-accent" : "text-naru-muted"} ${off ? "opacity-50" : ""}`}><RuleIcon name="upload" size={24} /></span>
            <span className={`flex flex-wrap items-center justify-center gap-[8px] ${META} text-naru-text ${off ? "opacity-50" : ""}`}>
              {dragOver === kind ? t(c.proofDropActive) : noTeam ? t(c.proofNeedTeam) : (
                <>
                  {t(c.proofDrop)}
                  <label aria-disabled={off} className={`inline-flex min-h-[36px] cursor-pointer items-center rounded-full border border-white/15 bg-naru-surface-2 px-[14px] font-semibold text-white transition-colors hover:border-accent/50 hover:text-accent ${off ? "pointer-events-none" : ""}`}>
                    {pickLabel}{input}
                  </label>
                </>
              )}
            </span>
            <span className={`${META} text-naru-muted`}>{limit}</span>
          </div>
        )}
      </div>
    );
  };

  return (
    <section aria-labelledby="proof-h" className="flex flex-col gap-[16px]">
      <div className="flex flex-col gap-[8px]">
        <h2 id="proof-h" className={`${SUBTITLE} font-bold tracking-[-0.02em] text-white`}>{t(c.proofHeading)}</h2>
        <p className={`${BODY} leading-relaxed text-naru-muted`}>{t(day === 1 ? c.proofLeadDay1 : day === 3 ? c.proofLeadDay3 : c.proofLead)}</p>
      </div>
      <Note>{t(c.proofOnce)}</Note>
      {msg && <p role="alert" className={`${META} text-rose-300`}>{msg}</p>}
      <div className="grid gap-[16px] sm:grid-cols-2">{proofKindsFor(day).map((k) => slot(k))}</div>
    </section>
  );
}
