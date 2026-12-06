const $ = s => document.querySelector(s);
const NAMES = { fabric: 'Fabric', forge: 'Forge', vanilla: 'Vanilla' };
const ICONS = {
  rocket: '<path d="M4.5 16.5c-1.5 1.3-2 5-2 5s3.7-.5 5-2c.7-.8.7-2.1-.1-2.9a2.2 2.2 0 0 0-2.9-.1z"/><path d="M12 15l-3-3a22 22 0 0 1 2-4A12.9 12.9 0 0 1 22 2c0 2.7-.8 7.5-6 11a22 22 0 0 1-4 2z"/><path d="M9 12H4s.6-3 2-4c1.6-1.1 5 0 5 0M12 15v5s3-.6 4-2c1.1-1.6 0-5 0-5"/>',
  gamepad: '<rect x="2" y="6" width="20" height="12" rx="3"/><path d="M6 12h4M8 10v4"/><circle cx="15" cy="11" r="1"/><circle cx="18" cy="13" r="1"/>',
  puzzle: '<path d="M20.5 11H19V7a2 2 0 0 0-2-2h-4V3.5a2.5 2.5 0 0 0-5 0V5H4a2 2 0 0 0-2 2v3.8h1.5a2.7 2.7 0 0 1 0 5.4H2V20a2 2 0 0 0 2 2h3.8v-1.5a2.7 2.7 0 0 1 5.4 0V22H17a2 2 0 0 0 2-2v-4h1.5a2.5 2.5 0 0 0 0-5z"/>',
  gift: '<rect x="3" y="8" width="18" height="4" rx="1"/><path d="M12 8v13M19 12v7a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2v-7M7.5 8a2.5 2.5 0 0 1 0-5C11 3 12 8 12 8s1-5 4.5-5a2.5 2.5 0 0 1 0 5"/>',
  run: '<circle cx="14" cy="4" r="1.6"/><path d="M5 12l4-2 3 1 2 4 4 1M9 10l-1 5-3 4M12 11l-2 4 3 3v4"/>',
  users: '<path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M23 21v-2a4 4 0 0 0-3-3.9M16 3.1a4 4 0 0 1 0 7.8"/>',
  settings: '<circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.7 1.7 0 0 0 .3 1.8l.1.1a2 2 0 1 1-2.8 2.8l-.1-.1a1.7 1.7 0 0 0-1.8-.3 1.7 1.7 0 0 0-1 1.5V21a2 2 0 1 1-4 0v-.1a1.7 1.7 0 0 0-1.1-1.5 1.7 1.7 0 0 0-1.8.3l-.1.1a2 2 0 1 1-2.8-2.8l.1-.1a1.7 1.7 0 0 0 .3-1.8 1.7 1.7 0 0 0-1.5-1H3a2 2 0 1 1 0-4h.1a1.7 1.7 0 0 0 1.5-1.1 1.7 1.7 0 0 0-.3-1.8l-.1-.1a2 2 0 1 1 2.8-2.8l.1.1a1.7 1.7 0 0 0 1.8.3H9a1.7 1.7 0 0 0 1-1.5V3a2 2 0 1 1 4 0v.1a1.7 1.7 0 0 0 1 1.5 1.7 1.7 0 0 0 1.8-.3l.1-.1a2 2 0 1 1 2.8 2.8l-.1.1a1.7 1.7 0 0 0-.3 1.8V9a1.7 1.7 0 0 0 1.5 1H21a2 2 0 1 1 0 4h-.1a1.7 1.7 0 0 0-1.5 1z"/>',
  music: '<path d="M9 18V5l12-2v13"/><circle cx="6" cy="18" r="3"/><circle cx="18" cy="16" r="3"/>',
  min: '<path d="M5 12h14"/>', max: '<rect x="5" y="5" width="14" height="14" rx="1"/>', close: '<path d="M6 6l12 12M18 6L6 18"/>'
};
const icon = n => { const sp = document.createElement('span'); sp.innerHTML = `<svg viewBox="0 0 24 24">${ICONS[n]}</svg>`; return sp.firstChild; };
const TABS = [['launchpad', 'rocket', 'Inicio'], ['versions', 'gamepad', 'Versiones'], ['mods', 'puzzle', 'Mods'], ['cosmetics', 'gift', 'Cosméticos'], ['emotes', 'run', 'Emotes'], ['friends', 'users', 'Amigos'], ['gap'], ['settings', 'settings', 'Ajustes']];
const DEFAULTS = { version: '1.21.1', loader: 'fabric', ram: 4, fov: 90, equipped: {}, emotes: [], profiles: [], accent: '#e0261b', volume: 0.5, ambient: false, snow: true, discordId: '', presenceUrl: '', overlay: true, overlayHide: false };
const ACCENTS = ['#e0261b', '#2fd072', '#3b82f6', '#8b5cf6', '#f59e0b', '#ec4899', '#22d3ee'];

