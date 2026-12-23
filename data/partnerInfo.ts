// DECIDED 2026-12-23 (사용자: "브랜드들은 클릭하면 거기 웹사이트로 이동, 그리고 회사 소개도 나오면 좋겠음", "the description of the companies need to be the same or similar length"):
// 로고 이름(data/naru.ts, components/archive/redesign/copy.ts의 name)마다 공식 사이트와 한 줄 소개. 한국어 28~36자, 영어 76~90자로 길이를 맞춥니다.
// 소개는 각 회사의 공식 사이트(없으면 LinkedIn 회사 페이지)에서 2026-12-23에 읽은 말로만 썼고, 최상급, 금지어(brand 9장), 가운뎃점, em dash는 뺐습니다.
// NUS Korea Society는 LinkedIn 회사 페이지 "KORIDGE 싱가포르 국립대학교 한인회"(회장 경력의 NUSKS가 가리키는 곳). 페이지에 적힌 인스타그램 @nus__ks는 열리지 않아 LinkedIn으로.
// 싱가포르 한인회(koreansingapore.org가 열리지 않음)와 SMU KSA(KOMOS)는 공식 인스타그램으로. 법무법인 웨이브는 wavelaw.co.kr(영문명 Lawfirm WAVE, 2026-02 리뉴얼로 로고가 바뀐 것으로 봄).
// Brand Boost는 주식회사 쭉(ZOOC, 건국대 창의관)의 서비스(사용자, LinkedIn 회사 페이지, brandboost.kr 2026-12-23).

// DECIDED 2026-12-23 (사용자: "얼마나 후원을 해주었는지도 8월이랑 12월 dropbox mcp 써서 파악하고 반영도 해줘", "merge to the main, 내역까지"):
// aug, dec는 그 행사에서 실제로 받은 것(12월은 취소 전 확정된 것). Dropbox 자료와 Gmail에서 확인된 값만 쓰고, 자료끼리 어긋나는 금액
// (8월 해시드 요청액, 12월 법무법인 웨이브, AXMOS)은 쓰지 않습니다. brand 9장 금액 예외에 이 자리를 더했습니다.
export type Note = { ko: string; en: string };
export type PartnerInfo = { url?: string; ko?: string; en?: string; aug?: Note; dec?: Note };
const n = (ko: string, en: string): Note => ({ ko, en });

