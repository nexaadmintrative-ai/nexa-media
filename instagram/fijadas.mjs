// Las tres publicaciones fijadas del perfil: UNA panorámica partida en tres piezas de 1080x1350,
// que en la cuadrícula del perfil se leen seguidas: 1) el ruido de novedades → 2) el embudo de Nexa
// (sector, tamaño, zona, objetivos) → 3) el paso a paso para aplicarlas.
// Fondo claro a propósito: el resto del perfil es marino, así se ve que las tres van juntas.
//
// La cuadrícula enseña cada post recortado a 3:4 (1012 px de ancho del centro: quita 34 px por lado).
// Para que el dibujo cuadre ahí, las piezas se cortan cada 1012 px (no cada 1080) y se solapan
// 68 px: lo visible de una pieza empieza justo donde acaba lo visible de la anterior.
// Uso: node instagram/fijadas.mjs  →  instagram/perfil/fijada-1.jpg, -2.jpg, -3.jpg (+ fijadas-panoramica.jpg)
import { execFileSync } from 'node:child_process';
import { mkdirSync, writeFileSync, rmSync } from 'node:fs';
import { join, dirname } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';
import { CHROME, CHROME_EXTRA } from './entorno.mjs';

const aqui = dirname(fileURLToPath(import.meta.url));
const sal = join(aqui, 'perfil');
const tmp = join(aqui, '.tmp');
mkdirSync(sal, { recursive: true });
mkdirSync(tmp, { recursive: true });

// Colores pensados para fondo claro
const C = { ia: '#2f80ed', seg: '#e5533d', ayu: '#12a150', azul: '#1d64d8', marino: '#0b1b2e', cielo: '#7dd3fc' };
const PASO = 1012; // ancho visible de cada pieza en la cuadrícula
const OFF = [0, PASO, PASO * 2]; // dónde empieza cada pieza en la panorámica
const W = PASO * 2 + 1080, H = 1350, CY = 830; // CY: eje horizontal del recorrido

// Embudo tumbado: boca ancha en la pieza 1 y salida estrecha al final de la pieza 2
const E = { x0: 880, x1: OFF[1] + 1000, h0: 620, h1: 140 };
const alto = (x) => E.h0 - ((E.h0 - E.h1) * (x - E.x0)) / (E.x1 - E.x0);
const FILTROS = [[145, 'Tu sector'], [340, 'Tu tamaño'], [560, 'Tu zona'], [780, 'Tus objetivos']].map(([x, t]) => [OFF[1] + x, t]);
const xSalida = OFF[1] + 910;
const xTarjeta = OFF[2] + 90;

// Número pseudoaleatorio con semilla: la imagen sale siempre igual
let semilla = 7;
const azar = () => ((semilla = (semilla * 16807) % 2147483647) / 2147483647);

// Puntos (novedades) dentro del embudo: cada filtro deja pasar menos
const colores = [C.ia, C.seg, C.ayu];
const tramos = [[930, FILTROS[0][0] - 25, 14], ...FILTROS.slice(0, 3).map(([x], k) => [x + 20, FILTROS[k + 1][0] - 20, [8, 5, 3][k]])];
const puntos = [];
for (const [desde, hasta, n] of tramos) {
  for (let k = 0; k < n; k++) {
    const x = desde + azar() * (hasta - desde);
    puntos.push([x, CY + (azar() - 0.5) * alto(x) * 0.78, colores[k % 3], 7 + azar() * 5]);
  }
}
const salida = [[xSalida, CY - 34, C.ia], [xSalida, CY, C.seg], [xSalida, CY + 34, C.ayu]];