let s, all = [], bonthVersion = '1.21.1', logged = false, acc = { active: null, list: [] }, closet = null, slot = 'hat', modTab = 'installed', loaderFilter = 'all', friendsData = { presence: false, list: [] };
let emoteList = [], cosViewer, emoViewer, setTab = 'game', newsImage = '', loadTimer = 0;

function el(tag, props = {}, ...kids) { const e = Object.assign(document.createElement(tag), props); e.append(...kids.filter(k => k !== null && k !== undefined && k !== false)); return e; }
function toast(m) { const t = $('#toast'); t.textContent = m; t.style.display = 'block'; clearTimeout(t.timer); t.timer = setTimeout(() => t.style.display = 'none', 5000); }
const run = fn => async (...a) => { try { await fn(...a); } catch (e) { toast(String(e.message || e).replace(/^Error invoking remote method '\w+': (Error: )?/, '')); } };
const save = () => api.save(s);

// ---------- Fondo: imagen nocturna + nieve ----------
function startFx() {
  const cv = $('#bgfx'), g = cv.getContext('2d'), img = new Image(); img.src = 'background.jpg';
  const flakes = Array.from({ length: 90 }, () => ({ x: Math.random(), y: Math.random(), r: 0.8 + Math.random() * 2.2, v: 0.02 + Math.random() * 0.05, d: Math.random() * 6 }));
  let last = performance.now();
  (function frame(now) {
    setTimeout(() => requestAnimationFrame(frame), 33);
    if (document.hidden) return;
    const w = cv.clientWidth, h = cv.clientHeight, dt = Math.min(0.1, (now - last) / 1000); last = now;
    if (cv.width !== w || cv.height !== h) { cv.width = w; cv.height = h; }
    g.fillStyle = '#05080c'; g.fillRect(0, 0, w, h);
    if (img.complete && img.naturalWidth) { const k = Math.max(w / img.naturalWidth, h / img.naturalHeight), iw = img.naturalWidth * k, ih = img.naturalHeight * k; g.drawImage(img, (w - iw) / 2, (h - ih) / 2, iw, ih); }
    const grad = g.createLinearGradient(0, 0, w, 0); grad.addColorStop(0, 'rgba(4,6,10,.72)'); grad.addColorStop(1, 'rgba(4,6,10,.38)'); g.fillStyle = grad; g.fillRect(0, 0, w, h);
    if (s && s.snow) {
      g.fillStyle = 'rgba(255,255,255,.8)';
      for (const f of flakes) { f.y += f.v * dt; f.d += dt; if (f.y > 1.02) { f.y = -0.02; f.x = Math.random(); } g.beginPath(); g.arc((f.x + Math.sin(f.d) * 0.01) * w, f.y * h, f.r, 0, 7); g.fill(); }
    }
  })(performance.now());
}

// ---------- Versiones ----------
const ERAS = { 21: ['Tricky Trials', 18, 'Cámaras de prueba, mazas y el Crafter.'], 20: ['Trails & Tales', 140, 'Arqueología, camellos y el sniffer.'], 19: ['The Wild Update', 160, 'Manglares, Warden y el Deep Dark.'],
  18: ['Caves & Cliffs II', 270, 'Mundo más alto y profundo.'], 17: ['Caves & Cliffs I', 285, 'Ajolotes, cobre y amatistas.'], 16: ['Nether Update', 355, 'Piglins, netherita y bastiones.'],
  15: ['Buzzy Bees', 45, 'Abejas y miel.'], 14: ['Village & Pillage', 30, 'Aldeas renovadas.'], 13: ['Update Aquatic', 195, 'Océanos y delfines.'], 12: ['World of Color', 330, 'Terracota y loros.'],
  8: ['Combate clásico', 215, 'La favorita del PvP.'], 7: ['Clásica', 25, 'Una era mítica del juego.'] };
function era(id) {
  const m = /^1\.(\d+)/.exec(id);
  if (!m) return { name: 'Nueva generación', hue: 205, info: 'Las versiones más nuevas, leídas en vivo desde Mojang.' };
  const e = ERAS[+m[1]] || ['Minecraft', 200, 'Versión de Minecraft Java.'];
  return { name: e[0], hue: e[1], info: e[2] };
}
const art = (hue, big) => `linear-gradient(${big ? 140 : 160}deg,hsl(${hue} 72% 46%),hsl(${(hue + 40) % 360} 60% 16%))`;

