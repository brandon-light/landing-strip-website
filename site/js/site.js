{
const $ = (s, r) => (r || document).querySelector(s);
const $$ = (s, r) => Array.from((r || document).querySelectorAll(s));
const DATA = JSON.parse(($('#site-data') || { textContent: '{}' }).textContent);
const reduced = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
/* placeholder photos never show on the live site. site/_mock-ph (not published) shows only on this computer;
   site/img/preview (generated pictures Brandon wants on the Netlify preview, 23 Dec 2026) also shows on the preview address */
const LOCAL = /^(localhost|127\.0\.0\.1|\[::1\])$/.test(location.hostname);
const PREVIEW = location.hostname === 'landing-strip-bar-grill.netlify.app' || location.hostname.endsWith('--landing-strip-bar-grill.netlify.app');
const pick = (o, k, pk) => (o && o[k]) || (o && o[pk] && (LOCAL || (PREVIEW && o[pk].startsWith('img/preview/'))) && o[pk]) || '';
const isPh = (o, k) => !(o && o[k]);
const mkTag = '<span class="mk">Placeholder photo</span>';
if (LOCAL) document.querySelectorAll('img[data-ph]').forEach((im) => { im.src = im.dataset.ph; if (im.dataset.phAlt) im.alt = im.dataset.phAlt; });
const ampm = (h) => (h % 12 || 12) + (h % 24 >= 12 ? ' PM' : ' AM');
/* the opening sequence plays once per device, then again after 30 days (Brandon, 27 Dec 2026).
   The date it was last seen is kept in this browser only; nothing is sent anywhere. */
const INTRO_DAYS = 30;
/* a two-part price ("Cup $7 / Bowl $9") sits on two short lines, so the dish name keeps its room on a phone */
const priceHTML = (p) => { const s = String(p); return s.indexOf(' / ') < 0 ? esc(s) : '<span style="display: inline-block; font-size: 20px; line-height: 1.15; text-align: right">' + s.split(' / ').map(esc).join('<br>') + '</span>'; };
const store = {
  get(k) { try { return localStorage.getItem(k); } catch (e) { try { return sessionStorage.getItem(k); } catch (e2) { return null; } } },
  set(k, v) { try { localStorage.setItem(k, v); } catch (e) { try { sessionStorage.setItem(k, v); } catch (e2) {} } }
};
const introSeen = () => { const at = Number(store.get('ls-intro-at')); return at > 0 && Date.now() - at < INTRO_DAYS * 864e5; };
const introMark = () => store.set('ls-intro-at', String(Date.now()));

/* ---------- phone navigation ---------- */
const hb = $('.hb'), nv = $('.nv');
if (hb && nv) {
  hb.addEventListener('click', () => { const o = nv.classList.toggle('open'); hb.setAttribute('aria-expanded', o ? 'true' : 'false'); });
  document.addEventListener('keydown', (e) => { if (e.key === 'Escape' && nv.classList.contains('open')) { nv.classList.remove('open'); hb.setAttribute('aria-expanded', 'false'); hb.focus(); } });
}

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
  const k = S.kitchenCloses, early = shut && shut.from != null;
  const line = open
    ? (early ? 'Closing at ' + ampm(shut.from) + ' today' : (now >= o && now < k ? 'Kitchen until ' + ampm(k) + ' · ' : '') + 'Bar until ' + ampm(c))
    : (shut && shut.from == null ? (shut.note || 'Closed today') : (now < o ? 'Opens at ' + ampm(o) : 'Opens tomorrow'));
  const tEl = $('[data-open-t]'); if (tEl) tEl.textContent = line;
  const nEl = $('[data-open-line]'); if (nEl) { nEl.textContent = (open ? 'Open now' : 'Closed') + ' · ' + line; nEl.classList.toggle('shut', !open); }
  hoursEl.parentElement.setAttribute('aria-label', (open ? 'Open now. ' : 'Closed right now. ') + line + '.');
}

