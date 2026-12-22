const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
const byId = Object.fromEntries(ITEMS.map(i => [i.id, i]));
const secOf = i => SECTIONS.find(s => s.id === i.s);
const calm = matchMedia('(prefers-reduced-motion:reduce)').matches;
const money = n => (Math.round(n * 100) / 100).toString();
const VB = 'viewBox="0 -16 160 206"';

/* ---------- drawings ---------- */
const TOPS = {
  heart: ['#b9753c', '<path d="M80 46C62 40 58 30 69 29c6 0 10 3 11 6 1-3 5-6 11-6 11 1 7 11-11 17z" fill="#fff6e6"/>'],
  leaf: ['#b9753c', '<path d="M80 47C66 42 60 34 64 30c5 3 11 4 16 10 5-6 11-7 16-10 4 4-2 12-16 17zM80 38c-6-4-8-8-6-11 3 1 5 2 6 5 1-3 3-4 6-5 2 3 0 7-6 11z" fill="#fff6e6"/>'],
  foam: ['#c98d55', '<ellipse cx="80" cy="37" rx="36" ry="7.500" fill="#fffaf0"/>'],
  crema: ['#8a4c20', '<ellipse cx="78" cy="37" rx="30" ry="6" fill="#c98a4b" opacity=".75"/>'],
  black: ['#2a130a', '<path d="M44 36q34-11 70-2-34-3-70 2z" fill="#8a5430" opacity=".7"/>'],
  choc: ['#5a2d1a', '<g fill="#2a1009"><path d="M52 36l9-4 2 3-8 4zM72 32l10 1-1 3-10-1zM92 34l9 3-2 3-9-3zM66 40l10 1-1 3-9-2zM86 41l10-1v3l-9 2zM104 34l7 2-2 2-6-1zM80 37l5-3 2 2-5 3z"/></g>'],
};
const rows = (layers, top, bot, w = '') => {
  let y = bot; const h = bot - top;
  return layers.map(([, c, f], i) => { const hh = f * h; y -= hh; return `<rect class="lay" style="--i:${.5 + i * .22}s" x="20" y="${y.toFixed(1)}" width="120" height="${(hh + .8).toFixed(1)}" fill="${c}"/>`; }).join('') + w;
};
const hotShell = (top, extra = '') => `<svg ${VB} class="${extra}" aria-hidden="true">
  <g clip-path="url(#hotBody)"><path fill="#f5ead9" d="M0 0h160v190H0z"/><path d="M24 36c26 24 26 66 10 92L20 130z" fill="#84c6b2"/><path fill="#cf9550" d="M0 134h160v34H0z"/><path fill="url(#shade)" d="M26 0h108v190H26z"/></g>
  <use href="#logo" x="52" y="84" width="62" height="28" fill="#1c1410"/>
  <ellipse cx="80" cy="38" rx="55" ry="14.500" fill="#fffaf1"/><ellipse cx="80" cy="37.500" rx="49" ry="11.500" fill="${TOPS[top][0]}"/>${TOPS[top][1]}</svg>`;
const CUBES = '<g fill="#fff" fill-opacity=".3" stroke="#fff" stroke-opacity=".55" stroke-width="1.500"><rect x="46" y="54" width="24" height="24" rx="5" transform="rotate(14 58 66)"/><rect x="82" y="50" width="25" height="25" rx="5" transform="rotate(-12 94 62)"/><rect x="64" y="78" width="23" height="23" rx="5" transform="rotate(32 75 89)"/><rect x="94" y="82" width="20" height="20" rx="5" transform="rotate(9 104 92)"/></g>';
const iced = i => `<svg ${VB} aria-hidden="true"><path d="M96 -14L88 40" stroke="#5fb79f" stroke-width="7" stroke-linecap="round"/>
  <path d="M28 40L44 179Q45 186 52 186H108Q115 186 116 179L132 40Z" fill="#fff" fill-opacity=".45"/>
  <g clip-path="url(#iceIn)">${rows(i.layers, 50, 184)}${CUBES}${i.bits ? '<g fill="none" stroke="#e08f3b" stroke-width="3.500"><circle cx="56" cy="112" r="4"/><circle cx="98" cy="122" r="4"/><circle cx="74" cy="134" r="4"/><circle cx="62" cy="158" r="4"/><circle cx="96" cy="154" r="4"/></g>' : ''}</g>
  <path d="M28 40L44 179Q45 186 52 186H108Q115 186 116 179L132 40Z" fill="url(#glass)" stroke="#fff" stroke-opacity=".75" stroke-width="2"/>
  <rect x="22" y="33" width="116" height="10" rx="5" fill="#fff" stroke="#00000022"/><path d="M88 34l2-14" stroke="#5fb79f" stroke-width="7"/>
  <rect x="47" y="112" width="66" height="36" rx="8" fill="#fbf3e7"/><use href="#logo" x="55" y="119" width="50" height="22.600" fill="#1c1410"/></svg>`;
