{
const $ = (s, r) => (r || document).querySelector(s);
const $$ = (s, r) => Array.from((r || document).querySelectorAll(s));
const DATA = JSON.parse(($('#site-data') || { textContent: '{}' }).textContent);
const reduced = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
const store = { get(k) { try { return sessionStorage.getItem(k); } catch (e) { return null; } }, set(k, v) { try { sessionStorage.setItem(k, v); } catch (e) {} } };

/* ---------- phone navigation ---------- */
const hb = $('.hb'), nv = $('.nv');
if (hb && nv) hb.addEventListener('click', () => { const o = nv.classList.toggle('open'); hb.setAttribute('aria-expanded', o ? 'true' : 'false'); });

/* ---------- open / closed, from the hours in settings ---------- */
const hoursEl = $('[data-open]');
if (hoursEl && DATA.settings) {
  const parts = new Intl.DateTimeFormat('en-US', { timeZone: 'America/New_York', hour: 'numeric', minute: 'numeric', hour12: false }).formatToParts(new Date());
  const h = Number(parts.find((p) => p.type === 'hour').value) % 24, m = Number(parts.find((p) => p.type === 'minute').value);
  const now = h + m / 60, o = DATA.settings.barOpens, c = DATA.settings.barCloses;
  const open = c > o ? (now >= o && now < c) : (now >= o || now < c);
  const word = open ? 'OPEN NOW' : 'CLOSED';
  hoursEl.textContent = '';
  word.split('').forEach((ch, i) => { const t = document.createElement('span'); t.className = 'fl'; t.style.animationDelay = (0.2 + i * 0.03) + 's'; t.style.color = open ? '#E8B43A' : '#F5EEDC'; if (ch === ' ') t.style.background = '#111'; t.textContent = ch === ' ' ? '' : ch; hoursEl.appendChild(t); });
  hoursEl.parentElement.setAttribute('aria-label', (open ? 'Open now. ' : 'Closed right now. ') + 'Kitchen until 10, bar until 2.');
}

/* ---------- split-flap departures board ---------- */
const G = 'linear-gradient(#333 0 48%,#000 48% 52%,#222 52%)', GOLD = 'linear-gradient(#F2C552 0 48%,#8a6a12 48% 52%,#E0AC2E 52%)', RED = 'linear-gradient(#DA3443 0 48%,#7d0f1a 48% 52%,#C8202F 52%)';
const pad = (s, n) => (s + ' '.repeat(n)).slice(0, n);
const today = ['SUN', 'MON', 'TUE', 'WED', 'THU', 'FRI', 'SAT'][new Date().getDay()];
function drawBoard(el, rows) {
  el.textContent = '';
  let prev = null;
  const run = (s, base, ink, bg) => s.split('').forEach((ch, i) => {
    const t = document.createElement('span'); t.className = 'fl';
    t.style.cssText = 'animation-delay:' + (base + i * 0.025).toFixed(2) + 's;color:' + ink + ';background:' + (ch === ' ' ? '#111' : (bg || G));
    t.textContent = ch === ' ' ? '' : ch; el.appendChild(t);
  });
  rows.forEach((r, i) => {
    if (prev && prev !== r.day) { const s = document.createElement('span'); s.style.cssText = 'grid-column:1 / -1;height:2px;background:#5a5a5a;margin:7px 0'; el.appendChild(s); }
    const same = prev === r.day, isToday = r.day === today, b = i * 0.12;
    run(same ? '   ' : r.day, b, isToday ? '#fff' : '#13294B', isToday ? RED : GOLD); run(' ', b, '#fff');
    run(pad(r.flight, 19) + ' ', b + 0.08, '#F5EEDC'); run(pad(r.time, 5) + ' ', b + 0.4, '#E8B43A'); run(pad(r.gate, 8), b + 0.5, '#C9A66B');
    prev = r.day;
  });
  el.setAttribute('aria-label', 'This week: ' + rows.map((r) => r.say).join('. ') + '.');
  let list = el.parentElement.querySelector('.blist');
  if (!list) { list = document.createElement('div'); list.className = 'blist'; list.setAttribute('aria-hidden', 'true'); el.parentElement.appendChild(list); }
  list.textContent = '';
  rows.forEach((r) => { const d = document.createElement('div'), b = document.createElement('b'), s = document.createElement('span'), sm = document.createElement('small'); b.textContent = r.day; if (r.day === today) b.className = 'td'; s.textContent = r.flight.replace('$1 WINGS', '+ $1 WINGS'); sm.textContent = r.time.replace('P', ' PM') + ' · ' + r.gate.charAt(0) + r.gate.slice(1).toLowerCase(); s.appendChild(sm); d.appendChild(b); d.appendChild(s); list.appendChild(d); });
}
$$('[data-board]').forEach((el) => {
  const all = (DATA.events || []).filter((r) => el.dataset.board !== 'home' || r.home);
  drawBoard(el, all);
  const wrap = el.closest('section');
  const btns = $$('[data-filter]', wrap);
  btns.forEach((b) => b.addEventListener('click', () => {
    const f = b.dataset.filter;
    btns.forEach((x) => { const on = x === b; x.setAttribute('aria-pressed', on ? 'true' : 'false'); x.style.background = on ? '#13294B' : 'transparent'; x.style.color = on ? '#F5EEDC' : '#13294B'; });
    drawBoard(el, all.filter((r) => f === 'all' || r.type === f || (f === 'family' && r.family)));
  }));
});

/* ---------- shop: preview / live switch and cart ---------- */
const shop = $('[data-shop]');
if (shop) {
  let live = DATA.settings && DATA.settings.shopMode === 'live', cart = 0;
  const paint = () => {
    $('[data-shop-banner]').textContent = live ? 'Live mode: cart and checkout are on' : 'Preview mode: browse now, buy at the merch wall. Online checkout coming soon.';
    $('[data-cart]').textContent = 'Cargo hold: ' + cart;
    $$('[data-mode]').forEach((b) => { const on = (b.dataset.mode === 'live') === live; b.style.background = on ? '#13294B' : 'transparent'; b.style.color = on ? '#F5EEDC' : '#13294B'; b.setAttribute('aria-pressed', on ? 'true' : 'false'); });
    $$('[data-cta]').forEach((b) => { b.textContent = live ? 'Add to cart' : 'Coming soon'; b.style.background = live ? '#C8202F' : '#E6DCC2'; b.style.color = live ? '#fff' : '#13294B'; });
  };
  $$('[data-mode]').forEach((b) => b.addEventListener('click', () => { live = b.dataset.mode === 'live'; paint(); }));
  $$('[data-cta]').forEach((b) => b.addEventListener('click', () => { if (live) { cart += 1; paint(); } }));
  paint();
}

/* ---------- junior pilots: salute the cadets ---------- */
const cadets = $$('[data-cadet]');
if (cadets.length) {
  const state = cadets.map(() => false);
  const paint = () => {
    cadets.forEach((b, i) => { b.style.background = state[i] ? '#6E1522' : '#0C1B33'; b.firstElementChild.textContent = state[i] ? 'Saluted' : 'Tap to salute'; b.setAttribute('aria-pressed', state[i] ? 'true' : 'false'); });
    const n = state.filter(Boolean).length;
    $('[data-count]').textContent = n + ' of 3 saluted';
    $('[data-if="earned"]').hidden = n < 3;
  };
  cadets.forEach((b, i) => b.addEventListener('click', () => { state[i] = !state[i]; paint(); }));
  paint();
}

/* ---------- forms: check, then confirm (not connected yet) ---------- */
$$('form').forEach((form) => {
  form.addEventListener('submit', (e) => e.preventDefault());
  const btn = $('[data-send]', form); if (!btn) return;
  btn.addEventListener('click', () => {
    let ok = true;
    $$('.err', form).forEach((n) => n.remove());
    $$('[data-required]', form).forEach((inp) => {
      if (!inp.value.trim()) { ok = false; const n = document.createElement('span'); n.className = 'err'; n.textContent = 'Needed so we can confirm: ' + inp.dataset.required; inp.insertAdjacentElement('afterend', n); }
    });
    const done = $('[data-if="sent"]', form);
    if (done) done.hidden = !ok;
    if (!ok) { const first = $('.err', form); if (first) first.previousElementSibling.focus(); }
  });
});

/* ---------- the intro: final approach ---------- */
function intro() {
  const img = (DATA.intro || {});
  const o = document.createElement('div'); o.className = 'intro'; o.setAttribute('role', 'dialog'); o.setAttribute('aria-label', 'Opening sequence');
  o.innerHTML = '<img class="c lay" data-s="0" alt="" src="' + img.cockpit + '"><img class="c lay" data-s="1" alt="" src="' + img.flight + '">' +
    '<div class="lay" data-s="2" style="background:#1D3F73"><div style="position:absolute;left:-10%;top:66%;width:120%;height:40%;background:#13294B;transform:rotate(-7deg)"></div><div style="position:absolute;left:-10%;top:64%;width:120%;height:6px;background:#C9A66B;transform:rotate(-7deg)"></div><img class="pl" alt="" src="' + img.plane + '"><p class="s tg">Middle River’s favorite refueling station</p></div>' +
    '<div class="lay" data-s="3"><img class="c" alt="" src="' + img.runway + '" style="position:absolute;inset:0"><div class="rw"></div></div>' +
    '<div class="bar t"></div><div class="bar b"></div>' +
    '<div class="hud"><div><span class="m">Altitude</span><span class="d alt">0000<small> ft</small></span></div><div><span class="m">Heading</span><span class="d hdg">150°</span></div><div><span class="m sn">Scene 01 of 04</span><span class="d sc">Cockpit</span></div></div>' +
    '<span class="m top">KMTN Martin State · RWY 15/33 · 39°19\'N 076°25\'W</span><button type="button" class="m skip">Skip to landing</button>';
  document.body.appendChild(o); document.documentElement.style.overflow = 'hidden';
  const lay = $$('.lay', o), alt = $('.alt', o), hdg = $('.hdg', o), sn = $('.sn', o), sc = $('.sc', o), pl = $('.pl', o), tg = $('.tg', o), bars = $$('.bar', o), hud = $('.hud', o);
  const cl = (x) => Math.max(0, Math.min(1, x)), lerp = (a, b, p) => a + (b - a) * cl(p);
  const op = (t, a, b, c, d) => cl(Math.min((t - a) / (b - a), (d - t) / (d - c)));
  const names = ['Cockpit', 'Takeoff', 'Over Middle River', 'Final approach'];
  const DUR = 9000; let t0 = 0, raf = 0, done = false;
  const end = () => { if (done) return; done = true; cancelAnimationFrame(raf); store.set('ls-intro', '1'); o.classList.add('out'); document.documentElement.style.overflow = ''; setTimeout(() => o.remove(), 700); };
  $('.skip', o).addEventListener('click', end);
  document.addEventListener('keydown', function esc(e) { if (e.key === 'Escape') { end(); document.removeEventListener('keydown', esc); } });
  const frame = (nowT) => {
    const t = cl((nowT - t0) / DUR) * 100;
    const ops = [op(t, -1, 0, 20, 27), op(t, 20, 27, 44, 51), op(t, 44, 51, 68, 75), cl((t - 68) / 7)];
    lay.forEach((l, i) => { l.style.opacity = ops[i]; });
    lay[0].style.transform = 'scale(' + (1 + 0.1 * cl(t / 27)) + ')'; lay[1].style.transform = 'scale(' + (1 + 0.1 * cl((t - 20) / 31)) + ')';
    pl.style.left = lerp(-25, 105, (t - 44) / 31) + '%'; tg.style.clipPath = 'inset(-20px ' + (100 - 100 * cl((t - 50) / 14)) + '% -20px 0)';
    let a = t < 22 ? 0 : t < 46 ? lerp(0, 2400, (t - 22) / 24) : t < 70 ? lerp(2400, 1800, (t - 46) / 24) : lerp(1800, 21, (t - 70) / 28);
    alt.firstChild.textContent = String(Math.round(a)).padStart(4, '0');
    hdg.textContent = String(Math.round(t < 46 ? 150 : t < 70 ? lerp(150, 330, (t - 46) / 24) : lerp(330, 150, (t - 70) / 20))).padStart(3, '0') + '°';
    const s = t < 23 ? 0 : t < 47 ? 1 : t < 71 ? 2 : 3; sn.textContent = 'Scene 0' + (s + 1) + ' of 04'; sc.textContent = names[s];
    const bh = lerp(9, 0, (t - 90) / 9) + 'vh'; bars.forEach((b) => { b.style.height = bh; }); hud.style.opacity = 1 - cl((t - 92) / 7);
    if (t >= 100) end(); else raf = requestAnimationFrame(frame);
  };
  // hold on the first frame until the pictures are in and the tab is on screen, then start the clock
  const ready = Promise.all($$('img', o).map((im) => im.complete ? 1 : new Promise((res) => { im.onload = im.onerror = res; })));
  const wait = new Promise((res) => setTimeout(res, 4000));
  const go = () => { if (done) return; t0 = performance.now(); raf = requestAnimationFrame(frame); };
  lay[0].style.opacity = 1;
  Promise.race([ready, wait]).then(() => {
    if (document.visibilityState === 'visible') go();
    else document.addEventListener('visibilitychange', function vis() { if (document.visibilityState === 'visible') { document.removeEventListener('visibilitychange', vis); go(); } });
  });
}
if (document.body.dataset.page === 'home') {
  const replay = location.hash === '#replay';
  if (!reduced && DATA.intro && (replay || !store.get('ls-intro'))) intro();
  $$('[data-replay]').forEach((a) => a.addEventListener('click', (e) => { e.preventDefault(); if (!$('.intro')) { window.scrollTo(0, 0); intro(); } }));
}
}
