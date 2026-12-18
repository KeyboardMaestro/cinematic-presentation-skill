# From a brief to a topic opening

For a new deck, create the opening at authoring time. The browser only reads local files. The starter is a working example, so copying it alone will leave the sample artwork in place.

## Pick the words and the shot

1. Extract the audience's problem, the project's action and the outcome from the brief or source. Use three to six short terms in the talk's language, ordered to lead into the title. Honor supplied keywords. Avoid an unsupported outcome or a generic list of technologies.
2. Set the first slide's `data-topics` to these terms separated by `|`. Set its `h1` to a short stage title. The reel appends the title automatically. Replace the sample `data-tagline` with one short supporting line or remove it. Keep the title legible on one line in the reel. For example, a campus seat finder might use `공강|도서관|빈자리|실시간 지도` and the title `지금, 어디에 앉을까?`.
3. Translate the central idea into a concrete scene. For the seat finder, use a reading room at dusk with a single sunlit empty chair on the right. For a recycling sorter, use a conveyor carrying a single separated material. Do not generate screenshots, test results, or purported documentary evidence.
4. Use the requested brand, palette and art direction. Default to a near-black background with a clearly lit subject. Compose a landscape 16:9 image with a quiet left 45% for live HTML type, a clear focal point around 70% across and enough edge clearance for a 6.4% camera move. Avoid text, logos and watermarks inside the illustration. Inspect the result and revise the composition if it obscures the title.

## Make the media

- Prefer a requested, usable asset provided by the user. Otherwise use the current host's built-in image generator when available (e.g. Codex image generation). Actually invoke it with the scene above and save the generated file locally. Do not stop after returning a prompt.
- If no image tool is available (including a typical Claude Code session), author an original self-contained static SVG from that scene. Use a 1600×900 viewBox, an opaque background, native shapes and gradients, and no scripts, external fonts, linked files or remote content. SVG can also be a deliberate choice for a diagrammatic topic.
- Respect requests for a static cover or no generation. If a photo is specifically required and unavailable, ask for a source or explain the limitation. Do not silently send source material to another service or assume an API key.
- Keep the source outside the generated `media/cover.*` paths. Run the following in a **scaffolded output directory's parent**, substituting paths. Never modify the installed skill's example while creating a user's deck.

```sh
python3 "<skill-directory>/scripts/build_cover.py" "my-talk" "artwork.png"
```

The helper takes a local PNG, JPEG, WebP or SVG, writes the poster, and updates only the marked media block in the starter HTML. It uses FFmpeg with libx264 (from `FFMPEG`, PATH or the optional Python package `imageio-ffmpeg`) to render an 8-second, silent, 1280×720, 30 fps loop from one still. SVG encoding also needs `resvg-py` or a PNG export. Use an available local renderer or install these optional packages in a project environment when appropriate.

With no encoder, the helper uses browser motion on the supplied image. Use `--poster-only` explicitly for that mode if dependencies are unavailable or encoding fails. If an MP4 was explicitly requested, resolve the missing dependency where possible and report any remaining gap. For a completely static cover use `--poster-only` and add `data-static` to the first slide. Keep the local source artwork, prompt or SVG and media provenance in the project notes. State whether you delivered an MP4 or browser motion.

## Check the handoff

The full [opening sequence](runtime.md#presentation-timing) takes 9.024 seconds inside the first slide's allocation. It runs once on a fresh cover load. Click, Esc, Space or a navigation arrow skips to the cover without advancing. Direct links to other slides bypass it. The video starts muted on the cover and pauses on exit. Test quick skips, back navigation, manual pause, a missing MP4, reduced motion, print, mobile cropping and the static poster. Generated visuals illustrate the topic and must not be presented as measured evidence.
