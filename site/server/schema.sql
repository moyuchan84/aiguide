-- 우리 가족 새해 다짐의 서버. Supabase의 SQL Editor에 붙여 넣고 실행합니다.
-- 표는 모두 잠그고, 가족 암호를 확인하는 함수로만 드나들게 합니다.
create schema if not exists private;
create table private.family (code text not null check (char_length(code) between 10 and 100));
create table private.goals (
  id bigint generated always as identity primary key,
  who text not null check (char_length(btrim(who)) between 1 and 10),
  text text not null check (char_length(btrim(text)) between 1 and 60),
  done boolean not null default false,
  done_at timestamptz,
  cheer text,
  cheer_at timestamptz,
  created_at timestamptz not null default now()
);
create table private.news (id bigint generated always as identity primary key, text text not null, created_at timestamptz not null default now());

-- 실행하기 전에 열 글자 이상의 우리 가족 암호로 바꾸세요.
insert into private.family values ('여기를-우리-가족-암호로');

create function private.check_code(code text) returns void language plpgsql security definer set search_path = '' as $$
begin
  if not exists (select 1 from private.family f where f.code = check_code.code) then
    raise exception '가족 암호가 다릅니다';
  end if;
end $$;

create function public.list_board(code text) returns json language plpgsql security definer set search_path = '' as $$
begin
  perform private.check_code(code);
  return json_build_object(
    'goals', coalesce((select json_agg(json_build_object('id', g.id, 'who', g.who, 'text', g.text, 'done', g.done, 'cheer', g.cheer) order by g.id) from private.goals g), '[]'::json),
    'news', (select n.text from private.news n order by n.id desc limit 1));
end $$;

create function public.add_goal(code text, who text, goal text) returns void language plpgsql security definer set search_path = '' as $$
begin
  perform private.check_code(code);
  if btrim(who) = '' or btrim(goal) = '' then raise exception '이름과 다짐을 모두 적어 주세요'; end if;
  if (select count(*) from private.goals) >= 200 then raise exception '다짐은 200개까지 적을 수 있습니다'; end if;
  insert into private.goals (who, text) values (btrim(who), btrim(goal));
end $$;

create function public.check_goal(code text, goal_id bigint, is_done boolean) returns void language plpgsql security definer set search_path = '' as $$
begin
  perform private.check_code(code);
  update private.goals g set done = is_done, done_at = case when is_done then now() end where g.id = goal_id;
end $$;

-- AI 응원: 부르기 전에 자리를 맡는다. 같은 다짐은 10분에 한 번, 하루에 모두 30번까지만 된다.
create function public.take_cheer(code text, goal_id bigint) returns json language plpgsql security definer set search_path = '' as $$
begin
  perform private.check_code(code);
  perform pg_advisory_xact_lock(2027);
  if (select count(*) from private.goals where cheer_at > now() - interval '1 day') >= 30 then raise exception '오늘 응원을 모두 썼습니다. 내일 다시 해 주세요'; end if;
  update private.goals g set cheer_at = now() where g.id = goal_id and (g.cheer_at is null or g.cheer_at < now() - interval '10 minutes');
  if not found then raise exception '조금 전에 응원을 부탁했습니다. 잠시 뒤 다시 해 주세요'; end if;
  return json_build_object(
    'goal', (select json_build_object('who', g.who, 'text', g.text) from private.goals g where g.id = goal_id),
    'family', (select json_agg(json_build_object('who', x.who, 'text', x.text, 'done', x.done)) from (select * from private.goals g where g.id <> goal_id order by g.id desc limit 20) x));
end $$;
create function public.save_cheer(code text, goal_id bigint, cheer text) returns void language plpgsql security definer set search_path = '' as $$
begin
  perform private.check_code(code);
  update private.goals g set cheer = left(save_cheer.cheer, 300) where g.id = goal_id;
end $$;

-- 매주 소식을 한 줄 쓰는 함수. 바깥에서는 부를 수 없고 스케줄러만 부른다.
create function private.make_news() returns void language sql security definer set search_path = '' as $$
  insert into private.news (text)
  select format('새 다짐 %s개, 이번 주에 해낸 다짐 %s개.', count(*) filter (where g.created_at > now() - interval '7 days'), count(*) filter (where g.done_at > now() - interval '7 days'))
    || coalesce((select format(' 이번 주에는 %s의 “%s”, 이 다짐을 함께 응원해요.', x.who, x.text) from private.goals x where not x.done order by random() limit 1), '')
  from private.goals g;
$$;

revoke execute on all functions in schema public from public, anon, authenticated;
revoke execute on all functions in schema private from public;
grant execute on function public.list_board, public.add_goal, public.check_goal, public.take_cheer, public.save_cheer to anon;
