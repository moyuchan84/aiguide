# 우리 가게 자료로 답하는 AI

질문을 받으면 AI가 필요한 창구를 고릅니다. 글 자료는 `search_notes`, 숫자는 `sales_total`이 DB에서 찾아 오고, AI는 그 결과를 읽고 답을 씁니다.

1. Supabase에서 새 프로젝트를 만들고 SQL Editor에서 `schema.sql`을 실행합니다.
2. 이 폴더에 `.env` 파일을 만듭니다. `.gitignore`가 GitHub에 올라가지 않게 막습니다.

       AI_KEY=AI 회사 콘솔에서 받은 키
       AI_MODEL=콘솔의 모델 목록에서 고른 이름
       SUPABASE_URL=https://프로젝트이름.supabase.co
       SUPABASE_SECRET=서버용 비밀 키

3. 실행합니다. Node 22 이상이 필요하고, 따로 설치할 패키지는 없습니다.

       node --env-file=.env ask.js "유치원생이 먹을 떡볶이 있어요?"
       node --env-file=.env ask.js "어제 떡볶이 몇 개 팔렸어?"
       node --env-file=.env ask.js "주차장 있어요?"

세 번째는 자료에 없으니 "자료에 없습니다"가 나와야 성공입니다.

- 비밀 키는 이 프로그램처럼 내 컴퓨터나 서버에서만 씁니다. 웹 페이지 코드에 넣지 않습니다.
- 찾은 자료는 AI 회사로 전송됩니다. 손님 이름이나 연락처는 창고에 넣지 않습니다.
- 질문할 때마다 AI 사용료가 나옵니다. 콘솔에서 지출 한도를 먼저 정합니다.
- 이 검색은 글자가 겹쳐야 찾습니다. 자료가 많아지면 뜻으로 찾는 임베딩 검색을 더합니다.
