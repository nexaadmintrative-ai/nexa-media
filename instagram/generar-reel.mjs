// Genera Reels (1080x1920, 30 fps, MP4) con la estética del perfil a partir de reels.mjs
// Uso: node instagram/generar-reel.mjs <slug> [--foto 1.0 5.0 …]
// Salida: instagram/reels/<slug>.mp4 (y portada <slug>.jpg)
// Graba fotograma a fotograma con Chrome por el protocolo DevTools (sin dependencias) y monta con FFmpeg.
import fs from 'node:fs';
import path from 'node:path';
import { spawn, execFileSync } from 'node:child_process';
import { fileURLToPath, pathToFileURL } from 'node:url';
import { reels } from './reels.mjs';
import { CHROME, CHROME_EXTRA, claveElevenLabs } from './entorno.mjs';
import os from 'node:os';

const AQUI = path.dirname(fileURLToPath(import.meta.url));
const SALIDA = path.join(AQUI, 'reels');
const FPS = 30;
const PORT = 9341;
const args = process.argv.slice(2);
const reel = reels.find((r) => r.slug === args[0]);
if (!reel) { console.error('Slug no encontrado. Disponibles:', reels.map((r) => r.slug).join(', ')); process.exit(1); }
const fotos = args[1] === '--foto' ? args.slice(2).map(Number) : null;

const PILARES = {
  ia: { nombre: 'Inteligencia artificial', claro: '#7dd3fc', oscuro: '#1d64d8', icono: 'chispa' },
  seguridad: { nombre: 'Seguridad', claro: '#ff9b8a', oscuro: '#b42318', icono: 'escudo' },
  ayudas: { nombre: 'Ayudas', claro: '#6ee7a8', oscuro: '#067647', icono: 'euro' },
  nexa: { nombre: 'Nexa', claro: '#7dd3fc', oscuro: '#1d64d8', icono: 'campana' },
};
const ICONOS = {
  chispa: '<path d="M12 2l2.2 6.6L21 11l-6.8 2.4L12 20l-2.2-6.6L3 11l6.8-2.4z"/><path d="M19 2v4M17 4h4"/>',
  escudo: '<path d="M12 2l8 3v6c0 5-3.4 9.4-8 11-4.6-1.6-8-6-8-11V5z"/><path d="M8.5 12l2.5 2.5 4.5-5"/>',
  euro: '<circle cx="12" cy="12" r="10"/><path d="M15.5 8.5a4.5 4.5 0 1 0 0 7M6.5 10.5h6M6.5 13.5h6"/>',
  campana: '<path d="M6 8a6 6 0 1 1 12 0c0 7 3 9 3 9H3s3-2 3-9"/><path d="M10 21a2 2 0 0 0 4 0"/>',
};
const p = PILARES[reel.pilar || 'nexa'];
const icono = (tam, color, g = 1.6) => `<svg width="${tam}" height="${tam}" viewBox="0 0 24 24" fill="none" stroke="${color}" stroke-width="${g}" stroke-linecap="round" stroke-linejoin="round">${ICONOS[p.icono]}</svg>`;

// Locución con ElevenLabs: una pista por escena (campo «voz» del gancho, de cada punto y del cierre).
// Se guarda en reels/audio/<slug>/ y no se vuelve a pedir si el texto no cambia (ahorra caracteres).
const VOZ_ID = 'SDVJaMLoJa7wc3s2sn7d'; // Lydia: mujer, español de España, cálida y con energía
const textosVoz = [reel.voz, ...reel.puntos.map((pt) => pt.voz), reel.cierre.voz];
const dirAudio = path.join(SALIDA, 'audio', reel.slug);
const duracion = (f) => Number(execFileSync('ffprobe', ['-v', 'error', '-show_entries', 'format=duration', '-of', 'csv=p=0', f]).toString().trim());
const pistas = [];
if (textosVoz.some(Boolean)) {
  const clave = claveElevenLabs();
  fs.mkdirSync(dirAudio, { recursive: true });
  for (const [i, texto] of textosVoz.entries()) {
    if (!texto) { pistas.push(null); continue; }
    const mp3 = path.join(dirAudio, `${i}.mp3`), txt = path.join(dirAudio, `${i}.txt`);
    if (!(fs.existsSync(mp3) && fs.existsSync(txt) && fs.readFileSync(txt, 'utf8') === texto)) {
      const r = await fetch(`https://api.elevenlabs.io/v1/text-to-speech/${VOZ_ID}?output_format=mp3_44100_128`, {
        method: 'POST', headers: { 'xi-api-key': clave, 'content-type': 'application/json' },
        body: JSON.stringify(reel.modeloVoz === 'eleven_v3'
          ? { text: texto, model_id: 'eleven_v3', language_code: reel.idioma, voice_settings: { stability: 0.5, similarity_boost: 0.8 } }
          : { text: texto, model_id: 'eleven_multilingual_v2', voice_settings: { stability: 0.4, similarity_boost: 0.8, style: 0.35, use_speaker_boost: true, speed: 1.05 } }),
      });
      if (!r.ok) { console.error('ElevenLabs', r.status, (await r.text()).slice(0, 200)); process.exit(1); }
      fs.writeFileSync(mp3, Buffer.from(await r.arrayBuffer())); fs.writeFileSync(txt, texto);
    }
    pistas.push({ mp3, dur: duracion(mp3) });
  }
}

