import { naru, register as registerCopy, registerNoteShort, registerNoteOpen, decemberPartners } from "@/data/naru";
import { type Phrase } from "@/data/dictionaryCore";

// DECIDED 2026-11-07 (redesign/crossing): 이 페이지 전용 한국어 문구. 영어는 data/naru.ts의 원문 그대로입니다.
// 한국어의 \n은 데스크톱에서 줄을 나누는 자리입니다(CrossingSeoul의 Lines). 폰에서는 이어서 흐릅니다.
// 날짜, 단계 이름(컨텍스트 열기, 찾기, 확인받기, 만들기, 공유하기), 성과 공유회, 미션, 숫자는 바꾸지 않았습니다.

const d = naru.december;
const h = naru.eventHero;
const ko = (text: string, from: Phrase): Phrase => ({ ko: text, en: from.en });
// DECIDED 2026-12-25 (사용자: "make every proposed edits", docs/past-tense-brief.md): 12월은 열지 않았으니, 참가자에게 하던 말을 계획했던 일로 적습니다.
// 시제를 바꾼 줄은 영어도 여기서 함께 적습니다(both). data/naru.ts의 원문은 그대로입니다. 다시 열 때는 이 날 전의 문장으로 되돌립니다.
const both = (k: string, en: string): Phrase => ({ ko: k, en });
const kos = (texts: string[], from: readonly Phrase[]): Phrase[] =>
  from.length === texts.length ? texts.map((x, i) => ko(x, from[i])) : [...from];

const stage = (n: number) => d.stages.find((s) => s.dayOffset === n)!;

