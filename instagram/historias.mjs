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
];