const poli = `${E.x0},${CY - E.h0 / 2} ${E.x1},${CY - E.h1 / 2} ${E.x1},${CY + E.h1 / 2} ${E.x0},${CY + E.h0 / 2}`;
const svg = `<svg class="capa-svg" width="${W}" height="${H}" viewBox="0 0 ${W} ${H}">
<defs>
  <linearGradient id="ge" x1="0" x2="1"><stop offset="0" stop-color="${C.azul}" stop-opacity=".05"/><stop offset="1" stop-color="${C.azul}" stop-opacity=".20"/></linearGradient>
  <linearGradient id="gf" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${C.azul}" stop-opacity=".3"/><stop offset=".5" stop-color="${C.azul}"/><stop offset="1" stop-color="${C.azul}" stop-opacity=".3"/></linearGradient>
  <clipPath id="ce"><polygon points="${poli}"/></clipPath>
  <filter id="brillo"><feGaussianBlur stdDeviation="6"/></filter>
</defs>
<polygon points="${poli}" fill="url(#ge)" stroke="${C.azul}" stroke-opacity=".6" stroke-width="3"/>
<g clip-path="url(#ce)">${FILTROS.map(([x]) => `<rect x="${x - 6}" y="0" width="12" height="${H}" fill="url(#gf)" opacity=".85"/>`).join('')}</g>
${puntos.map(([x, y, c, r]) => `<circle cx="${x.toFixed(0)}" cy="${y.toFixed(0)}" r="${r.toFixed(1)}" fill="${c}" opacity=".8"/>`).join('')}
${salida.map(([x, y, c]) => `<circle cx="${x}" cy="${y}" r="20" fill="${c}" opacity=".3" filter="url(#brillo)"/><circle cx="${x}" cy="${y}" r="12" fill="${c}"/>`).join('')}
<line x1="${E.x1}" y1="${CY}" x2="${xTarjeta}" y2="${CY}" stroke="${C.azul}" stroke-width="4" stroke-dasharray="2 14" stroke-linecap="round"/>
<circle cx="${xTarjeta}" cy="${CY}" r="9" fill="${C.azul}"/>
</svg>`;

// Pieza 1: las novedades, con posición fija [x, y, texto, color, tenue]
const nube = [
  [80, 462, 'Nuevo modelo de IA', C.ia], [520, 462, 'Estafa del falso proveedor', C.seg],
  [150, 542, 'Skills para agentes', C.ia, 1], [580, 542, 'Ayuda a la digitalización', C.ayu],
  [60, 622, 'Phishing por SMS', C.seg], [440, 622, 'IA que responde el WhatsApp', C.ia],
  [190, 702, 'Cambio en la cuota de autónomos', C.ayu, 1],
  [70, 782, 'Ciberataque a pymes', C.seg], [510, 782, 'Agentes que compran solos', C.ia],
  [130, 862, 'Voz clonada con IA', C.seg], [530, 862, 'Nueva subvención', C.ayu, 1],
  [60, 942, 'Facturas con IA', C.ia, 1], [400, 942, 'Contraseñas filtradas', C.seg],
  [150, 1022, 'Plazo que vence este mes', C.ayu], [600, 1022, 'Fraude con Bizum', C.seg, 1],
];
const giro = [-3, 2, -2, 3, -4, 2, -1, 3, -2, 4, -3, 2, -2, 3, -3];

