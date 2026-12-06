# Nexo — Laboratorio de gematría / Gematria and Computational Text Analysis Laboratory

**Version:** 1.1.0  
**Creator / Creador:** Alex Diego Sánchez (alx5)  
**ORCID:** https://orcid.org/0009-0003-6784-0784  
**Project / Proyecto:** https://gematria.blog/  
**Author website / Web:** https://alx5.cc/  
**LinkedIn:** https://www.linkedin.com/in/alx5/

## Español

Aplicación web estática para explorar correspondencias numéricas de caracteres, análisis de textos, propiedades de enteros y calendarios civiles. Incluye 41 cifrados, seis operaciones, tablas personalizadas, comparador, búsqueda de coincidencias, cuaderno local e importación y exportación. La interfaz está en español. Las correspondencias numéricas son resultados de reglas computacionales, no pruebas de causalidad o predicción.

## English

Nexo is a Spanish-language, browser-based web application for gematria and computational text analysis, with 41 letter-to-number mappings, six operations, custom tables, multi-input comparison, integer analysis, civil calendar conversions and a local notebook. It uses HTML, CSS and JavaScript without a server-side application. Numerical coincidences are computational results, not evidence of causal or predictive relationships.

## Uso / Usage

La distribución web completa incluye los recursos de ejecución; extraer todos los archivos o publicar el ZIP completo en Cloudflare Pages, con `index.html` en la raíz. El archivo de fuentes para archivo académico es distinto: consultar `ARCHIVO-FUENTES.md` si está presente. Para probar el motor sin dependencias externas: `node --test tests/engine.test.cjs`.

The full web distribution includes runtime assets. The separate source archive does not bundle third-party datasets or the minified Hebrew calendar library; see `ARCHIVO-FUENTES.md` for details.

## Licencias / Licenses

Código de aplicación / Application code: GPL-3.0-or-later (`LICENSE.txt`). Las dependencias y colecciones de datos mantienen sus propias licencias y atribuciones; véase `docs/FUENTES.md`. No se atribuye al creador de Nexo la autoría de esos recursos de terceros. / Third-party resources retain their own licenses and authorship.

## Citation / Cita

[![DOI](https://zenodo.org/badge/DOI/10.5281/zenodo.24908812.svg)](https://doi.org/10.5281/zenodo.24908812)

- Author: Alex Diego Sánchez (alx5)
- Version: 1.1.0
- DOI: https://doi.org/10.5281/zenodo.24908812
- ORCID: https://orcid.org/0009-0003-6784-0784

Please use `CITATION.cff` when citing this software.
