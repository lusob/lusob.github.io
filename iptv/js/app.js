// Entry point: loads the app (main.js) after the sports agenda. The agenda is optional: if agenda.js is
// empty or missing (a bad GitHub Pages build, a stale proxy copy), it is retried once with a fresh URL and
// then replaced by agenda-off.js, so the app still starts. Any other failure shows a message and reloads
// once instead of leaving a black page. Old browsers use js/legacy.js (see index.html) and skip this.
let modern = true;
try { new Function('a?.b ?? (a ||= 1)'); } catch (e) { modern = false; }
if (modern) {
  const q = new URL(import.meta.url).search;
  const load = (f, extra = '') => import('./' + f + (extra ? (q ? q + '&' : '?') + extra : q));
  const agendaOk = m => { if (typeof m.Agenda !== 'function' || typeof m.eventRow !== 'function') throw new Error('agenda.js incompleto'); return m; };
  load('agenda.js').then(agendaOk)
    .catch(() => load('agenda.js', 'r=' + Date.now()).then(agendaOk))
    .catch(e => { console.warn('Sin agenda:', e); return load('agenda-off.js'); })
    .then(m => { globalThis.__agendaMod = m; return load('main.js'); })
    .catch(e => {
      console.error(e);
      const d = document.createElement('div');
      d.style.cssText = 'position:fixed;inset:0;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:14px;background:#0d0f13;color:#dfe2ea;font:16px sans-serif;text-align:center;padding:20px;z-index:99';
      d.innerHTML = '<div>No se pudo cargar la app.</div><small style="opacity:.6"></small><button style="padding:10px 20px;border-radius:10px;border:0;font-size:16px">Reintentar</button>';
      d.querySelector('small').textContent = String(e && e.message || e);
      d.querySelector('button').onclick = () => location.reload();
      (document.body || document.documentElement).append(d);
      try {   // a bad copy is usually fixed a few seconds later: one automatic reload
        const t = +sessionStorage.getItem('iptv-boot') || 0;
        if (Date.now() - t > 60000) { sessionStorage.setItem('iptv-boot', Date.now()); setTimeout(() => location.reload(), 5000); }
      } catch (_) {}
    });
}
