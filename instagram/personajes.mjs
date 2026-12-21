// Personajes fijos de los Reels en formato historia, con su escenario.
// Todos son ficticios. Comparten la misma cabeza (ojos, cejas y bocas en las mismas coordenadas),
// así el generador los anima igual: respiran, parpadean y cambian de cara.
// Para usar uno en una escena: quien: 'marta' | 'javi' | 'lola' | 'carmen' (por defecto, el protagonista).

const BOCA = '#7a3326';

// Cara común: orejas, cara, mejillas, ojos, cejas, nariz y las cuatro bocas
const cara = ({ piel, oreja, nariz, cejas, pendiente }) => `
    <ellipse cx="104" cy="242" rx="17" ry="25" fill="${oreja}"/><ellipse cx="296" cy="242" rx="17" ry="25" fill="${oreja}"/>
    ${pendiente || ''}
    <ellipse cx="200" cy="232" rx="98" ry="112" fill="${piel}"/>`;
const rasgos = ({ nariz, cejas }) => `
    <circle cx="140" cy="284" r="17" fill="#ff9b8a" opacity=".33"/><circle cx="260" cy="284" r="17" fill="#ff9b8a" opacity=".33"/>
    <g class="ojoI"><ellipse cx="162" cy="248" rx="12" ry="15" fill="#0b1b2e"/><circle cx="166" cy="243" r="4" fill="#fff"/></g>
    <g class="ojoD"><ellipse cx="238" cy="248" rx="12" ry="15" fill="#0b1b2e"/><circle cx="242" cy="243" r="4" fill="#fff"/></g>
    <path class="cejaI" d="M140 214 Q162 203 184 211" stroke="${cejas}" stroke-width="9" fill="none" stroke-linecap="round"/>
    <path class="cejaD" d="M216 211 Q238 203 260 214" stroke="${cejas}" stroke-width="9" fill="none" stroke-linecap="round"/>
    <path d="M201 258 Q192 278 205 281" stroke="${nariz}" stroke-width="5" fill="none" stroke-linecap="round"/>`;
const bocas = `
    <path class="boca" data-cara="neutral" d="M180 304 Q200 318 220 304" stroke="${BOCA}" stroke-width="7" fill="none" stroke-linecap="round"/>
    <path class="boca" data-cara="contenta" d="M170 298 Q200 342 230 298 Z" fill="${BOCA}" stroke="${BOCA}" stroke-width="4" stroke-linejoin="round"/>
    <path class="boca" data-cara="preocupada" d="M178 314 Q189 302 200 309 Q211 316 222 305" stroke="${BOCA}" stroke-width="7" fill="none" stroke-linecap="round"/>
    <ellipse class="boca" data-cara="sorprendida" cx="200" cy="310" rx="15" ry="19" fill="${BOCA}"/>`;
const svg = (cuerpo, cuello, cabeza) => `<svg viewBox="0 0 400 560" width="400" height="560">
  <g class="cuerpo">${cuerpo}</g>
  <rect x="176" y="320" width="48" height="96" rx="22" fill="${cuello}"/>
  <g class="cabeza">${cabeza}</g>
</svg>`;

// ---------- Escenarios: línea fina azul sobre el fondo de la marca, con detalles en el color del pilar ----------
const linea = (dentro) => `<g stroke="#7dd3fc" stroke-width="4" opacity=".32">${dentro}</g>`;
const acento = (claro, dentro) => `<g stroke="${claro}" stroke-width="5" opacity=".55">${dentro}</g>`;
const marco = (dentro) => `<svg viewBox="0 0 1500 760" width="1500" height="760" fill="none" stroke-linecap="round" stroke-linejoin="round">${dentro}</svg>`;
const suelo = '<path d="M0 735 L1500 735"/><path d="M200 735 L120 760 M500 735 L470 760 M1000 735 L1030 760 M1300 735 L1380 760"/>';

