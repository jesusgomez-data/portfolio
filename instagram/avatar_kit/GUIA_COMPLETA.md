# Guía completa · Reel con el avatar JG hablando (Gemini Omni 1.2 Flash / Google Flow)

Reel: **"IA en 30 segundos · La IA no va a reemplazar tu negocio"** · publicación prevista: miércoles 11 nov, 19:00 (Madrid).
Personaje: **solo el avatar JG** (caricatura con rizos, gafas, barba y sudadera negra con el logo JG Studio). Ningún otro personaje.

> **Qué hay en esta carpeta**
> - `GUIA_COMPLETA.md` ← este documento: todo lo que necesitas, con los prompts listos para copiar.
> - `refs/` ← las imágenes de referencia, hechas **solo** con tus hojas del personaje oficial.
> - `reel_ia_no_reemplazar.json` ← el mismo reel en formato estructurado (por si lo quieres usar con scripts u otra herramienta).
> - `caption_reel.txt` ← texto de Instagram con hashtags.
> - `fuentes/` ← las hojas oficiales del avatar.

---

## 0 · Resumen en 30 segundos

1. Abres **Google Flow**, eliges **Gemini Omni 1.2 Flash**, formato **9:16**.
2. Subes 5 imágenes de `refs/` (retrato, vistas, hoja y logo del personaje oficial + el plato de estudio de marca).
3. Pegas el **prompt T1** (15 s) → generas → revisas con la checklist (§7).
4. Extiendes con **T2** (+10 s) y **T3** (+5 s). Total: 30 s de avatar hablando.
5. Me pasas los 3 vídeos y yo hago el montaje de marca: subtítulos, tarjetas de datos, sonido y outro.

La voz **no se sube**: se describe con texto (alegre, motivadora, acento latino neutro) y el modelo la mantiene entre tomas encadenadas.

---

## 1 · Qué está comprobado y qué no (léelo, ahorra créditos)

**Comprobado en la documentación oficial de Google (consultada hoy):**
- Modelo `gemini-omni-1.2-flash`: clips de 3 a 15 s, vertical 9:16, resolución 360p / 720p / 1080p / 4k. Extensión de 3 a 10 s por turno hasta 30 s en total.
- Hasta 6 imágenes de referencia (máximo 3 por personaje). Se describen **con palabras**: no uses etiquetas tipo `<IMAGE_REF_0>` (están desaprobadas).
- El audio y el diálogo los genera el propio modelo, con sincronía labial. La voz **se mantiene** entre ediciones y extensiones.
- Si no pides silencio, el modelo inventa música de fondo. Por eso el prompt incluye un bloque de audio.
- El inglés es el idioma plenamente soportado; **otros idiomas "no están evaluados"** (pueden funcionar, con resultados variables).
- Precio por API a 720p ≈ 0,07 $/s (≈ 1,05 $ una toma de 15 s). No hay capa gratuita en la API. En Flow el coste depende de tu plan de Google AI.
- Documentación: <https://aistudio.google.com/docs/omni> · anuncio: <https://blog.google/innovation-and-ai/technology/developers-tools/introducing-gemini-omni-1-2-flash/>

**No comprobado (lo sabrás en la primera prueba):**
- Qué tal suena el **español** y la sincronía labial con tu personaje. Por eso la prueba barata del §6 va primero.
- Cómo se llaman exactamente los menús de Flow en tu cuenta. Describo el flujo con nombres genéricos; si algo se llama distinto, mándame una captura.
- Que Flow acepte tu caricatura sin bloqueo. La documentación dice que no admite "ciertas personas reconocibles"; tu avatar es una caricatura de tu propia cara, así que podría saltar el filtro. Si pasa, mira el §9.

---

## 2 · Las imágenes (`refs/`)

Todas salen de tus **hojas del personaje oficial**: sudadera negra con el logo circular JG Studio, pantalón cargo negro, zapatillas, rizos con reflejos cobrizos, gafas finas, barba con perilla y pendiente de aro.

| Archivo | Qué es | Para qué sirve |
|---|---|---|
| `oficial_03_retrato.jpg` | Retrato grande de la hoja oficial (recorte ampliado ×3) | **Identidad**: cara, rizos, gafas, barba, pendiente, sudadera con logo. Úsala como **Retrato** del personaje en Flow |
| `oficial_02_vistas_360.jpg` | Vistas frente / ¾ / perfil / espalda, retrato ¾ y detalles de los logos | **Vestuario completo**: sudadera, logo circular, cargo con logo, zapatillas |
| `oficial_01_hoja_personaje.jpg` | Hoja completa: 8 poses de cuerpo, 10 expresiones, poses de acción y detalles | **Vocabulario de gestos y expresiones** (señalar, pulgar, brazos cruzados, pensando, sonriendo, risa…) |
| `oficial_04_logo_pecho.jpg` | Primer plano del logo circular JG Studio sobre la tela negra (recorte de la hoja de vistas, ampliado ×2) | **Referencia del logo**: obliga al modelo a copiar el logo oficial y no inventar otro |
| `ref_05_set_estudio.jpg` | Plato vacío: grafito #161616 con brillo rojo #D63031 arriba a la derecha y grano | Fija el **fondo y la luz de marca** (paleta P4 Grafito) |