function curVersion() { return all.find(v => v.id === s.version) || all[0]; }
function setVersion(id, loader) {
  const v = all.find(x => x.id === id); if (!v) return;
  s.version = v.id; s.loader = loader && v.loaders.includes(loader) ? loader : (v.loaders.includes(s.loader) ? s.loader : v.loaders[0]);
  save(); paint(); paintVersions();
}
function paintVersions() {
  const q = $('#verSearch').value.trim().toLowerCase();
  $('#loaderFilter').replaceChildren(...['all', 'fabric', 'forge', 'vanilla'].map(l => el('button', { className: 'chipBtn' + (loaderFilter === l ? ' on' : ''), textContent: l === 'all' ? 'Todos' : NAMES[l], onclick: () => { loaderFilter = l; paintVersions(); } })));
  const list = all.filter(v => (!q || v.id.includes(q)) && (loaderFilter === 'all' || v.loaders.includes(loaderFilter)));
  $('#verGrid').replaceChildren(...list.map(v => {
    const e = era(v.id), a = el('div', { className: 'art' }, v.bonth ? el('em', { textContent: 'BONTH MOD' }) : null, el('small', { textContent: 'MINECRAFT' }), el('b', { textContent: v.id }));
    a.style.background = art(e.hue);
    return el('button', { className: 'verCard' + (v.id === s.version ? ' on' : ''), onclick: () => setVersion(v.id) }, a, el('div', { className: 'cap' }, el('span', { textContent: v.bonth ? `Bonth ${v.id}` : e.name }), el('span', { textContent: '▶' })));
  }));
  const v = curVersion(), e = era(v.id);
  $('#verCover').style.background = art(e.hue, true); $('#verCover').textContent = `Minecraft ${v.id}`;
  $('#verName').textContent = e.name; $('#verInfo').textContent = e.info + (v.bonth ? ' Incluye el Bonth Mod (menú con Shift derecho).' : '');
  $('#verSel').textContent = v.id;
  $('#loaders').replaceChildren(...v.loaders.map(l => el('button', { className: 'chipBtn' + (s.loader === l ? ' on' : ''), textContent: NAMES[l], onclick: () => { s.loader = l; save(); paint(); paintVersions(); } })));
  const forge = v.loaders.includes('forge') && s.loader === 'forge';
  $('#forgeExtra').hidden = !forge;
  $('#forgeExtra').replaceChildren(...(forge ? [el('button', { className: 'soft', textContent: 'Forge + OptiFine (.jar)', onclick: run(async () => { if (await api.optifine(v.id)) toast('OptiFine añadido'); }) }), el('button', { className: 'soft', textContent: 'Descargar OptiFine', onclick: run(() => api.optifineWeb()) })] : []));
  $('#profiles').replaceChildren(...(s.profiles.length ? s.profiles.map(p => el('div', { className: 'profileRow' },
    el('button', { className: 'soft', textContent: `${p.name} · ${p.version} ${NAMES[p.loader]}`, onclick: () => setVersion(p.version, p.loader) }),
    el('button', { className: 'x', textContent: '✕', onclick: () => { s.profiles = s.profiles.filter(x => x.id !== p.id); save(); paintVersions(); } }))) : [el('p', { className: 'muted', textContent: 'Aún no tienes perfiles.' })]));
}

// ---------- Inicio ----------
function paint() {
  const cur = acc.list.find(a => a.uuid === acc.active), h = new Date().getHours();
  $('#greet').textContent = `${h < 12 ? 'Buenos días' : h < 19 ? 'Buenas tardes' : 'Buenas noches'}${cur ? ', ' + cur.name : ''}`;
  $('#playSub').textContent = `Minecraft ${s.version} · ${NAMES[s.loader]}`;
  const v = curVersion();
  $('#heroSub').textContent = v && v.bonth && s.loader === 'fabric' ? 'Con Bonth Mod: menú propio, HUD y mods dentro del juego.' : 'Cuentas, amigos, Discord, aviso de juego, cosméticos y emotes funcionan en esta versión.';
}
async function paintNews() {
  const items = await api.news();
  const add = el('div', { className: 'news add', textContent: '+ Añadir novedad o banner', onclick: () => openNews() });
  $('#newsGrid').replaceChildren(add, ...items.map(n => {
    const c = el('div', { className: 'news', onclick: () => n.link && api.openExternal(n.link) }, el('b', { textContent: n.title }), n.text ? el('small', { textContent: n.text }) : null,
      el('button', { className: 'del', textContent: '✕', onclick: run(async e => { e.stopPropagation(); await api.removeNews(n.id); paintNews(); }) }));
    if (n.image) c.style.backgroundImage = `url("${n.image}")`;
    return c;
  }));
}
function openNews() { newsImage = ''; $('#nTitle').value = $('#nText').value = $('#nLink').value = ''; $('#nImageName').textContent = 'Sin imagen'; $('#newsBox').showModal(); }

