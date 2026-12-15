{
const $ = (s, r) => (r || document).querySelector(s);
const $$ = (s, r) => Array.from((r || document).querySelectorAll(s));
const DATA = JSON.parse(($('#site-data') || { textContent: '{}' }).textContent);
const reduced = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
const store = { get(k) { try { if (sessionStorage.getItem(k)) return '1'; const t = Number(localStorage.getItem(k)); return t && Date.now() - t < 30 * 864e5 ? '1' : null; } catch (e) { return null; } }, set(k, v) { try { sessionStorage.setItem(k, v); localStorage.setItem(k, String(Date.now())); } catch (e) {} } };

/* ---------- phone navigation ---------- */
const hb = $('.hb'), nv = $('.nv');
if (hb && nv) hb.addEventListener('click', () => { const o = nv.classList.toggle('open'); hb.setAttribute('aria-expanded', o ? 'true' : 'false'); });
if (hb && nv) document.addEventListener('keydown', (e) => { if (e.key === 'Escape' && nv.classList.contains('open')) { nv.classList.remove('open'); hb.setAttribute('aria-expanded', 'false'); hb.focus(); } });

/* ---------- open / closed, from the hours in settings ---------- */
const DAYS = ['sun', 'mon', 'tue', 'wed', 'thu', 'fri', 'sat'];
function paintHours() {
  const hoursEl = $('[data-open]'), S = DATA.settings;
  if (!hoursEl || !S) return;
  const parts = new Intl.DateTimeFormat('en-US', { timeZone: 'America/New_York', weekday: 'short', hour: 'numeric', minute: 'numeric', hour12: false }).formatToParts(new Date());
  const get = (t) => (parts.find((p) => p.type === t) || {}).value || '';
  const h = Number(get('hour')) % 24, m = Number(get('minute')), wd = get('weekday').slice(0, 3).toLowerCase();
  const now = h + m / 60, c = S.barCloses, o = S.opens && S.opens[wd] != null ? S.opens[wd] : S.barOpens;
  let open = c > o ? (now >= o && now < c) : (now >= o || now < c);
  const shut = closureOn(dayStart());
  if (shut && (shut.from == null || now >= shut.from)) open = false;
  const word = open ? 'OPEN NOW' : 'CLOSED';
  hoursEl.textContent = '';
  word.split('').forEach((ch, i) => { const t = document.createElement('span'); t.className = 'fl'; t.style.animationDelay = (0.2 + i * 0.03) + 's'; t.style.color = open ? '#E8B43A' : '#F5EEDC'; if (ch === ' ') t.style.background = '#111'; t.textContent = ch === ' ' ? '' : ch; hoursEl.appendChild(t); });
  hoursEl.parentElement.setAttribute('aria-label', (open ? 'Open now. ' : 'Closed right now. ') + 'Kitchen until 10, bar until 2.');
}

/* ---------- split-flap departures board ---------- */
const G = 'linear-gradient(#333 0 48%,#000 48% 52%,#222 52%)', GOLD = 'linear-gradient(#F2C552 0 48%,#8a6a12 48% 52%,#E0AC2E 52%)', RED = 'linear-gradient(#DA3443 0 48%,#7d0f1a 48% 52%,#C8202F 52%)';
const pad = (s, n) => (s + ' '.repeat(n)).slice(0, n);
const gateName = (g) => String(g).split(' ').map((w) => (w.length <= 2 ? w : w.charAt(0) + w.slice(1).toLowerCase())).join(' ');
function drawBoard(el, rows) {
  el.textContent = '';
  let prev = null;
  const run = (s, base, ink, bg) => s.split('').forEach((ch, i) => {
    const t = document.createElement('span'); t.className = 'fl';
    t.style.cssText = 'animation-delay:' + (base + i * 0.025).toFixed(2) + 's;color:' + ink + ';background:' + (ch === ' ' ? '#111' : (bg || G));
    t.textContent = ch === ' ' ? '' : ch; el.appendChild(t);
  });
  rows.forEach((r, i) => {
    if (prev && prev !== r.when) { const s = document.createElement('span'); s.style.cssText = 'grid-column:1 / -1;height:2px;background:#5a5a5a;margin:7px 0'; el.appendChild(s); }
    const same = prev === r.when, b = i * 0.12;
    run(same ? '   ' : r.day, b, r.today ? '#fff' : '#13294B', r.today ? RED : GOLD); run(' ', b, '#fff');
    run(pad(same ? '' : r.when, 5) + ' ', b + 0.04, '#E8B43A');
    run(pad(r.flight, 17) + ' ', b + 0.08, '#F5EEDC'); run(pad(r.time, 5) + ' ', b + 0.4, '#E8B43A'); run(pad(r.gate, 8), b + 0.5, '#C9A66B');
    prev = r.when;
  });
  el.setAttribute('aria-label', 'Flight schedule: ' + rows.map((r) => r.when + ', ' + r.say).join('. ') + '.');
  let list = el.parentElement.querySelector('.blist');
  if (!list) { list = document.createElement('div'); list.className = 'blist'; el.parentElement.appendChild(list); }
  list.textContent = '';
  rows.forEach((r) => { const d = document.createElement('div'), b = document.createElement('b'), s = document.createElement('span'), sm = document.createElement('small'); b.textContent = r.day; if (r.today) b.className = 'td'; s.textContent = r.flight.replace('$1 WINGS', '+ $1 WINGS'); sm.textContent = r.when + ' · ' + r.time.replace('P', ' PM').replace('AM', ' AM') + ' · ' + gateName(r.gate); s.appendChild(sm); d.appendChild(b); d.appendChild(s); list.appendChild(d); });
}
/* each recurring night on its next date, plus dated one-offs in the next three weeks, in date order */
function upcoming(events) {
  const today = dayStart(), out = [];
  events.forEach((e, i) => {
    let d;
    if (e.date) { d = ymd(e.date); if (!d || d < today || d - today > 21 * 864e5) return; }
    else { const want = DAYS.indexOf(String(e.day).slice(0, 3).toLowerCase()); if (want < 0) return; d = new Date(today); d.setDate(today.getDate() + ((want - today.getDay() + 7) % 7)); }
    const shut = closureOn(d);
    if (shut && (shut.from == null || (hourOf(e.time) != null && hourOf(e.time) >= shut.from))) return;
    out.push(Object.assign({}, e, { day: DAYS[d.getDay()].toUpperCase(), when: (d.getMonth() + 1) + '/' + d.getDate(), today: +d === +today, _t: +d, _i: i }));
  });
  return out.sort((a, b) => a._t - b._t || a._i - b._i);
}
function setupBoards() {
  $$('[data-board]').forEach((el) => {
    el._rows = upcoming((DATA.events || []).filter((r) => el.dataset.board !== 'home' || r.home));
    drawBoard(el, el._rows);
    if (el.dataset.ready) return;
    el.dataset.ready = '1';
    const btns = $$('[data-filter]', el.closest('section'));
    btns.forEach((b) => b.addEventListener('click', () => {
      const f = b.dataset.filter;
      btns.forEach((x) => { const on = x === b; x.setAttribute('aria-pressed', on ? 'true' : 'false'); x.style.background = on ? '#13294B' : 'transparent'; x.style.color = on ? '#F5EEDC' : '#13294B'; });
      drawBoard(el, el._rows.filter((r) => f === 'all' || r.type === f || (f === 'family' && r.family)));
    }));
  });
}

/* ---------- content from site/data: staff edit those files, never the HTML ---------- */
const esc = (t) => String(t == null ? '' : t).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const ymd = (str) => { const p = String(str || '').split('-').map(Number); return p.length === 3 ? new Date(p[0], p[1] - 1, p[2]) : null; };
/* today's date in Maryland, so every visitor sees the same day roll over */
const dayStart = () => { const p = new Intl.DateTimeFormat('en-US', { timeZone: 'America/New_York', year: 'numeric', month: 'numeric', day: 'numeric' }).formatToParts(new Date()); const g = (t) => Number((p.find((x) => x.type === t) || {}).value); return new Date(g('year'), g('month') - 1, g('day')); };
const hourOf = (t) => { const m = String(t || '').match(/^(\d{1,2})(?::(\d{2}))?\s*(A|P)/i); if (!m) return null; let h = Number(m[1]) % 12; if (m[3].toUpperCase() === 'P') h += 12; return h + (Number(m[2] || 0) / 60); };
const closureOn = (d) => ((DATA.settings && DATA.settings.closures) || []).find((c) => { const x = ymd(c.date); return x && +x === +d; });
const LINE = 'border-bottom: 1px solid rgba(19,41,75,.4)';
const flaps = (txt, size) => '<span style="display: flex; gap: 3px">' + String(txt).split('').map((ch) => '<span class="fl" style="' + (size ? 'width: var(--fw, 40px); height: var(--fh, 60px); font-size: var(--ff, 44px); ' : '') + 'color: #E8B43A">' + esc(ch) + '</span>').join('') + '</span>';

function renderMenu() {
  const M = DATA.menu;
  if (!M) return;
  $$('[data-menu]').forEach((el) => {
    const rows = M[el.dataset.menu] || [];
    el.innerHTML = rows.map((r) => r.heading
      ? '<div style="grid-column: 1 / -1; padding: 30px 0 6px"><h3 class="st" style="font-size: 20px; color: #8A1C28">' + esc(r.heading) + '</h3>' + (r.note ? '<p style="font-size: 16px; margin-top: 6px">' + esc(r.note) + '</p>' : '') + '</div>'
      : '<div style="padding: 14px 0; ' + LINE + '"><div style="display: flex; align-items: baseline; justify-content: space-between; gap: 16px"><h3 class="d" style="font-size: 27px">' + esc(r.name) + '</h3><span class="h" style="font-size: 27px; color: #C8202F; text-align: right">' + esc(r.price) + '</span></div>' + (r.description ? '<p style="font-size: 16px">' + esc(r.description) + '</p>' : '') + '</div>').join('');
  });
  $$('[data-menu-note]').forEach((el) => { const t = M[el.dataset.menuNote + '_note']; if (t) el.textContent = t; });
}

function findItem(name) {
  const M = DATA.menu || {};
  for (const k of Object.keys(M)) if (Array.isArray(M[k])) { const hit = M[k].find((r) => r.name === name); if (hit) return hit; }
  return null;
}
function renderPrices() {
  $$('[data-price-of]').forEach((el) => {
    const it = findItem(el.dataset.priceOf);
    if (!it) return;
    const first = String(it.price).match(/\$\d+/);
    el.textContent = el.hasAttribute('data-price-from') && first ? 'From ' + first[0] : it.price;
  });
}

function renderSpecials() {
  const S = DATA.specials;
  if (!S) return;
  const start = ymd(S.week_of), stale = !start || dayStart() - start > 9 * 864e5;
  const items = S.items || [], feat = items.find((i) => i.featured) || items[0], rest = items.filter((i) => i !== feat);
  const phone = (DATA.settings && DATA.settings.phone) || '';
  $$('[data-specials="week"]').forEach((el) => {
    el.textContent = stale ? 'New specials land every Thursday' : 'Week of ' + start.toLocaleDateString('en-US', { month: 'long', day: 'numeric' }) + ' · new every Thursday';
  });
  $$('[data-specials="list"]').forEach((el) => {
    const home = el.dataset.size === 'home';
    if (stale) { el.innerHTML = '<p style="padding: 14px 0">This week’s specials are on their way. Call ' + esc(phone) + ' to hear them.</p>'; return; }
    el.innerHTML = rest.map((r, i) => home
      ? '<div style="display: flex; align-items: baseline; justify-content: space-between; gap: 16px; padding: 10px 0; border-top: 1px solid rgba(19,41,75,.4)' + (i === rest.length - 1 ? '; ' + LINE : '') + '"><span class="d" style="font-size: 26px">' + esc(r.name) + '</span><span class="h" style="font-size: 28px; color: #C8202F">' + esc(r.price) + '</span></div>'
      : '<div style="padding: 14px 0; ' + LINE + '"><div style="display: flex; align-items: baseline; justify-content: space-between; gap: 16px"><h3 class="d" style="font-size: 30px">' + esc(r.name) + '</h3><span class="h" style="font-size: 32px; color: #C8202F">' + esc(r.price) + '</span></div><p style="font-size: 16px">' + esc(r.description) + '</p></div>').join('');
  });
  $$('[data-specials="feature"]').forEach((el) => {
    if (stale || !feat) { el.innerHTML = ''; return; }
    const pic = feat.photo
      ? '<div style="height: 330px; margin-top: 44px"><img class="c" src="' + esc(feat.photo) + '" alt="' + esc(feat.name) + '"></div>'
      : '<div style="height: 28px"></div>';
    el.innerHTML = pic + '<div style="display: flex; align-items: baseline; justify-content: space-between; gap: 16px; margin-top: 16px"><h3 class="h" style="font-size: clamp(40px, 4.4vw, 52px)">' + esc(feat.name) + '</h3><span class="h" style="font-size: 60px; color: #C8202F">' + esc(feat.price) + '</span></div><p style="font-size: 18px">' + esc(feat.description) + '</p>';
  });
  $$('[data-specials="dessert"]').forEach((el) => { el.textContent = stale || !S.dessert ? '' : 'Dessert: ' + S.dessert; });
}

const dealPrice = (p) => (String(p) === '241' ? '2FOR1' : p);
function renderDeals() {
  const D = DATA.deals;
  if (!Array.isArray(D)) return;
  $$('[data-deals]').forEach((el) => {
    const home = el.dataset.deals === 'home';
    el.innerHTML = D.map((r, i) => home
      ? '<div class="dl"' + (i === D.length - 1 ? ' style="border-bottom: 1px solid #2A4270"' : '') + '><span class="lb dl-d">' + esc(r.day) + '</span><span class="dl-t"><span class="d">' + esc(r.item) + '</span>' + (r.extra ? '<small>' + esc(r.extra) + '</small>' : '') + '</span>' + flaps(dealPrice(r.price), true) + '</div>'
      : '<div style="display: flex; align-items: center; justify-content: space-between; gap: 12px; border-top: 1px solid #2A4270; padding-top: 12px"><span><span class="lb" style="font-size: 15px; color: #C9A66B">' + esc(r.day + ' · ' + r.name) + '</span><span class="d" style="display: block; font-size: 26px">' + esc(r.item) + '</span></span>' + flaps(dealPrice(r.price)) + '</div>').join('');
  });
}

function renderTonight() {
  const el = $('[data-tonight]'), E = DATA.events || [];
  if (!el || !E.length) return;
  const names = { SUN: 'Sunday', MON: 'Monday', TUE: 'Tuesday', WED: 'Wednesday', THU: 'Thursday', FRI: 'Friday', SAT: 'Saturday' };
  const t = dayStart().getDay(), U = upcoming(E);
  if (!U.length) return;
  const first = U[0], rows = U.filter((r) => r._t === first._t);
  const shutToday = closureOn(dayStart());
    const deal = (DATA.deals || []).find((r) => r.day.toUpperCase() === DAYS[t].toUpperCase());
  el.innerHTML = (shutToday ? '<span class="lb" style="font-size: 15px; color: #C8202F">Today</span><span class="d" style="font-size: 26px; margin-bottom: 14px">' + esc(shutToday.note) + '</span>' : '') + rows.map((r, i) => '<h3 class="h" style="font-size: 40px' + (i ? '; margin-top: 10px' : '') + '">' + (i ? '' : (first.today ? 'Tonight: ' : 'Next: ')) + esc(r.flight.charAt(0) + r.flight.slice(1).toLowerCase()) + '</h3><span>' + esc((i ? '' : names[first.day] + ' ' + first.when + ' · ') + r.time.replace('P', ' PM').replace('AM', ' AM') + ' · ' + gateName(r.gate)) + '</span>').join('') +
    (function () {
      const txt = deal ? deal.name + ': ' + deal.item + ' ' + deal.price.replace('241', '2 for 1') : (t >= 1 && t <= 5 ? 'Happy hour, 11 to 6' : '');
      return txt ? '<span class="d" style="font-size: 28px; margin-top: 22px">Today’s deal: ' + esc(txt) + '</span>' : '';
    }()) +
    '<a class="b r" href="happenings.html" style="align-self: flex-start; margin-top: auto">See all events</a>';
}

function renderHoliday() {
  const H = DATA.holiday;
  $$('[data-holiday]').forEach((el) => {
    const until = H && ymd(H.until);
    if (!H || !until || dayStart() > until) { el.hidden = true; return; }
    el.hidden = false;
    const today = dayStart();
    const dates = (H.dates || []).filter((d) => { const x = ymd(d.date); return x && x >= today; });
    const drinks = (H.cocktails || []).map((c) => '<div style="padding: 14px 0; border-bottom: 1px solid #2A4270"><h4 class="d" style="font-size: 27px">' + esc(c.name) + '</h4><p style="font-size: 16px; color: #E9DFC6">' + esc(c.description) + '</p></div>').join('');
    if (el.dataset.holiday === 'cocktails') { el.innerHTML = '<h3 class="lb" style="grid-column: 1 / -1; font-size: 18px; color: #C9A66B; margin-bottom: 4px">Holiday cocktails, through ' + esc(until.toLocaleDateString('en-US', { month: 'long', day: 'numeric' })) + '</h3>' + drinks; return; }
    const slot = $('[data-holiday-body]', el);
    if (!slot) return;
    slot.innerHTML =
      '<div style="flex: 1.2 1 340px; min-width: 0"><h3 class="d" style="font-size: 30px; color: #E8B43A">Christmas cocktails</h3><div>' + drinks + '</div></div>' +
      (dates.length ? '<div style="flex: 1 1 280px; min-width: 0"><h3 class="d" style="font-size: 30px; color: #E8B43A">On the calendar</h3><div>' + dates.map((d) => '<div style="display: flex; gap: 16px; padding: 14px 0; border-bottom: 1px solid #2A4270"><span class="lb" style="flex: 0 0 92px; font-size: 15px; color: #C9A66B; padding-top: 4px">' + esc(d.label) + '</span><span style="font-size: 17px">' + esc(d.what) + '</span></div>').join('') + '</div></div>' : '');
    const img = $('[data-holiday-photo]', el);
    if (img && H.photo) { img.src = H.photo; img.alt = H.photo_alt || ''; }
  });
}

function renderReviews() {
  const R = DATA.reviews, el = $('[data-reviews]');
  if (!el || !R || !R.rating || !(R.quotes || []).length) return;
  el.hidden = false;
  $('[data-reviews-rating]', el).textContent = Number(R.rating).toFixed(1);
  $('[data-reviews-count]', el).textContent = 'out of 5, from ' + R.count + ' Google reviews';
  $('[data-reviews-topics]', el).textContent = (R.topics || []).length ? 'Mentioned most: ' + R.topics.join(', ') + '.' : '';
  $('[data-reviews-link]', el).href = R.url;
  $('[data-reviews-quotes]', el).innerHTML = R.quotes.map((q) => '<blockquote><p>“' + esc(q.text) + '”</p><cite>' + esc(q.name) + ' · Google review</cite></blockquote>').join('');
}

/* ---------- home redesign, 15 Dec 2026 ---------- */
/* placeholder photos (site/_mock-ph, not published) show only on this computer, never on the live site */
const LOCAL = /^(localhost|127\.0\.0\.1|\[::1\])$/.test(location.hostname);
const pick = (o, k, pk) => (o && o[k]) || (LOCAL && o && o[pk]) || '';
const isPh = (o, k) => !(o && o[k]);
const mkTag = '<span class="mk">Placeholder photo</span>';
if (LOCAL) $$('img[data-ph]').forEach((im) => { im.src = im.dataset.ph; if (im.dataset.phAlt) im.alt = im.dataset.phAlt; });
const nowHour = () => { const p = new Intl.DateTimeFormat('en-US', { timeZone: 'America/New_York', hour: 'numeric', minute: 'numeric', hour12: false }).formatToParts(new Date()); const g = (t) => Number((p.find((x) => x.type === t) || {}).value); return (g('hour') % 24) + g('minute') / 60; };
const ampm = (h) => (h % 12 || 12) + (h >= 12 && h < 24 ? ' PM' : ' AM');
const normT = (t) => String(t).replace(':00', '').replace(/(\d)P$/, '$1PM').replace(/(\d)A$/, '$1AM');
const DAYNAME = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];