const ESCENARIOS = {
  peluqueria: (c) => marco(linea(`
      <circle cx="750" cy="300" r="250"/><circle cx="750" cy="300" r="222"/>
      <path d="M750 550 L750 610 M700 610 L800 610"/>
      <path d="M120 250 L470 250"/>
      <rect x="150" y="160" width="46" height="90" rx="12"/><rect x="215" y="130" width="40" height="120" rx="10"/><path d="M225 130 L225 110 L245 110 L245 130"/>
      <rect x="280" y="185" width="60" height="65" rx="14"/><rect x="365" y="150" width="44" height="100" rx="20"/>
      <path d="M120 400 L470 400"/><rect x="160" y="330" width="120" height="70" rx="8"/><rect x="300" y="345" width="130" height="55" rx="8"/>
      <path d="M1180 0 L1180 120"/><path d="M1110 190 Q1180 100 1250 190 Z"/>
      ${suelo}
      <path d="M1330 735 L1300 640 L1420 640 L1390 735"/>
      <path d="M1360 640 C1300 560 1290 500 1320 450 M1360 640 C1370 560 1400 520 1440 500 M1360 640 C1340 580 1360 520 1380 470"/>`)
    + acento(c, `<circle cx="1120" cy="420" r="26"/><circle cx="1180" cy="420" r="26"/><path d="M1135 400 L1240 300 M1165 400 L1060 300"/>
      <path d="M1270 300 L1270 470"/><path d="M1270 320 L1300 320 M1270 345 L1300 345 M1270 370 L1300 370 M1270 395 L1300 395 M1270 420 L1300 420 M1270 445 L1300 445"/>`)),
  taller: (c) => marco(linea(`
      <rect x="470" y="90" width="560" height="470" rx="10"/>
      <path d="M470 150 L1030 150 M470 210 L1030 210 M470 270 L1030 270 M470 330 L1030 330 M470 390 L1030 390"/>
      <path d="M520 560 L520 735 M980 560 L980 735"/>
      <rect x="90" y="140" width="300" height="250" rx="10"/>
      <circle cx="130" cy="180" r="5"/><circle cx="190" cy="180" r="5"/><circle cx="250" cy="180" r="5"/><circle cx="310" cy="180" r="5"/><circle cx="350" cy="180" r="5"/>
      <path d="M140 210 L140 340 M120 210 L160 210"/><path d="M210 210 L210 330 M195 330 L225 330"/><path d="M290 205 a22 22 0 1 0 30 0 M305 225 L305 345"/>
      ${suelo}
      <ellipse cx="1300" cy="700" rx="110" ry="35"/><ellipse cx="1300" cy="650" rx="110" ry="35"/><ellipse cx="1300" cy="600" rx="110" ry="35"/>
      <path d="M1190 600 L1190 700 M1410 600 L1410 700"/>
      <path d="M1180 0 L1180 120"/><path d="M1110 190 Q1180 100 1250 190 Z"/>`)
    + acento(c, `<path d="M1090 330 L1250 490"/><path d="M1060 300 a34 34 0 1 1 48 48 l-14 -14 l-10 10 z"/>
      <rect x="160" y="560" width="120" height="150" rx="14"/><path d="M190 560 L190 530 L250 530 L250 560 M180 610 L260 610"/>`)),
  bar: (c) => marco(linea(`
      <path d="M430 170 L1070 170 M430 300 L1070 300"/>
      <rect x="460" y="90" width="34" height="80" rx="10"/><rect x="520" y="70" width="30" height="100" rx="10"/><path d="M528 70 L528 50 L542 50 L542 70"/>
      <rect x="580" y="100" width="40" height="70" rx="12"/><rect x="900" y="80" width="34" height="90" rx="10"/><rect x="960" y="95" width="40" height="75" rx="12"/>
      <path d="M470 300 L480 240 L520 240 L530 300 M560 300 L570 240 L610 240 L620 300 M880 300 L890 240 L930 240 L940 300 M970 300 L980 240 L1020 240 L1030 300"/>
      <rect x="90" y="250" width="250" height="210" rx="16"/><path d="M140 460 L140 500 M290 460 L290 500 M130 330 L300 330"/><circle cx="215" cy="300" r="22"/>
      <path d="M0 560 L1500 560 M0 590 L1500 590"/>
      ${suelo}
      <path d="M700 0 L700 70 M800 0 L800 90"/><path d="M660 120 Q700 60 740 120 Z M760 140 Q800 80 840 140 Z"/>
      <rect x="1150" y="140" width="260" height="320" rx="12"/><path d="M1190 210 L1370 210 M1190 260 L1330 260 M1190 310 L1350 310 M1190 360 L1300 360 M1190 410 L1340 410"/>`)
    + acento(c, `<path d="M1180 500 L1180 545 Q1180 560 1195 560 L1255 560 Q1270 560 1270 545 L1270 500 Z"/><path d="M1270 512 a16 16 0 0 1 0 32"/>
      <path d="M1205 485 q-10 -18 0 -34 q10 -16 0 -32 M1240 485 q-10 -18 0 -34 q10 -16 0 -32"/>`)),
  gestoria: (c) => marco(linea(`
      <rect x="480" y="80" width="540" height="420" rx="10"/>
      <path d="M480 130 L1020 130 M480 180 L1020 180 M480 230 L1020 230 M480 280 L1020 280 M480 330 L1020 330 M480 380 L1020 380 M480 430 L1020 430"/>
      <path d="M750 80 L750 500"/>
      <path d="M90 230 L400 230 M90 420 L400 420"/>
      <rect x="110" y="110" width="44" height="120" rx="6"/><rect x="164" y="110" width="44" height="120" rx="6"/><rect x="218" y="125" width="44" height="105" rx="6"/><rect x="290" y="100" width="44" height="130" rx="6"/>
      <rect x="110" y="300" width="44" height="120" rx="6"/><rect x="164" y="300" width="44" height="120" rx="6"/><path d="M240 420 L300 330 L340 345 L285 420"/>
      <path d="M0 600 L1500 600"/>
      ${suelo}
      <path d="M1330 600 L1300 510 L1420 510 L1390 600"/>
      <path d="M1360 510 C1300 430 1290 370 1320 320 M1360 510 C1370 430 1400 390 1440 370 M1360 510 C1340 450 1360 390 1380 340"/>`)
    + acento(c, `<rect x="1110" y="330" width="150" height="190" rx="12"/><path d="M1140 370 L1230 370 M1140 400 L1230 400 M1140 430 L1200 430"/><path d="M1145 480 L1170 500 L1215 455"/>
      <rect x="170" y="480" width="110" height="140" rx="14"/><rect x="190" y="500" width="70" height="30" rx="6"/><path d="M195 555 L205 555 M225 555 L235 555 M255 555 L255 555 M195 585 L205 585 M225 585 L235 585"/>`)),
};

