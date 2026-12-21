(() => {
  const hero = document.querySelector('.hero');
  const canvas = document.querySelector('#particles');
  const ctx = canvas.getContext('2d');
  if (!ctx) return;

  const reduced = matchMedia('(prefers-reduced-motion: reduce)');
  const pointer = { x: -1000, y: -1000 };
  const tau = 2 * Math.PI;
  let width, height, radius, dots, stars, size, frame, last = 0;
  let visible = true;

  // Read the glyph mask only when the viewport changes. All coordinates stay in CSS pixels.
  function sample(word, center, w, h, step, random) {
    const mask = document.createElement('canvas');
    mask.width = Math.ceil(w) + 4;
    mask.height = Math.ceil(h) + 4;
    const brush = mask.getContext('2d');
    brush.font = '850 160px Unbounded, sans-serif';
    brush.letterSpacing = '1px';
    const bounds = brush.measureText(word);
    brush.translate(2, 2);
    brush.scale(w / (bounds.actualBoundingBoxRight + bounds.actualBoundingBoxLeft),
      h / (bounds.actualBoundingBoxAscent + bounds.actualBoundingBoxDescent));
    brush.fillText(word, bounds.actualBoundingBoxLeft, bounds.actualBoundingBoxAscent);
    const pixels = brush.getImageData(0, 0, mask.width, mask.height).data;
    for (let y = 0; y < h; y += step) {
      for (let x = 0; x < w; x += step) {
        const i = (Math.round(y + 2) * mask.width + Math.round(x + 2)) * 4;
        if (pixels[i + 3] < 110) continue;
        const px = x + (width - w) / 2;
        const py = y + center - h / 2;
        const loose = random() < .064;
        const jitter = loose ? random() ** 3 * h * .86 : step * .22;
        const phase = random() * tau;
        const dot = {
          x: px + (random() - .5) * jitter,
          y: py + (random() - .5) * jitter,
          phase, wave: px * .006 + py * .135 + 1.25 * Math.cos(px * .036), factor: loose ? 3.6 : Math.min(1.28, width / 530),
          size: size * (.65 + random() * .54) * (loose ? .62 : 1),
          dx: (random() - .5) * width * 1.1, dy: (random() - .42) * height * 1.3,
          speed: .7 + random() * .9
        };
        dots[loose ? 0 : Math.floor(random() * 4)].push(dot);
      }
    }
  }

  function layout() {
    width = hero.clientWidth;
    height = hero.clientHeight;
    const dpr = Math.min(devicePixelRatio, 2);
    canvas.width = Math.round(width * dpr);
    canvas.height = Math.round(height * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    let seed = 32;
    const random = () => (seed = seed * 16807 % 2147483647) / 2147483647;
    const stacked = width < 680 || height > width * 1.24;
    const w = width * .894;
    const h = Math.min(height * (stacked ? .147 : .247), w / (stacked ? 5 : 6.32));
    const step = Math.max(stacked ? 1.86 : 2.85, Math.sqrt(w * h / 20500));
    size = step * .55;
    radius = Math.min(124, width * .088);
    dots = [[], [], [], []];
    if (stacked) {
      sample('SHIKHAR', height * .38 - h * .61, w, h, step, random);
      sample('YADAV', height * .38 + h * .61, w * .79, h, step, random);
    } else {
      sample('SHIKHAR', height * .41, w, h, step, random);
    }
    stars = Array.from({length: Math.min(1550, width * height / 1250)}, () => ({
      x: random() * width, y: (.06 + random() * .82) * height,
      phase: random() * tau, size: .38 + random() ** 4 * 1.45
    }));
    render(last);
    hero.classList.add('ready');
    start();
  }

  function render(time) {
    const t = time * .001;
    const fade = reduced.matches ? 0 : Math.min(1, Math.max(0, scrollY / height * 1.82));
    const scatter = fade * fade;
    ctx.clearRect(0, 0, width, height);
    ctx.fillStyle = '#fff';
    for (const star of stars) {
      const pulse = Math.sin(star.phase + t * .65);
      ctx.globalAlpha = (.32 + .22 * pulse) * (1 - fade);
      ctx.fillRect(star.x + 7 * pulse, star.y + 12 * Math.cos(star.phase + t * .45), star.size, star.size);
    }
    dots.forEach((group, i) => {
      ctx.globalAlpha = (.6 + .133 * i) * (1 - .82 * scatter);
      for (const dot of group) {
        const wave = Math.sin(dot.wave + t * 1.65);
        const drift = Math.cos(dot.phase + t * 1.35);
        const energy = dot.factor * size;
        let x = dot.x + (wave + drift * .18) * energy + dot.dx * scatter;
        let y = dot.y + (drift * .24 - wave * .22) * energy + dot.dy * scatter;
        const dx = x - pointer.x, dy = y - pointer.y;
        const distSq = dx * dx + dy * dy;
        if (!reduced.matches && distSq < radius * radius) {
          const force = (1 - Math.sqrt(distSq) / radius) ** 2;
          x += (dx * 2.4 + dot.dx * .085) * force;
          y += (dy * 2.4 + dot.dy * .15) * force;
        }
        const s = dot.size * (1 + .19 * Math.sin(dot.phase + t * dot.speed));
        ctx.fillRect(x, y, s, s);
      }
    });
    ctx.globalAlpha = 1;
  }

  function loop(now) {
    if (!visible || reduced.matches || document.hidden) {
      frame = null;
      return;
    }
    if (now - last >= 1000 / 45 - 1) {
      last = now;
      render(now);
    }
    frame = requestAnimationFrame(loop);
  }
  function start() {
    if (!frame && dots && !reduced.matches && visible) frame = requestAnimationFrame(loop);
  }
  hero.addEventListener('pointermove', event => {
    pointer.x = event.clientX;
    pointer.y = event.clientY + scrollY;
  });
  hero.addEventListener('pointerleave', () => { pointer.x = -1000 });
  new IntersectionObserver(([entry]) => {
    visible = entry.isIntersecting;
    start();
  }).observe(hero);
  document.addEventListener('visibilitychange', start);
  reduced.addEventListener('change', layout);
  document.fonts.load('850 160px Unbounded').catch(() => {}).then(() => {
    new ResizeObserver(layout).observe(hero);
  });
})();