export const copy = {
  catchAnswer: ko("먼저 생각하고, 현업에 물어보고,\n팀마다 다른 걸 만들어 서로 보여 줘요.", h.catchAnswer),
  sub: both("만드는 건 이제 AI 몫이에요.\n그래서 닷새 거의 전부를, 무엇을 왜 만들지 정하는 데 쓰려고 했어요.\n정한 게 맞았는지는 직접 만든 결과물이 증명해 줄 테니까요.", "AI does the making now.\nSo we wanted to spend almost all five days deciding what to build, and why.\nWhat a team built would show whether it had decided well."),
  // DECIDED 2026-11-09 (docs/brand-voice-brief.md D3): 새 화면에 남은 합니다체 한 줄을 해요체로. 그 전 "나루가 엽니다."
  naruLine: ko("학생들이 직접 꾸리는 그룹, 나루가 열어요.", h.naruLine),
  photosCaption: ko("8월 싱가포르, 제로백 빌더톤", h.photosCaption),
  photosMore: (n: number): Phrase => ({ ko: `사진 ${n}장 더 보기`, en: `View ${n} photos` }),

  // DECIDED 2026-11-15 (사용자: "https://naru.community/crossing 이거 대로 내 version update 해줘"): 등록은 한 사람씩, 같이 할 사람은 폼의 팀 코드를 똑같이 적어 미리 묶입니다(한 코드에 두 명까지).
  // 맨 아래 등록 블록은 문장마다 줄을 나눕니다(CrossingSeoul). 나루 홈도 noteShort를 씁니다.
  noteShort: ko("등록 시작은 11.16 월요일.\n등록은 각자 해요. 같이 하고 싶은 사람이 있으면 팀 코드를 똑같이 적어 주세요.", registerNoteShort),
  noteOpen: ko("등록은 각자 해요. 같이 하고 싶은 사람이 있으면 팀 코드를 똑같이 적어 주세요.", registerNoteOpen),
  previewCta: ko("등록 폼 먼저 보기", registerCopy.previewCta),

  programHeading: both("닷새, 이렇게 보내려고 했어요", "How the five days were planned"),
  scheduleLead: both("등록은 한 사람씩 하고, 팀은 Day 1 현장에서 꾸리기로 했어요.\n규칙은 하나였어요: AI가 쓴 걸 고치지 말고, 내가 쓴 걸 AI한테 고치게 할 것.\n닷새 안에 다 못 풀어도 괜찮았어요. 얼마나 깊이 팠는지를 보려고 했거든요.", "You would sign up on your own and find a team on site on Day 1.\nThere was one rule: don't fix what AI wrote, let AI fix what you wrote.\nFive days might not be enough to solve it, and that was fine. We cared how far a team dug."),
  facts: [
    both("한국 학생과 싱가포르 학생, 직접 만드는 사람과 숫자를 보는 사람을 한 팀에 섞으려고 했어요.\n나라끼리 겨루는 대항전으로 만들고 싶지 않았거든요.", "Every team would have students from both Korea and Singapore, some who build and some who work with numbers.\nWe didn't want a contest between countries."),
    both("Day 1부터 Day 4까지, 아침부터 저녁까지 열어 둘 계획이었어요.", "Open from morning to evening, Day 1 to Day 4."),
    both("Day 2와 Day 3에 하나씩 두려고 했어요. 기준은 팀이 같이 있었는지, 한 장이 어떻게 바뀌었는지였고요.\n해낸 팀은 전부 지원하기로 했어요.", "One on Day 2 and one on Day 3. We would check that the team was there together and how its one page had changed.\nEvery team that did it would get support."),
  ],

  line: {
    0: both("어느 회사가 어떤 고민을 들고 오는지 미리 알리려고 했어요. 자세한 얘기는 Day 1에 회사가 직접 하기로 했고요.", "We would tell everyone which company was coming and what it was stuck on. The company would explain the rest itself on Day 1."),
    1: both("팀을 꾸린 다음, 그 일에서 누가 어디서 막히는지 하나를 골라요. 왜 거기인지는 팀이 먼저 한 장으로 적기로 했어요.", "Teams form, then pick one place where someone gets stuck. Before anything else, they would write a page on why they picked it."),
    2: both("멘토를 찾아가 고른 병목이 맞는지 물어보는 날이에요.\n일을 해 본 사람은 바로 반박하거든요. 그 말을 듣고 한 장을 고칠 시간을 하루 잡아 뒀어요.", "Teams visit a mentor and ask if they picked the right bottleneck.\nSomeone who has done the work will push back right away. We set the day aside for hearing that and fixing the page."),
    3: both("그 병목 하나만 푸는 작은 툴을 만들고, 회사가 정말 가져다 쓸 수 있을지 멘토에게 한 번 더 물어보기로 했어요.\n일요일이라 만들기와 Open tables는 Zoom으로 하고, 멘토만 직접 찾아가려고 했어요.", "Teams build a small tool for that one bottleneck, then ask a mentor again if the company could really use it.\nThis was a Sunday, so we put building and Open tables on Zoom and kept only the mentor visits in person."),
    4: both("마지막 날엔 이슈를 낸 회사 앞에서 고른 병목과 만든 툴을 발표하고 질문을 받아요.\n회사가 같은 고민에 대한 서로 다른 답을 한자리에서 보게 하고 싶었어요.", "On the last day teams show the company that set the issue what they picked and built, and take its questions.\nWe wanted the company to see several answers to one problem in the same room."),
  } as Record<number, Phrase>,

  chips: {
    1: kos(["현장에서 팀 꾸리기"], stage(1).chips),
    4: kos(["시상, 마무리"], stage(4).chips),
  } as Record<number, Phrase[]>,

  carryTitle: ko("우리 팀 생각을 적은 한 장", stage(1).submit!),
  carryTodo: kos(["현장에서 팀 꾸리기", "팀 생각을 한 장으로 먼저 쓰기 (AI는 고칠 때만)", "Day 2에 멘토에게 들고 가기"], d.carryDetail.todo),
  carrySubmit: [both("시간표 페이지에 PDF로", "As a PDF on the timetable page")],

  milestone: {
    // DECIDED 2026-11-08 (docs/mission-card-brief.md S1, S2).
    2: ko("멘토 만나고, 빌더 세션 듣고, 고친 한 장 올리기", stage(2).milestone!),
    3: ko("멘토 만나고, Open tables에서 나누고, 발표 자료 올리기", stage(3).milestone!),
  } as Record<number, Phrase>,
  milestoneConditionsLabel: both("미션의 조건", "What the mission asked for"),
  milestoneSubmitLabel: ko("올리는 것", d.milestoneSubmitLabel),
  // DECIDED 2026-11-08 (docs/mission-card-brief.md S3, S4): 조건 넷. kos는 길이가 같을 때만 덮어쓰므로 data/naru.ts의 conditions도 넷입니다.
  conditions: {
    2: kos(["팀원 절반 넘게 현장에 오기", "멘토 한 분 이상을 절반 넘게 같이 찾아가기", "빌더 세션에 같이 있기", "반박 들은 대로 한 장을 고쳐서 올리기"], stage(2).milestoneDetail!.conditions),
    3: kos(["팀원 절반 넘게 Zoom에 들어오기", "멘토 한 분 이상을 절반 넘게 같이 찾아가기", "Open tables에서 어디까지 왔는지 나누기", "발표 자료 올리기"], stage(3).milestoneDetail!.conditions),
  } as Record<number, Phrase[]>,
  // S5~S7: 확인 칩 셋과 카드 아래 두 줄. "시간표 페이지"는 CrossingSeoul이 링크로 그립니다.
  checkLabels: {
    staff: ko("운영진 체크", d.checkLabels.staff),
    photo: ko("사진 1장", d.checkLabels.photo),
    pdf: ko("PDF 1장", d.checkLabels.pdf),
  },
  milestoneReward: both("다 한 팀은 모두 지원하기로 했어요.", "Every team that did all of these would get support."),
  milestoneUpload: both("사진과 PDF는 시간표 페이지에 올리면 됐어요.", "Photos and PDFs would go on the timetable page."),
  // 2026-11-08: 펼친 미션 카드(mission-card-brief)부터 이 화면은 submit을 그리지 않습니다. 확인 칩이 대신합니다. 키는 남겨 둡니다.
  submit: {
    2: kos(["멘토랑 팀이 같이 찍은 사진", "고친 한 장 (PDF)", "현장 출석은 운영진이 체크해요"], stage(2).milestoneDetail!.submit ?? []),
    3: kos(["멘토랑 팀이 같이 찍은 사진", "발표 자료 (슬라이드 PDF)", "Zoom 출석은 운영진이 체크해요"], stage(3).milestoneDetail!.submit ?? []),
  } as Record<number, Phrase[]>,

  // DECIDED 2026-11-09 (사용자: "각 세션 클릭하면 세션 설명이 나오게"): 세션 이름을 누르면 펼쳐지는 설명. 영어와 근거는 data/naru.ts stages[n].session.detail.
  // 같은 날 사용자("설명이 너무 긴 거 같아"): 네 줄에서 두 줄씩으로.
  sessionDetail: {
    1: kos(["자기 프로덕트를 Lovable로 기획부터 운영까지 해 온 Carraway & Gatsby가 진행해요.", "생각을 화면으로 빨리 띄워, 멘토에게 한 장과 같이 보여 줄 시안을 만드는 법을 배워요."], stage(1).session?.detail ?? []),
    2: kos(["현업 PO 세 명이 뭘 왜 만들기로 했고 어디서 멈췄는지 들려줘요.", "주제는 덜어내기, 하나를 남기려고 뭘 뺐는지예요. 끝엔 셋이 대담해요."], stage(2).session?.detail ?? []),
    3: kos(["만드는 날, 팀과 팀이 Zoom에 모여 어디까지 왔는지 나눠요.", "막힌 지점을 다른 팀에 묻고 서로의 생각을 빌려 가요."], stage(3).session?.detail ?? []),
  } as Record<number, Phrase[]>,
  dayFlowLabel: both("하루 일정 보기", "See the day's plan"),
  matchLabel: ko("AI 유형 테스트 해 보기", stage(1).matchCta!.label),
  voteLocked: ko("성과 공유회 날 현장에서 열려요.", stage(4).voteCta!.lockedNote!),
  timetableLabel: ko("멘토 시간표, 미션 올리기", stage(1).timetableCta!.label),
  timetableNote: ko("Day 1부터 3까지 써요. Day 1(12.18) 낮 12시에 열리고, 칸은 노트북으로 넣어 주세요.", d.timetableNote),

  // 2026-11-09 (사용자): Day 1 연사 카드. 키는 "날-흐름 줄 번호". data/naru.ts의 speaker.agenda와 같은 길이.
  speakerLabel: {
    "1-0": ko("나눌 이야기 (30분)", stage(1).flow![0].speaker!.agendaLabel),
    "1-4": ko("워크숍에서 하는 것", stage(1).flow![4].speaker!.agendaLabel),
  } as Record<string, Phrase>,
  speakerAgenda: {
    "1-0": kos(
      [
        "요즘 세대와 한국의 창업 생태계를 보며 느끼는 것",
        "학생이 아이디어를 진지하게 꺼내 보고 현업 피드백을 받을 자리가 왜 부족한지",
        "그래서 내년에 준비하는 이니셔티브와 그 배경, 준비 중인 프로그램 소개",
      ],
      stage(1).flow![0].speaker!.agenda,
    ),
    "1-4": kos(
      [
        "회사가 이 이슈로 뭘 풀고 싶은지, 목적부터 정하기",
        "AI와 거꾸로 대화를 쌓아 Lovable 시안 띄우기 (같이 실습)",
        "'내가 이걸 매일 쓸까?' 묻기, 끝난 뒤엔 남아서 질문 받기",
      ],
      stage(1).flow![4].speaker!.agenda,
    ),
  } as Record<string, Phrase[]>,

  flow: {
    1: kos(
      [
        "오프닝 세션. 더벤처스 조여준 파트너님",
        "출제사 30분. 아직 손으로 하는 일이 뭔지, 왜 그렇게 하는지 회사가 직접 설명",
        "팀 꾸리기. AI 유형 테스트 결과를 보고 현장에서. 팀마다 싱가포르 학생 1~2명씩",
        "트랙 고르기. 1~3순위를 적으면 운영진이 고르게 나누기",
        "Lovable workshop. 자기 프로덕트를 기획부터 운영까지 해 온 Carraway & Gatsby가 진행",
        "멘토 시간표 열림. Day 2, 3 칸 넣기",
        "팀 생각 한 장 쓰기. PDF로 올려 두면 칸을 잡은 멘토가 미리 읽기",
      ],
      (stage(1).flow ?? []).map((r) => r.what),
    ),
    2: kos(
      [
        "멘토 찾아가기. 잡아 둔 시간에 팀이 같이, 한 장을 들고",
        "빌더 세션. 현업 PO 세 명이 뭘 왜 만들기로 했고 어디서 멈췄는지 들려주고, 이어서 대담",
        "미션 올리기. 멘토랑 찍은 사진, 고친 한 장 PDF",
      ],
      (stage(2).flow ?? []).map((r) => r.what),
    ),
    3: kos(
      [
        "멘토 찾아가기. 만든 툴을 들고 가서 회사가 쓸 수 있을지 물어보기",
        "만들기. 그 병목 하나만 푸는 작은 툴",
        "Open tables. 막힌 데를 다른 팀에 물어보고 서로 아이디어 빌려 가기",
        "미션 올리기. 멘토랑 찍은 사진, 발표 자료 PDF",
      ],
      (stage(3).flow ?? []).map((r) => r.what),
    ),
    4: kos(
      [
        "트랙별 발표. 출제사, 멘토, 투자사 앞에서 고른 병목과 만든 툴, 숫자 하나로 본 효과. 출제사는 트랙마다 1시간 반씩",
        "트랙별 인기투표",
        "시상과 마무리. 출제사가 트랙마다 한 팀, 투자사가 한 팀을 고르고 인기투표 결과도 같이 발표. 출제사가 고른 팀은 행사 뒤 그 회사와 한 번 더 만남",
        "끝나면 멘토에게 뭘 만들었는지 한 줄로 먼저 연락하기",
      ],
      (stage(4).flow ?? []).map((r) => r.what),
    ),
  } as Record<number, Phrase[]>,

  mentorsIntro: ko("멘토링에서 듣는 건 전문 지식보다 현업의 감각이에요. 누가 돈을 내고 결재하는지, 실제로 누구 책상에서 어떻게 돌아가는지처럼 일해 본 사람이면 아는 것들이죠.", d.mentorsIntro),
  mentorsTalkLabel: ko("이런 얘기를 듣게 돼요", d.mentorsTalkLabel),
  mentorsTalkTitles: kos(["솔직한 반응", "신입한테 바랐던 것", "받게 될 질문"], d.mentorsTalk.map((x) => x.title)),
  mentorsTalkBody: kos(
    [
      "안 살 것 같다는 말도 그대로 들어요.",
      "한 장은 신입의 첫 보고서처럼 읽혀요.",
      "한 장에서 가장 약한 곳 하나를 짚어요.",
    ],
    d.mentorsTalk.map((x) => x.body),
  ),
  mentorsTalkNote: ko("반박은 솔직하게 들어요. 그래도 점수는 매기지 않아요.", d.mentorsTalkNote),
  mentorsListNote: ko("몇 분만 먼저 소개해요. 모두 각자의 현업에서 AI를 적극적으로 쓰는 분들이고, 다른 분야 멘토도 더 와요.", d.mentorsListNote),

  gainsHeading: both("남기고 싶었던 것", "What we wanted to leave behind"),
  // 2026-11-10 (사용자, 스크린숏: "여기 2줄"): 셋째 줄 "과정은 마지막 날, 그 회사 앞에서 보여 줄 차례예요."를 뺌. 그 말은 아래 04가 받음(brand 5장).
  gainsSpine: both("학생에게는 '이걸 왜 아직 손으로 하지?'부터 묻는 습관이,\n회사에는 그 일에 바로 써 볼 만한 작은 툴 하나가 남길 바랐어요.", "We hoped students would leave in the habit of asking why a task is still done by hand,\nand the company would have one small tool to try on it."),
  gainsTitles: kos(
    ["이름이 걸린 회사의 실제 이슈", "현업의 반박", "회사가 써 볼 수 있는 툴", "이슈를 낸 회사의 질문", "한국과 싱가포르가 섞인 팀"],
    naru.gains.items.map((x) => x.title),
  ),
  gainsBodies: [
    both("어느 회사의 어떤 일인지, 회사 이름까지 알고 시작해요.", "You know the task and the company's name from the start."),
    both("한 장과 시안을 들고 현업 멘토를 찾아가요. 일해 본 사람의 반박을 듣고 생각을 고쳐요.\n내가 쓴 거니까, 고칠 수도 있는 거예요.", "You take your page and a draft to a mentor, hear the pushback, and change your mind where you need to.\nYou can revise it because you wrote it."),
    both("고친 생각으로 작은 툴을 만들어요. 정말 쓸 만한지는 숫자 하나로 확인하고요.", "The revised idea becomes a small tool. One number tells you if it helps."),
    both("마지막 날 그 회사 앞에서 발표하고, 실제로 써 볼 수 있겠느냐는 질문까지 받아요.", "On the last day you present to that company, and it asks whether it could really use this."),
    both("Day 1에 만난 팀 그대로, 끝까지.", "The same team from Day 1 to the end."),
  ],

  leadNote: ko("컨소시엄 핵심 회사 다섯 곳", decemberPartners.groups[0].lead!.note),
};
