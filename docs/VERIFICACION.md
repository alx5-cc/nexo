# Verificación de Nexo 1.1.0

## Resultados de esta revisión

10 pruebas del motor superadas (`node --test tests/engine.test.cjs`). 23 comprobaciones estáticas superadas.

- IDs HTML únicos
- Seis módulos y guía
- Navegación interna sin enlaces rotos
- IDs literales JavaScript presentes
- Controles registrados presentes
- Recursos HTML presentes
- Caché: todos los archivos existen
- Caché versionada
- Módulo y datos eliminados
- Referencias eliminadas en código y documentación visible
- CSS sin errores de análisis sintáctico de nivel superior
- ORCID y autor presentes
- SHA-256 original: data/strongs.js
- SHA-256 original: data/words.js
- SHA-256 original: data/bible.js
- Sintaxis JS: app.js
- Sintaxis JS: engine.js
- Sintaxis JS: sw.js
- Sintaxis JS: vendor/hdate.min.js
- Sin patrones de credenciales comunes: app.js
- Sin patrones de credenciales comunes: engine.js
- Sin patrones de credenciales comunes: index.html
- Sin patrones de credenciales comunes: sw.js

## Límites

Chromium inició, pero bloqueó la navegación local con ERR_BLOCKED_BY_ADMINISTRATOR. No se verificaron visualmente la interfaz, el uso sin conexión, ni las interacciones DOM completas. Tampoco se verificó el despliegue en producción. La revisión de patrones de credenciales no es una auditoría de seguridad exhaustiva. Las licencias de terceros se documentan en FUENTES.md; no se ha podido obtener el código fuente correspondiente de Hebcal desde la red.
