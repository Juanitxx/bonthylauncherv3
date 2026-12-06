let info = null;
const fmt = ms => { const s = Math.floor(ms / 1000), h = Math.floor(s / 3600), m = Math.floor(s / 60) % 60; return h ? `${h}h ${String(m).padStart(2, '0')}m` : `${String(m).padStart(2, '0')}:${String(s % 60).padStart(2, '0')}`; };
function tick() {
  if (!info) return;
  const elapsed = Date.now() - info.since;
  document.getElementById('sub').textContent = `${info.state === 'loading' ? 'Cargando · ' : ''}Minecraft ${info.version} · ${info.loader} · ${fmt(elapsed)}`;
  document.getElementById('card').style.display = info.autoHide && info.state === 'playing' && elapsed > 20000 ? 'none' : 'flex';
}
api.on('overlay', d => { info = d; tick(); });
setInterval(tick, 1000);