// Escenas: gancho, puntos y cierre. Tiempos en segundos; con voz, cada escena dura lo que su frase + un respiro.
const T_GANCHO = reel.tGancho || 2.6, T_PUNTO = reel.tPunto || 3.0, T_CIERRE = 3.4;
const VOZ_INI = 0.15, RESPIRO = 0.45;
const conVoz = (k, base) => (pistas[k] ? Math.max(base * 0.8, VOZ_INI + pistas[k].dur + RESPIRO) : base);
const escenas = [];
let t = 0;
escenas.push({ tipo: 'gancho', ini: t, fin: (t += conVoz(0, T_GANCHO)) });
reel.puntos.forEach((pt, i) => escenas.push({ tipo: 'punto', i, ini: t, fin: (t += conVoz(i + 1, pt.t || T_PUNTO)) }));
escenas.push({ tipo: 'cierre', ini: t, fin: (t += conVoz(reel.puntos.length + 1, T_CIERRE) + 0.6) });
const DURACION = t;

// Palabras del gancho: cada una entra por separado (las de <span class="res"> en color)
const palabras = (html) => {
  const out = []; const re = /<span class="res">(.*?)<\/span>|([^<\s]+)/g; let m;
  while ((m = re.exec(html))) {
    if (m[1]) m[1].split(/\s+/).forEach((w) => out.push(`<span class="w res">${w}</span>`));
    else out.push(`<span class="w">${m[2]}</span>`);
  }
  return out.map((w, i) => w.replace('class="w', `data-d="${(0.05 + i * 0.07).toFixed(2)}" class="w`)).join(' ');
};

const htmlEscena = (e) => {
  if (e.tipo === 'gancho') {
    return `<div class="esc" data-ini="${e.ini}" data-fin="${e.fin}">
      <div class="etq a" data-d="0">${reel.etq}</div>
      <h1>${palabras(reel.gancho)}</h1>
      ${reel.sub ? `<p class="a" data-d="0.9">${reel.sub}</p>` : ''}</div>`;
  }
  if (e.tipo === 'punto') {
    const pt = reel.puntos[e.i];
    const grande = pt.cifra != null
      ? `<div class="cifra a" data-d="0"><span data-cuenta="${pt.cifra}" data-dec="${pt.dec ?? 0}">0</span>${pt.unidad || ''}</div>`
      : `<div class="num a" data-d="0">${pt.num ?? e.i + 1}</div>`;
    return `<div class="esc" data-ini="${e.ini}" data-fin="${e.fin}">
      ${grande}<h2 class="a" data-d="0.15">${pt.titulo}</h2>
      ${pt.texto ? `<div class="tarjeta a" data-d="0.35">${pt.texto}</div>` : ''}
      ${pt.fuente ? `<div class="fuente a" data-d="0.5">${pt.fuente}</div>` : ''}</div>`;
  }
  const c = reel.cierre;
  return `<div class="esc" data-ini="${e.ini}" data-fin="${e.fin}">
    <h2 class="a" data-d="0">${c.titulo}</h2>
    <div class="aviso a" data-d="0.3"><div class="s"><span>${c.aviso.seccion}</span><em>${c.aviso.nota}</em></div><h3>${c.aviso.titulo}</h3><span class="b">${c.aviso.boton}</span></div>
    <div class="boton a" data-d="0.7">${reel.boton || 'Sigue a @nexa_app_ para no llegar tarde'}</div></div>`;
};

