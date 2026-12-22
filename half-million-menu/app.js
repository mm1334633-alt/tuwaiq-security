const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
const byId = Object.fromEntries(ITEMS.map(i => [i.id, i]));
const secOf = i => SECTIONS.find(s => s.id === i.s);
const calm = matchMedia('(prefers-reduced-motion:reduce)').matches;
const money = n => (Math.round(n * 100) / 100).toString();
/* لكل صنف صورة ومقطع قصير متكرر بنفس معرّفه في assets/p */
const pic = i => `assets/p/${i.id}.jpg`;
const media = i => `<img src="${pic(i)}" alt="" loading="lazy"><video data-src="assets/p/${i.id}.mp4" muted loop playsinline preload="none" aria-hidden="true"></video>`;
const play = v => { if (calm) return; if (!v.src) { v.src = v.dataset.src; v.addEventListener('playing', () => v.classList.add('live'), { once: true }); } v.play().catch(() => {}); };
const shot = i => `<div class="shot">${media(i)}</div>`;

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

/* المقاطع تشتغل فقط وهي ظاهرة على الشاشة */
const films = new IntersectionObserver(es => es.forEach(e => e.isIntersecting ? play(e.target) : e.target.pause()), { rootMargin: '80px 0px' });
$$('#main .card video').forEach(v => films.observe(v));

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
const bars = i => i.layers ? `<div class="mix" role="img" aria-label="المكوّنات: ${i.layers.map(l => l[0]).join('، ')}">${[...i.layers].map(([n, c, f], k) => `<span style="flex:${f};--c:${c};--i:${.5 + k * .15}s"><i></i>${n}</span>`).join('')}</div>` : '';
function drawItem() {
  const i = cur, [, p] = i.sizes[size], h = byId[i.half], s = secOf(i);
  $('#flyF').innerHTML = `<div class="shot"><img src="${pic(i)}" alt=""></div>`;
  $('#flyB').innerHTML = `<button class="x" aria-label="إغلاق">✕</button>
    <div class="inside" style="--bg:${s.bg};--fg:${s.ink}">${media(i)}</div>
    <div class="info"><h2>${i.n}</h2><p class="d">${i.d}</p>
    <div class="sizes">${i.sizes.map((z, k) => `<button data-z="${k}" aria-pressed="${k === size}">${z[0]}</button>`).join('')}</div>
    <p class="cal" id="cal"></p>${bars(i)}
    <button class="other" data-half><span class="mini"><img src="${pic(h)}" alt=""></span><span><small>نصّه الثاني</small><b>${h.n}</b></span><b>اقلبها</b></button>
    <div class="buy">${p == null ? '<p>اسأل عن السعر والتوفر في أقرب فرع.</p>' : '<button class="add"><span>أضف للطلب</span><span id="addP"></span></button>'}</div></div>`;
  drawSize(); play($('.inside video', dlg));
}
function drawSize() {
  const [, p, cal] = cur.sizes[size];
  $$('.sizes button', dlg).forEach((b, k) => b.setAttribute('aria-pressed', k === size));
  $('#cal').textContent = cal ? `${cal} سعرة حرارية` : 'السعرات غير معلنة';
  if (p != null) $('#addP').textContent = `${p} ريال`;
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
dlg.addEventListener('close', () => { $('.inside video', dlg)?.pause(); if (from) { from.style.visibility = ''; $('.open', from)?.focus({ preventScroll: true }); } from = null; document.body.classList.remove('lock'); });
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
  const t = document.createElement('div'), q = tray.getBoundingClientRect(); t.className = 'toss'; t.innerHTML = `<img src="${pic(i)}" alt="">`;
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
  if (won) return; won = c.dataset.id; c.classList.remove('down'); c.classList.add('won'); play($('video', c)); c.setAttribute('aria-label', byId[won].n);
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