// ---------- Amigos ----------
function headImg(name, cls = 'head') {
  const i = el('img', { className: cls, alt: '', src: `https://minotar.net/helm/${encodeURIComponent(name)}/32.png` });
  i.onerror = () => i.replaceWith(el('div', { className: cls, textContent: (name[0] || '?').toUpperCase() }));
  return i;
}
function renderFriends(box, full) {
  const input = el('input', { placeholder: 'Nombre de Minecraft', maxLength: 16 });
  const add = run(async () => { friendsData = await api.addFriend(input.value); input.value = ''; renderAllFriends(); });
  input.onkeydown = e => { if (e.key === 'Enter') add(); };
  const online = friendsData.list.filter(f => f.online).length;
  box.replaceChildren(
    el('div', { className: 'friendHead' }, el('h3', { textContent: 'Amigos' }), el('span', { className: 'muted', textContent: friendsData.presence ? `${online} en línea` : `${friendsData.list.length} guardados` })),
    ...(friendsData.list.length ? friendsData.list.map(f => el('div', { className: 'friendRow' + (f.online ? ' online' : '') }, headImg(f.name), el('div', { className: 'info' }, el('b', { textContent: f.name }),
      el('small', { textContent: f.online ? (f.playing ? `Jugando ${f.playing === true ? '' : f.playing}`.trim() : 'En el launcher') : (friendsData.presence ? 'Desconectado' : 'Sin servidor de presencia') })),
      el('div', { className: 'dot' }), el('button', { className: 'x', title: 'Quitar', textContent: '✕', onclick: run(async () => { friendsData = await api.removeFriend(f.name); renderAllFriends(); }) })))
      : [el('p', { className: 'muted', textContent: 'Agrega a tu primer amigo con su nombre de Minecraft.' })]),
    el('div', { className: 'addRow' }, input, el('button', { className: 'primary', textContent: 'Añadir', onclick: add })),
    friendsData.presence ? null : el('p', { className: 'note', textContent: full ? 'Para ver quién está en línea, pon la dirección de tu servidor de presencia en Ajustes > Amigos (explicado en LEEME.md).' : 'Para ver quién está en línea configura el servidor en Ajustes > Amigos.' }));
}
function renderAllFriends() { renderFriends($('#friendsSide')); renderFriends($('#friendsPage'), true); }

// ---------- Cuentas ----------
function paintAccounts(data) {
  acc = data; const cur = acc.list.find(a => a.uuid === acc.active); logged = !!cur;
  const b = $('#acctBtn'); b.className = 'chip' + (cur ? '' : ' login');
  b.replaceChildren(...(cur ? [headImg(cur.name), el('b', { textContent: cur.name }), el('span', { textContent: '▾' })] : [el('span', { textContent: 'Agregar cuenta' })]));
  $('#acctMenu').replaceChildren(
    ...acc.list.map(a => el('div', { className: 'acctRow' + (a.uuid === acc.active ? ' on' : '') },
      el('button', { className: 'acctPick', onclick: run(async () => { paintAccounts(await api.switchAccount(a.uuid)); $('#acctMenu').hidden = true; toast(`Cuenta: ${a.name}`); }) }, headImg(a.name), el('b', { textContent: a.name }), el('small', { textContent: a.uuid === acc.active ? 'En uso' : '' })),
      el('button', { className: 'x', title: 'Quitar cuenta', textContent: '✕', onclick: run(async () => paintAccounts(await api.removeAccount(a.uuid))) }))),
    el('button', { className: 'soft', textContent: '+ Agregar cuenta de Microsoft', onclick: run(addAccount) }));
  paint(); if ($('#settings').classList.contains('on') && setTab === 'accounts') paintSettings();
}
async function addAccount() { $('#acctMenu').hidden = true; paintAccounts(await api.addAccount()); toast(`Sesión iniciada: ${acc.list.find(a => a.uuid === acc.active).name}`); }

