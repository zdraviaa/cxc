// ============================================
// CUSTOM CURSOR (dot + flower ring)
// ============================================
(function initCursor() {
  const isFinePointer = window.matchMedia('(hover: hover) and (pointer: fine)').matches;
  if (!isFinePointer) return;

  const dot = document.createElement('div');
  dot.className = 'cursor-dot';
  const ring = document.createElement('div');
  ring.className = 'cursor-ring';
  ring.innerHTML = `
    <svg viewBox="0 0 64 64" fill="none">
      <g>
        <ellipse cx="32" cy="14" rx="9" ry="14" fill="var(--sun)" opacity="0.9"/>
        <ellipse cx="32" cy="50" rx="9" ry="14" fill="var(--sun)" opacity="0.9"/>
        <ellipse cx="14" cy="32" rx="14" ry="9" fill="var(--sun)" opacity="0.9"/>
        <ellipse cx="50" cy="32" rx="14" ry="9" fill="var(--sun)" opacity="0.9"/>
        <ellipse cx="19" cy="19" rx="9" ry="13" fill="var(--sun)" opacity="0.75" transform="rotate(45 19 19)"/>
        <ellipse cx="45" cy="19" rx="9" ry="13" fill="var(--sun)" opacity="0.75" transform="rotate(-45 45 19)"/>
        <ellipse cx="19" cy="45" rx="9" ry="13" fill="var(--sun)" opacity="0.75" transform="rotate(-45 19 45)"/>
        <ellipse cx="45" cy="45" rx="9" ry="13" fill="var(--sun)" opacity="0.75" transform="rotate(45 45 45)"/>
        <circle cx="32" cy="32" r="7" fill="var(--ink)"/>
      </g>
    </svg>
    <span class="cursor-ring__label">VIEW</span>
  `;
  document.body.appendChild(dot);
  document.body.appendChild(ring);

  let mouseX = 0, mouseY = 0, ringX = 0, ringY = 0;

  window.addEventListener('mousemove', (e) => {
    mouseX = e.clientX;
    mouseY = e.clientY;
    dot.style.transform = `translate(${mouseX}px, ${mouseY}px) translate(-50%, -50%)`;
  });

  function animateRing() {
    ringX += (mouseX - ringX) * 0.18;
    ringY += (mouseY - ringY) * 0.18;
    ring.style.transform = `translate(${ringX}px, ${ringY}px) translate(-50%, -50%)`;
    requestAnimationFrame(animateRing);
  }
  animateRing();

  document.querySelectorAll('[data-cursor="view"]').forEach((el) => {
    el.addEventListener('mouseenter', () => ring.classList.add('is-active'));
    el.addEventListener('mouseleave', () => ring.classList.remove('is-active'));
  });
})();

// ============================================
// NAV RAIL: scroll-spy + progress line
// ============================================
(function initNav() {
  const progressEl = document.querySelector('.nav-rail__progress span');
  const links = document.querySelectorAll('.nav-rail__link[data-section]');
  const sections = Array.from(links)
    .map((link) => document.getElementById(link.dataset.section))
    .filter(Boolean);

  function onScroll() {
    const scrollTop = window.scrollY;
    const docHeight = document.documentElement.scrollHeight - window.innerHeight;
    const progress = docHeight > 0 ? (scrollTop / docHeight) * 100 : 0;
    if (progressEl) progressEl.style.setProperty('--progress', progress + '%');
    if (progressEl) progressEl.style.height = progress + '%';

    let current = sections[0];
    sections.forEach((section) => {
      if (scrollTop >= section.offsetTop - window.innerHeight * 0.5) {
        current = section;
      }
    });
    links.forEach((link) => {
      link.setAttribute('aria-current', link.dataset.section === current?.id ? 'true' : 'false');
    });
  }

  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();
})();
