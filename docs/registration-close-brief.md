# 크로싱 서울 등록 닫기 (2026-11-23)

## 0. 지금
- 등록은 naru.community에서만 열려 있다. 그 배포는 다른 기여자의 Vercel이고, 등록 창 값이 이 레포에 없다.
- main의 등록 창은 비어 있어 "아직 안 엶"이고, 홈은 "등록 시작은 11.16"을 보인다.

## 1. 뒤
- DB가 크로싱 서울의 새 등록 행을 받지 않는다. 이미 들어온 행은 그대로다.
- main의 등록 창은 마감 상태이고, 홈과 `/crossing`은 마감 안내를 보인다.
- naru.community 화면은 그 배포가 다시 올라올 때까지 등록 버튼이 남고, 제출은 DB에서 실패한다.

## 결정
- 사용자: "일단 다 닫아줘". 마감 시각은 2026-11-23 16:10 KST.
- 판단 질문: 새 자리를 넓히는 변경은 아니고, 이미 등록한 사람의 자리와 기록을 그대로 지킨다.
- 다시 열 때: `drop trigger crossing_registrations_closed on public.crossing_registrations;`와 `closesAt` 되돌리기.

## 검증
- 트리거 적용 뒤 행 수 7 그대로, 되돌리는 삽입 시험은 `registration_closed`로 거절.
- 로컬 API는 403 `registration_closed`, 홈은 마감 안내.

## 커밋
- CHANGELOG 2026-11-23 항목에 적는다.

결정이 남는 곳: `lib/registrationWindow.ts`의 DECIDED 주석, `supabase/migrations/0026_crossing_registration_closed.sql`.