const wrap = s => `<svg ${VB} aria-hidden="true">${s}</svg>`;
const chips = (pts, r = 5) => pts.map(([x, y]) => `<ellipse cx="${x}" cy="${y}" rx="${r}" ry="${r * .8}" fill="#3a1a0d"/>`).join('');
const SWEET = {
  cookie: () => wrap(`<ellipse cx="80" cy="166" rx="56" ry="8" fill="#0002"/><g transform="rotate(-8 80 96)"><circle cx="80" cy="96" r="62" fill="#b8752f"/><circle cx="79" cy="92" r="60" fill="#d99a4e"/><path d="M34 80q18-34 56-36" stroke="#efbf7d" stroke-width="6" fill="none" stroke-linecap="round"/>${chips([[56, 74], [92, 62], [112, 92], [76, 98], [50, 110], [94, 124], [70, 134], [118, 116]], 8)}<path d="M96 34L74 78l12 14-14 26 6 38" fill="none" stroke="#8a4f1b" stroke-width="3"/></g>`),
  brownie: () => wrap('<ellipse cx="80" cy="162" rx="62" ry="9" fill="#0002"/><path d="M18 84l64-30 62 26-62 32z" fill="#5b2c18"/><path d="M18 84v46l64 34v-52z" fill="#3a190d"/><path d="M144 80v46l-62 38v-52z" fill="#2a1008"/><path d="M36 86l20-9M66 72l22 9M92 92l24-10M70 98l14-6" stroke="#8a4a2b" stroke-width="4" stroke-linecap="round"/><path d="M34 112l14 8M92 134l16-10M116 104l12-7M58 138l10 6" stroke="#5b2c18" stroke-width="5" stroke-linecap="round"/>'),
  bites: () => { const b = (x, y) => `<g transform="translate(${x} ${y})"><path d="M0 14L28 2l28 11-28 14z" fill="#e6a243"/><path d="M0 14v22l28 14V27z" fill="#b86c1f"/><path d="M56 13v22L28 50V27z" fill="#96530f"/><path d="M10 14q18-9 34-2" stroke="#ffd48a" stroke-width="4" fill="none" stroke-linecap="round"/></g>`; return wrap('<ellipse cx="80" cy="160" rx="64" ry="9" fill="#0002"/>' + b(24, 82) + b(82, 84) + b(52, 108) + b(52, 44)); },
  hotcookie: () => wrap(`<ellipse cx="80" cy="152" rx="74" ry="20" fill="#b9a08a"/><ellipse cx="80" cy="147" rx="74" ry="20" fill="#d8c5b0"/><ellipse cx="80" cy="140" rx="56" ry="17" fill="#a4632a"/><ellipse cx="80" cy="132" rx="56" ry="17" fill="#d1893d"/>${chips([[40, 130], [58, 141], [112, 139], [122, 129], [86, 144]], 5)}<path d="M46 120q-2-22 16-24-4-20 14-24-2-18 10-32 2 14 12 20 4 6 0 14 16 4 12 22 14 4 8 22-36 14-72 2z" fill="#fff6e2"/><path d="M50 114q30 12 60-2M62 96q22 9 44-2M76 73q12 5 22-2" stroke="#e2cfae" stroke-width="4" fill="none" stroke-linecap="round"/><path d="M88 42q-6 24 6 34 10 10-2 26" stroke="#7a3d16" stroke-width="6" fill="none" stroke-linecap="round"/>`),
  tub: i => wrap(`<g clip-path="url(#tub)">${i.c.map((c, k) => `<path d="M10 ${78 + k * 22}q35-8 70 0t70 0v40H10z" fill="${c}"/>`).join('')}<path fill="url(#glass)" d="M28 70h104v120H28z"/></g><path d="M28 78L42 176Q43 184 51 184H109Q117 184 118 176L132 78Z" fill="none" stroke="#1c141026" stroke-width="2"/><ellipse cx="80" cy="78" rx="54" ry="13" fill="${i.c[1]}" stroke="#fff" stroke-width="4"/><ellipse cx="80" cy="77" rx="42" ry="8" fill="${i.c[4]}"/>${[[60, 74], [84, 71], [102, 76], [76, 80]].map(([x, y]) => `<ellipse cx="${x}" cy="${y}" rx="8" ry="4.500" fill="${i.c[0]}" stroke="${i.c[2]}" transform="rotate(${x} ${x} ${y})"/>`).join('')}<path d="M112 72L132 8" stroke="#e0c19a" stroke-width="7" stroke-linecap="round"/>`),
  bottle: () => wrap('<ellipse cx="80" cy="184" rx="42" ry="6" fill="#0002"/><rect x="62" y="-6" width="36" height="20" rx="5" fill="#1c1410"/><path d="M65 14h30v16q20 8 20 32v108q0 14-14 14H59q-14 0-14-14V62q0-24 20-32z" fill="#3b1a0c"/><path d="M52 62q0-20 18-27v140H60q-8 0-8-8z" fill="#fff" opacity=".16"/><rect x="45" y="82" width="70" height="66" fill="#84c6b2"/><use href="#logo" x="54" y="102" width="52" height="23.500" fill="#1c1410"/>'),
  box: i => wrap(`<ellipse cx="80" cy="172" rx="70" ry="9" fill="#0002"/><path d="M50 46q0-26 30-26t30 26" fill="none" stroke="#1c1410" stroke-width="9"/><path d="M10 74l22-30h100l18 30z" fill="#d9c8b0"/><path d="M10 74h98v96H10z" fill="#f7ecdb"/><path d="M108 74h42v88l-42 8z" fill="#e3d3bb"/><path d="M10 138h98v32H10z" fill="${i.c}"/><path d="M108 138l42-5v29l-42 8z" fill="${i.c}"/><path d="M108 138l42-5v29l-42 8z" fill="#0002"/><use href="#logo" x="26" y="90" width="66" height="30" fill="#1c1410"/>`),
};
const art = i => i.photo ? `<img src="${i.photo}" alt="" loading="lazy">`
  : i.art === 'hot' ? hotShell(i.top)
  : i.art === 'iced' ? iced(i) : SWEET[i.art](i);