export const PERSONAJES = {
  // Marta, peluquera (autónoma de servicios: peluquería, estética, comercio de barrio)
  marta: {
    nombre: 'Marta', oficio: 'peluquera', escenario: 'peluqueria',
    svg: (c) => svg(`
    <path d="M30 560 C30 445 105 402 200 402 C295 402 370 445 370 560 Z" fill="#1d64d8"/>
    <path d="M128 425 L272 425 L298 560 L102 560 Z" fill="#0f2740"/>
    <path d="M150 425 L160 402 M250 425 L240 402" stroke="#0f2740" stroke-width="14" stroke-linecap="round"/>
    <rect x="160" y="470" width="80" height="58" rx="10" fill="none" stroke="${c}" stroke-width="5"/>
    <path d="M176 470 L176 448 M192 470 L192 444 M208 470 L208 446 M224 470 L224 450" stroke="#fff" stroke-width="5" stroke-linecap="round"/>`,
    '#e3ad88', `
    <ellipse cx="200" cy="215" rx="122" ry="132" fill="#3b2417"/>
    <circle cx="200" cy="80" r="50" fill="#3b2417"/>
    ${cara({ piel: '#f3c9a6', oreja: '#e8b590', pendiente: `<circle cx="104" cy="272" r="6" fill="${c}"/><circle cx="296" cy="272" r="6" fill="${c}"/>` })}
    <path d="M100 222 C96 140 150 108 200 110 C262 110 304 150 300 224 C276 168 236 158 206 176 C176 156 130 170 100 222 Z" fill="#3b2417"/>
    ${rasgos({ nariz: '#d99a76', cejas: '#3b2417' })}${bocas}`),
  },
  // Javi, mecánico con taller propio (talleres, reformas, oficios, transporte)
  javi: {
    nombre: 'Javi', oficio: 'mecánico', escenario: 'taller',
    svg: (c) => svg(`
    <path d="M30 560 C30 440 105 400 200 400 C295 400 370 440 370 560 Z" fill="#3d5a7a"/>
    <path d="M160 402 L200 470 L240 402" fill="#2c4562"/>
    <path d="M200 470 L200 560" stroke="#2c4562" stroke-width="6"/>
    <rect x="236" y="460" width="78" height="40" rx="8" fill="#fff"/>
    <text x="275" y="488" text-anchor="middle" font-family="Archivo Black, sans-serif" font-size="22" fill="#0b1b2e">JAVI</text>
    <rect x="92" y="470" width="70" height="60" rx="8" fill="none" stroke="#2c4562" stroke-width="6"/>
    <path d="M106 470 L106 446 M126 470 L126 452" stroke="${c}" stroke-width="7" stroke-linecap="round"/>`,
    '#c98f68', `
    <ellipse cx="200" cy="200" rx="104" ry="104" fill="#2b1d14"/>
    ${cara({ piel: '#dba580', oreja: '#cf9670' })}
    <path d="M104 200 C104 122 150 98 200 98 C252 98 298 122 296 200 C282 160 250 150 200 152 C150 150 120 160 104 200 Z" fill="#2b1d14"/>
    <path d="M106 250 C108 320 146 350 200 352 C254 350 292 320 294 250 C288 300 270 326 238 336 C224 340 212 342 200 342 C188 342 176 340 162 336 C130 326 112 300 106 250 Z" fill="#2b1d14" opacity=".85"/>
    <path d="M174 290 Q200 280 226 290" stroke="#2b1d14" stroke-width="9" fill="none" stroke-linecap="round"/>
    ${rasgos({ nariz: '#b87a56', cejas: '#2b1d14' })}${bocas}`),
  },
  // Lola, dueña de un bar (hostelería, cafeterías, restaurantes, comercio)
  lola: {
    nombre: 'Lola', oficio: 'hostelera', escenario: 'bar',
    svg: (c) => svg(`
    <path d="M30 560 C30 445 105 402 200 402 C295 402 370 445 370 560 Z" fill="#f4f6f8"/>
    <path d="M165 404 L200 440 L235 404" fill="#dfe5ec"/>
    <path d="M120 440 L280 440 L300 560 L100 560 Z" fill="#14202e"/>
    <path d="M140 440 L150 404 M260 440 L250 404" stroke="#14202e" stroke-width="12" stroke-linecap="round"/>
    <path d="M300 410 C330 420 350 450 356 500 L330 506 C324 466 312 440 290 430 Z" fill="${c}"/>
    <path d="M308 428 L340 470 M320 420 L350 462" stroke="#0b1b2e" stroke-width="4" opacity=".35"/>`,
    '#b97b58', `
    <circle cx="120" cy="170" r="48" fill="#1f1a17"/><circle cx="160" cy="120" r="50" fill="#1f1a17"/><circle cx="215" cy="105" r="52" fill="#1f1a17"/>
    <circle cx="268" cy="130" r="48" fill="#1f1a17"/><circle cx="292" cy="185" r="44" fill="#1f1a17"/><circle cx="110" cy="230" r="40" fill="#1f1a17"/><circle cx="296" cy="240" r="38" fill="#1f1a17"/>
    <circle cx="118" cy="290" r="30" fill="#1f1a17"/><circle cx="286" cy="292" r="30" fill="#1f1a17"/>
    ${cara({ piel: '#cf9470', oreja: '#c28763', pendiente: `<circle cx="104" cy="286" r="16" fill="none" stroke="${c}" stroke-width="5"/><circle cx="296" cy="286" r="16" fill="none" stroke="${c}" stroke-width="5"/>` })}
    <circle cx="140" cy="160" r="30" fill="#1f1a17"/><circle cx="185" cy="146" r="30" fill="#1f1a17"/><circle cx="232" cy="148" r="30" fill="#1f1a17"/><circle cx="270" cy="168" r="26" fill="#1f1a17"/>
    ${rasgos({ nariz: '#a8694a', cejas: '#1f1a17' })}${bocas}`),
  },
  // Carmen, la gestora: explica la norma y el paso a paso (aparece en la escena de «la clave»)
  carmen: {
    nombre: 'Carmen', oficio: 'gestora', escenario: 'gestoria',
    svg: (c) => svg(`
    <path d="M30 560 C30 445 105 402 200 402 C295 402 370 445 370 560 Z" fill="#0f2740"/>
    <path d="M162 404 L200 470 L238 404 Z" fill="#7dd3fc"/>
    <path d="M150 404 L200 520 L130 560 L96 470 Z M250 404 L200 520 L270 560 L304 470 Z" fill="#16365a"/>
    <circle cx="282" cy="470" r="9" fill="${c}"/>`,
    '#e6b38f', `
    <path d="M86 240 C80 130 140 90 205 92 C275 94 322 140 314 250 L300 330 L270 300 L280 210 C250 180 200 160 140 200 L128 300 L96 330 Z" fill="#cfd4da"/>
    ${cara({ piel: '#f1c6a2', oreja: '#e4b28e', pendiente: `<circle cx="104" cy="270" r="7" fill="#fff"/><circle cx="296" cy="270" r="7" fill="#fff"/>` })}
    <path d="M100 214 C100 140 150 104 210 108 C270 112 304 150 300 214 C270 160 220 150 168 176 C140 186 116 200 100 214 Z" fill="#cfd4da"/>
    ${rasgos({ nariz: '#d19874', cejas: '#8e959e' })}
    <rect x="130" y="222" width="64" height="52" rx="18" fill="none" stroke="#0b1b2e" stroke-width="6"/>
    <rect x="206" y="222" width="64" height="52" rx="18" fill="none" stroke="#0b1b2e" stroke-width="6"/>
    <path d="M194 244 Q200 238 206 244 M130 240 L106 232 M270 240 L294 232" stroke="#0b1b2e" stroke-width="6" fill="none" stroke-linecap="round"/>
    <path d="M150 300 Q156 306 150 312 M250 300 Q244 306 250 312" stroke="#d19874" stroke-width="3" fill="none" opacity=".6"/>
    ${bocas}`),
  },
};

export const escenario = (nombre, claro) => (ESCENARIOS[nombre] || ESCENARIOS.peluqueria)(claro);
