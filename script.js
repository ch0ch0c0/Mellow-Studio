(() => {
  const $ = (selector, root = document) => root.querySelector(selector);
  const $$ = (selector, root = document) => [...root.querySelectorAll(selector)];

  // Reveal sections as they enter the viewport.
  const revealObserver = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        revealObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12 });
  $$('.reveal').forEach((el) => revealObserver.observe(el));

  // Pointer-following ambient light.
  const glow = $('.cursor-glow');
  window.addEventListener('pointermove', (event) => {
    glow.style.left = `${event.clientX}px`;
    glow.style.top = `${event.clientY}px`;
  }, { passive: true });

  // Motion accessibility toggle.
  const motionToggle = $('#motionToggle');
  motionToggle.addEventListener('click', () => {
    const isOn = document.body.classList.toggle('motion-off') === false;
    motionToggle.setAttribute('aria-pressed', String(isOn));
    $('#motionLabel').textContent = isOn ? 'MOTION ON' : 'MOTION OFF';
    $('.pulse-dot').style.opacity = isOn ? '1' : '.35';
  });

  // Mobile navigation.
  const menuToggle = $('#menuToggle');
  const nav = $('.nav');
  menuToggle.addEventListener('click', () => {
    const open = nav.classList.toggle('open');
    menuToggle.setAttribute('aria-expanded', String(open));
    menuToggle.textContent = open ? '×' : '☰';
  });
  $$('.nav a').forEach(link => link.addEventListener('click', () => {
    nav.classList.remove('open');
    menuToggle.setAttribute('aria-expanded', 'false');
    menuToggle.textContent = '☰';
  }));

  // Gentle 3D tilt on experiment cards.
  if (matchMedia('(hover: hover) and (pointer: fine)').matches) {
    $$('[data-tilt]').forEach(card => {
      card.addEventListener('pointermove', (event) => {
        const rect = card.getBoundingClientRect();
        const x = (event.clientX - rect.left) / rect.width - .5;
        const y = (event.clientY - rect.top) / rect.height - .5;
        card.style.transform = `perspective(900px) rotateY(${x * 5}deg) rotateX(${-y * 5}deg) translateY(-3px)`;
      });
      card.addEventListener('pointerleave', () => card.style.transform = '');
    });
  }

  // Animated particle field. Pointer proximity gently pushes particles away.
  const canvas = $('#particleCanvas');
  const ctx = canvas.getContext('2d');
  const field = $('#particleField');
  let particles = [];
  let pointer = { x: -1000, y: -1000 };
  let frame = 0;
  const reducedMotion = matchMedia('(prefers-reduced-motion: reduce)').matches;

  function resizeCanvas() {
    const rect = field.getBoundingClientRect();
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    canvas.width = Math.floor(rect.width * dpr);
    canvas.height = Math.floor(rect.height * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    particles = Array.from({ length: Math.max(28, Math.floor(rect.width / 5)) }, () => ({
      x: Math.random() * rect.width, y: Math.random() * rect.height,
      vx: (Math.random() - .5) * .35, vy: (Math.random() - .5) * .35,
      r: Math.random() * 1.7 + .5, phase: Math.random() * Math.PI * 2
    }));
  }
  function drawParticles() {
    const rect = field.getBoundingClientRect();
    ctx.clearRect(0, 0, rect.width, rect.height);
    particles.forEach((p, i) => {
      const dx = p.x - pointer.x, dy = p.y - pointer.y;
      const dist = Math.hypot(dx, dy);
      if (dist < 85 && dist > 0) {
        p.vx += dx / dist * .08;
        p.vy += dy / dist * .08;
      }
      p.vx += (Math.sin(frame * .012 + p.phase) * .003);
      p.vy += (Math.cos(frame * .01 + p.phase) * .003);
      p.vx *= .985; p.vy *= .985;
      p.x += p.vx; p.y += p.vy;
      if (p.x < 0 || p.x > rect.width) p.vx *= -1;
      if (p.y < 0 || p.y > rect.height) p.vy *= -1;
      p.x = Math.max(0, Math.min(rect.width, p.x));
      p.y = Math.max(0, Math.min(rect.height, p.y));
      const alpha = .35 + (Math.sin(frame * .025 + p.phase) + 1) * .25;
      ctx.beginPath(); ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
      ctx.fillStyle = i % 5 === 0 ? `rgba(255,61,189,${alpha})` : `rgba(53,244,255,${alpha})`;
      ctx.fill();
    });
    // Connect nearby points.
    for (let i = 0; i < particles.length; i++) {
      for (let j = i + 1; j < particles.length; j++) {
        const a = particles[i], b = particles[j], d = Math.hypot(a.x - b.x, a.y - b.y);
        if (d < 62) {
          ctx.beginPath(); ctx.moveTo(a.x, a.y); ctx.lineTo(b.x, b.y);
          ctx.strokeStyle = `rgba(114,133,190,${(1 - d / 62) * .22})`;
          ctx.lineWidth = .6; ctx.stroke();
        }
      }
    }
    frame++;
    if (!reducedMotion && !document.body.classList.contains('motion-off')) requestAnimationFrame(drawParticles);
  }
  field.addEventListener('pointermove', event => {
    const rect = field.getBoundingClientRect();
    pointer = { x: event.clientX - rect.left, y: event.clientY - rect.top };
  });
  field.addEventListener('pointerleave', () => pointer = { x: -1000, y: -1000 });
  const resizeObserver = new ResizeObserver(resizeCanvas);
  resizeObserver.observe(field);
  resizeCanvas();
  drawParticles();

  // Restart the particle loop when motion is switched back on.
  motionToggle.addEventListener('click', () => {
    if (!document.body.classList.contains('motion-off') && !reducedMotion) {
      cancelAnimationFrame(frame);
      requestAnimationFrame(drawParticles);
    }
  });
})();