const shot = i => `<div class="shot${i.photo ? ' photo' : ''}">${i.k ? art(i).replace('<svg ', `<svg style="transform:scale(${i.k});transform-origin:50% 92%" `) : art(i)}</div>`;

/* ---------- page ---------- */
const priceHtml = i => i.sizes[0][1] == null ? '<small>السعر في الفرع</small>' : `<span>${i.sizes.length > 1 ? '<small>من </small>' : ''}<b>${i.sizes[0][1]}</b> <small>ريال</small></span>`;
const card = (i, extra = '') => `<article class="card down" data-id="${i.id}" ${extra}><div class="turn">
  <div class="side front">${shot(i)}<div class="meta"><h3>${i.n}</h3><div class="price">${priceHtml(i)}${i.sizes[0][1] == null ? '' : `<button class="plus" aria-label="أضف ${i.n} للطلب">+</button>`}</div></div><button class="open" aria-label="اقلب ${i.n}"></button></div>
  <div class="side rear" aria-hidden="true"><svg><use href="#logo"/></svg></div></div></article>`;

$('#main').innerHTML = SECTIONS.map(s => `<section class="sec" id="${s.id}" style="--bg:${s.bg};--fg:${s.ink}">
  <div class="pic">${s.video && !calm ? `<video src="${s.video}" poster="${s.img}" muted loop playsinline preload="metadata" aria-hidden="true"></video>` : `<img src="${s.img}" alt="" loading="lazy">`}</div>
  <div class="list"><h2>${s.title}</h2><p>${s.text}</p><div class="cards">${ITEMS.filter(i => i.s === s.id).map(i => card(i)).join('')}</div></div></section>`).join('');
