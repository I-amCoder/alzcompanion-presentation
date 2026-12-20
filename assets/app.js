// AlzCompanion presentation runtime: scaling, navigation, notes, icons and connectors.
(() => {
  'use strict';

  // ---------- Icons (<x-icon name="...">) ----------
  const ICONS = {
    Home: '<path d="M3 10l9-7 9 7v10a1 1 0 0 1-1 1h-5v-6H9v6H4a1 1 0 0 1-1-1z"/>',
    Chat: '<path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/>',
    Lock: '<rect x="5" y="11" width="14" height="10" rx="2"/><path d="M8 11V7a4 4 0 0 1 8 0v4"/>',
    Clock: '<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>',
    Book: '<path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20V3H6.5A2.5 2.5 0 0 0 4 5.5z"/><path d="M4 19.5A2.5 2.5 0 0 0 6.5 22H20v-5"/>',
    ThumbsUp: '<path d="M7 10v11H4V10z"/><path d="M7 10l4-8a3 3 0 0 1 3 3v4h5a2 2 0 0 1 2 2.3l-1.4 8a2 2 0 0 1-2 1.7H7"/>',
    Globe: '<circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3a14 14 0 0 1 0 18M12 3a14 14 0 0 0 0 18"/>',
    Warning: '<path d="M10.3 3.9L1.8 18a2 2 0 0 0 1.7 3h17a2 2 0 0 0 1.7-3L13.7 3.9a2 2 0 0 0-3.4 0z"/><path d="M12 9v4M12 17h.01"/>',
    Activity: '<path d="M22 12h-4l-3 9L9 3l-3 9H2"/>',
    Settings: '<circle cx="12" cy="12" r="3"/><path d="M12 2v3M12 19v3M4.2 4.2l2.1 2.1M17.7 17.7l2.1 2.1M2 12h3M19 12h3M4.2 19.8l2.1-2.1M17.7 6.3l2.1-2.1"/>',
    Chart: '<path d="M3 3v18h18M8 17v-5M13 17V8M18 17V9"/>',
    Lightning: '<path d="M13 2L3 14h9l-1 8 10-12h-9z"/>',
    Check: '<path d="M20 6L9 17l-5-5"/>',
    CheckCircle: '<circle cx="12" cy="12" r="9"/><path d="M8 12l3 3 5-6"/>',
    Key: '<circle cx="8" cy="15" r="4"/><path d="M11 12l9-9M16 7l3 3M18 5l2 2"/>',
    Users: '<circle cx="9" cy="8" r="4"/><path d="M2 21v-1a6 6 0 0 1 12 0v1M16 3.1a4 4 0 0 1 0 7.8M22 21v-1a6 6 0 0 0-4-5.6"/>',
    Database: '<ellipse cx="12" cy="5" rx="9" ry="3"/><path d="M3 5v14c0 1.7 4 3 9 3s9-1.3 9-3V5M3 12c0 1.7 4 3 9 3s9-1.3 9-3"/>',
  };

  class XIcon extends HTMLElement {
    connectedCallback() {
      const body = ICONS[this.getAttribute('name')] || ICONS.Check;
      this.setAttribute('aria-hidden', 'true');
      this.innerHTML = `<svg viewBox="0 0 24 24" width="100%" height="100%" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">${body}</svg>`;
    }
  }

  // ---------- Arrows (<x-connector>) ----------
  // With x1..y2: a line in the parent box's coordinates. Without: a horizontal arrow filling its own width.
  const head = (x, y, angle, size) => {
    const a1 = angle + Math.PI * 0.85, a2 = angle - Math.PI * 0.85;
    return `<polygon points="${x},${y} ${x + size * Math.cos(a1)},${y + size * Math.sin(a1)} ${x + size * Math.cos(a2)},${y + size * Math.sin(a2)}" fill="currentColor"/>`;
  };
  class XConnector extends HTMLElement {
    connectedCallback() {
      const w = parseFloat(this.style.borderWidth) || 4;
      const mode = this.getAttribute('head') || 'end';
      const size = w * 4.5;
      let x1, y1, x2, y2, box;
      if (this.hasAttribute('x1')) {
        [x1, y1, x2, y2] = ['x1', 'y1', 'x2', 'y2'].map((k) => parseFloat(this.getAttribute(k)));
        this.classList.add('pinned');
        box = 'style="position:absolute;left:0;top:0;overflow:visible" width="1" height="1"';
      } else {
        const width = this.getBoundingClientRect().width / currentScale() || 72;
        x1 = 6; y1 = 20; x2 = width - 6; y2 = 20;
        box = `width="${width}" height="40" style="overflow:visible"`;
      }
      const ang = Math.atan2(y2 - y1, x2 - x1);
      const inset = size * 0.8;
      const sx = mode === 'both' ? x1 + Math.cos(ang) * inset : x1;
      const sy = mode === 'both' ? y1 + Math.sin(ang) * inset : y1;
      const ex = mode === 'none' ? x2 : x2 - Math.cos(ang) * inset;
      const ey = mode === 'none' ? y2 : y2 - Math.sin(ang) * inset;
      let heads = '';
      if (mode !== 'none') heads += head(x2, y2, ang, size);
      if (mode === 'both') heads += head(x1, y1, ang + Math.PI, size);
      this.setAttribute('aria-hidden', 'true');
      this.innerHTML = `<svg ${box}><line x1="${sx}" y1="${sy}" x2="${ex}" y2="${ey}" stroke="currentColor" stroke-width="${w}" stroke-linecap="round"/>${heads}</svg>`;
    }
  }

  // ---------- Deck ----------
  const stage = document.getElementById('stage');
  const slides = [...stage.querySelectorAll(':scope > section')];
  const counter = document.getElementById('counter');
  const bar = document.getElementById('bar');
  const notes = document.getElementById('notes');
  let index = 0;
  let scale = 1;
  const currentScale = () => scale;

  function fit() {
    scale = Math.min(window.innerWidth / 1920, window.innerHeight / 1080);
    stage.style.transform = `translate(-50%, -50%) scale(${scale})`;
  }

  function show(i, push = true) {
    index = Math.max(0, Math.min(slides.length - 1, i));
    slides.forEach((s, n) => s.classList.toggle('active', n === index));
    counter.textContent = `${index + 1} / ${slides.length}`;
    bar.style.width = `${((index + 1) / slides.length) * 100}%`;
    const aside = slides[index].querySelector('aside');
    notes.textContent = aside ? aside.textContent.trim() : '';
    if (push) history.replaceState(null, '', `#slide-${index + 1}`);
  }

  const fromHash = () => {
    const m = /#slide-(\d+)/.exec(location.hash);
    return m ? parseInt(m[1], 10) - 1 : 0;
  };

  document.addEventListener('keydown', (e) => {
    if (e.altKey || e.ctrlKey || e.metaKey) return;
    const k = e.key;
    if (['ArrowRight', 'ArrowDown', 'PageDown', ' ', 'Enter'].includes(k)) { e.preventDefault(); show(index + 1); }
    else if (['ArrowLeft', 'ArrowUp', 'PageUp', 'Backspace'].includes(k)) { e.preventDefault(); show(index - 1); }
    else if (k === 'Home') show(0);
    else if (k === 'End') show(slides.length - 1);
    else if (k === 'n' || k === 'N') document.body.classList.toggle('show-notes');
    else if (k === 'f' || k === 'F') {
      if (document.fullscreenElement) document.exitFullscreen(); else document.documentElement.requestFullscreen?.();
    }
  });

  document.getElementById('prev').addEventListener('click', () => show(index - 1));
  document.getElementById('next').addEventListener('click', () => show(index + 1));

  let touchX = null;
  document.addEventListener('touchstart', (e) => { touchX = e.touches[0].clientX; }, { passive: true });
  document.addEventListener('touchend', (e) => {
    if (touchX === null) return;
    const dx = e.changedTouches[0].clientX - touchX;
    if (Math.abs(dx) > 50) show(index + (dx < 0 ? 1 : -1));
    touchX = null;
  });

  window.addEventListener('resize', fit);
  window.addEventListener('hashchange', () => show(fromHash(), false));

  fit();
  // Show every slide briefly so flow-sized arrows can measure themselves, then start.
  slides.forEach((s) => s.classList.add('measure'));
  customElements.define('x-icon', XIcon);
  customElements.define('x-connector', XConnector);
  slides.forEach((s) => s.classList.remove('measure'));
  show(fromHash(), false);
})();
