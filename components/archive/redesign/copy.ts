// DECIDED 2026-11-13 (사용자: "naru.community에 맞추어서 8월까지 다 update"): 8월 기록(/2026-08)의 새 화면 글.
// naru.community에 다른 기여자가 먼저 올린 판(코드는 GitHub에 없었음)의 글을 그대로 옮겼습니다.
// 사진과 숫자, 미디어는 data/naru.ts(naru.record)를 읽고, 여기에는 화면 글과 사람, 로고 목록만 둡니다.
// 지난 이벤트의 기록이라 사람 이름과 그때의 표기를 그대로 씁니다(brand 5장 예외가 아니라 8월 기록의 원래 내용).
import type { Phrase } from "@/data/dictionaryCore";

type Person = { name: Phrase; org: Phrase; photo?: string; linkedin?: string };
type Logo = { name: string; src: string; w: number; h: number };

const p = (ko: string, en: string): Phrase => ({ ko, en });
const same = (s: string): Phrase => ({ ko: s, en: s });

export const aug = {
  // DECIDED 2026-11-15 (사용자: "https://naru.community/crossing 이거 대로 내 version update 해줘"): naru.community 판의 점 표기. 아래 날짜 칸도 08.22 꼴.
  date: p("2026.08.22–08.29, 싱가포르", "2026.08.22–08.29, Singapore"),
  title: p("제로백 빌더톤", "Zero100 Builderthon"),
  lead: p(
    "나루는 이 8일에서 시작했어요.\n스크리닝 없이 들어온 학생들이 실제 회사의 문제를 받아 풀고 마지막 날 그 회사 앞에서 발표했어요.",
    "NARU started with these eight days.\nStudents came in with no screening, took a real company's problem, and presented to that company on the last day.",
  ),
  host: p(
    "Zero100 커뮤니티의 AXMOS 소속 회사들이 주최했고 문제는 그중 코드프레소가 냈어요.",
    "Hosted by AXMOS member companies of the Zero100 community. Codepresso, one of them, set the problem.",
  ),

  numbersTitle: p("74명이 신청했고 21팀이 끝까지 왔어요", "74 applied, and 21 teams made it to the end"),
  numbers: [
    { value: p("74명", "74"), label: p("신청", "applied") },
    { value: p("25팀", "25"), label: p("첫날 팀을 꾸림", "teams formed on Day 1") },
    { value: p("21팀", "21"), label: p("마지막 날 발표", "presented on the last day") },
    { value: p("9팀", "9"), label: p("출제사에 직접 자료를 요청", "asked the problem owner for data"), note: p("아무도 시키지 않았어요", "Nobody told them to") },
  ],

  daysTitle: p("8일", "Eight days"),
  daysLead: p(
    "첫 이틀은 문제를 받고 배웠고 가운데 닷새는 멘토를 만나며 만들었어요.\n마지막 날에는 문제를 낸 회사 앞에 섰고요.",
    "The first two days were for the problem and the basics, the middle five for building with mentors.\nOn the last day, teams stood in front of the company that set the problem.",
  ),
  // DECIDED 2026-12-25 (사용자: "8월에 그 시작전에 MS 연사 있었는데, 시작 몇일 전에 그것도 반영"): 8일에 넣지 않고 Day 1 앞에 한 줄로.
  // 연사가 이름 공개를 원하지 않았습니다(data/schedule.ts의 pre-enterprise-deep-dive). 이름, 사진, LinkedIn을 채우지 않습니다.
  // Microsoft는 파트너가 아니라 연사가 다니는 회사라 함께한 곳에는 두지 않습니다.
  pre: {
    label: p("사전 세션", "Pre-event"),
    date: "08.13",
    dow: p("목", "Thu"),
    what: p("Microsoft 솔루션 아키텍트의 테크 세션", "Tech session with a Microsoft solution architect"),
    line: p(
      "주제는 ‘데모는 쉽고, 시스템은 어렵다’. 회사에서 실제로 쓰는 AI 에이전트를 만드는 이야기였어요.\n빌더톤에 신청하지 않은 한인 학생도 올 수 있었어요.",
      "The topic was “The demo is easy, the system is hard”: building AI agents that companies really use.\nKorean students could come even if they had not signed up for the builderthon.",
    ),
  },
  days: [
    { date: "08.22", dow: p("토", "Sat"), what: p("오프닝, 문제 공개", "Opening, problem release") },
    { date: "08.23", dow: p("일", "Sun"), what: p("크래시코스", "Crash course") },
    { date: "08.24", dow: p("월", "Mon"), what: p("만들면서 1:1 멘토링", "Build, with 1:1 mentoring") },
    { date: "08.25", dow: p("화", "Tue"), what: p("만들면서 1:1 멘토링", "Build, with 1:1 mentoring") },
    { date: "08.26", dow: p("수", "Wed"), what: p("중간 점검", "Mid-point check") },
    { date: "08.27", dow: p("목", "Thu"), what: p("각자 만드는 날", "Self-paced build") },
    { date: "08.28", dow: p("금", "Fri"), what: p("파이널 리허설", "Final rehearsal") },
    { date: "08.29", dow: p("토", "Sat"), what: p("결과 공유회", "Showcase") },
  ],

  photosTitle: p("사진", "Photos"),

  awardsTitle: p("순위 대신 부문으로", "Categories, not rankings"),
  awardsLead: p("1등, 2등을 가리지 않았어요. 네 부문에서 열 팀이 상을 받았어요.", "No first or second place. Ten teams were recognised across four categories."),
  awards: [
    { name: p("비욘드 브리프", "Beyond the Brief"), line: p("‘어… 이건 우리 답지에 없던 접근인데요?’ 소리가 나오게 한 팀.", "For the team that made them go “wait… that wasn't in our answer key.”") },
    { name: p("비즈니스 포텐셜", "Business Potential"), line: p("발표를 듣다가 ‘이거 되겠는데?’ 하고 지갑이 먼저 반응한 팀.", "For the team that made wallets twitch mid-pitch: “this could actually sell.”") },
    { name: p("빌더스 초이스", "Builder's Choice"), line: p("발표가 다 끝났는데도 자꾸 생각나는, 빌더들이 뽑은 최애의 팀.", "The team you kept thinking about long after the pitches ended.") },
    { name: p("0→100", "Zero to Hundred"), line: p("첫날엔 ‘제가요? 이걸요?’였다가 마지막 날 ‘제가 만들었는데요’가 된, 출발선에서 가장 먼 거리를 온 팀.", "From “Me? Build this?” on day one to “I built this” on day eight. For the teams that travelled furthest from their starting line.") },
  ],

  peopleTitle: p("함께한 사람들", "The people"),
  peopleLead: p("소속과 상관없이, 개인 시간을 내서 와 준 분들이에요.", "They came on their own time, separately from where they work."),
  // DECIDED 2026-12-23 (사용자: "소속이랑 뭐를 하고 있는지도 더 자세하게 like 연사 part, 반복되는 경우는 간단히, 직접 링크드인으로", "다 링크드인 hyperlink 들 넣어줘"):
  // 처음 나오는 자리는 지금 직함까지, 두 번째부터는 소속만. 신상길 님은 사용자 요청으로 FUJIFILM BI Singapore 유지. 한장환 님은 같은 날 사용자 결정으로 AWS(LinkedIn 경력에 2026.03부터 현직). 직함은 2026-12-23 LinkedIn 기준.
  people: [
    {
      label: p("연사", "Speakers"),
      list: [
        { name: p("원대로 대표님", "Won Dae-ro"), org: p("Wilt Venture Builder 창업자, 대표 (싱가포르)", "Founder & CEO, Wilt Venture Builder (SG)"), photo: "/people/2026-08/won.jpg", linkedin: "https://www.linkedin.com/in/wondaero/" },
        { name: p("한장환 님", "Jang Whan Han"), org: p("AWS Well-Architected Solution Innovation 솔루션즈 아키텍트 (싱가포르)", "Well-Architected Solution Innovation Solutions Architect, AWS (SG)"), photo: "/people/2026-08/han-jh.jpg", linkedin: "https://www.linkedin.com/in/jangwhan/" },
        { name: p("박희덕 대표님", "Park Hee-deok"), org: p("트랜스링크인베스트먼트 대표, GP", "CEO and General Partner, Translink Investment"), photo: "/people/2026-08/park.jpg", linkedin: "https://www.linkedin.com/in/hee-duk-park-304079bb/" },
        // 이름 비공개(위 pre의 주석). 역할만 씁니다.
        { name: p("솔루션 아키텍트", "Solution architect"), org: p("Microsoft 클라우드와 AI (8월 13일 사전 세션)", "Cloud & AI, Microsoft (pre-event session, 13 August)") },
      ] as Person[],
    },
    {
      label: p("피드백 패널", "Feedback panel"),
      list: [
        { name: p("박희덕 대표님", "Park Hee-deok"), org: same("Translink Investment"), photo: "/people/2026-08/park.jpg", linkedin: "https://www.linkedin.com/in/hee-duk-park-304079bb/" },
        { name: p("원대로 대표님", "Won Dae-ro"), org: same("Wilt Venture Builder"), photo: "/people/2026-08/won.jpg", linkedin: "https://www.linkedin.com/in/wondaero/" },
        { name: p("한정필 교수님", "Jungpil Hahn"), org: p("NUS School of Computing 정보시스템 애널리틱스 Provost’s Chair 교수", "Provost’s Chair Professor of Information Systems and Analytics, NUS School of Computing"), photo: "/people/2026-08/hahn.jpg", linkedin: "https://www.linkedin.com/in/jungpil/" },
        { name: p("이동훈 대표님", "Lee Dong-hoon"), org: p("Codepresso 대표", "CEO, Codepresso"), photo: "/people/2026-08/lee-dh.jpg", linkedin: "https://www.linkedin.com/in/donghun-lee-8888a13a/" },
        { name: p("황현진 이사님", "Hyunjin Hwang"), org: p("Codepresso 공동창업자, 이사, 프로덕트 리드", "Co-founder, Director, Product Lead, Codepresso"), photo: "/people/2026-08/hwang-hj.jpg", linkedin: "https://www.linkedin.com/in/hyunjin-hwang-40892697/" },
        { name: p("신상길 님", "Shin Sang-gil"), org: p("FUJIFILM BI Singapore 비즈니스 솔루션 고객 성공 총괄", "Head of Customer Success, Business Solutions & Services, FUJIFILM BI Singapore"), photo: "/people/2026-08/shin-sg.jpg", linkedin: "https://www.linkedin.com/in/steveskshin/" },
        { name: p("신동혁 총괄님", "Shin Dong-hyuk"), org: p("AWS APJC Applied AI, Emerging Tech GTM 총괄", "Head of GTM, Applied AI & Emerging Tech APJC, AWS"), photo: "/people/2026-08/shin-dh.jpg", linkedin: "https://www.linkedin.com/in/donghyukshin/" },
        { name: p("백민정 총괄님", "MJ Baek"), org: p("Codepresso GTM 전략, 파트너십 총괄", "Go-to-market strategy and partnerships lead, Codepresso"), photo: "/people/2026-08/baek.jpg", linkedin: "https://www.linkedin.com/in/mjbaek/" },
      ] as Person[],
    },
    {
      label: p("멘토", "Mentors"),
      list: [
        { name: p("한장환 님", "Han Jang-whan"), org: same("AWS"), photo: "/people/2026-08/han-jh.jpg", linkedin: "https://www.linkedin.com/in/jangwhan/" },
        { name: p("김지훈 이사님", "Jihoon Kim"), org: p("Codepresso 이사", "Director, Codepresso"), photo: "/people/2026-08/kim-jh.jpg", linkedin: "https://www.linkedin.com/in/jihoon-kim-613878134/" },
        { name: p("Brian Bae 대표님", "Brian Bae"), org: p("Team REmited 대표 (Google for Startups Accelerator 2026)", "CEO, Team REmited (Google for Startups Accelerator 2026)"), photo: "/people/2026-08/bae.jpg", linkedin: "https://www.linkedin.com/in/brian-bae-ba638a131/" },
        { name: p("김종현 이사님", "Joseph JongHyun Kim"), org: p("YMX 사업개발 총괄, 개인정보보호책임자(DPO)", "Head of Business Development and Data Protection Officer, YMX"), photo: "/people/2026-08/kim-joseph.jpg", linkedin: "https://www.linkedin.com/in/josephkim1020/" },
        { name: p("황영준 님", "Hwang Young-jun"), org: p("AI 엔지니어 (Agentic Systems), 전 T3Q", "AI Engineer (Agentic Systems), formerly T3Q"), photo: "/people/2026-08/hwang-yj.jpg", linkedin: "https://www.linkedin.com/in/hopper0620/" },
        { name: p("이유택 님", "Lee Yoo-taek"), org: p("Google Forward Deployed Engineer", "Forward Deployed Engineer, Google"), photo: "/people/2026-08/lee-yt.jpg", linkedin: "https://www.linkedin.com/in/yutaek/" },
        { name: p("신동혁 총괄님", "Shin Dong-hyuk"), org: same("AWS"), photo: "/people/2026-08/shin-dh.jpg", linkedin: "https://www.linkedin.com/in/donghyukshin/" },
        { name: p("이화영 님", "Lee Hwa-young"), org: p("AWS GTM, AI와 클라우드 엔터프라이즈 세일즈", "GTM, AI & Cloud Enterprise Sales, AWS"), photo: "/people/2026-08/lee-hy.jpg", linkedin: "https://www.linkedin.com/in/hwayoung-lee-bbb79a134/" },
        { name: p("임석건 님", "Lim Seok-geon"), org: p("NetApp APAC AWS 세일즈 스페셜리스트", "AWS Sales Specialist APAC, NetApp"), photo: "/people/2026-08/lim.jpg", linkedin: "https://www.linkedin.com/in/sugkun-lim/" },
        { name: p("이동훈 대표님", "Lee Dong-hoon"), org: same("Codepresso"), photo: "/people/2026-08/lee-dh.jpg", linkedin: "https://www.linkedin.com/in/donghun-lee-8888a13a/" },
        { name: p("황현진 이사님", "Hyunjin Hwang"), org: same("Codepresso"), photo: "/people/2026-08/hwang-hj.jpg", linkedin: "https://www.linkedin.com/in/hyunjin-hwang-40892697/" },
      ] as Person[],
    },
  ],

  partnersTitle: p("함께한 곳", "Partners"),
  partnersLead: p("2026년 8월 행사 당시의 표기 그대로예요.", "As credited at the time, August 2026."),
  hostLabel: p("주최", "Host"),
  hostLine: p("5개 사의 AX 컨소시엄. 실제 기업 과제를 함께 냅니다.", "a five-firm AX consortium setting real problems"),
  hostMark: { name: "AXMOS", src: "/partners/logos/paper/axmos-wordmark.png", w: 600, h: 120 } as Logo,
  hosts: [
    { name: "Translink Investment", src: "/partners/logos/white/trimmed/translink.png", w: 330, h: 91 },
    { name: "Wilt Venture Builder", src: "/partners/logos/white/trimmed/wilt.png", w: 309, h: 148 },
    { name: "Codepresso", src: "/partners/logos/white/trimmed/codepresso.png", w: 456, h: 91 },
    { name: "Popup Studio", src: "/partners/logos/white/trimmed/popup-studio.png", w: 512, h: 245 },
    { name: "Drimaes", src: "/partners/logos/white/trimmed/drimaes.png", w: 332, h: 50 },
  ] as Logo[],
  organizersLabel: p("주관", "Organizers"),
  organizers: [
    { name: "SMU KSA", src: "/partners/logos/white/trimmed/smu-lion.png", w: 292, h: 173 },
    { name: "NUS Korea Society", src: "/partners/logos/white/trimmed/nus.png", w: 512, h: 512 },
    { name: "NTU KSA", src: "/partners/logos/white/trimmed/ntu-ksa.png", w: 318, h: 382 },
  ] as Logo[],
  sponsorsLabel: p("후원", "Sponsors"),
  sponsors: [
    ["AWS", "aws"], ["INNOVATE 360", "innovate360"], ["L^IFE", "life"], ["BZCF", "bzcf"],
    ["Korean Association in Singapore", "korean-association"], ["Nuldam", "nuldam"], ["Jeju Haenyeo", "haenyeo-kitchen"],
    ["Onword Lab", "onword-lab"], ["REmited", "remited"], ["Brand Boost", "brandboost"], ["Hashed", "hashed"],
  ].map(([name, file]) => ({ name, src: `/partners/logos/white/trimmed/${file}.png`, w: 300, h: 120 })) as Logo[],

  thanksTitle: p("고마운 이름들", "Thank you"),
  thanks: [
    p("문제를 낸 회사", "The company that set the problem"),
    p("저녁 시간을 내 준 멘토들", "The mentors who gave their evenings"),
    p("무대에 선 연사와 전문가들", "The speakers and expert reviewers"),
    p("1:1 멘토링에 회관을 내어 준 싱가포르 한인회", "The Korean Association in Singapore, for its hall"),
    p("각 학교 한인 학생회 운영진", "The student associations at each school"),
    p("그리고 마지막 날 무대에 선 21팀", "And the 21 teams on the final day"),
  ],
  thanksClose: p("이 이름들이 지금의 나루를 만들었어요.", "Those names are what NARU is made of."),
  // DECIDED 2026-12-23 (화면 점검 상 2): 12월은 열지 않았습니다. 홈의 다음 줄과 같은 말로, 버튼은 회고로.
  nextCta: p("회고 보기", "Read the look-back"),
};
