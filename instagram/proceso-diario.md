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
- Cuenta: Windsor.ai (conector `instagram`, cuenta `17841471269050290`).
- Página de Facebook: Metricool (marca `nexa_app_`, blogId `8256905`). Ver «Reenvío a la página de Facebook».
- Imágenes: `node instagram/generar.mjs <slug>` → `instagram/ig/<slug>/1.jpg…` (también sale `historia.jpg`, que no se usa). Contenido en `instagram/carruseles.mjs`.
  - Tipos de diapositiva: `portada` (etq, titulo, texto), `barras` (etq, titulo, barras [{n, v, dest}], fuente), `punto` (num o etq, titulo, texto, fuente), `lista` (etq, titulo, items, fuente), `cta` (titulo, texto, aviso {seccion, nota, titulo, boton}, boton).
  - `pilar`: `ia`, `seguridad`, `ayudas` o `nexa` (color del post). Ir alternando para que la cuadrícula tenga ritmo.
  - En los títulos, `<span class="res">…</span>` resalta en color.
- Subida: `instagram_upload_image` (Windsor) devuelve un enlace de subida. Subir las imágenes con curl y en orden:
  `curl -s -F "file=@instagram/ig/<slug>/1.jpg" -F "file=@…/2.jpg" … '<enlace>'`. Los enlaces resultantes duran 30 minutos: publicar en seguida.
- Publicar: `instagram_create_carousel_post` (image_urls en orden + caption). No se publica historia: el post lo comparte en historias el usuario, desde Instagram.
- Métricas y comentarios: `get_data` del conector instagram (campos `media_id`, `media_caption`, `timestamp`, `media_reach`, `media_views`, `media_saved`, `media_shares`, `media_like_count`, `media_comments_count`, `followers_count`, `comment_id`, `comment_text`, `comment_username`, `comment_timestamp`).
- Las imágenes se guardan en `instagram/ig/` con el commit final de la tarea (rama `claude/instagram`).

## Línea de contenido
Público: autónomos y pequeñas empresas de España. Registro profesional y cercano, sin coloquialismos, en español.
Cada post da algo útil por sí mismo (que se pueda guardar o enviar), con un dato comprobado y su fuente en la diapositiva.
Rotación de pilares:
1. **IA aplicable** (`ia`): una herramienta o función nueva y cómo usarla en un negocio concreto (sector reconocible: hostelería, comercio, peluquería, taller, asesoría, reformas…).
2. **Seguridad** (`seguridad`): estafa o aviso real que circula (INCIBE, Policía, OSI, AEAT), señales y qué hacer.
3. **Ayudas y cambios** (`ayudas`): ayuda, plazo o cambio normativo que afecta a autónomos y pymes (BOE, BDNS, comunidades autónomas, Seguridad Social). Fechas exactas.
4. **Nexa** (`nexa`): como mucho 1 de cada 5 posts. Cómo funciona, un aviso de ejemplo, la tarifa de fundador hasta el 31-12.

Estructura del carrusel (6-8 diapositivas):
- Portada con gancho: cifra en euros o porcentaje, pérdida o riesgo, o «tu competencia ya…». Máximo 9 palabras en el título.
- 1 diapositiva de contexto o dato (con fuente).
- 3-5 diapositivas de pasos o puntos, una idea en cada una.
- Cierre `cta` con aviso de ejemplo coherente con el tema y llamada a guardar o enviar.

