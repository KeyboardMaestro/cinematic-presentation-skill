---
name: web-presentation
description: Create or refine HTML project presentations with a topic spinner, an illustrated video cover, timed narrative and speaker notes. Use for capstone talks, technical demos and project pitches delivered in a browser. Respect requests for other formats.
metadata:
  version: "1.1.1"
---

# Web Presentation

Turn a project's actual evidence into a presentation a person can deliver. Use the existing deck when one exists; use the bundled starter for a new standalone HTML deck. No paid model, hosting service, special font, or media provider is required.

## Establish the brief and evidence

Infer the audience, language, time limit, output format, and visual identity from the request and available files. Ask only for missing information that materially affects the result. If duration is unspecified, use a clearly stated three-minute planning assumption. Slide count follows the argument and time budget.

Accept free text, a structured brief or repository files. Identify the one takeaway, evidence paths, desired opening keywords, visual subject, style and exclusions. Derive missing creative choices from the topic. Never invent missing measurements.

Inspect the implementation and artifacts before writing technical or performance claims. Source code and recorded measurements outweigh stale README history. Separate implemented behavior, illustrative data, observed results, and future work. Keep source links and methodological limits near the evidence or in linked notes.

Read [narrative.md](references/narrative.md) for the story and script, and [evidence.md](references/evidence.md) for statistics, AI results, benchmarks, or maps.

## Build the argument before effects

Write a slide plan with each slide's claim, evidence, allotted seconds, and spoken text. A useful arc is problem → evidence → solution → mechanism → result → limits → close; merge or omit stages to fit the project. Avoid turning each repository module into a slide.

Give each slide one takeaway. Put large comparisons, diagrams, or product evidence on stage; place details in readable notes or an appendix. Notes in the starter appear on the audience's screen.

Budget speech, media, transitions, and demo delays together, leaving contingency inside the limit. Call the sum an allocation until a rehearsal measures delivery. Keep `CONTENT.md` as the slide/evidence plan and `SCRIPT.md` as the spoken script, synchronized with actual IDs and durations.

## Implement

For a new standalone deck:

```sh
python3 <skill-directory>/scripts/scaffold.py <new-output-directory>
```

The command refuses an existing destination. It copies a dependency-free HTML/CSS/JS example; replace its explicitly fictional content with the user's project. Preview with `python3 -m http.server 8000 --directory <output-directory>`. Edit existing decks in place instead of scaffolding over them.

Read [design.md](references/design.md) before composition and [runtime.md](references/runtime.md) before navigation, animation, video, canvas, or embedded demos.

For a new deck or a requested opening redesign, follow [opening.md](references/opening.md). Replace the example topics and artwork. Generate a topic-specific image with the host's image tool or author a local SVG, then run `scripts/build_cover.py` to integrate the poster and film. Include the 9.024-second opening in the first slide's allocation. Respect static/no-media requests. Do not replace an existing opening during unrelated edits.

Start new decks in dark mode with a light toggle and light print output. Follow the KoreaExplorer timing in [runtime.md](references/runtime.md#presentation-timing). Keep headings fixed and animate supporting content. Honor explicit theme preferences and preserve existing designs. Choose one expressive device that supports the story, such as a typographic opening or synchronized diagram reveal. Preserve chart scales, geographic projections, source data, and semantic colors.

Default content remains understandable without completing an animation. Controls and text entry retain native behavior; background clicks must not swallow links, form input, selection, or drag gestures. Navigation stays manual unless automatic playback is requested. A timer does not imply automatic advancement.

## Verify and deliver

Run the structural audit:

```sh
python3 <skill-directory>/scripts/audit_deck.py <output-directory>/index.html
```

It checks local HTML references, unique IDs, per-slide headings/notes, and positive duration allocations. Its seconds are planned, not measured. It cannot establish visual quality, factual accuracy, or browser behavior.

Inspect the rendered deck at the presentation size, a short laptop viewport, and a narrow screen when available. Check navigation, interactive controls, rapid re-entry, reduced motion, print, notes, media, and offline dependencies. Use [review.md](references/review.md) for relevant checks. If browser access is unavailable, report that limit and do not call the deck visually verified.

Deliver the deck, editable sources, script, evidence links, preview command, and verification results. Publishing and paid services follow the user's authorization; invoking this skill alone does not request them.
