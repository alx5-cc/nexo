# Source archive / Archivo de fuentes

This deposit contains the Nexo application source, not a self-contained offline distribution. The full demonstration is available at https://gematria.blog/ after deployment by the creator.

The uploaded original included a minified Hebcal HDate 0.23.1 library and transformed third-party reference collections. This archive deliberately excludes them because the original upload did not include complete corresponding upstream source/build materials, and not all redistribution terms were independently verified. Their provenance, upstream versions, credits and original SHA-256 values are in `docs/FUENTES.md` and `docs/DATOS-SHA256.json`.

To restore the full interface, provide compatible copies of `vendor/hdate.min.js`, `data/words.js`, `data/bible.js`, and `data/strongs.js` from a lawfully obtained full distribution or reconstruct them from the documented upstream sources. The expected globals are `Hebcal`, `NEXO_WORDS`, `NEXO_BIBLE`, and `NexoStrongs`. Run the app from a static HTTP server. The service worker requires all four runtime assets to pre-cache; without them it cannot install. The standalone calculation engine can be run and tested without those assets: `node --test tests/engine.test.cjs`.

Este depósito no contiene el paquete autónomo completo: excluye las colecciones de terceros y la biblioteca minificada. Para ejecutar la interfaz completa, restaura los cuatro recursos mencionados respetando sus licencias. El motor de cálculo y sus pruebas funcionan sin esas dependencias. El sitio público es la demostración, no el archivo fuente.

The creator should verify rights to the application code and artwork before publication. No DOI or publication date has been invented; Zenodo assigns the DOI on publication. GPL-3.0-or-later applies to the Nexo application code; third-party credits are retained for transparency, not to claim ownership.
