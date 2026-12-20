// Genera Reels (1080x1920, 30 fps, MP4) con la estética del perfil a partir de reels.mjs
// Uso: node <carpeta>/generar-reel.mjs <slug> [--foto 1.0 5.0 …]
// Salida: <carpeta>/reels/<slug>.mp4 (y portada <slug>.jpg)
// Ritmo rápido: una sola locución seguida (voz de Lydia, ElevenLabs con marcas de tiempo), subtítulos
// palabra a palabra, cortes con golpe de cámara y efectos de sonido suaves. Sin música.
// Graba fotograma a fotograma con Chrome por el protocolo DevTools (sin dependencias) y monta con FFmpeg.
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { spawn, execFileSync } from 'node:child_process';
import { fileURLToPath, pathToFileURL } from 'node:url';
import { reels } from './reels.mjs';
import { CHROME, CHROME_EXTRA, claveElevenLabs } from './entorno.mjs';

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
const duracion = (f) => Number(execFileSync('ffprobe', ['-v', 'error', '-show_entries', 'format=duration', '-of', 'csv=p=0', f]).toString().trim());

// ---------- Locución: UNA sola pista seguida, con la hora de cada letra ----------
// Se juntan las frases «voz» (gancho, puntos, cierre) y se pide todo a ElevenLabs de una vez,
// sin silencios entre escenas. Con las marcas de tiempo se sabe cuándo empieza cada escena y cada palabra.
// Se guarda en reels/audio/<slug>/ y no se vuelve a pedir si el texto no cambia.
const VOZ_ID = 'SDVJaMLoJa7wc3s2sn7d'; // Lydia: mujer, español de España, cálida y con energía
const segmentos = [reel.voz, ...reel.puntos.map((pt) => pt.voz), reel.cierre.voz];
const dirAudio = path.join(SALIDA, 'audio', reel.slug);
let voz = null; // { mp3, dur, inicios: [s por segmento], palabras: [{w, s, e, seg}] }
if (segmentos.every(Boolean)) {
  const texto = segmentos.join(' ');
  const mp3 = path.join(dirAudio, 'voz.mp3'), json = path.join(dirAudio, 'voz.json');
  try {
    if (!(fs.existsSync(mp3) && fs.existsSync(json) && JSON.parse(fs.readFileSync(json, 'utf8')).texto === texto)) {
      const clave = claveElevenLabs();
      const v3 = reel.modeloVoz === 'eleven_v3';
      const r = await fetch(`https://api.elevenlabs.io/v1/text-to-speech/${VOZ_ID}/with-timestamps?output_format=mp3_44100_128`, {
        method: 'POST', headers: { 'xi-api-key': clave, 'content-type': 'application/json' },
        body: JSON.stringify(v3
          ? { text: texto, model_id: 'eleven_v3', language_code: reel.idioma, voice_settings: { stability: 0.5, similarity_boost: 0.8 } }
          : { text: texto, model_id: 'eleven_multilingual_v2', voice_settings: { stability: 0.38, similarity_boost: 0.8, style: 0.45, use_speaker_boost: true, speed: 1.12 } }),
      });
      if (!r.ok) throw new Error('ElevenLabs ' + r.status + ' ' + (await r.text()).slice(0, 200));
      const j = await r.json();
      fs.mkdirSync(dirAudio, { recursive: true });
      fs.writeFileSync(mp3, Buffer.from(j.audio_base64, 'base64'));
      fs.writeFileSync(json, JSON.stringify({ texto, alineacion: j.alignment }));
    }
    const { alineacion: al } = JSON.parse(fs.readFileSync(json, 'utf8'));
    const ini = al.character_start_times_seconds, fin = al.character_end_times_seconds;
    // Inicio de cada segmento (posición de su primera letra en el texto completo)
    const offs = [], inicios = []; let pos = 0;
    for (const s of segmentos) { offs.push(pos); inicios.push(ini[pos] ?? 0); pos += s.length + 1; }
    const palabras = []; const re = /\S+/g; let m;
    while ((m = re.exec(texto))) {
      const a = m.index, b = m.index + m[0].length - 1;
      const seg = offs.filter((o) => o <= a).length - 1;
      palabras.push({ w: m[0].replace(/[.,;:]+$/, ''), s: ini[a], e: fin[b], seg, corte: /[.,;:?!]$/.test(m[0]) });
    }
    voz = { mp3, dur: duracion(mp3), inicios, palabras };
  } catch (e) { console.error('Sin voz:', e.message); }
} else console.error('Falta el campo «voz» en alguna escena: el Reel sale sin voz ni subtítulos.');

