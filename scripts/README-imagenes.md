# Cómo se hacen las imágenes de este sitio

Regla de Frank (2026-12-04): **en el sitio no hay dibujos**. Toda imagen es una fotografía
realista y tiene que mostrar lo que la página explica, no una idea aproximada del producto.
Una ficha de extintor de agua no se ilustra con una bodega: se ilustra con el extintor.

## Vía que funciona hoy: Codex con su herramienta `image_gen`

Las fotografías de diciembre de 2026 las generó Codex con su herramienta integrada `image_gen`
(deja los PNG en `$CODEX_HOME/generated_images/`). No necesita ninguna clave de API.

Flujo probado, con el reparto de trabajo que evita pisarse:

1. Se escribe un brief con la lista exacta de archivos a entregar, qué explica cada ficha y las
   reglas de la imagen. Ejemplo real: `.tmp-imagenes/BRIEF.md` (carpeta de trabajo, ignorada).
2. `codex exec -s workspace-write "Lee .tmp-imagenes/BRIEF.md y ejecútalo completo"`.
   El envoltorio de cola está en `~/.local/bin/codex`.
3. Codex **solo genera imágenes**: no edita `src/`, no hace commit y no despliega. El cableado
   (`image:` de la ficha, tarjetas de categoría, textos `alt`), los gates y la publicación los
   hace quien lo lanzó, después de ver cada imagen.
4. Entrega AVIF de **1200 px de ancho** en 3:2 (1200×800), calidad ~55, en `public/images/<área>/`.
5. Variantes 320/400/640/800 con `node scripts/make-variants.mjs` (o a mano si el script tropieza
   con alguna carpeta que no se debe tocar).

### Reglas de la imagen (van en todo brief)

- Fotografía realista: nada de ilustración, dibujo, vector, render 3D ni CGI.
- Sin texto, sin rótulos, sin logotipos ni marcas de agua. Si una señal tiene que llevar texto
  porque el producto *es* la señal, va en español.
- Contexto mexicano, comercial o industrial. Nada de llamas ni de gente en peligro.
- Proporciones correctas: una campana de alarma no es una campana de iglesia.
- Nada que la ficha no respalde: ni colores, ni certificaciones, ni cantidades inventadas.

### Convenciones del repositorio

- `tests/accessories-catalog-contract.test.mjs` exige que cada ficha de accesorios tenga su imagen
  con el **nombre de su slug**. Si renombras el archivo, ese test falla.
- `tests/image-variants.test.mjs` exige que todo AVIF de más de 800 px tenga sus variantes 640 y
  800 (salta `og/` y `generadas/`).
- El manifiesto de `scripts/gen-placeholders.mjs` está **vacío a propósito**: generaba los dibujos
  provisionales y volver a declarar ahí una ruta que ya tiene foto pondría el SVG encima.

## Vía antigua: fal.ai (`scripts/generate-fal-images.mjs`)

Sigue en el repositorio, pero **no se puede usar en la Mac de Frank: `FAL_KEY` no está definida**.
Un intento de diciembre de 2026 se detuvo justo por eso. Úsala solo si algún día hay clave.

1. Prepara un JSON con objetos `{ "output": "ruta/nombre.png", "prompt": "..." }`.
2. Define `FAL_KEY`. Opcionalmente `FAL_MODEL` (por defecto `fal-ai/flux/dev`).
3. Node 20 o superior, que ya trae `fetch` global.
4. `FAL_KEY=tu_clave node scripts/generate-fal-images.mjs input.json public/images`.
5. Crea las subcarpetas de `output` y sobrescribe lo que exista.
6. Tres intentos por imagen con backoff, y continúa con las demás si una falla.
7. Al final lista las imágenes generadas y las salidas fallidas.
