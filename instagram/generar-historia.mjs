// Genera Reels en formato historia («El caso de…») a partir de historias.mjs (1080x1920, 30 fps, MP4)
// Uso: node <carpeta>/generar-historia.mjs <slug> [--foto 0 2.5 …]
// Salida: <carpeta>/reels/<slug>.mp4 (y portada <slug>.jpg)
// Misma estética que generar-reel.mjs (colores, letras, rejilla, subtítulos palabra a palabra, voz de Lydia),
// pero con un personaje dibujado, un escenario, objetos que entran en cada escena, cámara que se mueve,
// música suave de fondo (decisión del usuario del 21-12) y efectos de sonido.
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { spawn, execFileSync } from 'node:child_process';
import { fileURLToPath, pathToFileURL } from 'node:url';
import { historias } from './historias.mjs';
import { CHROME, CHROME_EXTRA, claveElevenLabs } from './entorno.mjs';
import { PERSONAJES, escenario } from './personajes.mjs';

const AQUI = path.dirname(fileURLToPath(import.meta.url));
const SALIDA = path.join(AQUI, 'reels');
const FPS = 30;
const PORT = 9342;
const args = process.argv.slice(2);
const h = historias.find((r) => r.slug === args[0]);
if (!h) { console.error('Slug no encontrado. Disponibles:', historias.map((r) => r.slug).join(', ')); process.exit(1); }
const fotos = args[1] === '--foto' ? args.slice(2).map(Number) : null;

const PILARES = {
  ia: { nombre: 'Inteligencia artificial', claro: '#7dd3fc', oscuro: '#1d64d8' },
  seguridad: { nombre: 'Seguridad', claro: '#ff9b8a', oscuro: '#b42318' },
  ayudas: { nombre: 'Ayudas', claro: '#6ee7a8', oscuro: '#067647' },
  nexa: { nombre: 'Nexa', claro: '#7dd3fc', oscuro: '#1d64d8' },
};
const p = PILARES[h.pilar || 'nexa'];
const duracion = (f) => Number(execFileSync('ffprobe', ['-v', 'error', '-show_entries', 'format=duration', '-of', 'csv=p=0', f]).toString().trim());

// ---------- Locución: una sola pista seguida (Lydia), con la hora de cada letra ----------
const VOZ_ID = 'SDVJaMLoJa7wc3s2sn7d';
const segmentos = h.escenas.map((e) => e.voz);
if (!segmentos.every(Boolean)) { console.error('Falta la «voz» de alguna escena.'); process.exit(1); }
const dirAudio = path.join(SALIDA, 'audio', h.slug);
const texto = segmentos.join(' ');
const mp3 = path.join(dirAudio, 'voz.mp3'), json = path.join(dirAudio, 'voz.json');
if (!(fs.existsSync(mp3) && fs.existsSync(json) && JSON.parse(fs.readFileSync(json, 'utf8')).texto === texto)) {
  const r = await fetch(`https://api.elevenlabs.io/v1/text-to-speech/${VOZ_ID}/with-timestamps?output_format=mp3_44100_128`, {
    method: 'POST', headers: { 'xi-api-key': claveElevenLabs(), 'content-type': 'application/json' },
    body: JSON.stringify({ text: texto, model_id: 'eleven_multilingual_v2', voice_settings: { stability: 0.4, similarity_boost: 0.8, style: 0.45, use_speaker_boost: true, speed: 1.08 } }),
  });
  if (!r.ok) { console.error('ElevenLabs', r.status, (await r.text()).slice(0, 200)); process.exit(1); }
  const j = await r.json();
  fs.mkdirSync(dirAudio, { recursive: true });
  fs.writeFileSync(mp3, Buffer.from(j.audio_base64, 'base64'));
  fs.writeFileSync(json, JSON.stringify({ texto, alineacion: j.alignment }));
}
const { alineacion: al } = JSON.parse(fs.readFileSync(json, 'utf8'));
const cIni = al.character_start_times_seconds, cFin = al.character_end_times_seconds;
const offs = [], inicios = []; let pos = 0;
for (const s of segmentos) { offs.push(pos); inicios.push(cIni[pos] ?? 0); pos += s.length + 1; }
const palabras = []; { const re = /\S+/g; let m;
  while ((m = re.exec(texto))) {
    const a = m.index, b = m.index + m[0].length - 1;
    palabras.push({ w: m[0].replace(/[.,;:]+$/, ''), s: cIni[a], e: cFin[b], seg: offs.filter((o) => o <= a).length - 1, corte: /[.,;:?!]$/.test(m[0]) });
  } }
const VOZ_DUR = duracion(mp3);