// ---------- Escenas ----------
const VOZ_INI = 0.1; // la voz entra casi en el primer fotograma
const escenas = [];
const nEsc = reel.puntos.length + 2;
if (voz) {
  for (let k = 0; k < nEsc; k++) {
    const ini = k === 0 ? 0 : VOZ_INI + voz.inicios[k] - 0.06;
    const fin = k < nEsc - 1 ? VOZ_INI + voz.inicios[k + 1] - 0.06 : VOZ_INI + voz.dur + (reel.bucle ? 0.2 : 1.1);
    escenas.push({ k, ini, fin });
  }
} else {
  let t = 0;
  for (let k = 0; k < nEsc; k++) escenas.push({ k, ini: t, fin: (t += k === 0 ? 2.2 : k === nEsc - 1 ? 3.2 : 2.4) });
}
escenas.forEach((e) => { e.tipo = e.k === 0 ? 'gancho' : e.k === nEsc - 1 ? 'cierre' : 'punto'; e.i = e.k - 1; });
const DURACION = escenas.at(-1).fin;

// Subtítulos: grupos de hasta 3 palabras (se corta antes en puntos y comas), con la palabra que suena en color
const grupos = [];
if (voz) {
  // Primero frases (hasta un signo de puntuación o el fin de escena); después, cada frase en trozos iguales de 3 como mucho
  const frases = []; let fr = null;
  for (const pw of voz.palabras) {
    if (!fr || fr.seg !== pw.seg) { fr = { seg: pw.seg, w: [] }; frases.push(fr); }
    fr.w.push({ w: pw.w, s: VOZ_INI + pw.s, e: VOZ_INI + pw.e });
    if (pw.corte) fr = null;
  }
  for (const f of frases) {
    const n = Math.ceil(f.w.length / 3), tam = f.w.length / n;
    for (let i = 0; i < n; i++) grupos.push({ seg: f.seg, w: f.w.slice(Math.round(i * tam), Math.round((i + 1) * tam)) });
  }
  grupos.forEach((gr, i) => { gr.ini = gr.w[0].s - 0.05; gr.fin = i < grupos.length - 1 ? grupos[i + 1].w[0].s - 0.05 : DURACION; });
}

// Palabras del gancho: cada una entra por separado y muy rápido (las de <span class="res"> en color)
const palabrasHtml = (html) => {
  const out = []; const re = /<span class="res">(.*?)<\/span>|([^<\s]+)/g; let m;
  while ((m = re.exec(html))) {
    if (m[1]) m[1].split(/\s+/).forEach((w) => out.push(`<span class="w res">${w}</span>`));
    else out.push(`<span class="w">${m[2]}</span>`);
  }
  return out.map((w, i) => w.replace('class="w', `data-d="${(i * 0.045).toFixed(3)}" class="w`)).join(' ');
};