/* ---------- split-flap departures board ---------- */
const G = 'linear-gradient(#333 0 48%,#000 48% 52%,#222 52%)', GOLD = 'linear-gradient(#F2C552 0 48%,#8a6a12 48% 52%,#E0AC2E 52%)', RED = 'linear-gradient(#DA3443 0 48%,#7d0f1a 48% 52%,#C8202F 52%)';
const pad = (s, n) => (s + ' '.repeat(n)).slice(0, n);
/* two rooms on the board: "BAR + HANGAR" is set as BAR+HANGAR to fit the ten gate tiles */
const tight = (g) => String(g).replace(/ \+ /g, '+');
const gateName = (g) => String(g).split(' ').map((w) => (w.length <= 2 ? w : w.charAt(0) + w.slice(1).toLowerCase())).join(' ');
/* the home board uses white tiles (data-theme="white"); the events page keeps the black board */
const WT = 'linear-gradient(#FFFFFF 0 48%,#B9B7B0 48% 52%,#F4F2EC 52%)', WB = 'linear-gradient(#E9E7E1 0 48%,#C9C7C0 48% 52%,#E2E0DA 52%)', NV = 'linear-gradient(#1F3A68 0 48%,#0A1830 48% 52%,#13294B 52%)';
function drawBoard(el, rows) {
  el.textContent = '';
  let prev = null;
  const white = el.dataset.theme === 'white';
  const run = (s, base, ink, bg) => s.split('').forEach((ch, i) => {
    const t = document.createElement('span'); t.className = 'fl';
    t.style.cssText = 'animation-delay:' + (base + i * 0.025).toFixed(2) + 's;color:' + ink + ';background:' + (ch === ' ' ? (white ? WB : '#111') : (bg || (white ? WT : G)));
    t.textContent = ch === ' ' ? '' : ch; el.appendChild(t);
  });
  rows.forEach((r, i) => {
    if (prev && prev !== r.when) { const s = document.createElement('span'); s.style.cssText = 'grid-column:1 / -1;height:2px;background:' + (white ? '#A9A7A0' : '#5a5a5a') + ';margin:7px 0'; el.appendChild(s); }
    const same = prev === r.when, b = i * 0.12;
    if (white) {
      run(same ? '   ' : r.day, b, r.today ? '#fff' : '#F5EEDC', r.today ? RED : (same ? WB : NV)); run(' ', b, '#fff');
      run(pad(same ? '' : r.when, 5) + ' ', b + 0.04, '#13294B');
      run(pad(r.flight, 16) + ' ', b + 0.08, r.closure ? '#C8202F' : '#13294B'); run(pad(r.time, 6) + ' ', b + 0.4, '#C8202F'); run(pad(tight(r.gate), 10), b + 0.5, '#5A6475');
      prev = r.when; return;
    }
    run(same ? '   ' : r.day, b, r.today ? '#fff' : '#13294B', r.today ? RED : GOLD); run(' ', b, '#fff');
    run(pad(same ? '' : r.when, 5) + ' ', b + 0.04, '#E8B43A');
    run(pad(r.flight, 16) + ' ', b + 0.08, '#F5EEDC'); run(pad(r.time, 6) + ' ', b + 0.4, '#E8B43A'); run(pad(tight(r.gate), 10), b + 0.5, '#C9A66B');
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
    if (shut && !e.closure && (shut.from == null || (hourOf(e.time) != null && hourOf(e.time) >= shut.from))) return;
    out.push(Object.assign({}, e, { day: DAYS[d.getDay()].toUpperCase(), when: (d.getMonth() + 1) + '/' + d.getDate(), today: +d === +today, _t: +d, _i: i }));
  });
  /* a dated one-off can replace the regular rows it names on its own day */
  const gone = out.filter((r) => r.date && r.replaces);
  return out.filter((r) => r.date || !gone.some((g) => g._t === r._t && g.replaces.indexOf(r.flight) >= 0)).sort((a, b) => a._t - b._t || a._i - b._i);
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
const flaps = (txt, size) => {
  const tile = (ch) => '<span class="fl"' + (size ? ' style="width: 40px; height: 60px; font-size: 48px"' : '') + '>' + esc(ch) + '</span>';
  /* "241" in the data is Thursday's two drinks for $1 (confirmed by Brandon, 20 Dec 2026): 2, the word "for", then $1 */
  const tiles = String(txt) === '241' ? tile('2') + '<span class="st fl-for">for</span>' + tile('$') + tile('1') : String(txt).split('').map(tile).join('');
  return '<span class="fl-row" style="display: flex; align-items: center; gap: 3px">' + tiles + '</span>';
};

function renderMenu() {
  const M = DATA.menu;
  if (!M) return;
  $$('[data-menu]').forEach((el) => {
    const rows = M[el.dataset.menu] || [];
    el.innerHTML = rows.map((r) => r.heading
      ? '<div style="grid-column: 1 / -1; padding: 30px 0 6px"><h3 class="st" style="font-size: 20px; color: #8A1C28">' + esc(r.heading) + '</h3>' + (r.note ? '<p style="font-size: 16px; margin-top: 6px">' + esc(r.note) + '</p>' : '') + '</div>'
      : '<div style="padding: 14px 0; ' + LINE + '"><div class="mrow" style="display: flex; align-items: baseline; justify-content: space-between; gap: 16px"><h3 class="d" style="font-size: 26px">' + esc(r.name) + '</h3><span class="h" style="font-size: 26px; color: #C8202F; text-align: right; white-space: nowrap; flex: none">' + priceHTML(r.price) + '</span></div>' + (r.description ? '<p style="font-size: 16px">' + esc(r.description) + '</p>' : '') + '</div>').join('');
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
      ? '<div style="display: flex; align-items: baseline; justify-content: space-between; gap: 16px; padding: 10px 0; border-top: 1px solid rgba(19,41,75,.4)' + (i === rest.length - 1 ? '; ' + LINE : '') + '"><span class="d" style="font-size: 26px">' + esc(r.name) + '</span><span class="h" style="font-size: 26px; color: #C8202F; white-space: nowrap; flex: none">' + priceHTML(r.price) + '</span></div>'
      : '<div style="padding: 14px 0; ' + LINE + '"><div class="mrow" style="display: flex; align-items: baseline; justify-content: space-between; gap: 16px"><h3 class="d" style="font-size: 26px">' + esc(r.name) + '</h3><span class="h" style="font-size: 36px; color: #C8202F; white-space: nowrap; flex: none">' + priceHTML(r.price) + '</span></div><p style="font-size: 16px">' + esc(r.description) + '</p></div>').join('');
  });
  $$('[data-specials="feature"]').forEach((el) => {
    if (stale || !feat) { el.innerHTML = ''; return; }
    const fp = pick(feat, 'photo', 'placeholder');
    const pic = fp
      ? '<div class="pol" style="height: 330px; margin-top: -48px; transform: rotate(-2deg)">' + (isPh(feat, 'photo') ? mkTag : '') + '<img class="c" src="' + esc(fp) + '" alt="' + esc(feat.name) + '"></div>'
      : '<span class="st sp" style="align-self: flex-start; margin-top: 44px; font-size: 20px; color: #C8202F">Featured special</span>';
    el.innerHTML = pic + '<div style="display: flex; align-items: baseline; justify-content: space-between; gap: 16px; margin-top: 16px"><h3 class="h" style="font-size: clamp(36px,4.4vw,48px)">' + esc(feat.name) + '</h3><span class="h" style="font-size: 68px; color: #C8202F">' + esc(feat.price) + '</span></div><p style="font-size: 20px">' + esc(feat.description) + '</p>';
  });
  $$('[data-specials="dessert"]').forEach((el) => { el.textContent = stale || !S.dessert ? '' : 'Dessert: ' + S.dessert; });
  $$('[data-specials="dessert-row"]').forEach((el) => {
    if (stale || !S.dessert) { el.hidden = true; return; }
    const dp = pick(S, 'dessert_photo', 'dessert_placeholder');
    el.hidden = false; el.style.gridTemplateColumns = dp ? '' : 'minmax(0,1fr)';
    el.innerHTML = (dp ? '<div class="pol">' + (isPh(S, 'dessert_photo') ? '<span class="mk">Placeholder</span>' : '') + '<img src="' + esc(dp) + '" alt="Dessert"></div>' : '') + '<div><span class="st" style="font-size: 16px; color: #8A1C28">Dessert specials</span><p>' + esc(S.dessert.replace(/\.$/, '')) + '.</p></div>';
  });
}