**Orden de subida para este reel (T1):** `oficial_03_retrato`, `oficial_02_vistas_360`, `oficial_01_hoja_personaje` (personaje, máximo 3), `oficial_04_logo_pecho` (logo) y `ref_05_set_estudio` (plato). Son 5 de las 6 imágenes que admite el modelo. Súbelas **todas antes de la primera generación**: añadir referencias a mitad de la conversación desestabiliza la escena.

**Detalles honestos:**
- Las hojas tienen fondo gris. El prompt ya dice "usa las referencias solo para identidad, vestuario y proporciones" para que el modelo no copie ese fondo.
- `oficial_03_retrato` es un recorte ampliado: sirve para identidad, pero es algo blando. Si el resultado sale con la cara poco nítida, regenera el retrato en alta resolución con los prompts del §8.
- En `refs/_antiguos/` quedan las primeras referencias (sudadera navy con otro logo). **No las uses**: no son el personaje oficial.

---

## 3 · Los bloques del prompt (qué hace cada uno y por qué)

El prompt se compone de 7 bloques. Están en **inglés** a propósito (mejor adherencia); solo el diálogo va en español.
Cópialos tal cual: la consistencia viene de repetirlos **idénticos** en cada toma.

### 3.1 · PERSONAJE (fija el avatar JG)

```text
a premium stylized photorealistic caricature of the official JGStudio character, the same man shown in the reference images: a slightly oversized head (about one fifth of the body height), short dense dark-brown curly hair with warm copper highlights, thin round metal glasses, a full trimmed beard with a short goatee, small silver hoop earrings, warm brown expressive eyes, a genuine friendly smirk, warm tan skin with natural texture. He wears a black zip-up hoodie with a small circular JG Studio logo on the left chest, matching the logo reference image exactly (white 'JG' letters with a red rising arrow, the word STUDIO in red, a thin red-to-white circle outline) and, whenever his legs are visible, black cargo joggers with a small JG Studio logo and white-and-black sneakers. Premium 3D-realistic character look: not a flat cartoon, not a different person
```
*Por qué:* describe lo que **no** debe cambiar y, sobre todo, la **proporción caricatura** (cabeza grande), que es lo primero que un modelo "normaliza" y te convierte en un humano corriente.

### 3.2 · VOZ (alegre, motivadora, para explicar de todo)

```text
warm, upbeat and motivating, an adult male in his early thirties, speaking natural Latin American Spanish with a light neutral Venezuelan accent, medium-low pitch, clear diction, confident and friendly like a smart friend sharing something exciting, natural conversational pace of around 150 words per minute, an audible smile, real breaths and tiny pauses, energetic but never shouting
```
*Por qué:* Google recomienda **copiar la descripción de voz idéntica en cada toma**; así la voz se mantiene. No la retoques entre tomas. Si quieres una voz más seria o más enérgica, cámbiala **una vez** y úsala en todo el reel.

### 3.3 · SET (fondo y luz de marca)

```text
a smooth seamless dark graphite studio backdrop (#161616), without curtain folds or vertical stripes, with a soft deep-red radial glow in the upper right corner and subtle film grain; nothing else in the frame (no props, no logos, no text). Warm key light from camera-left and a thin red-tinted rim light on the right edge of his hair and shoulder
```
*Por qué:* es tu estilo de marca (grafito + rojo). El brillo arriba a la derecha deja ese espacio libre para las palabras clave en pantalla en el montaje.

### 3.4 · CÁMARA

```text
Vertical 9:16 chest-up shot: from the top of his curls down to the middle of his torso, with about 12% of empty headroom above the hair and both hands always inside the frame when he gestures; eye-level, his face centered in the upper-middle third of the frame, the bottom 15% kept visually clean. Locked-off camera: no zoom, no reframing and no camera movement at all. The clip starts already in this exact framing, with him standing relaxed and facing the camera, arms down; the very first frame has the same framing as every other frame. A single continuous shot, no scene cuts, no camera shake.
```
*Por qué:* Omni, si no se le dice, monta varios planos "para contar una historia". "Single continuous shot, no scene cuts" lo evita. Los márgenes limpios dejan hueco para subtítulos y para la interfaz de Instagram. El texto también fija el encuadre **desde el primer fotograma** y pide plano fijo: en tu primera toma el primer segundo era un plano más pequeño, con los brazos cruzados, que saltaba a otro encuadre.

### 3.5 · ACTUACIÓN Y DICCIÓN

```text
Natural, relaxed and expressive acting: real blinking, subtle head and shoulder movement, eyebrows lifting on questions, small genuine smiles, hands entering the frame only at chest height and only when he gestures, mouth shapes precisely synchronized with the Spanish words, short natural pauses of about 0.3 seconds between sentences. Speech delivery: clean, fluent and rehearsed, like a professional presenter who knows the script by heart. He says each line exactly once and never repeats a word or a phrase. No filler sounds or words (no 'eh', 'mmm', 'este', 'o sea', 'pues'), no stutters, no false starts, no stretched syllables. Each sentence starts right on its time and the clip ends within half a second after the last word. The letters IA are pronounced as the two letters 'i' and 'a', never as the word 'ya'.
```