function paintOpenDot() {
  const el = $('[data-opn]'), S = DATA.settings;
  if (!el || !S) return;
  const today = dayStart(), wd = today.getDay(), h = nowHour(), o = (S.opens || {})[DAYS[wd]] ?? 11, c = S.barCloses, k = S.kitchenCloses;
  const y = new Date(today); y.setDate(y.getDate() - 1);
  const shut = closureOn(today), shutY = closureOn(y);
  let open;
  if (h < c) open = !(shutY && shutY.from == null) && !(shutY && shutY.from != null);
  else open = h >= o && !(shut && (shut.from == null || h >= shut.from));
  let txt;
  if (open) txt = 'Open now · ' + (h >= o && h < k && !(shut && shut.from != null && k > shut.from) ? 'Kitchen until ' + ampm(k) + ' · ' : '') + 'Bar until ' + (shut && shut.from != null && h >= o ? ampm(shut.from) : ampm(c));
  else {
    if (h < o && !shut) txt = 'Closed now · Opens ' + ampm(o);
    else { let k2 = 1, d = new Date(today); for (; k2 < 8; k2++) { d = new Date(today); d.setDate(d.getDate() + k2); const z = closureOn(d); if (!(z && z.from == null)) break; } txt = 'Closed now · Opens ' + (k2 === 1 ? 'tomorrow' : DAYNAME[d.getDay()]) + ' at ' + ampm((S.opens || {})[DAYS[d.getDay()]] ?? 11); }
  }
  el.classList.toggle('cl', !open);
  $('span', el).textContent = txt;
}

