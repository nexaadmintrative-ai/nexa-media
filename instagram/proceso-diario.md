# Instagram de Nexa (@nexa_app_): proceso automático

Objetivo hasta el 31-12-2026: el máximo de seguidores y de registros en la web solo con orgánico, sin presupuesto (el objetivo marcado era 3.000 seguidores y 30 registros).
Si un formato funciona, el usuario podrá invertir más adelante. Este documento lo siguen las tareas programadas.

## Dónde se ejecuta (desde el 18-12-2026)
Las tareas se ejecutan en la nube (tareas programadas de Claude Code), no en el ordenador del usuario. Todo vive en el repositorio público `nexaadmintrative-ai/nexa-media`, rama `claude/instagram`: este manual, el registro, los generadores (carpeta `instagram/`) y, solo mientras se publica cada uno, el vídeo del Reel (carpeta `reels/` de la raíz; ver «Vídeos fuera de la rama»).
- Al empezar: `git fetch origin claude/instagram && git checkout claude/instagram && git pull --ff-only`, y después `bash instagram/nube/preparar.sh` (instala Chrome y FFmpeg si faltan; dice si está la clave de ElevenLabs).
- Al terminar (también si algo ha fallado, para que quede apuntado): `git add -A && git commit -m "Instagram: <qué>"` y `git pull --rebase origin claude/instagram && git push origin claude/instagram`. Si el push falla, reintentar tras el pull. Nunca subir nada a `main` ni a otras ramas.
- Las rutas de este manual son relativas a la raíz del repositorio.

## Qué es Nexa
Web (nexa-web.app) que avisa a autónomos y pequeñas empresas de las novedades de IA, tecnología, seguridad y ayudas que afectan a su sector, con el paso a paso para aplicarlas. Beta gratuita, sin tarjeta; quien se registre durante la beta tiene tarifa de fundador. Desde el 1-01-2027 no se menciona la tarifa de fundador en textos nuevos, solo «gratis durante la beta».

## Herramientas
- Publicación (desde el 19-12-2026): **Metricool** (marca `nexa_app_`, blogId `8256905`, zona horaria Europe/Madrid), herramienta `createScheduledPost`. **Windsor ya no se usa** (decisión del usuario, 19-12). Ver «Publicar con Metricool» y «Cupo de Metricool».
- Imágenes: `node instagram/generar.mjs <slug>` → `instagram/ig/<slug>/1.jpg…` (también sale `historia.jpg`, que no se usa). Contenido en `instagram/carruseles.mjs`.
  - Tipos de diapositiva: `portada` (etq, titulo, texto), `barras` (etq, titulo, barras [{n, v, dest}], fuente), `punto` (num o etq, titulo, texto, fuente), `lista` (etq, titulo, items, fuente), `cta` (titulo, texto, aviso {seccion, nota, titulo, boton}, boton).
  - `pilar`: `ia`, `seguridad`, `ayudas` o `nexa` (color del post). Ir alternando para que la cuadrícula tenga ritmo.
  - En los títulos, `<span class="res">…</span>` resalta en color.
- No se publica historia: el post lo comparte en historias el usuario, desde Instagram.
- Métricas: herramientas de analítica de Metricool (`getAnalyticsAvailableMetrics` para ver qué métricas hay de Instagram y `getAnalyticsDataByMetrics` para leerlas: seguidores y, por publicación, alcance, guardados, compartidos y comentarios). Si no dan datos, apuntar «sin datos» y seguir.
- Comentarios: Metricool no deja leerlos ni responderlos desde Claude. Los responde el usuario desde Instagram.

