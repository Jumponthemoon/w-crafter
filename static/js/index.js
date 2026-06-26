/* Lightweight snow particle field for the hero background.
   Pure canvas, no dependencies. Respects reduced-motion. */
(function () {
  const canvas = document.getElementById('snow-canvas');
  if (!canvas) return;
  const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  const ctx = canvas.getContext('2d');
  let w, h, flakes;

  function resize() {
    w = canvas.width = window.innerWidth;
    h = canvas.height = window.innerHeight;
    const count = Math.min(140, Math.floor((w * h) / 16000));
    flakes = Array.from({ length: count }, () => spawn());
  }

  function spawn() {
    return {
      x: Math.random() * w,
      y: Math.random() * h,
      r: Math.random() * 2.2 + 0.6,
      vy: Math.random() * 0.7 + 0.25,
      vx: Math.random() * 0.5 - 0.25,
      drift: Math.random() * Math.PI * 2,
      o: Math.random() * 0.32 + 0.12,
    };
  }

  function draw() {
    ctx.clearRect(0, 0, w, h);
    for (const f of flakes) {
      f.drift += 0.01;
      f.y += f.vy;
      f.x += f.vx + Math.sin(f.drift) * 0.3;
      if (f.y > h + 5) { f.y = -5; f.x = Math.random() * w; }
      if (f.x > w + 5) f.x = -5;
      if (f.x < -5) f.x = w + 5;
      ctx.beginPath();
      ctx.arc(f.x, f.y, f.r, 0, Math.PI * 2);
      ctx.fillStyle = 'rgba(110,140,195,' + f.o + ')';
      ctx.fill();
    }
    requestAnimationFrame(draw);
  }

  resize();
  window.addEventListener('resize', resize);
  if (!prefersReduced) draw();
})();

/* Copy BibTeX */
function copyBibtex(btn) {
  const code = document.getElementById('bibtex-code').innerText;
  navigator.clipboard.writeText(code).then(() => {
    const old = btn.innerText;
    btn.innerText = 'Copied ✓';
    setTimeout(() => (btn.innerText = old), 1600);
  });
}

/* Reveal-on-scroll */
(function () {
  const io = new IntersectionObserver((entries) => {
    entries.forEach((e) => {
      if (e.isIntersecting) { e.target.style.opacity = 1; e.target.style.transform = 'none'; io.unobserve(e.target); }
    });
  }, { threshold: 0.08 });
  document.querySelectorAll('[data-reveal]').forEach((el) => {
    el.style.opacity = 0;
    el.style.transform = 'translateY(22px)';
    el.style.transition = 'opacity .7s ease, transform .7s ease';
    io.observe(el);
  });
})();
