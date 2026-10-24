# Browser runtime

## Navigation and focus

Keep one active slide with stable direct-link IDs. Previous/next clamp at boundaries; browser back/forward selects the matching slide. Shortcuts ignore inputs, editable content, open dialogs, controls consuming the same keys, modifier chords, and iframe focus. Preserve native button/link activation.

Optional background clicks exclude controls, labels, links, details, frames, selection, and drags. Selection suppression belongs only to presentation prose. Preserve the context menu unless right-click navigation is requested.

On navigation, move focus from the departing slide, make inactive slides inert, and focus the new heading. Pointer navigation should not leave a distracting outline; actual controls keep visible keyboard focus. Dialogs restore focus. Audience-visible notes are not a private presenter display.

## Motion lifecycle

Effects belong to the active slide. Track animations, animation-frame IDs, timers, media, and observers. Cancel on exit, hidden tab, print, teardown, and runtime reduced-motion changes. Restore readable final states; stale callbacks cannot act on another slide.

Progressively enhance visible content. Animate from an offset/transparent state to a readable base state; do not permanently hide content awaiting JavaScript. Counters and bars share a timeline while assistive text exposes final values without announcing every frame.

Prefer opacity and transforms. Keep a live demo's frame stable when the audience must track internal actions. Canvas/3D needs static fallback, bounded resolution/pixel ratio, and cleanup. Reduced motion shows completed diagrams and posters without automatically fetching decorative video.

## Embedded demos, when requested

Use live interaction only when it benefits the argument and its network delay fits. Labeled saved captures or deterministic fixtures are easier to rehearse. Identify the mode and provide a fallback. Never call a prepared result a live AI response.

Isolate demo storage from real accounts. Lazy-load frames. Check both `event.origin` and `event.source` for received messages; send to a specific origin. Leaving a slide pauses demo media and cancels deck automation, but does not automatically suspend every app request.

A static deck does not require a backend, authentication worker, paid generation call, or hosting account because the original project used one.
