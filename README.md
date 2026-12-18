# cinematic-presentation-skill · v1.3.0

[English](README.en.md)

**주제 한 줄, 연구자료, 논문 PDF, 웹사이트 주소 중 하나만 보내세요.** Codex 또는 Claude Code가 자료를 읽고 슬라이드, 대본, 출처, 시간표와 주제에 맞는 실사풍 표지를 만듭니다.

```text
$cinematic-presentation 도시의 밤은 왜 더 더울까?
```

Claude Code에서는 첫 단어를 `/cinematic-presentation`으로 바꿔 주세요.

K-Explorer(KoreaExplorer) 졸업프로젝트에서 만든 **Kravel · 크래블** 발표자료의 제작 과정을 Codex와 Claude Code에서 쓸 수 있는 스킬로 정리했습니다.

[![K-Explorer 실제 발표 장면. 서울 야경과 지구본이 보이는 표지에 이어 크래블 AI 기능이 펼쳐집니다.](docs/k-explorer.gif)](https://korea-explorer.vercel.app/presentation/)

**[K-Explorer 전체 발표 열기 ↗](https://korea-explorer.vercel.app/presentation/)** · [설치](#설치) · [복사용 요청 양식과 예시](#사용법) · [표지 영상 만들기](#표지-영상-만들기)

위 장면은 실제 졸업프로젝트 발표 화면입니다. 전체 발표에서는 방향키로 장을 넘기고 Esc로 오프닝을 건너뛸 수 있습니다.

## 스킬에 포함된 시작 예제

스킬은 **Next.js App Router** 프로젝트와 발표 대본, 장별 시간표를 생성합니다. `npm run build`로 정적 HTML을 내보내고, 루트의 `index.html`을 직접 열어 오프라인 발표도 할 수 있습니다. 장을 넘길 때 320ms 전환 애니메이션이 적용됩니다. PDF는 브라우저 인쇄로 저장할 수 있으며 PPTX 생성기는 포함하지 않습니다.

![웹 발표자료 시작 예제](docs/preview.png)

[오프닝과 본문 애니메이션 보기 · 22초 MP4](https://github.com/KeyboardMaestro/cinematic-presentation-skill/releases/download/v1.3.0/motion-preview.mp4) · [예제 이미지 생성 프롬프트](docs/cover-prompt.md)

6장짜리 한국어 예제는 **다크 모드**로 시작합니다. 하단의 ‘밝은 테마’ 버튼으로 전환할 수 있고 인쇄할 때는 밝은 배경을 사용합니다.

[KoreaExplorer 발표자료](https://korea-explorer.vercel.app/presentation/)의 속도와 전환 방식을 따릅니다. 첫 화면에서 1.4초 뒤 주제어가 돌기 시작해 2.824초 동안 감속하며 제목에 멈춥니다. 6.424초부터 화면이 위아래로 열리며 [8초 무음 영상](skills/cinematic-presentation/assets/starter/media/cover.mp4)이 재생됩니다. 9.024초에 표지가 완전히 보입니다. 첫 장 15초에 오프닝이 포함되며 전체 170초는 리허설 전 배정값입니다.

본문은 제목을 고정하고 목록, 흐름도, 수치에만 순서와 속도를 부여합니다. 수치는 1.5초 동안 함께 올라갑니다. 새 슬라이드에 적용하는 방법은 [모션 가이드](skills/cinematic-presentation/references/runtime.md#presentation-timing)를 참고하세요.

## 설치

**[스킬만 다운로드 · v1.3.0 ZIP](https://github.com/KeyboardMaestro/cinematic-presentation-skill/releases/download/v1.3.0/cinematic-presentation-v1.3.0.zip)**을 풀면 바로 `cinematic-presentation` 폴더가 나옵니다. 이 폴더를 Codex는 `~/.agents/skills/`, Claude Code는 `~/.claude/skills/`에 넣으세요. 아래는 설치 도구나 전체 저장소를 이용하는 방법입니다.

### Codex에 설치 요청하기

Codex 채팅에 아래 내용을 그대로 입력하세요. 내장 `skill-installer`가 GitHub의 스킬 폴더를 내려받아 설치합니다.

```text
$skill-installer
https://github.com/KeyboardMaestro/cinematic-presentation-skill/tree/main/skills/cinematic-presentation
이 스킬을 설치해줘.
```

설치 후 새 메시지에서 `$cinematic-presentation`을 선택해 사용하세요. 스킬이 표시되지 않으면 Codex를 재시작한 뒤 확인합니다. [공식 설치 안내](https://learn.chatgpt.com/docs/build-skills#install-curated-skills-for-local-use)

### Claude Code에 설치하기

[ZIP 다운로드](https://github.com/KeyboardMaestro/cinematic-presentation-skill/archive/refs/heads/main.zip) 후 압축을 푼 폴더에서 아래 명령을 실행하세요. 이미 설치했다면 기존 폴더의 수정 사항을 먼저 보관하세요.

```sh
mkdir -p ~/.claude/skills
cp -R skills/cinematic-presentation ~/.claude/skills/
```

발표할 프로젝트를 열고 `/cinematic-presentation`으로 호출합니다. 특정 프로젝트에만 설치하려면 해당 프로젝트의 `.claude/skills/`에 스킬 폴더를 넣으세요. [Claude Code 공식 문서](https://code.claude.com/docs/en/skills#choose-where-skills-load)

### Codex에 ZIP으로 직접 설치하기

**[ZIP 다운로드](https://github.com/KeyboardMaestro/cinematic-presentation-skill/archive/refs/heads/main.zip)** → 압축 해제 → `skills/cinematic-presentation` 폴더 전체를 개인 스킬 디렉터리에 복사하세요.

현재 공식 문서의 개인 스킬 경로는 `~/.agents/skills/`입니다. 폴더 안에 `cinematic-presentation/SKILL.md`와 참고 문서·스크립트·예제가 함께 있어야 합니다. 같은 이름의 스킬이 있다면 기존 내용을 먼저 확인하세요. [공식 경로 안내](https://learn.chatgpt.com/docs/build-skills#where-codex-loads-local-skills)

### Codex에 Git으로 설치하기

macOS/Linux에서 사용하는 예입니다. 복사 전에 같은 이름의 스킬이 없는지 확인하세요.

```sh
git clone https://github.com/KeyboardMaestro/cinematic-presentation-skill.git
cd cinematic-presentation-skill
mkdir -p ~/.agents/skills
cp -R skills/cinematic-presentation ~/.agents/skills/
```

설치 도구나 기존 환경이 `~/.codex/skills` 등 다른 경로를 사용한다면 해당 환경의 설정을 따르세요. `SKILL.md`와 상대 경로의 참고 문서·스크립트를 읽고 실행할 수 있는 에이전트 환경이 필요합니다.

## 사용법

설치 후 채팅창에서 **아래 예시 중 하나만** 입력하세요. PDF나 연구자료는 같은 메시지에 첨부하거나 작업 폴더의 실제 파일 경로를 적으세요. 별도 양식이나 JSON을 만들 필요가 없습니다.

| 가지고 있는 자료 | 그대로 따라 쓰는 예시 |
| --- | --- |
| 주제 한 줄 | `$cinematic-presentation 도시의 밤은 왜 더 더울까?` |
| 논문 PDF 첨부 | `/cinematic-presentation 첨부한 논문으로 발표자료 만들어줘.` |
| 논문 DOI | `$cinematic-presentation https://doi.org/10.1038/nature14539` |
| 연구자료 | `$cinematic-presentation 자료/설문.csv 자료/인터뷰.md` |
| 웹사이트 | `/cinematic-presentation https://korea-explorer.vercel.app/presentation/` |
| 프로젝트 | `$cinematic-presentation 현재 저장소의 구현과 테스트를 소개해줘.` |

### 여러 자료를 함께 쓰는 양식

아래에서 필요한 줄만 남기세요. 파일명과 주소는 본인 자료로 바꾸면 됩니다.

```text
$cinematic-presentation
주제 — 도서관의 빈자리를 어떻게 더 빨리 찾을까?
자료 — 첨부 논문 PDF, 자료/좌석관찰.csv, 자료/인터뷰.md
웹사이트 — [공식 자료 URL]
선택 — 학부생 대상, 한국어 5분, 질의응답 별도
강조 — 실제 관찰과 인터뷰 의견을 구분하고 논문의 한계도 설명해줘.
제외 — 참가자 이름과 학번
표지 — 해 질 무렵 대학 열람실의 빈 의자
```

**기본값**은 일반 청중, 요청 언어, 질의응답 제외 3분, 16:9, 다크 모드입니다. 파일이나 링크만 주고 언어가 불분명하면 한국어로 만듭니다. 주제어, 제목, 발표 흐름, 표지 장면은 자동으로 정합니다.

- 주제만 주면 검색이 가능한 환경에서 원자료를 찾아 확인합니다. 확인하지 못한 수치와 연구 결과는 넣지 않습니다.
- 논문은 연구 질문, 방법, 결과, 한계를 구분하고 쪽이나 표 번호를 남깁니다. 연구자료는 표본과 단위, 결측치, 계산 근거를 확인합니다.
- 사이트는 본문과 출처를 읽습니다. 로그인 등으로 핵심 자료를 읽지 못하면 필요한 파일이나 발췌문을 요청합니다. 비공개 자료는 검색어나 영상 생성 요청에 넣지 않습니다.

완성된 Next.js 프로젝트에서 `npm run dev`로 개발 미리보기를 열거나, 빌드된 `out/` 폴더를 정적 서버로 실행하세요. 바로 발표하려면 루트의 `index.html`과 인접 파일을 함께 보관하고 브라우저에서 열면 됩니다. `CONTENT.md`에는 장별 근거와 시간, `SCRIPT.md`에는 대본이 들어 있습니다. 슬라이드의 노트는 청중 화면에도 보입니다. 기존 자료는 `$cinematic-presentation presentation/index.html의 비교 장을 개선해줘`처럼 수정할 수 있습니다.

## 표지 영상 만들기

표지는 별도 요청 없이 만듭니다. 예를 들어 도시 열섬 발표라면 해 질 무렵 열기가 남은 도로와 가로수 그늘을 한 장면에 담습니다. 왼쪽은 제목을 위해 비우고 오른쪽에 중심 소재를 배치합니다.

1. 사용자가 지정한 영상이나 사진이 있으면 먼저 사용합니다. 사용 가능한 영상 생성 도구와 권한이 있으면 주제에 맞는 실사풍 장면을 생성합니다.
2. 이미지 생성 도구만 있다면 실사풍 사진 한 장을 생성해 느린 카메라 움직임이 있는 8초 무음 MP4로 변환합니다. 위 강연장 예제는 이 방식으로 만들었습니다.
3. 생성 도구가 없으면 사용 가능한 관련 사진을 찾습니다. 적합한 자료가 없으면 글자 중심으로 시작하고 영상이 빠진 이유를 알립니다. 생성한 장면은 실제 촬영 자료나 연구 근거로 표시하지 않습니다.

### 표지를 직접 바꾸려면

아래 예제 실행 절차로 `output/my-talk`를 먼저 만든 뒤 저장소 루트에서 원하는 명령 하나를 실행하세요.

```sh
python3 skills/cinematic-presentation/scripts/build_cover.py output/my-talk scene.mp4
python3 skills/cinematic-presentation/scripts/build_cover.py output/my-talk photo.jpg
```

동영상은 MP4, MOV, WebM, M4V를 지원합니다. FFmpeg가 원본의 움직임을 유지하고 짧은 클립은 반복해 8초 분량을 만듭니다. PNG, JPEG, WebP, 자체 포함 SVG도 지원합니다. FFmpeg가 없으면 사진은 브라우저에서 움직이며 MP4는 만들어지지 않습니다. 동영상 입력에는 FFmpeg가 필요합니다. 가상환경에서 `python3 -m pip install imageio-ffmpeg`로 설치할 수 있습니다. SVG 변환에는 `resvg-py`도 필요합니다.

첫 장의 `data-topics`는 `공강|도서관|빈자리`처럼 구분하고, `h1`에 제목, `data-tagline`에 한 줄 소개를 적습니다. 주제어를 비우면 오프닝을 건너뜁니다. 첫 장에 `data-static`을 넣으면 표지 움직임도 꺼집니다.

## AI 없이 예제 실행

Python 3.9 이상과 Node.js 20.19 이상으로 예제를 생성하고 Next.js 정적 빌드를 실행합니다.

```sh
python3 skills/cinematic-presentation/scripts/scaffold.py output/my-talk
cd output/my-talk
npm install
npm run build
npm run preview
```

브라우저에서 [Next.js 정적 예제](http://localhost:8000)를 엽니다. 개발 모드에서는 `npm run dev`를 실행합니다. 인터넷 연결 없이 발표할 때는 프로젝트 루트의 `index.html`을 직접 열 수 있습니다. `index.html`의 예제 내용을 실제 프로젝트로 바꾸고, `CONTENT.md`와 `SCRIPT.md`를 함께 수정하세요. 생성 스크립트는 기존 디렉터리를 덮어쓰지 않습니다.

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
skills/cinematic-presentation/
  SKILL.md                  스킬 진입점
  agents/openai.yaml        Codex 표시 정보
  references/               스토리·근거·디자인·런타임·검토 지침
  scripts/build_talk.py      에이전트가 작성한 계획으로 슬라이드·출처·대본 생성
  scripts/scaffold.py        독립 예제 생성
  scripts/build_cover.py     표지 이미지와 MP4 적용
  scripts/audit_deck.py      HTML 구조 검사
  assets/starter/            실행 가능한 HTML 예제와 대본
  assets/next-app/           Next.js App Router, 정적 빌드 템플릿
tests/                      생성·검사 도구 및 브라우저 동작 검증
```

```sh
python3 -m unittest discover -s tests -v
python3 skills/cinematic-presentation/scripts/audit_deck.py skills/cinematic-presentation/assets/starter/index.html
node --check skills/cinematic-presentation/assets/starter/deck.js
```

브라우저 검증을 실행하려면 Node.js 20 이상과 개발용 Playwright가 추가로 필요합니다. Playwright는 브라우저 테스트에만 필요합니다.

```sh
npm install --no-save playwright
npx playwright install chromium
node tests/browser-smoke.cjs
node tests/next-smoke.cjs output/my-talk/out
```

구조 검사는 슬라이드 ID, 제목, 노트, 배정 시간과 HTML의 직접 파일 참조를 확인합니다. CSS/JS 내부 참조, 시각 품질, 사실 정확성, 실측 시간은 검사하지 않습니다. 브라우저 검증도 실제 프로젝터 현장 확인과 리허설을 대신하지 않습니다.

## 공개 범위와 기여

README의 K-Explorer 미리보기는 실제 발표 화면을 소개하기 위한 녹화본 일부입니다. 스킬 설치 ZIP에는 원본 프로젝트의 팀원 정보, 조사 원자료, 생성 응답, 사진·영상·캐릭터·폰트·지도 자산과 배포 설정은 포함하지 않습니다. 원본의 작업 방식에서 지침을 추출하고 공개용 예제 코드를 새로 작성했습니다. 저장소의 문서·도구·예제는 [MIT License](LICENSE)로 제공합니다. 사용자가 추가하는 자료의 권리는 각각 확인해야 합니다.

개선 제안은 재현 가능한 요청, 기대한 결과, 실제 결과를 함께 이슈나 PR로 남겨주세요. 사례를 추가할 때는 개인 정보와 자격 증명을 제외하고, 설명용 데이터임을 표시하세요.