// ---------- Escenas: cada una dura lo que su frase ----------
const VOZ_INI = 0.1;
const n = h.escenas.length;
const escenas = h.escenas.map((e, k) => ({
  ...e, k,
  ini: k === 0 ? 0 : VOZ_INI + inicios[k] - 0.06,
  fin: k < n - 1 ? VOZ_INI + inicios[k + 1] - 0.06 : VOZ_INI + VOZ_DUR + 1.4,
}));
const DURACION = escenas.at(-1).fin;

// Subtítulos: grupos de hasta 3 palabras, cortando en la puntuación
const grupos = []; {
  const frases = []; let fr = null;
  for (const pw of palabras) {
    if (!fr || fr.seg !== pw.seg) { fr = { seg: pw.seg, w: [] }; frases.push(fr); }
    fr.w.push({ w: pw.w, s: VOZ_INI + pw.s, e: VOZ_INI + pw.e });
    if (pw.corte) fr = null;
  }
  for (const f of frases) {
    const k = Math.ceil(f.w.length / 3), tam = f.w.length / k;
    for (let i = 0; i < k; i++) grupos.push({ w: f.w.slice(Math.round(i * tam), Math.round((i + 1) * tam)) });
  }
  grupos.forEach((g, i) => { g.ini = g.w[0].s - 0.05; g.fin = i < grupos.length - 1 ? grupos[i + 1].w[0].s - 0.05 : DURACION; });
}

const palabrasHtml = (html) => {
  html = html.replace(/<\/span>([.,;:!?…]+)/g, '$1</span>');
  const out = []; const re = /<span class="res">(.*?)<\/span>|([^<\s]+)/g; let m;
  while ((m = re.exec(html))) {
    if (m[1]) m[1].split(/\s+/).forEach((w) => out.push(`<span class="w res">${w}</span>`));
    else out.push(`<span class="w">${m[2]}</span>`);
  }
  return out.map((w, i) => w.replace('class="w', `data-d="${(i * 0.05).toFixed(3)}" class="w`)).join(' ');
};

// ---------- Personajes y escenarios (personajes.mjs) ----------
// Cada escena puede llevar «quien» (marta, javi, lola, carmen); por defecto, el protagonista de la historia.
// Cada personaje sale en su propio escenario: al cambiar de personaje hay un corte de escena.
const prota = h.personaje || 'marta';
const quienes = [...new Set(h.escenas.map((e) => e.quien || prota))];
for (const q of quienes) if (!PERSONAJES[q]) { console.error('Personaje desconocido:', q, '· existen:', Object.keys(PERSONAJES).join(', ')); process.exit(1); }
const actores = quienes.map((q) => `<div class="actor" data-p="${q}"><div class="fondo">${escenario(PERSONAJES[q].escenario, p.claro)}</div><div class="pj">${PERSONAJES[q].svg(p.claro)}</div></div>`).join('');

// ---------- Objetos (tarjetas blancas, como el aviso de Nexa) ----------
function htmlObjeto(o) {
  if (o.tipo === 'grafica') return `<div class="obj"><div class="s"><span>${o.etiqueta}</span></div>
    <div class="barras"><div class="bar"><i data-crece="1"></i><b>${o.antes}</b></div><div class="bar baja"><i data-crece=".5"></i><b>${o.ahora}</b></div>
    <svg class="flecha" viewBox="0 0 100 100" width="90" height="90"><path d="M20 25 L75 75 M75 40 L75 75 L40 75" stroke="${p.oscuro}" stroke-width="10" fill="none" stroke-linecap="round" stroke-linejoin="round"/></svg></div></div>`;
  if (o.tipo === 'recibo') return `<div class="obj recibo"><div class="s"><span>${o.etiqueta}</span></div>
    <div class="lin"></div><div class="lin corta"></div><div class="valor">${o.valor}</div><div class="lin"></div>
    <div class="sello" data-sello="0.5">${o.nota}</div></div>`;
  if (o.tipo === 'reloj') return `<div class="obj reloj"><div class="s"><span>${o.etiqueta}</span></div>
    <svg viewBox="0 0 200 200" width="230" height="230"><circle cx="100" cy="100" r="86" stroke="#0b1b2e" stroke-width="10" fill="none"/>
    <path d="M100 26 L100 38 M174 100 L162 100 M100 174 L100 162 M26 100 L38 100" stroke="#0b1b2e" stroke-width="8" stroke-linecap="round"/>
    <path data-gira="1.2" d="M100 100 L100 46" stroke="${p.oscuro}" stroke-width="10" stroke-linecap="round"/>
    <path data-gira="0.1" d="M100 100 L136 100" stroke="#0b1b2e" stroke-width="10" stroke-linecap="round"/><circle cx="100" cy="100" r="9" fill="#0b1b2e"/></svg>
    <p>${o.texto}</p></div>`;
  if (o.tipo === 'calendario') return `<div class="obj cal"><div class="mes">${o.mes}</div><div class="dia"><b>${o.dia}</b>
    <svg viewBox="0 0 360 250" width="360" height="250"><ellipse data-traza="0.45" cx="180" cy="125" rx="160" ry="100" stroke="${p.oscuro}" stroke-width="9" fill="none" pathLength="1" stroke-dasharray="1" stroke-dashoffset="1" transform="rotate(-6 180 125)"/></svg></div>
    <em>${o.nota}</em></div>`;
  if (o.tipo === 'movil') return `<div class="movil"><div class="pant"><div class="app">${o.app}</div><div class="acc">${o.accion}</div>
    <div class="campo"></div><div class="campo corto"></div>
    <div class="btn uno" data-hasta="0.9">Enviar solicitud</div><div class="btn dos" data-desde="0.9">✓ ${o.ok}</div>
    <i class="toque" data-toque="0.75"></i></div></div>`;
  return '';
}