### 3.6 · AUDIO

```text
Audio: only his voice plus very quiet studio room tone. No music, no sound effects, no laughter, no background voices.
```
*Por qué:* el silencio hay que pedirlo. La música la ponemos nosotros en el montaje (original, sin copyright).

### 3.7 · RESTRICCIONES

```text
Do not add captions, subtitles, watermarks or any on-screen text (only the small logo that is part of his hoodie stays visible). Keep his face, hair, glasses, beard, earrings, black hoodie with its JG Studio logo and caricature proportions identical to the references for the entire clip. No morphing, no extra fingers, no lip-sync drift.
```
*Por qué:* la API no tiene campo de "negative prompt"; los negativos van dentro del propio texto. Los subtítulos y el texto de pantalla los añadimos después con tu tipografía de marca.

---

## 4 · El guion (≈ 27 s + 2,5 s de outro)

Es el gancho nº 1 de tu plan estratégico (serie **"IA en 30 segundos"**, pilar IA para negocios, palabra clave **IA**). Estructura: hook → giro → payoff → CTA. Frases cortas, pensadas para decirse en voz alta.

| Tiempo | Toma | Lo que dice | Gesto (vocabulario JG) |
|---|---|---|---|
| 0–2,5 s | T1 | "La IA no va a reemplazar tu negocio." | Mirada fija a cámara, serio y tranquilo, pequeño "no" con la cabeza |
| 2,5–4,7 s | T1 | "Lo va a reemplazar el negocio que sí la use." | Se inclina, levanta un dedo y aparece la sonrisa |
| 4,7–7,9 s | T1 | "Mientras tú contestas mensajes a mano, otro ya lo automatizó." | Teclea con los pulgares, sonrisa cansada |
| 7,9–11,8 s | T1 | "Y no hace falta ser grande para empezar." | Se endereza, palmas abiertas, señala arriba a la derecha (**giro**) |
| 12–15,8 s | T2 | "Empieza por lo repetitivo: responder, agendar, avisar." | Cuenta tres dedos al ritmo |
| 15,8–19 s | T2 | "Que lo haga la inteligencia artificial. Tú, a vender." | Señala a un lado ("delega") y pulgar arriba (**resultado**) |
| 19–21,4 s | T2 | "No es magia. Es un sistema." | Encoge los hombros, media sonrisa |
| 22–24,5 s | T3 | "El que empieza hoy, gana ventaja." | Brazos cruzados (**autoridad**) |
| 24,6–26,6 s | T3 | "¿Quieres el tuyo? Comenta IA." | Señala a cámara (**CTA**) |

**Reglas que salieron de tus primeras tomas (§13):**
- **Duración del clip = lo que dura el habla + 0,5 s.** Si el clip es más largo que el texto, el modelo rellena con repeticiones y muletillas.
- La voz de Flow habla a **≈ 3 palabras por segundo** (≈ 180 ppm), más rápido de lo que yo estimé. Los tiempos de arriba ya vienen de lo que midí en tus tomas.
- "IA" en medio de una frase: un análisis automático lo transcribió "ya" y otro, del mismo audio, "IA", así que **no es un fallo confirmado**. Escúchalo tú; si suena a "ya", T2 usa "inteligencia artificial" para evitarlo.

### Datos a confirmar antes de publicar
Ninguno: es un reel de **opinión**, sin cifras, sin clientes y sin testimonios, así que no necesita permisos de nadie. Solo comprueba que la frase del gancho ("la IA no va a reemplazar tu negocio") te representa. Si más adelante quieres un reel con un caso real (RivalFit, Milu & Co…), la guía sirve igual: solo cambias el guion (§12).

---

## 5 · Los prompts exactos (copiar y pegar)

### Prueba barata (hazla primero)
Sirve para comprobar **identidad, voz en español y sincronía** gastando lo mínimo (360p y la duración más corta que deje Flow). Adjunta `oficial_03_retrato`, `oficial_02_vistas_360`, `oficial_01_hoja_personaje`, `oficial_04_logo_pecho` y `ref_05_set_estudio`.

