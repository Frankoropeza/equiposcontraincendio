# Auditoría SEO técnica — 2026-12-03

Alcance: revisión estática de `src/` en modo solo lectura. No se ejecutaron build ni Git. Todos los canonicals listados son autocanonicals: el layout toma `Astro.url.pathname` si no hay override y lo absolutiza con slash final. Evidencia: `src/layouts/BaseLayout.astro:79-105`, `src/lib/seo.ts:63-77,411-426`. No encontré overrides `canonical:` en las entradas auditadas.

## A. Canibalización

### 1. Cluster “señalización / señalamientos / señales de Protección Civil”

**Severidad: IMPORTANTE.** Hay seis URLs calificadas por slug, title, H1 o keywords. No son duplicados exactos, pero dos piezas informacionales compiten por “señales de protección civil” y el hub comercial usa prácticamente el mismo encabezado.

| URL | Fuente | `<title>` final | H1 final | Intención | Canonical |
|---|---|---|---|---|---|
| `/productos/senalizacion/` | `src/content/l3/productos/senalizacion.md:4,9-25` | Señales de protección civil y señalamientos de extintor | Señales de protección civil y de emergencia: color, forma y símbolo | Comercial: suministro/instalación | Self |
| `/productos/senalizacion-fotoluminiscente/` | `src/content/productos/senalizacion-fotoluminiscente.md:2-12,47-65` | Señalización fotoluminiscente \| Rutas y equipos | Señalización fotoluminiscente — continuidad visual durante un apagón | Comercial: material específico | Self |
| `/productos/senalamientos-de-seguridad/` | `src/content/productos/senalamientos-de-seguridad.md:2-12,54-76` | Señalamientos de seguridad \| Selección por área | Señalamientos de seguridad — mensajes claros donde se toman decisiones | Comercial: familia amplia de señalética | Self |
| `/productos/senalamiento-de-extintor/` | `src/content/productos/senalamiento-de-extintor.md:2-14,53-75` | Señalamiento de extintor \| Tamaño, ubicación y montaje | Señalamiento — localiza el equipo desde el recorrido | Comercial: señal específica de extintor | Self |
| `/blog/senales-proteccion-civil-significado/` | `src/content/articulos/senales-proteccion-civil-significado.mdx:2-17` | Señales de protección civil y su significado | Señales de protección civil y su significado, por color y forma | Informacional: significado, color, forma y NOM-003 | Self |
| `/blog/senalizacion-rutas-evacuacion-nom/` | `src/content/articulos/senalizacion-rutas-evacuacion-nom.mdx:2-16` | Señales de protección civil y rutas de evacuación | Señales de protección civil y rutas de evacuación: NOM-026 y NOM-003 | Informacional: rutas, evacuación y aplicación normativa | Self |

`/productos/lamparas-de-emergencia/` pertenece a la categoría `senalizacion`, pero no entra al cluster por title/H1/slug/keywords: su foco es iluminación de respaldo. Evidencia: `src/content/productos/lamparas-de-emergencia.md:2-12,47-53`.

**Veredicto: DIFERENCIAR intención; no fusionar ni aplicar 301.**

| Riesgo | Evidencia | Acción concreta |
|---|---|---|
| Hub comercial y artículo informacional comparten el núcleo “Señales de protección civil”. | Hub: `src/content/l3/productos/senalizacion.md:9-25`; artículo: `src/content/articulos/senales-proteccion-civil-significado.mdx:2-13`. | Mantener al hub como página de cotización/suministro y al artículo como guía de interpretación normativa. Reforzar en title/H1 del hub lenguaje transaccional (“cotizar”, “suministro”, “instalación”) y reservar “significado / colores / formas” para el artículo. |
| Los dos artículos comparten “Señales de protección civil” en title, aunque la cobertura sí es distinta. | Artículo de significado: colores, formas y NOM-003 (`senales-proteccion-civil-significado.mdx:33-115`); artículo de rutas: evacuación, NOM-026/NOM-003 y colocación (`senalizacion-rutas-evacuacion-nom.mdx:26-80`). | Conserva ambos: uno debe ser la URL principal para “significado/colores/formas” y el otro para “señalización/rutas de evacuación”. Añadir enlaces contextuales recíprocos con anchors que expresen esa separación. |
| Las fichas comerciales no son redundantes: cada una resuelve una compra distinta. | Fotoluminiscencia: `senalizacion-fotoluminiscente.md:85-103`; familia amplia: `senalamientos-de-seguridad.md:92-112`; extintor: `senalamiento-de-extintor.md:91-109`. | Mantener páginas separadas y asegurar que la L3 enlace a cada ficha con anchor específico por caso de uso, no con “señalización” genérico. |

---

### 2. Base trípode vs. soportes y accesorios

**Severidad: MENOR.**