const htmlEscena = (e) => {
  const abre = `<div class="esc ${e.tipo}" data-ini="${e.ini}" data-fin="${e.fin}"><div class="zoom">`;
  if (e.tipo === 'gancho') {
    return `${abre}<div class="etq a" data-d="0">${reel.etq}</div>
      <h1>${palabrasHtml(reel.gancho)}</h1>
      ${reel.sub ? `<p class="a" data-d="0.45">${reel.sub}</p>` : ''}</div></div>`;
  }
  if (e.tipo === 'punto') {
    const pt = reel.puntos[e.i];
    const grande = pt.cifra != null
      ? `<div class="cifra a golpe" data-d="0"><span data-cuenta="${pt.cifra}" data-dec="${pt.dec ?? 0}">0</span>${pt.unidad || ''}</div>`
      : `<div class="num a golpe" data-d="0">${pt.num ?? e.i + 1}</div>`;
    return `${abre}${grande}<h2 class="a" data-d="0.08">${pt.titulo}</h2>
      ${pt.texto ? `<p class="a" data-d="0.2">${pt.texto}</p>` : ''}
      ${pt.visual ? htmlVisual(pt.visual) : ''}
      ${pt.fuente ? `<div class="fuente a" data-d="0.3">${pt.fuente}</div>` : ''}</div></div>`;
  }
  const c = reel.cierre;
  return `${abre}<h2 class="a" data-d="0">${c.titulo}</h2>
    <div class="aviso a golpe" data-d="0.12"><div class="s"><span>${c.aviso.seccion}</span><em>${c.aviso.nota}</em></div><h3>${c.aviso.titulo}</h3><span class="b">${c.aviso.boton}</span></div>
    ${reel.palabra
      ? `<div class="palabra a golpe" data-d="0.3"><span>Comenta</span><b>${reel.palabra}</b><em>${reel.regalo || 'y te envío el paso a paso'}</em></div>`
      : reel.bucle ? '' : `<div class="boton a" data-d="0.3">${reel.boton || 'Sigue a @nexa_app_ para no llegar tarde'}</div>`}</div></div>`;
};

// Prueba visual: una tarjeta blanca (como el aviso de Nexa) con algo real que mirar
//  comparar: { etiqueta, antes: {año, valor}, ahora: {año, valor}, diferencia } → antes tachado, ahora en grande
//  mensaje:  { remitente, texto } → SMS en una burbuja, con el sello EJEMPLO (nunca un mensaje real inventado)
function htmlVisual(v) {
  if (v.tipo === 'mensaje') {
    return `<div class="visual sms a golpe" data-d="0.18"><div class="s"><span>${v.remitente}</span><em>Ejemplo</em></div><div class="burbuja">${v.texto}</div></div>`;
  }
  return `<div class="visual a golpe" data-d="0.18"><div class="s"><span>${v.etiqueta}</span>${v.diferencia ? `<em>${v.diferencia}</em>` : ''}</div>
    <div class="fila antes"><b>${v.antes.año}</b><span>${v.antes.valor}</span></div>
    <div class="fila ahora a" data-d="0.45"><b>${v.ahora.año}</b><span>${v.ahora.valor}</span></div></div>`;
}

