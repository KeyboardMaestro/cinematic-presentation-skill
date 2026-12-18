(() => {
  'use strict';
  const slides = [...document.querySelectorAll('[data-slide]')];
  const previous = document.querySelector('#previous');
  const next = document.querySelector('#next');
  const progress = document.querySelector('#progress');
  const notes = document.querySelector('#notes');
  const motion = matchMedia('(prefers-reduced-motion: reduce)');
  const opening = window.createOpening?.(slides[0], motion) || { update() {} };
  const interactive = 'a,button,input,textarea,select,label,summary,details,iframe,video,audio,[contenteditable]:not([contenteditable="false"]),[role="button"],[data-no-advance]';
  let active = 0;
  let effects = [];
  let pointer = null;
  let printing = false;
  let timerStarted = null;
  let elapsed = 0;
  let timerInterval = null;
  const timerButton = document.querySelector('#timer-toggle');

  function cancelEffects() {
    effects.forEach(effect => effect.cancel());
    effects = [];
  }
  function indexFromHash() {
    let id;
    try { id = decodeURIComponent(location.hash.slice(1)); } catch { return 0; }
    const index = slides.findIndex(slide => slide.id === id);
    return index < 0 ? 0 : index;
  }
  function show(index, { updateHash = true, focus = true, initial = false } = {}) {
    cancelEffects();
    active = Math.max(0, Math.min(slides.length - 1, index));
    slides.forEach((slide, i) => {
      slide.hidden = i !== active;
      slide.inert = i !== active;
    });
    const slide = slides[active];
    slide.scrollTop = 0;
    progress.value = `${active + 1} / ${slides.length}`;
    previous.disabled = active === 0;
    next.disabled = active === slides.length - 1;
    document.querySelector('#notes-content').textContent = slide.querySelector('[data-notes]').textContent.trim();
    if (updateHash && location.hash !== `#${slide.id}`) history.pushState(null, '', `#${slide.id}`);
    if (focus) slide.querySelector('h1,h2').focus({ preventScroll: true });
    opening.update(active === 0 && !printing, initial);
    if (!motion.matches && !document.hidden && !printing && !document.querySelector('#opening')?.open) {
      const heading = slide.querySelector('h1,h2');
      if (heading.animate) effects.push(heading.animate([
        { opacity: 0, transform: 'translateY(18px)' },
        { opacity: 1, transform: 'translateY(0)' }
      ], { duration: 480, easing: 'cubic-bezier(.22,1,.36,1)' }));
    }
  }
  previous.addEventListener('click', () => show(active - 1));
  next.addEventListener('click', () => show(active + 1));
  document.querySelector('#notes-toggle').addEventListener('click', () => notes.showModal());
  document.querySelector('#theme-toggle').addEventListener('click', event => {
    const dark = document.documentElement.dataset.theme !== 'dark';
    document.documentElement.dataset.theme = dark ? 'dark' : 'light';
    event.currentTarget.setAttribute('aria-pressed', String(dark));
    event.currentTarget.textContent = dark ? '밝은 테마' : '어두운 테마';
  });
  function renderTimer() {
    const seconds = Math.floor((elapsed + (timerStarted === null ? 0 : performance.now() - timerStarted)) / 1000);
    timerButton.textContent = `${String(Math.floor(seconds / 60)).padStart(2, '0')}:${String(seconds % 60).padStart(2, '0')}`;
  }
  function toggleTimer() {
    if (timerStarted === null) {
      timerStarted = performance.now();
      timerInterval = setInterval(renderTimer, 250);
    } else {
      elapsed += performance.now() - timerStarted;
      timerStarted = null;
      clearInterval(timerInterval);
      timerInterval = null;
    }
    timerButton.setAttribute('aria-pressed', String(timerStarted !== null));
    renderTimer();
  }
  function resetTimer() {
    elapsed = 0;
    if (timerStarted !== null) timerStarted = performance.now();
    renderTimer();
  }
  timerButton.addEventListener('click', toggleTimer);
  document.querySelector('#timer-reset').addEventListener('click', resetTimer);
  document.addEventListener('keydown', event => {
    if (event.defaultPrevented || event.altKey || event.ctrlKey || event.metaKey || event.shiftKey || notes.open || event.target.closest(interactive)) return;
    const actions = {
      ArrowRight: () => show(active + 1), PageDown: () => show(active + 1), ' ': () => show(active + 1),
      ArrowLeft: () => show(active - 1), PageUp: () => show(active - 1),
      Home: () => show(0), End: () => show(slides.length - 1),
      n: () => notes.showModal(), t: toggleTimer, r: resetTimer,
      f: () => {
        const request = document.fullscreenElement ? document.exitFullscreen?.() : document.documentElement.requestFullscreen?.();
        request?.catch(() => {});
      }
    };
    const action = actions[event.key.length === 1 ? event.key.toLowerCase() : event.key];
    if (action) { event.preventDefault(); action(); }
  });
  document.querySelector('#deck').addEventListener('pointerdown', event => {
    pointer = event.button === 0 && !event.target.closest(interactive)
      ? { x: event.clientX, y: event.clientY, id: event.pointerId } : null;
  });
  document.querySelector('#deck').addEventListener('pointerup', event => {
    const start = pointer;
    pointer = null;
    if (!start || start.id !== event.pointerId || notes.open || event.target.closest(interactive)) return;
    if (Math.hypot(event.clientX - start.x, event.clientY - start.y) > 8 || !getSelection().isCollapsed) return;
    show(active + 1);
  });
  document.addEventListener('pointercancel', () => { pointer = null; });
  window.addEventListener('hashchange', () => show(indexFromHash(), { updateHash: false }));
  function syncMotion() {
    cancelEffects();
    opening.update(active === 0 && !printing);
  }
  document.addEventListener('visibilitychange', syncMotion);
  motion.addEventListener('change', syncMotion);
  window.addEventListener('beforeprint', () => {
    printing = true;
    syncMotion();
    slides.forEach(slide => { slide.inert = false; });
  });
  window.addEventListener('afterprint', () => { printing = false; show(active, { updateHash: false, focus: false }); });
  window.addEventListener('pagehide', () => { opening.update(false); cancelEffects(); clearInterval(timerInterval); });
  window.addEventListener('pageshow', event => {
    if (event.persisted) syncMotion();
    if (event.persisted && timerStarted !== null) timerInterval = setInterval(renderTimer, 250);
  });
  document.body.classList.add('enhanced');
  show(indexFromHash(), { updateHash: false, focus: false, initial: true });
})();