// ---------- Mods ----------
function modRow(ic, title, text, off, ...buttons) {
  const img = ic && ic.startsWith('https://cdn.modrinth.com/') ? el('img', { src: ic, className: 'icon', alt: '' }) : el('div', { className: 'icon', textContent: title[0].toUpperCase() });
  return el('div', { className: 'modRow' + (off ? ' off' : '') }, img, el('div', { className: 'info' }, el('b', { textContent: title }), el('small', { textContent: text })), ...buttons);
}
async function paintMods() {
  $('#modsFor').textContent = s.loader === 'vanilla' ? 'Elige Fabric o Forge para usar mods.' : `Para Minecraft ${s.version} con ${NAMES[s.loader]}.`;
  $('#tabInstalled').className = 'chipBtn' + (modTab === 'installed' ? ' on' : ''); $('#tabExplore').className = 'chipBtn' + (modTab === 'explore' ? ' on' : '');
  if (s.loader === 'vanilla') return $('#modList').replaceChildren();
  if (modTab === 'installed') {
    const list = await api.mods(s.version, s.loader);
    $('#modList').replaceChildren(...(list.length ? list.map(m => modRow(m.icon, m.title || m.file, m.file, !m.enabled,
      el('button', { className: 'soft', textContent: m.enabled ? 'Desactivar' : 'Activar', onclick: run(async () => { await api.toggleMod(s.version, s.loader, m.file); paintMods(); }) }),
      el('button', { className: 'soft', textContent: 'Quitar', onclick: run(async () => { await api.removeMod(s.version, s.loader, m.file); paintMods(); }) }))) : [el('p', { className: 'muted', textContent: 'No hay mods instalados. Usa "Explorar" para buscar en Modrinth.' })]));
  } else await findMods();
}
async function findMods() {
  const r = await api.search(s.version, s.loader, $('#query').value);
  $('#modList').replaceChildren(...(r.hits.length ? r.hits.map(h => modRow(h.icon_url, h.title, h.description, false,
    el('button', { className: 'primary', textContent: 'Instalar', onclick: run(async () => { toast(`Instalando ${h.title}...`); await api.install(s.version, s.loader, h.project_id); toast(`${h.title} instalado`); }) }))) : [el('p', { className: 'muted', textContent: 'Sin resultados' })]));
}

// ---------- Cosmeticos y emotes (3D) ----------
const wornItems = () => Object.values(s.equipped).filter(Boolean).map(id => closet.items.find(i => i.id === id)).filter(Boolean);
function refreshLook() {
  const items = wornItems(), aura = items.find(i => i.particle);
  cosViewer.set({ items, aura: aura ? aura.color : null });
  $('#cosState') && ($('#cosState').textContent = items.length);
}
function showWardrobe() {
  $('#slots').replaceChildren(...Object.entries(closet.slots).map(([id, name]) => el('button', { textContent: name, className: 'chipBtn' + (id === slot ? ' on' : ''), onclick: () => { slot = id; showWardrobe(); } })));
  $('#upload').hidden = slot === 'aura';
  $('#items').replaceChildren(...closet.items.filter(i => i.slot === slot).map(i => {
    const on = s.equipped[slot] === i.id;
    const view = (i.cubes && i.cubes.length) || i.particle ? el('img', { src: thumb3d(i), alt: i.name }) : el('div', { className: 'ico', textContent: '📦' });
    return el('div', { className: 'itemCard' + (on ? ' worn' : '') }, view, el('span', { textContent: i.name }),
      el('button', { textContent: on ? 'Equipado ✓' : 'Equipar', className: on ? 'primary' : 'soft', onclick: () => { if (on) delete s.equipped[slot]; else s.equipped[slot] = i.id; save(); showWardrobe(); refreshLook(); } }),
      i.own ? el('button', { className: 'x', textContent: 'Borrar', onclick: run(async () => { if (on) delete s.equipped[slot]; save(); closet = await api.removeOwn('item', i.id); showWardrobe(); }) }) : null);
  }));
  refreshLook();
}
async function paintCosmetics() {
  closet = await api.wardrobe();
  if (!cosViewer) { cosViewer = new Viewer($('#cosCanvas'), { interactive: true, focus: { cy: 20, size: 58 } }); cosViewer.start(); }
  showWardrobe();
}
async function paintEmotes() {
  emoteList = await api.emotes();
  if (!emoViewer) { emoViewer = new Viewer($('#emoCanvas'), { interactive: true, auto: false, yaw: 0.45, focus: { cy: 20, size: 58 } }); emoViewer.start(); }
  s.emotes = s.emotes.filter(id => emoteList.some(e => e.id === id));
  $('#wheelCount').textContent = `Rueda: ${s.emotes.length}/8`;
  $('#emoGrid').replaceChildren(...emoteList.map(e => {
    const on = s.emotes.includes(e.id);
    return el('div', { className: 'itemCard' + (on ? ' worn' : '') }, el('div', { className: 'ico', textContent: '🕺' }), el('b', { textContent: e.name }),
      el('button', { className: 'soft', textContent: '▶ Vista previa', onclick: () => { emoViewer.set({ emote: e }); $('#emoName').textContent = e.name; } }),
      el('button', { className: on ? 'primary' : 'soft', textContent: on ? 'En la rueda ✓' : 'Añadir a la rueda', onclick: run(async () => {
        if (on) s.emotes = s.emotes.filter(x => x !== e.id); else if (s.emotes.length >= 8) throw new Error('La rueda admite 8 emotes'); else s.emotes.push(e.id);
        save(); await paintEmotes(); }) }),
      e.custom ? el('button', { className: 'x', textContent: 'Borrar', onclick: run(async () => { s.emotes = s.emotes.filter(x => x !== e.id); save(); await api.removeOwn('emote', e.id); await paintEmotes(); }) }) : null);
  }));
}