function renderDeals() {
  const D = DATA.deals;
  if (!Array.isArray(D)) return;
  $$('[data-deals]').forEach((el) => {
    const home = el.dataset.deals === 'home';
    el.innerHTML = D.map((r, i) => home
      ? '<button type="button" aria-pressed="false"><span class="st" style="flex: 0 0 56px; font-size: 20px">' + esc(r.day) + '</span><span class="d" style="flex: 1; min-width: 0; font-size: 26px">' + esc(r.item) + (r.extra && String(r.price) !== '241' ? ' <span class="m fx" style="text-transform: none; font-weight: 400"><span class="fx-dot">· </span>' + esc(r.extra) + '</span>' : '') + '</span>' + flaps(r.price, true) + '</button>'
      : '<div style="display: flex; align-items: center; justify-content: space-between; gap: 12px; border-top: 1px solid #2A4270; padding-top: 12px"><span><span class="st" style="font-size: 16px; color: #C9A66B">' + esc(r.day + ' · ' + r.name) + '</span><span class="d" style="display: block; font-size: 26px">' + esc(r.item) + '</span></span>' + flaps(r.price) + '</div>').join('');
  });
}

const DAYNAME = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];
function setupFuel() {
  const D = DATA.deals, host = $('[data-deals="home"]'), img = $('[data-fu-img]');
  if (!Array.isArray(D) || !host || !img) return;
  const bs = $$('button', host), t = dayStart().getDay();
  const show = (i) => {
    const r = D[i], full = DAYNAME.find((d) => d.startsWith(r.day)) || r.day;
    bs.forEach((b, j) => b.setAttribute('aria-pressed', j === i ? 'true' : 'false'));
    $('[data-fu-day]').textContent = (DAYNAME[t] === full ? 'Today · ' : full + ' · ') + r.name;
    $('[data-fu-p]').textContent = String(r.price).replace('241', '2 for $1');
    const sign = $('.fu-sign'); if (sign) sign.classList.toggle('stk', String(r.price) === '241');
    $('[data-fu-w]').textContent = r.item;
    $('[data-fu-a]').textContent = r.extra === '2 for $1' ? 'Two drinks for $1' : (r.extra ? r.extra.charAt(0).toUpperCase() + r.extra.slice(1) : '');
    const p = pick(r, 'photo', 'placeholder'), box = img.parentNode, old = $('.mk', box);
    if (old) old.remove();
    img.hidden = !p;
    if (p) { img.src = p; img.alt = r.alt || r.item; img.className = r.fit || ''; if (isPh(r, 'photo')) box.insertAdjacentHTML('afterbegin', mkTag); }
    clear();
  };
  /* cut-out pictures stop above the price sign, so the sign never covers a label */
  const clear = () => { const sg = $('.fu-sign'); if (sg) img.parentNode.style.setProperty('--fu-sign', sg.offsetHeight + 'px'); };
  addEventListener('resize', clear);
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(clear);
  bs.forEach((b, i) => b.addEventListener('click', () => show(i)));
  let start = 0;
  for (let k = 0; k < 7; k++) { const nm = DAYNAME[(t + k) % 7], hit = D.findIndex((r) => nm.startsWith(r.day)); if (hit >= 0) { start = hit; break; } }
  show(start);
}

/* three rooms: the frame shows the chosen room and turns to the next every few seconds */
function setupRooms() {
  const bs = $$('[data-rooms] button'), im = $$('[data-frame] > img'), cap = $('[data-frame-cap]');
  if (!bs.length || bs[0].dataset.ready) return;
  let cur = 0, tm;
  const go = (i) => { cur = i; bs.forEach((b, j) => b.setAttribute('aria-pressed', j === i ? 'true' : 'false')); im.forEach((m, j) => m.classList.toggle('on', j === i)); if (cap) { $('.d', cap).textContent = $('.st', bs[i]).textContent; $('.m', cap).textContent = bs[i].dataset.cap; } };
  bs.forEach((b, i) => { b.dataset.ready = '1'; b.addEventListener('click', () => { clearInterval(tm); go(i); }); });
  let picked = false; const run = () => { clearInterval(tm); if (!reduced && !picked) tm = setInterval(() => go((cur + 1) % bs.length), 4500); };
  bs.forEach((b) => b.addEventListener('click', () => { picked = true; }));
  const box = bs[0].closest('section') || bs[0].parentElement;
  ['pointerenter', 'focusin'].forEach((ev) => box.addEventListener(ev, () => clearInterval(tm)));
  ['pointerleave', 'focusout'].forEach((ev) => box.addEventListener(ev, run));
  run();
}

/* hangar hours: mark today's row and list the holiday closures in the next month */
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

function renderTonight() {
  const el = $('[data-tonight]'), E = DATA.events || [];
  if (!el || !E.length) return;
  const names = { SUN: 'Sunday', MON: 'Monday', TUE: 'Tuesday', WED: 'Wednesday', THU: 'Thursday', FRI: 'Friday', SAT: 'Saturday' };
  const t = dayStart().getDay(), U = upcoming(E);
  if (!U.length) return;
  const first = U[0], rows = U.filter((r) => r._t === first._t);
  const shutToday = closureOn(dayStart());
  const label = (first.today ? 'Today · ' : 'Next up · ') + names[first.day] + ' ' + first.when;
  const deal = (DATA.deals || []).find((r) => r.day.toUpperCase() === DAYS[t].toUpperCase());
  el.innerHTML = (shutToday ? '<span class="st" style="font-size: 16px; color: #C8202F">Today</span><span class="d" style="font-size: 26px; margin-bottom: 14px">' + esc(shutToday.note) + '</span>' : '') + '<span class="st" style="font-size: 16px; color: #8A1C28">' + esc(label) + '</span>' +
    rows.map((r) => '<h3 class="h" style="font-size: 36px; margin-top: 6px">' + esc(r.flight.charAt(0) + r.flight.slice(1).toLowerCase()) + '</h3><span class="m">' + esc(r.time.replace('P', ' PM').replace('AM', ' AM') + ' · ' + gateName(r.gate)) + '</span>').join('') +
    (function () {
      const txt = deal ? deal.name : (t >= 1 && t <= 5 ? 'Happy hour, 11 to 6' : '');
      const say = deal ? (deal.tonight || deal.item + ' ' + deal.price.replace('241', '2 for $1')) : '';
      return txt ? '<span class="st" style="font-size: 16px; color: #8A1C28; margin-top: 18px; padding-top: 14px; border-top: 1px solid rgba(19,41,75,.4)">Today’s deal</span><span class="d" style="font-size: 26px">' + esc(txt) + '</span>' + (say ? '<p style="margin-top: 4px">' + esc(say) + '</p>' : '') : '';
    }()) +
    (function () {
      const tp = deal && !shutToday ? pick(deal, 'tonight_photo', 'tonight_placeholder') : '';
      return tp ? '<div class="pol" style="height: 220px; margin: 18px 0 6px; transform: rotate(1.5deg)">' + (isPh(deal, 'tonight_photo') ? mkTag : '') + '<img class="c" src="' + esc(tp) + '" alt="' + esc(deal.tonight_alt || deal.name) + '"></div>' : '';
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
    const drinks = (H.cocktails || []).map((c) => '<div style="padding: 14px 0; border-bottom: 1px solid #2A4270"><h4 class="d" style="font-size: 26px">' + esc(c.name) + '</h4><p style="font-size: 16px; color: #E9DFC6">' + esc(c.description) + '</p></div>').join('');
    const figs = (H.cocktails || []).map((c) => '<figure>' + (c.photo ? '<img loading="lazy" src="' + esc(c.photo) + '" alt="' + esc(c.alt || c.name) + '">' : '') + '<h3 class="d">' + esc(c.name) + '</h3><p>' + esc(c.description) + '</p></figure>').join('');
    /* menu page: the same four pictures as the home page when every drink has one, else the plain list */
    if (el.dataset.holiday === 'cocktails') { const pics = (H.cocktails || []).length && H.cocktails.every((c) => c.photo); el.innerHTML = '<h3 class="st" style="grid-column: 1 / -1; font-size: 20px; color: #C9A66B; margin-bottom: ' + (pics ? 20 : 4) + 'px">Holiday cocktails, through ' + esc(until.toLocaleDateString('en-US', { month: 'long', day: 'numeric' })) + '</h3>' + (pics ? '<div class="hdrinks" style="grid-column: 1 / -1">' + figs + '</div>' : drinks); return; }
    const slot = $('[data-holiday-body]', el);
    if (!slot) return;
    const blurb = $('[data-holiday-blurb]', el); if (blurb && H.blurb) blurb.textContent = H.blurb;
    slot.innerHTML = figs;
    startSnow($('[data-snow]', el));
  });
}

