# Presentation Skill

[English](README.en.md)

**프로젝트의 코드와 근거를, 발표할 수 있는 웹 슬라이드로.**

KoreaExplorer 졸업프로젝트 발표자료 제작 과정에서 반복해서 사용한 방법을 재사용 가능한 에이전트 스킬로 정리했습니다. 발표 흐름과 대본, 시간 배정, 프로젝터 가독성, 애니메이션 정리, 실제 결과의 근거 확인을 함께 다룹니다.

HTML/CSS/JavaScript 웹 발표자료용입니다. PPTX 생성기는 포함하지 않습니다. 특정 AI 모델, 유료 API, 호스팅 서비스가 필요하지 않으며 예제는 외부 요청 없이 동작합니다.

## 미리보기

![웹 발표자료 시작 예제](docs/preview.png)

6장짜리 한국어 시작 예제입니다. 밝은/어두운 테마, 키보드·본문 클릭 이동, 발표 노트, 수동 타이머, 동작 줄이기와 인쇄를 지원합니다. 예제의 170초는 배정 합계이며 실측 발표시간이 아닙니다.

## 설치

### 1. Codex에 설치 요청하기

Codex 채팅에 아래 내용을 그대로 입력하세요. 내장 `skill-installer`가 GitHub의 스킬 폴더를 내려받아 설치합니다.

```text
$skill-installer
https://github.com/KeyboardMaestro/presentation-skill/tree/main/skills/web-presentation
이 스킬을 설치해줘.
```

설치 후 새 메시지에서 `$web-presentation`을 선택해 사용하세요. 스킬이 표시되지 않으면 Codex를 재시작한 뒤 확인합니다. [공식 설치 안내](https://learn.chatgpt.com/docs/build-skills#install-curated-skills-for-local-use)

### 2. ZIP으로 직접 다운로드하기

**[ZIP 다운로드](https://github.com/KeyboardMaestro/presentation-skill/archive/refs/heads/main.zip)** → 압축 해제 → `skills/web-presentation` 폴더 전체를 개인 스킬 디렉터리에 복사하세요.

현재 공식 문서의 개인 스킬 경로는 `~/.agents/skills/`입니다. 폴더 안에 `web-presentation/SKILL.md`와 참고 문서·스크립트·예제가 함께 있어야 합니다. 같은 이름의 스킬이 있다면 기존 내용을 먼저 확인하세요. [공식 경로 안내](https://learn.chatgpt.com/docs/build-skills#where-codex-loads-local-skills)

### 3. Git으로 다운로드하기

macOS/Linux에서 사용하는 예입니다. 복사 전에 같은 이름의 스킬이 없는지 확인하세요.

```sh
git clone https://github.com/KeyboardMaestro/presentation-skill.git
cd presentation-skill
mkdir -p ~/.agents/skills
cp -R skills/web-presentation ~/.agents/skills/
```

설치 도구나 기존 환경이 `~/.codex/skills` 등 다른 경로를 사용한다면 해당 환경의 설정을 따르세요. `SKILL.md`와 상대 경로의 참고 문서·스크립트를 읽고 실행할 수 있는 에이전트 환경이 필요합니다.

## 사용법

발표할 프로젝트 폴더를 Codex에서 열고 아래 내용을 입력하세요. 발표 언어, 청중과 시간은 원하는 값으로 바꾸면 됩니다.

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

## AI 없이 예제 실행

Python 3.9 이상이면 추가 패키지 없이 시작할 수 있습니다.

```sh
python3 skills/web-presentation/scripts/scaffold.py output/my-talk
python3 -m http.server 8000 --directory output/my-talk
```

브라우저에서 [로컬 예제](http://localhost:8000)를 엽니다. `index.html`의 예제 내용을 실제 프로젝트로 바꾸고, `CONTENT.md`와 `SCRIPT.md`를 함께 수정하세요. 생성 스크립트는 기존 디렉터리를 덮어쓰지 않습니다.

| 조작 | 동작 |
| --- | --- |
| ← / → · PageUp / PageDown · Space | 이전 / 다음 장 |
| Home / End | 처음 / 마지막 장 |
| 본문 클릭 | 다음 장; 드래그·선택·컨트롤 제외 |
| N | 발표 노트; 청중 화면에도 표시 |
| T / R | 타이머 시작·정지 / 초기화 |
| F | 지원 브라우저에서 전체 화면 |
| 브라우저 인쇄 | 전체 슬라이드 출력 / PDF 저장 |

타이머는 장을 자동으로 넘기지 않습니다. JavaScript를 끄면 전체 자료를 연속으로 읽을 수 있습니다. 예제에는 영상·iframe·canvas가 없으며, 이런 요소를 추가할 때의 지침은 참고 문서에 있습니다.

## 구성과 검증

```text
skills/web-presentation/
  SKILL.md                  스킬 진입점
  agents/openai.yaml        Codex 표시 정보
  references/               스토리·근거·디자인·런타임·검토 지침
  scripts/scaffold.py        독립 예제 생성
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

원본 프로젝트의 팀원 정보, 조사 원자료, 생성 응답, 사진·영상·캐릭터·폰트·지도 자산과 배포 설정은 포함하지 않습니다. 원본의 작업 방식에서 지침을 추출하고 공개용 예제 코드를 새로 작성했습니다. 저장소의 문서·도구·예제는 [MIT License](LICENSE)로 제공합니다. 사용자가 추가하는 자료의 권리는 각각 확인해야 합니다.

개선 제안은 재현 가능한 요청, 기대한 결과, 실제 결과를 함께 이슈나 PR로 남겨주세요. 사례를 추가할 때는 개인 정보와 자격 증명을 제외하고, 설명용 데이터임을 표시하세요.
