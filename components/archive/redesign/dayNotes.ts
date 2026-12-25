// DECIDED 2026-12-25 (사용자: "어떤 인사이트들이 공유가 되었는지 through the 연사 every day 그런것도 각날을 클릭하면 좀 디테일하게"): 8월 기록에서 날을 누르면 펼쳐지는 글.
// 근거는 세션 요약, 발표 자료, 멘토링 회의록이고 전부 풀어 쓴 말입니다(docs/aug-day-notes-brief.md). 따옴표로 옮긴 발언은 없습니다.
// 쓰지 않는 것: 사전 세션 연사의 이름(본인 요청), 예로 나온 고객사와 투자 회사 이름, 멘토링에 온 팀과 학생, 어느 멘토의 말인지.
// Day 5 코드프레소와의 시간은 답변 기록이 없어 모아 간 질문만, Day 8 간담회는 발언 기록이 없어 다룬 질문과 확인되는 결론 하나만 적었습니다.
import type { Phrase } from "@/data/dictionaryCore";

export type Talk = { title: Phrase; by?: Phrase; lead?: Phrase; points: Phrase[] };

const p = (ko: string, en: string): Phrase => ({ ko, en });

export const preNotes: Talk[] = [
  {
    title: p("데모는 쉽고, 시스템은 어렵다", "The demo is easy, the system is hard"),
    by: p("Microsoft 솔루션 아키텍트", "Solution architect, Microsoft"),
    points: [
      p("혼자 쓰는 AI와 회사가 쓰는 AI는 모델만 같아요. 회사에서는 누가 무엇을 볼 수 있는지, 어떤 업무 규칙을 따르는지, 이미 쓰는 시스템과 어떻게 잇는지, 어디서 사람이 승인하는지까지 만들어야 해요.", "The AI you use alone and the AI a company uses share a model and little else. A company also has to settle who can see what, which business rules apply, how it connects to existing systems, and where a person approves."),
      p("에이전트를 만들 때는 누가, 어떤 업무 흐름에서, 무엇에 막히는지부터 찾아요. 해결책은 그다음이에요.", "Building an agent starts with finding who is stuck, in which process, and on what. The solution comes after that."),
      p("물건을 사고 대금을 내는 과정을 예로 들었어요. 중복 청구, 과다 청구, 발주서 없는 청구서를 잡아내는 에이전트를 그 자리에서 돌려 봤고요.", "The example was buying goods and paying for them. An agent that catches duplicate invoices, over-billing and missing purchase orders ran live in the room."),
      p("사람을 더 쓰면 풀리는 일인지 먼저 물어보라고 했어요. 청구서 백 장은 사람이 볼 수 있어도 만 장은 어려워요. AI는 그때 써요.", "Ask first whether adding people would solve it. A person can check a hundred invoices but not ten thousand, and that is when AI is worth using."),
      p("코드보다 설계 문서와 흐름도를 먼저 그리고, 시제품은 로우코드로 빨리 만들어 한 화면에서 끝내는 편이 좋아요.", "Write the design and draw the flow before any code. Build the prototype quickly with low-code tools and keep it to one screen."),
      p("진로를 준비한다면 자격증 하나보다 회사의 업무 흐름을 먼저 익히라고 했어요. 돈이 어디서 들어와 어디로 나가는지가 출발점이에요.", "For your career, learn how a company's processes work before collecting another certificate. Start with where the money comes in and where it goes out."),
    ],
  },
];

