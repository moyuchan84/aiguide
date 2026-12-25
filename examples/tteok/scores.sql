-- 떡볶이 타이쿤 점수판. Supabase의 SQL Editor에서 실행합니다.
create table scores (
  id bigint generated always as identity primary key,
  nickname text not null check (char_length(btrim(nickname)) between 1 and 10),
  score int not null check (score between 0 and 60),
  created_at timestamptz not null default now()
);
-- 먼저 모두 잠그고
alter table scores enable row level security;
revoke all on scores from anon, authenticated;
-- 보기와 등록만 엽니다. 고치기와 지우기는 아무에게도 열지 않습니다.
grant select on scores to anon;
grant insert (nickname, score) on scores to anon;
create policy "누구나 점수 보기" on scores for select to anon using (true);
create policy "누구나 점수 등록" on scores for insert to anon with check (true);