function renderRate() {
  const R = DATA.reviews, el = $('[data-rate]');
  if (!el || !R || !R.rating) return;
  $('[data-rate-n]', el).textContent = Number(R.rating).toFixed(1);
  $('[data-rate-c]', el).textContent = R.count + ' Google reviews';
  const clip = $('[data-rate-clip]', el); if (clip) { const r = Math.max(0, Math.min(5, Number(R.rating))); clip.setAttribute('width', String(Math.floor(r) * 23 + (r - Math.floor(r)) * 20)); }
  if (R.url) el.href = R.url;
  el.setAttribute('aria-label', 'Rated ' + Number(R.rating).toFixed(1) + ' out of 5 from ' + R.count + ' Google reviews');
}

function renderSpecialsCard() {
  const S = DATA.specials, F = $('[data-sp-feature]');
  if (!S || !F) return;
  const start = ymd(S.week_of), stale = !start || dayStart() - start > 9 * 864e5;
  const items = S.items || [], feat = items.find((i) => i.featured) || items[0], rest = items.filter((i) => i !== feat);
  const phone = (DATA.settings && DATA.settings.phone) || '';
  $('[data-sp-week]').textContent = stale ? 'New specials land every Thursday' : 'Week of ' + start.toLocaleDateString('en-US', { month: 'long', day: 'numeric' }) + ' · new every Thursday';
  const L = $('[data-sp-list]'), DS = $('[data-sp-dessert]');
  if (stale || !feat) { F.innerHTML = '<p style="font-size: 18px">This week’s specials are on their way. Call ' + esc(phone) + ' to hear them.</p>'; L.innerHTML = ''; DS.hidden = true; return; }
  const fp = pick(feat, 'photo', 'placeholder');
  F.innerHTML = (fp ? '<div class="ph">' + (isPh(feat, 'photo') ? mkTag : '') + '<img src="' + esc(fp) + '" alt="' + esc(feat.name) + '"></div>' : '') +
    '<div class="nmrow" style="margin-top:16px"><h3 class="d">' + esc(feat.name) + '</h3><span class="pr">' + esc(feat.price) + '</span></div><p>' + esc(feat.description) + '</p>';
  L.innerHTML = rest.map((r) => '<div class="sp-it"><div class="nmrow"><h3 class="d">' + esc(r.name) + '</h3><span class="pr">' + esc(r.price) + '</span></div><p>' + esc(r.description) + '</p></div>').join('');
  if (S.dessert) {
    const dp = pick(S, 'dessert_photo', 'dessert_placeholder');
    DS.hidden = false;
    DS.style.gridTemplateColumns = dp ? '' : 'minmax(0,1fr)';
    DS.innerHTML = (dp ? '<div class="ph">' + (isPh(S, 'dessert_photo') ? '<span class="mk" style="font-size:10px;padding:3px 4px;right:4px;top:4px">Placeholder</span>' : '') + '<img src="' + esc(dp) + '" alt="Dessert"></div>' : '') + '<div><h3 class="d">Dessert specials</h3><p>' + esc(S.dessert.replace(/\.$/, '')) + '.</p></div>';
  } else DS.hidden = true;
}

