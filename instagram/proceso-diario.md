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
- Contenido en `instagram/reels.mjs` (slug `rNN-tema`); vídeo con `node instagram/generar-reel.mjs <slug>` → `instagram/reels/<slug>.mp4` y portada `<slug>.jpg`. Antes de grabar, revisar fotogramas con `--foto 1.5 5 10 <final>` y Read.
- Claves de viralidad: gancho de 6-10 palabras con cifra, pérdida o sorpresa, entero en el primer segundo y medio; 3-4 puntos de 2,5-3 s; 14-20 s en total; una sola idea; cierre que invite a enviar o guardar; pregunta de una palabra en el texto («Comenta SÍ o NO»).
- Alojamiento del vídeo: el mismo repositorio público `nexa-media`. Copiar el mp4 a `reels/` (raíz), `git add reels/<slug>.mp4`, `git commit -m "Reel <slug>"`, `git pull --rebase origin claude/instagram && git push origin claude/instagram`, tomar el hash con `git rev-parse --short HEAD` y usar la CDN de jsDelivr: `https://cdn.jsdelivr.net/gh/nexaadmintrative-ai/nexa-media@<hash>/reels/<slug>.mp4` (jsDelivr sirve cualquier commit subido, de cualquier rama). Comprobar con `curl -s -o /dev/null -w "%{http_code} %{content_type}"` que da `200 video/mp4` antes de publicar; la primera vez puede tardar unos segundos.
- Portadas: subirlas de una en una (un enlace de subida por imagen) para no confundirlas.
- Portada: subir `<slug>.jpg` con `instagram_upload_image` + curl y pasarla como `cover_url`.
- Publicar con `instagram_create_video_post` (video_url, caption, cover_url, share_to_feed true; trial_params solo a las 21:00).
- Voz (obligatoria): cada Reel lleva locución con ElevenLabs (en la nube, la clave está en la variable `ELEVENLABS_API_KEY`), voz «Lydia» (mujer, español de España, cálida y con energía; id SDVJaMLoJa7wc3s2sn7d, modelo eleven_multilingual_v2). Se escribe un campo `voz` en el gancho (nivel del reel), en cada punto y en el cierre: frases naturales, habladas, de 8-18 palabras, que digan lo mismo que la pantalla con otras palabras (no leer la tarjeta literal). El cierre de voz termina con «Y sigue a Nexa para no llegar tarde» o similar. El generador ajusta la duración de cada escena a su frase y guarda el audio en `reels/audio/<slug>/` (si no cambia el texto, no vuelve a gastar caracteres). Objetivo: 18-28 s en total.
- Música: si existe `instagram/musica/<pilar>.mp3` o `base.mp3` (música con licencia que haya puesto el usuario), el generador la mezcla; si no, el vídeo va sin sonido.

## Comentarios (también en la tarea «instagram-nexa-comentarios», 20:30)
- Leer los comentarios de los posts de los últimos 14 días y responder los que no tengan respuesta de @nexa_app_, con `instagram_reply_to_comment`.
- Respuesta útil y concreta (si dicen su sector, darles una novedad o un consejo de su sector), 1-3 frases, terminar con una pregunta cuando encaje. Invitar a la beta solo si preguntan o encaja de forma natural.
- Spam, ofensas o enlaces sospechosos: ocultar con `instagram_hide_comment`, sin responder.
- Nunca escribir mensajes directos a quien no haya escrito antes (la LSSI prohíbe las comunicaciones comerciales sin consentimiento).

## Revisión semanal (domingo, en la tarea de las 12:30)
Comparar los posts por guardados + compartidos por cada 100 de alcance. Repetir el pilar y el tipo de gancho de los dos mejores la semana siguiente y apuntar la conclusión en `registro.md`.

## Lo que no se hace
Comprar seguidores o interacciones, bots de seguir y dejar de seguir, mensajes directos en frío, publicar en grupos sin permiso del administrador, usar marcas o nombres de empresas reales como si colaboraran.