const html = `<!doctype html><html><head><meta charset="utf-8"><style>
@import url('https://fonts.googleapis.com/css2?family=Archivo+Black&family=Inter:wght@400;500;700;800&display=swap');
*{margin:0;padding:0;box-sizing:border-box}
html,body{width:1080px;height:1920px;overflow:hidden;background:#0b1b2e}
body{font-family:Inter,sans-serif;color:#fff;transform-origin:0 0;transform:scale(0.4)}
#lienzo{position:absolute;inset:0;width:1080px;height:1920px;overflow:hidden;background:#0b1b2e}
#brillo{position:absolute;width:1400px;height:1400px;border-radius:50%;background:radial-gradient(circle,${p.claro}40,transparent 62%)}
#brillo2{position:absolute;width:1100px;height:1100px;border-radius:50%;background:radial-gradient(circle,#1d64d833,transparent 62%)}
#rejilla{position:absolute;inset:-80px;background-image:linear-gradient(#ffffff09 1px,transparent 1px),linear-gradient(90deg,#ffffff09 1px,transparent 1px);background-size:80px 80px}
#icono{position:absolute;right:-160px;bottom:420px;opacity:.09}
.cab{position:absolute;top:150px;left:80px;right:80px;display:flex;justify-content:space-between;align-items:center;z-index:5}
.marca{display:flex;align-items:center;gap:14px;font-family:'Archivo Black';font-size:42px;letter-spacing:-1px}
.marca i{width:24px;height:24px;border-radius:50%;background:${p.claro};box-shadow:0 0 28px ${p.claro}}
.chip{display:flex;align-items:center;gap:12px;font-weight:700;font-size:28px;padding:14px 24px;border-radius:999px;border:2px solid ${p.claro}66;color:${p.claro};background:#0b1b2ecc}
.esc{position:absolute;left:80px;right:150px;top:330px;bottom:470px;display:flex;flex-direction:column;justify-content:center;opacity:0}
.etq{font-weight:800;font-size:32px;letter-spacing:4px;text-transform:uppercase;color:${p.claro}}
h1{font-family:'Archivo Black';font-size:118px;line-height:1;letter-spacing:-2px;margin-top:32px}
h1 .w{display:inline-block}
.res{color:${p.claro}}
h2{font-family:'Archivo Black';font-size:80px;line-height:1.04;letter-spacing:-1px;margin-top:28px}
p{font-size:44px;line-height:1.38;margin-top:40px;opacity:.88}
.cifra{font-family:'Archivo Black';font-size:230px;line-height:1;letter-spacing:-6px;color:${p.claro};text-shadow:0 0 60px ${p.claro}55}
.num{width:150px;height:150px;border-radius:40px;display:flex;align-items:center;justify-content:center;font-family:'Archivo Black';font-size:84px;color:#0b1b2e;background:${p.claro};box-shadow:0 0 60px ${p.claro}66}
.tarjeta{margin-top:44px;background:#13263d;border:1px solid #ffffff1a;border-radius:32px;padding:44px 48px;font-size:42px;line-height:1.4}
.fuente{margin-top:32px;font-size:28px;opacity:.6}
.aviso{margin-top:56px;background:#fff;color:#0b1b2e;border-radius:32px;padding:42px 46px;box-shadow:0 40px 90px -30px #000}
.aviso .s{display:flex;justify-content:space-between;align-items:center;font-size:25px;font-weight:800;letter-spacing:2px;text-transform:uppercase;color:${p.oscuro};gap:16px}
.aviso .s em{font-style:normal;background:#ecfdf3;color:#067647;padding:8px 16px;border-radius:999px;letter-spacing:0;white-space:nowrap}
.aviso h3{font-family:'Archivo Black';font-size:48px;line-height:1.12;margin-top:20px}
.aviso .b{margin-top:28px;display:inline-block;background:#1d64d8;color:#fff;font-weight:800;font-size:32px;padding:18px 30px;border-radius:14px}
.boton{margin-top:52px;align-self:flex-start;background:${p.claro};color:#0b1b2e;font-weight:800;font-size:38px;padding:26px 40px;border-radius:999px}
</style></head><body><div id="lienzo">
<div id="brillo"></div><div id="brillo2"></div><div id="rejilla"></div><div id="icono">${icono(760, p.claro, 1.2)}</div>
<div class="cab"><div class="marca"><i></i>nexa</div><div class="chip">${icono(32, p.claro, 2)}${reel.chip || p.nombre}</div></div>
${escenas.map(htmlEscena).join('\n')}
</div><script>
window.DURACION = ${DURACION};
const sale = (x) => 1 - Math.pow(1 - x, 3);
const rebota = (x) => { const c = 1.6; return 1 + (c + 1) * Math.pow(x - 1, 3) + c * Math.pow(x - 1, 2); };
const lim = (x) => Math.max(0, Math.min(1, x));
const escs = [...document.querySelectorAll('.esc')];
function pintar(t) {
  const b = document.getElementById('brillo'), b2 = document.getElementById('brillo2');
  b.style.left = (300 + Math.sin(t * 0.5) * 160) + 'px'; b.style.top = (-500 + Math.cos(t * 0.4) * 120) + 'px';
  b2.style.left = (-500 + Math.cos(t * 0.35) * 140) + 'px'; b2.style.top = (1100 + Math.sin(t * 0.45) * 140) + 'px';
  document.getElementById('rejilla').style.transform = 'translateY(' + ((t * 14) % 80) + 'px)';
  document.getElementById('icono').style.transform = 'rotate(' + (t * 4) + 'deg) translateY(' + (Math.sin(t) * 20) + 'px)';
  for (const e of escs) {
    const ini = +e.dataset.ini, fin = +e.dataset.fin, ultima = e === escs[escs.length - 1];
    const dentro = t >= ini && t < fin + (ultima ? 1 : 0);
    const salida = ultima ? 1 : lim((fin - t) / 0.22);
    e.style.opacity = dentro ? salida : 0;
    e.style.transform = 'translateX(' + ((1 - salida) * -60) + 'px)';
    if (!dentro) continue;
    const loc = t - ini;
    for (const a of e.querySelectorAll('[data-d]')) {
      const k = lim((loc - +a.dataset.d) / (a.classList.contains('w') ? 0.32 : 0.45));
      a.style.opacity = sale(k);
      a.style.transform = a.classList.contains('w')
        ? 'translateY(' + ((1 - sale(k)) * 70) + 'px) scale(' + (0.85 + 0.15 * rebota(k)) + ')'
        : 'translateY(' + ((1 - sale(k)) * 50) + 'px)';
    }
    for (const c of e.querySelectorAll('[data-cuenta]')) {
      const v = +c.dataset.cuenta * sale(lim(loc / 1.1)), dec = +c.dataset.dec;
      c.textContent = v.toLocaleString('es-ES', { minimumFractionDigits: dec, maximumFractionDigits: dec });
    }
  }
}
pintar(0); window.LISTO = true;
</script></body></html>`;

