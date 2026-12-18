# cinematic-presentation-skill · v1.3.0

[한국어](README.md)

**Start with a topic, research files, a paper or a URL.** Codex or Claude Code reads the material, prepares slides, sources, timing and speaker notes, and chooses a photorealistic cover scene.

```text
$cinematic-presentation Why are city nights warmer?
```

Use `/cinematic-presentation` in Claude Code.

This skill for Codex and Claude Code grew out of the **Kravel** graduation presentation for K-Explorer (KoreaExplorer).

[![The original K-Explorer presentation moves from a Seoul night scene and globe to a diagram of Kravel AI services.](docs/k-explorer.gif)](https://korea-explorer.vercel.app/presentation/)

**[Open the full K-Explorer presentation ↗](https://korea-explorer.vercel.app/presentation/)** · [Install](#install) · [Brief template and example](#use) · [Make a cover film](#make-a-cover-film)

The clip shows the original project. Use the arrow keys in the full presentation and Esc to skip its opening.

## Bundled starter

The skill generates a **Next.js App Router** project with speaker notes and a timing plan. A static export provides deployable HTML, while the root `index.html` with adjacent assets opens directly offline. Slides transition over 320 ms with directional movement. Browser printing supports PDF. PPTX export is unavailable.

![Starter presentation](docs/preview.png)

[Watch the opening and slide motion · 22 s MP4](https://github.com/KeyboardMaestro/cinematic-presentation-skill/releases/download/v1.3.0/motion-preview.mp4) · [Image generation prompt](docs/cover-prompt.md)

New decks start in **dark mode**. Use the bottom toolbar to switch to light mode. Print uses a light background.

The [KoreaExplorer presentation](https://korea-explorer.vercel.app/presentation/) sets the pace. After 1.4 seconds, the reel runs for 2.824 seconds and settles on the title. At 6.424 seconds the shutters start revealing the [eight-second silent loop](skills/cinematic-presentation/assets/starter/media/cover.mp4). The opening finishes at 9.024 seconds within the first slide's allocation. On later slides the headings stay fixed while lists, process diagrams and numbers animate. See the [motion guide](skills/cinematic-presentation/references/runtime.md#presentation-timing).

## Install

**[Download the skill only · v1.3.0 ZIP](https://github.com/KeyboardMaestro/cinematic-presentation-skill/releases/download/v1.3.0/cinematic-presentation-v1.3.0.zip)** and extract it. Copy the resulting `cinematic-presentation` folder to `~/.agents/skills/` for Codex or `~/.claude/skills/` for Claude Code. The options below use the installer or the full repository.

### Ask Codex to install it

Paste this into a Codex chat. The built-in skill installer downloads the skill directory from GitHub:

```text
$skill-installer
https://github.com/KeyboardMaestro/cinematic-presentation-skill/tree/main/skills/cinematic-presentation
Install this skill.
```

Use `$cinematic-presentation` in your next message after installation. If it does not appear, restart Codex. [Official installation guide](https://learn.chatgpt.com/docs/build-skills#install-curated-skills-for-local-use)

### Install in Claude Code

[Download the repository](https://github.com/KeyboardMaestro/cinematic-presentation-skill/archive/refs/heads/main.zip), extract it, and run these commands from the extracted directory. Preserve any edits to an older installation before updating.

```sh
mkdir -p ~/.claude/skills
cp -R skills/cinematic-presentation ~/.claude/skills/
```

Open the project and invoke `/cinematic-presentation`. For a project-only installation, copy the skill directory to that project's `.claude/skills/`. [Claude Code skill locations](https://code.claude.com/docs/en/skills#choose-where-skills-load)

### Download a ZIP for Codex

**[Download ZIP](https://github.com/KeyboardMaestro/cinematic-presentation-skill/archive/refs/heads/main.zip)**, extract it, and copy the entire `skills/cinematic-presentation` directory into your personal skill directory.

The current documented user location is `~/.agents/skills/`. Keep `cinematic-presentation/SKILL.md`, references, scripts, and assets together. Check for an existing skill before copying. [Official skill locations](https://learn.chatgpt.com/docs/build-skills#where-codex-loads-local-skills)

### Clone with Git

Example for macOS/Linux; check that a skill of the same name does not already exist:

```sh
git clone https://github.com/KeyboardMaestro/cinematic-presentation-skill.git
cd cinematic-presentation-skill
mkdir -p ~/.agents/skills
cp -R skills/cinematic-presentation ~/.agents/skills/
```

If your installer or existing environment uses another location, such as `~/.codex/skills`, follow that environment's configuration. The agent must be able to read `SKILL.md`, follow relative references, and run local scripts.

## Use

Choose one example and send it in chat. Attach files to the same message or use actual paths in your workspace. The agent prepares the internal plan for you.

| Input | Example |
| --- | --- |
| Topic | `$cinematic-presentation Why are city nights warmer?` |
| Paper | `/cinematic-presentation Make a talk from the attached PDF.` |
| DOI | `$cinematic-presentation https://doi.org/10.1038/nature14539` |
| Research | `$cinematic-presentation data/survey.csv data/interviews.md` |
| Website | `/cinematic-presentation https://korea-explorer.vercel.app/presentation/` |
| Code | `$cinematic-presentation Explain this repository and its tests.` |

### Optional combined brief

Keep only relevant lines and replace example paths with your own.

```text
$cinematic-presentation
Topic — How can students find an empty library seat?
Materials — attached paper, data/observations.csv, notes.md
Website — [official source URL]
Preferences — English, undergraduates, 5 minutes excluding Q&A
Emphasis — Separate observations from interviews. Explain the paper's limits.
Exclude — Participant names and IDs
Cover — An empty chair in a college reading room at dusk
```

Defaults are a general audience, the request language, three minutes excluding Q&A, 16:9 and dark mode. Specify English for a file or link with no language context, which otherwise defaults to Korean. The agent infers the story, title, opening words and scene.

For a topic, the agent consults primary sources when browsing is available. For papers, it extracts methods, results and limitations with page or table references. For datasets it checks units, denominators, missing values and calculations. For websites it reads the page and records the URL and section. Inaccessible essential sources may require a file or excerpt. Unverified numbers stay out of the talk. Private data stays out of searches and media prompts.

Use `npm run dev` for the Next.js development preview or serve the built `out/` directory. Open the root `index.html` directly for an offline presentation. See `CONTENT.md` for slide sources and timing and `SCRIPT.md` for the script. To edit a deck, specify the file and requested change.

## Make a cover film

The agent chooses a concrete photorealistic scene automatically. A talk on urban heat might show the last daylight falling across asphalt and tree shade. The subject sits on the right with room for live titles on the left.

1. Use a requested clip or photo first. When permitted video generation is available, generate a topic-specific shot.
2. With an image generator, create a photorealistic still and render a slow camera move as an eight-second silent film. The lecture theatre example uses this approach.
3. If generation is unavailable, look for an appropriate usable photo. If none is available, report the gap and use a text opening. Generated scenes serve as illustrations and cannot substantiate findings.

To replace media manually, create `output/my-talk` as shown below, then choose one command.

```sh
python3 skills/cinematic-presentation/scripts/build_cover.py output/my-talk scene.mp4
python3 skills/cinematic-presentation/scripts/build_cover.py output/my-talk photo.jpg
```

MP4, MOV, WebM and M4V inputs require FFmpeg. The helper preserves the motion, repeating or trimming clips to eight seconds. PNG, JPEG, WebP and standalone SVG are also supported. Without FFmpeg, stills use browser motion and no MP4 is created. Install FFmpeg or use `python3 -m pip install imageio-ffmpeg` in a virtual environment. SVG encoding also needs `resvg-py`.

Edit `data-topics="Campus|Library|Empty seat"`, the cover `h1` and `data-tagline`. Empty the topics to skip the opening, or add `data-static` to disable all cover motion.

## Run the starter without AI

Use Python 3.9+ and Node.js 20.19+ to generate and build the Next.js starter.

```sh
python3 skills/cinematic-presentation/scripts/scaffold.py output/my-talk
cd output/my-talk
npm install
npm run build
npm run preview
```

Open [the static Next.js presentation](http://localhost:8000). To develop, run `npm run dev`. For direct offline playback, open the root `index.html`. Replace example content in `index.html`, `CONTENT.md`, and `SCRIPT.md`. The scaffolder refuses existing destinations.

The six-slide example includes light/dark themes, manual navigation, notes, a timer, reduced-motion support, printing, and a readable no-JavaScript fallback. Its 170-second allocation is a plan, not a rehearsal measurement. Notes appear on the audience's screen.

Click, press Esc, Space or a horizontal arrow to skip the opening and stay on the cover. Use the cover control to pause or resume motion. A direct link to another slide bypasses the opening. Reduced motion and printing show the poster.

Use arrows/PageUp/PageDown/Space to navigate, Home/End for boundaries, N for notes, T to start/pause the timer, R to reset, and F for supported fullscreen. Background clicks advance except for controls, selections and drags. The timer never advances slides. Browser printing exposes all slides.

## Validate

```sh
python3 -m unittest discover -s tests -v
python3 skills/cinematic-presentation/scripts/audit_deck.py skills/cinematic-presentation/assets/starter/index.html
node --check skills/cinematic-presentation/assets/starter/deck.js
```

Optional browser checks require Node.js 20+ and Playwright for development only:

```sh
npm install --no-save playwright
npx playwright install chromium
node tests/browser-smoke.cjs
node tests/next-smoke.cjs output/my-talk/out
```

The Python audit checks HTML structure and direct references, not CSS/JS-internal dependencies, visual quality, factual correctness, or speaking time. Browser checks do not replace a room/projector check and an actual rehearsal.

## Scope and contribution

The README includes a short recording of the original presentation. The skill ZIP excludes the source project's team details, raw surveys/model responses, photos, video, characters, fonts, map assets, and deployment configuration. Instructions derive from the workflow; the public example code is newly written. Documents, scripts, and examples use the [MIT License](LICENSE). Check rights for assets you add.

Issues and PRs are welcome. Include a reproducible request and expected/observed behavior; remove personal information and credentials from examples.
