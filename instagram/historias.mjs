// Reels en formato historia («El caso de…»): un personaje fijo, escenas con planteamiento, problema y desenlace,
// voz en off de Lydia, música suave y efectos. Mismos colores y letras que los Reels de siempre.
// Los personajes son ficticios; los datos, reales y comprobados el día que se escribe, con su fuente.
// Campos de cada escena:
//   voz: lo que dice la narradora (una frase hablada); titulo: texto grande arriba (<span class="res"> = color)
//   cara: neutral | preocupada | sorprendida | contenta (expresión del personaje)
//   bocadillo: lo que piensa el personaje (opcional)
//   objeto: tarjeta blanca junto al personaje (opcional): recibo | grafica | reloj | calendario | movil
//   camara: cerca | lejos | objeto (encuadre de la escena)
//   sonido: efecto al entrar el objeto (pop | ding | tic | papel)
export const historias = [
  // Prueba del reparto (no se publica): un personaje por escena
  {
    slug: 'h00-reparto', pilar: 'ayudas', personaje: 'marta', chip: 'El reparto',
    escenas: [
      { voz: 'Esta es Marta, peluquera.', titulo: 'Marta, <span class="res">peluquera</span>.', cara: 'contenta', camara: 'lejos' },
      { voz: 'Este es Javi, que tiene un taller.', titulo: 'Javi, <span class="res">mecánico</span>.', quien: 'javi', cara: 'preocupada', bocadillo: '¿Otra multa?', camara: 'cerca' },
      { voz: 'Ella es Lola, y lleva un bar.', titulo: 'Lola, <span class="res">hostelera</span>.', quien: 'lola', cara: 'sorprendida', objeto: { tipo: 'recibo', etiqueta: 'Factura de la luz', valor: 'Sube en enero', nota: 'Ejemplo' }, camara: 'objeto' },
      { voz: 'Y Carmen, la gestora, que lo explica todo.', titulo: 'Carmen, la <span class="res">gestora</span>.', quien: 'carmen', cara: 'neutral', objeto: { tipo: 'calendario', mes: 'Enero', dia: '30', nota: 'Ejemplo' }, camara: 'objeto' },
      { voz: 'Comenta hola.', titulo: 'Te lo envío por mensaje.', quien: 'carmen', cara: 'contenta', camara: 'lejos', cierre: true },
    ],
    palabra: 'HOLA', regalo: 'y te envío los pasos', mensaje: '', caption: '',
  },
  {
    slug: 'h01-marta-cuota-31-12',
    pilar: 'ayudas',
    chip: 'El caso de Marta',
    personaje: 'marta',
    escenario: 'peluqueria',
    escenas: [
      {
        voz: 'Marta paga más cuota de autónomos de la que le toca.',
        titulo: 'Marta paga <span class="res">más cuota</span> de la que le toca.',
        cara: 'neutral', camara: 'lejos',
      },
      {
        voz: 'Es peluquera, y el año que viene ganará menos: abre un segundo local.',
        titulo: 'En 2027 ganará <span class="res">menos</span>.',
        cara: 'contenta', objeto: { tipo: 'grafica', etiqueta: 'Sus ingresos', antes: '2026', ahora: '2027' }, camara: 'objeto', sonido: 'pop',
      },
      {
        voz: 'Pero su cuota de enero se sigue calculando con lo que gana este año.',
        titulo: 'Pero su cuota <span class="res">no lo sabe</span>.',
        cara: 'preocupada', bocadillo: '¿Por qué pago lo mismo?',
        objeto: { tipo: 'recibo', etiqueta: 'Cuota de enero', valor: 'Igual que en 2026', nota: 'Base de este año' }, camara: 'cerca', sonido: 'papel',
      },
      {
        voz: 'Lo que pague de más se lo devolverán, sí. Pero mucho después.',
        titulo: 'Se lo devuelven… <span class="res">mucho después</span>.',
        cara: 'sorprendida', objeto: { tipo: 'reloj', etiqueta: 'Devolución', texto: 'Cuando Hacienda cruce sus ingresos reales' }, camara: 'objeto', sonido: 'tic',
      },
      {
        voz: 'La clave: si cambia su base antes del treinta y uno de diciembre, desde el uno de enero ya paga lo que le toca.',
        titulo: 'Hasta el <span class="res">31 de diciembre</span>.',
        cara: 'neutral', objeto: { tipo: 'calendario', mes: 'Diciembre', dia: '31', nota: 'Efecto: 1 de enero' }, camara: 'objeto', sonido: 'ding',
        fuente: 'Fuente: Seguridad Social, cambios de base de autónomos.',
      },
      {
        voz: 'Lo pidió desde el móvil, en Import@ss. Si se le pasa, el siguiente cambio no llega hasta marzo.',
        titulo: 'Hecho desde el <span class="res">móvil</span>.',
        cara: 'contenta', objeto: { tipo: 'movil', app: 'Import@ss', accion: 'Cambio de base de cotización', ok: 'Solicitud enviada' }, camara: 'cerca', sonido: 'ding',
        fuente: 'Se puede cambiar 6 veces al año. Siguiente fecha: 1 de marzo.',
      },
      {
        voz: 'Comenta cuota y te envío los pasos.',
        titulo: 'Te lo envío por mensaje.',
        cara: 'contenta', camara: 'lejos', cierre: true,
      },
    ],
    palabra: 'CUOTA',
    regalo: 'y te envío los pasos para cambiarla',
    mensaje:
      'Hola, aquí tienes los pasos para cambiar tu base de cotización: 1) Entra en Import@ss (Seguridad Social) con Cl@ve, certificado o SMS. 2) En tu área personal, abre el cambio de base de cotización y elige la base según los ingresos netos que prevés para 2027. 3) Si lo pides antes del 31-12, se aplica desde el 1 de enero; si no, desde el 1 de marzo (hasta 6 cambios al año). Ojo: una base más baja también baja tu pensión y tus prestaciones. Fuente: Seguridad Social. Si quieres que Nexa te avise de lo que cambia para tu negocio, la beta es gratuita: https://nexa-web.app/acceso?utm_source=instagram&utm_medium=comentario&utm_campaign=cuota-21-12',
    caption:
      'Si en 2027 vas a ganar menos, tu cuota de enero no se entera sola.\n\nComenta CUOTA y te envío los pasos para cambiarla por mensaje.\n\nLa Seguridad Social permite cambiar la base de cotización hasta 6 veces al año: si lo pides entre el 1 de noviembre y el 31 de diciembre, se aplica desde el 1 de enero. Marta es un personaje; el plazo es real (fuente: Seguridad Social).\n\nBeta gratuita, enlace en la biografía.\n\n#autonomos #pymes #cuotaautonomos #seguridadsocial #peluqueria',
  },
  {
    slug: 'h02-lola-iva-anual',
    pilar: 'ayudas',
    chip: 'El caso de Lola',
    personaje: 'lola',
    escenario: 'bar',
    escenas: [
      {
        voz: 'Lola presenta el IVA cuatro veces al año.',
        titulo: 'Lola hace el IVA <span class="res">4 veces</span> al año.',
        cara: 'neutral', camara: 'lejos',
      },
      {
        voz: 'Tiene un bar, y cada trimestre pierde una tarde con papeles.',
        titulo: 'Cada trimestre, una <span class="res">tarde perdida</span>.',
        cara: 'neutral', objeto: { tipo: 'reloj', etiqueta: 'IVA trimestral', texto: 'Una tarde cada tres meses' }, camara: 'objeto', sonido: 'tic',
      },
      {
        voz: 'Un decreto le deja hacerlo una vez al año. Pero hoy se vota.',
        titulo: 'Hoy se <span class="res">vota</span>.',
        cara: 'preocupada', bocadillo: '¿Y si no sale?',
        objeto: { tipo: 'calendario', mes: 'Diciembre', dia: '22', nota: 'Se vota hoy' }, camara: 'cerca', sonido: 'papel',
      },
      {
        voz: 'Si no se convalida, el decreto decae y todo sigue igual.',
        titulo: 'Si no sale, <span class="res">todo igual</span>.',
        cara: 'sorprendida', objeto: { tipo: 'recibo', etiqueta: 'Real Decreto-ley 43/2026', valor: 'Pierde su vigencia', nota: 'Si no se convalida' }, camara: 'objeto', sonido: 'pop',
      },
      {
        voz: 'Si sale, quien facture hasta ochenta y cinco mil euros hará un solo IVA al año.',
        titulo: 'Hasta <span class="res">85.000&nbsp;€</span>, IVA anual.',
        quien: 'carmen', cara: 'neutral', objeto: { tipo: 'grafica', etiqueta: 'Declaraciones de IVA', antes: '4 al año', ahora: '1 al año' }, camara: 'objeto', sonido: 'ding',
        fuente: 'Fuente: Real Decreto-ley 43/2026 (BOE).',
      },
      {
        voz: 'Lola ya lo tiene apuntado: se pide en marzo, con el modelo cero treinta y seis.',
        titulo: 'Se pide en <span class="res">marzo</span>.',
        cara: 'contenta', objeto: { tipo: 'movil', app: 'Agencia Tributaria', accion: 'Modelo 036: IVA anual', ok: 'Apuntado para marzo' }, camara: 'cerca', sonido: 'ding',
        fuente: 'Para 2027, se elige en marzo con el modelo 036.',
      },
      {
        voz: 'Comenta IVA y te envío lo que cambia.',
        titulo: 'Te lo envío por mensaje.',
        cara: 'contenta', camara: 'lejos', cierre: true,
      },
    ],
    palabra: 'IVA',
    regalo: 'y te envío lo que cambia y cuándo se pide',
    mensaje:
      'Hola, aquí tienes lo que cambia y cuándo se pide: 1) IVA anual voluntario si tu volumen de operaciones del año anterior no pasó de 85.000 €. 2) Hacienda calcula tres pagos a cuenta (abril, julio y octubre), cada uno de una cuarta parte de la cuota del año anterior; la declaración de 2027 se presenta en enero de 2028. 3) Para 2027 se pide en marzo con el modelo 036. 4) Depende de que se convalidara el Real Decreto-ley 43/2026 el 22-12: confírmalo con tu asesor. Fuente: Real Decreto-ley 43/2026. Si quieres que Nexa te avise de lo que cambia para tu negocio, la beta es gratuita: https://nexa-web.app/acceso?utm_source=instagram&utm_medium=comentario&utm_campaign=iva-22-12',
    caption:
      'Lola podría hacer el IVA una vez al año en lugar de cuatro.\n\nComenta IVA y te envío lo que cambia y cuándo se pide por mensaje.\n\nEl Real Decreto-ley 43/2026 crea una declaración anual de IVA voluntaria para quien no supere 85.000 € de volumen de operaciones, desde el 1 de enero de 2027. Hoy, 22 de diciembre, la Diputación Permanente del Congreso vota si lo convalida: si no, decae. Lola es un personaje; el decreto es real (fuente: Real Decreto-ley 43/2026, BOE).\n\nBeta gratuita, enlace en la biografía.\n\n#autonomos #pymes #iva #hosteleria #hacienda',
  },
  {
    slug: 'h03-javi-iban-falso',
    pilar: 'seguridad',
    chip: 'El caso de Javi',
    personaje: 'javi',
    escenario: 'taller',
    escenas: [
      {
        voz: 'La factura que recibe Javi es real. El IBAN, no.',
        titulo: 'La factura es real. <span class="res">El IBAN, no</span>.',
        cara: 'neutral', camara: 'lejos',
      },
      {
        voz: 'Javi tiene un taller, y le llega un correo de su proveedor de recambios.',
        titulo: 'Un correo de su <span class="res">proveedor</span>.',
        cara: 'neutral', objeto: { tipo: 'movil', app: 'Correo', accion: 'Factura de recambios', ok: 'Recibida' }, camara: 'objeto', sonido: 'pop',
      },
      {
        voz: 'La factura cuadra, pero le pide que pague en una cuenta nueva.',
        titulo: 'Pague en <span class="res">otra cuenta</span>.',
        cara: 'preocupada', bocadillo: '¿Han cambiado de banco?',
        objeto: { tipo: 'recibo', etiqueta: 'Factura de recambios', valor: 'IBAN nuevo', nota: 'Pague aquí desde ahora' }, camara: 'cerca', sonido: 'papel',
      },
      {
        voz: 'Con un correo así, una empresa de Palma pagó doce mil euros a estafadores.',
        titulo: '<span class="res">12.000&nbsp;€</span> a una cuenta falsa.',
        cara: 'sorprendida', objeto: { tipo: 'recibo', etiqueta: 'Empresa de Palma', valor: '12.000 € perdidos', nota: 'Caso real' }, camara: 'objeto', sonido: 'pop',
        fuente: 'Fuente: Guardia Civil, 14-12-2026.',
      },
      {
        voz: 'La clave: llama al número que ya tenías, nunca al del correo. Si no lo confirman, no pagas.',
        titulo: 'Llama al número <span class="res">de siempre</span>.',
        quien: 'carmen', cara: 'neutral', objeto: { tipo: 'movil', app: 'Teléfono', accion: 'Llamar al proveedor', ok: 'Número de tu agenda' }, camara: 'objeto', sonido: 'ding',
        fuente: 'Fuente: Guardia Civil e INCIBE.',
      },
      {
        voz: 'Javi llamó. Su proveedor no había cambiado de banco: el correo era falso.',
        titulo: 'Era <span class="res">falso</span>.',
        cara: 'contenta', objeto: { tipo: 'recibo', etiqueta: 'Transferencia', valor: 'Pago parado', nota: 'Correo falso' }, camara: 'cerca', sonido: 'ding',
      },
      {
        voz: 'Comenta IBAN y te envío los pasos.',
        titulo: 'Te lo envío por mensaje.',
        cara: 'contenta', camara: 'lejos', cierre: true,
      },
    ],
    palabra: 'IBAN',
    regalo: 'y te envío los pasos para comprobar una factura',
    mensaje:
      'Hola, aquí tienes los pasos para comprobar una factura: 1) Si un proveedor te pide pagar en una cuenta nueva, para el pago. 2) Llámale al número que ya tenías en tu agenda o en una factura anterior, nunca al del correo. 3) Desconfía de las prisas y de los IBAN de otro país. 4) Usa la verificación del beneficiario de tu banco, gratuita en transferencias en euros. 5) Si ya has pagado, llama a tu banco al momento, denuncia y llama al 017 de INCIBE. Fuente: Guardia Civil e INCIBE. Si quieres que Nexa te avise de lo que cambia para tu negocio, la beta es gratuita: https://nexa-web.app/acceso?utm_source=instagram&utm_medium=comentario&utm_campaign=iban-22-12',
    caption:
      'La factura es real. El IBAN, no.\n\nComenta IBAN y te envío los pasos para comprobar una factura por mensaje.\n\nLa Guardia Civil investiga dos estafas de 17.000 € en total con facturas de proveedores alteradas: una empresa de Palma pagó 12.000 € a una cuenta falsa. Antes de pagar en un IBAN nuevo, llama al número que ya tenías. Javi es un personaje; el caso es real (fuente: Guardia Civil, 14-12-2026, e INCIBE).\n\nBeta gratuita, enlace en la biografía.\n\n#autonomos #pymes #ciberseguridad #estafas #talleres',
  },
  {
    slug: 'h04-marta-modulos-31-12',
    pilar: 'ayudas',
    chip: 'El caso de Marta',
    personaje: 'marta',
    escenario: 'peluqueria',
    escenas: [
      {
        voz: 'Marta tiene hasta el treinta y uno para salir de módulos.',
        titulo: 'Marta decide <span class="res">antes del 31</span>.',
        cara: 'neutral', camara: 'lejos',
      },
      {
        voz: 'Es peluquera, y paga su IRPF por módulos, según su local y su personal.',
        titulo: 'Paga por <span class="res">módulos</span>.',
        cara: 'neutral', objeto: { tipo: 'recibo', etiqueta: 'IRPF por módulos', valor: 'Según su local', nota: 'Estimación objetiva' }, camara: 'objeto', sonido: 'papel',
      },
      {
        voz: 'Este año ha tenido muchos gastos, y duda si le compensa seguir así.',
        titulo: '¿Le <span class="res">compensa</span> seguir?',
        cara: 'preocupada', bocadillo: '¿Y si pago de más?',
        objeto: { tipo: 'recibo', etiqueta: 'Gastos de 2026', valor: 'Más altos', nota: 'Obras en el local' }, camara: 'cerca', sonido: 'pop',
      },
      {
        voz: 'Y el plazo para salir de módulos en dos mil veintisiete acaba el treinta y uno.',
        titulo: 'Se acaba el <span class="res">31 de diciembre</span>.',
        cara: 'sorprendida', objeto: { tipo: 'calendario', mes: 'Diciembre', dia: '31', nota: 'Renuncia para 2027' }, camara: 'objeto', sonido: 'tic',
      },
      {
        voz: 'La clave: puede seguir hasta doscientos cincuenta mil euros de ingresos. Para salir, modelo cero treinta y seis.',
        titulo: 'Límite: <span class="res">250.000&nbsp;€</span>.',
        quien: 'carmen', cara: 'neutral', objeto: { tipo: 'recibo', etiqueta: 'Límites para 2027', valor: '250.000 € de ingresos', nota: '125.000 € a empresas' }, camara: 'objeto', sonido: 'ding',
        fuente: 'Fuente: Real Decreto-ley 43/2026, convalidado el 22-12.',
      },
      {
        voz: 'Marta hizo cuentas con su gestora y presentó el cero treinta y seis a tiempo.',
        titulo: 'Decidido <span class="res">a tiempo</span>.',
        cara: 'contenta', objeto: { tipo: 'movil', app: 'Agencia Tributaria', accion: 'Modelo 036: renuncia a módulos', ok: 'Presentado' }, camara: 'cerca', sonido: 'ding',
        fuente: 'Plazo: hasta el 31-12-2026, con efectos en 2027.',
      },
      {
        voz: 'Comenta módulos y te envío los límites y los pasos.',
        titulo: 'Te lo envío por mensaje.',
        cara: 'contenta', camara: 'lejos', cierre: true,
      },
    ],
    palabra: 'MÓDULOS',
    regalo: 'y te envío los límites y los pasos',
    mensaje:
      'Hola, aquí tienes los límites y los pasos: 1) Para seguir en módulos en 2027: hasta 250.000 € de ingresos, 125.000 € facturados a empresas y profesionales y 250.000 € de compras (Real Decreto-ley 43/2026, convalidado el 22-12). 2) Para salir, presenta el modelo 036 antes del 31-12-2026 en la sede de la Agencia Tributaria. 3) Haz cuentas antes con tus gastos reales: por regla general, la renuncia obliga varios años. Confírmalo con tu asesor. Fuente: Agencia Tributaria y Real Decreto-ley 43/2026. Si quieres que Nexa te avise de lo que cambia para tu negocio, la beta es gratuita: https://nexa-web.app/acceso?utm_source=instagram&utm_medium=comentario&utm_campaign=modulos-23-12',
    caption:
      'Si tributas por módulos, tienes hasta el 31 de diciembre para decidir si sigues en 2027.\n\nComenta MÓDULOS y te envío los límites y los pasos por mensaje.\n\nEl Real Decreto-ley 43/2026, convalidado el 22 de diciembre, mantiene para 2027 los límites de 250.000 € de ingresos y 125.000 € facturados a empresas. La renuncia se presenta con el modelo 036 hasta el 31-12. Marta es un personaje; el plazo es real (fuente: Real Decreto-ley 43/2026 y Agencia Tributaria).\n\nBeta gratuita, enlace en la biografía.\n\n#autonomos #pymes #modulos #hacienda #peluqueria',
  },
  {
    slug: 'h05-lola-decreto-aprobado',
    pilar: 'ayudas',
    chip: 'El caso de Lola',
    personaje: 'lola',
    escenario: 'bar',
    escenas: [
      {
        voz: '¡Aprobado! El Congreso ha dicho que sí al decreto de autónomos y trae cuatro cambios que notarás en el bolsillo.',
        titulo: 'Decreto de autónomos: <span class="res">¡aprobado!</span>',
        cara: 'sorprendida', camara: 'lejos',
      },
      {
        voz: 'Uno: el IVA, una vez al año si facturas hasta ochenta y cinco mil euros.',
        titulo: '1. IVA <span class="res">una vez al año</span>.',
        quien: 'carmen', cara: 'neutral', objeto: { tipo: 'recibo', etiqueta: 'IVA anual', valor: 'Hasta 85.000 €', nota: 'Voluntario' }, camara: 'objeto', sonido: 'papel',
      },
      {
        voz: 'Pero ojo, sigues pagando en abril, en julio y en octubre. Es voluntario y se pide en marzo.',
        titulo: 'Ojo: pagas en <span class="res">abril, julio y octubre</span>.',
        cara: 'preocupada', bocadillo: '¿Y sigo pagando?',
        objeto: { tipo: 'recibo', etiqueta: 'Pagos a cuenta', valor: 'Abril, julio, octubre', nota: 'Se pide en marzo' }, camara: 'cerca', sonido: 'pop',
      },
      {
        voz: 'Dos: los gastos difíciles de justificar. En la renta de este año restas el diez por ciento, en vez del cinco, con un tope de tres mil euros.',
        titulo: '2. Gastos: <span class="res">10&nbsp;%</span>, no 5&nbsp;%.',
        quien: 'carmen', cara: 'neutral', objeto: { tipo: 'recibo', etiqueta: 'Difícil justificación', valor: '10 % (antes 5 %)', nota: 'Tope 3.000 €' }, camara: 'objeto', sonido: 'ding',
      },
      {
        voz: 'Tres: el pago trimestral del IRPF baja del veinte al diecinueve por ciento.',
        titulo: '3. IRPF: <span class="res">19&nbsp;%</span>.',
        quien: 'carmen', cara: 'neutral', objeto: { tipo: 'grafica', etiqueta: 'Pago trimestral del IRPF', antes: '20 %', ahora: '19 %' }, camara: 'objeto', sonido: 'tic',
      },
      {
        voz: 'Si ganas seis mil euros en un trimestre, pagas sesenta menos.',
        titulo: '<span class="res">60&nbsp;€ menos</span> al trimestre.',
        cara: 'contenta', objeto: { tipo: 'recibo', etiqueta: 'Trimestre de 6.000 €', valor: '60 € menos', nota: 'Desde 2027' }, camara: 'cerca', sonido: 'ding',
      },
      {
        voz: 'Y cuatro: Verifactu se retrasa hasta octubre de dos mil veintiocho.',
        titulo: '4. Verifactu, a <span class="res">octubre de 2028</span>.',
        quien: 'carmen', cara: 'neutral', objeto: { tipo: 'calendario', mes: 'Octubre de 2028', dia: '6', nota: 'Verifactu' }, camara: 'objeto', sonido: 'tic',
        fuente: 'Fuente: Real Decreto-ley 43/2026, convalidado el 22-12.',
      },
      {
        voz: 'Comenta decreto y te envío los cuatro cambios.',
        titulo: 'Te lo envío por mensaje.',
        cara: 'contenta', camara: 'lejos', cierre: true,
      },
    ],
    palabra: 'DECRETO',
    regalo: 'y te envío los cuatro cambios con sus fechas',
    mensaje:
      'Hola, aquí tienes los cuatro cambios: 1) IVA anual voluntario hasta 85.000 €: pagos a cuenta en abril, julio y octubre; se pide en marzo de 2027 (modelo 036). 2) Gastos de difícil justificación: 10 % en vez de 5 %, tope de 3.000 €, en la renta de 2026. 3) Pago fraccionado del IRPF: del 20 al 19 % desde 2027. 4) Verifactu, aplazado al 6-10-2028. Fuente: Real Decreto-ley 43/2026, convalidado el 22-12. Si quieres que Nexa te avise de lo que cambia para tu negocio, la beta es gratuita: https://nexa-web.app/acceso?utm_source=instagram&utm_medium=comentario&utm_campaign=decreto-23-12',
    caption:
      'Aprobado el decreto de autónomos: cuatro cambios que notarás en el bolsillo.\n\nComenta DECRETO y te envío los cuatro cambios con sus fechas por mensaje.\n\nIVA anual voluntario hasta 85.000 €, gastos de difícil justificación al 10 % (tope de 3.000 €), pago fraccionado del IRPF al 19 % y Verifactu aplazado a octubre de 2028. Lola es un personaje; los cambios son reales (fuente: Real Decreto-ley 43/2026, convalidado por la Diputación Permanente del Congreso el 22-12-2026).\n\nBeta gratuita, enlace en la biografía.\n\n#autonomos #pymes #iva #irpf #verifactu',
  },
  {
    slug: 'h06-javi-paquete-retenido',
    pilar: 'seguridad',
    chip: 'El caso de Javi',
    personaje: 'javi',
    escenario: 'taller',
    escenas: [
      {
        voz: 'A Javi le llega un SMS: su paquete está retenido.',
        titulo: 'Su paquete, <span class="res">retenido</span>.',
        cara: 'neutral', camara: 'lejos',
      },
      {
        voz: 'Tiene un taller, y en Navidad le llegan recambios por mensajería casi cada día.',
        titulo: 'Recambios <span class="res">en camino</span>.',
        cara: 'neutral', objeto: { tipo: 'movil', app: 'Mensajería', accion: 'Recambios de freno', ok: 'En reparto' }, camara: 'objeto', sonido: 'pop',
      },
      {
        voz: 'El mensaje le pide pagar un euro con noventa y nueve para entregarlo hoy.',
        titulo: 'Pague <span class="res">1,99&nbsp;€</span> y llega hoy.',
        cara: 'preocupada', bocadillo: '¿Por 1,99 €?',
        objeto: { tipo: 'recibo', etiqueta: 'SMS de entrega', valor: 'Pague 1,99 €', nota: 'Enlace en el mensaje' }, camara: 'cerca', sonido: 'papel',
      },
      {
        voz: 'FACUA avisa esta Navidad: se multiplican los SMS que suplantan a empresas de paquetería.',
        titulo: 'SMS falsos de <span class="res">paquetería</span>.',
        cara: 'sorprendida', objeto: { tipo: 'calendario', mes: 'Diciembre', dia: '21', nota: 'Aviso de FACUA' }, camara: 'objeto', sonido: 'tic',
        fuente: 'Fuente: FACUA, 21-12-2026.',
      },
      {
        voz: 'La clave: no pulses el enlace. Mira el envío en la web o la app oficial.',
        titulo: 'Solo en la <span class="res">app oficial</span>.',
        quien: 'carmen', cara: 'neutral', objeto: { tipo: 'movil', app: 'App oficial', accion: 'Buscar el n.º de envío', ok: 'Nada que pagar' }, camara: 'objeto', sonido: 'ding',
        fuente: 'Fuente: FACUA. Dudas: 017 de INCIBE, gratuito.',
      },
      {
        voz: 'Javi lo miró en la app: el recambio llegaba mañana, y sin pagar nada.',
        titulo: 'Sin <span class="res">nada que pagar</span>.',
        cara: 'contenta', objeto: { tipo: 'recibo', etiqueta: 'Recambios de freno', valor: 'Llega mañana', nota: 'Sin pagos pendientes' }, camara: 'cerca', sonido: 'ding',
      },
      {
        voz: 'Comenta paquete y te envío las señales.',
        titulo: 'Te lo envío por mensaje.',
        cara: 'contenta', camara: 'lejos', cierre: true,
      },
    ],
    palabra: 'PAQUETE',
    regalo: 'y te envío las señales y qué hacer',
    mensaje:
      'Hola, aquí tienes las señales y qué hacer: 1) Señales: un SMS o correo que pide pagar unos euros para entregar un paquete, con prisa («hoy») y un enlace raro. 2) No pulses el enlace: busca el envío en la web o la app oficial de la empresa, escribiendo tú la dirección. 3) Si ya has metido la tarjeta, llama a tu banco para bloquearla y denuncia. 4) Dudas: 017 de INCIBE, gratuito. Fuente: FACUA (21-12-2026) e INCIBE. Si quieres que Nexa te avise de lo que cambia para tu negocio, la beta es gratuita: https://nexa-web.app/acceso?utm_source=instagram&utm_medium=comentario&utm_campaign=paquete-24-12',
    caption:
      '¿Te ha llegado un SMS de «paquete retenido» que pide pagar 1,99 €? No pulses el enlace.\n\nComenta PAQUETE y te envío las señales y qué hacer por mensaje.\n\nFACUA alerta de que esta Navidad se multiplican los SMS que suplantan a empresas de mensajería y paquetería. Consulta siempre el envío en la web o la app oficial. Javi es un personaje; el aviso es real (fuente: FACUA, 21-12-2026).\n\nBeta gratuita, enlace en la biografía.\n\n#autonomos #pymes #ciberseguridad #estafas #talleres',
  },
  {
    slug: 'h07-marta-donativo-31-12',
    pilar: 'ayudas',
    chip: 'El caso de Marta',
    personaje: 'marta',
    escenario: 'peluqueria',
    escenas: [
      {
        voz: 'Marta dona cada Navidad, pero no se lo desgrava.',
        titulo: 'Marta dona, pero <span class="res">no desgrava</span>.',
        cara: 'neutral', camara: 'lejos',
      },
      {
        voz: 'Es peluquera, y este año quiere dar doscientos cincuenta euros a una ONG.',
        titulo: 'Este año, <span class="res">250&nbsp;€</span>.',
        cara: 'contenta', objeto: { tipo: 'recibo', etiqueta: 'Donativo de Navidad', valor: '250 €', nota: 'A una ONG' }, camara: 'objeto', sonido: 'pop',
      },
      {
        voz: 'Siempre lo deja en la hucha, en efectivo y sin dar su nombre.',
        titulo: 'En la hucha, <span class="res">sin nombre</span>.',
        cara: 'preocupada', bocadillo: '¿Eso se puede desgravar?',
        objeto: { tipo: 'recibo', etiqueta: 'Hucha', valor: 'Sin certificado', nota: 'Hacienda no lo ve' }, camara: 'cerca', sonido: 'papel',
      },
      {
        voz: 'Y para la renta de este año solo cuenta lo que done antes del treinta y uno de diciembre.',
        titulo: 'Antes del <span class="res">31 de diciembre</span>.',
        cara: 'sorprendida', objeto: { tipo: 'calendario', mes: 'Diciembre', dia: '31', nota: 'Renta de 2026' }, camara: 'objeto', sonido: 'tic',
      },
      {
        voz: 'La clave: de los primeros doscientos cincuenta euros, Hacienda te devuelve el ochenta por ciento.',
        titulo: 'Te devuelven el <span class="res">80&nbsp;%</span>.',
        quien: 'carmen', cara: 'neutral', objeto: { tipo: 'grafica', etiqueta: 'Lo que le cuesta', antes: '250 €', ahora: '50 €' }, camara: 'objeto', sonido: 'ding',
        fuente: 'Fuente: Ley 49/2002, art. 19 (Agencia Tributaria).',
      },
      {
        voz: 'Marta donó con su DNI a una ONG acogida a la ley. Le cuesta cincuenta euros.',
        titulo: 'Le cuesta <span class="res">50&nbsp;€</span>.',
        cara: 'contenta', objeto: { tipo: 'movil', app: 'Donativo', accion: 'Donar con DNI', ok: 'Certificado' }, camara: 'objeto', sonido: 'ding',
      },
      {
        voz: 'Comenta donativo y te envío los pasos.',
        titulo: 'Te lo envío por mensaje.',
        cara: 'contenta', camara: 'lejos', cierre: true,
      },
    ],
    palabra: 'DONATIVO',
    regalo: 'y te envío los pasos para desgravarlo',
    mensaje:
      'Hola, aquí tienes los pasos para desgravar un donativo: 1) Dona antes del 31-12 a una entidad acogida a la Ley 49/2002 (ONG, fundación) para la renta de 2026. 2) Da tu nombre y DNI: la entidad lo comunica a Hacienda y te da el certificado. 3) Deducción: 80 % de los primeros 250 € y 40 % del resto (45 % si donas a la misma entidad tres años seguidos), con el límite del 10 % de tu base liquidable. Fuente: Ley 49/2002, art. 19, y Agencia Tributaria. Si quieres que Nexa te avise de lo que cambia para tu negocio, la beta es gratuita: https://nexa-web.app/acceso?utm_source=instagram&utm_medium=comentario&utm_campaign=donativo-25-12',
    caption:
      'Si donas en Navidad sin dar tu DNI, pierdes la deducción.\n\nComenta DONATIVO y te envío los pasos para desgravarlo por mensaje.\n\nDe los primeros 250 € que dones a una entidad acogida a la Ley 49/2002, Hacienda te devuelve el 80 % en la renta: 250 € te cuestan 50 €. Para la renta de 2026, el donativo tiene que hacerse antes del 31-12. Marta es un personaje; la deducción es real (fuente: Ley 49/2002, art. 19, y Agencia Tributaria).\n\nBeta gratuita, enlace en la biografía.\n\n#autonomos #pymes #irpf #renta2026 #peluqueria',
  },
  {
    slug: 'h08-javi-furgoneta-electrica',
    pilar: 'ayudas',
    chip: 'El caso de Javi',
    personaje: 'javi',
    escenario: 'taller',
    escenas: [
      {
        voz: 'Javi puede perder la ventaja fiscal de su furgoneta eléctrica.',
        titulo: 'Javi puede <span class="res">perder</span> su ventaja.',
        cara: 'neutral', camara: 'lejos',
      },
      {
        voz: 'Tiene un taller y ha encargado una furgoneta eléctrica nueva para el negocio.',
        titulo: 'Una furgoneta <span class="res">eléctrica</span>.',
        cara: 'contenta', objeto: { tipo: 'recibo', etiqueta: 'Pedido', valor: 'Furgoneta eléctrica', nota: 'Para el taller' }, camara: 'objeto', sonido: 'pop',
      },
      {
        voz: 'Pero el concesionario se la entrega en enero, y él no tiene prisa.',
        titulo: 'Se la entregan <span class="res">en enero</span>.',
        cara: 'preocupada', bocadillo: '¿Qué más da enero?',
        objeto: { tipo: 'calendario', mes: 'Enero', dia: '15', nota: 'Entrega prevista' }, camara: 'cerca', sonido: 'papel',
      },
      {
        voz: 'Sí que importa: la ventaja solo vale si la furgoneta funciona antes del treinta y uno de diciembre.',
        titulo: 'Solo antes del <span class="res">31 de diciembre</span>.',
        cara: 'sorprendida', objeto: { tipo: 'calendario', mes: 'Diciembre', dia: '31', nota: 'Fin de la ventaja' }, camara: 'objeto', sonido: 'tic',
      },
      {
        voz: 'La clave: con la libertad de amortización, puede restar todo su precio como gasto este año.',
        titulo: 'Todo el precio, <span class="res">gasto de 2026</span>.',
        quien: 'carmen', cara: 'neutral', objeto: { tipo: 'grafica', etiqueta: 'Beneficio que tributa', antes: 'Sin ella', ahora: 'Con ella' }, camara: 'objeto', sonido: 'ding',
        fuente: 'Fuente: Real Decreto-ley 2/2026 y Agencia Tributaria.',
      },
      {
        voz: 'Javi pidió que se la entregaran y matricularan esta semana. Ya la usa en el taller.',
        titulo: 'Matriculada <span class="res">a tiempo</span>.',
        cara: 'contenta', objeto: { tipo: 'movil', app: 'Entrega', accion: 'Antes del 31-12', ok: 'Matriculada' }, camara: 'cerca', sonido: 'ding',
      },
      {
        voz: 'Comenta furgoneta y te envío los requisitos.',
        titulo: 'Te lo envío por mensaje.',
        cara: 'contenta', camara: 'lejos', cierre: true,
      },
    ],
    palabra: 'FURGONETA',
    regalo: 'y te envío los requisitos para aplicarla',
    mensaje:
      'Hola, aquí tienes los requisitos de la libertad de amortización: 1) Vehículo nuevo eléctrico o híbrido enchufable (BEV, REEV, PHEV o de pila de combustible), afecto a tu actividad. 2) Tiene que entrar en funcionamiento (entregado y matriculado) antes del 31-12-2026. 3) Solo en estimación directa (no en módulos): restas todo su coste como gasto en la renta de 2026. 4) La deducción del 15 % no vale para vehículos del negocio. Fuente: Real Decreto-ley 2/2026 y Agencia Tributaria. Si quieres que Nexa te avise de lo que cambia para tu negocio, la beta es gratuita: https://nexa-web.app/acceso?utm_source=instagram&utm_medium=comentario&utm_campaign=furgoneta-26-12',
    caption:
      'Si tu furgoneta eléctrica llega en enero, pierdes la libertad de amortización de 2026.\n\nComenta FURGONETA y te envío los requisitos para aplicarla por mensaje.\n\nHacienda prorrogó hasta 2026 la libertad de amortización para vehículos nuevos eléctricos e híbridos enchufables afectos a la actividad: en estimación directa, puedes restar todo su coste como gasto si entra en funcionamiento antes del 31-12. Javi es un personaje; el plazo es real (fuente: Real Decreto-ley 2/2026, Agencia Tributaria y Autónomos y Emprendedor, 22-12-2026).\n\nBeta gratuita, enlace en la biografía.\n\n#autonomos #pymes #irpf #vehiculoelectrico #talleres',
  },
  {
    slug: 'h09-lola-correo-hacienda',
    pilar: 'seguridad',
    chip: 'El caso de Lola',
    personaje: 'lola',
    escenario: 'bar',
    escenas: [
      {
        voz: 'A Lola le llega un correo de Hacienda: le devuelven dinero.',
        titulo: 'Hacienda le <span class="res">devuelve dinero</span>.',
        cara: 'neutral', camara: 'lejos',
      },
      {
        voz: 'Tiene un bar, y el correo le pide su número de cuenta para hacer la devolución.',
        titulo: 'Le piden su <span class="res">cuenta</span>.',
        cara: 'sorprendida', objeto: { tipo: 'recibo', etiqueta: 'Correo de «Hacienda»', valor: 'Devolución pendiente', nota: 'Pide tu número de cuenta' }, camara: 'objeto', sonido: 'papel',
      },
      {
        voz: 'Y le mete prisa: si no lo confirma hoy, pierde la devolución.',
        titulo: 'Si no confirma, <span class="res">la pierde</span>.',
        cara: 'preocupada', bocadillo: '¿Y si es verdad?',
        objeto: { tipo: 'reloj', etiqueta: 'Plazo del correo', texto: 'Confirme hoy o la pierde' }, camara: 'cerca', sonido: 'tic',
      },
      {
        voz: 'Los consumidores avisan: hay una oleada de correos falsos que se hacen pasar por Hacienda.',
        titulo: 'Una oleada de <span class="res">correos falsos</span>.',
        cara: 'sorprendida', objeto: { tipo: 'calendario', mes: 'Diciembre', dia: '26', nota: 'Nuevo aviso' }, camara: 'objeto', sonido: 'pop',
        fuente: 'Fuente: Asociación Española de Consumidores, 26-12-2026.',
      },
      {
        voz: 'La clave: Hacienda nunca pide tu cuenta por correo. Entra tú en su sede electrónica.',
        titulo: 'Hacienda <span class="res">nunca</span> lo pide por correo.',
        quien: 'carmen', cara: 'neutral', objeto: { tipo: 'movil', app: 'Sede de la AEAT', accion: 'Mis devoluciones', ok: 'Nada pendiente' }, camara: 'objeto', sonido: 'ding',
        fuente: 'Fuente: Agencia Tributaria, aviso sobre phishing.',
      },
      {
        voz: 'Lola entró ella misma en la sede: no tenía ninguna devolución pendiente.',
        titulo: 'El correo era <span class="res">falso</span>.',
        cara: 'contenta', objeto: { tipo: 'recibo', etiqueta: 'Correo de «Hacienda»', valor: 'Falso', nota: 'Borrado sin pulsar' }, camara: 'cerca', sonido: 'ding',
      },
      {
        voz: 'Comenta Hacienda y te envío las señales.',
        titulo: 'Te lo envío por mensaje.',
        cara: 'contenta', camara: 'lejos', cierre: true,
      },
    ],
    palabra: 'HACIENDA',
    regalo: 'y te envío las señales y qué hacer',
    mensaje:
      'Hola, aquí tienes las señales y qué hacer: 1) Señales: un correo o SMS «de Hacienda» que anuncia una devolución, pide tu cuenta o tu tarjeta y mete prisa. 2) Hacienda nunca pide cuentas ni tarjetas por correo o SMS, ni manda enlaces para cobrar: no pulses; escribe tú sede.agenciatributaria.gob.es. 3) Si ya diste datos, llama a tu banco y cambia tus claves. 4) Dudas: 017 de INCIBE, gratuito. Fuente: Agencia Tributaria y Asociación Española de Consumidores (26-12-2026). Si quieres que Nexa te avise de lo que cambia para tu negocio, la beta es gratuita: https://nexa-web.app/acceso?utm_source=instagram&utm_medium=comentario&utm_campaign=hacienda-27-12',
    caption:
      '¿Un correo de Hacienda que te devuelve dinero y pide tu cuenta? Es falso.\n\nComenta HACIENDA y te envío las señales y qué hacer por mensaje.\n\nLa Asociación Española de Consumidores alerta de una oleada de correos que suplantan a la Agencia Tributaria con falsas devoluciones para robar datos bancarios. Hacienda nunca pide números de cuenta ni de tarjeta por correo o SMS: consulta tus trámites solo en su sede electrónica. Lola es un personaje; el aviso es real (fuente: Asociación Española de Consumidores, 26-12-2026, y Agencia Tributaria).\n\nBeta gratuita, enlace en la biografía.\n\n#autonomos #pymes #ciberseguridad #estafas #hacienda',
  },
  {
    slug: 'h10-marta-salario-minimo',
    pilar: 'ayudas',
    chip: 'El caso de Marta',
    personaje: 'marta',
    escenario: 'peluqueria',
    escenas: [
      {
        voz: 'Marta tiene que subir el sueldo de su ayudante en enero.',
        titulo: 'Marta tiene que <span class="res">subir un sueldo</span>.',
        cara: 'neutral', camara: 'lejos',
      },
      {
        voz: 'Es peluquera, y su ayudante cobra el salario mínimo: mil doscientos veintiún euros.',
        titulo: 'Su ayudante cobra <span class="res">el mínimo</span>.',
        cara: 'contenta', objeto: { tipo: 'recibo', etiqueta: 'Nómina de diciembre', valor: '1.221 €', nota: 'Salario mínimo de 2026' }, camara: 'objeto', sonido: 'papel',
      },
      {
        voz: 'Pensaba hacer la nómina de enero igual que la de diciembre.',
        titulo: 'La nómina de enero, <span class="res">igual</span>.',
        cara: 'preocupada', bocadillo: '¿Cambia algo en enero?',
        objeto: { tipo: 'calendario', mes: 'Enero', dia: '31', nota: 'Primera nómina de 2027' }, camara: 'cerca', sonido: 'tic',
      },
      {
        voz: 'Pero el uno de enero el salario mínimo sube un cinco coma tres por ciento.',
        titulo: 'Sube un <span class="res">5,3&nbsp;%</span>.',
        cara: 'sorprendida', objeto: { tipo: 'calendario', mes: 'Enero', dia: '1', nota: 'Nuevo salario mínimo' }, camara: 'objeto', sonido: 'pop',
      },
      {
        voz: 'La clave: en dos mil veintisiete, el mínimo es de mil doscientos ochenta y seis euros al mes.',
        titulo: '<span class="res">1.286&nbsp;€</span> al mes, 14 pagas.',
        quien: 'carmen', cara: 'neutral', objeto: { tipo: 'recibo', etiqueta: 'Salario mínimo 2027', valor: '1.286 €', nota: 'Al mes, 14 pagas' }, camara: 'objeto', sonido: 'ding',
        fuente: 'Fuente: Real Decreto 1013/2026 (BOE, 19-11-2026).',
      },
      {
        voz: 'Marta avisó a su gestoría: la nómina de enero ya sale con la subida.',
        titulo: 'Nómina de enero, <span class="res">al día</span>.',
        cara: 'contenta', objeto: { tipo: 'movil', app: 'Nóminas', accion: 'Actualizar enero', ok: 'Al día' }, camara: 'objeto', sonido: 'ding',
      },
      {
        voz: 'Comenta nómina y te envío las cifras.',
        titulo: 'Te lo envío por mensaje.',
        cara: 'contenta', camara: 'lejos', cierre: true,
      },
    ],
    palabra: 'NÓMINA',
    regalo: 'y te envío las cifras y qué revisar',
    mensaje:
      'Hola, aquí tienes las cifras y qué revisar: 1) Desde el 1-01-2027, el salario mínimo es de 1.286 € al mes en 14 pagas (18.004 € al año; 42,87 € al día), un 5,3 % más que en 2026. 2) Revisa la nómina de enero de quien cobre menos de 18.004 € al año, sumando todo lo que cobra. 3) Si ya cobra más en cómputo anual con complementos, la subida puede no aplicarse: compruébalo con tu gestoría. Fuente: Real Decreto 1013/2026 (BOE, 19-11-2026). Si quieres que Nexa te avise de lo que cambia para tu negocio, la beta es gratuita: https://nexa-web.app/acceso?utm_source=instagram&utm_medium=comentario&utm_campaign=nomina-28-12',
    caption:
      'Si tienes empleados con el salario mínimo, su nómina de enero tiene que subir.\n\nComenta NÓMINA y te envío las cifras y qué revisar por mensaje.\n\nEl Real Decreto 1013/2026 fija el salario mínimo de 2027 en 1.286 € al mes en 14 pagas (18.004 € al año), un 5,3 % más, desde el 1 de enero. Marta es un personaje; la subida es real (fuente: Real Decreto 1013/2026, BOE 19-11-2026).\n\nBeta gratuita, enlace en la biografía.\n\n#autonomos #pymes #salariominimo #nominas #peluqueria',
  },
  {
    slug: 'h11-javi-criterio-caja',
    pilar: 'ayudas',
    chip: 'El caso de Javi',
    personaje: 'javi',
    escenario: 'taller',
    escenas: [
      {
        voz: 'Javi paga a Hacienda un IVA que todavía no ha cobrado.',
        titulo: 'Javi paga IVA <span class="res">que no ha cobrado</span>.',
        cara: 'neutral', camara: 'lejos',
      },
      {
        voz: 'Tiene un taller y repara las furgonetas de una empresa, que le paga a noventa días.',
        titulo: 'Le pagan <span class="res">a 90 días</span>.',
        cara: 'contenta', objeto: { tipo: 'recibo', etiqueta: 'Factura a empresa', valor: 'Cobro a 90 días', nota: 'Reparación de furgonetas' }, camara: 'objeto', sonido: 'papel',
      },
      {
        voz: 'Pero el IVA de esa factura lo ingresa en el trimestre, la haya cobrado o no.',
        titulo: 'El IVA, <span class="res">cobre o no</span>.',
        cara: 'preocupada', bocadillo: '¿Y si no me pagan?',
        objeto: { tipo: 'reloj', etiqueta: 'Cobro de la factura', texto: 'Todavía sin cobrar' }, camara: 'cerca', sonido: 'tic',
      },
      {
        voz: 'Este trimestre ha adelantado de su bolsillo el IVA de facturas pendientes.',
        titulo: 'IVA pagado <span class="res">de su bolsillo</span>.',
        cara: 'sorprendida', objeto: { tipo: 'grafica', etiqueta: 'Dinero en caja', antes: 'Antes', ahora: 'Tras el IVA' }, camara: 'objeto', sonido: 'pop',
      },
      {
        voz: 'La clave: con el criterio de caja, el IVA se ingresa al cobrar. Se pide hasta el treinta y uno de diciembre.',
        titulo: 'IVA <span class="res">cuando cobras</span>.',
        quien: 'carmen', cara: 'neutral', objeto: { tipo: 'calendario', mes: 'Diciembre', dia: '31', nota: 'Modelo 036' }, camara: 'objeto', sonido: 'ding',
        fuente: 'Fuente: Agencia Tributaria, criterio de caja (hasta 2 M€).',
      },
      {
        voz: 'Javi presentó el modelo cero treinta y seis. Desde enero, paga el IVA cuando cobra.',
        titulo: 'Desde enero, <span class="res">al cobrar</span>.',
        cara: 'contenta', objeto: { tipo: 'movil', app: 'Sede de la AEAT', accion: 'Modelo 036: criterio de caja', ok: 'Presentado' }, camara: 'cerca', sonido: 'ding',
      },
      {
        voz: 'Comenta caja y te envío los requisitos.',
        titulo: 'Te lo envío por mensaje.',
        cara: 'contenta', camara: 'lejos', cierre: true,
      },
    ],
    palabra: 'CAJA',
    regalo: 'y te envío los requisitos y los pasos',
    mensaje:
      'Hola, aquí tienes los requisitos y los pasos: 1) Puedes acogerte al criterio de caja si tu volumen de operaciones de 2026 no pasa de 2 millones de euros. 2) Ingresas el IVA de tus facturas al cobrarlas (como tarde, el 31-12 del año siguiente) y deduces el IVA de tus compras al pagarlas. 3) Se pide con el modelo 036 en la sede de la Agencia Tributaria hasta el 31-12-2026, para aplicarlo desde el 1 de enero. 4) Hay que anotar las fechas de cobro y pago; si renuncias, es para tres años. Fuente: Agencia Tributaria. Si quieres que Nexa te avise de lo que cambia para tu negocio, la beta es gratuita: https://nexa-web.app/acceso?utm_source=instagram&utm_medium=comentario&utm_campaign=caja-29-12',
    caption:
      'Si tus clientes te pagan a 60 o 90 días, estás adelantando a Hacienda un IVA que aún no has cobrado.\n\nComenta CAJA y te envío los requisitos y los pasos por mensaje.\n\nCon el régimen especial del criterio de caja, el IVA se ingresa cuando cobras la factura. Pueden pedirlo autónomos y empresas con hasta 2 millones de euros de volumen de operaciones, con el modelo 036 hasta el 31 de diciembre, para aplicarlo desde el 1 de enero de 2027. Javi es un personaje; el plazo es real (fuente: Agencia Tributaria, calendario del contribuyente de diciembre de 2026).\n\nBeta gratuita, enlace en la biografía.\n\n#autonomos #pymes #iva #hacienda #talleres',
  },
  {
    slug: 'h12-lola-brecha-72-horas',
    pilar: 'seguridad',
    chip: 'El caso de Lola',
    personaje: 'lola',
    escenario: 'bar',
    escenas: [
      {
        voz: 'A Lola le roban los datos de sus clientes. Tiene setenta y dos horas.',
        titulo: 'Lola tiene <span class="res">72 horas</span>.',
        cara: 'preocupada', camara: 'lejos',
      },
      {
        voz: 'En el ordenador del bar guarda las reservas con los datos de sus clientes.',
        titulo: 'Reservas con <span class="res">datos de clientes</span>.',
        cara: 'neutral', objeto: { tipo: 'movil', app: 'Reservas del bar', accion: 'Nombre, teléfono, correo', ok: 'Guardado' }, camara: 'objeto', sonido: 'pop',
      },
      {
        voz: 'Una mañana, alguien ha entrado en la cuenta y la lista ha desaparecido.',
        titulo: 'La lista <span class="res">ha desaparecido</span>.',
        cara: 'preocupada', bocadillo: '¿Y ahora qué hago?', camara: 'cerca',
      },
      {
        voz: 'Lola pensaba cambiar la contraseña y olvidarlo. Pero callar puede salir caro.',
        titulo: 'Callar <span class="res">sale caro</span>.',
        cara: 'sorprendida', objeto: { tipo: 'reloj', etiqueta: 'Desde que lo sabe', texto: 'El plazo ya corre' }, camara: 'objeto', sonido: 'tic',
      },
      {
        voz: 'La clave: si hay riesgo, se avisa a Protección de Datos en setenta y dos horas, festivos incluidos.',
        titulo: 'Aviso en <span class="res">72 horas</span>.',
        quien: 'carmen', cara: 'neutral', objeto: { tipo: 'recibo', etiqueta: 'Brecha de datos', valor: '72 horas', nota: 'Avisar a la AEPD' }, camara: 'objeto', sonido: 'ding',
        fuente: 'Fuente: AEPD y RGPD, art. 33 (aviso del 21-12-2026).',
      },
      {
        voz: 'Lola lo notificó a la Agencia y activó la verificación en dos pasos.',
        titulo: 'Aviso enviado <span class="res">a tiempo</span>.',
        cara: 'contenta', objeto: { tipo: 'movil', app: 'Sede de la AEPD', accion: 'Notificar brecha', ok: 'Enviado' }, camara: 'objeto', sonido: 'ding',
      },
      {
        voz: 'Comenta brecha y te envío los pasos.',
        titulo: 'Te lo envío por mensaje.',
        cara: 'contenta', camara: 'lejos', cierre: true,
      },
    ],
    palabra: 'BRECHA',
    regalo: 'y te envío los pasos de las 72 horas',
    mensaje:
      'Hola, aquí tienes los pasos de las 72 horas: 1) Si roban, borran o filtran datos de clientes o empleados, el plazo empieza cuando lo sabes y cuenta festivos. 2) Usa la herramienta gratuita Asesora Brecha de la AEPD para saber si hay riesgo. 3) Si lo hay, notifícalo en el formulario de brechas de la sede de la AEPD; si te falta información, envía un aviso inicial y complétalo después. 4) Cambia contraseñas y activa la verificación en dos pasos. Fuente: AEPD y RGPD (art. 33). Si quieres que Nexa te avise de lo que cambia para tu negocio, la beta es gratuita: https://nexa-web.app/acceso?utm_source=instagram&utm_medium=comentario&utm_campaign=brecha-30-12',
    caption:
      'Si te roban los datos de tus clientes, tienes 72 horas para avisar a Protección de Datos.\n\nComenta BRECHA y te envío los pasos de las 72 horas por mensaje.\n\nEl RGPD obliga a notificar a la AEPD una brecha de datos personales en un máximo de 72 horas desde que la conoces, si supone un riesgo para las personas afectadas. La AEPD lo ha recordado este mes ante la oleada de ciberataques, y FACUA alerta de la que considera la mayor de la historia en España. Lola es un personaje; el plazo es real (fuente: AEPD, recomendaciones del 21-12-2026, y RGPD, art. 33).\n\nBeta gratuita, enlace en la biografía.\n\n#autonomos #pymes #ciberseguridad #protecciondedatos #hosteleria',
  },
  {
    slug: 'h13-marta-modelo-130',
    pilar: 'ayudas',
    chip: 'El caso de Marta',
    personaje: 'marta',
    escenario: 'peluqueria',
    escenas: [
      {
        voz: 'Marta adelanta a Hacienda dinero que luego le devuelven.',
        titulo: 'Marta adelanta <span class="res">de más</span>.',
        cara: 'neutral', camara: 'lejos',
      },
      {
        voz: 'Es peluquera, y cada trimestre paga a cuenta el veinte por ciento de lo que gana.',
        titulo: 'El <span class="res">20&nbsp;%</span> cada trimestre.',
        cara: 'neutral', objeto: { tipo: 'recibo', etiqueta: 'Modelo 130', valor: '20 %', nota: 'Pago a cuenta del IRPF' }, camara: 'objeto', sonido: 'papel',
      },
      {
        voz: 'Y en su última renta, Hacienda le devolvió todo lo que había adelantado.',
        titulo: 'Y luego <span class="res">se lo devuelven</span>.',
        cara: 'preocupada', bocadillo: '¿Para qué adelanto tanto?',
        objeto: { tipo: 'recibo', etiqueta: 'Renta de 2025', valor: 'A devolver', nota: 'Todo lo adelantado' }, camara: 'cerca', sonido: 'tic',
      },
      {
        voz: 'Pero desde mañana, uno de enero, el modelo ciento treinta cambia.',
        titulo: 'Desde mañana, <span class="res">cambia</span>.',
        cara: 'sorprendida', objeto: { tipo: 'calendario', mes: 'Enero', dia: '1', nota: 'Nuevo modelo 130' }, camara: 'objeto', sonido: 'pop',
      },
      {
        voz: 'La clave: con menos de ochenta y cinco mil euros y la renta a devolver, dejas de presentarlo.',
        titulo: 'Menos de <span class="res">85.000&nbsp;€</span>: sin 130.',
        quien: 'carmen', cara: 'neutral', objeto: { tipo: 'recibo', etiqueta: 'Modelo 130 en 2027', valor: 'No se presenta', nota: 'Y si sigues, al 19 %' }, camara: 'objeto', sonido: 'ding',
        fuente: 'Fuente: Real Decreto-ley 43/2026 (BOE, 25-11-2026).',
      },
      {
        voz: 'Marta lo comprobó con su gestoría: en dos mil veintisiete ya no adelanta nada.',
        titulo: 'En 2027, <span class="res">sin adelantos</span>.',
        cara: 'contenta', objeto: { tipo: 'movil', app: 'Gestoría', accion: 'Revisar modelo 130', ok: 'No lo presentas' }, camara: 'objeto', sonido: 'ding',
      },
      {
        voz: 'Comenta IRPF y te envío los requisitos.',
        titulo: 'Te lo envío por mensaje.',
        cara: 'contenta', camara: 'lejos', cierre: true,
      },
    ],
    palabra: 'IRPF',
    regalo: 'y te envío los requisitos y qué cambia',
    mensaje:
      'Hola, aquí tienes los requisitos y qué cambia en el modelo 130 en 2027: 1) Dejas de presentarlo si en 2025 tu cifra de negocios fue menor de 85.000 € y tu renta de 2025 salió a devolver al menos todo lo que adelantaste en los 130. 2) Si sigues obligado y no llegaste a 250.000 €, pagas el 19 % en lugar del 20 %. 3) En módulos sigue el modelo 131. Revisa tu caso con tu gestoría antes del primer plazo, en abril. Fuente: Real Decreto-ley 43/2026 (BOE, 25-11-2026), convalidado el 22-12-2026. Si quieres que Nexa te avise de lo que cambia para tu negocio, la beta es gratuita: https://nexa-web.app/acceso?utm_source=instagram&utm_medium=comentario&utm_campaign=irpf-31-12',
    caption:
      'Si facturas menos de 85.000 € y la renta te devuelve todo lo que adelantas en el modelo 130, en 2027 dejas de presentarlo.\n\nComenta IRPF y te envío los requisitos y qué cambia por mensaje.\n\nEl Real Decreto-ley 43/2026, convalidado el 22 de diciembre, exonera del modelo 130 desde 2027 a quien facture menos de 85.000 € y tenga la renta del año de referencia a devolver por al menos lo adelantado; quien siga obligado y facture menos de 250.000 € pagará el 19 % en lugar del 20 %. Marta es un personaje; el cambio es real (fuente: Real Decreto-ley 43/2026, BOE 25-11-2026). Consulta tu caso con tu gestoría.\n\nBeta gratuita, enlace en la biografía.\n\n#autonomos #pymes #irpf #hacienda #peluqueria',
  },
];
