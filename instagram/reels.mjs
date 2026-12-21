// Contenido de los Reels. Cada dato, comprobado el día que se escribe, con su fuente.
// Campos: slug, pilar (ia | seguridad | ayudas | nexa), etq, gancho (html, <span class="res"> = color), sub,
// puntos [{ cifra, dec, unidad | num, titulo, texto, fuente, visual, t }], cierre { titulo, voz, aviso {seccion, nota, titulo, boton} }, caption,
// palabra (la que se comenta, p. ej. AYUDAS), regalo (lo que se envía por mensaje), mensaje (texto del mensaje con el enlace), bucle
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
    // Prueba del formato «viral» (20-12): gancho completo en el fotograma 0, tarjeta visual y final en bucle. NO publicar.
    // Datos del registro (r04): Real Decreto-ley 46/2026, BOE 16-12-2026; convalidación prevista en el Congreso el 22-12.
    slug: 'prueba-viral-societarios',
    pilar: 'ayudas',
    bucle: true,
    etq: 'BOE · 16-12-2026',
    gancho: 'Autónomo societario: en enero tu base sube <span class="res">76&nbsp;€.</span>',
    voz: 'Si eres autónomo societario, en enero tu base mínima sube setenta y seis euros.',
    puntos: [
      { num: '1', titulo: 'Base mínima al mes.', fuente: 'Fuente: Real Decreto-ley 46/2026, BOE 16-12-2026.',
        visual: { tipo: 'comparar', etiqueta: 'Societarios', diferencia: '+75,93 €', antes: { año: '2026', valor: '1.424,40 €' }, ahora: { año: '2027', valor: '1.500,33 €' } },
        voz: 'Pasa de mil cuatrocientos veinticuatro a mil quinientos euros al mes.' },
      { cifra: 1, dec: 0, unidad: ' %', titulo: 'de MEI. Antes, 0,9&nbsp;%.', voz: 'Y el MEI sube al uno por ciento.' },
      { num: '22', titulo: 'de diciembre: lo vota el Congreso.', voz: 'Falta que el Congreso lo convalide el día veintidós.' },
    ],
    cierre: { titulo: 'Envíaselo a tu gestor.', voz: 'Envíaselo hoy a tu gestor, porque', aviso: { seccion: 'Ayudas · Cambios', nota: 'Te afecta desde el 1-01', titulo: 'Cuotas de autónomos 2027: lo que cambia en tu recibo', boton: 'Ver qué hacer' } },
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
  {
    slug: 'r05-bono-ia-aun-no',
    pilar: 'ia',
    etq: 'Plan IA360 · Gobierno',
    gancho: '600&nbsp;M€ en bonos de IA. <span class="res">Hoy no puedes pedirlos.</span>',
    voz: 'Seiscientos millones para IA. Y hoy no puedes pedirlos.',
    puntos: [
      { cifra: 25000, dec: 0, unidad: '', titulo: 'empresas: el objetivo del bono.', fuente: 'Fuente: Plan IA360, La Moncloa (20-09-2026).', voz: 'El plan quiere llegar a veinticinco mil empresas.' },
      { num: '2', titulo: 'Piloto y convocatoria: en 2027.', voz: 'Primero un piloto. La convocatoria, en 2027.' },
      { cifra: 0, dec: 0, unidad: '&nbsp;€', titulo: 'por «reservarlo». Desconfía.', voz: 'Si alguien te cobra por reservarlo, desconfía.' },
    ],
    cierre: { titulo: 'Guárdalo para 2027.', voz: 'Guárdalo. Y sigue a Nexa para no llegar tarde.', aviso: { seccion: 'IA · Ayudas', nota: 'Así te llegará', titulo: 'Bono IA: abre el plazo de solicitud', boton: 'Ver el paso a paso' } },
    caption:
      'Hay 600 millones para bonos de IA… y hoy no puedes pedir ni un euro.\n\nEl Plan IA360 del Gobierno prevé un bono para que 25.000 empresas integren la inteligencia artificial. Primero habrá un piloto en el primer semestre de 2027 y la convocatoria general está prevista antes de que acabe 2027. A 19 de diciembre no hay bases ni convocatoria publicadas.\n\nSi alguien te cobra por «reservarte» el bono, desconfía: el anuncio no da derecho a ninguna ayuda.\n\nFuente: Plan IA360, La Moncloa.\n\n¿Lo pedirás cuando salga? Comenta SÍ o NO.\n\nNexa te avisa cuando abra el plazo. Beta gratuita, enlace en la biografía.\n\n#autonomos #pymes #inteligenciaartificial #bonoia #ayudas #digitalizacion',
  },
  {
    slug: 'r06-voz-clonada-pago',
    pilar: 'seguridad',
    etq: 'Aviso AEPD · 19-12-2026',
    gancho: 'Esa voz que te pide un pago <span class="res">puede ser IA.</span>',
    voz: 'Esa voz que te pide un pago urgente puede ser IA.',
    puntos: [
      { num: '1', titulo: 'Cuelga y llama tú.', fuente: 'Fuente: AEPD, consejos de Navidad (19-12-2026).', voz: 'Cuelga y llama tú al número de siempre.' },
      { num: '2', titulo: 'Una palabra clave para pagos.', fuente: 'Fuente: Autoridad Bancaria Europea (EBA).', voz: 'Acordad una palabra clave para los pagos.' },
      { cifra: 0, dec: 0, unidad: '&nbsp;€', titulo: 'sin confirmar por otro canal.', voz: 'Y ni un euro sin confirmarlo por otro canal.' },
    ],
    cierre: { titulo: 'Envíaselo a quien paga.', voz: 'Envíaselo a quien hace los pagos. Y sigue a Nexa para no llegar tarde.', aviso: { seccion: 'Seguridad · Urgente', nota: 'Aviso al momento', titulo: 'Estafas con voz clonada contra negocios', boton: 'Qué hacer ahora' } },
    caption:
      'La voz de tu socio, de tu proveedor o de tu jefe pidiendo un pago urgente… puede estar hecha con IA.\n\nLa Agencia Española de Protección de Datos lo recuerda hoy en sus consejos de Navidad: la IA puede imitar voces, así que confirma cualquier petición de dinero por otro canal antes de pagar.\n\nTres reglas para tu negocio:\n1. Cuelga y llama tú al número que ya tenías.\n2. Acordad una palabra clave para autorizar pagos (la Autoridad Bancaria Europea aconseja una «palabra de seguridad» para confirmar quién llama).\n3. Ni un euro sin confirmarlo por otro canal.\n\nFuentes: AEPD (19-12-2026) y EBA.\n\n¿Tenéis palabra clave en tu negocio? Comenta SÍ o NO.\n\nNexa te avisa de las estafas que circulan contra negocios como el tuyo. Beta gratuita, enlace en la biografía.\n\n#autonomos #pymes #ciberseguridad #estafas #inteligenciaartificial #fraude',
  },
  {
    slug: 'r07-gls-sms-falsos',
    pilar: 'seguridad',
    etq: 'Brecha GLS Spain · 19-12-2026',
    gancho: 'Datos de clientes de GLS, <span class="res">robados.</span>',
    voz: 'Han robado datos de clientes de GLS. Atento.',
    puntos: [
      { num: '1', titulo: 'Avisos de entrega falsos.', fuente: 'Fuente: comunicado de GLS Spain (19-12-2026).', voz: 'Llegarán avisos falsos de entrega pidiendo pagar.' },
      { num: '2', titulo: 'Mira siempre el remitente.', fuente: 'Fuente: GLS Spain, consejos de seguridad.', voz: 'Mira el remitente: solo dominios oficiales de GLS.' },
      { num: '3', titulo: 'Avisa hoy a tus clientes.', voz: 'Avisa hoy: tú nunca pides pagos por SMS.' },
    ],
    cierre: { titulo: 'Envíaselo a quien hace tus envíos.', voz: 'Envíaselo a quien hace los envíos. Y sigue a Nexa.', aviso: { seccion: 'Seguridad · Urgente', nota: 'Aviso al momento', titulo: 'Brecha en GLS: qué hacer si envías con ellos', boton: 'Qué hacer ahora' } },
    caption:
      'Han robado datos de clientes de GLS. Lo siguiente son los avisos de entrega falsos.\n\nGLS Spain ha comunicado un acceso no autorizado a su extranet, la plataforma con la que muchas empresas gestionan sus envíos: se copiaron nombres, direcciones, correos y teléfonos de parte de proveedores y destinatarios. Lo ha notificado a la AEPD y advierte de posibles intentos de fraude por mensaje o llamada.\n\nTres cosas que puedes hacer hoy:\n1. Desconfía de cualquier SMS o correo que pida pagar unos euros para entregar un paquete.\n2. Mira el remitente: GLS recuerda que sus correos llegan de gls-spain.es o gls-spain.com.\n3. Avisa a tus clientes de que tú nunca les pedirás pagar por SMS.\n\nFuentes: comunicado de GLS Spain (19-12-2026, recogido por Público, elDiario.es y Mundiario) y consejos de seguridad de GLS Spain.\n\n¿Has recibido ya algún aviso de entrega raro? Comenta SÍ o NO.\n\nNexa te avisa de las brechas y estafas que afectan a negocios como el tuyo. Beta gratuita, enlace en la biografía.\n\n#autonomos #pymes #ciberseguridad #estafas #ecommerce #tiendaonline',
  },
  {
    slug: 'r08-pension-autonomos-31-12',
    pilar: 'ayudas',
    etq: 'IRPF 2026 · Hasta el 31-12',
    gancho: 'Autónomo: hasta 5.750&nbsp;€ <span class="res">que desgravan antes del 31-12.</span>',
    voz: 'Autónomo: aún puedes bajar tu IRPF antes del treinta y uno.',
    palabra: 'PLAN',
    regalo: 'y te envío los pasos antes del 31-12',
    mensaje: 'Hola, aquí tienes los pasos para aportar antes del 31-12: 1) Plan de pensiones individual: hasta 1.500 € al año. 2) Plan de empleo simplificado para autónomos: hasta 4.250 € más (5.750 € en total). 3) Tope: el 30 % de tus rendimientos netos del trabajo y de la actividad. 4) La aportación tiene que estar hecha antes del 31-12 para reducir la renta de 2026: pregunta a tu entidad su fecha límite, porque algunas cierran antes. Confirma tu caso con tu asesor. Fuente: Ley 12/2022 de planes de pensiones de empleo. Si quieres que Nexa te avise de lo que cambia para tu negocio, la beta es gratuita: https://nexa-web.app/acceso?utm_source=instagram&utm_medium=comentario&utm_campaign=plan-21-12',
    puntos: [
      { cifra: 1500, dec: 0, unidad: '&nbsp;€', titulo: 'en tu plan individual.', fuente: 'Fuente: Ley 12/2022 de planes de pensiones.', voz: 'Mil quinientos euros en un plan individual.' },
      { cifra: 4250, dec: 0, unidad: '&nbsp;€', titulo: 'más en un plan para autónomos.', voz: 'Y cuatro mil doscientos cincuenta más en un plan para autónomos.' },
      { cifra: 2000, dec: 0, unidad: '&nbsp;€', titulo: 'menos de IRPF si ganas 40.000&nbsp;€.', fuente: 'Fuente: Finect, ejemplo con la escala general.', voz: 'Si ganas cuarenta mil, unos dos mil euros menos.' },
    ],
    cierre: { titulo: 'Te lo envío por mensaje.', voz: 'Comenta plan y te envío los pasos.', aviso: { seccion: 'Ayudas · Hacienda', nota: 'Vence el 31-12', titulo: 'Aportaciones que reducen tu IRPF de 2026', boton: 'Ver los pasos' } },
    caption:
      'Autónomo: hasta 5.750 € que reducen tu IRPF si los aportas antes del 31-12.\n\nComenta PLAN y te envío los pasos antes del 31-12 por mensaje.\n\nDesde la Ley 12/2022, el autónomo puede aportar 1.500 € a un plan individual y 4.250 € más a un plan de empleo simplificado, con el tope del 30 % de sus rendimientos netos. Con 40.000 € de rendimiento, el ahorro ronda los 2.000 € (ejemplo de Finect con la escala general). Confirma tu caso con tu asesor.\n\nBeta gratuita, enlace en la biografía.\n\n#autonomos #pymes #irpf #planesdepensiones #renta2026',
  },
];
