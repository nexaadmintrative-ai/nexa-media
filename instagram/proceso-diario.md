# Instagram de Nexa (@nexa_app_): proceso automático

Objetivo hasta el 31-12-2026: el máximo de seguidores y de registros en la web solo con orgánico, sin presupuesto (el objetivo marcado era 3.000 seguidores y 30 registros).
Si un formato funciona, el usuario podrá invertir más adelante. Este documento lo siguen las tareas programadas.

## Dónde se ejecuta (desde el 18-12-2026)
Las tareas se ejecutan en la nube (tareas programadas de Claude Code), no en el ordenador del usuario. Todo vive en el repositorio público `nexaadmintrative-ai/nexa-media`, rama `claude/instagram`: este manual, el registro, los generadores (carpeta `instagram/`) y los vídeos (carpeta `reels/` de la raíz).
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

## Cupo de Metricool
El plan gratuito de Metricool permite **20 publicaciones al mes** en total. En diciembre el usuario ya había usado 1: quedan **19 hasta el 31-12** (unos 6 días a 3 publicaciones al día, hasta el ~25-12).
- Antes de publicar, contar las filas del mes en la tabla «Metricool» de `registro.md`. Si ya hay 19 (en diciembre), **no publicar**: apuntar «sin cupo» y terminar. Si Metricool responde que se ha llegado al límite, igual.
- **Reparto del cupo (desde el 20-12-2026): solo Reels**, en dos franjas fijas. **13:30**: cada día mientras quede cupo. **19:00**: solo si sobra. Antes de la franja de las 19:00, calcular `quedan` = 19 − filas de diciembre en la tabla «Metricool» y `dias_despues` = 31 − día del mes de hoy; publicar a las 19:00 solo si `quedan > dias_despues`. Si no, apuntar «19:00 sin cupo (reservado para los días que quedan)» y terminar. Así el cupo llega justo hasta el 31-12.
- **Desde el 1-01-2027 no se publica** hasta que el usuario decida cómo seguir. Apuntarlo en el registro.
- Cada publicación se apunta en la tabla «Metricool»: fecha, franja, slug, tipo y número del mes (n/19).
- Las imágenes y los vídeos quedan guardados en la rama `claude/instagram`.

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
- Contenido en `instagram/reels.mjs` (slug `rNN-tema`); vídeo con `node instagram/generar-reel.mjs <slug>` → `instagram/reels/<slug>.mp4` y portada `<slug>.jpg`. Antes de grabar, revisar fotogramas con `--foto 0 2 <mitad> <final-1>` y Read (el comando dice cuánto dura cada escena).
- Ritmo (desde el 18-12, porque los Reels lentos no pasaban de 3 visitas): misma estética y siempre la voz de Lydia, pero rápido y ligero. Gancho de 6-9 palabras con cifra, pérdida o sorpresa, visible desde el primer fotograma; 3 puntos (4 como mucho); 12-18 s en total; una sola idea; cierre con «Comenta PALABRA» (ver abajo).
- **«Comenta PALABRA y te envío…» (obligatorio desde el 20-12-2026).** Cada Reel lleva tres campos más en `reels.mjs`:
  - `palabra`: una palabra corta en mayúsculas relacionada con el tema (AYUDA, CUOTA, IVA, PASOS, ESTAFA…).
  - `regalo`: lo que se envía, empezando por «y te envío…», de 4 a 9 palabras (p. ej. «y te envío los pasos para pedirla»).
  - `mensaje`: el texto que se manda por mensaje directo a quien comente la palabra.
  El generador pone en el cierre «Comenta PALABRA» en grande con el regalo debajo, en lugar del botón «Sigue a @nexa_app_». El `titulo` del cierre, corto y sin repetir la palabra (p. ej. «Te lo envío por mensaje.»), y su `voz` dice la palabra: «Comenta cuota y te envío los pasos.».
- **El regalo cabe entero en el mensaje.** 3-5 líneas útiles (pasos, plazos, importes, enlace oficial si existe, fuente) y el enlace de registro. Nunca prometer algo que no vaya en el mensaje (ni listas por sector, ni PDF, ni guías que no existen). Máximo 700 caracteres, registro profesional, sin coloquialismos. Plantilla: «Hola, aquí tienes [regalo]: (pasos). Fuente: (fuente). Si quieres que Nexa te avise de lo que cambia para tu negocio, la beta es gratuita: (enlace)».
- **Enlace del mensaje:** `https://nexa-web.app/acceso?utm_source=instagram&utm_medium=comentario&utm_campaign=<palabra en minúsculas>-<DD-MM>` (la web guarda las UTM y las lleva al registro).
- **Apuntar el mensaje** arriba del todo en `instagram/mensajes-respuesta.md` (fecha, slug, palabra y el texto listo para copiar). El usuario lo envía a cada persona que comente la palabra.
- **Texto del post (caption) del Reel:** 1.ª línea = el gancho en una frase; línea en blanco; «Comenta PALABRA y te envío [regalo] por mensaje.»; 1-2 frases de contexto con la fuente; «Beta gratuita, enlace en la biografía»; 4-5 hashtags (#autonomos #pymes + los del tema). Sin «Comenta SÍ o NO».
- Poco texto en pantalla: cada punto es una cifra o un número grande + un título de 3-7 palabras. Sin `texto` (los subtítulos ya cuentan el resto); como mucho, una frase de 6 palabras. Usar `&nbsp;` entre cifra y símbolo dentro de un título (`0,9&nbsp;%`).
- El generador hace solo: subtítulos palabra a palabra sincronizados con la voz, golpe de cámara y destello en cada corte, cifras que cuentan con impacto y efectos suaves (`sonidos/`), sin música. No hace falta tocarlo.
- Publicación: mirar el cupo y publicar con Metricool como dice «Publicar con Metricool» (vídeo copiado a `reels/<slug>.mp4` en la raíz y portada `instagram/reels/<slug>.jpg`, los dos subidos al repositorio para tener URL de jsDelivr).
- Voz (obligatoria): cada Reel lleva locución con ElevenLabs (en la nube, la clave está en la variable `ELEVENLABS_API_KEY`), voz «Lydia» (mujer, español de España, cálida y con energía; id SDVJaMLoJa7wc3s2sn7d, modelo eleven_multilingual_v2). Se escribe un campo `voz` en el gancho (nivel del reel), en cada punto y en el cierre: frases cortas y habladas, de 5-12 palabras (el gancho, como mucho 12), que digan lo mismo que la pantalla con otras palabras. El cierre de voz dice la palabra («Comenta cuota y te envío los pasos.»). Todas las frases se locutan de una vez, seguidas y sin silencios; cada escena dura lo que su frase. El audio se guarda en `reels/audio/<slug>/` (si no cambia el texto, no vuelve a gastar caracteres). Si falta la `voz` de alguna escena, el Reel sale sin voz ni subtítulos: no dejar ninguna vacía.
- Sin música: el usuario dice que suena a anuncio y no estamos haciendo anuncios. No añadir música de fondo. Solo voz y efectos suaves en `sonidos/` (se crean solos la primera vez).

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