$('#tabs').innerHTML = SECTIONS.map(s => `<a href="#${s.id}">${s.tab}</a>`).join('');
$('#moods').innerHTML = MOODS.map(([k, t]) => `<button data-m="${k}" aria-pressed="false">${t}</button>`).join('');
if (calm) $('.hero-v').pause();

/* cards arrive face down and turn over as they come into view */
let mood = null;
const seen = new WeakSet();
const fits = el => !mood || byId[el.dataset.id].mood.includes(mood);
const face = (el, up, d = 0) => { el.style.setProperty('--d', d + 's'); el.classList.toggle('down', !up); $$('.open,.plus', el).forEach(b => b.tabIndex = up ? 0 : -1); };
const deal = new IntersectionObserver(es => {
  let k = 0;
  es.forEach(e => { if (!e.isIntersecting) return; deal.unobserve(e.target); seen.add(e.target); face(e.target, fits(e.target), k++ * .09); });
}, { threshold: .3 });
$$('#main .card').forEach(c => deal.observe(c));

const reveal = new IntersectionObserver(es => es.forEach(e => {
  if (e.isIntersecting) e.target.classList.add('in');
  const v = $('video', e.target); if (v) e.isIntersecting ? v.play().catch(() => {}) : v.pause();
}), { rootMargin: '0px 0px -18% 0px' });
$$('.sec').forEach(s => reveal.observe(s));

const bar = $('#bar');
new ResizeObserver(() => document.documentElement.style.setProperty('--bar', bar.offsetHeight - 1 + 'px')).observe(bar);
const spy = new IntersectionObserver(es => es.forEach(e => {
  if (!e.isIntersecting) return;
  const s = SECTIONS.find(x => x.id === e.target.id);
  bar.style.setProperty('--nb', s.bg); bar.style.setProperty('--ni', s.ink);
  $$('#tabs a').forEach(a => {
    const on = a.hash === '#' + s.id; a.classList.toggle('on', on);
    if (on) { a.setAttribute('aria-current', 'true'); const t = $('#tabs'), r = a.getBoundingClientRect(), q = t.getBoundingClientRect(); t.scrollBy({ left: r.left + r.width / 2 - q.left - q.width / 2, behavior: 'smooth' }); } else a.removeAttribute('aria-current');
  });
}), { rootMargin: '-35% 0px -64% 0px' });
$$('.sec').forEach(s => spy.observe(s));

$('#moods').onclick = e => {
  const b = e.target.closest('button'); if (!b) return;
  mood = mood === b.dataset.m ? null : b.dataset.m;
  $$('#moods button').forEach(x => x.setAttribute('aria-pressed', x.dataset.m === mood));
  const cs = $$('#main .card'); let k = 0;
  cs.forEach(c => { if (seen.has(c)) { const r = c.getBoundingClientRect(), vis = r.bottom > 0 && r.top < innerHeight; face(c, fits(c), vis ? k++ * .05 : 0); } });
  if (!mood) return say('رجّعنا كل الأوراق');
  const m = cs.filter(fits); say(`${m.length} صنف على مزاجك`);
  const inView = c => { const r = c.getBoundingClientRect(); return r.top < innerHeight - 80 && r.bottom > 120; };
  if (!m.some(inView)) setTimeout(() => m[0].closest('.sec').querySelector('.list').scrollIntoView(), 700);
};

let sayT;
function say(t) { const s = $('#say'); s.textContent = t; s.classList.add('on'); clearTimeout(sayT); sayT = setTimeout(() => s.classList.remove('on'), 1900); const d = $$('dialog[open]').pop(); (d || document.body).append(s); }

