// Contenido de los Reels. Cada dato, comprobado el día que se escribe, con su fuente.
// Campos: slug, pilar (ia | seguridad | ayudas | nexa), etq, gancho (html, <span class="res"> = color), sub,
// puntos [{ cifra, dec, unidad | num, titulo, texto, fuente, t }], cierre { titulo, aviso {seccion, nota, titulo, boton} }, caption
export const reels = [
  {
    slug: 'r01-videollamada-ceo',
    pilar: 'seguridad',
    etq: 'Caso real · INCIBE',
    gancho: 'Esta videollamada le costó <span class="res">millones</span> a una empresa.',
    sub: 'Y no hackearon nada.',
    voz: 'Esta videollamada le costó millones a una empresa. Y no hackearon nada.',
    puntos: [
      { num: '1', titulo: 'Se hicieron pasar por el director general en Teams.', texto: 'Cara y voz creíbles. Prisa y confidencialidad.', voz: 'Alguien se hizo pasar por el director general en una videollamada de Teams.' },
      { num: '2', titulo: 'Pidieron una transferencia urgente.', texto: 'Alguien de la empresa la hizo. Ahí está el fraude.', voz: 'Pidió una transferencia urgente y confidencial. Y alguien de la empresa la hizo.' },
      { num: '3', titulo: 'La regla que lo evita:', texto: 'Confirmar siempre por otro canal, llamando al número que ya tenías.', fuente: 'Fuente: INCIBE, casos reales (13-01-2026).', voz: 'La regla que lo evita es sencilla: confirma siempre por otro canal, llamando al número que ya tenías.' },
    ],
    cierre: { titulo: 'Envíaselo a quien hace los pagos.', voz: 'Envíaselo a quien hace los pagos en tu negocio. Y sigue a Nexa para no llegar tarde.', aviso: { seccion: 'Seguridad · Urgente', nota: 'Aviso al momento', titulo: 'Estafas que circulan contra negocios como el tuyo', boton: 'Qué hacer ahora' } },
    caption:
      'Una videollamada de Teams, un «director general» falso y una transferencia urgente. INCIBE recoge el caso de una empresa que perdió millones así.\n\nLa defensa no es técnica: es una regla. Ningún pago urgente sin confirmarlo por otro canal.\n\n¿En tu negocio quién aprueba los pagos? Comenta «UNO» si es una sola persona.\n\nBeta gratuita de Nexa en la biografía.\n\n#ciberseguridad #autonomos #pymes #estafas #fraude #empresas',
  },
  {
    slug: 'r02-ia-negocios-pequenos',
    pilar: 'ia',
    etq: 'Dato INE 2026',
    gancho: '4 de cada 5 negocios pequeños <span class="res">aún no usan IA.</span>',
    sub: 'Los que sí, ya te llevan ventaja.',
    puntos: [
      { cifra: 21.4, dec: 1, unidad: ' %', titulo: 'de las empresas de menos de 10 empleados usa IA.', fuente: 'Fuente: INE, primer trimestre de 2026.' },
      { cifra: 48.9, dec: 1, unidad: ' %', titulo: 'en las de 50 a 249 empleados.', texto: 'Las grandes avanzan el doble de rápido.' },
      { num: '1', titulo: 'Empieza por las reseñas.', texto: 'Pega la reseña y obtén una respuesta con tu tono en un minuto.' },
      { num: '2', titulo: 'Sigue por los presupuestos.', texto: 'Dicta en el móvil lo que has visto y conviértelo en partidas.' },
    ],
    cierre: { titulo: 'No llegues el último.', aviso: { seccion: 'IA · Tu sector', nota: 'Aplica a tu negocio', titulo: 'Lo nuevo en IA que sirve a tu negocio, con el paso a paso', boton: 'Ver el paso a paso' } },
    caption:
      'Según el INE, solo el 21,4 % de las empresas de menos de 10 empleados usa IA. En las de 50 a 249, el 48,9 %.\n\nDos formas de empezar hoy, sin conocimientos técnicos: responder reseñas y preparar presupuestos.\n\n¿Ya usas IA en tu negocio? Comenta «SÍ» o «NO».\n\nNexa te avisa de lo nuevo que sirve a tu sector. Beta gratuita en la biografía.\n\n#inteligenciaartificial #autonomos #pymes #ia #emprendedores #negocios',
  },
  {
    slug: 'r04-cuota-autonomos-2027',
    pilar: 'ayudas',
    etq: 'BOE · 16-12-2026',
    gancho: 'Tu cuota de autónomo en 2027: <span class="res">casi no cambia.</span>',
    sub: 'Pero hay un detalle que sí sube.',
    voz: 'Tu cuota de autónomo en 2027 casi no cambia. Pero algo sí sube.',
    puntos: [
      { num: '1', titulo: 'Los 15 tramos se mantienen.', texto: 'Pagarás la misma cuota que en 2026 según tus rendimientos.', fuente: 'Fuente: Real Decreto-ley 46/2026, BOE 16-12-2026.', voz: 'Los quince tramos se quedan igual que este año.' },
      { cifra: 1, dec: 0, unidad: ' %', titulo: 'de MEI: lo único que sube.', texto: 'Del 0,9 % al 1 %. Con una base de 1.500 €, son 1,50 € más al mes.', voz: 'Solo sube el MEI: un euro y medio más al mes.' },
      { cifra: 80, dec: 0, unidad: ' €', titulo: 'al mes: la tarifa plana sigue igual.', texto: 'Para quien se da de alta por primera vez.', voz: 'La tarifa plana sigue en ochenta euros al mes.' },
      { num: '!', titulo: 'Societarios: su base mínima sí sube.', texto: 'De 1.424,40 € a 1.500,33 € al mes.', voz: 'Si eres societario, tu base mínima sube a mil quinientos euros.' },
    ],
    cierre: { titulo: 'Envíaselo a tu gestor.', voz: 'Envíaselo a tu gestor y sigue a Nexa para no llegar tarde.', aviso: { seccion: 'Ayudas · Cambios', nota: 'Te afecta desde el 1-01', titulo: 'Cuotas de autónomos 2027: lo que cambia en tu recibo', boton: 'Ver qué hacer' } },
    caption:
      'Ya está en el BOE: en 2027 los autónomos pagarán la misma cuota que en 2026. Los 15 tramos se mantienen y la tarifa plana sigue en 80 € al mes.\n\nPara la mayoría, lo único que sube es el MEI, del 0,9 % al 1 %: con una base de 1.500 €, 1,50 € más al mes. Los autónomos societarios sí notan más la subida: su base mínima pasa de 1.424,40 € a 1.500,33 €.\n\nFuente: Real Decreto-ley 46/2026 (BOE de 16-12-2026). Pendiente de convalidación en el Congreso el 22-12.\n\n¿Eres autónomo societario? Comenta «SÍ» o «NO».\n\nNexa te avisa de los cambios que afectan a tu negocio. Beta gratuita, enlace en la biografía.\n\n#autonomos #pymes #cuotaautonomos #seguridadsocial #tarifaplana #emprendedores',
  },
  {
    // Prueba del formato rápido (18-12): mismos datos que r04, ya publicado. NO publicar.
    slug: 'prueba-ritmo-cuota',
    pilar: 'ayudas',
    etq: 'BOE · 16-12-2026',
    gancho: 'Tu cuota de autónomo en 2027: <span class="res">casi igual.</span>',
    voz: 'Tu cuota de autónomo en 2027 casi no cambia. Pero algo sube.',
    puntos: [
      { num: '15', titulo: 'tramos: los mismos que en 2026.', fuente: 'Fuente: Real Decreto-ley 46/2026, BOE 16-12-2026.', voz: 'Los quince tramos se quedan igual.' },
      { cifra: 1, dec: 0, unidad: ' %', titulo: 'de MEI. Antes, 0,9&nbsp;%.', voz: 'Lo que sube es el MEI, al uno por ciento. Euro y medio más al mes.' },
      { cifra: 80, dec: 0, unidad: ' €', titulo: 'de tarifa plana. Igual.', voz: 'Y la tarifa plana sigue en ochenta euros.' },
    ],
    cierre: { titulo: 'Envíaselo a tu gestor.', voz: 'Envíaselo a tu gestor. Y sigue a Nexa para no llegar tarde.', aviso: { seccion: 'Ayudas · Cambios', nota: 'Te afecta desde el 1-01', titulo: 'Cuotas de autónomos 2027: lo que cambia en tu recibo', boton: 'Ver qué hacer' } },
    caption: '',
  },
  {
    // Esborrany per a la col·laboració amb @canal_empresa (no publicar fins que acceptin).
    slug: 'r03-ia-microempreses-cat',
    pilar: 'ia',
    idioma: 'ca',
    modeloVoz: 'eleven_v3',
    chip: 'Intel·ligència artificial',
    boton: 'Segueix @nexa_app_ per no arribar tard',
    etq: 'Dada INE 2026',
    gancho: '4 de cada 5 microempreses <span class="res">encara no fan servir IA.</span>',
    sub: 'Les que sí, ja et porten avantatge.',
    voz: 'Quatre de cada cinc microempreses encara no fan servir la IA.',
    puntos: [
      { cifra: 21.4, dec: 1, unidad: ' %', titulo: 'de les empreses de menys de 10 treballadors fa servir IA.', texto: 'A les de 50 a 249 treballadors, el 48,9 %.', fuente: 'Font: INE, primer trimestre de 2026.', voz: 'Només el vint-i-un per cent. A les empreses mitjanes, gairebé la meitat.' },
      { num: '1', titulo: 'Respon les ressenyes.', texto: 'Enganxa la ressenya i obtén una resposta amb el teu to en un minut.', voz: 'Respon les ressenyes amb el teu to en un minut.' },
      { num: '2', titulo: 'Fes pressupostos des de notes.', texto: 'Dicta al mòbil el que has vist i converteix-ho en partides.', voz: 'Dicta la visita i converteix-la en un pressupost.' },
      { num: '3', titulo: 'Fotos de producte sense estudi.', texto: 'Una foto amb el mòbil es converteix en una imatge amb fons net per a la web.', voz: 'Fes fotos de producte amb fons net, només amb el mòbil.' },
      { num: '4', titulo: 'Entén normatives i ajudes.', texto: 'Demana un resum: a qui s\'aplica, terminis i requisits. Confirma-ho sempre amb la font oficial.', voz: 'Resumeix ajudes i normatives, i confirma-ho amb la font oficial.' },
    ],
    cierre: { titulo: "No arribis l'últim.", voz: "No arribis l'últim. Segueix Nexa.", aviso: { seccion: 'IA · El teu sector', nota: 'Aplica al teu negoci', titulo: 'El que és nou en IA i serveix al teu negoci, pas a pas', boton: 'Veure el pas a pas' } },
    caption:
      "Segons l'INE, només el 21,4 % de les empreses de menys de 10 treballadors fa servir IA. A les de 50 a 249, el 48,9 %.\n\nQuatre maneres de començar avui, sense coneixements tècnics: respondre ressenyes, preparar pressupostos, fer fotos de producte i entendre ajudes i normatives.\n\nJa fas servir IA al teu negoci? Comenta «SÍ» o «NO».\n\n#intelligenciaartificial #autonoms #pimes #emprenedoria #empresa #catala",
  },
];