/* falling snow behind the holiday drinks; off under reduced motion */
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

/* Google rating in the hero and the reviews section, from data/reviews.json */
function renderReviews() {
  const R = DATA.reviews;
  if (!R || !R.rating) return;
  const r = Math.max(0, Math.min(5, Number(R.rating)));
  $$('[data-rate]').forEach((el) => {
    $('[data-rate-n]', el).textContent = r.toFixed(1);
    $('[data-rate-c]', el).textContent = R.count + ' Google reviews';
    const clip = $('[data-rate-clip]', el); if (clip) clip.setAttribute('width', String(Math.floor(r) * 23 + (r - Math.floor(r)) * 20));
    el.setAttribute('aria-label', 'Rated ' + r.toFixed(1) + ' out of 5 from ' + R.count + ' Google reviews');
  });
  const el = $('[data-reviews]');
  if (!el || !(R.quotes || []).length) return;
  el.hidden = false;
  $('[data-reviews-rating]', el).textContent = r.toFixed(1);
  $('[data-reviews-count]', el).textContent = 'out of 5, from ' + R.count + ' Google reviews';
  $('[data-reviews-topics]', el).textContent = (R.topics || []).length ? 'People mention the ' + R.topics.join(', ').replace(/, ([^,]*)$/, ' and $1') + '.' : '';
  if (R.url) $('[data-reviews-link]', el).href = R.url;
  $('[data-reviews-quotes]', el).innerHTML = R.quotes.map((q) => '<blockquote><p>“' + esc(q.text) + '”</p><cite class="d">' + esc(q.name) + ' · Google review</cite></blockquote>').join('');
}

/* junior pilots: the eaglet lets go of his toy plane; it glides across the banner and lands beside "See the kids menu" */
(function setupToss() {
  const f = $('.kfig'), p = f && $('.kfly', f), cue = $('.kids-cue'), box = f && f.closest('details');
  if (!p || !cue || !box || reduced || !p.animate) return;
  let landed = false;
  const dest = () => {
    p.style.transform = '';
    const a = p.getBoundingClientRect(), c = cue.getBoundingClientRect(), b = box.getBoundingClientRect();
    const s = Math.min(0.7, Math.max(0.42, (b.right - c.right - 30) / a.width));
    return { x: c.right + 12 + a.width * s / 2 - (a.left + a.width / 2), y: c.bottom + 3 - a.height * s / 2 - (a.top + a.height / 2), s };
  };
  const at = (d, x, y, r, s) => 'translate(' + x.toFixed(1) + 'px,' + y.toFixed(1) + 'px) rotate(' + r.toFixed(1) + 'deg) scale(' + s.toFixed(3) + ')';
  const fly = () => {
    if (landed) return; landed = true;
    const d = dest(), kf = [], N = 16;
    for (let i = 0; i <= N; i++) { const k = i / N, u = 1 - k, e = k * k * (3 - 2 * k); kf.push({ transform: at(d, 2 * u * k * d.x * 0.4 + k * k * d.x, 2 * u * k * -30 + k * k * d.y, -20 * Math.sin(Math.PI * Math.min(1, k * 1.25)) * (k < 0.8 ? 1 : 1) - 12 * e, 1 + (d.s - 1) * e) }); }
    const an = p.animate(kf, { duration: 2600, easing: 'cubic-bezier(.4,.05,.3,1)', fill: 'forwards' });
    an.onfinish = () => { p.style.transform = kf[N].transform; an.cancel(); };
  };
  window.addEventListener('resize', () => { if (landed && !p.getAnimations().length) { const d = dest(); p.style.transform = at(d, d.x, d.y, -12, d.s); } });
  f.addEventListener('pointerenter', fly); box.addEventListener('toggle', fly);
  if ('IntersectionObserver' in window) { const io = new IntersectionObserver((es) => { if (es[0].isIntersecting) { io.disconnect(); setTimeout(fly, 700); } }, { threshold: 0.6 }); io.observe(f); }
})();