fs.mkdirSync(SALIDA, { recursive: true });
const tmpDir = path.join(os.tmpdir(), 'nexa-reel-' + reel.slug);
fs.rmSync(tmpDir, { recursive: true, force: true }); fs.mkdirSync(tmpDir, { recursive: true });
const htmlPath = path.join(tmpDir, 'reel.html');
fs.writeFileSync(htmlPath, html);

const chrome = spawn(CHROME, [...CHROME_EXTRA, '--headless=new', `--remote-debugging-port=${PORT}`, `--user-data-dir=${path.join(tmpDir, 'perfil')}`,
  '--window-size=432,768', '--hide-scrollbars', '--mute-audio', '--no-first-run', '--no-default-browser-check', 'about:blank'], { stdio: 'ignore' });
const espera = (ms) => new Promise((r) => setTimeout(r, ms));
let pagina;
for (let i = 0; i < 60 && !pagina; i++) { await espera(200); try { pagina = (await (await fetch(`http://127.0.0.1:${PORT}/json`)).json()).find((x) => x.type === 'page'); } catch {} }
if (!pagina) { console.error('Chrome no responde'); chrome.kill(); process.exit(1); }
const ws = new WebSocket(pagina.webSocketDebuggerUrl);
await new Promise((r) => ws.addEventListener('open', r));
let id = 0; const pend = new Map();
ws.addEventListener('message', (e) => { const m = JSON.parse(e.data); if (m.id && pend.has(m.id)) { pend.get(m.id)(m); pend.delete(m.id); } });
const cdp = (method, params = {}) => new Promise((res, rej) => { const n = ++id; pend.set(n, (m) => (m.error ? rej(new Error(method + ': ' + m.error.message)) : res(m.result))); ws.send(JSON.stringify({ id: n, method, params })); });
const evalua = async (expr) => (await cdp('Runtime.evaluate', { expression: expr, awaitPromise: true, returnByValue: true })).result.value;