const htmlTitulo = (e) => `<div class="tit" data-k="${e.k}"><h2>${palabrasHtml(e.titulo)}</h2>
  ${e.fuente ? `<div class="fuente a" data-d="0.35">${e.fuente}</div>` : ''}
  ${e.cierre && h.palabra ? `<div class="palabra a golpe" data-d="0.25"><span>Comenta</span><b>${h.palabra}</b><em>${h.regalo}</em></div>` : ''}</div>`;

// Encuadres: posición de Marta en el escenario y acercamiento
const CAMARAS = { lejos: { x: 540, s: 1, y: 0 }, objeto: { x: 300, s: 1, y: 0 }, cerca: { x: 300, s: 1.13, y: 30 } };
const CARAS = {
  neutral: { cy: 0, cr: 0, ojo: 1 }, contenta: { cy: -7, cr: -5, ojo: 0.85 },
  preocupada: { cy: -3, cr: 16, ojo: 1 }, sorprendida: { cy: -20, cr: 0, ojo: 1.18 },
};
const ESC = escenas.map((e) => ({ ini: e.ini, fin: e.fin, cara: e.cara || 'neutral', quien: e.quien || prota, cam: CAMARAS[e.camara || 'lejos'], obj: !!e.objeto, boc: !!e.bocadillo }));