| URL | Fuente | `<title>` / H1 | Intención | Canonical |
|---|---|---|---|---|
| `/productos/base-tripie-porta-extintor-piso/` | `src/content/productos/base-tripie-porta-extintor-piso.md:2-3,26-61` | Base trípode porta extintor de piso / Base trípode | Comercial específica: base de piso sin fijación mural | Self |
| `/productos/soportes-accesorios-extintor/` | `src/content/productos/soportes-accesorios-extintor.md:2-3,48-83` | Soportes, gabinetes y accesorios para extintor / Soporte y base | Comercial de categoría: muro, piso, vehículo y gabinetes | Self |

**Veredicto: DIFERENCIAR intención; no fusionar.**

La ficha específica es un subconjunto legítimo de la categoría general. Además, se enlazan de forma recíproca y con contexto:

- Base → categoría: `src/content/productos/base-tripie-porta-extintor-piso.md:82`.
- Categoría → base: `src/content/productos/soportes-accesorios-extintor.md:92`.

**Acción concreta:** sostener “base trípode de piso” como query de producto específico y “soportes/gabinetes/accesorios” como hub comparativo. Evitar que la categoría intente posicionar de forma principal para “base trípode porta extintor”.

---

### 3. Home `/` vs. catálogo `/productos/`

**Severidad: IMPORTANTE.** Hay solapamiento real en “equipo(s) contra incendio” y “equipos de protección contra incendios”.

| URL | Title / meta | H1 | Primer bloque relevante | Intención actual |
|---|---|---|---|---|
| `/` | Title generado: `Equipo contra incendio \| venta de equipo contra incendios`; keywords en `src/config/site.ts:134-138`, aplicadas por `src/pages/index.astro:68-72` y resueltas por `src/lib/seo.ts:235-247`. Meta: “Equipo contra incendio en CDMX y Edomex…” en `src/config/site.ts:64-67`. | “Venta de equipo contra incendio y extintores en CDMX y Estado de México” — `src/data/home.ts:145-154`. | “Venta de equipo contra incendio” y familias de catálogo — `src/pages/index.astro:90-99`. | Comercial de proveedor integral: venta, instalación y mantenimiento. |
| `/productos/` | “Material contra incendios: catálogo de equipos y sistemas” — `src/pages/productos/index.astro:106-110`. | “Material contra incendios: equipos y sistemas de protección” — `src/pages/productos/index.astro:114-122`. | “Encuentra extintores, detectores, mangueras, señalización…” — `src/pages/productos/index.astro:116-121`. También usa “Equipos de protección contra incendios” — `src/pages/productos/index.astro:177-189`. | Comercial de exploración y selección de catálogo. |

**Veredicto: DIFERENCIAR intención.**

No son candidatas a fusión: la home vende a CONINC como proveedor y `/productos/` organiza el inventario. Pero ambos atacan la misma SERP comercial genérica.

**Acción concreta:** fijar el rol semántico de la home en “proveedor / venta, instalación y mantenimiento en CDMX-Edomex” y el de `/productos/` en “catálogo / material / fichas por familia”. Reducir la repetición de “equipos de protección contra incendios” en encabezados del catálogo si no aporta una subintención distinta.

---

### 4. Bajo riesgo vs. mediano y alto riesgo

**Severidad: MENOR.**

| URL | Keyword / title | H1 | Intención |
|---|---|---|---|
| `/proteccion-civil/comercios-de-bajo-riesgo/` | Principal: “protección civil para negocios de bajo impacto”; secundarias incluyen “qué pide protección civil para un negocio” — `src/content/giros/comercios-de-bajo-riesgo.md:18-25`. | Protección Civil para negocios de bajo riesgo — `src/content/giros/comercios-de-bajo-riesgo.md:8-13`. | Checklist mínimo, exención de Programa Interno y visto bueno municipal. |
| `/proteccion-civil/negocios-de-mediano-y-alto-riesgo/` | Principal: “programa interno de protección civil mediano riesgo”; secundaria exacta “requisitos de protección civil para una empresa” — `src/content/giros/negocios-de-mediano-y-alto-riesgo.md:18-25`. | Protección Civil para negocios de mediano y alto riesgo — `src/content/giros/negocios-de-mediano-y-alto-riesgo.md:8-13`. | Programa Interno, plazos, póliza, tercero acreditado y dictamen. |

Las rutas y H1 se generan desde la colección `giros`: `src/pages/proteccion-civil/[giro].astro:8-20`, `src/components/GiroL3.astro:100-117`.

**Veredicto: DIFERENCIAR intención; no fusionar.**

La expresión genérica “requisitos de protección civil para una empresa” solo está declarada en la URL de mediano/alto riesgo. La de bajo riesgo sí se acerca semánticamente, pero cubre la excepción y el piso mínimo; no existe duplicación de keyword principal.