```text
Vertical 9:16 chest-up shot: from the top of his curls down to the middle of his torso, with about 12% of empty headroom above the hair and both hands always inside the frame when he gestures; eye-level, his face centered in the upper-middle third of the frame, the bottom 15% kept visually clean. Locked-off camera: no zoom, no reframing and no camera movement at all. The clip starts already in this exact framing, with him standing relaxed and facing the camera, arms down; the very first frame has the same framing as every other frame. A single continuous shot, no scene cuts, no camera shake.
The man in the video is a premium stylized photorealistic caricature of the official JGStudio character, the same man shown in the reference images: a slightly oversized head (about one fifth of the body height), short dense dark-brown curly hair with warm copper highlights, thin round metal glasses, a full trimmed beard with a short goatee, small silver hoop earrings, warm brown expressive eyes, a genuine friendly smirk, warm tan skin with natural texture. He wears a black zip-up hoodie with a small circular JG Studio logo on the left chest, matching the logo reference image exactly (white 'JG' letters with a red rising arrow, the word STUDIO in red, a thin red-to-white circle outline) and, whenever his legs are visible, black cargo joggers with a small JG Studio logo and white-and-black sneakers. Premium 3D-realistic character look: not a flat cartoon, not a different person.
Use the reference images only for his identity, face, outfit and proportions (the chest logo must copy the logo reference image exactly). Use the studio reference image for the backdrop, color and lighting: a smooth seamless dark graphite studio backdrop (#161616), without curtain folds or vertical stripes, with a soft deep-red radial glow in the upper right corner and subtle film grain; nothing else in the frame.
[0-2.5s] He looks straight into the camera, serious and calm, with a slow small head shake for "no". In a voice that is warm, upbeat and motivating, an adult male in his early thirties, speaking natural Latin American Spanish with a light neutral Venezuelan accent, medium-low pitch, clear diction, confident and friendly like a smart friend sharing something exciting, natural conversational pace of around 150 words per minute, an audible smile, real breaths and tiny pauses, energetic but never shouting, he says in Spanish: "La IA no va a reemplazar tu negocio."
Audio: only his voice plus very quiet studio room tone. No music, no sound effects.
Do not add captions, subtitles, watermarks or any on-screen text (only the small logo that is part of his hoodie stays visible). Keep his face, hair, glasses, beard, earrings, black hoodie with its JG Studio logo and caricature proportions identical to the references. No morphing, no lip-sync drift.
```

**Qué mirar:** ¿es *tu* caricatura (rizos, gafas, barba, pendientes, cabeza grande)? ¿el español suena natural, sin acento inglés raro? ¿la boca coincide con las palabras? ¿hay música o texto que no pedimos? Si algo falla, ve al §9 **antes** de generar las tomas largas.

### T1 · Gancho + problema + giro (12 s · nueva generación)
Imágenes: `oficial_03_retrato`, `oficial_02_vistas_360`, `oficial_01_hoja_personaje`, `oficial_04_logo_pecho`, `ref_05_set_estudio`. Formato 9:16. Duración 12 s. Prueba a 360p/720p, final a 720p.

```text
Vertical 9:16 chest-up shot: from the top of his curls down to the middle of his torso, with about 12% of empty headroom above the hair and both hands always inside the frame when he gestures; eye-level, his face centered in the upper-middle third of the frame, the bottom 15% kept visually clean. Locked-off camera: no zoom, no reframing and no camera movement at all. The clip starts already in this exact framing, with him standing relaxed and facing the camera, arms down; the very first frame has the same framing as every other frame. A single continuous shot, no scene cuts, no camera shake.
The man in the video is a premium stylized photorealistic caricature of the official JGStudio character, the same man shown in the reference images: a slightly oversized head (about one fifth of the body height), short dense dark-brown curly hair with warm copper highlights, thin round metal glasses, a full trimmed beard with a short goatee, small silver hoop earrings, warm brown expressive eyes, a genuine friendly smirk, warm tan skin with natural texture. He wears a black zip-up hoodie with a small circular JG Studio logo on the left chest, matching the logo reference image exactly (white 'JG' letters with a red rising arrow, the word STUDIO in red, a thin red-to-white circle outline) and, whenever his legs are visible, black cargo joggers with a small JG Studio logo and white-and-black sneakers. Premium 3D-realistic character look: not a flat cartoon, not a different person.
Use the reference images only for his identity, face, outfit and proportions (the chest logo must copy the logo reference image exactly); his pose and hand gestures follow the directions below. Use the studio reference image for the backdrop, color and lighting: a smooth seamless dark graphite studio backdrop (#161616), without curtain folds or vertical stripes, with a soft deep-red radial glow in the upper right corner and subtle film grain; nothing else in the frame (no props, no logos, no text). Warm key light from camera-left and a thin red-tinted rim light on the right edge of his hair and shoulder.
Natural, relaxed and expressive acting: real blinking, subtle head and shoulder movement, eyebrows lifting on questions, small genuine smiles, hands entering the frame only at chest height and only when he gestures, mouth shapes precisely synchronized with the Spanish words, short natural pauses of about 0.3 seconds between sentences. Speech delivery: clean, fluent and rehearsed, like a professional presenter who knows the script by heart. He says each line exactly once and never repeats a word or a phrase. No filler sounds or words (no 'eh', 'mmm', 'este', 'o sea', 'pues'), no stutters, no false starts, no stretched syllables. Each sentence starts right on its time and the clip ends within half a second after the last word. The letters IA are pronounced as the two letters 'i' and 'a', never as the word 'ya'.
Performance and dialogue (times are approximate budgets, not exact edit points):
[0-2.5s] He looks straight into the camera, serious and calm, with a slow small head shake for "no". In a voice that is warm, upbeat and motivating, an adult male in his early thirties, speaking natural Latin American Spanish with a light neutral Venezuelan accent, medium-low pitch, clear diction, confident and friendly like a smart friend sharing something exciting, natural conversational pace of around 150 words per minute, an audible smile, real breaths and tiny pauses, energetic but never shouting, he says in Spanish: "La IA no va a reemplazar tu negocio."
[2.5-4.7s] He leans slightly toward the camera, raises one finger and a smile appears, as if revealing a secret. In that same voice, he says in Spanish: "Lo va a reemplazar el negocio que sí la use."
[4.7-7.9s] He mimics typing on a phone with both thumbs, a tired knowing smirk, shoulders relaxed. In that same voice, he says in Spanish: "Mientras tú contestas mensajes a mano, otro ya lo automatizó."
[7.9-11.8s] He straightens up, the smile widens and his energy rises; he opens his palms, then points with one hand up and to his right (the viewer's right), leaving that area free. In that same voice, he says in Spanish: "Y no hace falta ser grande para empezar."
Audio: only his voice plus very quiet studio room tone. No music, no sound effects, no laughter, no background voices.
Do not add captions, subtitles, watermarks or any on-screen text (only the small logo that is part of his hoodie stays visible). Keep his face, hair, glasses, beard, earrings, black hoodie with its JG Studio logo and caricature proportions identical to the references for the entire clip. No morphing, no extra fingers, no lip-sync drift.
```

