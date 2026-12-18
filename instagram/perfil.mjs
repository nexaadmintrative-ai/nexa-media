// Foto de perfil y portadas de historias destacadas (1080x1080 y 1080x1920)
// Uso: node instagram/perfil.mjs  →  instagram/perfil/*.jpg
import { execFileSync } from 'node:child_process';
import { mkdirSync, writeFileSync, rmSync } from 'node:fs';
import { join, dirname } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';

const aqui = dirname(fileURLToPath(import.meta.url));
const sal = join(aqui, 'perfil');
const tmp = join(aqui, '.tmp');
import { CHROME, CHROME_EXTRA } from './entorno.mjs';
mkdirSync(sal, { recursive: true });
mkdirSync(tmp, { recursive: true });

const fuente = `@import url('https://fonts.googleapis.com/css2?family=Archivo+Black&family=Inter:wght@700&display=swap');*{margin:0;padding:0;box-sizing:border-box}`;
const ICONOS = {
  chispa: '<path d="M12 2l2.2 6.6L21 11l-6.8 2.4L12 20l-2.2-6.6L3 11l6.8-2.4z"/><path d="M19 2v4M17 4h4"/>',
  escudo: '<path d="M12 2l8 3v6c0 5-3.4 9.4-8 11-4.6-1.6-8-6-8-11V5z"/><path d="M8.5 12l2.5 2.5 4.5-5"/>',
  euro: '<circle cx="12" cy="12" r="10"/><path d="M15.5 8.5a4.5 4.5 0 1 0 0 7M6.5 10.5h6M6.5 13.5h6"/>',
  campana: '<path d="M6 8a6 6 0 1 1 12 0c0 7 3 9 3 9H3s3-2 3-9"/><path d="M10 21a2 2 0 0 0 4 0"/>',
};

const piezas = [
  {
    nombre: 'foto-perfil', w: 1080, h: 1080,
    html: `<body style="width:1080px;height:1080px;background:radial-gradient(700px 700px at 70% 20%,#1d64d8 0%,#0b1b2e 70%);display:flex;align-items:center;justify-content:center;font-family:'Archivo Black'">
      <div style="display:flex;align-items:center;gap:36px;color:#fff;font-size:250px;letter-spacing:-8px"><i style="width:120px;height:120px;border-radius:50%;background:#7dd3fc;box-shadow:0 0 120px #7dd3fc"></i>nexa</div></body>`,
  },
  ...[
    ['destacada-ia', 'chispa', '#7dd3fc', 'IA'],
    ['destacada-seguridad', 'escudo', '#ff9b8a', 'Seguridad'],
    ['destacada-ayudas', 'euro', '#6ee7a8', 'Ayudas'],
    ['destacada-como-funciona', 'campana', '#7dd3fc', 'Cómo funciona'],
  ].map(([nombre, ic, color, texto]) => ({
    nombre, w: 1080, h: 1920,
    // El icono queda en el círculo central que recorta Instagram
    html: `<body style="width:1080px;height:1920px;background:#0b1b2e;display:flex;align-items:center;justify-content:center">
      <div style="width:620px;height:620px;border-radius:50%;background:radial-gradient(circle at 50% 30%,${color}33,#13263d 70%);border:6px solid ${color}88;display:flex;align-items:center;justify-content:center">
      <svg width="300" height="300" viewBox="0 0 24 24" fill="none" stroke="${color}" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round">${ICONOS[ic]}</svg></div>
      <!-- ${texto} --></body>`,
  })),
];

for (const p of piezas) {
  const html = join(tmp, `${p.nombre}.html`);
  const png = join(tmp, `${p.nombre}.png`);
  writeFileSync(html, `<!doctype html><html><head><meta charset="utf-8"><style>${fuente}</style></head>${p.html}</html>`);
  execFileSync(CHROME, [...CHROME_EXTRA, '--headless=new', '--disable-gpu', '--hide-scrollbars', '--virtual-time-budget=4000', `--screenshot=${png}`, `--window-size=${p.w},${p.h}`, pathToFileURL(html).href], { stdio: 'ignore' });
  execFileSync('ffmpeg', ['-y', '-loglevel', 'error', '-i', png, '-q:v', '2', join(sal, `${p.nombre}.jpg`)]);
  console.log(p.nombre);
}
rmSync(tmp, { recursive: true, force: true });