// ---------- Ajustes ----------
const SET_TABS = [['game', 'Juego'], ['accounts', 'Cuentas'], ['discord', 'Discord'], ['friends', 'Amigos'], ['look', 'Apariencia'], ['about', 'Acerca de']];
function card(...kids) { return el('div', { className: 'setCard' }, ...kids); }
function slider(label, key, min, max, fmt = v => v) {
  const val = el('b', { textContent: fmt(s[key]) }), inp = el('input', { type: 'range', min, max, step: key === 'volume' ? 0.05 : 1, value: s[key] });
  inp.oninput = () => { s[key] = +inp.value; val.textContent = fmt(s[key]); save(); if (key === 'volume') applyVolume(); if (key === 'fov') paint(); };
  return el('label', {}, el('span', {}, `${label}: `, val), inp);
}
function check(label, key, after) { const c = el('input', { type: 'checkbox', checked: !!s[key] }); c.onchange = () => { s[key] = c.checked; save(); after && after(); }; return el('label', { className: 'inline' }, c, ' ', label); }
async function paintSettings() {
  $('#setTabs').replaceChildren(...SET_TABS.map(([id, name]) => el('button', { className: id === setTab ? 'on' : '', textContent: name, onclick: () => { setTab = id; paintSettings(); } })));
  const body = [];
  if (setTab === 'game') body.push(card(slider('Memoria RAM', 'ram', 2, 12, v => v + ' GB'), slider('FOV', 'fov', 30, 110)));
  if (setTab === 'accounts') body.push(card(el('h3', { textContent: 'Cuentas de Microsoft' }),
    ...acc.list.map(a => el('div', { className: 'friendRow' + (a.uuid === acc.active ? ' online' : '') }, headImg(a.name), el('div', { className: 'info' }, el('b', { textContent: a.name }), el('small', { textContent: a.uuid === acc.active ? 'En uso' : 'Guardada' })),
      a.uuid === acc.active ? null : el('button', { className: 'soft', textContent: 'Usar', onclick: run(async () => paintAccounts(await api.switchAccount(a.uuid))) }), el('button', { className: 'x', textContent: '✕', onclick: run(async () => paintAccounts(await api.removeAccount(a.uuid))) }))),
    el('button', { className: 'primary', textContent: '+ Agregar cuenta de Microsoft', onclick: run(addAccount) }),
    el('p', { className: 'help', innerHTML: 'Dentro del juego (1.21.1 Fabric con Bonth Mod) también puedes agregar y cambiar cuentas desde el menú principal; el login se abre en esta ventana del launcher.' })));
  if (setTab === 'discord') {
    const st = await api.discordStatus(), input = el('input', { placeholder: 'Application ID de Discord (solo números)', value: s.discordId || '' });
    input.onchange = () => { s.discordId = input.value.trim(); save(); toast('Guardado. Si Discord está abierto, se conecta en unos segundos.'); setTimeout(paintSettings, 1500); };
    body.push(card(el('h3', { textContent: 'Discord: "Jugando Bonth Launcher"' }), input,
      el('p', { className: st.connected ? '' : 'muted', textContent: st.connected ? '● Conectado a Discord' : st.configured ? '○ Esperando a Discord (ábrelo)' : '○ Sin configurar' }),
      el('p', { className: 'help', innerHTML: '1. Abre <b>discord.com/developers/applications</b> → <b>New Application</b>.<br>2. Ponle de nombre exactamente <b>Bonth Launcher</b> (ese nombre es el que verán tus amigos).<br>3. Copia el <b>Application ID</b> y pégalo arriba.<br>4. (Opcional) En <b>Rich Presence → Art Assets</b> sube una imagen llamada <b>logo</b>.<br>Discord de escritorio debe estar abierto.' })));
  }
  if (setTab === 'friends') {
    const st = el('p', { className: 'help', textContent: 'Comprobando…' });
    api.cloudStatus().then(c => { st.textContent = !c.server ? 'Este launcher no trae servidor configurado: la lista de amigos funciona, pero sin estado en línea ni cosméticos compartidos.' : c.error ? 'Sin conexión con el servidor de Bonth (' + c.error + ').' : 'Conectado al servidor de Bonth con tu cuenta de Minecraft verificada.' + (c.owner ? ' Eres owner: tus modelos y emotes propios se publican para todos.' : ''); });
    body.push(card(el('h3', { textContent: 'Servidor de Bonth' }), st,
      el('p', { className: 'help', textContent: 'Tu identidad se comprueba con Mojang. Nadie puede hacerse pasar por ti ni subir contenido: solo el owner publica modelos y emotes nuevos.' })));
  }
  if (setTab === 'look') body.push(card(el('h3', { textContent: 'Color principal' }),
    el('div', { className: 'swatches' }, ...ACCENTS.map(c => { const b = el('button', { className: 'sw' + (s.accent === c ? ' on' : ''), onclick: () => { s.accent = c; save(); applyAccent(); paintSettings(); } }); b.style.background = c; return b; })),
    check('Nieve en el fondo', 'snow'), check('Mostrar "Jugando Bonth Launcher" encima del juego', 'overlay'), check('Ocultar ese aviso a los 20 segundos', 'overlayHide'), slider('Volumen de la música', 'volume', 0, 1, v => Math.round(v * 100) + '%'), check('Música ambiental en el launcher', 'ambient', () => applyAmbient())));
  if (setTab === 'about') body.push(card(el('h3', { textContent: 'Bonth Launcher' }), el('p', { className: 'muted', textContent: `Versión ${$('#appVer').textContent.replace('v', '')}` }), el('p', { className: 'help', textContent: 'No afiliado con Mojang ni Microsoft.' })));
  $('#setBody').replaceChildren(...body);
}

