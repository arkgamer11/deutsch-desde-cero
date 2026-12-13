# Deutsch desde cero

App web para estudiar alemán desde cero hasta C1, con dos rutas: **general** y **medicina** (incluye preparación para la Fachsprachprüfung). Para hispanohablantes.

HTML y JavaScript puro, sin dependencias ni paso de compilación. Abre `index.html` o publícalo tal cual (GitHub Pages, Netlify).

## Qué incluye
- Ruta guiada A1 en 10 unidades, práctica ¿du o Sie?, tarjetas en ambos sentidos y pronunciación al tocar palabras
- Tarjetas con repaso espaciado, gramática con ejercicios y repaso espaciado, lectura, modismos y sesión diaria única
- Comprensión auditiva con diálogos de varias voces y práctica de dictado y pronunciación
- Simulacros inspirados en Goethe-Zertifikat B1 a C1 y en la Fachsprachprüfung, con casos de anamnesis y entrenador de Arztbrief
- Diccionario al tocar palabras (botón «Palabras»)

## Estructura
- `index.html`: la app (navegación, sesiones, progreso)
- `common.js`: registro de contenido (`REG`, `EXR`, `PREPREG`)
- `g-*.js`: contenido general; `m-*.js`: contenido médico
- `ex-*.js`: ejercicios y traducciones; `hoer.js`: audios; `sim.js`, `prep.js`, `fsp-*.js`: simulacros
- `dict.js`: diccionario al tocar

## Instalar en el celular
Sirve como PWA: ábrela por https (GitHub Pages o Netlify) y usa «Instalar app» (Chrome, Android) o «Agregar a pantalla de inicio» (Safari, iPhone). Después funciona sin conexión.
Al publicar cambios, sube `VERSION` en `sw.js` para que los dispositivos actualicen su copia guardada.

## Notas
- El progreso se guarda en el navegador (localStorage); no se sincroniza entre dispositivos.
- Contenido escrito como material de práctica de idioma, no oficial ni revisado por hablantes nativos. Los casos clínicos no son guía de manejo.