**Acción concreta:** en la página de mediano/alto, preservar la query genérica y explicar temprano el criterio de clasificación. En la de bajo riesgo, mantener explícitamente “negocio pequeño / bajo impacto / sin Programa Interno” para evitar competir por la consulta genérica.

## B. Grafo de enlazado interno

### 5. Salientes desde artículos y plantillas

Conteo: enlaces del contenido y módulos propios de la página; se excluyen header, footer, navegación global, WhatsApp y `RelatedGuides` global.

| Página | Enlaces internos renderizados | Destinos comerciales | ¿Llega a ficha de producto? | Hallazgo |
|---|---:|---|---|---|
| `/blog/senales-proteccion-civil-significado/` | 12 elementos; 7 destinos únicos | L3 `/productos/senalizacion/`; fichas `/productos/senalizacion-fotoluminiscente/`, `/productos/senalamientos-de-seguridad/`; servicio `/servicios/inspeccion/` | Sí: 4 elementos a fichas, contando enlaces de cuerpo y widget duplicados | Correcto, aunque tres destinos comerciales se duplican entre cuerpo y sidebar. |
| `/blog/como-usar-un-extintor/` | 12 elementos; 8 destinos únicos | Fichas `/productos/extintor-co2/`, `/productos/extintor-clase-k/`; servicios `/servicios/mantenimiento/`, `/servicios/capacitacion-dc3/` | Sí: 2 enlaces directos a fichas | Correcto. Empuja a dos productos de uso concreto. |
| `/blog/que-es-un-extintor/` | 14 elementos; 9 destinos únicos | L3 `/productos/extintores/#portatil-o-ruedas`; ficha `/productos/extintor-pqs/`; servicios mantenimiento y capacitación | Parcial: solo a PQS en sidebar | IMPORTANTE: declara CO₂ y clase K como `relatedProducts`, pero el límite de tres comerciales deja fuera ambas fichas. |
| `/plantillas/` | 13 elementos locales; 6 destinos únicos | Gestión documental ×3; capacitación DC-3 ×1 | No | IMPORTANTE: el hub convierte a servicios, no a producto. |
| `/plantillas/acta-simulacro-evacuacion/` | 6 enlaces de navegación; 9 incluyendo tres descargas internas | Capacitación DC-3; gestión documental | No | IMPORTANTE: no empuja a producto. |
| `/plantillas/bitacora-revision-extintores/` | 6 enlaces de navegación; 9 incluyendo tres descargas internas | Mantenimiento; inspección; además cierre hacia gestión documental y capacitación | No | IMPORTANTE: la plantilla de extintores no conduce a ninguna ficha de equipo. |
| `/plantillas/censo-brigada-emergencia/` | 6 enlaces de navegación; 9 incluyendo tres descargas internas | Capacitación DC-3; gestión documental | No | IMPORTANTE: no empuja a producto. |

Evidencia de los enlaces directos y relaciones:

- Señales: cuerpo a L3, fotoluminiscencia, señalamientos, inspección y artículos relacionados en `src/content/articulos/senales-proteccion-civil-significado.mdx:33,107,115,126`; relaciones comerciales en `:15-17`.
- Cómo usar: CO₂ y clase K en `src/content/articulos/como-usar-un-extintor.mdx:73-74`; mantenimiento y capacitación en `:81,96`; relaciones en `:14-15`.
- Qué es: relación comercial declarada en `src/content/articulos/que-es-un-extintor.mdx:14-16`; L3 de extintores en `:69`; servicios en `:99-100`.
- El generador del blog prioriza `relatedServices`, luego `relatedProducts`, y recorta todo a tres: `src/pages/blog/[...slug].astro:55-65`. Por eso en “Qué es un extintor” se emiten mantenimiento, capacitación y PQS; CO₂ y clase K no llegan al sidebar.
- El hub de plantillas enlaza a sus tres fichas en `src/pages/plantillas/index.astro:93-95,115-140`, a gestión documental en `:168-170` y a cuatro destinos relacionados en `:220-225`.
- Las fichas de plantilla construyen primero las otras plantillas, luego comerciales y solo después `/productos/`; el `.slice(0, 4)` deja fuera catálogo y contacto: `src/pages/plantillas/[...slug].astro:28-65,160-165`.

**Acción concreta prioritaria:** en `/blog/que-es-un-extintor/`, garantizar un enlace emitido a cada ficha declarada o revisar el orden/límite del bloque comercial. En las tres plantillas, añadir una ruta comercial hacia el producto que corresponde a la tarea documentada, solo cuando la relación sea real y específica.

### 6. Entrantes a fichas comerciales

Los conteos separan enlaces literales al URL de referencias tipadas que el generador convierte en enlaces de sidebar. No incluyen enlaces genéricos de taxonomía cuyo destino se resuelve dinámicamente.

