-- 분식집 자료 창고. Supabase의 SQL Editor에 붙여 넣고 실행합니다.
create table notes (
  id bigint generated always as identity primary key,
  title text not null,
  body text not null,
  updated_on date not null default current_date
);
create table sales (
  id bigint generated always as identity primary key,
  sold_on date not null,
  menu text not null,
  qty int not null check (qty > 0)
);

-- 정책을 만들지 않았으므로 공개 키로는 아무도 읽거나 쓸 수 없습니다. 서버의 비밀 키로만 씁니다.
alter table notes enable row level security;
alter table sales enable row level security;

-- 두 글자씩 잘라 겹치는 만큼 점수를 매기는 가장 쉬운 검색. 한국어 조사가 붙어도 찾습니다.
create function search_notes(q text, n int default 3)
returns table (id bigint, title text, body text, updated_on date, score bigint)
language sql stable as $$
  with w as (
    select distinct substr(x, i, 2) as g
    from regexp_split_to_table(lower(q), '[^[:alnum:]]+') as x,
         generate_series(1, length(x) - 1) as i
  )
  select t.id, t.title, t.body, t.updated_on, count(*) as score
  from notes t join w on position(w.g in lower(t.title || ' ' || t.body)) > 0
  group by t.id
  order by score desc, t.updated_on desc
  limit least(n, 5);
$$;

-- 숫자는 AI가 세지 않고 DB가 계산합니다.
create function sales_total(menu_name text, from_day date, to_day date)
returns bigint language sql stable as $$
  select coalesce(sum(qty), 0) from sales
  where menu = menu_name and sold_on between from_day and to_day;
$$;

revoke execute on function search_notes(text, int) from public;
revoke execute on function sales_total(text, date, date) from public;
do $$ begin
  if exists (select from pg_roles where rolname = 'service_role') then
    revoke execute on function search_notes(text, int), sales_total(text, date, date) from anon, authenticated;
    grant execute on function search_notes(text, int), sales_total(text, date, date) to service_role;
  end if;
end $$;

insert into notes (title, body) values
  ('순한맛 떡볶이', '고추장 대신 간장과 꿀로 만든다. 유치원생도 잘 먹는다. 땅콩은 넣지 않는다.'),
  ('환불 규칙', '포장 음식은 받은 날 영수증을 가져오면 환불한다. 먹은 음식은 환불하지 않는다.'),
  ('단체 주문', '20인분부터 단체 주문이다. 이틀 전까지 전화로 예약한다.');
insert into sales (sold_on, menu, qty) values
  (current_date - 1, '떡볶이', 18), (current_date - 1, '떡볶이', 24), (current_date - 1, '김밥', 31);