## Publicar con Metricool
Metricool descarga los archivos desde una URL pública, así que primero se suben al repositorio y se usa jsDelivr:
1. `git add` de los archivos (carrusel: `instagram/ig/<slug>/`; Reel: `reels/<slug>.mp4` y `instagram/reels/<slug>.jpg`), commit, `git pull --rebase origin claude/instagram && git push origin claude/instagram`, y el hash con `git rev-parse --short HEAD`.
2. URL: `https://cdn.jsdelivr.net/gh/nexaadmintrative-ai/nexa-media@<hash>/<ruta>`. Comprobar con `curl -s -o /dev/null -w "%{http_code} %{content_type}"` que da 200 y el tipo correcto (`image/jpeg` o `video/mp4`); la primera vez puede tardar unos segundos.
3. `createScheduledPost` con `blogId` 8256905, `date` = la hora de la franja (13:30:00 o 19:00:00, ver «Reels»; hora de Madrid, `YYYY-MM-DDTHH:MM:SS+01:00`). Nunca una hora pasada: si faltan menos de 5 minutos para la franja, ahora + 5 minutos y en `info`:
   - `autoPublish` true, `draft` false, `providers` `[{"network":"instagram"}]`, `publicationDate` {dateTime, timezone "Europe/Madrid"}, `text` = el texto del post.
   - Carrusel: `media` = las URL de las imágenes en orden; `instagramData` `{"type":"POST"}`.
   - Reel: `media` = [URL del vídeo]; `videoThumbnailUrl` = URL de la portada `.jpg`; `instagramData` `{"type":"REEL","showReelOnFeed":true}`.
4. La respuesta trae un `plannerUrl`: apuntarlo en el registro (en lugar del media_id).
5. Si falla, reintentar una vez. Antes de reintentar, mirar con `getScheduledPosts` (de hoy a mañana) que no se haya programado ya, para no publicar dos veces.
6. **Vídeos fuera de la rama (desde el 23-12-2026, decisión del usuario).** jsDelivr no sirve archivos de un repositorio que pese más de 50 MB, y cada Reel suma unos 6-7 MB. Por eso, en cuanto `createScheduledPost` responde bien (Metricool ya ha copiado el vídeo a sus servidores), borrar el vídeo de la rama con `git rm reels/<slug>.mp4` en el commit final. No se pierde: queda en el historial de git, en el commit con el que se publicó (el hash de la URL de jsDelivr, apuntado en el registro), y se recupera con `git show <hash>:reels/<slug>.mp4 > <slug>.mp4`. Si la publicación falla, el vídeo se deja en `reels/` hasta que se publique. La portada `.jpg` y el audio sí se quedan. Si jsDelivr da 403 «Package size exceeded», mirar qué pesa más con `git ls-files | xargs du -ch | sort -h | tail` y quitar vídeos ya publicados que hayan quedado en la rama.

## Cupo de Metricool
El plan gratuito de Metricool permite **20 publicaciones al mes** en total. En diciembre el usuario ya había usado 1: quedan **19 hasta el 31-12** (unos 6 días a 3 publicaciones al día, hasta el ~25-12).
- Antes de publicar, contar las filas del mes en la tabla «Metricool» de `registro.md`. Si ya hay 19 (en diciembre), **no publicar**: apuntar «sin cupo» y terminar. Si Metricool responde que se ha llegado al límite, igual.
- **Reparto del cupo (desde el 20-12-2026): solo Reels**, en dos franjas fijas. **13:30**: cada día mientras quede cupo. **19:00**: solo si sobra. Antes de la franja de las 19:00, calcular `quedan` = 19 − filas de diciembre en la tabla «Metricool» y `dias_despues` = 31 − día del mes de hoy; publicar a las 19:00 solo si `quedan > dias_despues`. Si no, apuntar «19:00 sin cupo (reservado para los días que quedan)» y terminar. Así el cupo llega justo hasta el 31-12.
- **Desde el 1-01-2027 no se publica** hasta que el usuario decida cómo seguir. Apuntarlo en el registro.
- Cada publicación se apunta en la tabla «Metricool»: fecha, franja, slug, tipo y número del mes (n/19).
- Las imágenes quedan guardadas en la rama `claude/instagram`. Los vídeos no: se borran de la rama al publicarlos y quedan en el historial de git (ver «Vídeos fuera de la rama»).

