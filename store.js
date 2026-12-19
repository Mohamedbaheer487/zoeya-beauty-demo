/* Nova demo engine: data store + helpers (demo: saved in this browser). Needs CFG. */
const S = (() => {
  const AR = document.documentElement.lang === 'ar';
  const K = CFG.key, KR = K + '_recs', KN = K + '_notes', KV = K + '_v', VER = CFG.ver || '1';
  const L = o => (o ? (AR ? (o.ar ?? o.en) : o.en) : '');
  const iso = d => new Date(d.getTime() - d.getTimezoneOffset() * 6e4).toISOString().slice(0, 10);
  const day = n => iso(new Date(Date.now() + n * 864e5));
  const addDays = (d, n) => iso(new Date(new Date(d + 'T12:00').getTime() + n * 864e5));
  const daysTo = d => Math.round((new Date(d + 'T12:00') - new Date(day(0) + 'T12:00')) / 864e5);
  const t12 = t => { const [h, m] = t.split(':').map(Number); return `${h % 12 || 12}:${String(m).padStart(2, '0')} ${AR ? (h >= 12 && h < 24 ? 'م' : 'ص') : (h >= 12 && h < 24 ? 'PM' : 'AM')}`; };
  const niceDay = d => new Date(d + 'T12:00').toLocaleDateString(AR ? 'ar-EG' : 'en-GB', { weekday: 'short', day: 'numeric', month: 'short' });
  const waNum = p => { let d = String(p).replace(/\D/g, ''); if (d.startsWith('0')) d = '20' + d.slice(1); return d; };
  const esc = s => String(s ?? '').replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  const item = id => CFG.items.find(i => i.id === id) || { en: id, ar: id };
  const flow = id => CFG.flow.find(f => f.id === id) || CFG.flow[0];
  if (localStorage.getItem(KV) !== VER) {
    let id = 1;
    const R = CFG.seed.map(s => ({ id: id++, name: s[0], phone: s[1], choice: s[2] || '', items: s[3], date: day(s[4]), time: s[5], status: s[6], extra: s[7] || {}, note: s[8] || '', src: s[9] || 'Phone', addr: s[10] || '', created: new Date().toISOString() }));
    localStorage.setItem(KR, JSON.stringify(R)); localStorage.setItem(KN, JSON.stringify(CFG.seedNotes || {})); localStorage.setItem(KV, VER);
  }
  const all = () => JSON.parse(localStorage.getItem(KR) || '[]');
  const save = A => localStorage.setItem(KR, JSON.stringify(A));
  const notes = () => JSON.parse(localStorage.getItem(KN) || '{}');
  const saveNotes = N => localStorage.setItem(KN, JSON.stringify(N));
  function add(r) { const A = all(); r.id = Date.now(); r.created = new Date().toISOString(); r.status = r.status || CFG.flow[0].id; A.push(r); save(A); return r; }
  const live = r => !CFG.closed.includes(r.status) || CFG.done.includes(r.status);
  const taken = (date, time, ch) => all().filter(a => a.date === date && a.time === time && (!CFG.capPerChoice || a.choice === ch) && !['No-show', 'Cancelled'].includes(a.status)).length;
  return { AR, L, iso, day, addDays, daysTo, t12, niceDay, waNum, esc, item, flow, all, save, notes, saveNotes, add, taken, live };
})();
