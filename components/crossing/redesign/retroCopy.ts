// DECIDED 2026-12-23 (사용자: "12월은 클릭하면 먼저 뜨는걸로", "등록수까지 공개하지는 말고", 이어서 "회고를 아래로, 그리고 너무 양이 많음"):
// /crossing 맨 위에는 열지 않았다는 안내 한 줄과 회고 링크만, 회고는 페이지 맨 아래 한 장입니다. 브리프: docs/december-retro-brief.md.
// 근거는 운영자 본인의 LinkedIn 취소 공지와 회고 글, 12월 미팅 두 번에서 본인이 한 말입니다. 미팅 상대의 이름과 말, 전사록 원문은 쓰지 않습니다(brand 5장).
// 등록 수와 싱가포르 쪽 인원은 숫자로 쓰지 않습니다. 8월 숫자는 brand 8장 값만(Day 1 참석은 쓰지 않음). 취소 날짜는 "12월"까지만.

type P = { ko: string; en: string };
const p = (ko: string, en: string): P => ({ ko, en });

export const retro = {
  navLabel: p("회고", "Look back"),
  notice: p("크로싱 서울은 열지 않았어요. 아래는 계획했던 닷새예요.", "CROSSING SEOUL did not happen. Below is the programme as planned."),
  noticeCta: p("왜 열지 않았나 보기", "Why it did not happen"),
  // DECIDED 2026-12-23 (사용자: "열지 않았어요는 빼줘"): 홈 12월 줄은 회고 보기 버튼만. 열지 않았다는 말은 /crossing 맨 위 알림 한 자리.
  homeCta: p("회고 보기", "Read the look-back"),

  heading: p("왜 열지 않았나", "Why it did not happen"),
  lead: p(
    "싱가포르에서 건너올 참가자가 기대에 크게 못 미쳤어요.\n한국 학생만으로 열면 아무도 건너지 않는 크로싱이라, 닫았어요.",
    "Far fewer students signed up from Singapore than we needed.\nWith Korean students alone it would have been a crossing nobody crossed, so we called it off.",
  ),
  believedLabel: p("우리가 믿은 이유", "What we believed"),
  saidLabel: p("학생들이 말한 이유", "What students told us"),
  why: [
    {
      title: p("8월이 잘된 이유를 잘못 읽었어요", "We misread why August worked"),
      believed: p("진짜 회사의 이슈를 풀고, 자기 가치를 증명해 보는 경험", "Solving a real company's problem and proving their own worth"),
      said: p("처음이라 신기해서, 친구가 가자고 해서, AI를 몰라도 돼서, 싱가포르에서 열려서", "It was new, a friend asked, you didn't need to know AI, it was in Singapore"),
    },
    {
      title: p("우리에겐 완성도, 학생에겐 난이도였어요", "Our polish read as difficulty"),
      body: p("코딩 툴과 회사의 이슈를 받고 팀까지 미리 짜면서, 마케팅은 줄였어요. 남아 있을 이유는 많이 만들었지만 와야 할 이유는 거의 생각하지 않았어요.", "We brought in coding tools and real company problems, formed the teams in advance, and cut back on marketing. We gave people plenty of reasons to stay and hardly thought about why they would come."),
    },
    {
      title: p("신호를 보고도 멈출 기준이 없었어요", "We saw the signs but set no line"),
      body: p("9월과 10월에 이미 들은 게 있었어요. 언제까지 몇 명이면 바꾸거나 멈출지 정해 두지 않았어요.", "The signs were there in September and October. We never set by when, and with how few, we would change or stop."),
    },
  ],
  againHeading: p("다시 한다면", "Next time"),
  again: [
    p("마케팅 언어부터 정해요.", "Settle the marketing language first."),
    p("학기 초나 여름방학 끝에, 12월이면 하루로 열어요.", "Run it at the start of term or end of summer, and in December only for a day."),
    p("멈출 기준을 처음에 적어 둬요.", "Write down the line for stopping at the start."),
    p("돕는 분들이 무엇을 얻어 가는지 먼저 설계해요.", "Work out first what the people who help us get out of it."),
  ],
  left: p("시간을 내 주신 모든 분께 감사드려요. 배운 걸 남기는 걸로 갚으려고 해요.", "Thank you to everyone who gave their time. We are repaying it by leaving what we learned."),
};
