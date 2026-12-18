// Genera los carruseles de Instagram (1080x1350, JPEG) a partir de carruseles.mjs
// Uso: node instagram/generar.mjs [slug]
// Salida: instagram/ig/<slug>/1.jpg, 2.jpg...
// Cada carrusel tiene un «pilar» (ia, seguridad, ayudas, nexa) que fija el color de acento,
// para que la cuadrícula del perfil tenga ritmo y se reconozca el tema de un vistazo.
import { execFileSync } from 'node:child_process';
import { mkdirSync, writeFileSync, rmSync } from 'node:fs';
import { join, dirname } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';
import { carruseles } from './carruseles.mjs';
import { CHROME, CHROME_EXTRA } from './entorno.mjs';

const aqui = dirname(fileURLToPath(import.meta.url));
const tmp = join(aqui, '.tmp');

// Color claro (sobre marino) y oscuro (sobre fondo claro) de cada pilar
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
const icono = (n, tam, color, grosor = 1.6) =>
  `<svg width="${tam}" height="${tam}" viewBox="0 0 24 24" fill="none" stroke="${color}" stroke-width="${grosor}" stroke-linecap="round" stroke-linejoin="round">${ICONOS[n]}</svg>`;

const css = (p) => `
@import url('https://fonts.googleapis.com/css2?family=Archivo+Black&family=Inter:wght@400;500;700;800&display=swap');
*{margin:0;padding:0;box-sizing:border-box}
body{width:1080px;height:1350px;font-family:Inter,sans-serif;overflow:hidden}
.d{width:1080px;height:1350px;padding:190px 88px 210px;position:relative;display:flex;flex-direction:column;justify-content:center;overflow:hidden}
.oscuro{background:#0b1b2e;color:#fff}
.oscuro:before{content:'';position:absolute;inset:0;background:
  radial-gradient(900px 700px at 100% 0%, ${p.claro}33, transparent 60%),
  radial-gradient(700px 600px at 0% 100%, #1d64d822, transparent 60%);}
.oscuro:after{content:'';position:absolute;inset:0;background-image:linear-gradient(#ffffff08 1px,transparent 1px),linear-gradient(90deg,#ffffff08 1px,transparent 1px);background-size:72px 72px}
.claro{background:#f3f6fa;color:#0b1b2e}
.claro:after{content:'';position:absolute;inset:0;background-image:radial-gradient(#0b1b2e14 2px,transparent 2px);background-size:36px 36px;pointer-events:none}
.d > *{position:relative;z-index:2}
.cab{position:absolute;top:72px;left:88px;right:88px;display:flex;justify-content:space-between;align-items:center;z-index:3}
.marca{display:flex;align-items:center;gap:14px;font-family:'Archivo Black';font-size:38px;letter-spacing:-1px}
.marca i{width:22px;height:22px;border-radius:50%;background:${p.claro};box-shadow:0 0 24px ${p.claro}}
.claro .marca i{background:${p.oscuro};box-shadow:none}
.chip{display:flex;align-items:center;gap:12px;font-weight:700;font-size:26px;padding:14px 24px;border-radius:999px;border:2px solid ${p.claro}66;color:${p.claro}}
.claro .chip{border-color:${p.oscuro}44;color:${p.oscuro};background:#fff}
.etq{font-weight:800;font-size:28px;letter-spacing:4px;text-transform:uppercase;color:${p.oscuro}}
.oscuro .etq{color:${p.claro}}
h1{font-family:'Archivo Black';font-size:112px;line-height:.98;letter-spacing:-2px;margin-top:32px}
h2{font-family:'Archivo Black';font-size:74px;line-height:1.04;letter-spacing:-1px;margin-top:24px}
.res{color:${p.claro}}
.claro .res{color:${p.oscuro}}
p{font-size:40px;line-height:1.42;margin-top:36px;opacity:.85}
.fondo-icono{position:absolute;right:-120px;bottom:120px;opacity:.10;z-index:1}
.pie{position:absolute;left:88px;right:88px;bottom:72px;display:flex;justify-content:space-between;align-items:center;font-size:26px;font-weight:700;z-index:3}
.pie .u{opacity:.55}
.prog{display:flex;gap:8px}
.prog b{width:34px;height:8px;border-radius:4px;background:currentColor;opacity:.18}
.prog b.on{opacity:1;background:${p.claro}}
.claro .prog b.on{background:${p.oscuro}}
.desliza{display:inline-flex;align-items:center;gap:16px;margin-top:64px;font-size:34px;font-weight:800;color:#0b1b2e;background:${p.claro};padding:22px 34px;border-radius:999px;align-self:flex-start}
.num{width:132px;height:132px;border-radius:36px;display:flex;align-items:center;justify-content:center;font-family:'Archivo Black';font-size:72px;color:#fff;background:${p.oscuro};box-shadow:0 18px 40px -12px ${p.oscuro}88}
.tarjeta{margin-top:44px;background:#fff;border:1px solid #dce4ee;border-radius:32px;padding:48px;box-shadow:0 2px 4px #0b1b2e0d,0 24px 48px -16px #0b1b2e26}
.tarjeta p{margin-top:0;font-size:38px}
.oscuro .tarjeta{background:#13263d;border-color:#ffffff14;box-shadow:none}
.barras{margin-top:60px;display:flex;flex-direction:column;gap:44px}
.barra .t{font-size:34px;font-weight:700;display:flex;justify-content:space-between;align-items:baseline}
.barra .t strong{font-family:'Archivo Black';font-size:54px;color:${p.oscuro}}
.barra .f{height:30px;background:#dce4ee;border-radius:15px;margin-top:14px;overflow:hidden}
.barra .r{height:100%;background:linear-gradient(90deg,${p.oscuro},${p.claro});border-radius:15px}
.barra.dest .t span{color:${p.oscuro}}
.fuente{position:absolute;left:88px;right:88px;bottom:140px;font-size:25px;opacity:.55;z-index:3}
ul{margin-top:44px;list-style:none;display:flex;flex-direction:column;gap:22px}
li{font-size:38px;line-height:1.35;background:#fff;border:1px solid #dce4ee;border-radius:24px;padding:30px 36px 30px 100px;position:relative;box-shadow:0 12px 30px -18px #0b1b2e40}
li:before{content:'';position:absolute;left:36px;top:38px;width:34px;height:34px;border-radius:10px;background:${p.oscuro}}
li:after{content:'';position:absolute;left:47px;top:45px;width:10px;height:17px;border:solid #fff;border-width:0 4px 4px 0;transform:rotate(45deg)}
.oscuro li{background:#13263d;border-color:#ffffff14;box-shadow:none}
.oscuro li:before{background:${p.claro}}
.oscuro li:after{border-color:#0b1b2e}
.aviso{margin-top:56px;background:#fff;color:#0b1b2e;border-radius:32px;padding:40px 44px;box-shadow:0 40px 80px -30px #000c}
.aviso .s{display:flex;justify-content:space-between;align-items:center;font-size:24px;font-weight:800;letter-spacing:2px;text-transform:uppercase;color:${p.oscuro}}
.aviso .s em{font-style:normal;background:#ecfdf3;color:#067647;padding:8px 16px;border-radius:999px;letter-spacing:0}
.aviso h3{font-family:'Archivo Black';font-size:44px;line-height:1.12;margin-top:20px}
.aviso .b{margin-top:28px;display:inline-block;background:#1d64d8;color:#fff;font-weight:800;font-size:30px;padding:18px 30px;border-radius:14px}
.boton{margin-top:48px;align-self:flex-start;background:${p.claro};color:#0b1b2e;font-weight:800;font-size:38px;padding:26px 42px;border-radius:999px}
`;

