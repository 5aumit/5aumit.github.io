(function () {
  // Mobile navigation hamburger toggle
  const navToggle = document.getElementById('nav-toggle');
  const navLinks = document.getElementById('nav-links');
  if (navToggle && navLinks) {
    function setNavOpen(open) {
      navToggle.setAttribute('aria-expanded', String(open));
      navLinks.classList.toggle('open', open);
    }
    navToggle.addEventListener('click', (e) => {
      e.stopPropagation();
      setNavOpen(navToggle.getAttribute('aria-expanded') !== 'true');
    });
    navLinks.querySelectorAll('a').forEach((link) => {
      link.addEventListener('click', () => setNavOpen(false));
    });
    document.addEventListener('click', (e) => {
      if (navLinks.classList.contains('open') && !e.target.closest('.site-nav')) {
        setNavOpen(false);
      }
    });
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && navLinks.classList.contains('open')) {
        setNavOpen(false);
        navToggle.focus();
      }
    });
  }

  // Scroll-to-top button
  const scrollTopBtn = document.getElementById('scroll-top-btn');
  if (scrollTopBtn) {
    window.addEventListener('scroll', () => {
      scrollTopBtn.classList.toggle('visible', window.scrollY > 360);
    }, { passive: true });
    scrollTopBtn.addEventListener('click', () => {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  }

  const canvas = document.getElementById('phaser-canvas');
  if (!canvas) return;
  const ctx = canvas.getContext('2d');
  const reducedMotion = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  const prismStops = [
    [200, 90, 50],   // burnt rust #C85A32
    [212, 154, 74],  // dusty ochre #D49A4A
    [155, 107, 158], // muted plum #9B6B9E
    [109, 163, 142]  // faded sage #6DA38E
  ];

  function samplePrism(phase) {
    const p = ((phase % 1) + 1) % 1;
    const scaled = p * prismStops.length;
    const i0 = Math.floor(scaled) % prismStops.length;
    const i1 = (i0 + 1) % prismStops.length;
    const f = scaled - Math.floor(scaled);
    const c0 = prismStops[i0];
    const c1 = prismStops[i1];
    return [
      Math.round(c0[0] + (c1[0] - c0[0]) * f),
      Math.round(c0[1] + (c1[1] - c0[1]) * f),
      Math.round(c0[2] + (c1[2] - c0[2]) * f)
    ];
  }

  const cellW = 14;
  const cellH = 18;
  const glyphs = [' ', '.', '·', ':', '-', '~', '=', '+', '*', '%'];
  let width = 0;
  let height = 0;
  let cols = 0;
  let rows = 0;

  function resize() {
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    width = window.innerWidth;
    height = window.innerHeight;
    canvas.width = width * dpr;
    canvas.height = height * dpr;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    cols = Math.ceil(width / cellW) + 1;
    rows = Math.ceil(height / cellH) + 1;
  }

  const ptr = { x: -999, y: -999, tx: -999, ty: -999, vx: 0, vy: 0, active: false, energy: 0 };
  const ripples = [];

  window.addEventListener('mousemove', (e) => {
    if (ptr.active) {
      ptr.vx = (e.clientX - ptr.tx) * 0.4 + ptr.vx * 0.6;
      ptr.vy = (e.clientY - ptr.ty) * 0.4 + ptr.vy * 0.6;
    }
    ptr.tx = e.clientX;
    ptr.ty = e.clientY;
    ptr.active = true;
    ptr.energy = Math.min(1, ptr.energy + 0.22);
  }, { passive: true });

  window.addEventListener('mouseleave', () => { ptr.active = false; });

  window.addEventListener('click', (e) => {
    if (e.target.closest('a, button')) return;
    ripples.push({ x: e.clientX, y: e.clientY, age: 0 });
    if (ripples.length > 4) ripples.shift();
  });

  let time = 1.4;

  function draw(t) {
    if (!width || !height) return;
    ctx.clearRect(0, 0, width, height);
    ctx.font = '12px "JetBrains Mono", ui-monospace, SFMono-Regular, Menlo, monospace';
    ctx.textBaseline = 'middle';
    ctx.textAlign = 'center';

    if (ptr.active) {
      if (ptr.x < -500) { ptr.x = ptr.tx; ptr.y = ptr.ty; }
      ptr.x += (ptr.tx - ptr.x) * 0.16;
      ptr.y += (ptr.ty - ptr.y) * 0.16;
    } else {
      ptr.energy *= 0.95;
      ptr.vx *= 0.9;
      ptr.vy *= 0.9;
    }

    const c1x = width * 0.22 + Math.sin(t * 0.35) * 110;
    const c1y = height * 0.30 + Math.cos(t * 0.28) * 75;
    const c2x = width * 0.80 + Math.cos(t * 0.31) * 105;
    const c2y = height * 0.70 + Math.sin(t * 0.24) * 80;

    for (let r = 0; r < rows; r++) {
      const py = r * cellH + cellH * 0.5;
      for (let c = 0; c < cols; c++) {
        const px = c * cellW + cellW * 0.5;
        let wx = px;
        let wy = py;
        let reactive = 0;

        if (ptr.energy > 0.02) {
          const dx = px - ptr.x;
          const dy = py - ptr.y;
          const dist = Math.sqrt(dx * dx + dy * dy);
          if (dist < 240) {
            const falloff = Math.exp(-(dist * dist) / (2 * 88 * 88)) * ptr.energy;
            const bend = falloff * 40;
            if (dist > 1) {
              wx += (dx / dist) * bend - ptr.vx * falloff * 1.3;
              wy += (dy / dist) * bend - ptr.vy * falloff * 1.3;
            }
            reactive = Math.max(reactive, falloff);
          }
        }

        for (let k = 0; k < ripples.length; k++) {
          const rp = ripples[k];
          const dx = px - rp.x;
          const dy = py - rp.y;
          const dist = Math.sqrt(dx * dx + dy * dy);
          const radius = rp.age * 210;
          const band = Math.exp(-Math.pow((dist - radius) / 34, 2));
          const fade = Math.max(0, 1 - rp.age / 2.2);
          const boost = band * fade;
          if (boost > 0.01 && dist > 1) {
            wy += Math.sin(dist * 0.11 - t * 4) * boost * 16;
            reactive = Math.max(reactive, boost);
          }
        }

        const d1 = Math.hypot(wx - c1x, wy - c1y);
        const d2 = Math.hypot(wx - c2x, wy - c2y);
        const m = (Math.sin(d1 * 0.055 - t * 1.1) + Math.sin(d2 * 0.055 - t * 0.9)) * 0.5;
        const field = Math.pow(Math.max(0, m), 1.55);
        const colorPhase = (d1 - d2) * 0.0018 + t * 0.05;

        const intensity = Math.min(1, field * 0.85 + reactive * 0.55);
        const idx = Math.min(glyphs.length - 1, Math.floor(intensity * glyphs.length));
        const ch = glyphs[idx];
        if (ch === ' ') continue;

        const prismStrength = Math.min(1, reactive * 1.15 + Math.max(0, field - 0.52) * 0.95);
        const [pr, pg, pb] = samplePrism(colorPhase);
        const ar = 152, ag = 152, ab = 162;
        const rr = Math.round(ar + (pr - ar) * prismStrength);
        const gg = Math.round(ag + (pg - ag) * prismStrength);
        const bb = Math.round(ab + (pb - ab) * prismStrength);

        const alpha = 0.055 + field * 0.25 + reactive * 0.5;
        ctx.fillStyle = 'rgba(' + rr + ',' + gg + ',' + bb + ',' + Math.min(0.84, alpha).toFixed(3) + ')';
        ctx.fillText(ch, px, py);
      }
    }
  }

  resize();
  draw(time);
  window.addEventListener('resize', () => { resize(); draw(time); });

  if (!reducedMotion) {
    let last = 0;
    function loop(now) {
      if (now - last > 33) {
        const dt = Math.min(0.05, (now - last) / 1000);
        last = now;
        time += dt * 0.9;
        for (let i = ripples.length - 1; i >= 0; i--) {
          ripples[i].age += dt;
          if (ripples[i].age > 2.2) ripples.splice(i, 1);
        }
        draw(time);
      }
      requestAnimationFrame(loop);
    }
    requestAnimationFrame(loop);
  }
})();