| Destino | Enlaces literales entrantes | Relaciones tipadas entrantes | Total mínimo | Fuentes principales |
|---|---:|---:|---:|---|
| `/productos/extintor-clase-k/` | 21 | 5 | 26 | Directos desde productos relacionados, artículos, giros, L3 y navegación: `src/content/productos/extintor-polvo-quimico-bc.md:166`, `extintor-agua-nebulizada.md:131`, `sistema-supresion-cocina-ul300.md:153`, `extintor-pqs.md:228`, `extintor-espuma-afff.md:155`; `src/content/articulos/como-usar-un-extintor.mdx:74`, `costo-extintores-minimos-por-norma.mdx:44`, `tipos-de-extintores.mdx:86`, `extintores-por-area-riesgo-cocina-cuarto-electrico.mdx:51`, `equipamiento-contra-incendio-empresa.mdx:30`; `src/content/giros/restaurantes.md:134,145`; L3 en `src/content/l3/productos/extintores.md:110,349` y servicios L3. Relaciones: `riesgo-de-incendio-cocina-comercial-vs-oficina.mdx:15`, `extintores-por-area-riesgo-cocina-cuarto-electrico.mdx:15`, `que-es-un-extintor.mdx:14`, `costo-extintores-minimos-por-norma.mdx:15`, `tipos-de-extintores.mdx:17`. |
| `/productos/extintor-co2/` | 32 | 4 | 36 | Directos desde 9 artículos, 9 giros, 9 fichas de producto, L3 de extintores/servicios y navegación. Ejemplos: `src/content/articulos/como-usar-un-extintor.mdx:73`, `tipos-de-extintores.mdx:80`, `partes-de-un-extintor.mdx:31`; `src/content/giros/oficinas.md:153,165`, `restaurantes.md:136,153`, `laboratorios.md:135`; `src/content/l3/productos/extintores.md:83,335`. Relaciones: `tipos-de-extintores.mdx:17`, `que-es-un-extintor.mdx:14`, `extintores-por-area-riesgo-cocina-cuarto-electrico.mdx:15`, `costo-extintores-minimos-por-norma.mdx:15`. |
| `/productos/senalamiento-de-extintor/` | 6 | 0 | 6 | `src/content/productos/base-tripie-porta-extintor-piso.md:76`, `gabinete-para-extintor-empotrado.md:84`, `extintor-pqs.md:234`; `src/content/l3/productos/senalizacion.md:338`; `src/content/articulos/partes-de-un-extintor.mdx:69`, `extintores-por-area-riesgo-cocina-cuarto-electrico.mdx:77`. |
| `/productos/senalizacion/` | 10 | 0 | 10 | Navegación/taxonomía: `src/config/site.ts:213,362,559,685`, `src/data/productos.ts:355`, `src/data/giros-catalogo.ts:188`; contenido: `src/content/articulos/senales-proteccion-civil-significado.mdx:33`, `senalizacion-rutas-evacuacion-nom.mdx:47`, `costo-extintores-minimos-por-norma.mdx:52`; L3: `src/content/l3/productos/accesorios.md:576`. |

**Hallazgo: IMPORTANTE para `/productos/senalamiento-de-extintor/`.** Es la ficha con menor apoyo explícito: seis entrantes, cero relaciones tipadas declaradas desde otros contenidos. Tiene una ruta contextual sana desde el hub de señalización, pero poca distribución editorial frente a CO₂ y clase K.

**Acción concreta:** desde artículos de ubicación, partes y cumplimiento de extintores, declarar la relación tipada hacia esta ficha cuando sea el producto específico que resuelve el contenido; no usarla como sustituto de la L3 de señalización.

### 7. Componente de relacionados y criterio

**Sí existe y sí se usa en artículos.**

- Componente: `src/components/RelatedLinks.astro:1-34`.
- Render en sidebar del artículo: comercial y editorial en `src/layouts/ArticleLayout.astro:223-234`.
- Construcción de relaciones en blog: `src/pages/blog/[...slug].astro:35-67`.

Criterio efectivo:

1. `relatedServices` y `relatedProducts` del frontmatter forman el bloque comercial.
2. Los servicios se agregan antes que los productos.
3. El bloque comercial se limita a tres destinos.
4. `relatedPosts` se usa primero para editorial; si falta, el sistema completa con artículos de la misma categoría y luego con el resto de la colección, también con límite de tres.
5. Si `RelatedLinks` no recibe enlaces manuales, usa `PRODUCT_CATEGORIES`, excluye `current` y aplica `limit`: `src/components/RelatedLinks.astro:26-33`.

**Severidad: IMPORTANTE.** El criterio es sólido y tipado, pero el límite de tres comerciales puede ocultar productos declarados, como ocurre en `/blog/que-es-un-extintor/`.
tokens used
192,936
# Auditoría SEO técnica — 2026-12-03