function diapo(d, i, total, p) {
  const tema = d.tema || (['portada', 'cta'].includes(d.tipo) ? 'oscuro' : 'claro');
  const colorIcono = tema === 'oscuro' ? p.claro : p.oscuro;
  let dentro = '';
  if (d.tipo === 'portada') {
    dentro = `<div class="fondo-icono">${icono(p.icono, 620, p.claro, 1.2)}</div><div class="etq">${d.etq || ''}</div><h1>${d.titulo}</h1>${d.texto ? `<p>${d.texto}</p>` : ''}<div class="desliza">${d.desliza || 'Desliza'} ${'→'}</div>`;
  } else if (d.tipo === 'barras') {
    dentro = `<div class="etq">${d.etq || ''}</div><h2>${d.titulo}</h2><div class="barras">${d.barras
      .map((b) => `<div class="barra${b.dest ? ' dest' : ''}"><div class="t"><span>${b.n}</span><strong>${(d.unidad === '€' ? b.v.toFixed(2) : String(b.v)).replace('.', ',')} ${d.unidad || '%'}</strong></div><div class="f"><div class="r" style="width:${(b.v / (d.max || 100)) * 100}%"></div></div></div>`)
      .join('')}</div>`;
  } else if (d.tipo === 'punto') {
    dentro = `${d.num ? `<div class="num">${d.num}</div>` : `<div class="etq">${d.etq || ''}</div>`}<h2>${d.titulo}</h2>${d.texto ? `<div class="tarjeta"><p>${d.texto}</p></div>` : ''}`;
  } else if (d.tipo === 'lista') {
    dentro = `<div class="etq">${d.etq || ''}</div><h2>${d.titulo}</h2><ul>${d.items.map((x) => `<li>${x}</li>`).join('')}</ul>`;
  } else if (d.tipo === 'cta') {
    const av = d.aviso || { seccion: p.nombre, nota: 'Aplica a tu negocio', titulo: 'Novedad de esta semana para tu sector', boton: 'Ver el paso a paso' };
    dentro = `<div class="etq">${d.etq || 'Nexa'}</div><h2>${d.titulo}</h2>${d.texto ? `<p>${d.texto}</p>` : ''}<div class="aviso"><div class="s"><span>${av.seccion}</span><em>${av.nota}</em></div><h3>${av.titulo}</h3><span class="b">${av.boton}</span></div><div class="boton">${d.boton || 'Enlace en la biografía'}</div>`;
  }
  const prog = Array.from({ length: total }, (_, k) => `<b class="${k === i ? 'on' : ''}"></b>`).join('');
  return `<!doctype html><html><head><meta charset="utf-8"><style>${css(p)}</style></head><body><div class="d ${tema}">
<div class="cab"><div class="marca"><i></i>nexa</div><div class="chip">${icono(p.icono, 30, colorIcono, 2)}${p.nombre}</div></div>
${dentro}${d.fuente ? `<div class="fuente">${d.fuente}</div>` : ''}
<div class="pie"><span class="u">@nexa_app_</span><span class="prog">${prog}</span></div></div></body></html>`;
}

