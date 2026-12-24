"use client";

// ─────────────────────────────────────────────────────────────────────────────
// 크로싱 서울 등록 상태 (2026-09-18, Supabase 등록 브리프 2.5). 8월 lib/RegisterContext와
// 별개이고 인터페이스는 같은 꼴입니다. 홈(app/page.tsx)에 마운트합니다.
//
// state는 서버 첫 그림에서 "not_open"(마감 뒤에는 "closed")으로 시작해 마운트 뒤 registrationState()로 맞춥니다.
// 창이 닫혀 있는 동안(지금) 화면은 그 전과 같습니다. 창이 열리면 CTA 셋(히어로, #december,
// #join 참가자 카드)이 "등록하기"로 바뀝니다. ?register=1은 마감 전이면 모달을 엽니다(창이 열리기 전에는 미리 보기).
// ─────────────────────────────────────────────────────────────────────────────

import { createContext, useCallback, useContext, useEffect, useState } from "react";
import RegisterModal from "@/components/crossing/RegisterModal";
import { CURRENT_EVENT, registrationState, type RegistrationState } from "@/lib/registrationWindow";

export const CROSSING_REGISTERED_KEY = `naru.register.${CURRENT_EVENT}.done`;

/** 완료 화면이 되비치는 보낸 값(이 기기에만). DECIDED 2026-11-02 (docs/register-ux-brief.md O1, O2): done 키는 그 전에 "1"만 쓰고
 *  읽는 곳이 없었습니다. 이제 보낸 이름, 카카오톡 ID, 이메일을 담아, 새로고침 뒤에도 버튼이 "등록했습니다"이고 완료 화면이 같은 값으로 열립니다.
 *  예전 값("1")은 등록한 것으로 보되 되비칠 값은 비웁니다. */
export type RegisteredEcho = { name: string; contact: string; email: string };

interface Value {
  openRegister: () => void;
  registered: boolean;
  echo: RegisteredEcho | null;
  registerOpen: boolean;
  state: RegistrationState;
}

const Ctx = createContext<Value | null>(null);

export function useCrossingRegister(): Value {
  const v = useContext(Ctx);
  if (!v) throw new Error("useCrossingRegister must be used within CrossingRegisterProvider");
  return v;
}
/** 프로바이더가 없어도 그려야 하는 자리용(없으면 null). */
export function useCrossingRegisterOptional(): Value | null {
  return useContext(Ctx);
}

// DECIDED 2026-12-25 (docs/past-tense-brief.md): 이미 마감됐으면 서버 첫 그림부터 closed입니다. 그 전에는 not_open으로 시작해
// 검색 엔진과 느린 폰이 "등록 폼 먼저 보기"와 여는 날짜를 읽었습니다. 마감은 되돌아가지 않으므로 서버와 첫 렌더가 어긋나지 않습니다.
const firstState = (): RegistrationState => (registrationState(CURRENT_EVENT) === "closed" ? "closed" : "not_open");

export function CrossingRegisterProvider({ children }: { children: React.ReactNode }) {
  const [open, setOpen] = useState(false);
  const [registered, setRegistered] = useState(false);
  const [echo, setEcho] = useState<RegisteredEcho | null>(null);
  const [state, setState] = useState<RegistrationState>(firstState);
  const [ref, setRef] = useState<string | null>(null);

  useEffect(() => {
    const s = registrationState(CURRENT_EVENT);
    setState(s);
    try {
      const done = window.localStorage.getItem(CROSSING_REGISTERED_KEY);
      if (done) {
        setRegistered(true);
        try {
          const e = JSON.parse(done) as Partial<RegisteredEcho>;
          if (e && typeof e === "object" && typeof e.email === "string") setEcho({ name: String(e.name ?? ""), contact: String(e.contact ?? ""), email: e.email });
        } catch { /* 예전 값 "1" */ }
      }
    } catch { /* storage blocked */ }
    const params = new URLSearchParams(window.location.search);
    const r = params.get("ref");
    if (r) setRef(r);
    if (params.get("register") === "1") {
      // 2026-10-08: 창이 열리기 전에도 ?register=1은 미리 보기를 엽니다(버튼과 같은 규칙). 마감 뒤에는 열지 않습니다.
      if (s !== "closed") setOpen(true);
      window.history.replaceState(null, "", window.location.pathname + window.location.hash);
    }
    // 창이 열리거나 닫히는 순간을 탭이 열린 채로 맞으면 그 자리에서 바꿉니다.
    const id = window.setInterval(() => setState(registrationState(CURRENT_EVENT)), 60_000);
    return () => window.clearInterval(id);
  }, []);

  // DECIDED 2026-10-08 (사용자: "등록은 볼 수 있는데, submit만 못하게"): 창이 열리기 전(not_open)에도 폼은 열립니다.
  // 그때는 미리 보기라 제출 버튼이 꺼져 있습니다(아래 preview). 마감(closed) 뒤에는 열지 않습니다.
  const openRegister = useCallback(() => {
    if (registrationState(CURRENT_EVENT) !== "closed") setOpen(true);
  }, []);

  return (
    <Ctx.Provider value={{ openRegister, registered, echo, registerOpen: open, state }}>
      {children}
      <RegisterModal
        open={open}
        onClose={() => setOpen(false)}
        refSource={ref}
        preview={state !== "open"}
        closed={state === "closed"}
        registeredEcho={registered ? echo ?? { name: "", contact: "", email: "" } : null}
        onRegistered={(e) => {
          setRegistered(true); setEcho(e);
          try { window.localStorage.setItem(CROSSING_REGISTERED_KEY, JSON.stringify(e)); } catch { /* ignore */ }
        }}
      />
    </Ctx.Provider>
  );
}
