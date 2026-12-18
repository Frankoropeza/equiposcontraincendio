# Contactos comerciales — pausar y reactivar

Un interruptor por dominio. El sitio, sus páginas y su contenido siguen en línea;
lo único que cambia son los canales comerciales del cliente.

## El interruptor

`contactos/estado.json`

```json
{ "estado": "activo" }
```

Valores: `activo` | `pausado`. Nada más decide el estado. No hay fechas de
vencimiento ni detección automática de pago: sólo cambia por orden expresa.

## Pausar

1. `contactos/estado.json` → `"estado": "pausado"`, y anota `autorizado_por`,
   `fecha` y `orden` en el mismo archivo.
2. `npm run build` (el gate corre solo en `postbuild`).
3. `node scripts/contactos-verify.mjs` → debe decir `✓ Sin teléfonos…`.
4. Commit + push a `main`. El workflow despliega y verifica el `build-id`.
5. `node scripts/contactos-verify.mjs --live` contra el dominio público.
   **Hasta que esto pase, el dominio NO está pausado.**

## Reactivar

1. Confirmar si vuelven los destinos respaldados en `contactos/respaldo.json`
   o si hay nuevos (si son nuevos, actualizar primero el respaldo).
2. `contactos/estado.json` → `"estado": "activo"`.
3. `npm run build` → el gate verifica que los canales volvieron a `dist/`.
4. Push, y `node scripts/contactos-verify.mjs --live`.
5. Revisar los enlaces en el navegador **sin enviar mensajes ni formularios**.

## Qué hace la pausa

- Quita del HTML publicado: enlaces `tel:`, `mailto:`, `wa.me`, los números y
  correos en texto, los atributos que los llevan al navegador y los campos
  comerciales del JSON-LD. No se oculta con CSS: no se emite.
- Deja la página de contacto en línea con un mensaje neutral.
- No toca: URLs, respuestas HTTP, canonicals, títulos, descripciones, H1,
  contenido, interenlazado, sitemap, robots ni reglas de indexación.

## Qué NO se toca nunca

Lo declarado en `contactos/respaldo.json → excepciones`: el 911, avisos de
seguridad, directorios de estaciones y protección civil, teléfonos de empresas
aliadas y canales exigidos por contrato o por el aviso de privacidad.
El gate trabaja con **lista blanca**: sólo los valores exactos del respaldo.

## Nota para sesiones en la nube

`contactos-verify.mjs --live` usa `fetch`, que no lee el proxy del contenedor.
Desde una sesión en la nube hay que correrlo así:

```
NODE_USE_ENV_PROXY=1 NODE_EXTRA_CA_CERTS=/root/.ccr/ca-bundle.crt npm run contactos:verify:live
```

y el dominio debe estar en los hosts permitidos del entorno. En local y en
GitHub Actions no hace falta nada de esto.

## Límites conocidos

Ver `contactos/respaldo.json → limitaciones` (fichas externas, caché de
buscadores, formularios con receptor de terceros).