function renderTonightCard() {
  const el = $('[data-tn]');
  if (!el) return;
  const t = dayStart().getDay(), short = DAYS[t].charAt(0).toUpperCase() + DAYS[t].slice(1, 3);
  const deal = (DATA.deals || []).find((r) => r.day === short), shut = closureOn(dayStart());
  const set = (k, v) => { $('[data-tn-' + k + ']', el).textContent = v; };
  const ph = $('[data-tn-ph]', el), im = $('[data-tn-img]', el);
  if (shut && shut.from == null) { set('day', 'Today · ' + DAYNAME[t]); set('name', 'Closed today'); set('say', shut.note || ''); ph.hidden = true; return; }
  if (deal) {
    set('day', 'Tonight · ' + DAYNAME[t]); set('name', deal.name); set('say', deal.tonight || (deal.item + ' ' + deal.price.replace('241', '2 for 1')));
    const p = pick(deal, 'tonight_photo', 'tonight_placeholder');
    ph.hidden = !p; if (p) { im.src = p; im.alt = deal.tonight_alt || deal.name; const old = $('.mk', ph); if (old) old.remove(); if (isPh(deal, 'tonight_photo')) ph.insertAdjacentHTML('afterbegin', mkTag); }
    return;
  }
  const U = upcoming(DATA.events || []), first = U[0];
  if (!first) return;
  set('day', (first.today ? 'Tonight · ' : 'Next · ') + DAYNAME[DAYS.indexOf(first.day.toLowerCase())]);
  set('name', first.flight.charAt(0) + first.flight.slice(1).toLowerCase());
  set('say', first.say || ''); ph.hidden = true;
}

function renderHolidayDrinks() {
  const el = $('[data-hol]'), H = DATA.holiday;
  if (!el) return;
  const until = H && ymd(H.until), on = !!(H && until && dayStart() <= until && (H.cocktails || []).length);
  el.hidden = !on; const g = $('[data-hol-gap]'); if (g) g.hidden = !on;
  if (!on) return;
  if (H.blurb) $('[data-hol-blurb]', el).textContent = H.blurb;
  $('[data-hol-drinks]', el).innerHTML = H.cocktails.map((c) => '<div class="drink">' + (c.photo ? '<div class="ph"><img loading="lazy" src="' + esc(c.photo) + '" alt="' + esc(c.alt || c.name) + '"></div>' : '') + '<h3 class="h">' + esc(c.name) + '</h3><p>' + esc(c.description) + '</p></div>').join('');
  startSnow($('[data-snow]', el));
}

function startSnow(cv) {
  if (!cv || cv.dataset.on || reduced || !('IntersectionObserver' in window)) return;
  cv.dataset.on = '1';
  const cx = cv.getContext('2d'), fl = [], dpr = Math.min(2, window.devicePixelRatio || 1); let W = 0, H = 0, run = false;
  const size = () => { const r = cv.getBoundingClientRect(); W = r.width; H = r.height; cv.width = W * dpr; cv.height = H * dpr; cx.setTransform(dpr, 0, 0, dpr, 0, 0); };
  const mk = (y) => { const big = Math.random() < 0.12; return { x: Math.random() * W, y: y == null ? Math.random() * H : y, r: big ? 5 + Math.random() * 5 : 0.8 + Math.random() * 2.2, s: big ? 0.35 + Math.random() * 0.3 : 0.25 + Math.random() * 0.6, w: Math.random() * 6.28, big, a: big ? 0.55 : 0.35 + Math.random() * 0.5, rot: Math.random() * 6.28 }; };
  const flake = (f) => { cx.save(); cx.translate(f.x, f.y); cx.rotate(f.rot); cx.strokeStyle = 'rgba(244,242,236,' + f.a + ')'; cx.lineWidth = 1.2; cx.beginPath(); for (let i = 0; i < 6; i++) { cx.moveTo(0, 0); cx.lineTo(0, -f.r); cx.moveTo(0, -f.r * 0.55); cx.lineTo(f.r * 0.28, -f.r * 0.8); cx.moveTo(0, -f.r * 0.55); cx.lineTo(-f.r * 0.28, -f.r * 0.8); cx.rotate(Math.PI / 3); } cx.stroke(); cx.restore(); };
  const tick = () => { if (!run) return; cx.clearRect(0, 0, W, H); fl.forEach((f) => { f.w += 0.01; f.y += f.s; f.x += Math.sin(f.w) * 0.35; f.rot += 0.003; if (f.y > H + 10) Object.assign(f, mk(-10)); if (f.big) flake(f); else { cx.fillStyle = 'rgba(244,242,236,' + f.a + ')'; cx.beginPath(); cx.arc(f.x, f.y, f.r, 0, 6.28); cx.fill(); } }); requestAnimationFrame(tick); };
  size(); for (let i = 0; i < Math.round((W * H) / 9000); i++) fl.push(mk());
  addEventListener('resize', size);
  new IntersectionObserver((es) => { const v = es[0].isIntersecting; if (v && !run) { run = true; tick(); } else if (!v) run = false; }).observe(cv);
}

