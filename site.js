const ICO={Instagram:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><rect x="3" y="3" width="18" height="18" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none"/></svg>',Facebook:'<svg viewBox="0 0 24 24" fill="currentColor"><path d="M14 8.5V6.8c0-.8.5-1.3 1.3-1.3H17V2.3h-2.6C11.6 2.3 10.5 4 10.5 6.6v1.9H8v3.3h2.5V22H14V11.8h2.7l.4-3.3z"/></svg>',TikTok:'<svg viewBox="0 0 24 24" fill="currentColor"><path d="M16.6 2h-3.3v13.4a2.9 2.9 0 1 1-2.1-2.8V9.2a6.2 6.2 0 1 0 5.4 6.2V8.6a7.7 7.7 0 0 0 4.4 1.4V6.7c-2.4 0-4.4-2-4.4-4.7z"/></svg>',Links:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M10 14a4 4 0 0 0 5.7 0l3-3a4 4 0 0 0-5.7-5.7l-1 1"/><path d="M14 10a4 4 0 0 0-5.7 0l-3 3a4 4 0 0 0 5.7 5.7l1-1"/></svg>',WhatsApp:'<svg viewBox="0 0 24 24" fill="currentColor"><path d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2zm5.3 14.1c-.2.6-1.3 1.2-1.8 1.2-.5.1-1 .2-3.3-.7-2.8-1.1-4.5-3.9-4.7-4.1-.1-.2-1.1-1.5-1.1-2.8s.7-2 1-2.3c.2-.3.5-.3.7-.3h.5c.2 0 .4 0 .6.5l.8 2c.1.2.1.4 0 .5l-.4.6-.4.4c-.1.2-.3.3-.1.6.2.3.8 1.3 1.7 2.1 1.2 1 2.1 1.3 2.4 1.5.3.1.5.1.6-.1l.9-1.1c.2-.3.4-.2.7-.1l1.9.9c.3.1.5.2.5.3.1.2.1.7-.1 1.3z"/></svg>'};
const socAll=()=>[...CFG.socials,{n:"WhatsApp",u:"https://wa.me/"+CFG.wa}];
const socIcons=()=>`<div class="sicons">${socAll().map(s=>`<a target="_blank" rel="noopener" href="${s.u}" aria-label="${s.n}" title="${s.n}">${ICO[s.n]||ICO.Links}</a>`).join('')}</div>`;
/* Nova demo engine: builds the public website from CFG (data.js). EN/AR by <html lang>. */
(() => {
const C = CFG, AR = S.AR, X = (e, a) => AR ? a : e, L = S.L, esc = S.esc;
const $ = (h) => { const d = document.createElement('div'); d.innerHTML = h.trim(); return d.firstElementChild; };
const app = document.getElementById('app');
const otherLang = AR ? 'index.html' : 'ar.html';
document.title = AR ? (C.titleAr || C.title) : C.title;
const wa = (t) => `https://wa.me/${C.wa}?text=${encodeURIComponent(t)}`;
const tel = '+2' + C.phone.replace(/\D/g, '');
const B = C.book;

let html = `
<header class="nav" id="nav"><div class="wrap in">
  <a class="logo" href="#top"><img src="${C.logo}" alt="${esc(C.name)} logo"><span>${esc(AR ? (C.nameAr || C.name) : C.name)}</span></a>
  <nav class="links"><a href="#items">${L(C.itemsNav)}</a><a href="#reels">${X('Gallery','معرض الأعمال')}</a><a href="#why">${X('Why us','لماذا نحن')}</a><a href="#visit">${X('Visit','موقعنا')}</a></nav><span class="navsoc">${C.socials.filter(s=>s.n!=='Links').map(s=>`<a target="_blank" rel="noopener" href="${s.u}" aria-label="${s.n}">${ICO[s.n]}</a>`).join('')}</span>
  <div class="nr"><a class="lang" href="${otherLang}">${AR ? 'English' : 'العربية'}</a><a class="btn bp sm" href="#book">${L(B.cta)}</a></div>
</div></header>
<section class="hero hero-${C.hero.variant}" id="top">
  ${C.hero.variant === 'full' ? `<video class="hbg" autoplay muted loop playsinline poster="${C.hero.poster}" src="${C.hero.video}"></video>` : ''}
  <div class="wrap hg">
    <div class="htxt intro">
      <span class="kick">${L(C.hero.kicker)}</span>
      <h1>${L(C.hero.title)}</h1>
      <p class="sub">${L(C.hero.sub)}</p>
      <div class="cta"><a class="btn bp" href="#book">${L(B.cta)}</a><a class="btn bo" href="tel:${tel}">${X('Call', 'اتصل')} <span dir="ltr">${C.phoneShow}</span></a></div>
      <div class="stats">${C.stats.map(s => `<div><b>${s.v}</b><span>${L(s.l)}</span></div>`).join('')}</div>
    </div>
    ${C.hero.variant === 'split' ? `<div class="hmedia intro" style="animation-delay:.15s"><video autoplay muted loop playsinline poster="${C.hero.poster}" src="${C.hero.video}"></video>${C.hero.badge ? `<div class="hbadge">${L(C.hero.badge)}</div>` : ''}</div>` : ''}
  </div>
</section>
<div class="strip" aria-hidden="true"><div>${(C.strip.map(w => `<span>${L(w)}</span><i>${C.stripMark || '•'}</i>`).join('')).repeat(4)}</div></div>
<section id="items"><div class="wrap">
  <div class="rv head"><span class="kick">${L(C.itemsKick)}</span><h2>${L(C.itemsTitle)}</h2>${C.itemsSub ? `<p class="sub">${L(C.itemsSub)}</p>` : ''}</div>
  <div class="grid">${C.items.map(i => `<article class="card rv" data-i="${i.id}">${i.img ? `<div class="ci"><img src="${i.img}" alt="" loading="lazy"></div>` : `<div class="ci ic">${i.icon || ''}</div>`}<div class="cb"><h3>${L(i)}</h3><p>${X(i.dEn, i.dAr)}</p><span class="go">${L(C.itemGo)} ${AR ? '←' : '→'}</span></div></article>`).join('')}</div>
</div></section>
<section id="reels"><div class="wrap">
  <div class="rv head"><span class="kick">${L(C.reelsKick)}</span><h2>${L(C.reelsTitle)}</h2><p class="sub">${C.reelsSub ? L(C.reelsSub) : X('Real videos from our Instagram. Tap a video for sound.', 'فيديوهات حقيقية من حسابنا على إنستجرام. اضغط على الفيديو لتشغيل الصوت.')}</p></div>
  <div class="reels rv">${C.reels.map(r => `<div class="rl"><video muted loop playsinline preload="metadata" poster="${r.poster}" src="${r.src}"></video><small>${L(r.label)}</small><b class="snd">🔊</b></div>`).join('')}</div>
  <div class="follow rv">${C.socials.map(s=>`<a target="_blank" rel="noopener" href="${s.u}">${ICO[s.n]||ICO.Links}<span>${s.h?('<b dir="ltr">'+s.h+'</b>'):''}<small>${s.n==='Links'?X('All our links','كل روابطنا'):X('Follow us on '+s.n,'تابعنا على '+s.n)}</small></span></a>`).join('')}</div>
</div></section>
<section id="why"><div class="wrap why">
  <div class="wimg rv"><img src="${C.why.img}" alt="" loading="lazy"></div>
  <div class="rv"><span class="kick">${L(C.why.kick)}</span><h2>${L(C.why.title)}</h2><p class="sub">${L(C.why.sub)}</p>
    <div class="pts">${C.why.points.map((p, n) => `<div><i>${String(n + 1).padStart(2, '0')}</i><div><b>${L(p.t)}</b><small>${L(p.d)}</small></div></div>`).join('')}</div>
    ${C.tags ? `<div class="tags">${C.tags.map(t => `<span>${L(t)} <b>${t.n}</b></span>`).join('')}</div><p class="src">${X('Most-mentioned topics in our Google reviews', 'أكثر المواضيع ذكرًا في تقييماتنا على جوجل')}</p>` : ''}
  </div>
</div></section>
<section id="book"><div class="wrap"><div class="book rv">
  <div class="bt"><span class="kick">${L(B.kick)}</span><h2>${L(B.title)}</h2><p class="sub">${L(B.sub)}</p><p class="small">${X('Prefer to talk?', 'تفضل الكلام؟')} <a href="tel:${tel}" dir="ltr">${C.phoneShow}</a></p></div>
  <form class="fm" id="bf" novalidate>
    ${B.choice ? `<div class="step"><b>${L(B.choice.label)}</b><div class="chips" id="cCh"></div><input id="adr" class="hide" placeholder="${L(B.choice.addrPh || { en: 'Address', ar: 'العنوان' })}"></div>` : ''}
    <div class="step"><b>${L(B.itemLabel)}</b><div class="${C.mode === 'order' ? 'qtys' : 'chips'}" id="cIt"></div></div>
    ${(B.extra || []).map(x => `<div class="step"><b>${L(x.label)}</b><input id="x_${x.id}" placeholder="${L(x.ph)}"></div>`).join('')}
    <div class="step"><b>${L(B.dayLabel || { en: 'Day', ar: 'اليوم' })}</b><div class="chips days" id="cDay"></div></div>
    <div class="step"><b>${L(B.timeLabel || { en: 'Time', ar: 'الوقت' })}</b><div class="chips times" id="cTm"></div></div>
    <div class="step"><b>${X('Your details', 'بياناتك')}</b><div class="two"><input id="nm" autocomplete="name" placeholder="${X('Your name', 'اسمك')}"><input id="ph" type="tel" dir="ltr" autocomplete="tel" placeholder="${X('Phone (01xxxxxxxxx)', 'رقم الهاتف (01xxxxxxxxx)')}"></div><textarea id="nt" rows="2" placeholder="${L(B.notePh || { en: 'Notes (optional)', ar: 'ملاحظات (اختياري)' })}"></textarea></div>
    <div class="sum" id="sum"></div>
    <button class="btn bp wide" type="submit">${L(B.submit)}</button>
    <div class="msg" id="msg" role="status"></div>
  </form>
</div></div></section>
<section id="visit"><div class="wrap">
  <div class="rv head"><span class="kick">${X('Visit us', 'زورونا')}</span><h2>${L(C.visit.title)}</h2></div>
  <div class="places rv">${C.visit.places.map(p => `<div class="place"><b>${L(p.name)}</b><p>${L(p.addr)}</p>${p.hours ? `<p class="mut">${L(p.hours)}</p>` : ''}<a class="btn bo sm" target="_blank" rel="noopener" href="https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(p.map)}">${X('Directions', 'الاتجاهات')}</a></div>`).join('')}</div>
  <div class="map rv"><iframe loading="lazy" title="Map" src="https://www.google.com/maps?q=${encodeURIComponent(C.visit.places[0].map)}&output=embed"></iframe></div>
</div></section>
<footer><div class="wrap"><div class="fl"><img src="${C.logo}" alt=""><b>${esc(C.name)}</b></div><p class="soc">${socIcons()}<a href="tel:${tel}" dir="ltr">${C.phoneShow}</a></p><p class="demo">${L(C.demoNote)}</p></div></footer>
<a class="waf" target="_blank" rel="noopener" href="${wa(X(`Hello ${C.name}, I have a question.`, `مرحبًا ${C.nameAr || C.name}، لدي سؤال.`))}" aria-label="WhatsApp"><svg width="28" height="28" viewBox="0 0 24 24" fill="#fff"><path d="M17.5 14.4c-.3-.1-1.7-.8-2-.9-.3-.1-.5-.1-.7.1-.2.3-.8.9-.9 1.1-.2.2-.3.2-.6.1-.3-.1-1.2-.4-2.3-1.4-.9-.8-1.4-1.7-1.6-2-.2-.3 0-.5.1-.6l.4-.5c.1-.2.2-.3.3-.5.1-.2 0-.4 0-.5l-.9-2.2c-.2-.6-.5-.5-.7-.5h-.6c-.2 0-.5.1-.8.4-.3.3-1 1-1 2.4s1 2.8 1.2 3c.1.2 2 3.1 4.9 4.3.7.3 1.2.5 1.7.6.7.2 1.3.2 1.8.1.6-.1 1.7-.7 1.9-1.4.2-.7.2-1.2.2-1.4-.1-.1-.3-.2-.6-.3zM12 21.8c-1.8 0-3.5-.5-5-1.4l-.4-.2-3.7 1 1-3.6-.2-.4C2.7 15.6 2.2 13.8 2.2 12 2.2 6.6 6.6 2.2 12 2.2S21.8 6.6 21.8 12 17.4 21.8 12 21.8zM12 0C5.4 0 0 5.4 0 12c0 2.1.6 4.2 1.6 6L0 24l6.2-1.6c1.8 1 3.8 1.5 5.8 1.5 6.6 0 12-5.4 12-12S18.6 0 12 0z"/></svg></a>`;
app.innerHTML = html;

/* ---------- booking / ordering ---------- */
const st = { ch: B.choice ? B.choice.opts[0].id : '', it: {}, day: S.day(B.startDay || 0), time: '' };
const OFF = B.off || [], isOff = d => OFF.includes(new Date(d + 'T12:00').getDay());
for (let k = B.startDay || 0; isOff(st.day) && k < 14; k++) st.day = S.day(k + 1);
const cCh = document.getElementById('cCh'), adr = document.getElementById('adr');
function chips(el, items, on) { el.innerHTML = items.map(i => `<button type="button" data-v="${i.v}" class="${on(i.v) ? 'on' : ''}" ${i.dis ? 'disabled' : ''}>${i.h}</button>`).join(''); }
function draw() {
  if (cCh) { chips(cCh, B.choice.opts.map(o => ({ v: o.id, h: L(o) })), v => v === st.ch); adr.classList.toggle('hide', !(B.choice.addrOn && B.choice.addrOn === st.ch)); }
  if (C.mode === 'order') cIt.innerHTML = C.items.map(i => `<div class="q"><span>${L(i)}</span><div><button type="button" data-q="${i.id}" data-d="-1">−</button><b>${st.it[i.id] || 0}</b><button type="button" data-q="${i.id}" data-d="1">+</button></div></div>`).join('');
  else chips(cIt, C.items.map(i => ({ v: i.id, h: L(i) })), v => !!st.it[v]);
  const nd = B.days || 7;
  chips(cDay, [...Array(nd)].map((_, k) => { const d = S.day(k + (B.startDay || 0)); const dt = new Date(d + 'T12:00'); const lbl = k + (B.startDay || 0) === 0 ? X('Today', 'اليوم') : k + (B.startDay || 0) === 1 ? X('Tomorrow', 'غدًا') : dt.toLocaleDateString(AR ? 'ar-EG' : 'en-GB', { weekday: 'short' }); return { v: d, dis: isOff(d), h: `${lbl}<small>${dt.toLocaleDateString(AR ? 'ar-EG' : 'en-GB', { day: 'numeric', month: 'short' })}</small>` }; }), v => v === st.day);
  const n = new Date(), nowT = `${String(n.getHours()).padStart(2, '0')}:${String(n.getMinutes()).padStart(2, '0')}`;
  const sl = C.slots.map(t => ({ v: t, h: S.t12(t), dis: (st.day === S.day(0) && t <= nowT) || S.taken(st.day, t, st.ch) >= C.cap }));
  if (st.time && sl.find(s => s.v === st.time && s.dis)) st.time = '';
  chips(cTm, sl, v => v === st.time);
  if (!sl.some(s => !s.dis)) cTm.innerHTML = `<span class="mut">${X('Fully booked. Please pick another day.', 'المواعيد ممتلئة. اختر يومًا آخر.')}</span>`;
  const its = Object.entries(st.it).filter(([, q]) => q > 0).map(([id, q]) => (C.mode === 'order' ? q + '× ' : '') + L(S.item(id)));
  sum.textContent = [cCh ? L(B.choice.opts.find(o => o.id === st.ch)) : '', its.join(X(', ', '، ')) || L(B.pickTxt), S.niceDay(st.day), st.time ? S.t12(st.time) : X('choose a time', 'اختر وقتًا')].filter(Boolean).join(' · ');
}
const pick = (el, fn) => el && (el.onclick = e => { const b = e.target.closest('button'); if (!b || b.disabled) return; fn(b); draw(); });
pick(cCh, b => st.ch = b.dataset.v);
pick(cIt, b => { if (b.dataset.q) { const id = b.dataset.q; st.it[id] = Math.max(0, (st.it[id] || 0) + +b.dataset.d); } else { const v = b.dataset.v; if (st.it[v]) delete st.it[v]; else { if (!B.multi) st.it = {}; st.it[v] = 1; } } });
pick(cDay, b => st.day = b.dataset.v); pick(cTm, b => st.time = b.dataset.v);
document.getElementById('items').onclick = e => { const c = e.target.closest('[data-i]'); if (!c) return; if (C.mode !== 'order' && !B.multi) st.it = {}; st.it[c.dataset.i] = Math.max(1, st.it[c.dataset.i] || 0); draw(); document.getElementById('book').scrollIntoView(); };
bf.onsubmit = e => {
  e.preventDefault(); const err = t => { msg.className = 'msg err'; msg.textContent = t; };
  if (!Object.values(st.it).some(q => q > 0)) return err(L(B.pickErr));
  if (!st.time) return err(X('Please choose a time.', 'من فضلك اختر وقتًا.'));
  if (adr && !adr.classList.contains('hide') && !adr.value.trim()) { adr.focus(); return err(X('Please write the address.', 'من فضلك اكتب العنوان.')); }
  for (const x of (B.extra || [])) if (x.req && !document.getElementById('x_' + x.id).value.trim()) { document.getElementById('x_' + x.id).focus(); return err(X('Please fill in: ', 'من فضلك املأ: ') + L(x.label)); }
  if (!nm.value.trim()) { nm.focus(); return err(X('Please write your name.', 'من فضلك اكتب اسمك.')); }
  if (ph.value.replace(/\D/g, '').length < 10) { ph.focus(); return err(X('Please write a valid phone number.', 'من فضلك اكتب رقم هاتف صحيح.')); }
  const extra = {}; (B.extra || []).forEach(x => extra[x.id] = document.getElementById('x_' + x.id).value.trim());
  S.add({ name: nm.value.trim(), phone: ph.value.trim(), choice: st.ch, addr: adr && !adr.classList.contains('hide') ? adr.value.trim() : '', items: Object.fromEntries(Object.entries(st.it).filter(([, q]) => q > 0)), date: st.day, time: st.time, extra, note: nt.value.trim(), src: 'Website' });
  msg.className = 'msg ok'; msg.innerHTML = `<b>${L(B.okTitle)}</b> ${esc(sum.textContent)}<br>${L(B.okSub)}<br><a href="${AR ? 'admin-ar.html' : 'admin.html'}">${X('(Demo: see it in the dashboard)', '(للعرض: شاهده في لوحة التحكم)')}</a>`;
  st.it = {}; st.time = ''; nm.value = ph.value = nt.value = ''; if (adr) adr.value = ''; (B.extra || []).forEach(x => document.getElementById('x_' + x.id).value = ''); draw();
};
draw();
window.BOOK = { pick(ids, note, ch) { if (!B.multi) st.it = {}; [].concat(ids || []).forEach(i => st.it[i] = 1); if (ch && B.choice) st.ch = ch; if (note != null) nt.value = note; draw(); document.getElementById('book').scrollIntoView({ behavior: 'smooth' }); }, st, draw };

/* ---------- motion ---------- */
document.querySelectorAll('.rl').forEach(r => { const v = r.querySelector('video'); r.onclick = () => { document.querySelectorAll('.rl video').forEach(o => { if (o !== v) o.muted = true; }); if (v.paused) v.play(); v.muted = !v.muted; r.classList.toggle('on', !v.muted); }; });
const vio = new IntersectionObserver(es => es.forEach(e => { const v = e.target; e.isIntersecting ? v.play().catch(() => {}) : v.pause(); }), { threshold: .35 });
document.querySelectorAll('.rl video').forEach(v => vio.observe(v));
addEventListener('scroll', () => nav.classList.toggle('s', scrollY > 30), { passive: true });
const io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } }), { threshold: .08 });
document.querySelectorAll('.rv').forEach(e => io.observe(e));
})();