/* arriving on a #section from another page: settle on it once everything above has its final height */
(function settleHash() {
  let touched = false; ['wheel', 'touchstart', 'keydown'].forEach((ev) => window.addEventListener(ev, () => { touched = true; }, { once: true, passive: true }));
  const settle = () => {
    const id = location.hash.slice(1), el = id && id !== 'replay' && document.getElementById(id);
    if (!el || touched || $('.intro')) return;
    const pad = parseFloat(getComputedStyle(document.documentElement).scrollPaddingTop) || 0;
    if (Math.abs(el.getBoundingClientRect().top - pad) > 8) el.scrollIntoView({ behavior: 'instant', block: 'start' });
  };
  /* pictures further up the page can still be arriving, so check again a few times */
  window.addEventListener('load', () => [350, 1000, 2000, 3500].forEach((ms) => setTimeout(settle, ms)));
})();

/* menu page: the section row that stays at the top marks where you are */
(function menuChips() {
  const nav = $('.mchips'); if (!nav || !('IntersectionObserver' in window)) return;
  const links = [...nav.querySelectorAll('a')], secs = links.map((a) => document.getElementById(a.hash.slice(1))).filter(Boolean);
  let cur = null;
  const mark = () => {
    const line = innerHeight * 0.35; let on = null;
    secs.forEach((s) => { if (s.getBoundingClientRect().top <= line) on = s; });
    if (on === cur) return; cur = on;
    links.forEach((a) => { const hit = !!on && a.hash === '#' + on.id; a.classList.toggle('on', hit); if (hit) a.setAttribute('aria-current', 'true'); else a.removeAttribute('aria-current'); });
    const a = on && links.find((l) => l.hash === '#' + on.id);
    if (a && nav.scrollWidth > nav.clientWidth) nav.scrollLeft = a.offsetLeft - (nav.clientWidth - a.offsetWidth) / 2;
  };
  let tick = 0; const later = () => { if (tick) return; tick = setTimeout(() => { tick = 0; mark(); }, 90); };
  window.addEventListener('scroll', later, { passive: true }); window.addEventListener('hashchange', later);
  mark();
})();

/* menu page: a link to #kids opens the kids menu where it sits */
function openKids() { const k = document.getElementById('kids'); if (k && location.hash === '#kids') k.open = true; }
window.addEventListener('hashchange', openKids); openKids();
document.addEventListener('click', (e) => { const a = e.target.closest && e.target.closest('a[href="#kids"]'); const k = a && document.getElementById('kids'); if (k) k.open = true; });

function renderContent() { paintHours(); setupBoards(); renderMenu(); renderPrices(); renderSpecials(); renderDeals(); renderTonight(); renderHoliday(); renderReviews(); setupFuel(); setupRooms(); renderVisit(); }
renderContent();
const FILES = ['settings', 'events', 'deals', 'specials', 'menu', 'holiday', 'reviews'];
const BASE = (document.currentScript && document.currentScript.src.replace(/js\/site\.js.*$/, '')) || '';
Promise.all(FILES.map((k) => fetch(BASE + 'data/' + k + '.json', { cache: 'no-cache' }).then((r) => (r.ok ? r.json() : null)).catch(() => null)))
  .then((res) => { let got = false; res.forEach((d, i) => { if (d) { DATA[FILES[i]] = d; got = true; } }); if (got) renderContent(); });