Alcance: revisión estática de `src/` en modo solo lectura. No se ejecutaron build ni Git. Todos los canonicals listados son autocanonicals: el layout toma `Astro.url.pathname` si no hay override y lo absolutiza con slash final. Evidencia: `src/layouts/BaseLayout.astro:79-105`, `src/lib/seo.ts:63-77,411-426`. No encontré overrides `canonical:` en las entradas auditadas.

## A. Canibalización

### 1. Cluster “señalización / señalamientos / señales de Protección Civil”

**Severidad: IMPORTANTE.** Hay seis URLs calificadas por slug, title, H1 o keywords. No son duplicados exactos, pero dos piezas informacionales compiten por “señales de protección civil” y el hub comercial usa prácticamente el mismo encabezado.

| URL | Fuente | `<title>` final | H1 final | Intención | Canonical |
|---|---|---|---|---|---|
| `/productos/senalizacion/` | `src/content/l3/productos/senalizacion.md:4,9-25` | Señales de protección civil y señalamientos de extintor | Señales de protección civil y de emergencia: color, forma y símbolo | Comercial: suministro/instalación | Self |
| `/productos/senalizacion-fotoluminiscente/` | `src/content/productos/senalizacion-fotoluminiscente.md:2-12,47-65` | Señalización fotoluminiscente \| Rutas y equipos | Señalización fotoluminiscente — continuidad visual durante un apagón | Comercial: material específico | Self |
| `/productos/senalamientos-de-seguridad/` | `src/content/productos/senalamientos-de-seguridad.md:2-12,54-76` | Señalamientos de seguridad \| Selección por área | Señalamientos de seguridad — mensajes claros donde se toman decisiones | Comercial: familia amplia de señalética | Self |
| `/productos/senalamiento-de-extintor/` | `src/content/productos/senalamiento-de-extintor.md:2-14,53-75` | Señalamiento de extintor \| Tamaño, ubicación y montaje | Señalamiento — localiza el equipo desde el recorrido | Comercial: señal específica de extintor | Self |
| `/blog/senales-proteccion-civil-significado/` | `src/content/articulos/senales-proteccion-civil-significado.mdx:2-17` | Señales de protección civil y su significado | Señales de protección civil y su significado, por color y forma | Informacional: significado, color, forma y NOM-003 | Self |
| `/blog/senalizacion-rutas-evacuacion-nom/` | `src/content/articulos/senalizacion-rutas-evacuacion-nom.mdx:2-16` | Señales de protección civil y rutas de evacuación | Señales de protección civil y rutas de evacuación: NOM-026 y NOM-003 | Informacional: rutas, evacuación y aplicación normativa | Self |

`/productos/lamparas-de-emergencia/` pertenece a la categoría `senalizacion`, pero no entra al cluster por title/H1/slug/keywords: su foco es iluminación de respaldo. Evidencia: `src/content/productos/lamparas-de-emergencia.md:2-12,47-53`.

**Veredicto: DIFERENCIAR intención; no fusionar ni aplicar 301.**

| Riesgo | Evidencia | Acción concreta |
|---|---|---|
| Hub comercial y artículo informacional comparten el núcleo “Señales de protección civil”. | Hub: `src/content/l3/productos/senalizacion.md:9-25`; artículo: `src/content/articulos/senales-proteccion-civil-significado.mdx:2-13`. | Mantener al hub como página de cotización/suministro y al artículo como guía de interpretación normativa. Reforzar en title/H1 del hub lenguaje transaccional (“cotizar”, “suministro”, “instalación”) y reservar “significado / colores / formas” para el artículo. |
| Los dos artículos comparten “Señales de protección civil” en title, aunque la cobertura sí es distinta. | Artículo de significado: colores, formas y NOM-003 (`senales-proteccion-civil-significado.mdx:33-115`); artículo de rutas: evacuación, NOM-026/NOM-003 y colocación (`senalizacion-rutas-evacuacion-nom.mdx:26-80`). | Conserva ambos: uno debe ser la URL principal para “significado/colores/formas” y el otro para “señalización/rutas de evacuación”. Añadir enlaces contextuales recíprocos con anchors que expresen esa separación. |
| Las fichas comerciales no son redundantes: cada una resuelve una compra distinta. | Fotoluminiscencia: `senalizacion-fotoluminiscente.md:85-103`; familia amplia: `senalamientos-de-seguridad.md:92-112`; extintor: `senalamiento-de-extintor.md:91-109`. | Mantener páginas separadas y asegurar que la L3 enlace a cada ficha con anchor específico por caso de uso, no con “señalización” genérico. |

---

### 2. Base trípode vs. soportes y accesorios

**Severidad: MENOR.**