const html = `<!doctype html><html><head><meta charset="utf-8"><style>
@import url('https://fonts.googleapis.com/css2?family=Archivo+Black&family=Inter:wght@400;500;700;800&display=swap');
*{margin:0;padding:0;box-sizing:border-box}
html,body{width:1080px;height:1920px;overflow:hidden;background:#0b1b2e}
body{font-family:Inter,sans-serif;color:#fff;transform-origin:0 0;transform:scale(0.4)}
#lienzo{position:absolute;inset:0;width:1080px;height:1920px;overflow:hidden;background:#0b1b2e}
#camara{position:absolute;inset:0}
#brillo{position:absolute;width:1400px;height:1400px;border-radius:50%;background:radial-gradient(circle,${p.claro}40,transparent 62%)}
#brillo2{position:absolute;width:1100px;height:1100px;border-radius:50%;background:radial-gradient(circle,#1d64d833,transparent 62%)}
#rejilla{position:absolute;inset:-80px;background-image:linear-gradient(#ffffff09 1px,transparent 1px),linear-gradient(90deg,#ffffff09 1px,transparent 1px);background-size:80px 80px}
#destello{position:absolute;inset:0;background:${p.claro};opacity:0;pointer-events:none;z-index:8}
.cab{position:absolute;top:150px;left:80px;right:80px;display:flex;justify-content:space-between;align-items:center;z-index:5}
.marca{display:flex;align-items:center;gap:14px;font-family:'Archivo Black';font-size:42px;letter-spacing:-1px}
.marca i{width:24px;height:24px;border-radius:50%;background:${p.claro};box-shadow:0 0 28px ${p.claro}}
.chip{display:flex;align-items:center;gap:12px;font-weight:700;font-size:28px;padding:14px 24px;border-radius:999px;border:2px solid ${p.claro}66;color:${p.claro};background:#0b1b2ecc}
#titulos{position:absolute;left:80px;right:80px;top:300px;z-index:4}
.tit{position:absolute;left:0;right:0;top:0;opacity:0}
h2{font-family:'Archivo Black';font-size:94px;line-height:1.02;letter-spacing:-1.5px;text-shadow:0 10px 40px #0b1b2e}
h2 .w{display:inline-block}
.res{color:${p.claro}}
.fuente{margin-top:22px;font-size:28px;opacity:.65;font-weight:500}
.palabra{margin-top:36px;display:inline-flex;flex-wrap:wrap;align-items:baseline;gap:0 20px;background:${p.claro};color:#0b1b2e;border-radius:36px;padding:26px 44px 30px;max-width:100%}
.palabra span{font-weight:800;font-size:44px}
.palabra b{font-family:'Archivo Black';font-size:96px;letter-spacing:-1px;line-height:1.05}
.palabra em{flex-basis:100%;font-style:normal;font-weight:700;font-size:38px;opacity:.8;margin-top:6px}
#escenario{position:absolute;left:0;top:620px;width:1080px;height:760px;overflow:visible}
.actor{position:absolute;inset:0;opacity:0}
.fondo{position:absolute;left:-210px;top:0}
#mundo{position:absolute;inset:0;transform-origin:300px 380px}
.pj{position:absolute;top:200px;left:340px;width:400px;height:560px;transform-origin:200px 560px}
.pj::after{content:'';position:absolute;left:20px;right:20px;bottom:-14px;height:30px;border-radius:50%;background:#0006;filter:blur(10px);z-index:-1}
.boc{position:absolute;top:10px;background:#fff;color:#0b1b2e;font-weight:800;font-size:40px;line-height:1.15;padding:24px 30px;border-radius:30px;max-width:420px;opacity:0;box-shadow:0 30px 60px -20px #000;z-index:3}
.boc::after{content:'';position:absolute;left:36px;bottom:-26px;border:16px solid transparent;border-top:22px solid #fff;border-left:22px solid #fff}
#objetos{position:absolute;left:0;top:620px;width:1080px;height:760px;z-index:3}
.slot{position:absolute;left:560px;top:150px;width:450px;opacity:0;transform-origin:50% 60%}
.obj{background:#fff;color:#0b1b2e;border-radius:32px;padding:34px 38px;box-shadow:0 40px 90px -30px #000;position:relative}
.obj .s{font-size:25px;font-weight:800;letter-spacing:2px;text-transform:uppercase;color:${p.oscuro}}
.barras{display:flex;align-items:flex-end;gap:34px;height:300px;margin-top:24px;position:relative}
.bar{flex:0 0 120px;height:100%;display:flex;flex-direction:column;justify-content:flex-end;align-items:center;gap:12px}
.bar i{display:block;width:100%;height:0;border-radius:18px 18px 6px 6px;background:#0b1b2e}
.bar.baja i{background:${p.claro}}
.bar b{font-size:30px;font-weight:800}
.flecha{position:absolute;right:-6px;top:10px}
.recibo .lin{height:16px;border-radius:8px;background:#e6ebf1;margin-top:22px}
.recibo .lin.corta{width:60%}
.recibo .valor{font-family:'Archivo Black';font-size:54px;line-height:1.05;margin-top:26px;letter-spacing:-1px}
.sello{position:absolute;right:26px;bottom:-30px;transform:rotate(-8deg);border:5px solid ${p.oscuro};color:${p.oscuro};background:#fff;font-weight:800;font-size:30px;padding:12px 20px;border-radius:14px;opacity:0}
.reloj{text-align:center}.reloj svg{margin:20px auto 0;display:block}
.reloj p{font-size:34px;font-weight:700;line-height:1.25;margin-top:20px}
.cal{padding:0;overflow:hidden;text-align:center}
.cal .mes{background:${p.oscuro};color:#fff;font-weight:800;font-size:38px;letter-spacing:3px;text-transform:uppercase;padding:22px}
.cal .dia{position:relative;height:250px;display:flex;align-items:center;justify-content:center}
.cal .dia b{font-family:'Archivo Black';font-size:190px;letter-spacing:-6px;line-height:1}
.cal .dia svg{position:absolute;left:50%;top:50%;transform:translate(-50%,-50%)}
.cal em{display:inline-block;font-style:normal;font-weight:800;font-size:32px;background:${p.claro}55;color:${p.oscuro};padding:12px 24px;border-radius:999px;margin:0 0 34px}
.movil{width:380px;margin-left:30px;height:600px;background:#081420;border-radius:58px;padding:18px;box-shadow:0 40px 90px -30px #000,0 0 0 3px #ffffff22}
.pant{position:relative;height:100%;background:#fff;border-radius:44px;color:#0b1b2e;padding:56px 32px 30px;overflow:hidden}
.app{font-family:'Archivo Black';font-size:40px;color:#1d64d8}
.acc{font-weight:800;font-size:32px;line-height:1.2;margin-top:18px}
.campo{height:64px;border-radius:14px;border:3px solid #dbe3ec;margin-top:26px}.campo.corto{width:70%}
.btn{position:absolute;left:32px;right:32px;bottom:44px;height:84px;border-radius:18px;display:flex;align-items:center;justify-content:center;font-weight:800;font-size:27px;white-space:nowrap}
.btn.uno{background:#1d64d8;color:#fff}.btn.dos{background:${p.claro};color:#0b1b2e;opacity:0}
.toque{position:absolute;left:50%;bottom:86px;width:70px;height:70px;margin-left:-35px;border-radius:50%;background:#0b1b2e44;opacity:0}
#subs{position:absolute;left:80px;right:110px;top:1430px;height:240px;display:flex;flex-wrap:wrap;align-content:flex-start;gap:6px 22px;z-index:6;
  font-family:'Archivo Black';font-size:70px;line-height:1.08;letter-spacing:-1px}
#subs span{display:inline-block;color:#ffffffe6;text-shadow:0 6px 30px #000c}
#subs span.ya{color:#fff}
#subs span.on{color:${p.claro};text-shadow:0 0 40px ${p.claro}88}
</style></head><body><div id="lienzo"><div id="camara">
<div id="brillo"></div><div id="brillo2"></div><div id="rejilla"></div>
<div id="escenario"><div id="mundo">${actores}</div>
${escenas.filter((e) => e.bocadillo).map((e) => `<div class="boc" data-k="${e.k}">${e.bocadillo}</div>`).join('')}</div>
<div id="objetos">${escenas.filter((e) => e.objeto).map((e) => `<div class="slot" data-k="${e.k}">${htmlObjeto(e.objeto)}</div>`).join('')}</div>
<div id="titulos">${escenas.map(htmlTitulo).join('')}</div>
</div>
<div class="cab"><div class="marca"><i></i>nexa</div><div class="chip">${h.chip || 'El caso de ' + PERSONAJES[prota].nombre}</div></div>
<div id="subs"></div><div id="destello"></div>
</div><script>
const ESC = ${JSON.stringify(ESC)};
const CARAS = ${JSON.stringify(CARAS)};
const GRUPOS = ${JSON.stringify(grupos)};
const PULSOS = GRUPOS.flatMap((g) => g.w.map((w) => w.s));
const sale = (x) => 1 - Math.pow(1 - x, 3);
const suave = (x) => x * x * (3 - 2 * x);
const rebota = (x) => { const c = 1.7; return 1 + (c + 1) * Math.pow(x - 1, 3) + c * Math.pow(x - 1, 2); };
const lim = (x) => Math.max(0, Math.min(1, x));
const mezcla = (a, b, k) => a + (b - a) * k;
const ultimo = (lista, t) => { let r = -99; for (const v of lista) if (v <= t) r = v; return r; };
const $ = (s) => document.querySelector(s), $$ = (s) => [...document.querySelectorAll(s)];
const subs = $('#subs'); let grupoPintado = -1;
const CORTES = ESC.slice(1).map((e) => e.ini);
function escenaEn(t) { let k = 0; ESC.forEach((e, i) => { if (t >= e.ini) k = i; }); return k; }
function anima(cont, loc) {
  for (const a of cont.querySelectorAll('[data-d]')) {
    const w = a.classList.contains('w');
    const k = lim((loc - +a.dataset.d) / (w ? 0.2 : 0.28));
    let tr = w ? 'translateY(' + ((1 - sale(k)) * 60) + 'px) scale(' + (0.8 + 0.2 * rebota(k)) + ')' : 'translateY(' + ((1 - sale(k)) * 40) + 'px)';
    if (a.classList.contains('golpe')) tr += ' scale(' + (0.6 + 0.4 * rebota(k)) + ')';
    a.style.opacity = sale(k); a.style.transform = tr;
  }
}
function pintar(t) {
  const k = escenaEn(t), e = ESC[k], prev = ESC[Math.max(0, k - 1)];
  const loc = t - e.ini;
  // Fondo vivo
  const pulso = Math.exp(-(t - ultimo(PULSOS, t)) * 7);
  $('#brillo').style.left = (300 + Math.sin(t * 0.9) * 200) + 'px'; $('#brillo').style.top = (-500 + Math.cos(t * 0.7) * 150) + 'px';
  $('#brillo').style.opacity = 0.75 + 0.25 * pulso;
  $('#brillo2').style.left = (-500 + Math.cos(t * 0.6) * 160) + 'px'; $('#brillo2').style.top = (1100 + Math.sin(t * 0.8) * 160) + 'px';
  $('#rejilla').style.transform = 'translateY(' + ((t * 30) % 80) + 'px)';
  // Golpe suave en cada corte
  const corte = t - ultimo(CORTES, t);
  const golpe = corte >= 0 && corte < 0.4 ? Math.exp(-corte * 10) : 0;
  const entrada = 0.06 * Math.exp(-t * 2.5);
  $('#camara').style.transform = 'scale(' + (1 + entrada + 0.03 * golpe + 0.006 * Math.sin(t * 1.3)) + ')';
  $('#destello').style.opacity = corte >= 0 && corte < 0.18 ? 0.12 * (1 - corte / 0.18) : 0;
  // Cámara del escenario: se desliza de un encuadre al siguiente
  // Cambio de personaje = corte de escena: sin deslizar la cámara ni mezclar caras
  const cambio = k > 0 && prev.quien !== e.quien;
  for (const ac of $$('.actor')) ac.style.opacity = ac.dataset.p === e.quien ? 1 : 0;
  const act = document.querySelector('.actor[data-p="' + e.quien + '"]'), q = (s) => act.querySelector(s);
  const kc = k === 0 || cambio ? 1 : suave(lim(loc / 0.55));
  const cx = mezcla(prev.cam.x, e.cam.x, kc), cs = mezcla(prev.cam.s, e.cam.s, kc), cy = mezcla(prev.cam.y, e.cam.y, kc);
  $('#mundo').style.transform = 'translateY(' + cy + 'px) scale(' + cs + ')';
  q('.pj').style.left = (cx - 200) + 'px';
  q('.fondo').style.transform = 'translateX(' + ((cx - 540) * 0.35 + Math.sin(t * 0.4) * 6) + 'px)';
  // Personaje: respira, mueve la cabeza, parpadea y cambia de cara
  const salto = k > 0 && (e.cara !== prev.cara || cambio) && loc < 0.5 ? Math.sin(lim(loc / 0.35) * Math.PI) * 18 : 0;
  q('.cuerpo').setAttribute('transform', 'translate(0 ' + (Math.sin(t * 2.2) * 3) + ')');
  q('.pj').style.transform = 'translateY(' + (-salto) + 'px) scale(' + (1 + Math.sin(t * 2.2) * 0.006) + ')';
  q('.cabeza').setAttribute('transform', 'rotate(' + (Math.sin(t * 1.1) * 2.5 + (e.cara === 'preocupada' ? -4 : 0) * suave(lim(loc / 0.4))) + ' 200 360)');
  const kx = k === 0 || cambio ? 1 : lim(loc / 0.25);
  const A = CARAS[cambio ? e.cara : prev.cara], B = CARAS[e.cara];
  const cyv = mezcla(A.cy, B.cy, kx), cr = mezcla(A.cr, B.cr, kx);
  q('.cejaI').setAttribute('transform', 'translate(0 ' + cyv + ') rotate(' + (-cr) + ' 162 209)');
  q('.cejaD').setAttribute('transform', 'translate(0 ' + cyv + ') rotate(' + cr + ' 238 209)');
  const fase = (t + 0.7) % 3.3; const parp = fase < 0.13 ? 0.12 : 1;
  const ojo = mezcla(A.ojo, B.ojo, kx) * parp;
  q('.ojoI').setAttribute('transform', 'translate(162 248) scale(1 ' + ojo + ') translate(-162 -248)');
  q('.ojoD').setAttribute('transform', 'translate(238 248) scale(1 ' + ojo + ') translate(-238 -248)');
  for (const b of act.querySelectorAll('.boca')) b.style.opacity = b.dataset.cara === e.cara ? kx : b.dataset.cara === prev.cara && k > 0 && !cambio ? 1 - kx : 0;
  // Títulos: el del gancho, completo desde el primer fotograma
  for (const tt of $$('.tit')) {
    const i = +tt.dataset.k, en = i === k;
    const sal = i === ESC.length - 1 ? 1 : lim((ESC[i].fin - t) / 0.12);
    tt.style.opacity = en ? sal : 0;
    if (!en) continue;
    tt.style.transform = 'translateX(' + ((1 - sal) * -80) + 'px)';
    anima(tt, i === 0 ? loc + 2 : loc);
  }
  // Bocadillo
  for (const b of $$('.boc')) {
    const i = +b.dataset.k, en = i === k, kb = lim((loc - 0.45) / 0.25), sal = lim((ESC[i].fin - t) / 0.15);
    b.style.left = Math.max(40, cx - 190) + 'px';
    b.style.opacity = en ? sale(kb) * sal : 0;
    b.style.transform = 'scale(' + (en ? 0.6 + 0.4 * rebota(kb) : 1) + ') translateY(' + (Math.sin(t * 2) * 5) + 'px)';
  }
  // Objetos: entran con rebote y salen rápido
  for (const s of $$('.slot')) {
    const i = +s.dataset.k, en = i === k;
    if (!en) { s.style.opacity = 0; continue; }
    const ko = lim((loc - 0.12) / 0.3), sal = lim((ESC[i].fin - t) / 0.14);
    s.style.opacity = sale(ko) * sal;
    s.style.transform = 'translateY(' + ((1 - sale(ko)) * 80 + Math.sin(t * 1.6) * 6) + 'px) scale(' + (0.7 + 0.3 * rebota(ko)) + ') rotate(' + ((1 - sale(ko)) * 6 + Math.sin(t * 1.2) * 0.8) + 'deg)';
    for (const b of s.querySelectorAll('[data-crece]')) b.style.height = (+b.dataset.crece * 100 * sale(lim((loc - 0.3) / 0.5))) + '%';
    for (const g of s.querySelectorAll('[data-gira]')) g.setAttribute('transform', 'rotate(' + (loc * 360 * +g.dataset.gira) + ' 100 100)');
    for (const z of s.querySelectorAll('[data-traza]')) z.setAttribute('stroke-dashoffset', 1 - sale(lim((loc - +z.dataset.traza) / 0.5)));
    for (const z of s.querySelectorAll('[data-sello]')) { const kk = lim((loc - +z.dataset.sello) / 0.2); z.style.opacity = kk; z.style.transform = 'rotate(-8deg) scale(' + (1.6 - 0.6 * sale(kk)) + ')'; }
    for (const z of s.querySelectorAll('[data-hasta]')) z.style.opacity = loc < +z.dataset.hasta ? 1 : 0;
    for (const z of s.querySelectorAll('[data-desde]')) { const kk = lim((loc - +z.dataset.desde) / 0.2); z.style.opacity = kk; z.style.transform = 'scale(' + (0.85 + 0.15 * rebota(kk)) + ')'; }
    for (const z of s.querySelectorAll('[data-toque]')) { const kk = lim((loc - +z.dataset.toque) / 0.35); z.style.opacity = kk > 0 && kk < 1 ? 1 - kk : 0; z.style.transform = 'scale(' + (0.5 + kk * 1.5) + ')'; }
  }
  // Subtítulos palabra a palabra
  let gi = -1; for (let i = 0; i < GRUPOS.length; i++) if (t >= GRUPOS[i].ini && t < GRUPOS[i].fin) gi = i;
  if (gi !== grupoPintado) { subs.innerHTML = gi < 0 ? '' : GRUPOS[gi].w.map((w) => '<span>' + w.w + '</span>').join(''); grupoPintado = gi; }
  if (gi >= 0) GRUPOS[gi].w.forEach((w, i) => {
    const s = subs.children[i], kk = lim((t - w.s) / 0.12);
    s.className = t >= w.s && t < w.e + 0.05 ? 'on' : t >= w.s ? 'ya' : '';
    s.style.opacity = t >= w.s ? 1 : 0.35;
    s.style.transform = 'scale(' + (t >= w.s ? 0.9 + 0.1 * rebota(kk) + (s.className === 'on' ? 0.04 : 0) : 0.9) + ')';
  });
}
pintar(0); window.LISTO = true;
</script></body></html>`;