/* ---------- the fly-by above "Look for the plane" (Motion, loaded only when the strip is near) ---------- */
function setupFlyby() {
  const lane = $('[data-fly]'); if (!lane || reduced || !('IntersectionObserver' in window)) return;
  const pl = $('.fly-pl', lane), svg = $('.fly-tr', lane), trails = $$('path', svg), LEN = [0.3, 0.18, 0.08];
  const canRise = !!(window.CSS && CSS.supports && CSS.supports('overflow', 'clip'));
  let total = 0, pw = 0, ph = 0, W = 0, anim = null;
  const build = () => {
    W = lane.clientWidth; const H = lane.clientHeight; pw = pl.offsetWidth; ph = pl.offsetHeight;
    svg.setAttribute('viewBox', '0 0 ' + W + ' ' + H);
    const box = lane.getBoundingClientRect(), row = lane.previousElementSibling, plate = row && row.firstElementChild, note = $('#visit .vh-hd p');
    const pts = [], add = (x, y) => pts.push(x.toFixed(1) + ' ' + y.toFixed(1));
    const x0 = W + pw * 0.8, x1 = -pw * 0.5 - W * LEN[0];
    // Wide screens: the empty band right of centre, from the waypoint row down to the address line, has room for a loop.
    let R = 0, cx = 0, mid = 0;
    if (canRise && W >= 1000 && plate && note) {
      const nr = note.getBoundingClientRect(), pr = plate.getBoundingClientRect();
      if (nr.left - box.left >= W / 2 - 2) {
        const top = row.getBoundingClientRect().top - box.top + 8, bot = nr.top - box.top - 12, half = (bot - top) / 2 - 6;
        mid = (top + bot) / 2;
        R = Math.min(pw * 0.55, half - pw * 0.3, Math.sqrt(Math.max(0, half * half - pw * pw * 0.47)));
        const reach = Math.sqrt(R * R + pw * pw * 0.47);
        cx = Math.max(W * 0.76, pr.right - box.left + reach + R * 0.45 + 12);
        if (R < pw * 0.36 || cx + reach > W - 8) R = 0;
      }
    }
    if (R) {
      const yb = mid + R, drift = R * 0.45, xe = cx - drift, yEnd = H * 0.18;
      // in from the right, almost level
      for (let i = 0; i < 24; i++) { const t = i / 24; add(x0 + (cx - x0) * t, yb - H * 0.05 * Math.pow(Math.sin(Math.PI * t), 2)); }
      // the loop: up the far side, over the top and back down, carried on a little
      for (let i = 0; i < 56; i++) { const f = i / 56 * Math.PI * 2; add(cx - R * Math.sin(f) - drift * i / 56, mid + R * Math.cos(f)); }
      // out to the left on one smooth climb that levels off before the heading (no wobble: Brandon, 20 Dec, it must not look like he is struggling)
      for (let i = 0; i <= 60; i++) { const t = i / 60, u = Math.min(1, t / 0.5), e = u * u * (3 - 2 * u); add(xe + (x1 - xe) * t, yb - (yb - yEnd) * e); }
    } else {
      // narrow screens: one slow, shallow rise and fall inside the strip
      const A = Math.min(Math.max(4, (H - ph) / 2 - 3), H * 0.08);
      for (let i = 0; i <= 80; i++) { const k = i / 80; add(x0 + (x1 - x0) * k, H * 0.52 + A * Math.sin(k * Math.PI * 1.5 + 0.2) - H * 0.06 * k); }
    }
    const d = 'M' + pts.join('L'); trails.forEach((p) => p.setAttribute('d', d));
    total = trails[0].getTotalLength();
    trails.forEach((p, i) => { p.style.strokeDasharray = (W * LEN[i]) + ' ' + (total * 2); });
  };
  const frame = (v) => {
    const s = v * total, path = trails[0], p = path.getPointAtLength(s), a = path.getPointAtLength(Math.max(0, s - 3)), b = path.getPointAtLength(Math.min(total, s + 3));
    const dir = Math.atan2(b.y - a.y, b.x - a.x); // which way he is heading; the picture faces left
    pl.style.transform = 'translate3d(' + (p.x - pw * 0.7) + 'px,' + (p.y - ph * 0.5) + 'px,0) rotate(' + (dir * 180 / Math.PI - 180) + 'deg) rotateX(' + (-Math.sin(dir) * 8) + 'deg)';
    trails.forEach((t, i) => { t.style.strokeDashoffset = W * LEN[i] - (s - pw * 0.12); });
  };
  const start = () => {
    const M = window.Motion; if (!M || !M.animate || !M.inView) { lane.classList.remove('wait'); return; }
    build(); lane.classList.add('go'); frame(0); lane.classList.remove('wait');
    if ('ResizeObserver' in window) new ResizeObserver(() => { if (lane.clientWidth !== W) build(); }).observe(lane);
    M.inView(lane, () => {
      build(); lane.classList.add('on');
      anim = M.animate(0, 1, { duration: Math.max(9, Math.min(24, total / 170)), ease: 'linear', repeat: Infinity, repeatDelay: 3, onUpdate: frame });
      return () => { if (anim) anim.stop(); lane.classList.remove('on'); };
    });
  };
  lane.classList.add('wait');
  const io = new IntersectionObserver((es) => {
    if (!es[0].isIntersecting) return; io.disconnect();
    const sc = document.createElement('script'); sc.src = 'js/vendor/motion-15.0.3.min.js'; sc.onload = start; sc.onerror = () => lane.classList.remove('wait'); document.head.appendChild(sc);
  }, { rootMargin: '900px 0px' });
  io.observe(lane);
}
setupFlyby();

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
  if (!$('[data-send]', form)) { form.addEventListener('submit', (e) => e.preventDefault()); return; }
  form.addEventListener('submit', (e) => {
    e.preventDefault();
    let ok = true, k = 0;
    $$('.err', form).forEach((n) => n.parentNode.removeChild(n));
    const flag = (inp, msg) => { ok = false; const n = document.createElement('span'); n.className = 'err'; n.id = 'err-' + (++k); n.textContent = msg; inp.insertAdjacentElement('afterend', n); inp.setAttribute('aria-invalid', 'true'); inp.setAttribute('aria-describedby', n.id); };
    $$('input, select, textarea', form).forEach((inp) => { inp.removeAttribute('aria-invalid'); inp.removeAttribute('aria-describedby'); });
    $$('[data-required]', form).forEach((inp) => { if (!inp.value.trim()) flag(inp, 'Please add ' + inp.dataset.required + ' so we can confirm.'); });
    $$('[data-min]', form).forEach((inp) => { if (inp.value.trim() && !(Number(inp.value) >= Number(inp.dataset.min))) flag(inp, 'Please enter ' + inp.dataset.min + ' or more.'); });
    const done = $('[data-if="sent"]', form);
    if (done) done.hidden = !ok;
    if (!ok) { const first = $('[aria-invalid="true"]', form); if (first) first.focus(); }
  });
});

