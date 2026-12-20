// Contenido de los carruseles. Cada dato lleva su fuente, comprobada el día que se escribe.
export const carruseles = [
  {
    slug: '01-que-es-nexa',
    pilar: 'nexa',
    diapos: [
      { tipo: 'portada', etq: 'Nexa', titulo: 'Tu competencia se entera <span class="res">antes que tú.</span>', texto: 'Novedades de IA, tecnología, seguridad y ayudas, filtradas para tu negocio.' },
      { tipo: 'punto', etq: 'El problema', titulo: 'Cada semana sale algo que podría ahorrarte horas.', texto: 'Una herramienta nueva, una ayuda pública, una estafa que circula. Casi nunca llega a tiempo a quien tiene un negocio pequeño.' },
      { tipo: 'lista', etq: 'Qué hace Nexa', titulo: 'Vigila por ti cuatro frentes:', items: ['Inteligencia artificial aplicable a tu sector', 'Avances tecnológicos útiles', 'Avisos de seguridad y estafas', 'Ayudas y subvenciones'] },
      { tipo: 'punto', etq: 'Cómo funciona', titulo: 'Te avisa solo de lo que te afecta.', texto: 'Indicas tu sector y tu comunidad autónoma. Nexa puntúa cada novedad y descarta lo que no aplica a tu negocio.' },
      { tipo: 'punto', etq: 'Y después', titulo: 'Te da el paso a paso para aplicarlo.', texto: 'Cada novedad incluye una guía práctica: qué hacer, cuánto cuesta y cuánto tiempo lleva.' },
      { tipo: 'cta', titulo: 'Beta gratuita, <span class="res">sin tarjeta.</span>', texto: 'Quien se registre durante la beta tendrá tarifa de fundador.', aviso: { seccion: 'Ayudas · Tu comunidad', nota: 'Relevancia 92/100', titulo: 'Nueva línea de ayudas para digitalizar tu negocio', boton: 'Ver el paso a paso' }, boton: 'Enlace en la biografía' },
    ],
    caption:
      'Cada semana aparece una herramienta, una ayuda o una estafa que afecta a tu negocio. La mayoría de autónomos y pequeñas empresas se enteran tarde.\n\nNexa vigila IA, tecnología, seguridad y ayudas, y te avisa solo de lo que aplica a tu sector, con el paso a paso para aplicarlo.\n\nBeta gratuita y sin tarjeta. Enlace en la biografía.\n\n¿De qué sector es tu negocio? Te respondemos en comentarios con lo último que le afecta.\n\n#autonomos #pymes #emprendedores #inteligenciaartificial #digitalizacion #negocios',
  },
  {
    slug: '02-ia-microempresas',
    pilar: 'ia',
    diapos: [
      { tipo: 'portada', etq: 'Dato INE 2026', titulo: 'Solo 1 de cada 5 negocios pequeños <span class="res">usa IA.</span>', texto: 'Esto es lo que hacen los que ya la usan.' },
      { tipo: 'barras', etq: 'Empresas que usan IA', titulo: 'Cuanto más pequeña, más atrás.', barras: [{ n: 'Menos de 10 empleados', v: 21.4, dest: true }, { n: 'De 10 a 49', v: 29.1 }, { n: 'De 50 a 249', v: 48.9 }], fuente: 'Fuente: INE, primer trimestre de 2026.' },
      { tipo: 'punto', num: '1', titulo: 'Responder reseñas y correos', texto: 'Pegas el mensaje del cliente y obtienes un borrador con tu tono. Lo revisas y lo envías en un minuto.' },
      { tipo: 'punto', num: '2', titulo: 'Presupuestos a partir de notas', texto: 'Dictas en el móvil lo que has visto en la visita y la IA lo convierte en un presupuesto ordenado por partidas.' },
      { tipo: 'punto', num: '3', titulo: 'Fotos de producto sin estudio', texto: 'Una foto con el móvil sobre la mesa se convierte en una imagen con fondo limpio para la web o el catálogo.' },
      { tipo: 'punto', num: '4', titulo: 'Entender normativa y ayudas', texto: 'Pides un resumen de una convocatoria o una norma: a quién aplica, plazos y requisitos. Siempre conviene confirmar con la fuente oficial.' },
      { tipo: 'cta', titulo: 'Guarda este post y <span class="res">empieza por uno.</span>', texto: 'Nexa te avisa de las novedades de IA que sirven a tu sector.', aviso: { seccion: 'IA · Hostelería', nota: 'Aplica a tu negocio', titulo: 'Responde reseñas de Google en un minuto', boton: 'Ver el paso a paso' }, boton: 'Beta gratuita · enlace en la biografía' },
    ],
    caption:
      'Según el INE (primer trimestre de 2026), solo el 21,4 % de las empresas de menos de 10 empleados usa alguna tecnología de inteligencia artificial. En las de 50 a 249, el 48,9 %.\n\nCuatro usos que cualquier negocio pequeño puede empezar hoy, sin conocimientos técnicos. Guárdalo para tenerlo a mano.\n\n¿Cuál de los cuatro te ahorraría más tiempo? Responde con el número.\n\n#autonomos #pymes #inteligenciaartificial #ia #productividad #emprendedores',
  },
  {
    slug: '03-fraude-ceo',
    pilar: 'seguridad',
    diapos: [
      { tipo: 'portada', etq: 'Seguridad · INCIBE', titulo: 'Una llamada de tu «jefe» <span class="res">te puede vaciar la cuenta.</span>', texto: 'Así funciona el fraude del CEO y cómo evitarlo en tu empresa.' },
      { tipo: 'punto', etq: 'Caso real', titulo: 'Suplantaron al director general en Teams.', texto: 'INCIBE recoge el caso de una empresa que sufrió una estafa millonaria: alguien se hizo pasar por su CEO en una videollamada y ordenó una transferencia urgente.', fuente: 'Fuente: INCIBE, Línea de Ayuda en Ciberseguridad, casos reales (13-01-2026).' },
      { tipo: 'lista', etq: 'Señales de alerta', titulo: 'Desconfía si el mensaje:', items: ['Pide un pago urgente y confidencial', 'Cambia la cuenta bancaria de un proveedor', 'Llega por un canal poco habitual', 'Presiona para saltarse el procedimiento'] },
      { tipo: 'lista', etq: 'Protocolo en 3 pasos', titulo: 'Antes de pagar:', items: ['Confirma por otro canal: llama al número que ya tenías', 'Dos personas aprueban cualquier pago fuera de lo normal', 'Acordad una palabra clave interna para urgencias'] },
      { tipo: 'punto', etq: 'Por qué importa', titulo: 'Con la IA, la voz y la cara también se falsifican.', texto: 'Una videollamada ya no es prueba suficiente. Lo que protege es el procedimiento, no reconocer a la persona.' },
      { tipo: 'cta', titulo: 'Comparte esto con <span class="res">quien hace los pagos.</span>', texto: 'Nexa te avisa de las estafas que circulan contra negocios como el tuyo.', aviso: { seccion: 'Seguridad · Urgente', nota: 'Aviso al momento', titulo: 'Campaña de correos falsos que suplanta a Hacienda', boton: 'Qué hacer ahora' }, boton: 'Beta gratuita · enlace en la biografía' },
    ],
    caption:
      'INCIBE documenta el caso de una empresa que sufrió una estafa millonaria cuando alguien suplantó a su director general en una videollamada de Teams.\n\nEl fraude del CEO no necesita hackear nada: solo que alguien de la empresa haga una transferencia con prisa. Con tres reglas sencillas se evita.\n\nEnvíaselo a la persona que gestiona los pagos en tu negocio.\n\n#ciberseguridad #autonomos #pymes #estafas #empresas #seguridad',
  },
  {
    slug: '04-cuota-autonomos-2027',
    pilar: 'ayudas',
    diapos: [
      { tipo: 'portada', etq: 'BOE · 16-12-2026', titulo: 'Tu cuota de autónomo <span class="res">cambia el 1 de enero.</span>', texto: 'Qué sube, qué se mantiene y qué tienes que hacer.' },
      { tipo: 'punto', etq: 'Lo que dice el BOE', titulo: 'Los tramos de 2026 se mantienen en 2027.', texto: 'El Real Decreto-ley 46/2026 prorroga las tablas general y reducida. Lo que cambia es el tipo de cotización: del 31,5 % al 31,6 %.', fuente: 'Fuente: Real Decreto-ley 46/2026, BOE del 16-12-2026 (Autónomos y Emprendedor).' },
      { tipo: 'punto', num: '1', titulo: 'Sube el MEI: del 0,9 % al 1 %', texto: 'Es el Mecanismo de Equidad Intergeneracional. Ese 0,1 % más se aplica a todas las bases, así que casi todos los recibos suben un poco.' },
      { tipo: 'barras', etq: 'Subida al mes según tu base', titulo: 'Entre 0,65 € y 5,10 € más.', barras: [{ n: 'Base mínima (653,59 €)', v: 0.65 }, { n: 'Base de 2.000 €', v: 2 }, { n: 'Base de 5.101,20 €', v: 5.1, dest: true }], unidad: '€', max: 5.5, fuente: 'Fuente: estimación de OKDiario (21-11-2026), MEI al 1&nbsp;%.' },
      { tipo: 'punto', num: '2', titulo: 'Cuotas mínimas: de 206,53 € a 609,28 €', texto: 'Según tus rendimientos netos. La tarifa reducida de 80 € al mes para quien empieza se mantiene.', fuente: 'Fuente: Autónomos y Emprendedor, 16-12-2026.' },
      { tipo: 'punto', num: '3', titulo: 'No tienes que hacer ningún trámite', texto: 'La Seguridad Social aplica el nuevo tipo en el recibo de enero. Aprovecha para revisar si tu base encaja con lo que prevés ganar en 2027.' },
      { tipo: 'punto', num: '4', titulo: 'Societarios: pendientes del salario mínimo', texto: 'Si se actualiza el SMI, su cuota mínima pasaría a unos 474,10 € al mes. Aún no está confirmado.' },
      { tipo: 'cta', titulo: 'Guárdalo y <span class="res">compártelo con tu gestoría.</span>', texto: 'Nexa te avisa de los cambios que afectan a tu negocio, con fechas exactas.', aviso: { seccion: 'Ayudas y cambios · Autónomos', nota: 'Entra en vigor el 1-01', titulo: 'Así queda tu cuota de autónomo en 2027', boton: 'Ver el paso a paso' }, boton: 'Beta gratuita · enlace en la biografía' },
    ],
    caption:
      'Tu cuota de autónomo cambia el 1 de enero de 2027.\n\nEl BOE publicó el 16 de diciembre el Real Decreto-ley 46/2026: se mantienen los mismos tramos de 2026, pero el MEI sube del 0,9 % al 1 % y el tipo total pasa del 31,5 % al 31,6 %.\n\nEn la práctica, el recibo sube entre unos 0,65 € y 5,10 € al mes según tu base. Las cuotas mínimas van de 206,53 € a 609,28 € y la tarifa de 80 € para quien empieza se mantiene. No hace falta ningún trámite.\n\n¿Cotizas por la base mínima? Responde SÍ o NO.\n\nBeta gratuita, enlace en la biografía.\n\n#autonomos #pymes #seguridadsocial #cuotaautonomos #emprendedores #gestoria',
  },
  {
    slug: '05-bono-ia-600-millones',
    pilar: 'ia',
    diapos: [
      { tipo: 'portada', etq: 'Plan IA360 · Gobierno', titulo: 'Bono IA de 600&nbsp;M€: <span class="res">aún no se pide.</span>', texto: 'Qué se sabe, qué cubrirá y cómo prepararte sin pagar a nadie.' },
      { tipo: 'punto', etq: 'Lo que dice el plan', titulo: '600&nbsp;M€ para 25.000 empresas.', texto: 'Financiará servicios y soluciones de IA de empresas tecnológicas europeas. No pagará la simple suscripción a licencias.', fuente: 'Fuente: Plan IA360, La Moncloa (20-09-2026).' },
      { tipo: 'lista', etq: 'Calendario previsto', titulo: 'Así están las fechas:', items: ['Finales de 2026: piloto de la Red Neurona con 100 pymes en 2 comunidades', '2027: la red llega a 10 comunidades y 5.000 empresas', '1.er semestre de 2027: piloto controlado del bono', 'Antes de acabar 2027: convocatoria general'], fuente: 'Fuente: Plan IA360, La Moncloa (20-09-2026).' },
      { tipo: 'punto', num: '1', titulo: 'Hoy no hay convocatoria', texto: 'A 19 de diciembre no se han publicado las bases. Desconfía de quien te cobre por «reservarte» el bono: el anuncio no da derecho a ninguna ayuda.' },
      { tipo: 'punto', num: '2', titulo: 'Elige el proceso que más tiempo te quita', texto: 'Presupuestos, reservas, facturas o atención al cliente. El bono pagará soluciones integradas en tu día a día, no licencias sueltas.' },
      { tipo: 'punto', num: '3', titulo: 'Prueba la IA ya, con versiones gratuitas', texto: 'Así sabrás qué necesitas de verdad cuando salga la convocatoria y podrás comparar ofertas con criterio.' },
      { tipo: 'punto', num: '4', titulo: 'Ponte al corriente con Hacienda y la Seguridad Social', texto: 'Es un requisito habitual de las ayudas públicas. Si tienes algo pendiente, mejor resolverlo antes de 2027.' },
      { tipo: 'cta', titulo: 'Guárdalo y <span class="res">te avisamos cuando salga.</span>', texto: 'Nexa te avisa de las ayudas de IA para tu sector, con fechas exactas.', aviso: { seccion: 'IA · Ayudas', nota: 'Así te llegará', titulo: 'Bono IA: abre el plazo de solicitud', boton: 'Ver el paso a paso' }, boton: 'Beta gratuita · enlace en la biografía' },
    ],
    caption:
      'El bono de IA de 600 millones todavía no se puede pedir.\n\nEl Plan IA360 del Gobierno prevé un bono para que 25.000 empresas integren la inteligencia artificial: financiará servicios y soluciones de empresas tecnológicas europeas, no la simple suscripción a licencias. El calendario: piloto controlado en el primer semestre de 2027 y convocatoria general antes de que acabe 2027.\n\nA 19 de diciembre no hay bases publicadas. Si alguien te cobra por «reservarte» el bono, desconfía. Lo útil ahora es elegir qué proceso de tu negocio quieres mejorar y probar la IA con versiones gratuitas.\n\n¿Pedirás el bono cuando salga? Responde SÍ o NO.\n\nBeta gratuita, enlace en la biografía.\n\n#autonomos #pymes #inteligenciaartificial #bonoia #ayudas #digitalizacion',
  },
  {
    slug: '06-brecha-gls',
    pilar: 'seguridad',
    diapos: [
      { tipo: 'portada', etq: 'Seguridad · GLS Spain', titulo: '¿Envías con GLS? <span class="res">Tus clientes están en riesgo.</span>', texto: 'Robaron datos de destinatarios. Llegarán avisos de entrega falsos.' },
      { tipo: 'punto', etq: 'Qué ha pasado', titulo: 'Acceso no autorizado a la extranet de GLS.', texto: 'Es la plataforma con la que muchas empresas gestionan sus envíos. Se copiaron nombres, direcciones, correos y teléfonos de parte de proveedores y destinatarios. GLS no ha dicho cuántos son y lo ha comunicado a la AEPD.', fuente: 'Fuente: comunicado de GLS Spain recogido por El Economista y Press Digital (19-12-2026).' },
      { tipo: 'lista', etq: 'Señales de alerta', titulo: 'Desconfía si el mensaje:', items: ['Pide pagar unos euros para entregar el paquete', 'Llega de un dominio que no es <span style="white-space:nowrap">gls-spain.es</span> ni <span style="white-space:nowrap">gls-spain.com</span>', 'Pide contraseñas o códigos de verificación', 'Mete prisa: «hoy es el último día»'], fuente: 'Fuente: GLS Spain, consejos de seguridad.' },
      { tipo: 'punto', num: '1', titulo: 'Cambia la contraseña de la extranet', texto: 'Si tu empresa la usa, cámbiala hoy y no repitas esa contraseña en ningún otro servicio.' },
      { tipo: 'punto', num: '2', titulo: 'Avisa a tus clientes antes que los estafadores', texto: 'Un mensaje corto: «Nunca te pediremos pagar para recibir tu pedido. Ante la duda, pregúntanos».' },
      { tipo: 'punto', num: '3', titulo: 'Consulta los envíos solo en la web o la app oficial', texto: 'Entra tú en la web de GLS o en la app MyGLS. Nunca desde el enlace de un SMS, un WhatsApp o un correo.' },
      { tipo: 'punto', num: '4', titulo: 'Si alguien ha pagado, actúa rápido', texto: 'Llamar al banco cuanto antes para frenar el cargo y pedir ayuda en el 017, la línea gratuita de INCIBE.' },
      { tipo: 'cta', titulo: 'Envíaselo a <span class="res">quien hace tus envíos.</span>', texto: 'Nexa te avisa de las brechas y estafas que afectan a negocios como el tuyo.', aviso: { seccion: 'Seguridad · Urgente', nota: 'Aviso al momento', titulo: 'Brecha en GLS: qué hacer si envías con ellos', boton: 'Qué hacer ahora' }, boton: 'Beta gratuita · enlace en la biografía' },
    ],
    caption:
      '¿Envías tus pedidos con GLS? Tus clientes pueden recibir avisos de entrega falsos.\n\nGLS Spain ha comunicado un acceso no autorizado a su extranet, la plataforma con la que muchas empresas gestionan sus envíos. Se copiaron nombres, direcciones, correos y teléfonos de parte de proveedores y destinatarios. No ha dicho cuántas personas están afectadas y lo ha comunicado a la Agencia Española de Protección de Datos.\n\nEn plena campaña de Navidad, es el material perfecto para SMS y correos que piden «unos euros para entregar tu paquete». GLS recuerda que sus correos llegan de gls-spain.es o gls-spain.com y que no pide contraseñas ni códigos.\n\nLo que puedes hacer hoy: cambiar la contraseña de la extranet, avisar a tus clientes de que nunca les pedirás pagar por recibir un pedido y consultar los envíos solo en la web o la app oficial.\n\n¿Tu negocio envía con GLS? Responde SÍ o NO.\n\nBeta gratuita, enlace en la biografía.\n\n#autonomos #pymes #ciberseguridad #ecommerce #estafas #tiendaonline',
  },
  {
    // Esborrany per a la col·laboració amb @canal_empresa. No publicar fins que acceptin.
    slug: 'c01-ia-microempreses-cat',
    pilar: 'ia',
    chip: 'Intel·ligència artificial',
    diapos: [
      { tipo: 'portada', etq: 'Dada INE 2026', titulo: 'Gairebé 8 de cada 10 microempreses <span class="res">no fan servir IA.</span>', texto: 'Quatre feines que pots començar a delegar aquesta setmana.', desliza: 'Llisca' },
      { tipo: 'punto', etq: 'Què diu l\'INE', titulo: 'La IA avança, però no a les empreses petites.', texto: 'Només el 21,4 % de les empreses de menys de 10 treballadors la fa servir. A les de 50 a 249, el 48,9 %: més del doble.' , fuente: 'Font: INE, primer trimestre de 2026.' },
      { tipo: 'punto', num: '1', titulo: 'Les preguntes de sempre, ja respostes', texto: 'Enganxa els 10 missatges que més reps (horaris, preus, reserves) i demana-li respostes curtes per desar-les com a respostes ràpides de WhatsApp Business.' },
      { tipo: 'punto', num: '2', titulo: 'La teva web i la carta, en quatre idiomes', texto: 'Tradueix la carta, les fitxes de producte o la web al català, al castellà, a l\'anglès i al francès. Revisa-ho amb algú que parli l\'idioma abans de publicar-ho.' },
      { tipo: 'punto', num: '3', titulo: 'Les xarxes de tota la setmana, en 15 minuts', texto: 'Explica-li què passa aquesta setmana al negoci i demana-li cinc publicacions curtes amb el teu to. Tu tries, retoques i programes.' },
      { tipo: 'punto', num: '4', titulo: 'Les despeses, ordenades per a la gestoria', texto: 'Exporta l\'extracte del banc, esborra-hi els números de compte i demana-li que agrupi les despeses per tipus i que marqui les que es repeteixen.' },
      { tipo: 'cta', titulo: 'Quina provaries primer? <span class="res">Comenta 1, 2, 3 o 4.</span>', texto: "Nexa t'avisa de les novetats d'IA que serveixen al teu sector.", aviso: { seccion: 'IA · El teu sector', nota: 'Aplica al teu negoci', titulo: 'Respostes ràpides de WhatsApp amb IA: el pas a pas', boton: 'Veure el pas a pas' }, boton: 'Segueix @nexa_app_' },
    ],
    caption:
      "Segons l'INE, només el 21,4 % de les empreses de menys de 10 treballadors fa servir IA. A les de 50 a 249, el 48,9 %.\n\nQuatre feines que un negoci petit pot delegar ja, sense coneixements tècnics: les preguntes repetides de WhatsApp, traduir la web o la carta, preparar les xarxes de la setmana i ordenar les despeses per a la gestoria.\n\nQuina provaries primer? Comenta 1, 2, 3 o 4.\n\n#intelligenciaartificial #autonoms #pimes #emprenedoria #empresa #digitalitzacio",
  },
];