### T2 · Solución + resultados (+10 s · EXTENDER T1)
En Flow, abre la toma T1 ya buena y usa la opción de **extender / continuar** (conversación multi-turno). Los tiempos del prompt empiezan en 0 s del vídeo nuevo.

```text
Extend this video. The scene continues as the same single continuous shot, with the same man, the same 9:16 framing, the same backdrop, the same lighting and exactly the same voice. The timing below restarts at 0 s for the new footage.
Natural, relaxed and expressive acting: real blinking, subtle head and shoulder movement, eyebrows lifting on questions, small genuine smiles, hands entering the frame only at chest height and only when he gestures, mouth shapes precisely synchronized with the Spanish words, short natural pauses of about 0.3 seconds between sentences. Speech delivery: clean, fluent and rehearsed, like a professional presenter who knows the script by heart. He says each line exactly once and never repeats a word or a phrase. No filler sounds or words (no 'eh', 'mmm', 'este', 'o sea', 'pues'), no stutters, no false starts, no stretched syllables. Each sentence starts right on its time and the clip ends within half a second after the last word. The letters IA are pronounced as the two letters 'i' and 'a', never as the word 'ya'.
Performance and dialogue (times are approximate budgets, not exact edit points):
[0-3.8s] He keeps the upbeat energy and counts off three fingers one by one, in rhythm. In a voice that is warm, upbeat and motivating, an adult male in his early thirties, speaking natural Latin American Spanish with a light neutral Venezuelan accent, medium-low pitch, clear diction, confident and friendly like a smart friend sharing something exciting, natural conversational pace of around 150 words per minute, an audible smile, real breaths and tiny pauses, energetic but never shouting, he says in Spanish: "Empieza por lo repetitivo: responder, agendar, avisar."
[3.8-7s] He gestures to the side as if handing the work off, then lifts a thumb. In that same voice, he says in Spanish: "Que lo haga la inteligencia artificial. Tú, a vender."
[7-9.4s] A light shrug, a confident half smile, shoulders relaxed. In that same voice, he says in Spanish: "No es magia. Es un sistema."
Audio: only his voice plus very quiet studio room tone. No music, no sound effects, no laughter, no background voices.
Do not add captions, subtitles, watermarks or any on-screen text (only the small logo that is part of his hoodie stays visible). Keep his face, hair, glasses, beard, earrings, black hoodie with its JG Studio logo and caricature proportions identical to the references for the entire clip. No morphing, no extra fingers, no lip-sync drift.
```

### T3 · Payoff + CTA (+5 s · EXTENDER T2)
Si la herramienta te deja adjuntar imágenes al extender, añade `oficial_01_hoja_personaje` (incluye la pose de señalar).

```text
Extend this video. The scene continues as the same single continuous shot, with the same man, the same 9:16 framing, the same backdrop, the same lighting and exactly the same voice. The timing below restarts at 0 s for the new footage.
Natural, relaxed and expressive acting: real blinking, subtle head and shoulder movement, eyebrows lifting on questions, small genuine smiles, hands entering the frame only at chest height and only when he gestures, mouth shapes precisely synchronized with the Spanish words, short natural pauses of about 0.3 seconds between sentences. Speech delivery: clean, fluent and rehearsed, like a professional presenter who knows the script by heart. He says each line exactly once and never repeats a word or a phrase. No filler sounds or words (no 'eh', 'mmm', 'este', 'o sea', 'pues'), no stutters, no false starts, no stretched syllables. Each sentence starts right on its time and the clip ends within half a second after the last word. The letters IA are pronounced as the two letters 'i' and 'a', never as the word 'ya'.
Performance and dialogue (times are approximate budgets, not exact edit points):
[0-2.5s] He crosses his arms confidently, grounded, with a knowing smirk. In a voice that is warm, upbeat and motivating, an adult male in his early thirties, speaking natural Latin American Spanish with a light neutral Venezuelan accent, medium-low pitch, clear diction, confident and friendly like a smart friend sharing something exciting, natural conversational pace of around 150 words per minute, an audible smile, real breaths and tiny pauses, energetic but never shouting, he says in Spanish: "El que empieza hoy, gana ventaja."
[2.6-4.6s] He uncrosses one arm and points straight at the camera with a warm grin. In that same voice, he says in Spanish: "¿Quieres el tuyo? Comenta IA."
Audio: only his voice plus very quiet studio room tone. No music, no sound effects, no laughter, no background voices.
Do not add captions, subtitles, watermarks or any on-screen text (only the small logo that is part of his hoodie stays visible). Keep his face, hair, glasses, beard, earrings, black hoodie with its JG Studio logo and caricature proportions identical to the references for the entire clip. No morphing, no extra fingers, no lip-sync drift.
```