/* ---------- item detail: the card itself flies out and flips ---------- */
const dlg = $('#item'), fly = $('#fly');
let cur, size = 0, from = null, busy = false;
function inside(i) {
  if (i.photo) return `<img src="${i.photo}" alt="${i.n}">`;
  if (!i.layers) return `<div class="glassbox">${art(i)}</div>`;
  const hot = i.art === 'hot';
  const cut = hot ? `<svg ${VB} aria-hidden="true"><g class="steam"><path d="M66 14q-9-12 0-22"/><path d="M92 12q9-12 0-22"/></g><path d="M26 38L42 180Q43 185 49 185H111Q117 185 118 180L134 38Z" fill="#e9dcc6"/><g clip-path="url(#hotIn)"><path fill="#cdbb9f" d="M0 0h160v190H0z"/>${rows(i.layers, 48, 180)}</g></svg>${hotShell(i.top, 'shell')}` : iced(i);
  return `<div class="glassbox${hot ? ' hotcup' : ''}">${cut}<div class="labs">${i.layers.map(([n, , f], k) => `<span style="flex:${f};--i:${.8 + k * .22}s">${n}</span>`).join('')}</div></div>`;
}
function drawItem() {
  const i = cur, [, p, cal] = i.sizes[size], h = byId[i.half], s = secOf(i);
  $('#flyF').innerHTML = shot(i);
  $('#flyB').innerHTML = `<button class="x" aria-label="إغلاق">✕</button>
    <div class="inside${i.layers ? ' has-lab' : ''}" style="--bg:${s.bg};--fg:${s.ink}">${inside(i)}</div>
    <div class="info"><h2>${i.n}</h2><p class="d">${i.d}</p>
    <div class="sizes">${i.sizes.map((z, k) => `<button data-z="${k}" aria-pressed="${k === size}">${z[0]}</button>`).join('')}</div>
    <p class="cal" id="cal"></p>
    <button class="other" data-half><span class="mini">${art(h)}</span><span><small>نصّه الثاني</small><b>${h.n}</b></span><b>اقلبها</b></button>
    <div class="buy">${p == null ? '<p>اسأل عن السعر والتوفر في أقرب فرع.</p>' : '<button class="add"><span>أضف للطلب</span><span id="addP"></span></button>'}</div></div>`;
  drawSize();
}
function drawSize() {
  const [, p, cal] = cur.sizes[size];
  $$('.sizes button', dlg).forEach((b, k) => b.setAttribute('aria-pressed', k === size));
  $('#cal').textContent = cal ? `${cal} سعرة حرارية` : 'السعرات غير معلنة';
  if (p != null) $('#addP').textContent = `${p} ريال`;
  const g = $('.glassbox', dlg); if (g) g.style.transform = `scale(${cur.sizes.length > 1 && !size ? .88 : 1})`;
}
const fromRect = () => {
  const a = from?.getBoundingClientRect(), b = { w: fly.offsetWidth, h: fly.offsetHeight };
  if (!a || !a.width || a.bottom < 0 || a.top > innerHeight) return 'scale(.3) rotateY(180deg)';
  return `translate(${a.left + a.width / 2 - innerWidth / 2}px,${a.top + a.height / 2 - innerHeight / 2}px) scale(${a.width / b.w},${a.height / b.h}) rotateY(180deg)`;
};
function openItem(id, el) {
  cur = byId[id]; size = 0; from = el; drawItem();
  dlg.showModal(); document.body.classList.add('lock');
  if (el) el.style.visibility = 'hidden';
  if (!calm) fly.animate([{ transform: fromRect() }, { transform: 'none' }], { duration: 760, easing: 'cubic-bezier(.3,1.1,.4,1)' });
}
async function closeItem() {
  if (busy) return; busy = true;
  if (!calm) await fly.animate([{ transform: 'none' }, { transform: fromRect() }], { duration: 480, easing: 'cubic-bezier(.6,0,.3,1)', fill: 'forwards' }).finished.then(a => { dlg.close(); a.cancel(); });
  else dlg.close();
  busy = false;
}
dlg.addEventListener('close', () => { if (from) { from.style.visibility = ''; $('.open', from)?.focus({ preventScroll: true }); } from = null; document.body.classList.remove('lock'); });
dlg.addEventListener('cancel', e => { e.preventDefault(); closeItem(); });
dlg.onclick = async e => {
  if (e.target === dlg || e.target.closest('.x')) return closeItem();
  const z = e.target.closest('[data-z]'); if (z) { size = +z.dataset.z; return drawSize(); }
  if (e.target.closest('[data-half]')) {
    if (busy) return; busy = true;
    if (from) { from.style.visibility = ''; from = null; }
    const next = byId[cur.half];
    if (!calm) await fly.animate([{ transform: 'none' }, { transform: 'scale(.86) rotateY(90deg)' }], { duration: 240, easing: 'ease-in' }).finished;
    cur = next; size = 0; drawItem();
    if (!calm) fly.animate([{ transform: 'scale(.86) rotateY(-90deg)' }, { transform: 'none' }], { duration: 460, easing: 'cubic-bezier(.3,1.3,.5,1)' });
    busy = false; return;
  }
  if (e.target.closest('.add')) { const i = cur, z = size, r = $('.inside', dlg).getBoundingClientRect(); await closeItem(); add(i, z, r); }
};
$('#main').onclick = e => {
  const c = e.target.closest('.card'); if (!c) return;
  if (c.classList.contains('down')) return face(c, true);
  if (e.target.closest('.plus')) return add(byId[c.dataset.id], 0, c.getBoundingClientRect());
  if (e.target.closest('.open')) openItem(c.dataset.id, c);
};