const css = `
@import url('https://fonts.googleapis.com/css2?family=Archivo+Black&family=Inter:wght@400;500;700;800&display=swap');
*{margin:0;padding:0;box-sizing:border-box}
body{width:${W}px;height:${H}px;font-family:Inter,sans-serif;overflow:hidden;color:${C.marino};position:relative;background:linear-gradient(90deg,#eef5fd,#dfeafb 50%,#e9f3ff)}
.fondo{position:absolute;inset:0;background:
  radial-gradient(900px 700px at 0% 100%,${C.cielo}40,transparent 60%),
  radial-gradient(1100px 600px at ${OFF[1] + 500}px 830px,#ffffffb0,transparent 65%),
  radial-gradient(900px 700px at 100% 0%,${C.cielo}4d,transparent 60%)}
.fondo:after{content:'';position:absolute;inset:0;background-image:radial-gradient(#0b1b2e14 2px,transparent 2px);background-size:36px 36px}
.capa-svg{position:absolute;left:0;top:0}
.pieza{position:absolute;top:0;width:1080px;height:${H}px}
.cab{position:absolute;top:72px;left:88px}
.marca{display:flex;align-items:center;gap:14px;font-family:'Archivo Black';font-size:38px;letter-spacing:-1px}
.marca i{width:22px;height:22px;border-radius:50%;background:${C.azul}}
.tit{position:absolute;top:180px;left:88px;right:60px}
.etq{font-weight:800;font-size:28px;letter-spacing:4px;text-transform:uppercase;color:${C.azul}}
h1{font-family:'Archivo Black';font-size:88px;line-height:.98;letter-spacing:-2px;margin-top:22px}
.res{color:${C.azul}}
.bajo{position:absolute;left:88px;right:88px;top:1118px;font-family:'Archivo Black';font-size:44px;line-height:1.12;letter-spacing:-.5px}
.ch{position:absolute;display:inline-flex;align-items:center;gap:12px;font-weight:700;font-size:26px;background:#fff;border:1px solid #d3deeb;border-radius:999px;padding:12px 22px;white-space:nowrap;box-shadow:0 14px 30px -18px #0b1b2e66}
.ch i{width:14px;height:14px;border-radius:50%}
.ch.t{opacity:.55;font-size:23px}
.filtro{position:absolute;transform:translateX(-50%);font-weight:800;font-size:28px;background:#fff;border:2px solid ${C.azul};color:${C.azul};padding:10px 22px;border-radius:999px;white-space:nowrap;box-shadow:0 10px 24px -14px #1d64d880}
.solo{position:absolute;transform:translateX(-50%);font-weight:800;font-size:26px;color:#fff;background:${C.azul};padding:10px 20px;border-radius:999px;white-space:nowrap}
.tarjeta{position:absolute;left:90px;right:90px;top:480px;background:#fff;color:${C.marino};border:1px solid #d3deeb;border-radius:36px;padding:34px 40px 22px;box-shadow:0 2px 4px #0b1b2e0d,0 40px 80px -30px #0b1b2e66}
.tarjeta .s{display:flex;justify-content:space-between;align-items:center;font-size:23px;font-weight:800;letter-spacing:2px;text-transform:uppercase;color:${C.azul}}
.tarjeta .s em{font-style:normal;letter-spacing:0;background:#ecfdf3;color:#067647;padding:8px 16px;border-radius:999px}
.tarjeta h3{font-family:'Archivo Black';font-size:42px;line-height:1.08;margin-top:16px;letter-spacing:-.5px}
.meta{display:flex;gap:12px;margin-top:18px}
.meta span{font-size:23px;font-weight:700;background:#f3f6fa;border-radius:12px;padding:9px 15px;color:#40526a}
.pasos{margin-top:24px}
.p{display:flex;gap:22px;position:relative;padding-bottom:16px}
.p:not(:last-child):before{content:'';position:absolute;left:27px;top:58px;bottom:0;width:3px;background:#dce4ee}
.p b{width:56px;height:56px;border-radius:50%;flex:none;display:flex;align-items:center;justify-content:center;font-family:'Archivo Black';font-size:27px;color:#fff;background:${C.azul}}
.p.ok b{background:#067647}
.p strong{display:block;font-size:30px;line-height:1.2;padding-top:2px}
.p span{display:block;font-size:24px;color:#5b6b80;margin-top:3px;line-height:1.3}
.enl{position:absolute;left:92px;top:1236px;font-size:30px;font-weight:800;color:${C.azul}}
.boton{position:absolute;left:88px;top:1132px;background:${C.azul};color:#fff;font-weight:800;font-size:32px;padding:22px 36px;border-radius:999px;box-shadow:0 16px 30px -16px #1d64d8}
`;

const cab = `<div class="cab"><div class="marca"><i></i>nexa</div></div>`;

