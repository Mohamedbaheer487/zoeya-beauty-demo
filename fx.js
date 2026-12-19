(() => {
const AR = S.AR, X = (e, a) => AR ? a : e, L = S.L;
const mk = h => { const s = document.createElement('section'); s.id = 'fx'; s.innerHTML = `<div class="wrap">${h}</div>`; document.getElementById('book').before(s); return s; };
const chips = (el, opts, cur) => el.innerHTML = opts.map(o => `<button type="button" data-v="${o[0]}" class="${o[0] === cur ? 'on' : ''}">${o[1]}</button>`).join('');
const st = { occ: 'everyday', focus: 'both', vibe: 'natural' };
const s = mk(`<div class="fxw"><div><span class="kick">${X('Look finder', 'اكتشفي لوكك')}</span><h2>${X('Your look in <em>20 seconds.</em>', 'لوكك في <em>20 ثانية.</em>')}</h2><p class="sub">${X('Three taps and we suggest what to book.', 'ثلاث ضغطات ونقترح عليكِ ماذا تحجزين.')}</p>
<div class="fq"><b>${X('The occasion', 'المناسبة')}</b><div class="chips" id="zo1"></div></div><div class="fq"><b>${X('Focus', 'التركيز')}</b><div class="chips" id="zo2"></div></div><div class="fq"><b>${X('Your vibe', 'الستايل')}</b><div class="chips" id="zo3"></div></div></div>
<div><img id="zoimg" src="media/g5.jpg" alt="" style="width:100%;height:340px;object-fit:cover;border-radius:var(--cr2,24px);display:block"><div class="res" id="zores"></div></div></div>`);
const O1 = [['everyday', X('Everyday', 'يومي')], ['event', X('Event or night out', 'مناسبة أو سهرة')], ['bride', X('Bride', 'عروسة')]], O2 = [['hair', X('Hair', 'شعر')], ['nails', X('Nails', 'أظافر')], ['both', X('Both', 'الاثنين')]], O3 = [['natural', X('Soft & natural', 'ناعم وطبيعي')], ['glam', X('Golden glam', 'جلام ذهبي')]];
function draw() {
  chips(zo1, O1, st.occ); chips(zo2, O2, st.focus); chips(zo3, O3, st.vibe);
  let ids = [];
  if (st.occ === 'bride') ids = ['bride'];
  else {
    if (st.focus !== 'nails') { ids.push(st.occ === 'event' ? 'style' : 'blow'); if (st.vibe === 'glam' && st.occ === 'everyday') ids.push('color'); }
    if (st.focus !== 'hair') ids.push(st.vibe === 'glam' ? 'art' : 'gel');
  }
  const name = { bride: X('The bridal glow', 'إطلالة العروسة'), event: st.vibe === 'glam' ? X('Golden hour glam', 'جلام الساعة الذهبية') : X('Effortless evening', 'سهرة ببساطة'), everyday: st.vibe === 'glam' ? X('Fresh colour, fresh you', 'لون جديد وإحساس جديد') : X('Soft & polished', 'ناعم ومرتب') }[st.occ];
  zoimg.src = 'media/' + { blow: 'g8', style: 'g9', color: 'g3', gel: 'g5', art: 'g7', bride: 'g0' }[ids[0]] + '.jpg';
  zores.innerHTML = `<h3>${name}</h3><p>${X('We suggest:', 'نقترح عليكِ:')}</p><ul>${ids.map(i => `<li>${L(S.item(i))}</li>`).join('')}</ul><button class="btn bp" id="zogo">${X('Book this look', 'احجزي هذا اللوك')}</button>`;
  zogo.onclick = () => window.BOOK.pick(ids, X('Look finder: ', 'اكتشفي لوكك: ') + name);
}
const on = (el, k) => el.onclick = e => { const b = e.target.closest('button'); if (b) { st[k] = b.dataset.v; draw(); } };
on(zo1, 'occ'); on(zo2, 'focus'); on(zo3, 'vibe'); draw();
})();