// ---------- Sonidos (se crean una vez con ElevenLabs y se guardan en sonidos/) ----------
const SONIDOS = {
  corte: ['fast clean whoosh transition, short airy swoosh, modern, no reverb', 0.6],
  pop: ['soft bubbly pop, a card appearing on screen, clean modern UI sound', 0.5],
  ding: ['gentle bright notification ding, single soft bell, modern phone', 0.8],
  tic: ['soft clock ticking, four quick ticks, clean', 1.2],
  papel: ['short paper receipt being slid on a table, soft crisp paper sound', 0.7],
  musica: null, // musica-historia.mp3: se crea aparte con la API de música (ver generarMusica)
};
const dirSon = path.join(AQUI, 'sonidos');
async function sonido(nombre) {
  const f = path.join(dirSon, nombre + '.mp3');
  if (fs.existsSync(f)) return f;
  try {
    const [txt, seg] = SONIDOS[nombre];
    const r = await fetch('https://api.elevenlabs.io/v1/sound-generation?output_format=mp3_44100_128', {
      method: 'POST', headers: { 'xi-api-key': claveElevenLabs(), 'content-type': 'application/json' },
      body: JSON.stringify({ text: txt, duration_seconds: seg, prompt_influence: 0.6 }),
    });
    if (!r.ok) throw new Error(r.status);
    fs.mkdirSync(dirSon, { recursive: true });
    fs.writeFileSync(f, Buffer.from(await r.arrayBuffer()));
    return f;
  } catch (e) { console.error('Sin efecto', nombre, e.message); return null; }
}
// Música suave de fondo: piano y cuerdas, sin voces. Una pista para todas las historias.
async function generarMusica() {
  const f = path.join(dirSon, 'musica-historia.mp3');
  if (fs.existsSync(f)) return f;
  try {
    const r = await fetch('https://api.elevenlabs.io/v1/music?output_format=mp3_44100_128', {
      method: 'POST', headers: { 'xi-api-key': claveElevenLabs(), 'content-type': 'application/json' },
      body: JSON.stringify({ prompt: 'Soft, warm and curious storytelling background music for a short explainer. Gentle felt piano, light pizzicato strings and soft plucks, subtle brushed percussion, 90 bpm, hopeful resolution at the end. Instrumental only, no vocals, calm and unobtrusive, not like an advertisement.', music_length_ms: 32000, force_instrumental: true }),
    });
    if (!r.ok) throw new Error(r.status);
    fs.mkdirSync(dirSon, { recursive: true });
    fs.writeFileSync(f, Buffer.from(await r.arrayBuffer()));
    return f;
  } catch (e) { console.error('Sin música', e.message); return null; }
}

