# Nexo 1.1.0 — fuentes, versiones y licencias

Revisión: 6 de diciembre de 2026. No se realizan solicitudes a estas fuentes al usar la aplicación. Todos los archivos necesarios están incluidos.

## Código de Nexo

`engine.js`, `app.js`, `index.html`, `style.css` y `sw.js` se distribuyen bajo **GNU GPL versión 3 o posterior**. Texto completo en `LICENSE.txt`. El código fuente de la aplicación está incluido directamente y se ejecuta sin compilar.

## Hebcal HDate 0.23.1

- Autores: Danny Sadinoff, Michael J. Radwin, Eyal Schachter y colaboradores.
- Fuente: https://github.com/hebcal/hdate-js
- Distribución: `@hebcal/hdate@0.23.1`.
- Licencia: GPL-2.0-or-later. Texto en `docs/HEBCAL-LICENSE.txt`.
- Archivo ejecutado: `vendor/hdate.min.js`, empaquetado desde los módulos ESM del paquete sin alterar los algoritmos.
- El ZIP recibido contiene el bundle minificado, pero no los módulos originales ni el proceso de compilación. Para redistribuirlo, obtén el código fuente correspondiente de la versión indicada y cumple su licencia; véase también la fuente del proyecto.
- Uso: conversión hebrea bidireccional. La conversión de fecha civil usa días absolutos para evitar desplazamientos por zona horaria.

## Diccionario español

- RLA-ES, Santiago Bosio y colaboradores; distribución `dictionary-es@4.0.0`, diccionario es_ES versión 2.8.
- Fuente del empaquetado: https://github.com/wooorm/dictionaries/tree/main/dictionaries/es
- Fuente del proyecto lingüístico: https://github.com/sbosio/rla-es
- Se elige la opción GPL-3.0-or-later del esquema de licencias de la distribución. Créditos completos en `docs/DICCIONARIO-LICENCIA.txt`.
- Transformación: se eliminan las marcas de afijos de cada línea de `index.dic`, se eliminan duplicados y se ordenan las entradas. **54.971 entradas base**. No se expanden las formas flexionadas de los afijos; no es un inventario de todas las palabras españolas.

## Biblia Reina-Valera 1909

- Edición histórica de dominio público. No se distribuye la Reina-Valera 1960.
- Referencia del estado de la edición: https://ebible.org/spaRV1909/copyright.htm
- Fuente JSON descargada: https://github.com/Amosamevor/Bible-json/blob/main/versions/es/REINA%20VALERA%201909.json
- Se reestructura como registros `[libro, capítulo, versículo, texto]`, conservando el texto de la fuente. **66 libros y 31.102 versículos**. Se conservan la ortografía, las mayúsculas y los acentos históricos.
- La aplicación muestra el cálculo sobre el texto exacto de esa edición. No afirma que esos totales sean los de los originales hebreos o griegos.

## Concordancias Strong

- Texto histórico: James Strong, diccionarios griego (1890) y hebreo (1894).
- Adaptación digital: Open Scriptures, Ulrik Petersen, David Troidl, David Instone-Brewer y demás créditos originales incluidos en `docs/STRONGS-CREDITOS.txt`.
- Fuente: https://github.com/openscriptures/strongs
- Distribución: paquete npm `strongs@1.0.2`.
- Las cabeceras originales identifican la adaptación JSON como **CC-BY-SA**, sin indicar versión. Se conservan esas cabeceras y sus créditos en el archivo distribuido y en `docs/STRONGS-CREDITOS.txt`; no se atribuye una versión de licencia distinta.
- **14.197 entradas**. Se muestran el lema, su identificador y la definición original en inglés. El valor se calcula sobre el lema, no sobre el identificador H/G.
- El diccionario no es un interlineal alineado con los versículos españoles.

## Tablas de cifrados

- Compatibilidad y nombres: https://gematrinator.com/ciphers y https://gematrinator.com/faq
- Tablas Latin/Jewish y English/Sumerian: https://www.gematrix.org/gematria/
- ALW: orden `ALWHSDOZKVGRCNYJUFQBMXITEP`, valores 1–26.
- Trigrammaton: tabla de correspondencias de https://www.apesofthoth.com/dictionary; I=0, L=1, C=2…U=25, &=26.
- Las tablas y fórmulas exactas están disponibles dentro de la aplicación. Las etiquetas «Capitales añadidas» y «Capitales alternadas» se definen por su tabla; no se atribuye equivalencia a todas las variantes históricas con nombres similares.

## Despliegue

Cloudflare Pages, carga directa de archivos estáticos:
https://developers.cloudflare.com/pages/get-started/direct-upload/

La aplicación no incorpora código de servidor ni servicios facturables. Las condiciones del plan del alojamiento son independientes de esta copia gratuita del programa.