| URL | Fuente | `<title>` / H1 | Intención | Canonical |
|---|---|---|---|---|
| `/productos/base-tripie-porta-extintor-piso/` | `src/content/productos/base-tripie-porta-extintor-piso.md:2-3,26-61` | Base trípode porta extintor de piso / Base trípode | Comercial específica: base de piso sin fijación mural | Self |
| `/productos/soportes-accesorios-extintor/` | `src/content/productos/soportes-accesorios-extintor.md:2-3,48-83` | Soportes, gabinetes y accesorios para extintor / Soporte y base | Comercial de categoría: muro, piso, vehículo y gabinetes | Self |

**Veredicto: DIFERENCIAR intención; no fusionar.**

La ficha específica es un subconjunto legítimo de la categoría general. Además, se enlazan de forma recíproca y con contexto:

- Base → categoría: `src/content/productos/base-tripie-porta-extintor-piso.md:82`.
- Categoría → base: `src/content/productos/soportes-accesorios-extintor.md:92`.

**Acción concreta:** sostener “base trípode de piso” como query de producto específico y “soportes/gabinetes/accesorios” como hub comparativo. Evitar que la categoría intente posicionar de forma principal para “base trípode porta extintor”.

---

### 3. Home `/` vs. catálogo `/productos/`

**Severidad: IMPORTANTE.** Hay solapamiento real en “equipo(s) contra incendio” y “equipos de protección contra incendios”.

| URL | Title / meta | H1 | Primer bloque relevante | Intención actual |
|---|---|---|---|---|
| `/` | Title generado: `Equipo contra incendio \| venta de equipo contra incendios`; keywords en `src/config/site.ts:134-138`, aplicadas por `src/pages/index.astro:68-72` y resueltas por `src/lib/seo.ts:235-247`. Meta: “Equipo contra incendio en CDMX y Edomex…” en `src/config/site.ts:64-67`. | “Venta de equipo contra incendio y extintores en CDMX y Estado de México” — `src/data/home.ts:145-154`. | “Venta de equipo contra incendio” y familias de catálogo — `src/pages/index.astro:90-99`. | Comercial de proveedor integral: venta, instalación y mantenimiento. |
| `/productos/` | “Material contra incendios: catálogo de equipos y sistemas” — `src/pages/productos/index.astro:106-110`. | “Material contra incendios: equipos y sistemas de protección” — `src/pages/productos/index.astro:114-122`. | “Encuentra extintores, detectores, mangueras, señalización…” — `src/pages/productos/index.astro:116-121`. También usa “Equipos de protección contra incendios” — `src/pages/productos/index.astro:177-189`. | Comercial de exploración y selección de catálogo. |

**Veredicto: DIFERENCIAR intención.**

No son candidatas a fusión: la home vende a CONINC como proveedor y `/productos/` organiza el inventario. Pero ambos atacan la misma SERP comercial genérica.

**Acción concreta:** fijar el rol semántico de la home en “proveedor / venta, instalación y mantenimiento en CDMX-Edomex” y el de `/productos/` en “catálogo / material / fichas por familia”. Reducir la repetición de “equipos de protección contra incendios” en encabezados del catálogo si no aporta una subintención distinta.

---

### 4. Bajo riesgo vs. mediano y alto riesgo

**Severidad: MENOR.**

| URL | Keyword / title | H1 | Intención |
|---|---|---|---|
| `/proteccion-civil/comercios-de-bajo-riesgo/` | Principal: “protección civil para negocios de bajo impacto”; secundarias incluyen “qué pide protección civil para un negocio” — `src/content/giros/comercios-de-bajo-riesgo.md:18-25`. | Protección Civil para negocios de bajo riesgo — `src/content/giros/comercios-de-bajo-riesgo.md:8-13`. | Checklist mínimo, exención de Programa Interno y visto bueno municipal. |
| `/proteccion-civil/negocios-de-mediano-y-alto-riesgo/` | Principal: “programa interno de protección civil mediano riesgo”; secundaria exacta “requisitos de protección civil para una empresa” — `src/content/giros/negocios-de-mediano-y-alto-riesgo.md:18-25`. | Protección Civil para negocios de mediano y alto riesgo — `src/content/giros/negocios-de-mediano-y-alto-riesgo.md:8-13`. | Programa Interno, plazos, póliza, tercero acreditado y dictamen. |

Las rutas y H1 se generan desde la colección `giros`: `src/pages/proteccion-civil/[giro].astro:8-20`, `src/components/GiroL3.astro:100-117`.

**Veredicto: DIFERENCIAR intención; no fusionar.**

La expresión genérica “requisitos de protección civil para una empresa” solo está declarada en la URL de mediano/alto riesgo. La de bajo riesgo sí se acerca semánticamente, pero cubre la excepción y el piso mínimo; no existe duplicación de keyword principal.