function renderFuel() {
  const ul = $('[data-days]'), D = DATA.deals;
  if (!ul || !Array.isArray(D)) return;
  const t = dayStart().getDay();
  ul.innerHTML = D.map((r, i) => '<li><button type="button" aria-pressed="false" data-i="' + i + '"><span class="dd">' + esc(r.day) + '</span><span class="nn">' + esc(r.item) + '</span><span class="pp">' + esc(String(r.price).replace('241', '2 for 1')) + '</span></button></li>').join('');
  const img = $('[data-s-img]'), bs = $$('button', ul);
  const show = (i) => {
    const r = D[i], full = DAYNAME.find((d) => d.startsWith(r.day)) || r.day;
    bs.forEach((b, j) => b.setAttribute('aria-pressed', j === i ? 'true' : 'false'));
    $('[data-s-day]').textContent = (DAYNAME[t] === full ? 'Today · ' : '') + r.name;
    $('[data-s-p]').textContent = String(r.price).replace('241', '2 for 1');
    $('[data-s-w]').textContent = r.item;
    $('[data-s-a]').textContent = r.extra === '2 for 1' ? 'Two drinks for the price of one' : (r.extra ? r.extra.charAt(0).toUpperCase() + r.extra.slice(1) : '');
    const p = pick(r, 'photo', 'placeholder'), box = img.parentNode, old = $('.mk', box);
    if (old) old.remove();
    box.hidden = !p;
    if (p) { img.src = p; img.alt = r.alt || r.item; img.className = r.fit || ''; if (isPh(r, 'photo')) box.insertAdjacentHTML('afterbegin', mkTag); }
  };
  bs.forEach((b, i) => b.addEventListener('click', () => show(i)));
  let start = 0;
  for (let k = 0; k < 7; k++) { const nm = DAYNAME[(t + k) % 7], hit = D.findIndex((r) => nm.startsWith(r.day)); if (hit >= 0) { start = hit; break; } }
  show(start);
}

function renderWhiteBoard() {
  const host = $('[data-fb]'), list = $('[data-fb-list]');
  if (!host) return;
  const rows = upcoming(DATA.events || []).map((r) => ({ day: r.day, date: r.when, ev: r.flight, tm: r.time, wh: r.gate, today: r.today, t: r._t, say: r.say }));
  const today = dayStart();
  ((DATA.settings && DATA.settings.closures) || []).forEach((c) => {
    const d = ymd(c.date); if (!d || d < today || d - today > 21 * 864e5) return;
    const name = String(c.note || '').split(':')[0].toUpperCase();
    rows.push({ day: DAYS[d.getDay()].toUpperCase(), date: (d.getMonth() + 1) + '/' + d.getDate(), ev: c.from == null ? (name.startsWith('MERRY') ? name : 'CLOSED') : name, tm: c.from == null ? 'CLOSED' : ampm(c.from).replace(' ', ''), wh: c.from == null ? 'ALL DAY' : 'CLOSING', today: +d === +today, t: +d - (c.from == null ? 0 : -1), say: c.note });
  });
  rows.sort((a, b) => a.t - b.t);
  const W = { day: 3, date: 5, ev: 16, tm: 6, wh: 8 };
  const cell = (cls, txt, n) => '<div class="fb-c ' + cls + '">' + pad(String(txt).toUpperCase(), n).split('').map((ch) => '<span class="tl" data-f="' + esc(ch) + '">' + esc(ch) + '</span>').join('') + '</div>';
  host.innerHTML = rows.map((r) => '<div class="fb-row' + (r.today ? ' today' : '') + '">' + cell('day', r.day, W.day) + cell('date', r.date, W.date) + cell('ev', r.ev, W.ev) + cell('tm', normT(r.tm), W.tm) + cell('wh', r.wh, W.wh) + '</div>').join('');
  const title = (x) => String(x).toLowerCase().replace(/(^|[\s-])\S/g, (m) => m.toUpperCase()).replace(/'S\b/g, '’s');
  list.innerHTML = rows.map((r) => '<li' + (r.today ? ' class="today"' : '') + '><b>' + esc(r.day) + '</b><span>' + esc(title(r.ev)) + '<small>' + esc(r.date + ' · ' + (r.tm === 'CLOSED' ? 'Closed all day' : normT(r.tm).replace(/(\d)(AM|PM)$/, '$1 $2')) + ' · ' + gateName(r.wh)) + '</small></span></li>').join('');
  host.parentNode.setAttribute('role', 'region'); host.parentNode.setAttribute('aria-label', 'Flight schedule');
  if (reduced || !('IntersectionObserver' in window) || host.dataset.flipped) return;
  const tiles = $$('.tl', host), A = 'ABCDEFGHIJKLMNOPRSTUVWY0123456789';
  const io = new IntersectionObserver((es) => {
    if (!es[0].isIntersecting) return; io.disconnect(); host.dataset.flipped = '1';
    tiles.forEach((tl, i) => { if (tl.dataset.f === ' ') return; const n = 4 + ((i * 7) % 9); let c = 0; tl.textContent = A[(i * 3) % A.length];
      const iv = setInterval(() => { c++; if (c >= n) { clearInterval(iv); tl.textContent = tl.dataset.f; return; } tl.textContent = A[(i + c * 5) % A.length]; }, 55 + (i % 5) * 6); });
  }, { threshold: 0.3 });
  io.observe(host);
}

function renderVisit() {
  const S = DATA.settings, wd = dayStart().getDay();
  const r = $(wd === 0 ? '[data-r=su]' : '[data-r=ms]');
  if (r && !r.classList.contains('now')) { r.classList.add('now'); r.previousElementSibling.classList.add('now'); }
  const el = $('[data-closures]');
  if (!el || !S) return;
  const today = dayStart(), up = (S.closures || []).filter((c) => { const d = ymd(c.date); return d && d >= today && d - today <= 30 * 864e5; });
  el.hidden = !up.length;
  el.innerHTML = up.length ? '<b>Holidays:</b> ' + up.map((c) => esc(c.note.replace(/:\s*/, ': ').replace(/^./, (m) => m.toUpperCase())) + '.').join(' ').replace(/\.\./g, '.') : '';
}

function setupRooms() {
  const bs = $$('[data-rooms] button'), im = $$('[data-frame] img');
  if (!bs.length || bs[0].dataset.ready) return;
  let cur = 0, tm;
  const go = (i) => { cur = i; bs.forEach((b, j) => b.setAttribute('aria-pressed', j === i ? 'true' : 'false')); im.forEach((m, j) => m.classList.toggle('on', j === i)); };
  bs.forEach((b, i) => { b.dataset.ready = '1'; b.addEventListener('click', () => { clearInterval(tm); go(i); }); });
  if (!reduced) tm = setInterval(() => go((cur + 1) % bs.length), 4500);
}

function renderContent() { paintHours(); setupBoards(); renderMenu(); renderPrices(); renderSpecials(); renderDeals(); renderTonight(); renderHoliday(); renderReviews(); paintOpenDot(); renderRate(); renderSpecialsCard(); renderTonightCard(); renderHolidayDrinks(); renderFuel(); renderWhiteBoard(); renderVisit(); setupRooms(); }
renderContent();
const FILES = ['settings', 'events', 'deals', 'specials', 'menu', 'holiday', 'reviews'];
Promise.all(FILES.map((k) => fetch('data/' + k + '.json', { cache: 'no-cache' }).then((r) => (r.ok ? r.json() : null)).catch(() => null)))
  .then((res) => { let got = false; res.forEach((d, i) => { if (d) { DATA[FILES[i]] = d; got = true; } }); if (got) renderContent(); });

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
      if (!inp.value.trim()) { ok = false; const n = document.createElement('span'); n.className = 'err'; n.textContent = 'Please add ' + inp.dataset.required + ' so we can confirm.'; inp.insertAdjacentElement('afterend', n); }
    });
    const done = $('[data-if="sent"]', form);
    if (done) done.hidden = !ok;
    if (!ok) { const first = $('.err', form); if (first) first.previousElementSibling.focus(); }
  });
});