## Línea de contenido
Público: autónomos y pequeñas empresas de España. Registro profesional y cercano, sin coloquialismos, en español.
Cada post da algo útil por sí mismo (que se pueda guardar o enviar), con un dato comprobado y su fuente en la diapositiva.
Rotación de pilares (los cuatro tipos que existen):
1. **IA aplicable** (`ia`): una herramienta o función nueva y cómo usarla en un negocio concreto (sector reconocible: hostelería, comercio, peluquería, taller, asesoría, reformas…).
2. **Seguridad** (`seguridad`): estafa o aviso real que circula (INCIBE, Policía, OSI, AEAT), señales y qué hacer.
3. **Ayudas y cambios** (`ayudas`): ayuda, plazo o cambio normativo que afecta a autónomos y pymes (BOE, BDNS, comunidades autónomas, Seguridad Social). Fechas exactas.
4. **Nexa** (`nexa`): como mucho 1 de cada 10 Reels. Cómo funciona, un aviso de ejemplo, la tarifa de fundador hasta el 31-12.

**El dinero, primero (desde el 20-12-2026).** De cada tres Reels seguidos, **dos son de dinero** (`ayudas`): una ayuda con el plazo abierto, la cuota o el IVA de 2027, Hacienda, Verifactu, una multa o cualquier cambio que sube o baja lo que paga el negocio. Antes de elegir, mirar los dos últimos Reels del registro: si alguno no es de dinero, este lo es; si los dos lo son, este puede ser de `ia` (una herramienta gratis y concreta, y «te envío la guía») o de `seguridad` (ligada a una fecha, como Navidad o la campaña de la renta, o a un caso del día). No hacer Reels de ayudas que todavía no se pueden pedir: lo útil es lo que el negocio puede hacer ya. Motivo: en las cuentas que crecen en el sector, lo que más comentarios recibe es dinero concreto que se puede pedir, recuperar o perder (análisis del 20-12, https://claude.ai/artifact/8aGxqC6Wt5cJMDZg5LzSpQ).

Carruseles: desde el 20-12-2026 no se publican (llegaban a 2-3 personas; el cupo es para Reels). Solo si una cuenta socia acepta una publicación conjunta en formato carrusel (ver `colaboraciones.md`).

Estructura del carrusel (6-8 diapositivas):
- Portada con gancho: cifra en euros o porcentaje, pérdida o riesgo, o «tu competencia ya…». Máximo 9 palabras en el título.
- 1 diapositiva de contexto o dato (con fuente).
- 3-5 diapositivas de pasos o puntos, una idea en cada una.
- Cierre `cta` con aviso de ejemplo coherente con el tema y llamada a guardar o enviar.

Texto del post: 1.ª línea = el gancho; 2-4 párrafos breves; una pregunta concreta para que comenten (que se responda con una palabra o un número); «Beta gratuita, enlace en la biografía»; 5-6 hashtags del nicho (#autonomos #pymes + los del tema).

Rigor: cada cifra, fecha o caso, comprobado ese mismo día con búsqueda web y con la fuente escrita en la diapositiva. Nada inventado. Neutral en política. Nada de sucesos con víctimas.

## Carrusel diario (tarea «Instagram Nexa · publicar el post del día», 12:30): DESACTIVADA desde el 20-12-2026
El cupo de Metricool se gasta solo en Reels. Las métricas y la revisión semanal pasan a la pasada de las 13:00 de la tarea de Reels.

## Métricas (en la pasada de las 13:00 de la tarea de Reels)
Con la analítica de Metricool (`getAnalyticsDataByMetrics`), apuntar en «Métricas» de `registro.md`: seguidores; y, de cada Reel de los últimos 7 días, alcance, me gusta, comentarios, guardados, compartidos y % que se va antes de los 3 segundos (IGRE30; IGRE28 es el % que pasa de los 3 segundos, no el vídeo visto entero). Si no hay datos, «sin datos». Si los 3 Reels con más alcance han cambiado, apuntar «Fijar: <slugs>» para que el usuario los fije en el perfil.

## Reels (tarea «Instagram Nexa · Reel (13:30 y 19:00)»: arranca a las 13:00 y a las 18:00 y deja el Reel programado para las 13:30 o las 19:00)
- Franja de las 13:30: un Reel cada día mientras quede cupo. Pilar según «El dinero, primero». Esta pasada hace también las «Métricas» y, los domingos, la «Revisión semanal».
- Franja de las 19:00: solo si sobra cupo (ver «Reparto del cupo»). Pilar según «El dinero, primero».
- Publicación normal, que sale en el perfil (Instagram no deja Reels de prueba a esta cuenta todavía).
- **Formato historia («El caso de…»), obligatorio desde el 21-12-2026** (el usuario lo aprobó tras ver el Reel h01-marta-cuota-31-12). Los Reels ya no son «gancho + 3 tarjetas»: cuentan el dato comprobado dentro de una pequeña historia con un personaje, escenas, planteamiento, problema y desenlace, voz en off de Lydia, música suave y efectos. **La estética no cambia**: fondo azul marino con rejilla, Archivo Black e Inter, color del pilar, tarjetas blancas, subtítulos palabra a palabra.
- Contenido en `instagram/historias.mjs` (slug `hNN-personaje-tema`, siguiendo la numeración); vídeo con `node instagram/generar-historia.mjs <slug>` → `instagram/reels/<slug>.mp4` y portada `<slug>.jpg`. Antes de grabar, revisar fotogramas con `--foto 0 <mitad de cada escena> <final-1>` y Read (el comando dice cuándo empieza y acaba cada escena). `reels.mjs` y `generar-reel.mjs` son el formato antiguo: no se usan.
- **Personajes (desde el 21-12-2026; definidos en `instagram/personajes.mjs`, imagen del reparto en `instagram/perfil/reparto.jpg`).** Cuatro personajes fijos y ficticios, cada uno con su escenario. Se elige según el negocio al que más le afecta la idea:
  - `marta`: Marta, peluquera (peluquería). Servicios, estética, comercio de barrio y, si no encaja ninguno, cualquier autónomo.
  - `javi`: Javi, mecánico con taller propio (taller). Talleres, oficios, reformas, transporte, furgonetas, multas y estafas a empresas.
  - `lola`: Lola, dueña de un bar (bar). Hostelería, cafeterías, restaurantes, tiendas, IVA, facturas de proveedores, empleados.
  - `carmen`: Carmen, la gestora (gestoría). No protagoniza: aparece en la escena de «la clave» para explicar la norma o el paso a paso (`quien: 'carmen'`), y vuelve el protagonista en el desenlace.
  En la historia, `personaje` es el protagonista (el chip dice solo «El caso de <nombre>»); en cada escena, `quien` cambia de personaje (y de escenario, con un corte). Como mucho dos personajes por Reel. No inventar personajes nuevos ni tocar `personajes.mjs`: si una idea necesita a alguien que no existe, contarla con el más cercano. Repartir: no más de dos Reels seguidos con el mismo protagonista. `h00-reparto` es una prueba del reparto: no se publica.
- **Próximos Reels (`instagram/proximos.md`):** lista de ideas ya pensadas, con personaje, franja y fuentes. Antes de elegir tema, mirarla: si hay una para la franja de hoy (o sin fecha y del pilar que toca por «El dinero, primero»), usar esa, comprobando otra vez cada dato con WebSearch; si los datos ya no valen, descartarla y apuntarlo. Al publicarla, quitarla de `proximos.md`. La misma lista se ve en la página del análisis (apartado «Próximos Reels»).
- **Estructura (6-7 escenas, 22-32 s):** 1) gancho con el nombre y el problema o la pérdida, completo desde el primer fotograma («Marta paga más cuota de la que le toca.»); 2) planteamiento: su situación; 3) problema: cara `preocupada` y un `bocadillo` corto con lo que piensa; 4) giro o consecuencia (`sorprendida`); 5) la clave: el dato real con su `fuente`; 6) desenlace: qué hizo ella (`contenta`); 7) cierre con `cierre: true` y «Comenta PALABRA». Una sola idea por historia.
- **Campos de cada escena:** `voz` (frase hablada de 8-18 palabras; el gancho, como mucho 12; la del cierre dice la palabra), `titulo` (texto grande de arriba, 3-7 palabras, con `<span class="res">…</span>` para el color; la puntuación final puede ir dentro o fuera del span), `cara` (`neutral`, `contenta`, `preocupada`, `sorprendida`), `camara` (`lejos` = Marta en el centro sin objeto; `objeto` = Marta a la izquierda y el objeto a la derecha; `cerca` = acercamiento, para el momento de tensión), y opcionales `bocadillo`, `fuente`, `objeto` y `sonido` (`pop`, `ding`, `tic`, `papel`, al entrar el objeto).
- **Objetos** (tarjeta blanca a la derecha; con `camara` `objeto` o `cerca`): `grafica` {etiqueta, antes, ahora} (dos barras que crecen, la segunda más baja), `recibo` {etiqueta, valor, nota} (factura con sello), `reloj` {etiqueta, texto} (agujas que giran: «tarda»), `calendario` {mes, dia, nota} (día rodeado), `movil` {app, accion, ok} (pantalla con botón que pasa a «✓ ok»). Textos cortos: el `valor` del recibo, 2-4 palabras; el `texto` del reloj, como mucho 7. Si un tema necesita un objeto que no existe, usar el más parecido; no tocar el generador.
- **«Comenta PALABRA y te envío…» (obligatorio desde el 20-12-2026).** Cada Reel lleva tres campos más en `historias.mjs` (a nivel de la historia, no de la escena):
  - `palabra`: una palabra corta en mayúsculas relacionada con el tema (AYUDA, CUOTA, IVA, PASOS, ESTAFA…).
  - `regalo`: lo que se envía, empezando por «y te envío…», de 4 a 9 palabras (p. ej. «y te envío los pasos para pedirla»).
  - `mensaje`: el texto que se manda por mensaje directo a quien comente la palabra.
  El generador pone en el cierre «Comenta PALABRA» en grande con el regalo debajo, en lugar del botón «Sigue a @nexa_app_». El `titulo` del cierre, corto y sin repetir la palabra (p. ej. «Te lo envío por mensaje.»), y su `voz` dice la palabra: «Comenta cuota y te envío los pasos.».