**Acción concreta:** en la página de mediano/alto, preservar la query genérica y explicar temprano el criterio de clasificación. En la de bajo riesgo, mantener explícitamente “negocio pequeño / bajo impacto / sin Programa Interno” para evitar competir por la consulta genérica.

## B. Grafo de enlazado interno

### 5. Salientes desde artículos y plantillas

Conteo: enlaces del contenido y módulos propios de la página; se excluyen header, footer, navegación global, WhatsApp y `RelatedGuides` global.

| Página | Enlaces internos renderizados | Destinos comerciales | ¿Llega a ficha de producto? | Hallazgo |
|---|---:|---|---|---|
| `/blog/senales-proteccion-civil-significado/` | 12 elementos; 7 destinos únicos | L3 `/productos/senalizacion/`; fichas `/productos/senalizacion-fotoluminiscente/`, `/productos/senalamientos-de-seguridad/`; servicio `/servicios/inspeccion/` | Sí: 4 elementos a fichas, contando enlaces de cuerpo y widget duplicados | Correcto, aunque tres destinos comerciales se duplican entre cuerpo y sidebar. |
| `/blog/como-usar-un-extintor/` | 12 elementos; 8 destinos únicos | Fichas `/productos/extintor-co2/`, `/productos/extintor-clase-k/`; servicios `/servicios/mantenimiento/`, `/servicios/capacitacion-dc3/` | Sí: 2 enlaces directos a fichas | Correcto. Empuja a dos productos de uso concreto. |
| `/blog/que-es-un-extintor/` | 14 elementos; 9 destinos únicos | L3 `/productos/extintores/#portatil-o-ruedas`; ficha `/productos/extintor-pqs/`; servicios mantenimiento y capacitación | Parcial: solo a PQS en sidebar | IMPORTANTE: declara CO₂ y clase K como `relatedProducts`, pero el límite de tres comerciales deja fuera ambas fichas. |
| `/plantillas/` | 13 elementos locales; 6 destinos únicos | Gestión documental ×3; capacitación DC-3 ×1 | No | IMPORTANTE: el hub convierte a servicios, no a producto. |
| `/plantillas/acta-simulacro-evacuacion/` | 6 enlaces de navegación; 9 incluyendo tres descargas internas | Capacitación DC-3; gestión documental | No | IMPORTANTE: no empuja a producto. |
| `/plantillas/bitacora-revision-extintores/` | 6 enlaces de navegación; 9 incluyendo tres descargas internas | Mantenimiento; inspección; además cierre hacia gestión documental y capacitación | No | IMPORTANTE: la plantilla de extintores no conduce a ninguna ficha de equipo. |
| `/plantillas/censo-brigada-emergencia/` | 6 enlaces de navegación; 9 incluyendo tres descargas internas | Capacitación DC-3; gestión documental | No | IMPORTANTE: no empuja a producto. |

Evidencia de los enlaces directos y relaciones:

- Señales: cuerpo a L3, fotoluminiscencia, señalamientos, inspección y artículos relacionados en `src/content/articulos/senales-proteccion-civil-significado.mdx:33,107,115,126`; relaciones comerciales en `:15-17`.
- Cómo usar: CO₂ y clase K en `src/content/articulos/como-usar-un-extintor.mdx:73-74`; mantenimiento y capacitación en `:81,96`; relaciones en `:14-15`.
- Qué es: relación comercial declarada en `src/content/articulos/que-es-un-extintor.mdx:14-16`; L3 de extintores en `:69`; servicios en `:99-100`.
- El generador del blog prioriza `relatedServices`, luego `relatedProducts`, y recorta todo a tres: `src/pages/blog/[...slug].astro:55-65`. Por eso en “Qué es un extintor” se emiten mantenimiento, capacitación y PQS; CO₂ y clase K no llegan al sidebar.
- El hub de plantillas enlaza a sus tres fichas en `src/pages/plantillas/index.astro:93-95,115-140`, a gestión documental en `:168-170` y a cuatro destinos relacionados en `:220-225`.
- Las fichas de plantilla construyen primero las otras plantillas, luego comerciales y solo después `/productos/`; el `.slice(0, 4)` deja fuera catálogo y contacto: `src/pages/plantillas/[...slug].astro:28-65,160-165`.

**Acción concreta prioritaria:** en `/blog/que-es-un-extintor/`, garantizar un enlace emitido a cada ficha declarada o revisar el orden/límite del bloque comercial. En las tres plantillas, añadir una ruta comercial hacia el producto que corresponde a la tarea documentada, solo cuando la relación sea real y específica.

### 6. Entrantes a fichas comerciales

Los conteos separan enlaces literales al URL de referencias tipadas que el generador convierte en enlaces de sidebar. No incluyen enlaces genéricos de taxonomía cuyo destino se resuelve dinámicamente.