fs.mkdirSync(SALIDA, { recursive: true });
const tmpDir = path.join(os.tmpdir(), 'nexa-historia-' + h.slug);
fs.rmSync(tmpDir, { recursive: true, force: true }); fs.mkdirSync(tmpDir, { recursive: true });
const htmlPath = path.join(tmpDir, 'historia.html');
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
const cdp = (method, params = {}) => new Promise((res, rej) => { const k = ++id; pend.set(k, (m) => (m.error ? rej(new Error(method + ': ' + m.error.message)) : res(m.result))); ws.send(JSON.stringify({ id: k, method, params })); });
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

const fallo = await evalua('(() => { try { pintar(1); return ""; } catch (e) { return String(e && e.stack || e); } })()');
if (fallo) { console.error('Error en la página:', fallo); }
if (fotos) {
  console.log('Escenas:', escenas.map((e) => `${e.k} ${e.ini.toFixed(2)}-${e.fin.toFixed(2)}`).join(' · '), `· total ${DURACION.toFixed(1)} s`);
  for (const f of fotos) { const out = path.join(SALIDA, `${h.slug}-foto-${f}.png`); await captura(f, out, 'png'); console.log(out); }
} else {
  const marcos = path.join(tmpDir, 'f'); fs.mkdirSync(marcos);
  const total = Math.round(DURACION * FPS);
  for (let f = 0; f < total; f++) await captura(+(f / FPS).toFixed(4), path.join(marcos, String(f).padStart(5, '0') + '.jpg'));
  await evalua(`document.getElementById('subs').style.visibility = 'hidden'`);
  await captura(Math.min(escenas[0].fin - 0.15, 1.2), path.join(SALIDA, `${h.slug}.jpg`));
  const mp4 = path.join(SALIDA, `${h.slug}.mp4`);

  // Audio: voz + música suave (baja y que se aparta cuando habla Lydia) + efectos
  const musica = await generarMusica();
  const entradas = ['-f', 'lavfi', '-t', String(DURACION), '-i', 'anullsrc=r=44100:cl=stereo'];
  const partes = ['[1:a]anull[base]'], mezclaA = ['[base]'];
  let ni = 2;
  const pon = (fichero, seg, vol, etq) => {
    const ms = Math.max(0, Math.round(seg * 1000));
    entradas.push('-i', fichero);
    partes.push(`[${ni}:a]aresample=44100,aformat=channel_layouts=stereo,volume=${vol},adelay=${ms}|${ms}[${etq}]`);
    mezclaA.push(`[${etq}]`); ni++;
  };
  // Voz (dividida: una copia a la mezcla y otra para apartar la música)
  entradas.push('-i', mp3);
  const ms0 = Math.round(VOZ_INI * 1000);
  partes.push(`[${ni}:a]aresample=44100,aformat=channel_layouts=stereo,adelay=${ms0}|${ms0},asplit=2[voz][clave]`);
  mezclaA.push('[voz]'); ni++;
  if (musica) {
    entradas.push('-i', musica);
    partes.push(`[${ni}:a]aresample=44100,aformat=channel_layouts=stereo,atrim=0:${DURACION.toFixed(2)},volume=1.0,afade=t=in:st=0:d=0.4,afade=t=out:st=${(DURACION - 1.0).toFixed(2)}:d=1.0[mus0]`);
    partes.push(`[mus0][clave]sidechaincompress=threshold=0.05:ratio=3:attack=30:release=500[mus]`);
    mezclaA.push('[mus]'); ni++;
  } else partes.push('[clave]anullsink');
  const sCorte = await sonido('corte');
  if (sCorte) escenas.slice(1).forEach((e, i) => pon(sCorte, e.ini - 0.12, 0.3, `c${i}`));
  for (const e of escenas) if (e.sonido) { const f = await sonido(e.sonido); if (f) pon(f, e.ini + 0.15, 0.5, `s${e.k}`); }
  const grafo = `${partes.join(';')};${mezclaA.join('')}amix=inputs=${mezclaA.length}:duration=first:normalize=0,loudnorm=I=-14:TP=-1.5:LRA=11[a]`;
  execFileSync('ffmpeg', ['-y', '-loglevel', 'error', '-framerate', String(FPS), '-i', path.join(marcos, '%05d.jpg'), ...entradas,
    '-filter_complex', grafo, '-map', '0:v', '-map', '[a]', '-t', String(DURACION), '-c:v', 'libx264', '-preset', 'slow', '-crf', '24', '-pix_fmt', 'yuv420p',
    '-r', String(FPS), '-c:a', 'aac', '-b:a', '160k', '-movflags', '+faststart', mp4], { stdio: 'inherit' });
  console.log(`${mp4} (${DURACION.toFixed(1)} s)`);
}
ws.close();
await new Promise((r) => { chrome.once('exit', r); chrome.kill(); setTimeout(r, 5000); });
try { fs.rmSync(tmpDir, { recursive: true, force: true, maxRetries: 5, retryDelay: 300 }); } catch { /* temporal */ }
