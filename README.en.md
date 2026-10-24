# Presentation Skill

[한국어](README.md)

**Turn project code and evidence into a browser presentation you can deliver.**

An agent skill distilled from the KoreaExplorer graduation-project presentation workflow: narrative, speaker script, timing, projector readability, animation cleanup, and evidence-based claims.

The output is HTML/CSS/JavaScript, not editable PPTX. No particular model, paid API, hosting account, or external media is required. The included Korean example makes no real project-performance claims.

![Starter presentation](docs/preview.png)

## Install

Clone this repository and copy `skills/web-presentation` to your agent's skill directory. The agent must be able to read `SKILL.md`, follow relative references, and run local scripts. For Codex's default personal skill location:

```sh
git clone https://github.com/KeyboardMaestro/presentation-skill.git
cd presentation-skill
mkdir -p ~/.codex/skills
cp -R skills/web-presentation ~/.codex/skills/
```

Check for an existing skill before copying. Use your configured skill directory if different, then start a new session and ask:

```text
$web-presentation
Analyze this project and build a three-minute capstone web presentation.
The audience is faculty and students. Include a speaker script and use
implemented features and recorded results as evidence.
```

## Run the starter without AI

Python 3.9+ is sufficient; no packages are required.

```sh
python3 skills/web-presentation/scripts/scaffold.py output/my-talk
python3 -m http.server 8000 --directory output/my-talk
```

Open [the local presentation](http://localhost:8000). Replace example content in `index.html`, `CONTENT.md`, and `SCRIPT.md`. The scaffolder refuses existing destinations.

The six-slide example includes light/dark themes, manual navigation, notes, a timer, reduced-motion support, printing, and a readable no-JavaScript fallback. Its 170-second allocation is a plan, not a rehearsal measurement. Notes appear on the audience's screen.

Use arrows/PageUp/PageDown/Space to navigate, Home/End for boundaries, N for notes, T to start/pause the timer, R to reset, and F for supported fullscreen. Background clicks advance except for controls, selections, and drags. The timer never advances slides. Browser printing exposes all slides. Guidelines for optional video, canvas, and iframe demos are provided; those features are not implemented in the starter.

## Validate

```sh
python3 -m unittest discover -s tests -v
python3 skills/web-presentation/scripts/audit_deck.py skills/web-presentation/assets/starter/index.html
node --check skills/web-presentation/assets/starter/deck.js
```

Optional browser checks require Node.js 20+ and Playwright for development only:

```sh
npm install --no-save playwright
npx playwright install chromium
node tests/browser-smoke.cjs
```

The Python audit checks HTML structure and direct references, not CSS/JS-internal dependencies, visual quality, factual correctness, or speaking time. Browser checks do not replace a room/projector check and an actual rehearsal.

## Scope and contribution

The source project's team details, raw surveys/model responses, photos, video, characters, fonts, map assets, and deployment configuration are excluded. Instructions derive from the workflow; the public example code is newly written. Documents, scripts, and examples use the [MIT License](LICENSE). Check rights for assets you add.

Issues and PRs are welcome. Include a reproducible request and expected/observed behavior; remove personal information and credentials from examples.