| Destino | Enlaces literales entrantes | Relaciones tipadas entrantes | Total mínimo | Fuentes principales |
|---|---:|---:|---:|---|
| `/productos/extintor-clase-k/` | 21 | 5 | 26 | Directos desde productos relacionados, artículos, giros, L3 y navegación: `src/content/productos/extintor-polvo-quimico-bc.md:166`, `extintor-agua-nebulizada.md:131`, `sistema-supresion-cocina-ul300.md:153`, `extintor-pqs.md:228`, `extintor-espuma-afff.md:155`; `src/content/articulos/como-usar-un-extintor.mdx:74`, `costo-extintores-minimos-por-norma.mdx:44`, `tipos-de-extintores.mdx:86`, `extintores-por-area-riesgo-cocina-cuarto-electrico.mdx:51`, `equipamiento-contra-incendio-empresa.mdx:30`; `src/content/giros/restaurantes.md:134,145`; L3 en `src/content/l3/productos/extintores.md:110,349` y servicios L3. Relaciones: `riesgo-de-incendio-cocina-comercial-vs-oficina.mdx:15`, `extintores-por-area-riesgo-cocina-cuarto-electrico.mdx:15`, `que-es-un-extintor.mdx:14`, `costo-extintores-minimos-por-norma.mdx:15`, `tipos-de-extintores.mdx:17`. |
| `/productos/extintor-co2/` | 32 | 4 | 36 | Directos desde 9 artículos, 9 giros, 9 fichas de producto, L3 de extintores/servicios y navegación. Ejemplos: `src/content/articulos/como-usar-un-extintor.mdx:73`, `tipos-de-extintores.mdx:80`, `partes-de-un-extintor.mdx:31`; `src/content/giros/oficinas.md:153,165`, `restaurantes.md:136,153`, `laboratorios.md:135`; `src/content/l3/productos/extintores.md:83,335`. Relaciones: `tipos-de-extintores.mdx:17`, `que-es-un-extintor.mdx:14`, `extintores-por-area-riesgo-cocina-cuarto-electrico.mdx:15`, `costo-extintores-minimos-por-norma.mdx:15`. |
| `/productos/senalamiento-de-extintor/` | 6 | 0 | 6 | `src/content/productos/base-tripie-porta-extintor-piso.md:76`, `gabinete-para-extintor-empotrado.md:84`, `extintor-pqs.md:234`; `src/content/l3/productos/senalizacion.md:338`; `src/content/articulos/partes-de-un-extintor.mdx:69`, `extintores-por-area-riesgo-cocina-cuarto-electrico.mdx:77`. |
| `/productos/senalizacion/` | 10 | 0 | 10 | Navegación/taxonomía: `src/config/site.ts:213,362,559,685`, `src/data/productos.ts:355`, `src/data/giros-catalogo.ts:188`; contenido: `src/content/articulos/senales-proteccion-civil-significado.mdx:33`, `senalizacion-rutas-evacuacion-nom.mdx:47`, `costo-extintores-minimos-por-norma.mdx:52`; L3: `src/content/l3/productos/accesorios.md:576`. |

**Hallazgo: IMPORTANTE para `/productos/senalamiento-de-extintor/`.** Es la ficha con menor apoyo explícito: seis entrantes, cero relaciones tipadas declaradas desde otros contenidos. Tiene una ruta contextual sana desde el hub de señalización, pero poca distribución editorial frente a CO₂ y clase K.

**Acción concreta:** desde artículos de ubicación, partes y cumplimiento de extintores, declarar la relación tipada hacia esta ficha cuando sea el producto específico que resuelve el contenido; no usarla como sustituto de la L3 de señalización.

### 7. Componente de relacionados y criterio

**Sí existe y sí se usa en artículos.**

- Componente: `src/components/RelatedLinks.astro:1-34`.
- Render en sidebar del artículo: comercial y editorial en `src/layouts/ArticleLayout.astro:223-234`.
- Construcción de relaciones en blog: `src/pages/blog/[...slug].astro:35-67`.

Criterio efectivo:

1. `relatedServices` y `relatedProducts` del frontmatter forman el bloque comercial.
2. Los servicios se agregan antes que los productos.
3. El bloque comercial se limita a tres destinos.
4. `relatedPosts` se usa primero para editorial; si falta, el sistema completa con artículos de la misma categoría y luego con el resto de la colección, también con límite de tres.
5. Si `RelatedLinks` no recibe enlaces manuales, usa `PRODUCT_CATEGORIES`, excluye `current` y aplica `limit`: `src/components/RelatedLinks.astro:26-33`.

**Severidad: IMPORTANTE.** El criterio es sólido y tipado, pero el límite de tres comerciales puede ocultar productos declarados, como ocurre en `/blog/que-es-un-extintor/`.
