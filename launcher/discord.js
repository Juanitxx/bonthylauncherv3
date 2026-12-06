// Discord Rich Presence: muestra "Jugando Bonth Launcher" en tu perfil.
// El nombre que Discord muestra sale de la APLICACION de Discord, asi que debe llamarse exactamente "Bonth Launcher".
// Crea la app en https://discord.com/developers/applications, copia su "Application ID"
// y pegalo en el launcher: Ajustes > Discord. (Tambien puedes dejarlo fijo en DEFAULT_ID.)
const DEFAULT_ID = '';

let rpc = null, ready = false, since = Date.now(), last = null, id = '';

function connect() {
  if (!id || rpc) return;
  try {
    const RPC = require('discord-rpc');
    const client = new RPC.Client({ transport: 'ipc' });
    rpc = client;
    client.on('ready', () => { ready = true; if (last) client.setActivity(last).catch(() => {}); });
    client.on('disconnected', () => { ready = false; rpc = null; setTimeout(connect, 15000); }); // si Discord se reinicia, reconecta
    client.login({ clientId: id }).catch(() => { rpc = null; ready = false; setTimeout(connect, 30000); }); // Discord cerrado: reintenta
  } catch { rpc = null; }
}

function configure(newId) {
  newId = String(newId || DEFAULT_ID).trim();
  if (newId === id) return;
  stop();
  id = /^\d{15,25}$/.test(newId) ? newId : '';
  connect();
}

function start(newId) { configure(newId); }

function set(details, state) {
  last = { details, state: state || 'Bonth Launcher', startTimestamp: since, largeImageKey: 'logo', largeImageText: 'Bonth Launcher', instance: false };
  if (ready && rpc) rpc.setActivity(last).catch(() => {});
}

const menu = () => { since = Date.now(); set('En el launcher', 'Bonth Launcher'); };
const playing = (version, loader) => { since = Date.now(); set('Jugando Bonth Launcher', `Minecraft ${version} · ${loader}`); };
function stop() { try { rpc && rpc.destroy(); } catch {} rpc = null; ready = false; }
const status = () => ({ configured: !!id, connected: ready });

module.exports = { start, configure, menu, playing, stop, status };
