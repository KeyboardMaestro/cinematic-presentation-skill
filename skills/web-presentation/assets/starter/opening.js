// Ordinary deferred script so downloaded decks also work from file://.
function createOpening(cover, motion) {
  const dialog = document.querySelector('#opening');
  const reel = document.querySelector('#reel');
  const heading = cover.querySelector('h1');
  const poster = cover.querySelector('[data-cover-poster]');
  const film = cover.querySelector('[data-cover-video]');
  const toggle = cover.querySelector('#cover-toggle');
  if (!dialog || !reel || !heading || !poster || !toggle || cover.hasAttribute('data-static')) {
    return { update() {} };
  }
  const connection = navigator.connection;
  let active = false;
  let paused = false;
  let spinning = null;
  let revision = 0;
  let failed = false;

  function sync() {
    const current = ++revision;
    const enabled = active && !dialog.open && !document.hidden && !motion.matches &&
      !connection?.saveData && !poster.hidden && !failed;
    toggle.hidden = !enabled;
    toggle.textContent = paused ? '다시 재생' : '일시정지';
    poster.classList.toggle('drift', enabled && !film);
    poster.style.animationPlayState = paused ? 'paused' : 'running';
    if (!film) return;
    if (!enabled || paused) {
      film.pause();
      if (!enabled) film.classList.remove('playing');
      return;
    }
    if (!film.hasAttribute('src')) film.src = film.dataset.src;
    film.play().then(() => {
      if (current === revision) film.classList.add('playing');
    }).catch(() => {
      if (current === revision) {
        failed = true;
        sync();
      }
    });
  }

  function finish() {
    if (!dialog.open) return;
    spinning?.cancel();
    spinning = null;
    dialog.close();
    if (active) heading.focus({ preventScroll: true });
    sync();
  }

  function start() {
    const words = (cover.dataset.topics || '').split('|').map(s => s.trim()).filter(Boolean);
    if (!words.length || motion.matches || document.hidden || !dialog.showModal || !reel.animate) return;
    const title = heading.innerText.replace(/\s+/g, ' ').trim();
    if (words.at(-1) !== title) words.push(title);
    reel.replaceChildren(...words.map(word => {
      const row = document.createElement('span');
      row.textContent = word;
      return row;
    }));
    dialog.showModal();
    for (const row of reel.children) {
      if (row.scrollWidth > row.clientWidth) {
        row.style.fontSize = (row.clientWidth / row.scrollWidth * 0.97) + 'em';
      }
    }
    // Hold each word still long enough to read, then settle on the title.
    const frames = words.flatMap((_, i) => {
      const transform = `translateY(${-100 * i / words.length}%)`;
      const step = 0.77 / Math.max(1, words.length - 1);
      return [
        { transform, offset: i * step },
        { transform, offset: i === words.length - 1 ? 1 : (i + 0.55) * step,
          easing: 'cubic-bezier(.35,0,.15,1)' }
      ];
    });
    spinning = reel.animate(frames, { duration: 2400, fill: 'forwards' });
    spinning.onfinish = finish;
  }

  dialog.addEventListener('click', finish);
  dialog.addEventListener('cancel', event => { event.preventDefault(); finish(); });
  dialog.addEventListener('keydown', event => {
    if (['ArrowRight', 'ArrowLeft', 'PageDown', 'PageUp', ' ', 'Enter', 'Escape'].includes(event.key)) {
      event.preventDefault();
      event.stopPropagation();
      finish();
    }
  });
  toggle.addEventListener('click', () => {
    paused = !paused;
    sync();
  });
  film?.addEventListener('error', () => { failed = true; sync(); });
  function hideMissingPoster() {
    poster.hidden = true;
    sync();
  }
  poster.addEventListener('error', hideMissingPoster);
  if (poster.complete && !poster.naturalWidth) hideMissingPoster();
  connection?.addEventListener('change', sync);
  return {
    update(visible, initial = false) {
      active = visible;
      if (!active || motion.matches || document.hidden) finish();
      if (visible && initial) start();
      sync();
    }
  };
}