// ---------- Musica y pantalla de carga ----------
const audio = () => $('#music');
function applyVolume() { audio().volume = Math.max(0, Math.min(1, s.volume)); }
function applyAmbient() { applyVolume(); $('#musicBtn').className = 'ibtn' + (s.ambient && s.volume > 0 ? ' on' : ''); if (s.ambient && s.volume > 0) audio().play().catch(() => {}); else if ($('#loading').hidden) audio().pause(); save(); }
function showLoading() { $('#loading').hidden = false; $('#loadBar').style.width = '2%'; $('#loadLabel').textContent = 'Preparando...'; applyVolume(); if (s.volume > 0) audio().play().catch(() => {}); clearTimeout(loadTimer); loadTimer = setTimeout(hideLoading, 150000); }
function hideLoading() { clearTimeout(loadTimer); $('#loading').hidden = true; if (!(s.ambient && s.volume > 0)) audio().pause(); }
function applyAccent() { document.documentElement.style.setProperty('--a', s.accent); }

// ---------- Navegacion ----------
function go(tab) {
  document.querySelectorAll('#rail button').forEach(b => b.classList.toggle('on', b.dataset.tab === tab));
  document.querySelectorAll('.page').forEach(p => p.classList.toggle('on', p.id === tab));
  if (tab === 'versions') paintVersions();
  if (tab === 'mods') run(paintMods)();
  if (tab === 'cosmetics') run(paintCosmetics)();
  if (tab === 'emotes') run(paintEmotes)();
  if (tab === 'settings') run(paintSettings)();
  if (tab === 'launchpad') run(paintNews)();
}
const play = run(async () => {
  if (!logged) throw new Error('Primero agrega una cuenta de Microsoft (arriba a la derecha).');
  showLoading();
  try { await api.play(s); } catch (e) { hideLoading(); throw e; }
});