/* ---------- the intro: final approach ---------- */
function intro() {
  const im = DATA.intro || {};
  const o = document.createElement('div'); o.className = 'intro'; o.setAttribute('role', 'dialog'); o.setAttribute('aria-modal', 'true'); o.setAttribute('aria-label', 'Opening sequence');
  const L = (cls, inner) => '<div class="lay ' + cls + '">' + inner + '</div>';
  const pic = (src, pos) => '<img class="c" alt="" src="' + src + '"' + (pos ? ' style="object-position:' + pos + '"' : '') + '>';
  o.innerHTML = '<div class="stage">' +
    L('i-fl', pic(im.flight, '58% 50%') + '<div class="sun"></div><canvas class="wisp"></canvas>') +
    L('i-ck', pic(im.cockpit, '60% 40%') + '<div class="glow"></div><div class="scr"></div>') +
    L('i-ap', '<canvas class="app"></canvas>') +
    L('i-rn', pic(im.runway, '70% 60%')) +
    L('i-f1', pic(im.food1)) + L('i-f2', pic(im.food2)) + L('i-f3', pic(im.food3)) +
    L('i-br', pic(im.bar, '50% 35%') + '<div class="scr"></div>') +
    '</div><div class="vig"></div><div class="grain"></div><div class="flash"></div><div class="bar t"></div><div class="bar b"></div>' +
    '<p class="st cap"></p>' +
    '<div class="warn"><span class="st lamp">Low fuel</span><span class="m l1">Tank: nearly empty. Pilot: hungry and thirsty.</span><span class="m l2">Nearest refueling station:</span><span class="h l3">The Landing Strip</span><span class="s l4">Bar &amp; Grill</span><span class="m l5">Middle River, MD · Runway 15 · Turning inbound</span></div>' +
    '<div class="ttl"><span class="s">Wheels down, glasses up.</span><span class="h">The Landing Strip</span><span class="d">Bar &amp; Grill · Middle River, MD</span></div>' +
    '<div class="hud m"><span class="x">ALT <b class="alt">2400</b> FT</span><span class="x">HDG <b class="hdg">330</b>°</span><span>FUEL <b class="fu">4</b>%</span></div>' +
    '<button type="button" class="m skip">Skip intro</button>';
  document.body.appendChild(o); document.documentElement.style.overflow = 'hidden';
  const behind = Array.from(document.body.children).filter((x) => x !== o && x.tagName !== 'SCRIPT'); behind.forEach((x) => { x.inert = true; });
  const back = document.activeElement;
  const q = (s) => $(s, o), lay = {}; ['fl', 'ck', 'ap', 'rn', 'f1', 'f2', 'f3', 'br'].forEach((k) => { lay[k] = q('.lay.i-' + k); });
  const first = (k) => lay[k].firstElementChild;
  const stage = q('.stage'), cap = q('.cap'), warn = q('.warn'), lamp = q('.lamp'), ttl = q('.ttl'), hud = q('.hud'), flash = q('.flash'), grain = q('.grain');
  const alt = q('.alt'), hdg = q('.hdg'), fu = q('.fu'), bt = q('.bar.t'), bb = q('.bar.b'), ac = q('.app'), wc = q('.wisp');
  const g = ac.getContext('2d'), wg = wc.getContext('2d');
  const cl = (x) => Math.max(0, Math.min(1, x)), lerp = (a, b, p) => a + (b - a) * cl(p), ss = (p) => { p = cl(p); return p * p * (3 - 2 * p); };
  const fade = (t, a, b, c, d) => cl(Math.min((t - a) / (b - a), (d - t) / (d - c)));
  let sd = 11; const rnd = () => (sd = (sd * 16807) % 2147483647) / 2147483647;
  const size = () => { const r = Math.min(1.5, window.devicePixelRatio || 1); ac.width = Math.min(1600, Math.round(innerWidth * r)); ac.height = Math.round(ac.width * innerHeight / innerWidth); wc.width = 480; wc.height = Math.max(120, Math.round(480 * innerHeight / innerWidth)); };
  size(); window.addEventListener('resize', size);
  // film grain: one small noise tile, moved every other frame
  (() => { const n = document.createElement('canvas'); n.width = n.height = 128; const x = n.getContext('2d'), d = x.createImageData(128, 128); for (let i = 0; i < d.data.length; i += 4) { const v = 255 * Math.random(); d.data[i] = d.data[i + 1] = d.data[i + 2] = v; d.data[i + 3] = 255; } x.putImageData(d, 0, 0); grain.style.backgroundImage = 'url(' + n.toDataURL() + ')'; })();
  // light sprites for the night approach
  const sprite = (rgb) => { const s = document.createElement('canvas'); s.width = s.height = 64; const x = s.getContext('2d'), gr = x.createRadialGradient(32, 32, 0, 32, 32, 32); gr.addColorStop(0, 'rgba(255,255,255,1)'); gr.addColorStop(0.18, 'rgba(' + rgb + ',.95)'); gr.addColorStop(0.45, 'rgba(' + rgb + ',.28)'); gr.addColorStop(1, 'rgba(' + rgb + ',0)'); x.fillStyle = gr; x.fillRect(0, 0, 64, 64); return s; };
  const SW = sprite('255,236,200'), SA = sprite('255,170,70'), SG = sprite('70,255,140'), SR = sprite('255,60,50');
  const hubs = Array.from({ length: 11 }, () => ({ x: (rnd() - 0.5) * 15000, z: 2600 + rnd() * 6500 }));
  const town = Array.from({ length: 420 }, (_, i) => { const hb2 = hubs[i % 11], near = i % 4 !== 0; return { x: near ? hb2.x + (rnd() + rnd() - 1) * 1300 : (rnd() - 0.5) * 18000, z: near ? hb2.z + (rnd() + rnd() - 1) * 900 : 2400 + rnd() * 9000, s: rnd() < 0.78 ? SA : SW, p: rnd() * 6 }; });
  const water = Array.from({ length: 7 }, () => ({ x: (rnd() - 0.5) * 11000, z: 900 + rnd() * 5200, w: 700 + rnd() * 2200, l: 250 + rnd() * 900 }));
  const clouds = Array.from({ length: 10 }, () => ({ x: rnd(), y: rnd(), w: 0.1 + rnd() * 0.22, h: 0.008 + rnd() * 0.02 }));
  const wisps = Array.from({ length: 14 }, () => ({ x: rnd(), y: rnd(), v: 0.25 + rnd() * 0.5, w: 0.25 + rnd() * 0.45, h: 0.04 + rnd() * 0.1, a: 0.1 + rnd() * 0.22 }));
  const drawWisps = (T) => { const W = wc.width, H = wc.height; wg.clearRect(0, 0, W, H); wisps.forEach((w) => { const x = (((w.x + T * w.v) % 1.6) - 0.3) * W, y = w.y * H, rx = w.w * W, ry = w.h * H; wg.save(); wg.translate(x, y); wg.scale(1, ry / rx); const gr = wg.createRadialGradient(0, 0, 0, 0, 0, rx); gr.addColorStop(0, 'rgba(255,214,170,' + w.a + ')'); gr.addColorStop(1, 'rgba(255,214,170,0)'); wg.fillStyle = gr; wg.beginPath(); wg.arc(0, 0, rx, 0, 7); wg.fill(); wg.restore(); }); };
  // pilot's-eye night approach on a 3 degree glide path
  const drawApp = (p, T) => {
    const W = ac.width, H = ac.height, cx = W / 2, f = H * 1.15;
    const d = 1500 * Math.pow(1 - p, 1.35) - 250 * p, flr = ss((p - 0.8) / 0.2);
    const h = Math.max(2.3, (d + 300) * 0.0524) * (1 - flr) + 2.3 * flr;
    const hy = H * (0.47 - 0.03 * flr) + Math.sin(T * 1.7) * H * 0.004;
    const roll = Math.sin(T * 1.1) * 0.024 * (1 - p), camx = Math.sin(T * 0.8 + 1) * 7 * (1 - p);
    const P = (x, z) => [cx + f * (x - camx) / z, hy + f * h / z];
    const quad = (x0, x1, z0, z1) => { const a = P(x0, z0), b = P(x1, z0), c = P(x1, z1), e = P(x0, z1); g.beginPath(); g.moveTo(a[0], a[1]); g.lineTo(b[0], b[1]); g.lineTo(c[0], c[1]); g.lineTo(e[0], e[1]); g.fill(); };
    g.setTransform(1, 0, 0, 1, 0, 0); g.globalCompositeOperation = 'source-over'; g.globalAlpha = 1;
    g.translate(cx, hy); g.rotate(roll); g.translate(-cx, -hy);
    let gr = g.createLinearGradient(0, hy - H * 0.62, 0, hy);
    gr.addColorStop(0, '#060d1a'); gr.addColorStop(0.45, '#13294B'); gr.addColorStop(0.74, '#3a3857'); gr.addColorStop(0.9, '#b55a2a'); gr.addColorStop(1, '#f0a848');
    g.fillStyle = gr; g.fillRect(-W, -H, 3 * W, H + hy);
    clouds.forEach((c) => { const rx = W * c.w * 1.5, ry = H * c.h * 2.2; g.save(); g.translate(c.x * W * 1.4 - W * 0.2 + T * 2, hy - H * (0.05 + c.y * 0.36)); g.scale(1, ry / rx); const cg = g.createRadialGradient(0, 0, 0, 0, 0, rx); cg.addColorStop(0, 'rgba(8,13,26,.8)'); cg.addColorStop(0.6, 'rgba(8,13,26,.45)'); cg.addColorStop(1, 'rgba(8,13,26,0)'); g.fillStyle = cg; g.beginPath(); g.arc(0, 0, rx, 0, 7); g.fill(); g.restore(); });
    gr = g.createLinearGradient(0, hy, 0, hy + H * 0.7); gr.addColorStop(0, '#1d1611'); gr.addColorStop(0.1, '#0b0d12'); gr.addColorStop(1, '#040507');
    g.fillStyle = gr; g.fillRect(-W, hy, 3 * W, 2 * H);
    water.forEach((w) => { const z = d + w.z; if (z < 120) return; const c = P(w.x, z), rx = f * w.w / z, ry = Math.max(0.6, f * h * w.l / (z * z)); g.save(); g.translate(c[0], c[1]); g.scale(1, ry / rx); const wg2 = g.createRadialGradient(0, 0, 0, 0, 0, rx); wg2.addColorStop(0, 'rgba(226,128,62,.42)'); wg2.addColorStop(0.7, 'rgba(160,84,50,.2)'); wg2.addColorStop(1, 'rgba(160,84,50,0)'); g.fillStyle = wg2; g.beginPath(); g.arc(0, 0, rx, 0, 7); g.fill(); g.restore(); });
    const zn = Math.max(d, 1.2), zf = d + 2000;
    g.fillStyle = '#131822'; quad(-23, 23, zn, zf);
    for (let k = -4; k < 4; k++) { const z0 = d + 6, z1 = d + 36; if (z1 < 1.5) break; g.fillStyle = 'rgba(232,226,210,' + 0.75 * cl(1 - z0 / 1100) + ')'; quad(k * 5.2 + 0.8, k * 5.2 + 4.4, Math.max(z0, 1.5), z1); }
    for (let z0 = d + 70; z0 < zf; z0 += 50) { if (z0 + 30 < 1.5) continue; if (z0 > 1100) break; g.fillStyle = 'rgba(232,226,210,' + 0.8 * cl(1 - z0 / 1100) + ')'; quad(-0.45, 0.45, Math.max(z0, 1.5), z0 + 30); }
    [-9, 6].forEach((x0) => { const z0 = d + 300; if (z0 + 45 > 1.5 && z0 < 1100) { g.fillStyle = 'rgba(232,226,210,' + 0.75 * cl(1 - z0 / 1100) + ')'; quad(x0, x0 + 3, Math.max(z0, 1.5), z0 + 45); } });
    g.globalCompositeOperation = 'lighter';
    const dot = (sp, x, z, r0, al, refl, mn) => { if (z < 1.5) return; const r = Math.min(70, Math.max(mn || W / 900, r0 * f / z)), s = P(x, z); if (s[0] < -80 || s[0] > W + 80) return; g.globalAlpha = al; g.drawImage(sp, s[0] - r, s[1] - r, 2 * r, 2 * r); if (refl) { g.globalAlpha = al * 0.2; g.drawImage(sp, s[0] - r * 0.7, s[1], r * 1.4, r * 7); } };
    town.forEach((t) => dot(t.s, t.x, d + t.z, 3, 0.6 + 0.35 * Math.sin(T * 3 + t.p), 0, W / 420));
    for (let z = d; z <= zf; z += 50) { const sp = z - d > 1400 ? SA : SW; dot(sp, -25, z, 1.5, 0.95, 1); dot(sp, 25, z, 1.5, 0.95, 1); }
    for (let x = -23; x <= 23; x += 2.9) { dot(SG, x, d, 1.2, 0.95, 1); dot(SR, x, zf, 1.6, 0.9); }
    for (let k = 1; k <= 24; k++) { const z = d - 30 * k; (k === 10 ? [-15, -12, -9, -6, -3, 0, 3, 6, 9, 12, 15] : [-3, -1.5, 0, 1.5, 3]).forEach((x) => dot(SW, x, z, 1.1, 0.9)); }
    const kf = 24 - Math.floor(((T * 2.2) % 1) * 14); dot(SW, 0, d - 30 * kf, 6, 1);
    [[-40, SR], [-46, SR], [-52, SW], [-58, SW]].forEach((l) => dot(l[1], l[0], d + 320, 2.4, 1, 1));
    gr = g.createLinearGradient(0, hy - H * 0.06, 0, hy + H * 0.05); gr.addColorStop(0, 'rgba(240,150,70,0)'); gr.addColorStop(0.55, 'rgba(240,150,70,.22)'); gr.addColorStop(1, 'rgba(240,150,70,0)');
    g.globalAlpha = 1; g.fillStyle = gr; g.fillRect(-W, hy - H * 0.06, 3 * W, H * 0.11);
    g.setTransform(1, 0, 0, 1, 0, 0); g.globalCompositeOperation = 'source-over';
    const cy = H * 1.3, rx = W * 0.64, ry = H * 0.52; gr = g.createLinearGradient(0, cy - ry, 0, H); gr.addColorStop(0, '#1a140f'); gr.addColorStop(1, '#040404');
    g.fillStyle = gr; g.beginPath(); g.ellipse(cx, cy, rx, ry, 0, 0, 7); g.fill();
    g.strokeStyle = 'rgba(240,168,72,.28)'; g.lineWidth = Math.max(1, H / 420); g.beginPath(); g.ellipse(cx, cy, rx, ry, 0, Math.PI * 1.25, Math.PI * 1.75); g.stroke();
    return h * 3.281;
  };
  const DUR = 14.6; let t0 = 0, raf = 0, done = false, n = 0;
  const end = () => { if (done) return; done = true; cancelAnimationFrame(raf); window.removeEventListener('resize', size); store.set('ls-intro', '1'); o.classList.add('out'); document.documentElement.style.overflow = ''; behind.forEach((x) => { x.inert = false; }); if (back && back.focus && back !== document.body) back.focus(); setTimeout(() => o.remove(), 800); };
  q('.skip').addEventListener('click', end);
  q('.skip').focus();
  document.addEventListener('keydown', function esc(e) { if (e.key === 'Escape') { end(); document.removeEventListener('keydown', esc); } });
  const say = (txt, a) => { if (a > 0 && cap.textContent !== txt) cap.textContent = txt; };
  const frame = (now) => {
    const T = Math.min(DUR, (now - t0) / 1000); n++;
    const O = { fl: fade(T, 0, 0.9, 2.8, 3.4), ck: fade(T, 2.8, 3.4, 5.5, 6.1), ap: T < 8.8 ? cl((T - 5.5) / 0.6) : 0, rn: T >= 8.8 && T < 10.6 ? 1 : 0,
      f1: T >= 10.6 && T < 11.15 ? 1 : 0, f2: T >= 11.15 && T < 11.7 ? 1 : 0, f3: T >= 11.7 && T < 12.25 ? 1 : 0, br: T >= 12.25 ? 1 : 0 };
    Object.keys(O).forEach((k) => { lay[k].style.opacity = O[k]; });
    // 1. in flight: the aircraft travels nose-first (left), cloud passes behind it
    if (O.fl > 0) { const p = T / 3.4; first('fl').style.transform = 'scale(' + (1.13 - 0.07 * p) + ') translate(' + (3.5 - 7 * p) + '%,' + (1.2 - 2.4 * p + Math.sin(T * 2.1) * 0.3) + '%) rotate(' + (1.4 - 2.6 * ss(p)) + 'deg)'; q('.sun').style.opacity = 0.75 + 0.2 * Math.sin(T * 2.6); drawWisps(T); }
    // 2. cockpit: low fuel
    if (O.ck > 0) { const p = (T - 2.8) / 3.3; first('ck').style.transform = 'scale(' + (1.05 + 0.13 * p) + ')'; q('.glow').style.opacity = 0.5 + 0.5 * Math.sin(T * 9); }
    const blink = Math.sin(T * 9) > -0.2 ? 1 : 0.25;
    warn.style.opacity = fade(T, 1.9, 2.2, 5.5, 5.9); lamp.style.opacity = blink;
    [['.l1', 3.4], ['.l2', 4.0], ['.l3', 4.3], ['.l4', 4.45], ['.l5', 4.8]].forEach((x) => { const e = q(x[0]), a = cl((T - x[1]) / 0.3); e.style.opacity = a; e.style.transform = 'translateY(' + (1 - a) * 10 + 'px)'; });
    // 3. final approach
    let altFt = T < 2.8 ? 2400 + Math.sin(T * 3) * 8 : lerp(2400, 480, (T - 2.8) / 3);
    if (O.ap > 0) altFt = drawApp(cl((T - 5.5) / 3.3), T);
    // 4. touchdown
    if (O.rn) { const p = (T - 8.8) / 1.8; first('rn').style.transform = 'scale(' + (1.04 + 0.06 * p) + ')'; altFt = 0; }
    // 5. refuel: food, then the bar
    ['f1', 'f2', 'f3'].forEach((k, i) => { if (O[k]) first(k).style.transform = 'scale(' + (1.14 - 0.1 * cl((T - 10.6 - i * 0.55) / 0.55)) + ')'; });
    if (O.br) first('br').style.transform = 'scale(' + (1.16 - 0.06 * ss((T - 12.25) / 2.3)) + ') translateX(9%)';
    if (T >= 8.8) altFt = 0;
    const a1 = fade(T, 0.7, 1.1, 1.8, 2.1), a3 = fade(T, 6.1, 6.5, 8.5, 8.8), a4 = fade(T, 8.95, 9.1, 10.4, 10.6), a5 = T >= 10.6 && T < 12.25 ? 1 : 0;
    say('Evening patrol · Over Middle River, Maryland', a1); say(T < 7.6 ? 'Final approach · Runway 15' : 'Cleared to land', a3); say('Wheels down', a4); say('Now refueling', a5);
    cap.style.opacity = Math.max(a1, a3, a4, a5);
    ttl.style.opacity = cl((T - 12.6) / 0.5); ttl.style.transform = 'translateY(' + (1 - ss((T - 12.6) / 0.6)) * 14 + 'px)';
    alt.textContent = String(Math.max(0, Math.round(altFt / 10) * 10)).padStart(4, '0');
    hdg.textContent = String(Math.round(T < 2.8 ? 330 : T < 5.5 ? lerp(330, 150, (T - 2.8) / 2.7) : 150 + (T < 8.8 ? Math.sin(T * 2) : 0))).padStart(3, '0');
    fu.textContent = Math.round(T < 10.6 ? lerp(4, 1, T / 10.6) : lerp(1, 100, ss((T - 10.6) / 2.6)));
    hud.style.opacity = 1 - cl((T - 13.7) / 0.4);
    // engine vibration, touchdown jolt, grain, flash, letterbox
    const jolt = T >= 8.75 && T < 10.2 ? 15 * Math.exp(-(T - 8.75) * 4.5) : 0, vib = T < 8.75 ? 0.7 + (O.ap > 0 ? 0.9 : 0) : 0;
    stage.style.transform = 'translate(' + (Math.sin(T * 61) * vib + Math.sin(T * 47) * jolt * 0.3) + 'px,' + (Math.sin(T * 53) * vib + Math.sin(T * 38) * jolt) + 'px)';
    if (n % 2 === 0) grain.style.backgroundPosition = Math.round(Math.random() * 128) + 'px ' + Math.round(Math.random() * 128) + 'px';
    flash.style.opacity = Math.max(0.5 * fade(T, 10.52, 10.62, 10.66, 10.95), 0.25 * fade(T, 12.2, 12.26, 12.3, 12.5));
    const bo = ss((T - 13.7) / 0.7); bt.style.transform = 'translateY(' + (-100 * bo) + '%)'; bb.style.transform = 'translateY(' + (100 * bo) + '%)';
    if (T >= DUR) end(); else raf = requestAnimationFrame(frame);
  };
  // hold on black until the pictures are in and the tab is on screen, then start the clock
  const ready = Promise.all($$('img', o).map((x) => x.complete ? 1 : new Promise((res) => { x.onload = x.onerror = res; })));
  const wait = new Promise((res) => setTimeout(res, 2000));
  const go = () => { if (done) return; t0 = performance.now(); raf = requestAnimationFrame(frame); };
  Promise.race([ready, wait]).then(() => {
    if (document.visibilityState === 'visible') go();
    else document.addEventListener('visibilitychange', function vis() { if (document.visibilityState === 'visible') { document.removeEventListener('visibilitychange', vis); go(); } });
  });
}
// sections arrive as they scroll into view; everything stays visible without this
if (!reduced && 'IntersectionObserver' in window) {
  const io = new IntersectionObserver((es) => es.forEach((e) => { if (e.isIntersecting) { e.target._kids.forEach((k) => k.classList.add('in')); io.unobserve(e.target); } }), { threshold: 0, rootMargin: '0px 0px -12% 0px' });
  $$('main section').slice(1).forEach((sec) => {
    const box = sec.classList.contains('w') ? sec : ($(':scope > .w', sec) || sec);
    sec._kids = Array.from(box.children).filter((k) => getComputedStyle(k).position !== 'absolute');
    sec._kids.forEach((k, i) => { k.classList.add('rvl'); k.style.transitionDelay = Math.min(i, 4) * 80 + 'ms'; });
    io.observe(sec);
  });
}
if (document.body.dataset.page === 'home') {
  const replay = location.hash === '#replay', deep = location.hash && !replay;
  if (!reduced && DATA.intro && !deep && (replay || !store.get('ls-intro'))) intro();
  $$('[data-replay]').forEach((a) => a.addEventListener('click', (e) => { e.preventDefault(); if (!$('.intro')) { window.scrollTo(0, 0); intro(); } }));
}
}
