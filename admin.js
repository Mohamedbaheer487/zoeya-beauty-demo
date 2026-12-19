/* Nova demo engine: simple team dashboard (bookings/orders + clients database). */
(() => {
const C = CFG, AR = S.AR, X = (e, a) => AR ? a : e, L = S.L, esc = S.esc;
document.title = X('Dashboard', 'لوحة التحكم') + ' | ' + C.name;
const app = document.getElementById('app');
app.innerHTML = `
<header class="top"><div class="in">
  <div class="logo"><img src="${C.logo}" alt=""><span>${esc(C.name)}</span><small>${L(C.dashName)}</small></div><span class="sp"></span>
  <button class="btn dk" id="addB">+ ${L(C.newLabel)}</button><a class="btn" href="${AR ? 'admin.html' : 'admin-ar.html'}">${AR ? 'English' : 'العربية'}</a><a class="btn" href="${AR ? 'ar.html' : 'index.html'}">${X('Website', 'الموقع')}</a>
</div></header>
<div class="bar"><div class="seg" id="seg"><button data-v="today" class="on">${X('Today', 'اليوم')}</button><button data-v="next">${X('Upcoming', 'القادمة')}</button><button data-v="clients">${L(C.clientsLabel)}</button></div></div>
<main><div class="tip">${L(C.tip)}</div><div class="stats" id="stats"></div><div id="view"></div></main>
<dialog id="dlg"><h3>${L(C.newLabel)}</h3><form id="af" method="dialog">
  <div class="two"><label>${X('Name', 'الاسم')}<input name="name" required></label><label>${X('Phone', 'الهاتف')}<input name="phone" required dir="ltr"></label></div>
  ${C.book.choice ? `<label>${L(C.book.choice.label)}<select name="choice">${C.book.choice.opts.map(o => `<option value="${o.id}">${L(o)}</option>`).join('')}</select></label>` : ''}
  <label>${L(C.book.itemLabel)}<div class="chk">${C.items.map(i => C.mode === 'order' ? `<span class="qi">${L(i)} <input type="number" min="0" value="0" data-it="${i.id}"></span>` : `<label><input type="checkbox" data-it="${i.id}">${L(i)}</label>`).join('')}</div></label>
  ${(C.book.extra || []).map(x => `<label>${L(x.label)}<input name="x_${x.id}"></label>`).join('')}
  <div class="two"><label>${X('Day', 'اليوم')}<input type="date" name="date" required></label><label>${X('Time', 'الوقت')}<select name="time">${C.slots.map(t => `<option value="${t}">${S.t12(t)}</option>`).join('')}</select></label></div>
  <label>${X('Note', 'ملاحظة')}<textarea name="note" rows="2"></textarea></label>
  <div class="row"><button class="btn" value="cancel" formnovalidate>${X('Cancel', 'إلغاء')}</button><button class="btn dk" value="save">${X('Save', 'حفظ')}</button></div>
</form></dialog><div class="toast" id="toast"></div>`;
let view = 'today', sel = null, q = '';
const V = document.getElementById('view');
const toast = t => { const e = document.getElementById('toast'); e.textContent = t; e.classList.add('on'); clearTimeout(toast.t); toast.t = setTimeout(() => e.classList.remove('on'), 1800); };
const itTxt = r => Object.entries(r.items || {}).map(([id, qn]) => (C.mode === 'order' ? qn + '× ' : '') + L(S.item(id))).join(X(', ', '، '));
const chTxt = r => C.book.choice && r.choice ? L(C.book.choice.opts.find(o => o.id === r.choice)) : '';
const first = n => String(n).split(' ')[0];
const wa = (p, t) => `https://wa.me/${S.waNum(p)}?text=${encodeURIComponent(t)}`;
function clients() {
  const m = {}; S.all().forEach(r => { const k = S.waNum(r.phone); (m[k] = m[k] || { k, name: r.name, phone: r.phone, recs: [] }).recs.push(r); });
  const N = S.notes();
  Object.values(m).forEach(c => {
    c.recs.sort((a, b) => (b.date + b.time).localeCompare(a.date + a.time));
    c.done = c.recs.filter(r => C.done.includes(r.status));
    const last = c.done[0]; c.last = last ? last.date : '';
    const dd = last ? Math.max(0, ...Object.keys(last.items || {}).map(i => S.item(i).due || 0)) : 0;
    c.due = last && dd ? S.addDays(last.date, dd) : '';
    c.f = N[c.k] || {};
  });
  return m;
}
function dueTxt(d) { if (!d) return ''; const n = S.daysTo(d); return n < 0 ? `<span class="due">${L(C.dueLabel)}: ${X('overdue', 'متأخر')} (${S.niceDay(d)})</span>` : n <= 7 ? `<span class="soon">${L(C.dueLabel)}: ${S.niceDay(d)}</span>` : `<span class="mut">${L(C.dueLabel)}: ${S.niceDay(d)}</span>`; }
function card(r) {
  const F = S.flow(r.status), nx = C.next[r.status], open = !C.closed.includes(r.status);
  return `<div class="card" style="--c:${F.c}"><div class="tm">${S.t12(r.time)}${view === 'next' ? '' : ''}</div>
  <div class="who"><b data-k="${S.waNum(r.phone)}">${esc(r.name)}</b> <span class="pill">${L(F)}</span>
  <div>${esc(itTxt(r))}${chTxt(r) ? ' · ' + esc(chTxt(r)) : ''}${r.addr ? ' · ' + esc(r.addr) : ''} · <span dir="ltr">${esc(r.phone)}</span>${r.src === 'Website' ? ` · <b class="web">${X('Website', 'الموقع')}</b>` : ''}</div>
  ${Object.entries(r.extra || {}).filter(([, v]) => v).map(([k, v]) => `<div>${L((C.book.extra || []).find(x => x.id === k)?.label)}: ${esc(v)}</div>`).join('')}${r.note ? `<div class="nt">${esc(r.note)}</div>` : ''}</div>
  <div class="acts">${nx ? `<button class="ok" data-id="${r.id}" data-s="${nx}">${L(S.flow(nx).btn || S.flow(nx))}</button>` : ''}${open ? `<button class="ns" data-id="${r.id}" data-s="${C.lost}">${L(S.flow(C.lost))}</button>` : `<button data-id="${r.id}" data-s="${C.flow[0].id}">${X('Undo', 'تراجع')}</button>`}
  <a class="wa" target="_blank" rel="noopener" href="${wa(r.phone, C.msg.remind(r, X, first, itTxt))}">WhatsApp</a><a href="tel:${esc(r.phone)}">${X('Call', 'اتصال')}</a></div></div>`;
}
function setStatus(id, s) { const A = S.all(), r = A.find(x => x.id == id); r.status = s; S.save(A); toast(X('Saved: ', 'تم الحفظ: ') + L(S.flow(s))); render(); }
function render() {
  seg.querySelectorAll('button').forEach(b => b.classList.toggle('on', b.dataset.v === view));
  const A = S.all(), td = S.day(0), CL = clients();
  const tA = A.filter(r => r.date === td), dueN = Object.values(CL).filter(c => c.due && S.daysTo(c.due) <= 7).length;
  stats.innerHTML = [[X('Today', 'اليوم'), tA.length, 'today'], [L(S.flow(C.flow[0].id).wait || { en: 'To confirm', ar: 'بانتظار التأكيد' }), A.filter(r => r.status === C.flow[0].id && r.date >= td).length, 'next', 'warn'], [L(C.clientsLabel), Object.keys(CL).length, 'clients'], [L(C.dueStat), dueN, 'clients', 'warn']].map(s => `<button class="st ${s[3] || ''}" data-go="${s[2]}"><span>${s[0]}</span><b>${s[1]}</b></button>`).join('');
  if (view === 'today') { const L2 = tA.sort((a, b) => a.time.localeCompare(b.time)); V.innerHTML = L2.length ? `<div class="cards">${L2.map(card).join('')}</div>` : `<div class="empty">${X('Nothing today yet.', 'لا يوجد شيء اليوم بعد.')}</div>`; }
  else if (view === 'next') {
    const L2 = A.filter(r => r.date > td).sort((a, b) => (a.date + a.time).localeCompare(b.date + b.time)), g = {}; L2.forEach(r => (g[r.date] = g[r.date] || []).push(r));
    V.innerHTML = `<div class="tools"><button class="btn" id="csv">${X('Export to Excel (CSV)', 'تصدير إلى Excel (CSV)')}</button></div>` + (L2.length ? Object.entries(g).map(([d, l]) => `<div class="day">${S.niceDay(d)} · ${l.length}</div><div class="cards">${l.map(card).join('')}</div>`).join('') : `<div class="empty">${X('Nothing upcoming.', 'لا يوجد شيء قادم.')}</div>`);
  } else profile(CL);
}
function profile(CL) {
  const ks = Object.keys(CL).filter(k => !q || (CL[k].name + ' ' + k).toLowerCase().includes(q)).sort((a, b) => (CL[a].due || '9').localeCompare(CL[b].due || '9'));
  if (!sel || !CL[sel]) sel = ks[0]; const c = CL[sel];
  const loyal = C.loyalty ? c?.done.length % C.loyalty : 0;
  V.innerHTML = `<div class="tools"><input id="qq" placeholder="${X('Search name or phone', 'ابحث بالاسم أو الهاتف')}" value="${esc(q)}"></div><div class="cl"><div class="list">${ks.map(k => `<div data-pk="${k}" class="${k === sel ? 'on' : ''}"><b>${esc(CL[k].name)}</b> <small>· ${CL[k].done.length} ${L(C.visitWord)}</small><br><small>${dueTxt(CL[k].due) || (CL[k].last ? X('Last: ', 'آخر: ') + S.niceDay(CL[k].last) : X('New client', 'عميل جديد'))}</small></div>`).join('')}</div>
  ${c ? `<div class="prof"><h2>${esc(c.name)}</h2><p class="mut"><span dir="ltr">${esc(c.phone)}</span> · ${c.done.length} ${L(C.visitWord)}${c.last ? ' · ' + X('last', 'آخر') + ' ' + S.niceDay(c.last) : ''}</p>
  ${c.due ? `<p style="margin-top:6px">${dueTxt(c.due)}</p>` : ''}
  ${C.loyalty ? `<div class="loy">${[...Array(C.loyalty)].map((_, i) => `<i class="${i < loyal ? 'f' : ''}"></i>`).join('')}<span>${L(C.loyaltyTxt)}</span></div>` : ''}
  <div class="grid2">${C.clientFields.map(f => `<label>${L(f)}<input data-f="${f.id}" value="${esc(c.f[f.id] || '')}"></label>`).join('')}</div>
  <label class="nl">${X('Notes', 'ملاحظات')}<textarea data-f="notes" rows="3">${esc(c.f.notes || '')}</textarea></label>
  <div class="row s"><button class="btn dk" id="nb2">+ ${L(C.newLabel)}</button>${c.due ? `<a class="btn wa" target="_blank" rel="noopener" href="${wa(c.phone, C.msg.due(c, X, first))}">${L(C.dueBtn)}</a>` : ''}<a class="btn" href="tel:${esc(c.phone)}">${X('Call', 'اتصال')}</a></div>
  <div class="hist">${c.recs.map(r => `<div><span>${S.niceDay(r.date)} · ${esc(itTxt(r))}</span><span class="pill" style="--c:${S.flow(r.status).c}">${L(S.flow(r.status))}</span></div>`).join('')}</div></div>` : `<div class="empty">${X('No clients yet.', 'لا يوجد عملاء بعد.')}</div>`}</div>`;
  const qq = document.getElementById('qq'); qq.oninput = () => { q = qq.value.toLowerCase(); const p = qq.selectionStart; render(); const n = document.getElementById('qq'); n.focus(); n.setSelectionRange(p, p); };
  V.querySelectorAll('[data-f]').forEach(i => i.onchange = () => { const N = S.notes(); N[sel] = N[sel] || {}; N[sel][i.dataset.f] = i.value; S.saveNotes(N); toast(X('Saved', 'تم الحفظ')); });
  const nb2 = document.getElementById('nb2'); if (nb2) nb2.onclick = () => openNew(c);
}
document.addEventListener('click', e => { const t = e.target;
  if (t.dataset.s && t.dataset.id) setStatus(t.dataset.id, t.dataset.s);
  if (t.dataset.v) { view = t.dataset.v; render(); }
  if (t.closest('[data-go]')) { view = t.closest('[data-go]').dataset.go; render(); }
  if (t.dataset.k) { sel = t.dataset.k; view = 'clients'; render(); }
  if (t.closest('[data-pk]')) { sel = t.closest('[data-pk]').dataset.pk; render(); }
  if (t.id === 'csv') { const rows = [['Date', 'Time', 'Name', 'Phone', C.book.choice ? L(C.book.choice.label) : '', 'Items', 'Status', 'Source', 'Note'], ...S.all().sort((a, b) => (a.date + a.time).localeCompare(b.date + b.time)).map(r => [r.date, r.time, r.name, r.phone, r.choice, Object.entries(r.items).map(([i, n]) => n + 'x ' + S.item(i).en).join(' + '), r.status, r.src, r.note])];
    const l = document.createElement('a'); l.href = URL.createObjectURL(new Blob(['﻿' + rows.map(r => r.map(v => `"${String(v ?? '').replace(/"/g, '""')}"`).join(',')).join('\n')], { type: 'text/csv' })); l.download = C.key + '-records.csv'; l.click(); }
});
function openNew(c) { af.reset(); af.date.value = S.day(0); if (c) { af.name.value = c.name; af.phone.value = c.phone; } dlg.showModal(); }
addB.onclick = () => openNew();
af.addEventListener('submit', e => { if (!e.submitter || e.submitter.value !== 'save') return;
  const items = {}; af.querySelectorAll('[data-it]').forEach(i => { const v = i.type === 'checkbox' ? (i.checked ? 1 : 0) : +i.value; if (v > 0) items[i.dataset.it] = v; });
  if (!Object.keys(items).length) { e.preventDefault(); toast(X('Choose at least one item', 'اختر عنصرًا واحدًا على الأقل')); return; }
  const f = new FormData(af), extra = {}; (C.book.extra || []).forEach(x => extra[x.id] = (f.get('x_' + x.id) || '').trim());
  S.add({ name: f.get('name').trim(), phone: f.get('phone').trim(), choice: f.get('choice') || '', items, date: f.get('date'), time: f.get('time'), extra, note: (f.get('note') || '').trim(), src: 'Phone', status: C.next[C.flow[0].id] || C.flow[0].id });
  view = f.get('date') === S.day(0) ? 'today' : 'next'; render(); toast(X('Saved', 'تم الحفظ')); });
addEventListener('storage', render);
render();
})();
