# 우리 가족 새해 다짐

강의에서 아홉 단계로 붙여 가며 만드는 사이트입니다. `1/`부터 `9/`까지 단계마다 완성된 파일이 있습니다.
고칠 때는 `source.html`과 이 폴더의 파일을 고치고 `node site/build.mjs`를 실행합니다.

6단계부터는 `config.js`가 비어 있으면 브라우저 안의 연습 서버(`practice.js`)를 씁니다. 가족이 정말 함께 쓰려면 아래 순서로 합니다.

1. [Supabase](https://supabase.com)에서 프로젝트를 만듭니다.
2. `server/schema.sql`의 가족 암호를 바꾸고 SQL Editor에서 실행합니다. 바꾼 암호는 저장소에 올리지 않습니다.
3. `9/`의 파일을 내 저장소에 복사하고, `config.js`에 프로젝트 주소와 공개용 키(`sb_publishable_...`)를 넣어 공개합니다.
4. AI 응원을 쓰려면 Edge Functions에서 이름이 `cheer`인 함수를 만들어 `server/cheer/index.ts`를 붙여 넣습니다. Secrets에 `ANTHROPIC_API_KEY`와 `AI_MODEL`을 넣습니다. 모델 이름은 [공식 모델 목록](https://platform.claude.com/docs/en/about-claude/models/overview)에서 고릅니다. 쓴 만큼 요금이 나오므로 Claude Console에서 한도를 먼저 정합니다.
5. 매주 소식을 쓰려면 SQL Editor에서 `server/schedule.sql`을 실행합니다.

가족 암호를 아는 사람은 누구나 보고 적을 수 있습니다. 실명, 연락처, 건강 정보처럼 새어 나가면 곤란한 것은 적지 않습니다.