export const dayNotes: Talk[][] = [
  // Day 1
  [
    {
      title: p("키노트: 취업과 창업의 사이", "Keynote: between a job and a startup"),
      by: p("원대로 대표님, Wilt Venture Builder", "Won Dae-ro, Wilt Venture Builder"),
      points: [
        p("인터넷은 정보를, 모바일은 연결을, AI는 지능을 누구나 쓰게 했어요. 앞 세대의 기준으로 진로를 짜면 잘 맞지 않는 이유예요.", "The internet opened up information, mobile opened up connection, and AI is opening up intelligence. That is why career plans built on the previous generation's rules fit badly now."),
        p("AI는 자료 정리나 초안 쓰기처럼 신입이 하던 일부터 가져가요. 대신 창업의 문턱은 낮아졌어요. 연사가 든 숫자로는 5억 원쯤 들던 시작 비용이 5천만 원 수준이고, 몇 달 걸리던 첫 제품이 1~2주면 나와요.", "AI takes junior work first, such as research and first drafts. Starting a company, though, got easier. By the speaker's figures, a start that cost about ₩500M now costs about ₩50M, and a first product that took months takes one or two weeks."),
        p("학교를 그만두거나 가진 걸 다 걸 필요는 없어요. 한 사람이라도 내가 의도한 대로 써 주면 그게 첫 성공이에요.", "You don't have to drop out or bet everything. If even one person uses what you made the way you meant it, that is a first success."),
        p("이 8일에서 볼 건 문제를 어떻게 진단했고 어떤 접근을 골랐는지예요. 데모는 그걸 뒷받침해요.", "What counts in these eight days is how you diagnosed the problem and which approach you chose. The demo backs that up."),
        p("바깥에서 온 사람은 ‘굳이 왜 그렇게 하지?’를 물을 수 있어요. 더 잘하게 만들기 전에, 안 해도 되는 일인지부터 보세요.", "Outsiders can ask “why do it that way at all?” Before making a task faster, check whether it needs doing."),
        p("야구에서는 열 번 중 일곱 번 실패해도 최고 타자예요. 홈런 하나보다 타석에 계속 서는 게 중요하다고 했어요.", "In baseball, failing seven times out of ten still makes you a top hitter. Keep coming up to bat instead of waiting for one home run."),
      ],
    },
    {
      title: p("AI와 개발하는 순서", "How to order the work with AI"),
      by: p("한장환 님, AWS", "Jang Whan Han, AWS"),
      points: [
        p("개발에서 시간은 기다리는 데 많이 들어요. 환경 준비, 보안 승인, 테스트를 서로 기다리느라 멈추거든요.", "Much of the time in software goes to waiting: for an environment, a security approval, a test run."),
        p("AI에 통째로 맡기면 맥락을 몰라 결과를 믿기 어렵고, 코딩만 맡기면 아낀 시간이 다른 절차에서 도로 나가요.", "Hand everything to AI and it lacks the context to be reliable. Use it only for coding and the time saved leaks out in the other steps."),
        p("그래서 AWS가 소개한 방식은 AI가 계획을 내고 사람이 확인한 다음, AI가 실행하고 사람이 결과를 다시 확인하는 순서예요.", "The method AWS introduced goes in turns: AI drafts a plan, people check it, AI carries it out, and people check the result."),
        p("모호한 건 AI가 먼저 되묻게 하고, 단계마다 정한 내용을 남겨 다음 단계로 넘겨요. 판단과 책임은 사람에게 있어요.", "Let AI ask when something is unclear, and record each decision so the next step can build on it. Judgement and responsibility stay with people."),
      ],
    },
    {
      title: p("여는 인사", "Opening remarks"),
      by: p("Hashed", "Hashed"),
      points: [
        p("이력서보다 만든 것과 고쳐 나가는 속도를 본다고 했어요.", "They look at what you built and how fast you improve it, more than at a résumé."),
        p("바이브 코딩으로 전부 만들 수 있다는 건 과한 믿음이지만, 첫 시제품까지는 분명히 가요.", "Believing you can vibe-code everything is too much, but it will get you to a first working version."),
        p("실제 문제를 이해하고, 판단을 하나 내리고, 돌아가는 데모로 보여 주면 돼요. 작더라도 끝까지요.", "Understand a real problem, make one decision, and show it with a working demo. Keep it small and finish it."),
      ],
    },
  ],
  // Day 2
  [
    {
      title: p("크래시코스: 바이브 코딩 입문", "Crash course: an introduction to vibe coding"),
      by: p("김지훈 이사님, Codepresso", "Jihoon Kim, Codepresso"),
      points: [
        p("챗봇은 답을 주고 끝나지만 에이전트는 계획하고, 실행하고, 결과를 보고 다시 계획해요. 파일을 고치거나 프로그램을 돌리는 도구가 손과 발이고요.", "A chatbot answers and stops. An agent plans, acts, looks at the result and plans again, with tools for editing files and running programs as its hands and feet."),
        p("편해진 만큼 사고가 날 수 있는 범위도 커졌어요. 작업할 폴더를 정해 주고, 익숙해질 때까지는 실행 전에 승인을 받게 하세요.", "It is convenient, and it can also do more damage. Limit it to one folder, and have it ask before acting until you are used to it."),
        p("기능 하나마다 대화를 새로 시작하는 게 좋아요. 한 대화에 여러 일이 섞이면 AI가 앞의 내용에 끌려가요.", "Start a new conversation for each feature. When several jobs share one, the AI gets pulled along by what came before."),
        p("코드를 쓰기 전에 계획부터 받고, 귀찮아도 끝까지 읽으세요.", "Ask for a plan before any code, and read it to the end even when it is tedious."),
        p("구현, 테스트, 커밋을 습관으로 만들어요. 커밋은 그 순간의 파일을 찍어 두는 거라 망가져도 돌아갈 수 있어요.", "Make build, test, commit a habit. A commit is a snapshot of your files, so you can go back when something breaks."),
      ],
    },
  ],
  // Day 3
  [
    {
      title: p("멘토들이 짚은 것", "What the mentors pointed out"),
      by: p("1:1 멘토링, 온라인", "1:1 mentoring, online"),
      points: [
        p("다 하려고 하지 말고 제일 아픈 곳 한두 개를 고르세요. 처음 만드는 팀일수록 크게 잡으면 무너지기 쉬워요.", "Pick the one or two places that hurt most. First-time teams that aim wide tend to fall apart."),
        p("이미 파는 도구가 해 주는 일이면 새로 만들 이유가 약해요. 기존 도구부터 찾아보세요.", "If a product on the market already does it, there is little reason to build it. Look at existing tools first."),
        p("AI가 지원자에게 점수를 매기게 하려면 사람이 기준을 먼저 자세히 적어야 해요.", "Before AI can score applicants, people have to write down the criteria in detail."),
        p("어떻게 돌아가는지만큼 언제 망가지는지도 알아야 해요. 그때 어떻게 할지까지 답할 수 있어야 남이 쓰는 제품이 돼요.", "Know when it breaks as well as how it works. It becomes a product others can use once you can say what happens then."),
        p("셋째 날에 답을 하나로 굳히지 마세요. 여러 개를 늘어놓고, 남은 날에 끝낼 수 있는지로 추리면 돼요.", "Don't settle on one answer on day three. List many, then keep the ones you can finish in the days left."),
      ],
    },
  ],
  // Day 4
  [
    {
      title: p("멘토들이 짚은 것", "What the mentors pointed out"),
      by: p("1:1 멘토링, 온라인", "1:1 mentoring, online"),
      points: [
        p("문제지에 적힌 건 증상일 때가 많아요. 시간이 오래 걸린다는 말 뒤에, 문의가 충분히 들어오지 않는다는 원인이 있을 수 있어요.", "What the brief describes is often a symptom. Behind “it takes too long” there may be a cause such as too few enquiries coming in."),
        p("같은 문제를 풀면 답은 비슷해져요. 왜 그 병목을 골랐는지를 숫자로 말하면 거기서 갈려요.", "Teams solving the same problem reach similar answers. Being able to say in numbers why you chose that bottleneck sets you apart."),
        p("‘그냥 ChatGPT를 쓰면 안 되나요?’에 답이 있어야 해요. 비용, 속도, 정확한 규칙도 답이 될 수 있어요.", "Have an answer to “why not just use ChatGPT?” Lower cost, speed or precise rules can be one."),
        p("AI가 매긴 점수는 마지막에 결정하는 사람의 생각까지 움직여요. 어디까지 AI에 맡길지는 팀이 정해야 하고요.", "A score from AI sways the person who makes the final call. The team has to decide how far to let AI go."),
      ],
    },
  ],
  // Day 5
  [
    {
      title: p("문제를 낸 회사와의 시간", "Time with the company that set the problem"),
      by: p("이동훈 대표님, 황현진 이사님, Codepresso", "Lee Dong-hoon and Hyunjin Hwang, Codepresso"),
      lead: p("답변은 기록으로 남기지 못해서, 팀들에게서 모아 간 질문을 옮겨요.", "The answers were not recorded, so these are the questions gathered from the teams."),
      points: [
        p("채용 담당자가 하루 중 가장 오래 붙잡고 있는 일은 뭔가요?", "What takes up most of a recruiter's day?"),
        p("무엇을 보고 이번 채용은 잘됐다고 판단하나요?", "How do you judge that a hire went well?"),
        p("새 도구를 들일 때 누가, 무엇을 보고 결정하나요?", "When you bring in a new tool, who decides, and based on what?"),
        p("마케팅에서 좋은 문의란 어떤 문의인가요?", "In marketing, what makes an enquiry a good one?"),
        p("콘텐츠 한 편이 나가기까지 실제로 어떤 단계를 거치나요?", "What steps does a piece of content really go through before it is published?"),
      ],
    },
    {
      title: p("멘토들이 짚은 것", "What the mentors pointed out"),
      by: p("1:1 멘토링", "1:1 mentoring"),
      points: [
        p("한 달에 얼마나 걸리던 일이 얼마로 줄었는지, 효과를 숫자로 보여 주세요.", "Show the effect in numbers: how long the work took per month, and how long it takes now."),
        p("사람이 고른 결과만 남기지 말고 고른 이유도 같이 남기세요. 그 이유가 다음번의 기준이 돼요.", "Record why a person chose something along with what they chose. The reasons become the criteria next time."),
        p("채용에 AI를 쓰면 법도 봐야 해요. 떨어진 사람이 이유를 물을 때 답할 수 있어야 하거든요.", "Using AI in hiring raises legal questions. You need to be able to answer when a rejected applicant asks why."),
        p("발표장에서 바로 돌리는 데모는 잘 멈춰요. 영상으로 찍어 두는 편이 안전해요.", "Live demos often fail on stage. Recording a video is safer."),
      ],
    },
  ],
  // Day 6
  [
    {
      title: p("멘토들이 짚은 것", "What the mentors pointed out"),
      by: p("1:1 멘토링, 온라인", "1:1 mentoring, online"),
      points: [
        p("기능을 늘어놓지 말고 순서대로 말하세요. 회사가 겪는 문제, 그중 우리가 고른 진짜 문제, 그걸 푼 방법이에요.", "Don't list features. Go in order: the problems the company has, the one you decided is the real one, and how you solved it."),
        p("기능마다 어떤 문제를 푸는지 한 문장을 붙여 보세요. 붙지 않는 기능은 빼도 돼요.", "Add one sentence to each feature saying which problem it solves. If you can't, the feature can go."),
        p("듣는 사람은 한 번, 짧게 들어요. 우리만의 말로 한 문장이면 기억에 남아요.", "The audience hears it once, briefly. One sentence in your own words is what they will remember."),
        p("AI를 쓰지 않은 것도 이유가 있으면 강점이에요. 규칙만으로 되는 일이라 그렇게 만들었다고 말하면 돼요.", "Leaving AI out is a strength if you had a reason. Say that simple rules were enough for the job."),
        p("발표 5분을 데모로 채우지 마세요. 왜 필요한지를 먼저 설득하고 데모는 끝에 짧게요.", "Don't spend all five minutes on the demo. Make the case for why it is needed, then show it briefly at the end."),
      ],
    },
  ],
  // Day 7
  [
    {
      title: p("창업을 이루는 다섯 가지", "Five things a startup is made of"),
      by: p("박희덕 대표님, 트랜스링크인베스트먼트", "Park Hee-deok, Translink Investment"),
      points: [
        p("창업에는 변수가 너무 많아서 다섯으로 줄여 봐요. 하고 싶은 마음, 해낼 능력, 팀, 자본, 시간이에요.", "A startup has too many variables, so he narrows them to five: desire, ability, team, capital and time."),
        p("협력은 덧셈보다 곱셈에 가까워요. 다섯 명이 저마다 두 배씩 힘을 내면 32배가 되고, 절반만 열면 32분의 1이 돼요. 실제 통계는 아니고 원리를 보여 주는 계산이에요.", "Working together is closer to multiplying than adding. If five people each double their output, you get 32 times; if each holds half back, you get one thirty-second. It is an illustration, not a statistic."),
        p("아이디어는 감춰도 결국 따라 해요. 먼저 꺼내 놓고 빨리 움직이는 게 지키는 방법이에요.", "Ideas get copied even if you hide them. Sharing early and moving fast is how you protect one."),
        p("모르고 한 틀린 말은 나중에 고쳐서 배움으로 바꿀 수 있어요. 알고 한 거짓말은 어디서부터 틀렸는지 찾을 수 없어서 다시 살리기 어렵고요.", "A mistake made in good faith can be fixed and learned from. After a deliberate lie, nobody can tell where things went wrong, so it is hard to recover."),
        p("가능성 열 개에서 시작해 묻고, 만들고, 고객의 반응을 보며 줄여 나가요. 끝까지 남는 게 핵심이에요. 참가자들이 한 주 동안 한 일도 이 과정이라고 했어요.", "Start with ten possibilities and cut them down by asking, building and watching how customers react. What remains is the core. He said the students had spent the week doing exactly this."),
        p("질문 시간에는 투자를 받을 때 높은 기업가치만 좇지 말고, 그 분야를 아는 투자자인지 보라고 했어요. 좋은 팀은 정보를 나누고 거짓말하지 않는 팀이고, 전문성은 그 위에 얹는 거라고요.", "In the Q&A he advised looking for investors who know your field instead of chasing the highest valuation. A good team shares information and doesn't lie, and expertise goes on top of that."),
      ],
    },
    {
      title: p("마지막 점검", "Final check"),
      by: p("멘토 라운드테이블", "Mentor round tables"),
      points: [
        p("발표 전날에는 기능을 더하기보다 설명을 다듬으세요. 전날과 같은 결과물인데 설명을 바꾸자 멘토의 평가가 달라진 팀도 있었어요.", "The day before presenting, work on the explanation instead of adding features. One team changed only how they explained the same work, and the mentor's view of it changed."),
        p("데모는 많이 만들었다는 걸 보이려는 게 아니라 돌아간다는 걸 확인시키는 자리예요.", "A demo is there to confirm that it works, not to show how much you made."),
      ],
    },
  ],
  // Day 8
  [
    {
      title: p("발표", "Presentations"),
      points: [
        p("21팀이 문제를 낸 회사와 현업 전문가 앞에 섰어요. 한 팀에 10분, 발표 5분과 질문과 피드백 5분이었어요.", "21 teams stood in front of the company that set the problem and people from industry. Each had ten minutes: five to present, five for questions and feedback."),
      ],
    },
    {
      title: p("커리어 간담회: FDE로 일한다는 것", "Career panel: working as an FDE"),
      by: p("박희덕 대표님, 이동훈 대표님, 진행 원대로 대표님", "Park Hee-deok and Lee Dong-hoon, moderated by Won Dae-ro"),
      points: [
        p("FDE(Forward Deployed Engineer)는 고객 회사 안으로 들어가 어디서 막히는지 찾고, 실제로 돌아가는 것까지 만드는 엔지니어예요.", "An FDE (Forward Deployed Engineer) goes inside the client's company, finds where work gets stuck, and builds something that runs."),
        p("실제로 무슨 일을 하는지, 어떤 사람을 뽑는지, 전공하지 않은 사람에게도 열려 있는지를 이야기했어요.", "The panel took up what the job is, who gets hired, and whether it is open to people from other majors."),
        p("남은 결론은 학벌이나 전공보다 함께 일하는 능력이 앞선다는 것이었어요.", "The conclusion that stayed: being able to work with others comes before your school or your major."),
      ],
    },
  ],
];