const html = `<!doctype html><html><head><meta charset="utf-8"><style>${css}</style></head><body>
<div class="fondo"></div>
${svg}
<div class="pieza" style="left:${OFF[0]}px">${cab}
  <div class="tit"><div class="etq">Cada semana</div><h1>Salen cientos de<br><span class="res">novedades.</span></h1></div>
  ${nube.map(([x, y, t, c, tenue], k) => `<span class="ch${tenue ? ' t' : ''}" style="left:${x}px;top:${y}px;transform:rotate(${giro[k]}deg)"><i style="background:${c}"></i>${t}</span>`).join('')}
  <div class="bajo">¿Cuáles afectan de verdad<br><span class="res">a tu negocio?</span></div>
</div>
<div class="pieza" style="left:${OFF[1]}px">${cab}
  <div class="tit"><div class="etq">Nexa hace el trabajo</div><h1>Las filtramos<br><span class="res">por ti.</span></h1></div>
  ${FILTROS.map(([x, t]) => `<span class="filtro" style="left:${x - OFF[1]}px;top:${CY - alto(x) / 2 - 78}px">${t}</span>`).join('')}
  <span class="solo" style="left:${xSalida - OFF[1]}px;top:${CY + 90}px">3 avisos</span>
  <div class="bajo">Solo te llega lo que<br><span class="res">afecta a tu negocio.</span></div>
</div>
<div class="pieza" style="left:${OFF[2]}px">${cab}
  <div class="tit"><div class="etq">Y lo más importante</div><h1>Te decimos cómo<br><span class="res">aplicarlas.</span></h1></div>
  <div class="tarjeta"><div class="s"><span>Inteligencia artificial</span><em>Te afecta</em></div>
    <h3>Responde las reseñas de Google con IA</h3>
    <div class="meta"><span>10 minutos</span><span>Gratis</span><span>Sin conocimientos</span></div>
    <div class="pasos">
      <div class="p"><b>1</b><div><strong>Qué ha cambiado</strong><span>Explicado en un minuto, sin tecnicismos.</span></div></div>
      <div class="p"><b>2</b><div><strong>Por qué le importa a tu negocio</strong><span>Más reseñas respondidas, mejor posición.</span></div></div>
      <div class="p"><b>3</b><div><strong>Cómo ponerlo en marcha</strong><span>Los pasos exactos, uno detrás de otro.</span></div></div>
      <div class="p ok"><b>✓</b><div><strong>Hecho</strong><span>Aplicado hoy, no «algún día».</span></div></div>
    </div></div>
  <div class="boton">Sé fundador antes de que se acabe 2026</div><div class="enl">Enlace en la biografía →</div>
</div>
</body></html>`;

const f = join(tmp, 'fijadas.html');
const png = join(tmp, 'fijadas.png');
writeFileSync(f, html);
execFileSync(CHROME, [...CHROME_EXTRA, '--headless=new', '--disable-gpu', '--hide-scrollbars', '--virtual-time-budget=5000', `--screenshot=${png}`, `--window-size=${W},${H}`, pathToFileURL(f).href], { stdio: 'ignore' });
execFileSync('ffmpeg', ['-y', '-loglevel', 'error', '-i', png, '-q:v', '2', join(sal, 'fijadas-panoramica.jpg')]);
for (const n of [1, 2, 3]) {
  execFileSync('ffmpeg', ['-y', '-loglevel', 'error', '-i', png, '-vf', `crop=1080:${H}:${OFF[n - 1]}:0`, '-q:v', '2', join(sal, `fijada-${n}.jpg`)]);
}
// Vista previa de cómo queda en la cuadrícula (recorte 3:4 de cada pieza, con la separación de Instagram)
execFileSync('ffmpeg', ['-y', '-loglevel', 'error', '-i', png, '-filter_complex',
  [0, 1, 2].map((k) => `[0]crop=${PASO}:${H}:${OFF[k] + 34}:0,pad=${PASO + 6}:${H}:0:0:white[p${k}]`).join(';') + ';[p0][p1][p2]hstack=3',
  '-q:v', '3', join(sal, 'fijadas-cuadricula.jpg')]);
console.log('fijada-1.jpg, fijada-2.jpg, fijada-3.jpg, fijadas-cuadricula.jpg');
rmSync(tmp, { recursive: true, force: true });