const solo = process.argv[2];
mkdirSync(tmp, { recursive: true });
for (const c of carruseles) {
  if (solo && c.slug !== solo) continue;
  const p = { ...PILARES[c.pilar || 'nexa'], ...(c.chip ? { nombre: c.chip } : {}) };
  const sal = join(aqui, 'ig', c.slug);
  rmSync(sal, { recursive: true, force: true });
  mkdirSync(sal, { recursive: true });
  c.diapos.forEach((d, i) => {
    const html = join(tmp, `${c.slug}-${i + 1}.html`);
    const png = join(tmp, `${c.slug}-${i + 1}.png`);
    writeFileSync(html, diapo(d, i, c.diapos.length, p));
    execFileSync(CHROME, [...CHROME_EXTRA, '--headless=new', '--disable-gpu', '--hide-scrollbars', '--virtual-time-budget=4000', `--screenshot=${png}`, '--window-size=1080,1350', pathToFileURL(html).href], { stdio: 'ignore' });
    execFileSync('ffmpeg', ['-y', '-loglevel', 'error', '-i', png, '-q:v', '2', join(sal, `${i + 1}.jpg`)]);
  });
  // Historia 1080x1920 que anuncia el post (portada + aviso de post nuevo)
  const por = c.diapos[0];
  const hist = join(tmp, `${c.slug}-historia.html`);
  const hpng = join(tmp, `${c.slug}-historia.png`);
  const html = diapo({ ...por, tipo: 'portada' }, 0, 1, p)
    .replace('width:1080px;height:1350px;font-family', 'width:1080px;height:1920px;font-family')
    .replace('.d{width:1080px;height:1350px;padding:190px 88px 210px;', '.d{width:1080px;height:1920px;padding:300px 88px 420px;')
    .replace('Desliza →', 'Nuevo post en el perfil');
  writeFileSync(hist, html);
  execFileSync(CHROME, [...CHROME_EXTRA, '--headless=new', '--disable-gpu', '--hide-scrollbars', '--virtual-time-budget=4000', `--screenshot=${hpng}`, '--window-size=1080,1920', pathToFileURL(hist).href], { stdio: 'ignore' });
  execFileSync('ffmpeg', ['-y', '-loglevel', 'error', '-i', hpng, '-q:v', '2', join(sal, 'historia.jpg')]);
  console.log(`${c.slug}: ${c.diapos.length} diapositivas + historia`);
}
rmSync(tmp, { recursive: true, force: true });