---

## 6 · Paso a paso en Google Flow

> Los nombres de menú pueden variar según tu cuenta. Si algo no coincide, mándame una captura y lo ajusto.

1. Entra en <https://labs.google/fx/tools/flow> con tu cuenta de Google y crea un **proyecto nuevo** ("JGStudio · IA no reemplaza 30s").
2. Elige el modo de vídeo **con imágenes de referencia** (suele llamarse *Ingredientes* o *Referencias*), no el de "texto a vídeo" a secas.
3. Selecciona el modelo **Gemini Omni 1.2 Flash** (si solo ves "Omni Flash", sirve; confirma que sea la 1.2 si lo indica).
4. Ajustes: **9:16 (vertical)** · duración **12 s** para T1 (el habla + 0,5 s) · 1 vídeo por generación (así no gastas el triple).
5. Sube las 5 imágenes: `oficial_03_retrato`, `oficial_02_vistas_360`, `oficial_01_hoja_personaje`, `oficial_04_logo_pecho`, `ref_05_set_estudio`.
6. **Primero la prueba barata** del §5. Revisa con la checklist (§7).
7. Cuando la prueba convenza, pega el **prompt T1** y genera. Mira la toma entera, con sonido, dos veces.
8. Si T1 está bien → **Extender** con el prompt T2 (10 s). Luego T3 (5 s).
9. Descarga cada toma (la mejor calidad que ofrezca) y nómbralas `T1.mp4`, `T2.mp4`, `T3.mp4`. Mira su duración: si el archivo de T2 dura 25 s, ya incluye T1; si dura 10 s, es solo la continuación. Dímelo y lo monto bien.
10. Si una toma es excelente pero blanda, súbela a **1080p** (el escalado cuesta menos que regenerar).

**Alternativa por API (sin Flow):** misma información, con una clave de Google AI Studio en un archivo `.env` (nunca en el chat). Coste ≈ 1,05 $ por toma de 15 s a 720p (≈ 2,10 $ el reel completo) más el escalado final. Si te interesa, te preparo el script; no lo he incluido porque no estás obligado a usarlo.

---

## 7 · Checklist de calidad de cada toma

Revísala con sonido, a pantalla completa, y en el móvil.

| Punto | Qué debe pasar | Si falla |
|---|---|---|
| Identidad | Rizos, gafas finas, barba con perilla, pendientes, sudadera negra con logo JG Studio, cabeza ligeramente grande | Repite añadiendo "keep the caricature proportions and the black JG Studio hoodie exactly as in the references" |
| Voz | Alegre y motivadora, igual de principio a fin | No cambies el bloque de voz; usa edición (§9) |
| Español | Pronunciación natural, sin acento inglés ni palabras inventadas | Prueba la versión fonética del §9 |
| Sincronía labial | La boca sigue las palabras sin "arrastre" | Genera de nuevo (no edites: la sincronía no se arregla editando) |
| Texto en pantalla | Ninguno | "Do not add any on-screen text" ya está; si aparece, edición |
| Música | Ninguna | Edición: "remove the music, keep only his voice and room tone" |
| Muletillas y repeticiones | Cada frase se dice **una sola vez**, sin "eh", sin sílabas alargadas, sin silencios muertos | Regenera; no se arregla en edición (§9) |
| Logo del pecho | Círculo negro con "JG" blanco y flecha roja, "STUDIO" en rojo. Sudadera **negra** | Edición de logo (§9) o lo corrijo yo en postproducción |
| Encuadre y arranque | Mismo plano desde el primer fotograma, aire sobre el pelo, manos dentro del cuadro | Regenera con el bloque de cámara nuevo |
| Volumen | Parecido entre tomas (yo lo igualo a −14 LUFS) | Nada: se corrige en el montaje |
| Fondo y luz | Grafito con brillo rojo arriba a la derecha | Edición de iluminación (§9) |
| Manos | 5 dedos, naturales | Regenera esa toma |
| Encuadre | Cara en el tercio superior-medio, sin cortes de plano | Recuerda "single continuous shot, no scene cuts" |

---

## 8 · Prompts para generar imágenes mejores del avatar (opcional)

Úsalos solo si `oficial_03_retrato` te da una cara blanda. Herramienta: el generador de imágenes de Flow (o Gemini), **subiendo como referencia `fuentes/oficial_hoja_personaje.png` y `fuentes/oficial_vistas_360.png`**. Siempre el mismo personaje.