const html = `<!doctype html><html><head><meta charset="utf-8"><style>
@import url('https://fonts.googleapis.com/css2?family=Archivo+Black&family=Inter:wght@400;500;700;800&display=swap');
*{margin:0;padding:0;box-sizing:border-box}
html,body{width:1080px;height:1920px;overflow:hidden;background:#0b1b2e}
body{font-family:Inter,sans-serif;color:#fff;transform-origin:0 0;transform:scale(0.4)}
#lienzo{position:absolute;inset:0;width:1080px;height:1920px;overflow:hidden;background:#0b1b2e}
#camara{position:absolute;inset:0}
#brillo{position:absolute;width:1400px;height:1400px;border-radius:50%;background:radial-gradient(circle,${p.claro}48,transparent 62%)}
#brillo2{position:absolute;width:1100px;height:1100px;border-radius:50%;background:radial-gradient(circle,#1d64d833,transparent 62%)}
#rejilla{position:absolute;inset:-80px;background-image:linear-gradient(#ffffff09 1px,transparent 1px),linear-gradient(90deg,#ffffff09 1px,transparent 1px);background-size:80px 80px}
#icono{position:absolute;right:-160px;bottom:420px;opacity:.09}
#destello{position:absolute;inset:0;background:${p.claro};opacity:0;pointer-events:none;z-index:8}
.cab{position:absolute;top:150px;left:80px;right:80px;display:flex;justify-content:space-between;align-items:center;z-index:5}
.marca{display:flex;align-items:center;gap:14px;font-family:'Archivo Black';font-size:42px;letter-spacing:-1px}
.marca i{width:24px;height:24px;border-radius:50%;background:${p.claro};box-shadow:0 0 28px ${p.claro}}
.chip{display:flex;align-items:center;gap:12px;font-weight:700;font-size:28px;padding:14px 24px;border-radius:999px;border:2px solid ${p.claro}66;color:${p.claro};background:#0b1b2ecc}
.esc{position:absolute;left:80px;right:140px;top:290px;bottom:700px;display:flex;flex-direction:column;justify-content:center;opacity:0}
.zoom{transform-origin:20% 50%}
.etq{font-weight:800;font-size:32px;letter-spacing:4px;text-transform:uppercase;color:${p.claro}}
h1{font-family:'Archivo Black';font-size:120px;line-height:1;letter-spacing:-2px;margin-top:30px}
h1 .w{display:inline-block}
.res{color:${p.claro}}
h2{font-family:'Archivo Black';font-size:88px;line-height:1.03;letter-spacing:-1.5px;margin-top:26px}
p{font-size:46px;line-height:1.3;margin-top:30px;opacity:.85;font-weight:500}
.cifra{font-family:'Archivo Black';font-size:250px;line-height:1;letter-spacing:-6px;color:${p.claro};text-shadow:0 0 70px ${p.claro}66;transform-origin:0 60%}
.num{width:160px;height:160px;border-radius:44px;display:flex;align-items:center;justify-content:center;font-family:'Archivo Black';font-size:92px;color:#0b1b2e;background:${p.claro};box-shadow:0 0 70px ${p.claro}77;transform-origin:50% 50%}
.fuente{margin-top:28px;font-size:28px;opacity:.6}
.aviso{margin-top:48px;background:#fff;color:#0b1b2e;border-radius:32px;padding:40px 44px;box-shadow:0 40px 90px -30px #000;transform-origin:50% 50%}
.aviso .s{display:flex;justify-content:space-between;align-items:center;font-size:25px;font-weight:800;letter-spacing:2px;text-transform:uppercase;color:${p.oscuro};gap:16px}
.aviso .s em{font-style:normal;background:#ecfdf3;color:#067647;padding:8px 16px;border-radius:999px;letter-spacing:0;white-space:nowrap}
.aviso h3{font-family:'Archivo Black';font-size:48px;line-height:1.12;margin-top:20px}
.aviso .b{margin-top:26px;display:inline-block;background:#1d64d8;color:#fff;font-weight:800;font-size:32px;padding:18px 30px;border-radius:14px}
.visual{margin-top:40px;background:#fff;color:#0b1b2e;border-radius:32px;padding:34px 44px;box-shadow:0 40px 90px -30px #000;transform-origin:30% 50%}
.visual .s{display:flex;justify-content:space-between;align-items:center;font-size:25px;font-weight:800;letter-spacing:2px;text-transform:uppercase;color:${p.oscuro};gap:16px}
.visual .s em{font-style:normal;background:${p.claro}44;color:${p.oscuro};padding:8px 18px;border-radius:999px;letter-spacing:0;white-space:nowrap;font-size:32px}
.visual .fila{display:flex;align-items:baseline;gap:28px;margin-top:18px}
.visual .fila b{font-size:30px;font-weight:800;opacity:.5;width:90px}
.visual .fila span{font-family:'Archivo Black';font-size:76px;letter-spacing:-1px}
.visual .antes span{opacity:.4;text-decoration:line-through;text-decoration-thickness:6px;font-size:56px}
.visual .ahora span{color:${p.oscuro}}
.visual.sms .burbuja{margin-top:20px;background:#eef2f6;border-radius:28px 28px 28px 8px;padding:26px 30px;font-size:38px;line-height:1.3;font-weight:500}
.palabra{margin-top:44px;align-self:flex-start;display:flex;flex-wrap:wrap;align-items:baseline;gap:0 20px;background:${p.claro};color:#0b1b2e;border-radius:36px;padding:26px 44px 30px;max-width:100%}
.palabra span{font-weight:800;font-size:44px}
.palabra b{font-family:'Archivo Black';font-size:84px;letter-spacing:-1px;line-height:1.05}
.palabra em{flex-basis:100%;font-style:normal;font-weight:700;font-size:36px;opacity:.8;margin-top:6px}
.boton{margin-top:44px;align-self:flex-start;background:${p.claro};color:#0b1b2e;font-weight:800;font-size:38px;padding:26px 40px;border-radius:999px}
#subs{position:absolute;left:80px;right:140px;top:1290px;height:240px;display:flex;flex-wrap:wrap;align-content:flex-start;gap:6px 22px;z-index:6;
  font-family:'Archivo Black';font-size:72px;line-height:1.08;letter-spacing:-1px}
#subs span{display:inline-block;color:#ffffffe6;text-shadow:0 6px 30px #000a}
#subs span.ya{color:#fff}
#subs span.on{color:${p.claro};text-shadow:0 0 40px ${p.claro}88}
</style></head><body><div id="lienzo"><div id="camara">
<div id="brillo"></div><div id="brillo2"></div><div id="rejilla"></div><div id="icono">${icono(760, p.claro, 1.2)}</div>
${escenas.map(htmlEscena).join('\n')}
</div>
<div class="cab"><div class="marca"><i></i>nexa</div><div class="chip">${icono(32, p.claro, 2)}${reel.chip || p.nombre}</div></div>
<div id="subs"></div><div id="destello"></div>
</div><script>
window.DURACION = ${DURACION};
window.GANCHO_LISTO = ${reel.bucle ? 'true' : 'false'};
const GRUPOS = ${JSON.stringify(grupos)};
const PULSOS = GRUPOS.flatMap((g) => g.w.map((w) => w.s));
const CORTES = ${JSON.stringify(escenas.slice(1).map((e) => e.ini))};
const sale = (x) => 1 - Math.pow(1 - x, 3);
const rebota = (x) => { const c = 1.7; return 1 + (c + 1) * Math.pow(x - 1, 3) + c * Math.pow(x - 1, 2); };
const lim = (x) => Math.max(0, Math.min(1, x));
const ultimo = (lista, t) => { let r = -99; for (const v of lista) if (v <= t) r = v; return r; };
const escs = [...document.querySelectorAll('.esc')];
const subs = document.getElementById('subs');
let grupoPintado = -1;
function pintar(t) {
  // Fondo vivo: el brillo late con cada palabra y la cámara respira
  const pulso = Math.exp(-(t - ultimo(PULSOS, t)) * 7);
  const corte = t - ultimo(CORTES, t);
  const b = document.getElementById('brillo'), b2 = document.getElementById('brillo2');
  b.style.left = (300 + Math.sin(t * 0.9) * 200) + 'px'; b.style.top = (-500 + Math.cos(t * 0.7) * 150) + 'px';
  b.style.opacity = 0.75 + 0.25 * pulso;
  b2.style.left = (-500 + Math.cos(t * 0.6) * 160) + 'px'; b2.style.top = (1100 + Math.sin(t * 0.8) * 160) + 'px';
  document.getElementById('rejilla').style.transform = 'translateY(' + ((t * 40) % 80) + 'px)';
  document.getElementById('icono').style.transform = 'rotate(' + (t * 10) + 'deg) scale(' + (1 + 0.04 * pulso) + ')';
  // Golpe de cámara en cada corte: acercamiento rápido que se suelta + destello del color del pilar
  const golpe = corte >= 0 && corte < 0.35 ? Math.exp(-corte * 12) : 0;
  const empuje = window.GANCHO_LISTO ? 0.07 * Math.exp(-t * 2.2) : 0; // la cámara se acerca de golpe al empezar
  document.getElementById('camara').style.transform = 'scale(' + (1 + empuje + 0.05 * golpe + 0.008 * Math.sin(t * 1.3)) + ') rotate(' + (golpe * 0.6) + 'deg)';
  document.getElementById('destello').style.opacity = corte >= 0 && corte < 0.2 ? 0.16 * (1 - corte / 0.2) : 0;
  for (const e of escs) {
    const ini = +e.dataset.ini, fin = +e.dataset.fin, ultima = e === escs[escs.length - 1];
    const dentro = t >= ini && t < fin;
    const salida = ultima ? 1 : lim((fin - t) / 0.12);
    e.style.opacity = dentro ? salida : 0;
    if (!dentro) continue;
    const loc = t - ini + (ini === 0 ? 0.25 : 0); // el gancho ya se ve en el primer fotograma
    // Entrada con empuje (de grande a su tamaño, sin desenfoque) y acercamiento lento mientras habla
    const ent = sale(lim(loc / 0.22));
    e.style.transform = 'translateX(' + ((1 - salida) * -90) + 'px) scale(' + (1.1 - 0.1 * ent) + ')';
    e.style.filter = ent < 1 ? 'blur(' + ((1 - ent) * 10) + 'px)' : 'none';
    e.querySelector('.zoom').style.transform = 'scale(' + (1 + loc * 0.012) + ')';
    const locA = ini === 0 && window.GANCHO_LISTO ? loc + 2 : loc; // gancho ya completo desde el primer fotograma
    for (const a of e.querySelectorAll('[data-d]')) {
      const w = a.classList.contains('w');
      const k = lim((locA - +a.dataset.d) / (w ? 0.2 : 0.28));
      let tr = w ? 'translateY(' + ((1 - sale(k)) * 60) + 'px) scale(' + (0.8 + 0.2 * rebota(k)) + ')' : 'translateY(' + ((1 - sale(k)) * 40) + 'px)';
      if (a.classList.contains('golpe')) tr += ' scale(' + (0.6 + 0.4 * rebota(k)) + ')';
      a.style.opacity = sale(k);
      a.style.transform = tr;
    }
    for (const c of e.querySelectorAll('[data-cuenta]')) {
      const k = lim(loc / 0.6), v = +c.dataset.cuenta * sale(k), dec = +c.dataset.dec;
      c.textContent = v.toLocaleString('es-ES', { minimumFractionDigits: dec, maximumFractionDigits: dec });
      // Al llegar a la cifra: pequeño impacto con temblor
      const imp = loc > 0.6 && loc < 0.95 ? Math.exp(-(loc - 0.6) * 14) : 0;
      c.parentElement.style.transform = 'scale(' + (1 + 0.12 * imp) + ') translateX(' + (Math.sin(loc * 90) * 8 * imp) + 'px)';
    }
  }
  // Subtítulos palabra a palabra
  let gi = -1; for (let i = 0; i < GRUPOS.length; i++) if (t >= GRUPOS[i].ini && t < GRUPOS[i].fin) gi = i;
  if (gi !== grupoPintado) { subs.innerHTML = gi < 0 ? '' : GRUPOS[gi].w.map((w) => '<span>' + w.w + '</span>').join(''); grupoPintado = gi; }
  if (gi >= 0) GRUPOS[gi].w.forEach((w, i) => {
    const s = subs.children[i], k = lim((t - w.s) / 0.12);
    s.className = t >= w.s && t < w.e + 0.05 ? 'on' : t >= w.s ? 'ya' : '';
    s.style.opacity = t >= w.s ? 1 : 0.35;
    s.style.transform = 'scale(' + (t >= w.s ? 0.9 + 0.1 * rebota(k) + (s.className === 'on' ? 0.04 : 0) : 0.9) + ')';
  });
}
pintar(0); window.LISTO = true;
</script></body></html>`;