async function init() {
  const data = await api.load();
  all = data.versions; bonthVersion = data.bonthVersion;
  s = { ...DEFAULTS, ...data.settings };
  s.equipped ||= {}; s.emotes ||= []; s.profiles ||= [];
  if (!all.some(v => v.id === s.version && v.loaders.includes(s.loader))) { s.version = bonthVersion; s.loader = 'fabric'; }
  $('#appVer').textContent = 'v' + data.appVersion;
  applyAccent(); applyVolume(); startFx();

  $('#musicBtn').replaceChildren(icon('music')); $('#musicBtn').onclick = () => { s.ambient = !s.ambient; applyAmbient(); };
  document.querySelectorAll('.winctl button').forEach(b => { b.replaceChildren(icon(b.dataset.win)); b.onclick = () => api.win(b.dataset.win); });
  $('#rail').replaceChildren(...TABS.map(([id, ic, label]) => { if (id === 'gap') return el('div', { className: 'gap' }); const b = el('button', { title: label, onclick: () => go(id) }, icon(ic)); b.dataset.tab = id; return b; }));
  document.querySelector('#rail button').classList.add('on');

  $('#play').onclick = play; $('#verPlay').onclick = play;
  $('#changeVersion').onclick = () => go('versions');
  $('#verSearch').oninput = paintVersions;
  $('#newProfile').onclick = () => { $('#pName').value = ''; $('#pInfo').textContent = `Se guardará Minecraft ${s.version} con ${NAMES[s.loader]}.`; $('#profileBox').showModal(); };
  $('#pCancel').onclick = () => $('#profileBox').close();
  $('#pSave').onclick = () => { const name = $('#pName').value.trim() || `Perfil ${s.profiles.length + 1}`; s.profiles.push({ id: Date.now().toString(36), name, version: s.version, loader: s.loader }); save(); $('#profileBox').close(); paintVersions(); };

  $('#tabInstalled').onclick = () => { modTab = 'installed'; run(paintMods)(); }; $('#tabExplore').onclick = () => { modTab = 'explore'; run(paintMods)(); };
  $('#search').onclick = () => { modTab = 'explore'; run(paintMods)(); };
  $('#query').onkeydown = e => { if (e.key === 'Enter') { modTab = 'explore'; run(paintMods)(); } };
  $('#add').onclick = run(async () => { await api.addMods(s.version, s.loader); modTab = 'installed'; await paintMods(); });
  $('#folder').onclick = run(() => api.openMods(s.version, s.loader));

  $('#upload').onclick = run(async () => { closet = await api.upload(slot); showWardrobe(); });
  $('#unequip').onclick = () => { delete s.equipped[slot]; save(); showWardrobe(); };
  $('#cosFolder').onclick = run(() => api.openCosFolder());
  $('#importEmote').onclick = run(async () => { await api.importEmote(); await paintEmotes(); toast('Emote importado'); });
  $('#cosClear').onclick = () => { s.equipped = {}; save(); showWardrobe(); };
  $('#cosSpin').onclick = () => { cosViewer.auto = !cosViewer.auto; };

  $('#nImage').onclick = run(async () => { const img = await api.pickNewsImage(); if (img) { newsImage = img; $('#nImageName').textContent = 'Imagen lista ✓'; } });
  $('#nCancel').onclick = () => $('#newsBox').close();
  $('#nSave').onclick = run(async () => { if (!$('#nTitle').value.trim()) throw new Error('Pon un título'); await api.addNews({ title: $('#nTitle').value.trim(), text: $('#nText').value.trim(), link: $('#nLink').value.trim(), image: newsImage }); $('#newsBox').close(); paintNews(); });

  $('#acctBtn').onclick = run(async () => { if (!logged) await addAccount(); else $('#acctMenu').hidden = !$('#acctMenu').hidden; });
  document.addEventListener('click', e => { if (!e.target.closest('#account')) $('#acctMenu').hidden = true; });
  $('#loadHide').onclick = hideLoading;

  api.on('log', m => console.log(m));
  api.on('progress', ({ label, pct }) => { $('#loadLabel').textContent = label; $('#loadBar').style.width = Math.max(2, Math.min(100, pct)) + '%'; });
  api.on('game-ready', () => { $('#loadBar').style.width = '100%'; $('#loadLabel').textContent = '¡Listo!'; setTimeout(hideLoading, 1200); });
  api.on('game-closed', hideLoading);
  api.on('friends', d => { friendsData = d; renderAllFriends(); });
  api.on('accounts', d => paintAccounts(d));

  paint(); paintVersions(); paintNews(); renderAllFriends(); applyAmbient();
  paintAccounts(await api.accounts());
  api.friends().then(d => { friendsData = d; renderAllFriends(); });
  await run(async () => paintAccounts(await api.restore()))();
}
init();
