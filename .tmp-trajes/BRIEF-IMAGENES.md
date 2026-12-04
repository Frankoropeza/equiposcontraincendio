# BRIEF — cuatro fotografías para la ampliación de «trajes para bomberos»

Repositorio: `/Volumes/KINGSTON/Proyectos/EQUIPOSCONTRAINCENDIO`.
Contexto: se amplía el clúster de trajes para bomberos del sitio. Hacen falta cuatro fotografías
nuevas: una ficha de producto y tres artículos del blog.

## Archivos a entregar (nombres exactos)

1. `public/images/productos/traje-forestal-brigada.avif`
   Ficha nueva: prenda forestal de brigada (incendio de vegetación e interfaz urbano-forestal).
   La foto debe mostrar **una chaqueta y un pantalón forestales monocapa**, de tejido ligero color
   amarillo-arena o amarillo-verdoso, con cintas reflejantes, colgados en un gancho o extendidos
   sobre una mesa de taller. Prenda **ligera y de una sola capa**: NO el traje estructural
   voluminoso tricapa (ese ya tiene su propia foto y no debe parecerse).

2. `public/images/articulos/cuanto-cuesta-un-traje-de-bombero.avif`
   Artículo sobre qué compone el costo de un traje de bombero en México.
   La foto debe mostrar **un conjunto estructural completo de chaquetón y pantalón extendido o
   colgado**, con casco, guantes y botas al lado, sobre un piso o mesa de almacén industrial.
   Se trata de mostrar «todo lo que se paga», no un precio: sin etiquetas, sin números.

3. `public/images/articulos/lavado-inspeccion-y-retiro-del-traje-estructural.avif`
   Artículo sobre lavado, inspección y retiro de servicio del conjunto estructural.
   La foto debe mostrar **un chaquetón estructural extendido sobre una mesa de inspección bien
   iluminada**, con las capas o el forro visible, y una lavadora extractora industrial al fondo
   o un tendedero con prendas colgadas para secar. Taller limpio, ambiente de mantenimiento.

4. `public/images/articulos/como-medir-tallas-de-chaqueton-y-pantalon.avif`
   Artículo sobre cómo tomar medidas para chaquetón y pantalón de bombero.
   La foto debe mostrar **una cinta métrica de sastre sobre un chaquetón estructural extendido
   en una mesa**, con el pantalón al lado. Enfoque en la medición. Sin personas.

## Procedimiento

1. Genera las cuatro imágenes con tu herramienta integrada `image_gen` (las deja en
   `$CODEX_HOME/generated_images/`). NO uses `scripts/generate-fal-images.mjs`: pide `FAL_KEY`,
   que no está definida en esta máquina.
2. Convierte a AVIF 1200×800 (3:2), calidad ~55, con los nombres exactos de arriba.
3. Genera las variantes 320/400/640/800 **solo de esas cuatro imágenes**. No corras el script
   global `make-variants.mjs`: tropieza con `public/images/generadas/`.
   El nombre de la variante es `<nombre>-320.avif`, `<nombre>-400.avif`, etc., junto al original.

## Reglas

- Fotografía realista: nada de ilustración, dibujo, vector, render 3D ni CGI.
- Sin texto, sin rótulos, sin logotipos, sin marcas de agua. Sin llamas. Sin personas.
- Contexto mexicano, comercial o industrial.
- Proporciones correctas y nada inventado: ni certificaciones, ni marcas, ni colores de fantasía.
- **No edites nada dentro de `src/`** (ni textos, ni frontmatter). El cableado lo hago yo.
- No toques `public/images/generadas/` ni ninguna imagen existente.
- No hagas commit, no hagas push, no despliegues.

Termina con un reporte breve: archivos entregados, dimensiones, peso y qué ajustaste.