// ---------- Efectos de sonido (se crean una vez con ElevenLabs y se guardan en sonidos/) ----------
const SONIDOS = {
  corte: 'fast clean whoosh transition, short airy swoosh, modern, no reverb',
  golpe: 'short punchy soft impact pop with subtle sub bass, clean, modern UI',
};
const dirSon = path.join(AQUI, 'sonidos');
async function sonido(nombre, seg) {
  const f = path.join(dirSon, nombre + '.mp3');
  if (fs.existsSync(f)) return f;
  try {
    const r = await fetch('https://api.elevenlabs.io/v1/sound-generation?output_format=mp3_44100_128', {
      method: 'POST', headers: { 'xi-api-key': claveElevenLabs(), 'content-type': 'application/json' },
      body: JSON.stringify({ text: SONIDOS[nombre], duration_seconds: seg, prompt_influence: 0.6 }),
    });
    if (!r.ok) throw new Error(r.status);
    fs.mkdirSync(dirSon, { recursive: true });
    fs.writeFileSync(f, Buffer.from(await r.arrayBuffer()));
    return f;
  } catch (e) { console.error('Sin efecto', nombre, e.message); return null; }
}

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
  console.log('Escenas:', escenas.map((e) => `${e.tipo} ${e.ini.toFixed(2)}-${e.fin.toFixed(2)}`).join(' · '), `· total ${DURACION.toFixed(1)} s`);
  for (const f of fotos) { const out = path.join(SALIDA, `${reel.slug}-foto-${f}.png`); await captura(f, out, 'png'); console.log(out); }
} else {
  const marcos = path.join(tmpDir, 'f'); fs.mkdirSync(marcos);
  const total = Math.round(DURACION * FPS);
  for (let f = 0; f < total; f++) await captura(+(f / FPS).toFixed(4), path.join(marcos, String(f).padStart(5, '0') + '.jpg'));
  // Portada: el gancho ya completo, sin subtítulos encima
  await evalua(`document.getElementById('subs').style.visibility = 'hidden'`);
  await captura(Math.min(escenas[0].fin - 0.15, 1.2), path.join(SALIDA, `${reel.slug}.jpg`));
  const mp4 = path.join(SALIDA, `${reel.slug}.mp4`);

  // Audio: voz + efectos suaves en cada corte y en cada cifra
  // Sin música: suena a anuncio y no estamos haciendo anuncios (decisión del usuario, 18-12)
  const musica = null;
  const sCorte = await sonido('corte', 0.6), sGolpe = await sonido('golpe', 0.5);
  const entradas = ['-f', 'lavfi', '-t', String(DURACION), '-i', 'anullsrc=r=44100:cl=stereo'];
  const partes = ['[1:a]anull[base]'];
  const mezcla = ['[base]'];
  let n = 2;
  const pon = (fichero, seg, filtro, etq) => {
    const ms = Math.max(0, Math.round(seg * 1000));
    entradas.push('-i', fichero);
    partes.push(`[${n}:a]aresample=44100,aformat=channel_layouts=stereo,${filtro}adelay=${ms}|${ms}[${etq}]`);
    mezcla.push(`[${etq}]`); n++;
  };
  if (musica) {
    entradas.push('-stream_loop', '-1', '-i', musica);
    partes.push(`[${n}:a]aresample=44100,aformat=channel_layouts=stereo,volume=${voz ? 0.22 : 0.6},afade=t=out:st=${(DURACION - 0.9).toFixed(2)}:d=0.9[mus]`);
    mezcla.push('[mus]'); n++;
  }
  if (voz) pon(voz.mp3, VOZ_INI, 'volume=1.0,', 'voz');
  if (sCorte) escenas.slice(1).forEach((e, i) => pon(sCorte, e.ini - 0.12, 'volume=0.45,', `c${i}`));
  if (sGolpe) escenas.forEach((e, i) => { if (e.tipo === 'punto' && reel.puntos[e.i].cifra != null) pon(sGolpe, e.ini + 0.58, 'volume=0.6,', `g${i}`); });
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