**Bloque base (se pega delante de todas):**
```text
Create a new image of exactly the same character shown in the reference images: the same caricature-proportioned man with an oversized head, short dense dark-brown curly hair with copper highlights, thin metal glasses, full trimmed beard with a goatee, small silver hoop earrings and a black zip-up hoodie with the small circular JG Studio logo on the left chest. Keep his face identical. Premium studio-photography realism, vertical 9:16, dark graphite background (#161616) with a soft deep-red glow in the upper right corner, warm key light from the left and a thin red rim light. No text, no logos in the background.
```

**Variante A · hablando (la más útil: boca abierta a media frase)**
```text
He is caught mid-sentence, mouth slightly open in a warm "o" shape, eyebrows raised, friendly and energetic, looking straight into the camera, head and upper chest framed.
```
**Variante B · señalando a cámara**
```text
He points one index finger straight at the camera with a confident warm grin, hand slightly blurred in the foreground.
```
**Variante C · pulgar arriba**
```text
He gives a thumbs-up with a proud open smile, shoulders relaxed.
```
**Variante D · duda (mano en la barbilla)**
```text
He rests his hand on his chin, one eyebrow raised, thoughtful and amused.
```
**Variante E · brazos cruzados (autoridad)**
```text
He stands with his arms crossed, a knowing half smile, chin slightly up.
```
Guárdalas en `refs/` con el mismo patrón de nombres y sustituye las ampliadas.

---

## 9 · Cuando algo no sale bien

**Regla de oro de las ediciones:** un cambio por turno. Nombra el cambio y añade "keep everything else the same". Al encadenar varios, recuerda antes: "keep all character details and motion exactly as they are, only change …".

| Problema | Qué pegar (en inglés) |
|---|---|
| Fondo o luz incorrectos | `Keep everything else the same. Change only the backdrop: dark graphite (#161616) with a soft deep-red glow in the upper right corner, warm key light from the left.` |
| Música no pedida | `Keep everything else the same. Remove the music; keep only his voice and very quiet studio room tone.` |
| Aparece texto o subtítulos | `Keep everything else the same. Remove all on-screen text and captions.` |
| Cabeza "normalizada" (proporción humana) | `Keep everything else the same. Restore the slightly oversized caricature head, about one fifth of the body height, exactly as in the reference images.` |
| Más energía en la voz | Regenera la toma cambiando **solo** el final del bloque de voz por `…more upbeat and radiant, a brighter smile in the voice` y úsalo en todas |
| Más sosiego en la voz | Igual, con `…calmer and more reassuring, slightly slower pace` |
| Pronuncia mal una palabra | Cambia la palabra por su versión escrita fonética en el diálogo (p. ej. `lids` en lugar de `leads`), o reescribe la frase con una palabra más común |
| El español suena a doblaje en inglés | Añade antes del diálogo: `He speaks in native Spanish, with the rhythm and intonation of a native Latin American speaker.` |
| Repite una frase ("¿Quieres el tuyo? ¿Quieres el tuyo?") | Acorta el clip al habla + 0,5 s y deja el bloque de dicción. Si persiste: `He says this line only once, then closes his mouth and smiles silently until the end.` |
| Muletillas o sílabas alargadas ("Y noooo hace falta") | Regenera con el bloque de dicción; no pidas más tiempo del necesario |
| "IA" suena como "ya" (compruébalo a oído) | Escribe "inteligencia artificial" en esa frase |
| Logo equivocado o sudadera azul | `Keep everything else the same. Change only the hoodie: make it pure black and replace the small chest logo with the circular JG Studio logo from the logo reference image (a black circle with a white 'JG' and a red rising arrow, the red word STUDIO below and a thin red-to-white outline).` Si no lo clava, lo sustituyo yo en el montaje |
| Acelera una frase | Recorta una palabra (ver §4) o amplía su tramo en 0,5 s |
| Extensión con otra voz | Copia el bloque de voz **literal** en el prompt de la extensión (ya está) y no cambies ninguna palabra |
| Rechazo de las imágenes ("persona reconocible") | Prueba con solo `oficial_03_retrato` y `ref_05_set_estudio`. Si sigue rechazando, dímelo: hay una ruta alternativa (generar el vídeo con el plato y animar la caricatura con otra herramienta) |

**Voz clonada (plan B, opcional):** si más adelante quieres que todos los avatares suenen con *tu* voz clonada, la ruta es generar con la voz de texto de arriba y aplicar un **cambio de voz** (voice changer) a la pista de audio, que conserva el tiempo y por tanto la sincronía. No lo recomiendo para este reel: añade un paso y puede restar naturalidad.

**Si Flow te ofrece subir una referencia de voz/audio:** Google lo enseña en sus ejemplos de Flow, pero su API no lo admite. Pruébalo solo **después** de la toma de prueba y compáralo contra la voz de texto; no mezcles ambas en la misma toma.

---

## 10 · Después de generar: el montaje de marca

Cuando tengas `T1.mp4`, `T2.mp4`, `T3.mp4`, pásamelos y yo hago el resto con el motor de JGStudio:

| Capa | Qué se añade |
|---|---|
| Subtítulos | Archivo + tipografía de marca (Archivo 900 condensado, crema; palabra activa en rojo) en la zona segura |
| Palabras clave en pantalla | "EL QUE SÍ LA USE" en rojo (≈ 5 s) · lista animada RESPONDER / AGENDAR / AVISAR con un tick por dedo (≈ 15,5–19 s) · "ES UN SISTEMA" (≈ 23 s), en el hueco de arriba a la derecha |
| CTA | "COMENTA IA" en pantalla (≈ 27,4–30 s) |
| Sonido | Tick en cada palabra clave, whoosh en el giro (≈ 11,5 s), música original a −24 dB con ducking, sonic logo |
| Cierre | Outro vertical oficial de JGStudio (2,5 s) |
| Entrega | MP4 1080×1920, 30 fps, −14 LUFS, pico ≤ −1,5 dBTP + portada |

Los tiempos son aproximados: se ajustan a lo que el modelo diga realmente.

---

## 11 · Publicación

- Texto listo en `caption_reel.txt`.
- Activa la etiqueta de **contenido generado con IA** en Instagram y TikTok (avatar y voz sintética).
- El CTA es **IA**: crea en ManyChat la automatización "comentario IA → mensaje privado" **antes** de publicar (la de INFO de los posts ya existe aparte).
- Programa para el miércoles 11 a las 19:00 (Madrid) en el panel /cola cuando el vídeo esté montado.

---

## 12 · Plantilla para cualquier otro reel

Para un reel nuevo no cambias nada excepto el **guion**:

1. Copia los bloques 3.1 a 3.7 sin tocarlos (así el avatar, la voz y el set son siempre los mismos).
2. Escribe 3–4 tramos de 3–5 s con **una frase corta cada uno** y un gesto del vocabulario JG:
   - **señalar** → CTA · **mano en la barbilla** → duda / mito · **pulgar** → verdad / resultado · **brazos cruzados** → autoridad.
3. Comprueba el ritmo: palabras ÷ segundos ≤ 2,8.
4. Una toma como máximo de 15 s; para más, extiende (hasta 30 s) manteniendo el mismo bloque de voz.
5. Cierra siempre con una sola acción y palabra clave (IA, WEB, TIENDA…).

**Series que encajan con este formato:** "IA en 30 segundos", "Mito vs verdad", "JG responde" y los casos de "Construido por JG".

---

---

## 13 · Revisión de tus tres primeras tomas (8 nov)

Archivos revisados: `video1.mp4` (11,8 s), `video2.mp4` (8 s), `video3.mp4` (8 s). Todas en 720×1280 y 24 fps; para publicar hay que pasarlas a 1080×1920 y 30 fps.

**Lo que ya está bien:** la identidad (rizos, gafas, barba, pendientes, cabeza grande), la boca sincronizada, la voz alegre y el español natural, y la voz consistente entre tomas (tono medio 142–144 Hz en las dos primeras).

| Toma | Problema | Dónde | Arreglo |
|---|---|---|---|
| Todas | Sudadera **azul marino con el logo antiguo** (mascota) en vez de sudadera negra con el logo JG Studio | Todo el vídeo | Referencias oficiales + `oficial_04_logo_pecho` + bloque de personaje nuevo |
| 1 | Primer segundo: plano pequeño con brazos cruzados que **salta** a otro encuadre | 0–1,2 s | Bloque de cámara nuevo (arranca ya en el encuadre final, sin movimiento) |
| 1 | "no" **alargado** 1,2 s (muletilla) en "Y no… hace falta" y silencio muerto antes | 7,8–9,8 s | Bloque de dicción; regenerar |
| 2 | Posible "ya" en lugar de "IA" (no confirmado: otro análisis del mismo audio dio "IA") | 4,6 s | Escúchalo; si suena mal, escribir "inteligencia artificial" |
| 2 | Pulgar **cortado** por el borde inferior; mano de tres dedos algo deformada | 5–8 s | Plano chest-up con manos dentro; regenerar si persiste |
| 3 | "¿Quieres el tuyo?" dicho **dos veces** | 3,0 y 4,0 s | Clip de 5 s (el habla dura ≈ 5,9 s de 8) + dicción |
| 3 | Más bajo (−19 LUFS frente a −16) y tono más agudo (159 Hz frente a 143) | Toda la toma | Lo iguala el montaje; si suena distinta, regenerar |
| 1 | Pico de audio en 0 dBFS (riesgo de distorsión) | Toda la toma | Lo corrige el montaje |
| Todas | Telón con **rayas verticales** y tono granate en vez del grafito liso con brillo rojo | Fondo | Bloque de set: "sin pliegues ni rayas" |
| Todas | Mucha cabeza y poco aire arriba; sin hueco para el texto de Instagram | Encuadre | Plano chest-up con 12 % de aire |

Con esto, repite **T2 primero** (es la más corta y tiene el "ya"), comprueba el logo y la dicción, y después T1 y T3.

### Fuentes consultadas
- Documentación oficial de Gemini Omni Flash (parámetros, límites, extensión, guía de prompts): <https://aistudio.google.com/docs/omni>
- Anuncio de Gemini Omni 1.2 Flash (15 s, referencias, habla más natural, precio): <https://blog.google/innovation-and-ai/technology/developers-tools/introducing-gemini-omni-1-2-flash/>
- Guía de prompting de terceros (palancas de prompt, audio y límites): <https://morphic.com/resources/how-to/gemini-omni-flash-1-1-guide>
