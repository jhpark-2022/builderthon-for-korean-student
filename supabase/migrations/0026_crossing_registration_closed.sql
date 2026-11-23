-- DECIDED 2026-11-23 (사용자: "일단 다 닫아줘"): 크로싱 서울 12월 등록을 DB에서 닫습니다.
-- naru.community는 다른 Vercel 배포라 이 레포의 등록 창으로 닫히지 않아, 새 등록 행만 막습니다.
-- 이미 들어온 행은 읽기, 고치기, 지우기 모두 그대로입니다. 다시 열려면 아래 한 줄을 실행합니다.
--   drop trigger crossing_registrations_closed on public.crossing_registrations;
do $migration$
begin
  execute $sql$
    create or replace function public.crossing_registration_closed()
    returns trigger
    language plpgsql
    set search_path = ''
    as $fn$
    begin
      if new.event_slug = 'crossing-seoul-2026-12' then
        raise exception 'registration_closed' using errcode = 'P0001';
      end if;
      return new;
    end;
    $fn$
  $sql$;

  execute 'revoke execute on function public.crossing_registration_closed() from public, anon, authenticated';

  execute 'drop trigger if exists crossing_registrations_closed on public.crossing_registrations';

  execute $sql$
    create trigger crossing_registrations_closed
    before insert on public.crossing_registrations
    for each row execute function public.crossing_registration_closed()
  $sql$;
end;
$migration$;
