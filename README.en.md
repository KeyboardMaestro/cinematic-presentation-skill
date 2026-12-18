# Presentation Skill v1.1.1

[한국어](README.md)

**Turn project code and evidence into a browser presentation you can deliver.**

This skill for Codex and Claude Code grew out of the **Kravel** graduation presentation for K-Explorer (KoreaExplorer).

[![The original K-Explorer presentation moves from a Seoul night scene and globe to a diagram of Kravel AI services.](docs/k-explorer.gif)](https://korea-explorer.vercel.app/presentation/)

**[Open the full K-Explorer presentation ↗](https://korea-explorer.vercel.app/presentation/)** · [Install](#install) · [Brief template and example](#use) · [Make a cover film](#make-a-cover-film)

The clip shows the original project. Use the arrow keys in the full presentation and Esc to skip its opening.

## Bundled starter

The skill builds HTML/CSS/JavaScript slides, speaker notes and a timing plan. The starter works offline and supports browser printing to PDF. PPTX export is unavailable.

![Starter presentation](docs/preview.png)

[Watch the opening and slide motion · 22 s MP4](https://github.com/KeyboardMaestro/presentation-skill/releases/download/v1.1.1/motion-preview.mp4) · [Image generation prompt](docs/cover-prompt.md)

New decks start in **dark mode**. Use the bottom toolbar to switch to light mode. Print uses a light background.

The [KoreaExplorer presentation](https://korea-explorer.vercel.app/presentation/) sets the pace. After 1.4 seconds, the reel runs for 2.824 seconds and settles on the title. At 6.424 seconds the shutters start revealing the [eight-second silent loop](skills/web-presentation/assets/starter/media/cover.mp4). The opening finishes at 9.024 seconds within the first slide's allocation. On later slides the headings stay fixed while lists, process diagrams and numbers animate. See the [motion guide](skills/web-presentation/references/runtime.md#presentation-timing).

## Install

**[Download the skill only · v1.1.1 ZIP](https://github.com/KeyboardMaestro/presentation-skill/releases/download/v1.1.1/web-presentation-v1.1.1.zip)** and extract it. Copy the resulting `web-presentation` folder to `~/.agents/skills/` for Codex or `~/.claude/skills/` for Claude Code. The options below use the installer or the full repository.

### Ask Codex to install it

Paste this into a Codex chat. The built-in skill installer downloads the skill directory from GitHub:

```text
$skill-installer
https://github.com/KeyboardMaestro/presentation-skill/tree/main/skills/web-presentation
Install this skill.
```

Use `$web-presentation` in your next message after installation. If it does not appear, restart Codex. [Official installation guide](https://learn.chatgpt.com/docs/build-skills#install-curated-skills-for-local-use)

### Install in Claude Code

[Download the repository](https://github.com/KeyboardMaestro/presentation-skill/archive/refs/heads/main.zip), extract it, and run these commands from the extracted directory. Preserve any edits to an older installation before updating.

```sh
mkdir -p ~/.claude/skills
cp -R skills/web-presentation ~/.claude/skills/
```

Open the project and invoke `/web-presentation`. For a project-only installation, copy the skill directory to that project's `.claude/skills/`. [Claude Code skill locations](https://code.claude.com/docs/en/skills#choose-where-skills-load)

### Download a ZIP for Codex

**[Download ZIP](https://github.com/KeyboardMaestro/presentation-skill/archive/refs/heads/main.zip)**, extract it, and copy the entire `skills/web-presentation` directory into your personal skill directory.

The current documented user location is `~/.agents/skills/`. Keep `web-presentation/SKILL.md`, references, scripts, and assets together. Check for an existing skill before copying. [Official skill locations](https://learn.chatgpt.com/docs/build-skills#where-codex-loads-local-skills)

### Clone with Git

Example for macOS/Linux; check that a skill of the same name does not already exist:

```sh
git clone https://github.com/KeyboardMaestro/presentation-skill.git
cd presentation-skill
mkdir -p ~/.agents/skills
cp -R skills/web-presentation ~/.agents/skills/
```

If your installer or existing environment uses another location, such as `~/.codex/skills`, follow that environment's configuration. The agent must be able to read `SKILL.md`, follow relative references, and run local scripts.

## Use

Open the project and share **the topic, audience, time limit, takeaway and supporting files**. Plain text or Markdown works. You can also attach a brief, interview notes, measurements or screenshots. Say which claim each file supports and what was never measured.

### Copyable brief

Use `$web-presentation` in Codex or `/web-presentation` in Claude Code. Fill the brackets and omit unknown fields.

```text
$web-presentation
Topic — [name and the problem in one sentence]
Audience and goal — [who is listening and what they should understand or decide]
Format — [duration, Q&A included or separate, language, aspect ratio]
Takeaway — [one sentence]
Evidence — [path or attachment, supported claim and limits]
Include or exclude — [implemented features, plans, private details]
Opening — [3–6 short keywords in order] → [short title] → [one-line tagline]
Cover — [scene, focal subject, palette, reference art or motion preference]
Deliverables — [output folder, HTML deck, script, time plan]
```

### Worked example

Replace the fictional paths with files from your own project.

```text
/web-presentation
Introduce a library seat finder to faculty and students in three minutes.
Use English and 16:9 slides. Q&A is separate.
Explain how the map updates when a seat becomes available.
Check src/seats/ for the update logic and use docs/demo.png for the real UI.
The tests use fixtures. Do not claim a reduction in search time.
Cycle through Campus, Library, Empty seat, Live map. End on “Where can I sit?”
Illustrate a sunlit empty chair on the right of a reading room at dusk.
Use navy and warm amber, leaving space for the title on the left.
Save slides, evidence notes, a time plan and a script in presentation/.
```

### Short prompt

When project documentation already covers the details, start with a short request.

```text
$web-presentation
Analyze this project and build a three-minute capstone web presentation.
The audience is faculty and students. Include a speaker script and use
implemented features and recorded results as evidence.
```

The deliverables are browser slides, editable source files, a content plan, and a speaker script. Use the browser's print dialog to save a PDF.

## Make a cover film

At authoring time the agent generates a topic image with an available built-in image tool. Without one, a host such as Claude Code can [draw a custom SVG](https://support.claude.com/en/articles/9002504-can-claude-produce-images). Supply your own image path if preferred. Playback uses local files.

To replace the artwork manually, create `output/my-talk` with the scaffold command below, then run this command from the repository root.

```sh
python3 skills/web-presentation/scripts/build_cover.py output/my-talk artwork.png
```

- Use a landscape PNG, JPEG, WebP or self-contained SVG. The default layout expects quiet space on the left and a focal subject on the right.
- FFmpeg with libx264 renders a slow camera move over one still into an eight-second silent MP4 and saves a static poster. The helper updates the cover HTML. Without FFmpeg, the browser animates the poster and no MP4 is produced.
- To encode MP4, install FFmpeg or run `python3 -m pip install imageio-ffmpeg` in a virtual environment. For SVG encoding also install `resvg-py` or export PNG. Pass `--poster-only` for browser motion with no extra packages.
- Edit the first slide's `data-topics="Campus|Library|Empty seat|Live map"`. The final phrase comes from its `h1`. Set `data-tagline` to a short line below the title. Empty the attribute to skip the opening.
- Add `data-static` to the first slide's `<section>` to skip both the spinner and the cover motion.

## Run the starter without AI

Python 3.9+ is sufficient; no packages are required.

```sh
python3 skills/web-presentation/scripts/scaffold.py output/my-talk
python3 -m http.server 8000 --directory output/my-talk
```

Open [the local presentation](http://localhost:8000). Replace example content in `index.html`, `CONTENT.md`, and `SCRIPT.md`. The scaffolder refuses existing destinations.

The six-slide example includes light/dark themes, manual navigation, notes, a timer, reduced-motion support, printing, and a readable no-JavaScript fallback. Its 170-second allocation is a plan, not a rehearsal measurement. Notes appear on the audience's screen.

Click, press Esc, Space or a horizontal arrow to skip the opening and stay on the cover. Use the cover control to pause or resume motion. A direct link to another slide bypasses the opening. Reduced motion and printing show the poster.

Use arrows/PageUp/PageDown/Space to navigate, Home/End for boundaries, N for notes, T to start/pause the timer, R to reset, and F for supported fullscreen. Background clicks advance except for controls, selections and drags. The timer never advances slides. Browser printing exposes all slides.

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

The README includes a short recording of the original presentation. The skill ZIP excludes the source project's team details, raw surveys/model responses, photos, video, characters, fonts, map assets, and deployment configuration. Instructions derive from the workflow; the public example code is newly written. Documents, scripts, and examples use the [MIT License](LICENSE). Check rights for assets you add.

Issues and PRs are welcome. Include a reproducible request and expected/observed behavior; remove personal information and credentials from examples.
