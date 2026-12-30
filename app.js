(() => {
  const $ = id => document.getElementById(id);
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const fine = matchMedia('(hover:hover) and (pointer:fine)').matches;
  const cats = window.CATEGORIES;

  /* ---------- маленький движок пружин ---------- */
  const S = (x, k, c) => ({ x, v: 0, t: x, k, c });
  const step = (s, dt) => { s.v += (-s.k * (s.x - s.t) - s.c * s.v) * dt; s.x += s.v * dt; };
  const tune = (s, k, c) => { s.k = k; s.c = c; };
  const clamp = (v, a, b) => Math.max(a, Math.min(b, v));
  const comps = [];
  let last = performance.now();
  (function loop(now) {
    const dt = Math.min((now - last) / 1000, 1 / 30); last = now;
    for (let i = 0; i < 4; i++) comps.forEach(c => c.frame(dt / 4));
    comps.forEach(c => c.render());
    requestAnimationFrame(loop);
  })(last);

  /* ---------- заголовок: буквы «набирают вес» ---------- */
  const wave = $('wave');
  const text = wave.textContent.replace(/\u00a0/g, ' ');
  wave.textContent = '';
  const letters = [];
  text.split(' ').forEach((word, wi, arr) => {
    const w = document.createElement('span'); w.className = 'w'; w.setAttribute('aria-hidden', 'true');
    [...word].forEach(ch => {
      const el = document.createElement('span'); el.className = 'ch'; el.textContent = ch; w.appendChild(el);
      letters.push({ el, w: S(300, 260, 22) });
    });
    wave.appendChild(w);
    if (wi < arr.length - 1) wave.appendChild(document.createTextNode(' '));
  });
  if (!reduce) {
    const focus = S(-.2, 150, 22); let hover = false, t = 0;
    wave.addEventListener('pointermove', e => { const r = wave.getBoundingClientRect(); hover = true; focus.t = (e.clientX - r.left) / r.width; });
    wave.addEventListener('pointerleave', () => { hover = false; });
    let centres = [];
    const measure = () => {
      const r = wave.getBoundingClientRect();
      centres = letters.map(l => { const b = l.el.getBoundingClientRect(); return (b.left + b.width / 2 - r.left) / (r.width || 1); });
    };
    addEventListener('resize', measure); document.fonts && document.fonts.ready.then(measure); measure();
    comps.push({
      frame(dt) {
        if (!hover) { t += dt; focus.t = -.06 + 1.12 * (.5 - .5 * Math.cos(t * Math.PI * 2 / 6)); }
        step(focus, dt);
        letters.forEach((l, i) => { const d = (centres[i] - focus.x) / .16; l.w.t = 300 + 440 * Math.exp(-d * d); step(l.w, dt); });
      },
      render() { letters.forEach(l => { l.el.style.fontWeight = clamp(l.w.x, 200, 800).toFixed(0); }); }
    });
  }

  /* ---------- магнитная кнопка (только мышь) ---------- */
  const mag = $('mag'), lbl = $('magLbl');
  if (fine && !reduce) {
    const bx = S(0, 170, 13), by = S(0, 170, 13), lx = S(0, 220, 15), ly = S(0, 220, 15);
    let px = null, py = null; const R = 130;
    addEventListener('pointermove', e => { px = e.clientX; py = e.clientY; });
    document.addEventListener('pointerleave', () => { px = null; });
    comps.push({
      frame(dt) {
        const r = mag.getBoundingClientRect(); const cx = r.left + r.width / 2 - bx.x, cy = r.top + r.height / 2 - by.x;
        let pull = 0, dx = 0, dy = 0;
        if (px !== null) { dx = px - cx; dy = py - cy; const d = Math.hypot(dx, dy); pull = d < R ? 1 - d / R * .35 : 0; }
        bx.t = dx * .32 * pull; by.t = dy * .38 * pull; lx.t = dx * .14 * pull; ly.t = dy * .18 * pull;
        [bx, by, lx, ly].forEach(s => step(s, dt));
      },
      render() {
        mag.style.transform = `translate(${bx.x.toFixed(2)}px,${by.x.toFixed(2)}px)`;
        lbl.style.transform = `translate(${lx.x.toFixed(2)}px,${ly.x.toFixed(2)}px)`;
      }
    });
  }

  /* ---------- вкладки с резиновой «таблеткой» ---------- */
  const tabs = $('tabs'), pill = $('pill');
  const tabEls = cats.map((c, i) => {
    const b = document.createElement('button');
    b.className = 'tab'; b.setAttribute('role', 'tab'); b.textContent = c.title;
    b.addEventListener('click', () => select(i));
    tabs.appendChild(b); return b;
  });
  const L = S(0, 640, 38), R = S(0, 640, 38);
  let active = -1;
  const moveTo = (i, first) => {
    const b = tabEls[i], l = b.offsetLeft, r = l + b.offsetWidth, dir = Math.sign(i - active) || 0;
    // передний край быстрый, задний ленивый — таблетка тянется как резина
    if (dir > 0) { tune(L, 150, 16); tune(R, 640, 38); } else if (dir < 0) { tune(L, 640, 38); tune(R, 150, 16); } else { tune(L, 600, 44); tune(R, 600, 44); }
    if (reduce) { tune(L, 4000, 140); tune(R, 4000, 140); }
    L.t = l; R.t = r;
    if (first) { L.x = l; R.x = r; L.v = R.v = 0; }
  };
  comps.push({
    frame(dt) { step(L, dt); step(R, dt); },
    render() { const l = Math.min(L.x, R.x), w = Math.max(Math.abs(R.x - L.x), 24); pill.style.width = w + 'px'; pill.style.transform = `translateX(${l}px)`; }
  });
  addEventListener('resize', () => active >= 0 && moveTo(active, true));

  /* ---------- список ---------- */
  const list = $('list'), bannerImg = $('bannerImg'), catTitle = $('catTitle');
  const playSvg = '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M7 4.8v14.4a1 1 0 0 0 1.5.86l12-7.2a1 1 0 0 0 0-1.72l-12-7.2A1 1 0 0 0 7 4.8z"/></svg>';
  function select(i) {
    if (i === active) return;
    const first = active < 0;
    moveTo(i, first);
    active = i;
    tabEls.forEach((b, j) => { b.setAttribute('aria-selected', j === i); b.tabIndex = j === i ? 0 : -1; });
    tabEls[i].scrollIntoView({ inline: 'center', block: 'nearest', behavior: first ? 'auto' : 'smooth' });
    const c = cats[i];
    const render = () => {
      bannerImg.src = c.img; bannerImg.style.objectPosition = c.pos || '50% 40%';
      catTitle.textContent = c.title;
      list.innerHTML = '';
      c.videos.forEach((v, k) => {
        const li = document.createElement('li'); li.className = 'item'; li.style.setProperty('--i', k);
        const b = document.createElement('button'); b.className = 'card';
        b.innerHTML = `<span class="play">${playSvg}</span><span class="t"></span>`;
        b.querySelector('.t').textContent = v.title;
        b.addEventListener('click', () => openPlayer(v, b));
        li.appendChild(b); list.appendChild(li);
      });
      bannerImg.classList.remove('out'); catTitle.classList.remove('out');
    };
    if (first || reduce) render();
    else { bannerImg.classList.add('out'); catTitle.classList.add('out'); setTimeout(render, 180); }
  }

  /* ---------- плеер ---------- */
  const sheet = $('sheet'), scrim = $('scrim'), stage = $('stage'), sheetTitle = $('sheetTitle');
  let opener = null;
  function openPlayer(v, from) {
    opener = from;
    sheetTitle.textContent = v.title;
    stage.innerHTML = '';
    if (v.yt) {
      const f = document.createElement('iframe');
      f.src = `https://www.youtube-nocookie.com/embed/${v.yt}?autoplay=1&rel=0&playsinline=1`;
      f.allow = 'autoplay; fullscreen; picture-in-picture'; f.allowFullscreen = true; stage.appendChild(f);
    } else {
      const el = document.createElement('video');
      el.src = v.file; el.controls = true; el.playsInline = true; el.autoplay = true; el.preload = 'auto';
      el.setAttribute('controlslist', 'nodownload'); stage.appendChild(el);
      el.play().catch(() => {});
    }
    sheet.classList.add('on'); scrim.classList.add('on'); sheet.setAttribute('aria-hidden', 'false');
    document.body.classList.add('locked');
    history.pushState({ p: 1 }, '');
    $('close').focus({ preventScroll: true });
  }
  function closePlayer(fromPop) {
    if (!sheet.classList.contains('on')) return;
    sheet.classList.remove('on'); scrim.classList.remove('on'); sheet.setAttribute('aria-hidden', 'true');
    document.body.classList.remove('locked');
    const old = stage.firstChild; if (old && old.pause) old.pause();
    setTimeout(() => { stage.innerHTML = ''; }, 450);
    if (!fromPop && history.state && history.state.p) history.back();
    opener && opener.focus({ preventScroll: true });
  }
  $('close').addEventListener('click', () => closePlayer(false));
  scrim.addEventListener('click', () => closePlayer(false));
  addEventListener('keydown', e => { if (e.key === 'Escape') closePlayer(false); });
  addEventListener('popstate', () => closePlayer(true));

  document.fonts && document.fonts.ready.then(() => active >= 0 && moveTo(active, true));
  select(0);
})();
