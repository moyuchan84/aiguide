# 야간 신메뉴 연구소

Claude가 만들고, 자동 시험을 거치고, Gemini가 반대 의견을 쓴 뒤 PR을 열고 멈춥니다. 합치는 것은 아침에 사람이 합니다.

1. **비공개** 저장소를 새로 만듭니다.
2. `LAB.md`, `archive.md`, `check.mjs`를 저장소의 `lab/` 폴더에 넣습니다.
3. `night.yml`을 `.github/workflows/`에 넣습니다.
4. Settings → Secrets and variables → Actions에 `ANTHROPIC_API_KEY`와 `GEMINI_API_KEY`를 넣습니다.
5. Settings → Actions → General에서 GitHub Actions가 PR을 만들 수 있게 허용합니다.
6. 두 회사 콘솔에서 지출 한도를 정합니다.
7. Actions 탭에서 손으로 한 번 실행하고 비용을 봅니다. 괜찮으면 `schedule`을 켭니다.

AI가 일하는 두 단계에는 저장소를 고칠 권한을 주지 않았습니다. PR을 여는 마지막 단계에는 AI가 없습니다.

`night.yml`은 두 회사의 공식 안내를 보고 쓴 틀이고, 실제 키로 하룻밤을 돌려 본 것은 아닙니다.
