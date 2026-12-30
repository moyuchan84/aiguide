// 연습 서버: 진짜 서버 대신 이 브라우저 안에서 같은 부탁에 답한다. AI 응원은 미리 써 둔 글이다.
const PRACTICE_CODE = 'tteokguk2027';
const practice = (() => {
  const KEY = 'dajim-server';
  let memory = null;
  const fresh = () => ({
    goals: [
      { id: 1, who: '아빠', text: '저녁 먹고 20분 걷기', done: false },
      { id: 2, who: '할머니', text: '사진 앨범 한 권 정리하기', done: true },
      { id: 3, who: '하늘', text: '줄넘기 2단 뛰기 성공하기', done: false },
    ],
    news: null,
  });
  const read = () => { try { return JSON.parse(localStorage.getItem(KEY)) ?? memory ?? fresh(); } catch { return memory ?? fresh(); } };
  const write = (d) => { memory = d; try { localStorage.setItem(KEY, JSON.stringify(d)); } catch {} };
  const CHEERS = [
    (g) => `${g.who}, “${g.text}” 좋은데요. 오늘은 5분만 먼저 해 보세요. 시작한 날이 하루 생깁니다.`,
    (g, n) => `${g.who}, 이번 주에 하루만 정해서 해 봐요. 가족 다짐 ${n}개가 옆에서 같이 가고 있어요.`,
  ];
  return async (name, a) => {
    const d = read();
    if (a.code !== PRACTICE_CODE) throw Error('가족 암호가 다릅니다');
    const g = d.goals.find((x) => x.id === a.goal_id);
    if (name === 'list_board') return d;
    if (name === 'add_goal') {
      const who = a.who.trim(), text = a.goal.trim();
      if (!who || !text) throw Error('이름과 다짐을 모두 적어 주세요');
      d.goals.push({ id: Date.now(), who, text, done: false });
    }
    if (name === 'check_goal') g.done = a.is_done;
    if (name === 'cheer') {
      await new Promise((r) => setTimeout(r, 900));
      g.cheer = CHEERS[d.goals.indexOf(g) % 2](g, d.goals.length) + ' (연습용 글)';
    }
    if (name === 'make_news') {
      const left = d.goals.filter((x) => !x.done);
      d.news = `해낸 다짐 ${d.goals.length - left.length}개, 하는 중 ${left.length}개.` + (left[0] ? ` 이번 주에는 ${left[0].who}의 “${left[0].text}”, 이 다짐을 함께 응원해요.` : ' 모두 해냈습니다.');
    }
    if (name === 'reset') { write(fresh()); return; }
    write(d);
  };
})();
