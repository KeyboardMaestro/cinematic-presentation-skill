# Presentation Skill v1.1.1

[English](README.en.md)

**프로젝트의 코드와 근거를, 발표할 수 있는 웹 슬라이드로.**

K-Explorer(KoreaExplorer) 졸업프로젝트에서 만든 **Kravel · 크래블** 발표자료의 제작 과정을 Codex와 Claude Code에서 쓸 수 있는 스킬로 정리했습니다.

[![K-Explorer 실제 발표 장면. 서울 야경과 지구본이 보이는 표지에 이어 크래블 AI 기능이 펼쳐집니다.](docs/k-explorer.gif)](https://korea-explorer.vercel.app/presentation/)

**[K-Explorer 전체 발표 열기 ↗](https://korea-explorer.vercel.app/presentation/)** · [설치](#설치) · [복사용 요청 양식과 예시](#사용법) · [표지 영상 만들기](#표지-영상-만들기)

위 장면은 실제 졸업프로젝트 발표 화면입니다. 전체 발표에서는 방향키로 장을 넘기고 Esc로 오프닝을 건너뛸 수 있습니다.

## 스킬에 포함된 시작 예제

스킬은 프로젝트의 근거를 바탕으로 HTML/CSS/JavaScript 슬라이드와 발표 대본, 장별 시간표를 만듭니다. 아래 예제는 인터넷 없이 열 수 있습니다. PDF는 브라우저 인쇄로 저장할 수 있으며 PPTX 생성기는 포함하지 않습니다.

![웹 발표자료 시작 예제](docs/preview.png)

[오프닝과 본문 애니메이션 보기 · 22초 MP4](https://github.com/KeyboardMaestro/presentation-skill/releases/download/v1.1.1/motion-preview.mp4) · [예제 이미지 생성 프롬프트](docs/cover-prompt.md)

6장짜리 한국어 예제는 **다크 모드**로 시작합니다. 하단의 ‘밝은 테마’ 버튼으로 전환할 수 있고 인쇄할 때는 밝은 배경을 사용합니다.

[KoreaExplorer 발표자료](https://korea-explorer.vercel.app/presentation/)의 속도와 전환 방식을 따릅니다. 첫 화면에서 1.4초 뒤 주제어가 돌기 시작해 2.824초 동안 감속하며 제목에 멈춥니다. 6.424초부터 화면이 위아래로 열리며 [8초 무음 영상](skills/web-presentation/assets/starter/media/cover.mp4)이 재생됩니다. 9.024초에 표지가 완전히 보입니다. 첫 장 15초에 오프닝이 포함되며 전체 170초는 리허설 전 배정값입니다.

본문은 제목을 고정하고 목록, 흐름도, 수치에만 순서와 속도를 부여합니다. 수치는 1.5초 동안 함께 올라갑니다. 새 슬라이드에 적용하는 방법은 [모션 가이드](skills/web-presentation/references/runtime.md#presentation-timing)를 참고하세요.

## 설치

**[스킬만 다운로드 · v1.1.1 ZIP](https://github.com/KeyboardMaestro/presentation-skill/releases/download/v1.1.1/web-presentation-v1.1.1.zip)**을 풀면 바로 `web-presentation` 폴더가 나옵니다. 이 폴더를 Codex는 `~/.agents/skills/`, Claude Code는 `~/.claude/skills/`에 넣으세요. 아래는 설치 도구나 전체 저장소를 이용하는 방법입니다.

### Codex에 설치 요청하기

Codex 채팅에 아래 내용을 그대로 입력하세요. 내장 `skill-installer`가 GitHub의 스킬 폴더를 내려받아 설치합니다.

```text
$skill-installer
https://github.com/KeyboardMaestro/presentation-skill/tree/main/skills/web-presentation
이 스킬을 설치해줘.
```

설치 후 새 메시지에서 `$web-presentation`을 선택해 사용하세요. 스킬이 표시되지 않으면 Codex를 재시작한 뒤 확인합니다. [공식 설치 안내](https://learn.chatgpt.com/docs/build-skills#install-curated-skills-for-local-use)

### Claude Code에 설치하기

[ZIP 다운로드](https://github.com/KeyboardMaestro/presentation-skill/archive/refs/heads/main.zip) 후 압축을 푼 폴더에서 아래 명령을 실행하세요. 이미 설치했다면 기존 폴더의 수정 사항을 먼저 보관하세요.

```sh
mkdir -p ~/.claude/skills
cp -R skills/web-presentation ~/.claude/skills/
```

발표할 프로젝트를 열고 `/web-presentation`으로 호출합니다. 특정 프로젝트에만 설치하려면 해당 프로젝트의 `.claude/skills/`에 스킬 폴더를 넣으세요. [Claude Code 공식 문서](https://code.claude.com/docs/en/skills#choose-where-skills-load)

### Codex에 ZIP으로 직접 설치하기

**[ZIP 다운로드](https://github.com/KeyboardMaestro/presentation-skill/archive/refs/heads/main.zip)** → 압축 해제 → `skills/web-presentation` 폴더 전체를 개인 스킬 디렉터리에 복사하세요.

현재 공식 문서의 개인 스킬 경로는 `~/.agents/skills/`입니다. 폴더 안에 `web-presentation/SKILL.md`와 참고 문서·스크립트·예제가 함께 있어야 합니다. 같은 이름의 스킬이 있다면 기존 내용을 먼저 확인하세요. [공식 경로 안내](https://learn.chatgpt.com/docs/build-skills#where-codex-loads-local-skills)

### Codex에 Git으로 설치하기

macOS/Linux에서 사용하는 예입니다. 복사 전에 같은 이름의 스킬이 없는지 확인하세요.

```sh
git clone https://github.com/KeyboardMaestro/presentation-skill.git
cd presentation-skill
mkdir -p ~/.agents/skills
cp -R skills/web-presentation ~/.agents/skills/
```

설치 도구나 기존 환경이 `~/.codex/skills` 등 다른 경로를 사용한다면 해당 환경의 설정을 따르세요. `SKILL.md`와 상대 경로의 참고 문서·스크립트를 읽고 실행할 수 있는 에이전트 환경이 필요합니다.

## 사용법

**발표할 프로젝트를 열고 주제, 청중, 시간, 핵심 메시지, 근거 파일을 함께 알려주세요.** 한 문단이나 Markdown으로 충분합니다. 코드가 없다면 기획서, 인터뷰 메모, 측정표, 화면 캡처를 첨부해도 됩니다. 파일 이름 옆에 무엇을 확인해야 하는지 적으면 결과와 한계를 구분하기 쉽습니다.

### 복사해서 채우는 양식

Codex에서는 첫 줄에 `$web-presentation`, Claude Code에서는 `/web-presentation`을 사용하세요. 대괄호를 채우고 모르는 항목은 지워도 됩니다.

```text
$web-presentation
주제 — [프로젝트명과 해결할 문제 한 문장]
청중과 목적 — [누가 듣고, 무엇을 이해하거나 결정해야 하는지]
발표 조건 — [발표 시간, 질의응답 포함 여부, 언어, 화면 비율]
핵심 메시지 — [한 문장으로 기억할 내용]
근거 — [파일 경로 또는 첨부 자료별로 뒷받침하는 주장과 한계]
필수 내용과 제외 사항 — [실제 구현, 계획 단계, 공개하면 안 되는 정보]
오프닝 — [짧은 주제어 3~6개를 순서대로] → [짧은 발표 제목] → [한 줄 소개]
표지 — [장면, 중심 소재, 색감, 참고 이미지 또는 영상 사용 여부]
결과물 — [저장 폴더, 웹 슬라이드, 대본, 장별 시간표 등]
```

### 작성 예시

아래는 가상의 프로젝트입니다. 실제로 있는 자료 경로로 바꿔서 사용하세요.

```text
/web-presentation
공강 시간에 도서관에서 빈자리를 찾는 학생들을 위한 좌석 지도를 소개해줘.
교수님과 학생에게 보여줄 한국어 3분 발표야. 질의응답은 별도고 화면은 16:9야.
청중이 빈자리 정보가 갱신되는 과정을 이해했으면 해.
src/seats/에서 상태 갱신 로직을 확인하고 docs/demo.png로 실제 화면을 보여줘.
tests/의 모의 데이터 테스트를 실제 혼잡도 개선 수치로 표현하지 마.
공강 → 도서관 → 빈자리 → 실시간 지도 순으로 돌리고 ‘지금, 어디에 앉을까?’에서 멈춰줘.
표지에는 해 질 무렵 열람실 오른쪽에 햇빛을 받는 빈 의자를 그려줘.
남색과 따뜻한 주황을 쓰고, 왼쪽은 제목이 읽히게 비워줘.
presentation/에 웹 슬라이드, 장별 근거와 시간표, 발표 대본을 만들어줘.
```

### 짧게 요청하기

프로젝트에 이미 설명과 검증 자료가 있다면 다음 정도로 시작해도 됩니다.

```text
$web-presentation
이 저장소를 분석해서 3분짜리 졸업프로젝트 웹 발표자료를 만들어줘.
청중은 교수님과 학생이고 발표 언어는 한국어야.
구현된 기능과 실제 검증 결과를 근거로 구성하고 대본도 작성해줘.
```

결과물은 브라우저에서 발표하는 웹 슬라이드와 수정 가능한 소스, 콘텐츠 계획, 발표 대본입니다. 브라우저의 인쇄 기능에서 PDF로 저장할 수 있습니다.

기존 자료 수정에도 사용할 수 있습니다.

```text
$web-presentation
presentation/index.html의 결과 비교 장을 개선해줘.
두 지도는 같은 축척으로 보여주고, 실험 조건 차이는 노트에 남겨줘.
```

## 표지 영상 만들기

스킬이 발표자료를 만들 때 주제에 맞는 그림을 한 장 준비합니다. Codex 등에서 내장 이미지 도구를 쓸 수 있으면 해당 도구로 생성합니다. 이미지 도구가 없는 Claude Code 등의 환경에서는 [SVG로 장면을 직접 그립니다](https://support.claude.com/en/articles/9002504-can-claude-produce-images). 원하는 원본 이미지가 있다면 파일 경로를 지정하세요. 아래 변환 과정은 로컬에서 실행되며 발표 중에는 생성 서비스를 호출하지 않습니다.

시작 예제의 그림을 직접 교체하려면 먼저 아래의 예제 생성 명령으로 `output/my-talk`를 만드세요. 저장소 루트에서 다음 명령을 실행하면 HTML의 표지 경로도 갱신됩니다.

```sh
python3 skills/web-presentation/scripts/build_cover.py output/my-talk artwork.png
```

- PNG, JPEG, WebP, 자체 포함 SVG를 지원합니다. 가로 16:9 이미지에서 핵심 소재는 오른쪽, 제목 여백은 왼쪽에 두면 잘 맞습니다.
- FFmpeg의 libx264로 한 장의 이미지에 느린 줌을 넣어 8초 MP4와 정지 이미지를 만듭니다. FFmpeg가 없으면 브라우저에서 이미지에 같은 움직임을 적용합니다. 이 경우 MP4는 생성되지 않습니다.
- MP4가 필요하면 FFmpeg를 설치하거나 가상환경에서 `python3 -m pip install imageio-ffmpeg`를 실행하세요. SVG를 MP4로 만들려면 `resvg-py`도 설치하거나 PNG로 내보내세요. `--poster-only`를 붙이면 별도 패키지 없이 브라우저 모션을 사용합니다.
- `index.html` 첫 장의 `data-topics="공강|도서관|빈자리|실시간 지도"`를 편집하세요. 마지막 문구는 첫 장의 `h1`에서 읽습니다. `data-tagline`에 제목 아래에 나타날 소개를 적으세요. 주제어를 비우면 오프닝을 생략합니다.
- 첫 장의 `<section>`에 `data-static`을 추가하면 주제어와 표지 모션을 모두 끄고 정지 이미지만 표시합니다.

## AI 없이 예제 실행

Python 3.9 이상이면 추가 패키지 없이 시작할 수 있습니다.

```sh
python3 skills/web-presentation/scripts/scaffold.py output/my-talk
python3 -m http.server 8000 --directory output/my-talk
```

브라우저에서 [로컬 예제](http://localhost:8000)를 엽니다. `index.html`의 예제 내용을 실제 프로젝트로 바꾸고, `CONTENT.md`와 `SCRIPT.md`를 함께 수정하세요. 생성 스크립트는 기존 디렉터리를 덮어쓰지 않습니다.

| 조작 | 동작 |
| --- | --- |
| 오프닝 중 클릭 · Esc · Space · 방향키 | 첫 장을 유지한 채 오프닝 건너뛰기 |
| 표지의 일시정지 / 다시 재생 | 표지 영상이나 이미지 모션 제어 |
| ← / → · PageUp / PageDown · Space | 이전 / 다음 장 |
| Home / End | 처음 / 마지막 장 |
| 본문 클릭 | 다음 장; 드래그·선택·컨트롤 제외 |
| N | 발표 노트; 청중 화면에도 표시 |
| T / R | 타이머 시작·정지 / 초기화 |
| F | 지원 브라우저에서 전체 화면 |
| 브라우저 인쇄 | 전체 슬라이드 출력 / PDF 저장 |

타이머는 장을 자동으로 넘기지 않습니다. 다른 장에 직접 접속하면 오프닝을 생략합니다. 동작 줄이기 설정과 인쇄에서는 정지 이미지를 사용합니다. JavaScript를 끄면 전체 자료를 연속으로 읽을 수 있습니다.

## 구성과 검증

```text
skills/web-presentation/
  SKILL.md                  스킬 진입점
  agents/openai.yaml        Codex 표시 정보
  references/               스토리·근거·디자인·런타임·검토 지침
  scripts/scaffold.py        독립 예제 생성
  scripts/build_cover.py     표지 이미지와 MP4 적용
  scripts/audit_deck.py      HTML 구조 검사
  assets/starter/            실행 가능한 예제와 대본
tests/                      생성·검사 도구 및 브라우저 동작 검증
```

```sh
python3 -m unittest discover -s tests -v
python3 skills/web-presentation/scripts/audit_deck.py skills/web-presentation/assets/starter/index.html
node --check skills/web-presentation/assets/starter/deck.js
```

브라우저 검증을 실행하려면 Node.js 20 이상과 개발용 Playwright가 추가로 필요합니다. 이 의존성은 발표자료 실행에는 필요하지 않습니다.

```sh
npm install --no-save playwright
npx playwright install chromium
node tests/browser-smoke.cjs
```

구조 검사는 슬라이드 ID, 제목, 노트, 배정 시간과 HTML의 직접 파일 참조를 확인합니다. CSS/JS 내부 참조, 시각 품질, 사실 정확성, 실측 시간은 검사하지 않습니다. 브라우저 검증도 실제 프로젝터 현장 확인과 리허설을 대신하지 않습니다.

## 공개 범위와 기여

README의 K-Explorer 미리보기는 실제 발표 화면을 소개하기 위한 녹화본 일부입니다. 스킬 설치 ZIP에는 원본 프로젝트의 팀원 정보, 조사 원자료, 생성 응답, 사진·영상·캐릭터·폰트·지도 자산과 배포 설정은 포함하지 않습니다. 원본의 작업 방식에서 지침을 추출하고 공개용 예제 코드를 새로 작성했습니다. 저장소의 문서·도구·예제는 [MIT License](LICENSE)로 제공합니다. 사용자가 추가하는 자료의 권리는 각각 확인해야 합니다.

개선 제안은 재현 가능한 요청, 기대한 결과, 실제 결과를 함께 이슈나 PR로 남겨주세요. 사례를 추가할 때는 개인 정보와 자격 증명을 제외하고, 설명용 데이터임을 표시하세요.