export const partnerInfo: Record<string, PartnerInfo> = {
  AXMOS: { url: "https://axmos.ai/kr", ko: "기업 업무를 분석해 AI 에이전트를 만들고 현장에 붙이는 컨소시엄", en: "A consortium that maps company workflows, then builds and deploys AI agents into them", aug: n("주최, 키노트와 피드백 패널", "Host, keynote and feedback panel") },
  "Translink Investment": { url: "https://translink.kr", ko: "한국과 실리콘밸리를 잇는 크로스보더 투자를 하는 벤처캐피털", en: "A venture capital firm making cross-border investments between Korea and Silicon Valley", aug: n("주최 회원사, 피드백 패널", "Host member, feedback panel") },
  "Wilt Venture Builder": { url: "https://www.wiltvb.com/", ko: "한국과 싱가포르에서 창업팀과 함께 회사를 만들고 투자하는 스튜디오", en: "A Korea-Singapore venture studio that co-builds and co-invests with founding teams", aug: n("주최 회원사, 오프닝 키노트", "Host member, opening keynote") },
  Codepresso: { url: "https://codepresso.io", ko: "기업과 대학 구성원의 AI 활용 역량을 진단하고 교육하는 플랫폼", en: "A platform that measures how well staff and students use AI, then trains them up", aug: n("출제 두 트랙, Day 2 크래시코스, 수료증", "Two problem tracks, Day 2 crash course, certificates") },
  "Popup Studio": { url: "https://popupstudio.ai", ko: "기업 현장에 직접 들어가 AI 도입 성과를 만들어 내는 AX 회사", en: "An AX company that works inside client teams to deliver results from adopting AI", aug: n("Day 5~7 멘토링 오피스아워", "Mentoring office hours, Days 5 to 7") },
  Drimaes: { url: "https://www.drimaes.com", ko: "OTA와 차량 인포테인먼트 등 소프트웨어 정의 차량 솔루션 회사", en: "A mobility software company building SDV solutions such as OTA updates and infotainment", aug: n("주최 회원사", "Host member") },
  AWS: { url: "https://aws.amazon.com/ko/", ko: "사용한 만큼 요금을 내는 클라우드 컴퓨팅 서비스를 만드는 회사", en: "Amazon's cloud computing service, offering on-demand infrastructure, pay as you go", aug: n("Day 7 오피스 공간, 연사와 멘토", "Day 7 office space, a speaker and mentors") },
  "INNOVATE 360": { url: "https://innovate360.sg/", ko: "생산 시설과 벤처 펀드를 갖춘 싱가포르 식품 스타트업 액셀러레이터", en: "A Singapore food startup accelerator with production facilities and its own venture fund", aug: n("Day 5 L^IFE 공간 운영", "Ran the Day 5 L^IFE venue") },
  "L^IFE": { url: "https://innovate360.sg/", ko: "Innovate 360이 싱가포르에 연 로컬 브랜드 리테일 공간", en: "A two-floor retail space and accelerator for local brands, run by Innovate 360", aug: n("Day 5 대관과 장비 무상, S$1,500 상당", "Day 5 venue and AV free of charge, worth S$1,500") },
  BZCF: { url: "https://bzcf.io/", ko: "비즈니스와 일하는 사람의 이야기를 매일 다루는 콘텐츠 채널", en: "A business media channel publishing daily stories on companies and the people behind them", aug: n("행사 소개 기사", "A feature article on the event") },
  "Korean Association in Singapore": { url: "https://www.instagram.com/koreanassociation.sg/", ko: "싱가포르에 사는 한인들의 교류와 생활을 돕는 한인회 단체", en: "The community body for Koreans living in Singapore, running events and member support", aug: n("1:1 멘토링 회관, 심사위원 연결, 구디백", "Hall for 1:1 mentoring, panel introductions, goodie bags") },
  Nuldam: { url: "https://www.nuldam.com/", ko: "저당, 고단백 같은 건강한 간식과 원료를 만들어 파는 식품 브랜드", en: "A Korean food brand making healthier snacks, such as low-sugar and high-protein ones", aug: n("시상 바우처 S$75, S$50", "Award vouchers, S$75 and S$50") },
  "Jeju Haenyeo": { url: "https://jejuhaenyeosg.com/", ko: "제주 해녀의 음식과 이야기를 공연처럼 선보이는 싱가포르 다이닝", en: "A performance dining experience in Singapore built on the food and stories of Jeju haenyeo", aug: n("0→100 상 음료 바우처", "Drink vouchers for the 0→100 award") },
  "Onword Lab": { url: "https://www.onwordlab.com/", ko: "업종별 AI 에이전트 팀으로 오래된 회사의 반복 업무를 맡는 회사", en: "A company deploying industry AI agent teams to take busy work off older businesses", aug: n("멘토링", "Mentoring") },
  REmited: { url: "https://www.linkedin.com/company/remited/", ko: "영수증 구매 데이터로 브랜드에 소비자 행동 데이터를 주는 서비스", en: "A Seoul data service that turns receipt purchase data into consumer insight for brands", aug: n("멘토링", "Mentoring") },
  "Brand Boost": { url: "https://www.brandboost.kr/", ko: "AI로 제작 사양을 정리해 파트너와 잇는 맞춤 제작 서비스", en: "A custom merch service that uses AI to spec each order and match it with the right maker", aug: n("굿즈, 후드와 캡 60세트", "Merch, 60 hoodie and cap sets") },
  Hashed: { url: "https://www.hashed.com/", ko: "AI, 크립토 등 프런티어 기술 창업자에 초기 투자하는 벤처 펀드", en: "An early-stage venture fund backing founders in AI, crypto and other frontier technology", aug: n("Day 1 장소비 지원", "Funding for the Day 1 venue") },
  "SMU KSA": { url: "https://www.instagram.com/komos_sg/", ko: "싱가포르경영대학교의 한인 학생들이 직접 꾸리는 학생회", en: "The Korean student association at Singapore Management University, run by its students", aug: n("주관, 모객과 설명회", "Organiser, recruiting and the info session") },
  "NUS Korea Society": { url: "https://www.linkedin.com/company/koridge/", ko: "싱가포르국립대학교의 한인 학생들이 직접 꾸리는 학생회", en: "The Korean student society at the National University of Singapore, run by its students", aug: n("주관, 모객과 설명회", "Organiser, recruiting and the info session") },
  "NTU KSA": { url: "https://www.linkedin.com/company/ntu-ksa-korean-student-association/", ko: "난양공과대학교의 한인 학생들이 직접 꾸리는 한인 학생회", en: "The Korean student association at Nanyang Technological University, run by its students", aug: n("주관, 모객과 설명회", "Organiser, recruiting and the info session") },

  "Lazy Yogurt": { url: "https://www.lazyyogurt.com/", ko: "72시간 동안 유청을 걸러 만드는 수제 그릭요거트 브랜드", en: "A handmade Greek yogurt brand from Seoul that strains its yogurt for 72 hours", dec: n("이슈 출제, 우수팀 후속 미팅", "Set an issue, follow-up meeting for the top team") },
  "Feed Media": { url: "https://feedmedia.io", ko: "글로벌 AI, 테크 브랜드의 한국 소셜 마케팅을 맡는 에이전시", en: "A social media agency that helps global AI and tech brands launch and grow in Korea", dec: n("영상 검수 이슈와 검수 데이터", "A video review issue and its review data") },
  GroupBy: { url: "https://groupby.kr/", ko: "검증된 스타트업의 채용 공고를 모아 보여 주는 채용 플랫폼", en: "A Korean hiring platform listing open roles at vetted startups, from dev to marketing", dec: n("이슈 출제, 한국 참가자 신청 접수", "Set an issue, took Korean sign-ups") },
  "아산나눔재단 Asan Nanum Foundation": { url: "https://www.asan-nanum.org/", ko: "기업가정신을 넓히기 위해 창업과 청년을 지원하는 공익재단", en: "A public foundation spreading entrepreneurship by supporting founders and young people", dec: n("12월 21일 MARU180 이벤트홀, 100명", "Dec 21, MARU180 event hall for 100") },
  MARU180: { url: "https://maru.org/", ko: "아산나눔재단이 역삼에서 운영하는 창업가들을 위한 공간", en: "An entrepreneurship hub in Yeoksam, Seoul, run by the Asan Nanum Foundation for founders", dec: n("12월 21일 이벤트홀, 100명", "Dec 21, event hall for 100") },
  FASTFIVE: { url: "https://fastfive.co.kr/", ko: "공유오피스부터 사옥 구축까지 사무 공간을 제공하는 오피스 회사", en: "A Korean office company offering everything from coworking space to full HQ builds", dec: n("12월 18일 선릉센트럴점 건물 전체", "Dec 18, the whole Seolleung Central building") },
  "디캠프 DCAMP": { url: "https://dcamp.kr/", ko: "투자와 육성 인프라로 창업자의 성장을 돕는 스타트업 지원 기관", en: "A Seoul startup support organization helping founders grow through investment and programs", dec: n("12월 19일 디캠프 선릉 이벤트홀", "Dec 19, DCAMP Seolleung event hall") },
  Lovable: { url: "https://lovable.dev/", ko: "대화로 설명하면 웹 앱과 사이트를 만들어 주는 AI 개발 도구", en: "An AI building tool that turns plain-language prompts into working web apps and sites", dec: n("참가자 1인 100 크레딧", "100 credits per participant") },
  Readray: { url: "https://readray.ai", ko: "논문, 영상, 글을 함께 읽으며 핵심을 정리해 주는 AI 도구", en: "An AI reading tool, formerly LilysAI, that summarizes papers, videos and articles", dec: n("수상 팀원 15명, Pro 2개월", "Two months of Pro for 15 award winners") },
  "와이드모바일 도시락eSIM WideMobile": { url: "https://www.dosirakesim.com/", ko: "유심 교체 없이 해외에서 데이터를 쓰는 eSIM 서비스 도시락이심", en: "Dosirak eSIM, a service for using mobile data abroad without swapping your SIM card", dec: n("상금 100만 원, 두 부문 50만 원씩", "KRW 1,000,000 in prizes, 500,000 for each of two awards") },
  "법무법인 웨이브 Lawfirm WAVE": { url: "https://www.wavelaw.co.kr", ko: "기업과 스타트업의 법률 문제를 한 팀으로 맡는 법무법인", en: "A Korean law firm handling corporate and startup legal work as a single integrated team", dec: n("상금", "Prize money") },
  "Terminal Espresso House": { url: "https://www.linkedin.com/company/terminalespressohouse/", ko: "한국에서 에스프레소 하우스 매장을 운영하는 커피 브랜드", en: "A Korean coffee brand running an espresso house, which supplied the event's snacks", dec: n("다과", "Refreshments") },
  "트레바리 TREVARI": { url: "https://trevari.co.kr", ko: "한 달에 한 권 읽고, 쓰고, 대화하는 독서모임 커뮤니티", en: "A Korean book club community where members read a book a month, write and meet to talk", dec: n("독서모임 10만 원 쿠폰 80장", "80 book club vouchers worth KRW 100,000 each") },
  "Carraway & Gatsby Corporation": { url: "https://cgcorp.io", ko: "AI와 소프트웨어 프로덕트를 직접 만들고 운영하는 독립 회사", en: "An independent AI and software company that builds and runs its own web products", dec: n("Day 1 Lovable 워크숍 진행", "Ran the Day 1 Lovable workshop") },
  Bloom: { url: "https://bloomworld.ai/", ko: "서울에서 AI 밋업과 라운드테이블을 여는 AI 커뮤니티", en: "A Seoul AI community hosting meetups and roundtables for developers and founders", dec: n("현업 멘토 8명, MARU180 연결", "Eight mentors, and the MARU180 introduction") },
  "크라이치즈버거 Cry Cheese Burger": { url: "https://www.crycheeseburger.com/", ko: "2013년 부천에서 시작해 전 매장을 직영하는 수제 치즈버거", en: "A handmade cheeseburger brand that started in Bucheon in 2013 and runs every store", dec: n("Day 1, 4 식사 할인과 손편지", "Discounted meals and handwritten notes, Days 1 and 4") },
  "아이디어파트너스 Idea Partners": { url: "https://www.ideapartners.co.kr", ko: "초기 스타트업에 투자하고 함께 성장을 돕는 벤처 투자사", en: "An investment firm backing early-stage startups and working alongside them as they grow", dec: n("보도 다섯 번 계획", "Five planned press releases") },
};