/* ---------- order ---------- */
const KEY = 'half-million-order'; let cart = {}, people = 2;
try { cart = Object.fromEntries(Object.entries(JSON.parse(localStorage.getItem(KEY)) || {}).filter(([k, q]) => { const [id, z] = k.split(':'); return byId[id]?.sizes[z]?.[1] != null && q > 0; })); } catch {}
const linesOf = () => Object.entries(cart).map(([k, q]) => { const [id, z] = k.split(':'), i = byId[id]; return { k, q, i, z: i.sizes[z] }; });
const total = () => linesOf().reduce((a, l) => a + l.q * l.z[1], 0);
function sync() {
  try { localStorage.setItem(KEY, JSON.stringify(cart)); } catch {}
  const n = linesOf().reduce((a, l) => a + l.q, 0);
  $('#tray').hidden = !n; $('#trayN').textContent = n; $('#trayP').textContent = `${money(total())} ريال`;
  $('#tray').style.setProperty('--fill', Math.min(100, n * 17) + '%');
}
function add(i, z, r) {
  const k = `${i.id}:${z}`; cart[k] = (cart[k] || 0) + 1; sync(); navigator.vibrate?.(12);
  say(`أضفنا ${i.n}`);
  const tray = $('#tray'), bump = () => { tray.classList.remove('bump'); void tray.offsetWidth; tray.classList.add('bump'); };
  if (calm || !r) return;
  const t = document.createElement('div'), q = tray.getBoundingClientRect(); t.className = 'toss'; t.innerHTML = art(i);
  t.style.left = r.left + r.width / 2 - 40 + 'px'; t.style.top = r.top + r.height / 2 - 50 + 'px'; document.body.append(t);
  const dx = q.left + q.width / 2 - r.left - r.width / 2, dy = innerHeight - 50 - r.top - r.height / 2;
  t.animate([{ transform: 'none' }, { transform: `translate(${dx * .45}px,${Math.min(-60, dy * .2 - 120)}px) rotate(200deg) scale(1.1)`, offset: .45 }, { transform: `translate(${dx}px,${dy}px) rotate(360deg) scale(.25)` }], { duration: 760, easing: 'ease-in-out' }).finished.then(() => { t.remove(); bump(); });
}
const text = () => ['طلبي من هاف مليون:', ...linesOf().map(l => `${l.q} × ${l.i.n} (${l.z[0]})، ${l.q * l.z[1]} ريال`), `المجموع: ${money(total())} ريال`, ...(people > 1 ? [`على ${people}: كل واحد ${money(total() / people)} ريال`] : [])].join('\n');
const PPL = ['عليّ كلها', 'نص بنص', 'على 3', 'على 4'];
function drawOrder() {
  const ls = linesOf(), t = total();
  if (!ls.length) { $('#order').close(); return; }
  const known = ls.filter(l => l.z[2]), cals = known.reduce((a, l) => a + l.q * l.z[2], 0);
  $('#orderIn').innerHTML = `<button class="x" aria-label="إغلاق">✕</button><h2 id="orderH">طلبك</h2>
    ${ls.map(l => `<div class="row"><div><b>${l.i.n}</b><small>${l.z[0]}</small></div><div class="q"><button data-q="1" data-k="${l.k}" aria-label="زد ${l.i.n}">+</button><b>${l.q}</b><button data-q="-1" data-k="${l.k}" aria-label="أنقص ${l.i.n}">−</button></div><span class="lp">${l.q * l.z[1]} ريال</span></div>`).join('')}
    <div class="sum"><span>المجموع</span><b>${money(t)} ريال</b></div>
    <p class="note">${cals ? `${cals} سعرة حرارية${known.length < ls.length ? ' للأصناف المعلنة سعراتها' : ''}` : ''}</p>
    <h3>كيف تقسمون الحساب؟</h3>
    <div class="who">${PPL.map((p, k) => `<button data-p="${k + 1}" aria-pressed="${people === k + 1}">${p}</button>`).join('')}</div>
    <div class="bill" id="bill"></div>
    <div class="acts"><button class="btn dark" data-copy>انسخ الطلب</button><a class="btn line" target="_blank" rel="noopener" href="https://wa.me/?text=${encodeURIComponent(text())}">أرسله بالواتساب</a></div>
    <p class="note" style="margin:14px 0 0">هذا الملخص لك، ولا يُرسل للفرع. اعرضه على الباريستا وقت الطلب.</p>`;
  $('#bill').innerHTML = Array.from({ length: people }, (_, k) => `<div style="--from:${(k - (people - 1) / 2) * 60}px"><small>${people === 1 ? 'عليك' : k ? (people === 2 ? 'نصّك الثاني' : `الضيف ${k}`) : 'أنت'}</small><b>${money(t / people)}</b><small>ريال</small></div>`).join('');
}
$('#tray').onclick = () => { drawOrder(); $('#order').showModal(); document.body.classList.add('lock'); };
$('#order').addEventListener('close', () => document.body.classList.remove('lock'));
$('#order').onclick = async e => {
  const b = e.target;
  if (b === $('#order') && e.clientY < b.getBoundingClientRect().top || b.closest('.x')) return $('#order').close();
  if (b.dataset.q) { cart[b.dataset.k] += +b.dataset.q; if (cart[b.dataset.k] < 1) delete cart[b.dataset.k]; sync(); drawOrder(); $(`[data-k="${b.dataset.k}"][data-q="${b.dataset.q}"]`)?.focus(); }
  if (b.dataset.p) { people = +b.dataset.p; drawOrder(); $(`[data-p="${people}"]`).focus(); }
  if ('copy' in b.dataset) { try { await navigator.clipboard.writeText(text()); say('نسخنا الطلب'); } catch { say('ما قدرنا ننسخ، استخدم الواتساب'); } }
};