Texto del post: 1.ª línea = el gancho; 2-4 párrafos breves; una pregunta concreta para que comenten (que se responda con una palabra o un número); «Beta gratuita, enlace en la biografía»; 5-6 hashtags del nicho (#autonomos #pymes + los del tema).

Rigor: cada cifra, fecha o caso, comprobado ese mismo día con búsqueda web y con la fuente escrita en la diapositiva. Nada inventado. Neutral en política. Nada de sucesos con víctimas.

## Rutina diaria (tarea «instagram-nexa-publicar», 12:30)
1. Leer `registro.md` (qué se ha publicado y qué ha funcionado) para no repetir temas y elegir el pilar del día.
2. Buscar en la web la novedad del día para ese pilar (últimos 7 días, España). Elegir la que más afecta a negocios pequeños.
3. Añadir el carrusel a `carruseles.mjs` (slug `NN-tema`, número correlativo) y generarlo.
4. Revisar con Read la portada, una diapositiva central y el cierre: texto que no se salga, nada tapado, ortografía.
5. Subir y publicar el carrusel (sin historia).
6. Responder comentarios pendientes (ver abajo).
7. Apuntar en `registro.md`: fecha, slug, media_id, tema, fuentes, y las métricas de los posts anteriores (alcance, guardados, compartidos, comentarios) y los seguidores.

## Reels (tarea «instagram-nexa-reel», 14:00 y 21:00: un Reel en cada pasada)
- 14:00: Reel sobre el tema del carrusel publicado hoy (otro ángulo: la cifra más llamativa o el error más caro). Publicación normal (sale en el perfil).
- 21:00: Reel de otro pilar distinto al del carrusel de hoy, publicado como **Reel de prueba** (`trial_params: {graduation_strategy: "SS_PERFORMANCE"}`): Instagram lo enseña primero a no seguidores y lo pasa al perfil si funciona.
- Contenido en `instagram/reels.mjs` (slug `rNN-tema`); vídeo con `node instagram/generar-reel.mjs <slug>` → `instagram/reels/<slug>.mp4` y portada `<slug>.jpg`. Antes de grabar, revisar fotogramas con `--foto 0 2 <mitad> <final-1>` y Read (el comando dice cuánto dura cada escena).
- Ritmo (desde el 18-12, porque los Reels lentos no pasaban de 3 visitas): misma estética y siempre la voz de Lydia, pero rápido y ligero. Gancho de 6-9 palabras con cifra, pérdida o sorpresa, visible desde el primer fotograma; 3 puntos (4 como mucho); 12-18 s en total; una sola idea; cierre que invite a enviar o guardar; pregunta de una palabra en el texto («Comenta SÍ o NO»).
- Poco texto en pantalla: cada punto es una cifra o un número grande + un título de 3-7 palabras. Sin `texto` (los subtítulos ya cuentan el resto); como mucho, una frase de 6 palabras. Usar `&nbsp;` entre cifra y símbolo dentro de un título (`0,9&nbsp;%`).
- El generador hace solo: subtítulos palabra a palabra sincronizados con la voz, golpe de cámara y destello en cada corte, cifras que cuentan con impacto y efectos suaves (`sonidos/`), sin música. No hace falta tocarlo.
- Alojamiento del vídeo: el mismo repositorio público `nexa-media`. Copiar el mp4 a `reels/` (raíz), `git add reels/<slug>.mp4`, `git commit -m "Reel <slug>"`, `git pull --rebase origin claude/instagram && git push origin claude/instagram`, tomar el hash con `git rev-parse --short HEAD` y usar la CDN de jsDelivr: `https://cdn.jsdelivr.net/gh/nexaadmintrative-ai/nexa-media@<hash>/reels/<slug>.mp4` (jsDelivr sirve cualquier commit subido, de cualquier rama). Comprobar con `curl -s -o /dev/null -w "%{http_code} %{content_type}"` que da `200 video/mp4` antes de publicar; la primera vez puede tardar unos segundos.
- Portadas: subirlas de una en una (un enlace de subida por imagen) para no confundirlas.
- Portada: subir `<slug>.jpg` con `instagram_upload_image` + curl y pasarla como `cover_url`.
- Publicar con `instagram_create_video_post` (video_url, caption, cover_url, share_to_feed true; trial_params solo a las 21:00).
- Voz (obligatoria): cada Reel lleva locución con ElevenLabs (en la nube, la clave está en la variable `ELEVENLABS_API_KEY`), voz «Lydia» (mujer, español de España, cálida y con energía; id SDVJaMLoJa7wc3s2sn7d, modelo eleven_multilingual_v2). Se escribe un campo `voz` en el gancho (nivel del reel), en cada punto y en el cierre: frases cortas y habladas, de 5-12 palabras (el gancho, como mucho 12), que digan lo mismo que la pantalla con otras palabras. El cierre de voz termina con «Y sigue a Nexa para no llegar tarde» o similar. Todas las frases se locutan de una vez, seguidas y sin silencios; cada escena dura lo que su frase. El audio se guarda en `reels/audio/<slug>/` (si no cambia el texto, no vuelve a gastar caracteres). Si falta la `voz` de alguna escena, el Reel sale sin voz ni subtítulos: no dejar ninguna vacía.
- Sin música: el usuario dice que suena a anuncio y no estamos haciendo anuncios. No añadir música de fondo. Solo voz y efectos suaves en `sonidos/` (se crean solos la primera vez).

## Reenvío a la página de Facebook (desde el 19-12-2026)
Después de publicar en Instagram, lo mismo se publica en la página de Facebook de Nexa con **Metricool** (marca `nexa_app_`, blogId `8256905`, zona horaria Europe/Madrid). Windsor no tiene la página de Facebook conectada: no usar Windsor para esto. Threads no está conectado en ningún sitio: no se reenvía.
- **Límite:** el plan gratuito de Metricool permite 20 publicaciones al mes y el usuario ya había hecho 1 en diciembre. Quedan **19 hasta el 31-12**. Antes de reenviar, contar las filas de diciembre de la tabla «Facebook (Metricool)» de `registro.md`: si ya hay 19, **no reenviar** y apuntarlo en el registro. Si Metricool responde que se ha llegado al límite, igual: no reintentar y apuntarlo.
- **Desde el 1-01-2027, no reenviar** hasta que el usuario decida cómo seguir (lo dejó pendiente). Apuntar en el registro que se ha saltado.
- **Qué se reenvía:** el carrusel de las 12:30 y los Reels de las 14:00 y las 21:00 (todo, mientras quede cupo).
- **Archivos públicos:** Metricool descarga los archivos desde una URL pública. Usar jsDelivr con el hash de un commit ya subido a `claude/instagram`:
  - Reel: la misma URL de jsDelivr del vídeo que se ha usado para Instagram (`…/reels/<slug>.mp4`). Portada: `videoCoverMilliseconds` 0 (no `videoThumbnailUrl`).
  - Carrusel: hacer antes `git add instagram/ig/<slug>` + commit + `git pull --rebase` + push, y usar `https://cdn.jsdelivr.net/gh/nexaadmintrative-ai/nexa-media@<hash>/instagram/ig/<slug>/1.jpg`, `2.jpg`… en orden. Comprobar la primera con curl (`200 image/jpeg`). No usar los enlaces de Windsor: caducan a los 30 minutos.
- **Publicar:** `createScheduledPost` con `blogId` 8256905, `date` = ahora + 5 minutos (hora de Madrid, formato `YYYY-MM-DDTHH:MM:SS+01:00`; no puede ser una hora pasada), y en `info`: `autoPublish` true, `draft` false, `providers` `[{"network":"facebook"}]`, `publicationDate` {dateTime, timezone "Europe/Madrid"}, `media` con las URL en orden, `text` y `facebookData` `{"type":"REEL"}` para los Reels o `{"type":"POST"}` para el carrusel.
- **Texto:** el mismo que en Instagram, pero cambiando «enlace en la biografía» por el enlace directo `https://nexa-web.app/?utm_source=facebook&utm_medium=social&utm_campaign=instagram` y quitando «Comenta SÍ o NO» si habla de Instagram. Sin hashtags de más.
- Si falla, reintentar una vez; si vuelve a fallar, apuntar el error y seguir (Instagram ya está publicado: no deshacer nada).
- Apuntar cada reenvío en la tabla «Facebook (Metricool)» de `registro.md`: fecha, franja, slug, tipo (carrusel o Reel), número del mes (n/19) y el `plannerUrl` o el error.

## Comentarios (también en la tarea «instagram-nexa-comentarios», 20:30)
- Leer los comentarios de los posts de los últimos 14 días y responder los que no tengan respuesta de @nexa_app_, con `instagram_reply_to_comment`.
- Respuesta útil y concreta (si dicen su sector, darles una novedad o un consejo de su sector), 1-3 frases, terminar con una pregunta cuando encaje. Invitar a la beta solo si preguntan o encaja de forma natural.
- Spam, ofensas o enlaces sospechosos: ocultar con `instagram_hide_comment`, sin responder.
- Nunca escribir mensajes directos a quien no haya escrito antes (la LSSI prohíbe las comunicaciones comerciales sin consentimiento).

## Revisión semanal (domingo, en la tarea de las 12:30)
Comparar los posts por guardados + compartidos por cada 100 de alcance. Repetir el pilar y el tipo de gancho de los dos mejores la semana siguiente y apuntar la conclusión en `registro.md`.

## Lo que no se hace
Comprar seguidores o interacciones, bots de seguir y dejar de seguir, mensajes directos en frío, publicar en grupos sin permiso del administrador, usar marcas o nombres de empresas reales como si colaboraran.