- **El regalo cabe entero en el mensaje.** 3-5 líneas útiles (pasos, plazos, importes, enlace oficial si existe, fuente) y el enlace de registro. Nunca prometer algo que no vaya en el mensaje (ni listas por sector, ni PDF, ni guías que no existen). Máximo 700 caracteres, registro profesional, sin coloquialismos. Plantilla: «Hola, aquí tienes [regalo]: (pasos). Fuente: (fuente). Si quieres que Nexa te avise de lo que cambia para tu negocio, la beta es gratuita: (enlace)».
- **Enlace del mensaje:** `https://nexa-web.app/acceso?utm_source=instagram&utm_medium=comentario&utm_campaign=<palabra en minúsculas>-<DD-MM>` (la web guarda las UTM y las lleva al registro).
- **Apuntar el mensaje** arriba del todo en `instagram/mensajes-respuesta.md` (fecha, slug, palabra y el texto listo para copiar). El usuario lo envía a cada persona que comente la palabra.
- **Texto del post (caption) del Reel:** 1.ª línea = el gancho en una frase; línea en blanco; «Comenta PALABRA y te envío [regalo] por mensaje.»; 1-2 frases de contexto con la fuente; «Beta gratuita, enlace en la biografía»; 4-5 hashtags (#autonomos #pymes + los del tema). Sin «Comenta SÍ o NO».
- Poco texto en pantalla: el `titulo` de cada escena, 3-7 palabras; la `fuente`, una línea. Los subtítulos ya cuentan el resto. Usar `&nbsp;` entre cifra y símbolo dentro de un título (`0,9&nbsp;%`).
- El generador hace solo: personaje que respira, parpadea y cambia de cara (con un saltito al cambiar), cámara que se desliza entre encuadres, objetos que entran con rebote y se animan, subtítulos palabra a palabra, música suave que baja cuando habla Lydia y efectos (`sonidos/`). No hace falta tocarlo.
- **Texto del post de una historia:** además de lo de arriba, una frase que diga que el personaje es ficticio y el dato real («Marta es un personaje; el plazo es real (fuente: …).»). Hashtags: #autonomos #pymes + los del tema (+ #peluqueria si encaja).
- Publicación: mirar el cupo y publicar con Metricool como dice «Publicar con Metricool» (vídeo copiado a `reels/<slug>.mp4` en la raíz y portada `instagram/reels/<slug>.jpg`, los dos subidos al repositorio para tener URL de jsDelivr; después de programarlo, el vídeo se borra de la rama: ver el punto 6 de «Publicar con Metricool»).
- Voz (obligatoria): cada Reel lleva locución con ElevenLabs (en la nube, la clave está en la variable `ELEVENLABS_API_KEY`), voz «Lydia» (mujer, español de España, cálida y con energía; id SDVJaMLoJa7wc3s2sn7d, modelo eleven_multilingual_v2), como narradora en off. Todas las frases `voz` se locutan de una vez, seguidas; cada escena dura lo que su frase. Las cifras y fechas se escriben en la voz con letras cuando se puedan leer mal («treinta y uno de diciembre»). El audio se guarda en `instagram/reels/audio/<slug>/` (si no cambia el texto, no vuelve a gastar caracteres). Ninguna escena sin `voz`.
- **Música suave (desde el 21-12-2026; sustituye al «sin música» del 18-12):** `instagram/sonidos/musica-historia.mp3` (piano y cuerdas, sin voces), baja y apartándose cuando habla Lydia. La pone el generador; no buscar ni crear otra.

## Facebook
Las tareas **no publican en Facebook** (ni con Metricool ni con Windsor): gastaría el cupo de Metricool. Si el usuario activa en Instagram el uso compartido automático con la página de Facebook, Instagram lo hace solo. No hacer nada más.

## Comentarios
Metricool no deja leer ni responder comentarios desde Claude: los responde el usuario desde la aplicación de Instagram. Pautas:
- Respuesta útil y concreta (si dicen su sector, darles una novedad o un consejo de su sector), 1-3 frases, terminar con una pregunta cuando encaje. Invitar a la beta solo si preguntan o encaja de forma natural.
- Spam, ofensas o enlaces sospechosos: ocultar, sin responder.
- Quien comenta la PALABRA de un Reel: el usuario le envía por mensaje directo el texto de `mensajes-respuesta.md` de ese Reel (lo ha pedido al comentar: no es contacto en frío) y responde en el comentario «Te lo envío por mensaje».
- Nunca escribir mensajes directos a quien no haya escrito ni comentado la palabra (la LSSI prohíbe las comunicaciones comerciales sin consentimiento).

## Revisión semanal (domingo, en la pasada de las 13:00 de la tarea de Reels)
Comparar los Reels por comentarios + guardados + compartidos por cada 100 de alcance, y por el % que se va antes de los 3 segundos. Repetir el pilar y el tipo de gancho de los dos mejores la semana siguiente y apuntar la conclusión en `registro.md`.

## Lo que no se hace
Comprar seguidores o interacciones, bots de seguir y dejar de seguir, mensajes directos en frío, publicar en grupos sin permiso del administrador, usar marcas o nombres de empresas reales como si colaboraran.