/* ---------- draw a card ---------- */
const pick = $('#pick'); let won = null;
function drawPick() {
  won = null;
  const pool = ITEMS.filter(i => i.s !== 'share' && i.sizes[0][1] != null && (!mood || i.mood.includes(mood))).sort(() => Math.random() - .5).slice(0, 3);
  $('#pickIn').innerHTML = `<button class="x" aria-label="إغلاق">✕</button><h2 id="pickH">اسحب ورقة</h2><p id="pickT">وحدة من الثلاث هي طلبك اليوم.</p><div class="fan">${pool.map((i, n) => card(i, `style="--n:${n}"`)).join('')}</div><div id="pickA"></div>`;
  $$('.fan .rear').forEach((r, n) => { r.removeAttribute('aria-hidden'); });
  $$('.fan .card').forEach((c, n) => { c.tabIndex = 0; c.setAttribute('role', 'button'); c.setAttribute('aria-label', `الورقة ${n + 1}`); $('.open', c).tabIndex = -1; $('.plus', c)?.remove(); });
}
$('#pickHero').onclick = () => { drawPick(); pick.showModal(); document.body.classList.add('lock'); };
pick.addEventListener('close', () => { if (!dlg.open) document.body.classList.remove('lock'); });
const choose = c => {
  if (won) return; won = c.dataset.id; c.classList.remove('down'); c.classList.add('won'); c.setAttribute('aria-label', byId[won].n);
  $$('.fan .card').forEach(x => x !== c && x.classList.add('lost'));
  $('#pickT').textContent = `طلع لك ${byId[won].n}. ${byId[won].d}`;
  $('#pickA').innerHTML = '<button class="btn go" data-go>شوف وش داخله</button><button class="btn line" data-again>اسحب مرة ثانية</button>';
};
pick.onclick = e => {
  if (e.target === pick || e.target.closest('.x')) return pick.close();
  if (e.target.closest('[data-again]')) return drawPick();
  if (e.target.closest('[data-go]')) { const id = won; pick.close(); return openItem(id, null); }
  const c = e.target.closest('.card'); if (c) choose(c);
};
pick.onkeydown = e => { const c = e.target.closest('.card'); if (c && (e.key === 'Enter' || e.key === ' ')) { e.preventDefault(); choose(c); } };
sync();
