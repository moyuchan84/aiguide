-- 8단계: 매주 일요일 저녁 7시(한국 시간)에 소식을 쓴다. 서버 시계는 세계 표준시라서 10시로 적는다.
create extension if not exists pg_cron with schema pg_catalog;
select cron.schedule('weekly-news', '0 10 * * 0', 'select private.make_news()');
-- 기다리지 않고 한 번 해 보기
select private.make_news();
-- 멈추려면: select cron.unschedule('weekly-news');