await cdp('Emulation.setDeviceMetricsOverride', { width: 432, height: 768, deviceScaleFactor: 2.5, mobile: false });
await cdp('Page.navigate', { url: pathToFileURL(htmlPath).href });
for (let i = 0; i < 300; i++) { await espera(100); if (await evalua('window.LISTO === true && document.readyState === "complete"')) break; }
await evalua('document.fonts.ready.then(() => document.fonts.size)');
await espera(500);

const captura = async (tt, fichero, format = 'jpeg') => {
  await evalua(`pintar(${tt}); new Promise(r => requestAnimationFrame(() => requestAnimationFrame(r)))`);
  const { data } = await cdp('Page.captureScreenshot', { format, quality: format === 'jpeg' ? 95 : undefined });
  fs.writeFileSync(fichero, Buffer.from(data, 'base64'));
};

if (fotos) {
  for (const f of fotos) { const out = path.join(SALIDA, `${reel.slug}-foto-${f}.png`); await captura(f, out, 'png'); console.log(out); }
} else {
  const marcos = path.join(tmpDir, 'f'); fs.mkdirSync(marcos);
  const total = Math.round(DURACION * FPS);
  for (let f = 0; f < total; f++) await captura(+(f / FPS).toFixed(4), path.join(marcos, String(f).padStart(5, '0') + '.jpg'));
  // Portada: la escena del gancho ya completa
  await captura(Math.min(T_GANCHO - 0.4, 2.0), path.join(SALIDA, `${reel.slug}.jpg`));
  const mp4 = path.join(SALIDA, `${reel.slug}.mp4`);
  // Pista de audio: música libre si existe instagram/musica/<pilar>.mp3 o base.mp3; si no, silencio
  const musica = [path.join(AQUI, 'musica', `${reel.pilar}.mp3`), path.join(AQUI, 'musica', 'base.mp3')].find((m) => fs.existsSync(m));
  // Audio: cada frase de la voz en el inicio de su escena + música de fondo (baja si hay voz) o silencio
  const entradas = ['-f', 'lavfi', '-t', String(DURACION), '-i', 'anullsrc=r=44100:cl=stereo'];
  const partes = ['[1:a]anull[base]'];
  const mezcla = ['[base]'];
  let n = 2;
  if (musica) {
    entradas.push('-stream_loop', '-1', '-i', musica);
    partes.push(`[${n}:a]volume=${pistas.some(Boolean) ? 0.12 : 0.6},afade=t=in:d=0.3,afade=t=out:st=${(DURACION - 0.8).toFixed(2)}:d=0.8[mus]`);
    mezcla.push('[mus]'); n++;
  }
  pistas.forEach((pi, k) => {
    if (!pi) return;
    const ms = Math.round((escenas[k].ini + VOZ_INI) * 1000);
    entradas.push('-i', pi.mp3);
    partes.push(`[${n}:a]aresample=44100,aformat=channel_layouts=stereo,adelay=${ms}|${ms}[v${k}]`);
    mezcla.push(`[v${k}]`); n++;
  });
  const grafo = `${partes.join(';')};${mezcla.join('')}amix=inputs=${mezcla.length}:duration=first:normalize=0,loudnorm=I=-14:TP=-1.5:LRA=11[a]`;
  execFileSync('ffmpeg', ['-y', '-loglevel', 'error', '-framerate', String(FPS), '-i', path.join(marcos, '%05d.jpg'), ...entradas,
    '-filter_complex', grafo, '-map', '0:v', '-map', '[a]', '-t', String(DURACION), '-c:v', 'libx264', '-preset', 'medium', '-crf', '19', '-pix_fmt', 'yuv420p',
    '-r', String(FPS), '-c:a', 'aac', '-b:a', '160k', '-movflags', '+faststart', mp4], { stdio: 'inherit' });
  console.log(`${mp4} (${DURACION.toFixed(1)} s)`);
}
ws.close();
// Esperar a que Chrome se cierre antes de borrar su carpeta (en Linux sigue escribiendo un momento)
await new Promise((r) => { chrome.once('exit', r); chrome.kill(); setTimeout(r, 5000); });
try { fs.rmSync(tmpDir, { recursive: true, force: true, maxRetries: 5, retryDelay: 300 }); } catch { /* carpeta temporal: no importa */ }