/* ---------- the intro: final approach ---------- */
// Engine sound for the opening sequence. Browsers start video silent, so it stays off until the visitor turns it on.
const engine = { on: false, ctx: null, gain: null, buf: null, src: null, loading: null };
function intro() {
  const im = Object.assign({}, DATA.intro), net = navigator.connection;
  // data saver or a slow connection: the stills carry the sequence, no video is fetched
  if (net && (net.saveData || /(^|-)2g$|^3g$/.test(net.effectiveType || ''))) { delete im.city; delete im.landing; }
  introMark();
  const o = document.createElement('div'); o.className = 'intro'; o.setAttribute('role', 'dialog'); o.setAttribute('aria-modal', 'true'); o.setAttribute('aria-label', 'Opening sequence');
  const L = (cls, inner) => '<div class="lay ' + cls + '">' + inner + '</div>';
  // on an upright phone the food uses the tall frames, where the dish spans the width
  const tall = innerHeight > innerWidth * 1.15, fd = (n) => (tall && im['food' + n + 'p']) || im['food' + n];
  const pic = (src, pos) => '<img class="c" alt="" src="' + src + '"' + (pos ? ' style="object-position:' + pos + '"' : '') + '>';
  // the fly-over clip opens the sequence when the page has one; without it the timeline is unchanged
  const city = im.city ? L('i-bv', '<video class="c" muted playsinline preload="auto" src="' + im.city + '" style="object-position:60% 50%"></video>') : '';
  o.innerHTML = '<div class="stage">' +
    L('i-fl', pic(im.flight, '58% 50%') + '<div class="sun"></div><canvas class="wisp"></canvas>') + city +
    L('i-ck', pic(im.cockpit, '60% 40%') + '<div class="glow"></div><div class="scr"></div>') +
    L('i-ap', '<canvas class="app"></canvas>') + (im.landing ? L('i-lv', '<video class="c" muted playsinline preload="auto"' + (im.city ? '' : ' src="' + im.landing + '"') + '></video>') : '') +
    L('i-rn', pic(im.runway, '70% 60%')) +
    L('i-f1', pic(fd(1))) + L('i-f2', pic(fd(2))) + L('i-f3', pic(fd(3))) +
    L('i-br', pic(im.bar, '50% 0%;transform-origin:50% 0%') + '<div class="scr"></div>') +
    '</div><div class="vig"></div><div class="grain"></div><div class="flash"></div><div class="bar t"></div><div class="bar b"></div>' +
    '<p class="st cap"></p>' +
    '<div class="warn"><span class="st lamp">Low fuel</span><span class="m l1">Tank: nearly empty. Pilot: hungry and thirsty.</span><span class="m l2">Nearest refueling station:</span><span class="h l3">The Landing Strip</span><span class="s l4">Bar &amp; Grill</span><span class="m l5">Middle River, MD · Runway 15 · Turning inbound</span></div>' +
    '<div class="ttl"><span class="s">Middle River’s #1</span><span class="h">Refueling<br>station.</span></div>' +
    '<div class="hud m"><span class="x">ALT <b class="alt">2400</b> FT</span><span class="x">HDG <b class="hdg">330</b>°</span><span>FUEL <b class="fu">4</b>%</span></div>' +
    '<div class="ctl">' + (im.sound && (window.AudioContext || window.webkitAudioContext) ? '<button type="button" class="m snd" aria-pressed="false">Sound on</button>' : '') + '<button type="button" class="m skip">Skip to landing</button></div>';
  document.body.appendChild(o); document.documentElement.style.overflow = 'hidden';
  const q = (s) => $(s, o), lay = {}; ['fl', 'ck', 'ap', 'rn', 'f1', 'f2', 'f3', 'br'].forEach((k) => { lay[k] = q('.lay.i-' + k); });
  const vid = q('.i-bv video'); if (vid) lay.bv = q('.lay.i-bv');
  // the landing clip replaces the drawn approach and the runway still when the page has one and it is ready
  const lvid = q('.i-lv video'); if (lvid) lay.lv = q('.lay.i-lv');
  let LV = false, lvOn = false, lvSet = false, TD = 8.8; // TD: the moment the wheels touch
  // one clip at a time: the landing clip starts loading once the fly-over can play, and has until the approach to be ready
  if (vid && lvid) { const next = () => { if (!lvid.getAttribute('src')) lvid.src = im.landing; }; if (vid.readyState >= 3) next(); else { vid.addEventListener('canplaythrough', next, { once: true }); vid.addEventListener('error', next, { once: true }); setTimeout(next, 5000); } }
  let B = 0; // seconds of fly-over before the old timeline starts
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
  // the food runs from F0 to F1, FD seconds a dish; everything after it starts S later than it used to
  const F0 = 10.6, FD = 1.9, F1 = F0 + 3 * FD, S = F1 - 12.25, DUR = 14.6 + S; let t0 = 0, raf = 0, done = false, n = 0;
  const end = () => { if (done) return; done = true; cancelAnimationFrame(raf); sStop(); if (vid) vid.pause(); if (lvid) lvid.pause(); window.removeEventListener('resize', size); window.removeEventListener('resize', seat); introMark(); o.classList.add('out'); document.documentElement.style.overflow = ''; setTimeout(() => o.remove(), 800); };
  q('.skip').addEventListener('click', end);
  try { q('.skip').focus({ preventScroll: true }); } catch (e) {}
  // the engine runs while the plane is in the air and winds down once it has landed; nothing plays over the food or the bar
  const snd = q('.snd');
  const sStop = () => { if (engine.src) { try { engine.src.stop(); } catch (e) { /* never started */ } engine.src.disconnect(); engine.src = null; } };
  const sStart = () => { if (!engine.on || done || engine.src || !engine.buf) return; const s = engine.ctx.createBufferSource(); s.buffer = engine.buf; s.loop = true; s.connect(engine.gain); engine.gain.gain.value = 0; s.start(0, 0.3); engine.src = s; };
  const sOn = () => {
    if (!engine.ctx) { engine.ctx = new (window.AudioContext || window.webkitAudioContext)(); engine.gain = engine.ctx.createGain(); engine.gain.gain.value = 0; engine.gain.connect(engine.ctx.destination); }
    // iPhones mute Web Audio when the ring switch is on silent; the visitor asked for sound, so play it the way a video would
    try { if (navigator.audioSession) navigator.audioSession.type = 'playback'; } catch (e) { /* older Safari */ }
    if (engine.ctx.state === 'suspended') engine.ctx.resume();
    if (!engine.loading) engine.loading = fetch(im.sound).then((r) => r.arrayBuffer()).then((b) => new Promise((res, rej) => engine.ctx.decodeAudioData(b, res, rej))).then((b) => { engine.buf = b; }).catch(() => { engine.loading = null; });
    engine.loading.then(sStart);
  };
  const sShow = () => { snd.setAttribute('aria-pressed', engine.on ? 'true' : 'false'); snd.textContent = engine.on ? 'Sound off' : 'Sound on'; };
  if (snd) { sShow(); if (engine.on) sOn(); snd.addEventListener('click', () => { engine.on = !engine.on; sShow(); if (engine.on) sOn(); else sStop(); }); }
  document.addEventListener('keydown', function esc(e) { if (e.key === 'Escape') { end(); document.removeEventListener('keydown', esc); } });
  const say = (txt, a) => { if (a > 0 && cap.textContent !== txt) cap.textContent = txt; };
  const frame = (now) => {
    const R = (now - t0) / 1000, T = Math.min(DUR, R - B); n++;
    if (lvid && !lvSet && T >= 5.5) { lvSet = true; if (lvid.readyState >= 3) { LV = true; TD = 5.5 + (+im.landingTouch || 2.8); } }
    const O = { fl: fade(T, 0, 0.9, 2.8, 3.4), ck: fade(T, 2.8, 3.4, 5.5, 6.1), ap: !LV && T < TD ? cl((T - 5.5) / 0.6) : 0, rn: !LV && T >= TD && T < 10.6 ? 1 : 0,
      f1: T >= F0 && T < F0 + FD + 0.6 ? 1 : 0, f2: T < F0 + 2 * FD + 0.6 ? cl((T - F0 - FD) / 0.5) : 0, f3: T < F1 ? cl((T - F0 - 2 * FD) / 0.5) : 0, br: T >= F1 ? 1 : 0 };
    if (lay.bv) { O.bv = B ? cl(Math.min(R / 0.5, 1 - (R - B) / 0.9)) : 0; if (O.bv > 0) vid.style.transform = 'scale(' + (1.03 + 0.03 * R / B) + ')'; }
    if (lay.lv) { O.lv = LV && T < F0 + 0.6 ? cl((T - 5.5) / 0.6) : 0; if (LV && !lvOn && T >= 5.5) { lvOn = true; try { lvid.currentTime = 0; const pr = lvid.play(); if (pr && pr.catch) pr.catch(() => {}); } catch (e) { /* stays on its first frame */ } } if (O.lv > 0 && tall) lvid.style.objectPosition = lerp(52, 78, ss((T - 5.5) / 5)) + '% 50%'; }
    if (snd) { const p = T < TD ? 0 : cl((T - TD) / Math.min(2, F0 - 0.2 - TD)); if (engine.src) { const thr = ss((T - 4.4) / 2.4), blip = Math.exp(-Math.pow((T - TD + 0.9) / 0.35, 2)); /* throttled back on final, a touch of power before the flare, cut at touchdown */ engine.gain.gain.setTargetAtTime(cl(R / 0.8) * (1 - 0.45 * thr + 0.1 * blip) * (1 - p) * (1 - p), engine.ctx.currentTime, 0.04); engine.src.playbackRate.value = 1 - 0.14 * thr + 0.03 * blip - 0.22 * p; if (p >= 1) sStop(); } snd.style.visibility = p >= 1 ? 'hidden' : ''; }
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
    if (O.rn) { const p = (T - TD) / 1.8; first('rn').style.transform = 'scale(' + (1.04 + 0.06 * p) + ')'; altFt = 0; }
    // 5. refuel: food, then the bar
    ['f1', 'f2', 'f3'].forEach((k, i) => { if (O[k]) first(k).style.transform = 'scale(' + (1 + 0.07 * cl((T - F0 - i * FD) / (FD + 0.6))) + ')'; });
    if (O.br) first('br').style.transform = 'scale(' + (1.16 - 0.06 * ss((T - F1) / 2.3)) + ') translateX(9%)';
    if (LV && T >= 5.5) altFt = lerp(480, 0, cl((T - 5.5) / (TD - 5.5)));
    if (T >= TD) altFt = 0;
    const a1 = fade(T, 0.7, 1.1, 1.8, 2.1), a3 = fade(T, 6.1, 6.5, TD - 0.3, TD), a4 = fade(T, TD + 0.15, TD + 0.3, 10.4, 10.6), a5 = T >= F0 && T < F1 ? 1 : 0;
    const a0 = B ? fade(R, 0.6, 1.0, B - 0.9, B - 0.4) : 0;
    say('Evening patrol · Over Baltimore', a0); say(B ? 'Approaching Middle River' : 'Evening patrol · Over Middle River, Maryland', a1); say(T < TD - 1.2 ? 'Final approach · Runway 15' : 'Cleared to land', a3); say('Wheels down, glasses up', a4); say('Now refueling', a5);
    cap.style.opacity = Math.max(a0, a1, a3, a4, a5);
    ttl.style.opacity = cl((T - F1 - 0.35) / 0.5); ttl.style.transform = 'translateY(' + (1 - ss((T - F1 - 0.35) / 0.6)) * 14 + 'px)';
    alt.textContent = String(Math.max(0, Math.round(altFt / 10) * 10)).padStart(4, '0');
    hdg.textContent = String(Math.round(T < 2.8 ? 330 : T < 5.5 ? lerp(330, 150, (T - 2.8) / 2.7) : 150 + (T < TD ? Math.sin(T * 2) : 0))).padStart(3, '0');
    fu.textContent = Math.round(T < F0 ? lerp(4, 1, T / F0) : lerp(1, 100, ss((T - F0) / (F1 - F0 + 0.95))));
    hud.style.opacity = 1 - cl((T - 13.7 - S) / 0.4);
    // engine vibration, touchdown jolt, grain, flash, letterbox
    const jolt = T >= TD - 0.05 && T < TD + 1.4 ? 15 * Math.exp(-(T - TD + 0.05) * 4.5) : 0, vib = T < TD - 0.05 ? 0.7 + (O.ap > 0 ? 0.9 : 0) : 0;
    stage.style.transform = 'translate(' + (Math.sin(T * 61) * vib + Math.sin(T * 47) * jolt * 0.3) + 'px,' + (Math.sin(T * 53) * vib + Math.sin(T * 38) * jolt) + 'px)';
    if (n % 2 === 0) grain.style.backgroundPosition = Math.round(Math.random() * 128) + 'px ' + Math.round(Math.random() * 128) + 'px';
    flash.style.opacity = Math.max(0.5 * fade(T, 10.52, 10.62, 10.66, 10.95), 0.25 * fade(T, F1 - 0.05, F1 + 0.01, F1 + 0.05, F1 + 0.25));
    const bo = ss((T - 13.7 - S) / 0.7); bt.style.transform = 'translateY(' + (-100 * bo) + '%)'; bb.style.transform = 'translateY(' + (100 * bo) + '%)';
    if (T >= DUR) end(); else raf = requestAnimationFrame(frame);
  };
  // hold on black until the pictures are in and the tab is on screen, then start the clock
  const ready = Promise.all($$('img', o).map((x) => x.complete ? 1 : new Promise((res) => { x.onload = x.onerror = res; }))
    .concat([vid || lvid].filter(Boolean).map((v) => new Promise((res) => { if (v.readyState >= 3) res(); else { v.addEventListener('canplaythrough', res, { once: true }); v.addEventListener('error', res, { once: true }); } }))));
  const wait = new Promise((res) => setTimeout(res, 5000));
  const seat = () => { const h1 = $('.hx h1'), r = h1 && h1.getBoundingClientRect(); const ok = r && r.top > 0 && r.bottom < innerHeight && r.width > 0; ttl.style.cssText = ok ? 'left:' + r.left + 'px;top:' + r.top + 'px;width:' + r.width + 'px;right:auto;bottom:auto' : ''; };
  window.addEventListener('resize', seat);
  const go = () => {
    if (done) return; seat();
    // play the clip only if it is ready; otherwise skip straight to the stills
    if (vid && vid.readyState >= 3) { B = 3.6; try { vid.currentTime = 0; const pr = vid.play(); if (pr && pr.catch) pr.catch(() => {}); } catch (e) { /* stays on its first frame */ } }
    t0 = performance.now(); raf = requestAnimationFrame(frame);
  };
  Promise.race([ready, wait]).then(() => {
    if (document.visibilityState === 'visible') go();
    else document.addEventListener('visibilitychange', function vis() { if (document.visibilityState === 'visible') { document.removeEventListener('visibilitychange', vis); go(); } });
  });
}
if (document.body.dataset.page === 'home') {
  const replay = location.hash === '#replay';
  /* a link to a section (the Hours link, for one) goes straight there and never plays it */
  const toSection = location.hash.length > 1 && !replay;
  if (!reduced && DATA.intro && (replay || (!introSeen() && !toSection))) intro();
  $$('[data-replay]').forEach((a) => a.addEventListener('click', (e) => { e.preventDefault(); if (!$('.intro')) { window.scrollTo(0, 0); intro(); } }));
}
}
