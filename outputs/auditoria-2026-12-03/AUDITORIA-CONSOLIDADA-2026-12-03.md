# Auditoría consolidada de sitio — equiposcontraincendio.com (CONINC)
**Fecha:** 2026-12-03 · **Rama auditada:** `codex/catalogo-multimarca` · **Stack:** Astro 7 SSG + Markdown/MDX + Cloudflare Pages

## 0. Metodología y alcance

Esta auditoría cruza **tres fuentes independientes** para separar lo que es un problema de código de lo que es un problema de autoridad:

| Fuente | Qué aporta | Qué NO aporta |
|---|---|---|
| **SEMrush** (Domain Overview, Backlink Analytics, Organic Rankings · base MX, 2–3 dic 2026) | Autoridad, perfil de enlaces, posiciones e intención estimadas | Tráfico real (son estimaciones de modelo), capa técnica on-page |
| **Pase A — Claude** (este documento) | On-page de las páginas núcleo, JSON-LD, técnico (robots/sitemap/canonical/redirects), fichas huérfanas, bloqueos de build | — |
| **Pase B — Codex CLI** (`CODEX-hallazgos.md`, sandbox read-only, 290 líneas) | Mapa de canibalización URL por URL y grafo de enlazado interno con evidencia `archivo:línea` | — |

Los dos pases se corrieron **en paralelo y a ciegas** sobre el mismo brief, para que las coincidencias sean confirmación real y no eco. Donde se contradicen, se documenta la contradicción y se razona el veredicto.

**Limitaciones declaradas (sin maquillar):**

1. **No se pudo construir el `dist`.** `node_modules` está vacío y la instalación queda bloqueada por el gate de seguridad: advisory **CRITICAL** en `cross-spawn` (`package-lock.json:4109`, inyección de comandos vía `cmd.exe`; vector solo-Windows, dependencia transitiva de desarrollo). Por eso **no corrieron** los cuatro auditores propios del proyecto — `audit:meta`, `audit:schema`, `audit:csp`, `audit:links` — que son los que miden el HTML real. Todo lo técnico aquí es **análisis de fuente**, no de salida renderizada.
2. **Árbol de trabajo sucio:** 113 archivos modificados sin commitear. El baseline de esta auditoría es el working tree, no un commit.
3. Las cifras de tráfico y posición son estimaciones de SEMrush, no clics de Search Console.

---

## 1. Resumen ejecutivo

El sitio **no tiene un problema de SEO técnico**. La base está por encima del estándar: canonicals autogenerados y coherentes con el `trailingSlash` real del hosting, `lastmod` honesto por archivo fuente, `robots.txt` con allowlist de motores de IA, cero `aggregateRating` fabricado, NAP en fuente única, `llms.txt` completo y cuatro gates de auditoría en `postbuild`.

El techo de crecimiento está en **tres cosas**, en este orden:

1. 🔴 **Perfil de enlaces tóxico de origen externo** (2,231 dominios, 99 % AS 0–10, 95 % follow, anchors que venden enlaces). No es accionable desde el repositorio. Es la prioridad absoluta y es trabajo de Search Console.
2. 🔴 **El embudo está roto por código, no por redacción.** El contenido informacional (el que trae el tráfico) **sí declara** las fichas comerciales correctas en su frontmatter — pero el generador del blog las descarta antes de renderizarlas: un recorte a 3 destinos que mete servicios primero y deja productos fuera. Y las tres plantillas PDF, que valen ~19 % del tráfico, tienen **cero** rutas a producto porque otro recorte descarta el catálogo. **Esto sí se arregla en el repo, y es la palanca de mayor retorno disponible.**
3. 🟡 **La canibalización real no está donde SEMrush la señala.** Las cuatro URLs comerciales de señalización son productos genuinamente distintos y deben quedarse. El solape está entre **dos artículos del blog** que comparten el núcleo del `<title>`, y en el hub L3 que se apropió del título de ambos hijos.

**Matiz importante que corrige la recomendación de SEMrush:** su acción #4 pide "reforzar la home para *equipo contra incendio*". **Ya está hecha.** `KEYWORDS[0] = 'equipo contra incendio'` (`src/config/site.ts:135`), el `<title>` lo abre, el H1 lo lleva con señal local y la meta description también. La posición 82 no viene de un on-page débil: viene de Authority Score 6 con un perfil de enlaces marcado "Dangerous". Gastar una tanda de trabajo ahí no mueve la aguja; sanear enlaces, sí.

---

## 2. Matriz de reconciliación — SEMrush ↔ código

| # | Hallazgo SEMrush | Veredicto tras revisar el código | Dónde |
|---|---|---|---|
| 1 | Backlinks tóxicos "Dangerous" | **CONFIRMADO** · fuera del repo. No hay nada en el código que lo cause ni que lo cure. | C1 |
| 2 | "Captamos lectores, no compradores" | **CONFIRMADO y explicado mecánicamente.** No es un problema editorial: es el límite de 3 enlaces comerciales del generador del blog y el recorte de plantillas. | C2, C3 |
| 3 | Canibalización de señalización (3 URLs) | **MATIZADO.** Son 6 URLs en el cluster, no 3. Las 4 comerciales son productos distintos → **no fusionar**. El solape real: 2 artículos de blog + el `seo.title` del hub L3. | C4 |
| 4 | "Reforzar home para *equipo contra incendio*" | **REFUTADO como gap on-page.** Ya implementado (2026-09-11 / 2026-11-20). El bloqueo es de autoridad. | §1, C1 |
| 5 | Home vs `/productos/` compiten | **CONFIRMADO, de alcance menor.** Los `<title>` sí están diferenciados (*equipo contra incendio* vs *material contra incendios*); el solape viene de un H2 del catálogo. | C5 |
| 6 | `extintor de incendios` rankea con un blog en vez de producto | **CONFIRMADO** · misma causa raíz que #2. | C2 |
| 7 | Quick wins pos 11–21 (`señalamiento extintor`, 1.3K) | **CONFIRMADO y cuantificado.** La ficha tiene 6 enlaces entrantes y **0** relaciones tipadas declaradas. | C6 |
| 8 | `extintor tipo k` (2.4K) mal posicionado | **CONFIRMADO parcialmente.** El H1 sí dice "tipo K"; el `<title>` **no**. | C7 |
| 9 | GSC sin conectar | **MATIZADO.** El archivo de verificación de propiedad ya está publicado (`public/googleea33e2049c95a267.html`). Lo que falta es **conectar GSC a SEMrush/Ahrefs**, no verificar el dominio. | G1 |
| 10 | Sin huella topical/local MX | **CONFIRMADO.** La cobertura son 2 entradas (`cdmx.md`, `edomex.md`) para un `areaServed` de dos entidades completas. | C9 |
| 11 | Visibilidad en IA: citable pero sin mención de marca | **CONFIRMADO, con base ya puesta.** `Organization` + `LocalBusiness` + `FAQPage` ya se emiten; `llms.txt` es completo. Falta `sameAs` (array vacío) y perfiles verificables. | C10 |

---

## 3. Hallazgos

### 🔴 C1 — Perfil de enlaces tóxico (origen externo, no accionable en repo)

**Severidad: CRÍTICA · Fuera del código**

2,231 dominios de referencia, 99 % con Authority Score 0–10, 95 % follow, 2,040 apuntando a la raíz, TLDs `.shop`/`.site`/`.website` (44 % combinado) y anchors que son anuncios de venta de enlaces. Crecimiento de 50 → 2,231 en 2026. No es link-building propio.

No hay rastro de esto en el repositorio y no hay cambio de código que lo mitigue. **El trabajo es íntegramente en Search Console.** Ver §6 · Tanda 0.

---

### 🔴 C2 — El generador del blog descarta las fichas de producto que el contenido sí declara

**Severidad: CRÍTICA · Causa raíz del hallazgo #2 de SEMrush**
**Evidencia:** `src/pages/blog/[...slug].astro:55-65`

El bloque de enlaces comerciales del sidebar de artículo se construye así: se concatenan `relatedServices` **primero**, luego `relatedProducts`, y el resultado se recorta a **tres** destinos. Con dos servicios declarados, solo sobrevive un producto.

Caso medido — `/blog/que-es-un-extintor/` (keyword `extintor de incendios`, 480/mes, pos 54):

| Declarado en frontmatter | ¿Se renderiza? |
|---|---|
| `servicios/mantenimiento` | Sí |
| `servicios/capacitacion-dc3` | Sí |
| `productos/extintor-pqs` | Sí (último hueco) |
| `productos/extintor-co2` | **No** — descartado por el límite |
| `productos/extintor-clase-k` | **No** — descartado por el límite |

Es exactamente el síntoma que SEMrush reporta: una query de producto (`extintor de incendios`) aterriza en un artículo, y el artículo no tiene por dónde bajar a la ficha. El contenido editorial está bien hecho; **el renderizado lo anula**.

**Acción:** separar el bloque en dos cupos independientes (p. ej. hasta 2 servicios **y** hasta 3 productos) o elevar el límite a 5 con prioridad para productos. Verificar después que cada `relatedProducts` declarado emite al menos un enlace.
**Criterio de aceptación:** `audit:links` sin pérdidas, y los 58 artículos emiten el 100 % de sus `relatedProducts` declarados.

---

### 🔴 C3 — Las plantillas PDF (≈19 % del tráfico) no tienen ninguna ruta a producto

**Severidad: CRÍTICA**
**Evidencia:** `src/pages/plantillas/[...slug].astro:28-65,160-165` · `src/pages/plantillas/index.astro:168-170,220-225`

Verificado por grep directo sobre las tres fuentes: **cero** enlaces `/productos/*` en `acta-simulacro-evacuacion.md`, `bitacora-revision-extintores.md` y `censo-brigada-emergencia.md`. Codex confirma la causa en el generador: primero se listan las otras plantillas, luego los servicios, y el recorte a 4 destinos deja fuera el catálogo.

El caso más caro es `bitacora-revision-extintores`: una bitácora de revisión de extintores que **no conduce a ningún extintor**. `acta de simulacro` rankea en posición 2.

**Acción:** añadir una ruta comercial específica por plantilla, solo donde la relación sea real (bitácora → `/productos/extintores/` + `/servicios/mantenimiento/`; censo de brigada → `/productos/equipo-bombero/`; acta de simulacro → `/productos/senalizacion/`). Ajustar el recorte para que el destino de catálogo no quede fuera.

---

### 🟡 C4 — Canibalización: el solape real está entre dos artículos y el `seo.title` del hub L3

**Severidad: IMPORTANTE · Corrige el diagnóstico de SEMrush**

SEMrush señala tres URLs. El cluster real tiene **seis**, y el veredicto cambia:

| URL | `<title>` | Intención | Veredicto |
|---|---|---|---|
| `/productos/senalizacion/` (hub L3) | **Señales de protección civil y señalamientos de extintor** | Comercial | ⚠ Reencabezar |
| `/productos/senalamientos-de-seguridad/` | Señalamientos de seguridad \| Selección por área | Comercial | Mantener |
| `/productos/senalamiento-de-extintor/` | Señalamiento de extintor \| Tamaño, ubicación y montaje | Comercial | Mantener |
| `/productos/senalizacion-fotoluminiscente/` | Señalización fotoluminiscente \| Rutas y equipos | Comercial | Mantener |
| `/blog/senales-proteccion-civil-significado/` | **Señales de protección civil y su significado** | Informacional | ⚠ Par en conflicto |
| `/blog/senalizacion-rutas-evacuacion-nom/` | **Señales de protección civil y rutas de evacuación** | Informacional | ⚠ Par en conflicto |

Dos problemas distintos, dos acciones distintas:

**(a) El hub L3 se apropió del título de sus dos hijos.** `src/content/l3/productos/senalizacion.md:9` pone `seo.title: "Señales de protección civil y señalamientos de extintor"` — es decir, el hub compite simultáneamente contra el artículo de `señales de protección civil` (5.4K vol, pos 21) y contra su propia ficha `señalamiento de extintor` (1.3K vol, pos 13). Es la canibalización escrita literalmente en una línea de frontmatter.

→ **Acción:** reencabezar el hub a lenguaje transaccional de categoría (p. ej. *Señalización de protección civil: venta e instalación en CDMX*), cediendo "significado/colores/formas" al artículo y "señalamiento de extintor" a su ficha.

**(b) Dos artículos abren el `<title>` con el mismo núcleo.** `Señales de protección civil y su significado` vs `Señales de protección civil y rutas de evacuación`. La cobertura sí es distinta (NOM-003 color/forma vs NOM-026 rutas), pero el título no lo comunica.

→ **Acción:** diferenciar los `seoTitle` (uno queda dueño de *significado / colores / formas*, el otro de *rutas de evacuación / salidas*) y enlazarlos recíprocamente con anchors que expresen esa separación.

**(c) NO fusionar las cuatro fichas comerciales.** Los dos pases coinciden: cada una resuelve una compra distinta (familia amplia / específica de extintor / fotoluminiscente / hub). Un 301 aquí destruiría cobertura de catálogo sin consolidar nada. **Se descarta la opción de 301 que sugiere SEMrush.**

**Casos revisados y descartados como canibalización** (los dos pases coinciden en *no tocar*): `base-tripie-porta-extintor-piso` vs `soportes-accesorios-extintor` (subconjunto legítimo, con enlace recíproco); `comercios-de-bajo-riesgo` vs `negocios-de-mediano-y-alto-riesgo` (la query genérica solo está declarada en una).

---

### 🟡 C5 — Un H2 del catálogo invade el territorio de la home

**Severidad: IMPORTANTE (alcance menor)**
**Evidencia:** `src/pages/productos/index.astro:177-189`

Los `<title>` sí están diferenciados: la home es *equipo contra incendio* y `/productos/` es *material contra incendios*. El solape que SEMrush detecta (home pos 73 vs productos pos 77 en `equipos de protección contra incendios`) viene de un H2 del catálogo que repite esa frase sin aportar una subintención nueva.

**Acción:** fijar roles semánticos — home = *proveedor: venta, instalación y mantenimiento en CDMX/Edomex*; `/productos/` = *catálogo/material por familia* — y reescribir ese H2 hacia la subintención de catálogo.

---

### 🟡 C6 — Quick win de mayor retorno: `/productos/senalamiento-de-extintor/` está desabastecida de enlaces

**Severidad: IMPORTANTE**

Es la mejor oportunidad del sitio: **posición 13 con 1.3K de volumen** (página 2, keyword comercial). Y es la ficha con menos apoyo interno de todas las auditadas:

| Ficha | Enlaces literales entrantes | Relaciones tipadas | Posición / Volumen |
|---|---:|---:|---|
| `/productos/extintor-co2/` | 32 | 4 | 41 · 1.3K |
| `/productos/extintor-clase-k/` | 21 | 5 | 44–83 · 480–2.4K |
| **`/productos/senalamiento-de-extintor/`** | **6** | **0** | **13 · 1.3K** |

**Acción:** declarar `relatedProducts` tipado hacia esta ficha desde los artículos donde es la respuesta específica (`donde-colocar-extintores`, `partes-de-un-extintor`, `senales-proteccion-civil-significado`, `que-revisa-proteccion-civil`), y reforzar `<title>`/H1. Combinado con C4(a) —que le devuelve la keyword que el hub le estaba quitando— es el movimiento con mejor relación esfuerzo/retorno del plan.

---

### 🟡 C7 — El `<title>` de la ficha clase K no contiene `tipo K`, la variante de 2.4K

**Severidad: IMPORTANTE**
**Evidencia:** `src/content/productos/extintor-clase-k.md:10` (`seoTitle`) vs `:71` (`heroTitle`)

| Elemento | Contenido | ¿Lleva "tipo K"? |
|---|---|---|
| `<title>` | `Extintor clase K para cocina: 4, 6 y 9.46 L \| CDMX` | **No** |
| H1 | `Extintor tipo K o clase K, …` | Sí |

`extintor tipo k` es la keyword de **mayor volumen de producto del sitio** (2.4K/mes, KD 18) y la forma coloquial dominante en México. Está en el H1 y en el cuerpo, pero ausente del `<title>`, que es la señal de mayor peso.

**Acción:** reescribir el `seoTitle` incorporando `tipo K` sin perder `cocina` (que sostiene `extintor para cocina`, 390/mes) y respetando el límite de 60 caracteres que valida `audit:meta`. Misma revisión para `extintor-co2` (`extintor de co2`, 1.3K, KD 13 — el KD más bajo de las comerciales con volumen).

---

### 🟡 C8 — 14 fichas con apoyo interno nulo o casi nulo, 1 huérfana total

**Severidad: IMPORTANTE (menor)**

De 69 fichas de producto, 14 tienen ≤1 referencia entrante en todo `src/`. Una está **completamente huérfana**: `extintor-polvo-quimico-bc` (0 referencias). Las otras 13: `detector-de-flama-uv-ir`, `detector-de-humo-ionico`, `detector-de-humo-por-haz`, `detector-lineal-por-cable-termosensible`, `detector-termico`, `estacion-manual-de-alarma`, `extintor-agua-nebulizada`, `extintor-clase-d-metales`, `extintor-halotron`, `extintor-vehicular`, `manguera-contra-incendio-2-5`, `sirena-estroboscopica`, `tablero-brigada-emergencia-acrilico`.

Son accesibles por la L3 de su categoría (no son huérfanas de rastreo), pero no reciben ninguna señal editorial.

**Acción:** una pasada de enlazado desde la L3 y el artículo temático correspondiente. Prioridad baja: son fichas de cola larga, no las que pueden mover el negocio.

---

### 🟡 C9 — La cobertura local son 2 páginas para 2 entidades federativas completas

**Severidad: IMPORTANTE (oportunidad)**
**Evidencia:** `src/content/zonas/` = `cdmx.md`, `edomex.md`

SEMrush no logra agrupar el dominio con competidores mexicanos (le asigna `.es`), lo que indica huella local insuficiente. El `areaServed` del JSON-LD declara CDMX + Estado de México, pero la estructura solo tiene dos páginas de zona para cubrirlas.

**Acción:** expandir `zonas` a nivel alcaldía/municipio de alta densidad comercial (Miguel Hidalgo —donde está la oficina—, Cuauhtémoc, Benito Juárez, Naucalpan, Tlalnepantla, Ecatepec), cada una con contenido diferenciado real. **Contenido genérico multiplicado es peor que no tenerlo**; si no hay material propio por zona, no se hace.

---

### 🟡 C10 — Base de IA/entidad puesta, pero `sameAs` vacío

**Severidad: MENOR (oportunidad)**
**Evidencia:** `src/config/site.ts` → `organization.sameAs: []`, `social: {}` todo `undefined`

El lado citable ya funciona (≈21 páginas citadas por motores de IA). Lo que falta para pasar de *fuente* a *marca recomendada* es grafo de entidad: `sameAs` está vacío, no hay perfiles sociales declarados y `legalName` sigue pendiente de la razón social.

**Acción:** al crear el Google Business Profile (ya pendiente), poblar `sameAs` con los perfiles verificables. Es un cambio de dos líneas en `site.ts` que depende de un trámite, no de código.

---

### 🟢 Técnico — bloqueos y pendientes menores

| Id | Hallazgo | Sev. | Acción |
|---|---|---|---|
| T1 | Instalación de dependencias bloqueada: advisory **CRITICAL** `cross-spawn` (`package-lock.json:4109`). Sin `node_modules` no corren `astro check`, `astro build` ni los 4 auditores de `postbuild`. **Es el bloqueo #1 de medición técnica.** | 🔴 | Actualizar `cross-spawn` a la versión parcheada (resolución forzada u `overrides`). Riesgo real bajo (solo-Windows, transitiva, dev), pero bloquea toda verificación. |
| T2 | 113 archivos modificados sin commitear en `codex/catalogo-multimarca`. | 🟡 | Cerrar y commitear la tanda antes de aplicar cambios de esta auditoría, para que el diff sea legible. |
| T3 | 6 imágenes > 200 KB: `drones-para-bomberos-usos-e-importancia.avif`, `racores-coples-storz.avif`, `refacciones-manometro-valvula-extintor.avif`, `bomba-contra-incendio-cuarto-de-bombas.avif` y 2 OG `.jpg`. | 🟡 | Recomprimir. Los OG `.jpg` pueden quedarse si el peso lo exige el formato. |
| T4 | `robots.txt` conserva el comentario plantilla "REEMPLAZA el dominio" aunque el dominio ya es el correcto. | 🟢 | Limpieza cosmética. |

---

## 4. Lo que está bien y no se toca

Verificado en fuente, sin hallazgos:

- **Canonicals:** autocanonical desde `Astro.url.pathname`, absolutizado con slash final (`BaseLayout.astro:79-105`, `seo.ts:63-77,411-426`). Cero overrides sueltos. Coherente con `trailingSlash: 'always'` + `build.format: 'directory'`, que es lo que Cloudflare Pages sirve de verdad (medido 2026-08-12).
- **Sitemap:** `lastmod` resuelto por archivo fuente real (`git log` → `mtime` → omitir) en vez de la fecha del build. Excluye tags, paginación y 404. Prioridades por nivel.
- **`robots.txt`:** allowlist explícita de motores de IA (GPTBot, ClaudeBot, PerplexityBot, OAI-SearchBot, Google-Extended), bots sociales permitidos, scrapers abusivos bloqueados, sitemap y host declarados.
- **JSON-LD:** `Organization`, `WebSite`, `LocalBusiness` con `OpeningHoursSpecification` y `GeoCoordinates`, `BreadcrumbList`, `Product`+`Offer`, `Service`, `Article`/`TechArticle`, `FAQPage` (solo con preguntas visibles). **Cero `aggregateRating`** — regla dura respetada por diseño en `seo.ts:29`.
- **Reseñas:** los 11 testimonios son textos reales con autorización, publicados sin estrellas ni schema `Review`. Correcto.
- **NAP:** fuente única en `site.ts`, propagado a topbar/header/footer/formulario/JSON-LD. Validado en cada build por `check:demo`.
- **Redirects:** 65 reglas, sin cadenas; el 301 de `www` → apex se hace en Cloudflare (verificado 2026-11-19), no en `_redirects`, que no soporta hostnames.
- **`llms.txt`:** 113 líneas con identidad, NAP, trayectoria, catálogo por familia y cobertura. Es la razón por la que el sitio ya se cita en motores de IA.
- **Gates:** el build corre `check:demo` + `check:content-references` + `astro check`; el `postbuild` corre `audit:meta`, `audit:schema`, `audit:csp`, `audit:links`.
- **Rendimiento:** CSS externalizado, `assetsInlineLimit: 0`, `prefetch` en `hover` (el `viewport` se revirtió con medición: bajaba 1.16 MB en la home).

Nada de esto necesita trabajo. El sitio está técnicamente por encima de su autoridad — que es justamente el diagnóstico.

---

## 5. Gaps de medición

| Id | Gap | Nota |
|---|---|---|
| G1 | **GSC**: el archivo de verificación ya está publicado (`public/googleea33e2049c95a267.html`). Lo que falta es **conectar la propiedad a SEMrush/Ahrefs** y usarla para el disavow. SEMrush lo reporta como "sin conectar", que no es lo mismo que "sin verificar". | Desbloquea clics/impresiones/CTR reales |
| G2 | **Instalación de dependencias bloqueada** (T1) → sin build, sin los 4 auditores propios, sin Lighthouse/CWV local. | Bloqueo técnico #1 |
| G3 | Sin Project en SEMrush → sin Position Tracking ni Site Audit. | Instrumentación |
| G4 | Google Business Profile de CONINC pendiente → bloquea `sameAs` (C10) y las señales locales (C9). | Trámite, no código |

---

## 6. Plan de acción

Ordenado por retorno sobre esfuerzo, no por facilidad. Cada tanda tiene criterio de aceptación verificable.

### Tanda 0 — Desbloquear (fuera del repo + 1 fix de dependencia)

| # | Acción | Dónde | Criterio de aceptación |
|---|---|---|---|
| 0.1 | Conectar la propiedad de GSC a SEMrush/Ahrefs | GSC | Datos de clics visibles en la herramienta |
| 0.2 | Exportar los 2,231 dominios de referencia, **revisar antes de desautorizar**, construir disavow a nivel `domain:` (AS 0–10 + `.shop`/`.site`/`.website` + anchors de venta de enlaces) y subirlo | SEMrush → GSC | Archivo de disavow cargado |
| 0.3 | **Pausar toda compra de enlaces a ECI** hasta sanear | Operación | Sin nuevas altas |
| 0.4 | Parchear `cross-spawn` y restaurar instalación + build | `package-lock.json` | Build verde y los 4 auditores de `postbuild` en 0 errores |
| 0.5 | Cerrar y commitear los 113 archivos pendientes | `codex/catalogo-multimarca` | Árbol limpio |

> Sin 0.4 no hay forma de verificar ninguna tanda siguiente. Sin 0.2 el resto rinde por debajo de su potencial.

### Tanda 1 — Reparar el embudo (máximo retorno dentro del repo)

| # | Acción | Dónde | Criterio de aceptación |
|---|---|---|---|
| 1.1 | Separar cupos de enlaces comerciales: servicios y productos con límite propio | `src/pages/blog/[...slug].astro:55-65` | Los 58 artículos emiten el 100 % de sus `relatedProducts` declarados |
| 1.2 | Ruta comercial específica por plantilla + ajustar el recorte que descarta catálogo | `src/pages/plantillas/[...slug].astro:28-65,160-165`, `index.astro:220-225` | Las 3 plantillas con ≥1 enlace a ficha o L3 pertinente |
| 1.3 | Verificar que `/blog/que-es-un-extintor/` ya emite CO₂ y clase K | — | Ambos enlaces presentes en el HTML |

### Tanda 2 — Resolver canibalización y rematar quick wins

| # | Acción | Dónde | Criterio de aceptación |
|---|---|---|---|
| 2.1 | Reencabezar el hub L3 de señalización a lenguaje transaccional de categoría | `src/content/l3/productos/senalizacion.md:9-25` | `seo.title` sin "significado" ni "señalamiento de extintor"; `audit:meta` en verde |
| 2.2 | Diferenciar los `seoTitle` de los dos artículos de señales + enlaces recíprocos | `senales-proteccion-civil-significado.mdx`, `senalizacion-rutas-evacuacion-nom.mdx` | Núcleos de `<title>` distintos |
| 2.3 | Reforzar `/productos/senalamiento-de-extintor/`: `relatedProducts` tipado desde 4 artículos + title/H1 | fichas y artículos | De 6 a ≥12 entrantes; ≥3 relaciones tipadas |
| 2.4 | `seoTitle` de clase K con `tipo K` conservando `cocina`; revisar CO₂ | `extintor-clase-k.md:10`, `extintor-co2.md:10` | ≤60 car. y `audit:meta` en verde |
| 2.5 | Reescribir el H2 invasor del catálogo | `src/pages/productos/index.astro:177-189` | Sin repetir el territorio de la home |

### Tanda 3 — Cobertura de apoyo

| # | Acción | Dónde | Criterio de aceptación |
|---|---|---|---|
| 3.1 | Enlazar las 14 fichas con apoyo nulo desde su L3 y artículo temático | varias | 0 fichas con <2 entrantes |
| 3.2 | Recomprimir las 6 imágenes > 200 KB | `public/images/` | Todas < 200 KB (salvo OG justificado) |
| 3.3 | Limpiar el comentario plantilla de `robots.txt` | `public/robots.txt` | — |

### Tanda 4 — Continuo / fuera de código

| # | Acción |
|---|---|
| 4.1 | Crear Project en SEMrush (Position Tracking + Site Audit) para instrumentar lo técnico mes a mes |
| 4.2 | Google Business Profile de CONINC → luego poblar `organization.sameAs` (C10) |
| 4.3 | Vigilancia mensual de New/Lost referring domains: si los picos de spam siguen, es negative-SEO activo |
| 4.4 | Expandir `zonas` por alcaldía/municipio **solo con contenido propio real** (C9) |

---

## 7. Lo que deliberadamente NO se hace

Declarar lo descartado es parte de la auditoría:

1. **No se fusionan con 301 las URLs de señalización.** Los dos pases coinciden: son cuatro productos distintos. El 301 que sugiere SEMrush destruiría cobertura de catálogo para consolidar una señal que ya se puede arreglar reencabezando un `seo.title`.
2. **No se invierte una tanda en "reforzar la home".** Ya está optimizada para `equipo contra incendio` desde septiembre. La posición 82 es un síntoma de autoridad, no de on-page.
3. **No se compran más enlaces** hasta que el perfil esté saneado: añadir enlaces sobre un perfil marcado "Dangerous" compone el patrón manipulativo.
4. **No se generan páginas de zona en serie.** Sin material propio por municipio, multiplicar plantillas rellenadas empeora la huella local en vez de mejorarla.

---

## 8. Registro de ejecución — 2026-12-03

### Tanda 0.4 — Desbloquear la medición ✅

| Paso | Resultado |
|---|---|
| Versión vulnerable identificada | `cross-spawn` 7.0.6, dev-only, transitiva. Advisory GHSA-ghv9-86vm-4v8m / CVE-2026-137199 (28 nov 2026): rango afectado ≥7.0.0 <7.1.0. El parche de 7.1.0 fue incompleto → objetivo real **≥7.1.1** |
| Fix aplicado | `overrides: { "cross-spawn": "^7.1.1" }` en `package.json` + entrada del lockfile actualizada a 7.1.2 (misma cadena de dependencias, sin cambio de árbol) |
| Instalado | **7.1.2** · 597 paquetes · gate de seguridad liberado |
| Build | ✅ **234 páginas** · `astro check` limpio |
| `audit:meta` | ✅ 0 fallas (ver abajo: traía 2) |
| `audit:schema` | ✅ JSON-LD válido · ningún `Product` publica `Offer` sin precio |
| `audit:csp` | ✅ 234 páginas sin JavaScript inline ejecutable |
| `audit:links` | ✅ 234 páginas · 69 productos · **cero enlaces internos rotos** |

**Dos defectos reales que el bloqueo ocultaba.** Al correr `audit:meta` por primera vez aparecieron dos `description` de **156 caracteres** (límite 155), que llevaban el HTML a producción truncadas por Google:

| Página | Origen | Fix |
|---|---|---|
| `/marcas/msa/` | `src/data/marcas-editorial.ts:255` | `plataformas, configuraciones` → `plataforma, configuración` (153) |
| `/productos/sistema-agente-limpio-fm-200/` | `src/content/productos/sistema-agente-limpio-fm-200.md` (`description` y `seoDescription`) | `documentación` → `documentos` (151) |

Esto valida por sí solo el fix de Tanda 0.4: el advisory no solo bloqueaba la verificación, estaba **ocultando defectos activos**.

### Tanda 1 — Reparar el embudo ✅

**1.1 · Cupos separados en el generador del blog** — `src/pages/blog/[...slug].astro`

Sustituido el `[...servicios, ...productos].slice(0, 3)` por dos cupos independientes: `SERVICE_SLOTS = 2` y `PRODUCT_SLOTS = 3`. Además `src/layouts/ArticleLayout.astro` ahora pasa `limit` explícito a `RelatedLinks` — su default era 4 y habría recortado el quinto destino aun con el generador corregido.

**Impacto medido sobre el código anterior:**

| Métrica | Antes | Después |
|---|---:|---:|
| Artículos con `relatedProducts` declarados | 35 | 35 |
| Referencias a ficha declaradas | 73 | 73 |
| **Referencias descartadas en el render** | **33 (45 %)** | **0** |
| Artículos afectados por el descarte | 20 de 35 | 0 |

**1.3 · Caso de control** — `/blog/que-es-un-extintor/` (keyword `extintor de incendios`, 480/mes, pos 54). Enlaces comerciales emitidos en el HTML construido:

```
/servicios/mantenimiento/        /servicios/capacitacion-dc3/
/productos/extintor-pqs/         /productos/extintor-co2/         /productos/extintor-clase-k/
```

Los dos que antes se perdían (CO₂ y clase K) ya se renderizan. Verificado sobre `dist/`, no sobre la fuente.

**1.2 · Ruta comercial en las plantillas** — la colección no tenía forma de declarar producto, así que el fix fue estructural y tipado, no un enlace a mano:

1. `src/content.config.ts` — añadido `relatedProducts: z.array(reference('productos')).optional()` al schema de `plantillas`.
2. Declaradas las relaciones reales, una por tarea documentada:

| Plantilla | Fichas declaradas | Por qué es una relación real |
|---|---|---|
| `bitacora-revision-extintores` | `extintor-pqs`, `etiqueta-collarin-mantenimiento-extintor` | El equipo que registra la bitácora y la etiqueta que acredita cada revisión |
| `censo-brigada-emergencia` | `tablero-brigada-emergencia-acrilico`, `botiquin-primeros-auxilios` | Donde se publica el censo y el equipo de la brigada censada |
| `acta-simulacro-evacuacion` | `senalizacion-fotoluminiscente`, `lamparas-de-emergencia` | Lo que guía la evacuación que el simulacro ejercita |

3. `src/pages/plantillas/[...slug].astro` — las fichas declaradas van **primero** y en su propia lista, con cupo garantizado; el bloque pasa de 4 a 6 destinos. Antes, dos plantillas hermanas + dos servicios agotaban las cuatro casillas y el catálogo caía **siempre**.
4. `src/data/plantillas.ts` — el hub `/plantillas/` tenía cuatro destinos y ninguno al catálogo; se añadió la L3 `/productos/extintores/`.

**Verificado sobre `dist/`** — bloque "Sigue por aquí", excluyendo navegación global:

| Página | Antes | Después |
|---|---|---|
| `/plantillas/` | 0 enlaces a catálogo | `/productos/extintores/` |
| `/plantillas/acta-simulacro-evacuacion/` | 0 | `senalizacion-fotoluminiscente`, `lamparas-de-emergencia` |
| `/plantillas/bitacora-revision-extintores/` | 0 | `extintor-pqs`, `etiqueta-collarin-mantenimiento-extintor` |
| `/plantillas/censo-brigada-emergencia/` | 0 | `tablero-brigada-emergencia-acrilico`, `botiquin-primeros-auxilios` |

Ninguna plantilla perdió sus enlaces previos (hermanas y servicios siguen presentes). **Efecto colateral favorable:** `tablero-brigada-emergencia-acrilico` era una de las 14 fichas sin apoyo interno del hallazgo C8 — ya tiene entrada editorial.

### Tanda 2 — Canibalización y quick wins ✅

**2.1 · El hub L3 devuelve las keywords que les quitaba a sus hijos** — `src/content/l3/productos/senalizacion.md`

| Elemento | Antes | Después |
|---|---|---|
| `<title>` | Señales de protección civil y señalamientos de extintor | **Señalización de protección civil: venta e instalación** |
| H1 | Señales de protección civil y de emergencia: color, forma y símbolo | **Señalización de protección civil y de emergencia: venta e instalación** |

El hub queda con la intención comercial de categoría. «Significado / color / forma» vuelve al artículo; «señalamiento de extintor» vuelve a su ficha.

**2.2 · La pareja de artículos deja de compartir el núcleo del título** — los dos abrían con «Señales de protección civil y…»

| URL | `<title>` después | Dueño de |
|---|---|---|
| `/blog/senales-proteccion-civil-significado/` | Señales de protección civil y su significado | significado · colores · formas (5.4K/mes) |
| `/blog/senalizacion-rutas-evacuacion-nom/` | **Señalización de rutas de evacuación: NOM-026** | rutas de evacuación · salidas · NOM-026 |

El segundo artículo no tenía `relatedPosts`; se añadió el enlace recíproco hacia el de significado, más `lamparas-de-emergencia` como producto (la evacuación sin energía es justo su tema).

**2.3 · Quick win: la ficha de señalamiento de extintor** (pos 13 · 1.3K/mes)

Hallazgo nuevo que no estaba en SEMrush ni en el diagnóstico inicial: **el H1 de esa página era solo «Señalamiento»** — la ficha que ataca `señalamiento de extintor` no llevaba su propia keyword en el único H1 del documento.

| Elemento | Antes | Después |
|---|---|---|
| H1 | Señalamiento — localiza el equipo desde el recorrido | **Señalamiento de extintor: localiza el equipo desde el recorrido** |
| `<title>` | Señalamiento de extintor \| Tamaño, ubicación y montaje | Señalamiento de extintor: medidas y montaje \| CDMX (señal local) |
| Relaciones tipadas entrantes | **0** | **3** |
| Páginas que la enlazan desde `<main>` | 6 | **13** |

Las tres relaciones tipadas se declararon solo donde es la respuesta específica del contenido: `donde-colocar-extintores` (un extintor colocado tiene que quedar señalizado), `que-revisa-proteccion-civil` (la inspección verifica que esté identificado) y `senales-proteccion-civil-significado` (el artículo explica esa misma señal roja).

> **Desvío del plan, documentado:** el plan nombraba también `partes-de-un-extintor` como cuarta fuente. Al revisarlo, el señalamiento no es una *parte* del extintor y el artículo ya lo enlaza en el cuerpo; forzar la relación tipada habría sido ruido. En su lugar ese artículo —que **no declaraba ningún producto** aunque explica el equipo pieza por pieza— recibió las dos fichas que sí resuelven su intención: `extintor-pqs` y `refacciones-manometro-valvula-extintor`. Resultado: la ficha de señalamiento gana 3 relaciones sólidas en vez de 4 forzadas, y una ficha de refacciones sin apoyo gana 8 páginas que la enlazan.

**2.4 · Titles de las comerciales de KD bajo**

| Página | Antes | Después | Por qué |
|---|---|---|---|
| `/productos/extintor-clase-k/` | Extintor clase K para cocina: 4, 6 y 9.46 L \| CDMX | **Extintor tipo K o clase K para cocina \| Venta CDMX** | `extintor tipo k` = 2.4K/mes, la keyword de producto de mayor volumen del sitio. Estaba en el H1 y en el cuerpo, ausente del `<title>`. Se conserva «cocina» (`extintor para cocina`, 390/mes) |
| `/productos/extintor-co2/` | Extintor CO2 de 5 a 100 lb: capacidades y venta \| CDMX | **Extintor de CO2: capacidades de 5 a 100 lb \| CDMX** | La frase exacta es `extintor de co2` (1.3K, KD 13 — el KD más bajo con volumen); faltaba la preposición. Mismo arreglo en el H1 |

**2.5 · El catálogo deja de invadir el territorio de la home** — `src/pages/productos/index.astro`

El H2 del índice de fichas decía «Equipos de protección contra incendios», la frase genérica por la que la home ya compite (SEMrush: home pos 73 vs `/productos/` pos 77). Reorientado a «Material contra incendios — ficha técnica por equipo», que es el rol real de `/productos/`.

**Mapa de títulos después de Tanda 2** (verificado sobre `dist/`, todos ≤60 y únicos):

| URL | len | `<title>` |
|---|---:|---|
| `/` | 57 | Equipo contra incendio \| venta de equipo contra incendios |
| `/productos/` | 57 | Material contra incendios: catálogo de equipos y sistemas |
| `/productos/senalizacion/` | 53 | Señalización de protección civil: venta e instalación |
| `/productos/senalamiento-de-extintor/` | 50 | Señalamiento de extintor: medidas y montaje \| CDMX |
| `/productos/extintor-clase-k/` | 50 | Extintor tipo K o clase K para cocina \| Venta CDMX |
| `/productos/extintor-co2/` | 49 | Extintor de CO2: capacidades de 5 a 100 lb \| CDMX |
| `/blog/senales-proteccion-civil-significado/` | 44 | Señales de protección civil y su significado |
| `/blog/senalizacion-rutas-evacuacion-nom/` | 44 | Señalización de rutas de evacuación: NOM-026 |

Ningún par comparte ya el núcleo semántico. Las cuatro fichas comerciales de señalización siguen en pie, como decidieron los dos pases (§7.1).

### Tanda 3 — Cobertura de apoyo ✅ (parcial, con límite declarado)

**Corrección a C8.** El hallazgo se midió por grep sobre la fuente y resultó mal planteado en los dos sentidos. Medido sobre el HTML construido:

| Métrica | Valor |
|---|---|
| Fichas con <2 páginas enlazándolas desde `<main>` | **0 de 69** — las L3 de categoría y los widgets de hermanos ya cubren todas. No hay fichas huérfanas de rastreo |
| Fichas con **cero apoyo editorial** (ningún enlace desde blog, protección civil o plantillas) | **44 de 69** |

Es decir: el problema real no era de rastreo, era que 44 fichas vivían solo de enlaces automáticos, sin que ningún contenido editorial las respaldara. Más grave que lo que decía C8, y de otra naturaleza.

**Hallazgo encadenado más serio todavía:** al auditar los slots disponibles aparecieron **14 artículos que no declaraban NINGÚN producto**, entre ellos `/blog/como-usar-un-extintor/` — una de las páginas con posición top-3 del sitio, que enlazaba CO₂ y clase K en el cuerpo pero no los declaraba, así que su barra lateral no ofrecía ninguna ficha.

**Y tres desalineaciones editoriales directas, cada una un error de contenido:**

| Artículo | Qué declaraba | Qué debía declarar |
|---|---|---|
| `ntc-2024-rociadores-cuando` | un detector de humo — **no la ficha de rociadores**, siendo un artículo íntegro sobre cuándo se exigen rociadores | `rociadores-contra-incendio` + `valvulas-de-control-y-diluvio` |
| `extintor-para-auto` | la ficha genérica de soportes | `extintor-vehicular`, que es literalmente su respuesta |
| `partes-de-un-extintor` | nada | `extintor-pqs` + `refacciones-manometro-valvula-extintor` |

**3.1 · Lo aplicado.** 15 artículos recibieron relaciones tipadas, solo donde la ficha es la respuesta específica del contenido, más enlaces en prosa dentro de las tablas que ya nombraban el equipo sin enlazarlo (`tipos-de-extintores` → agua, espuma, polvos clase D; `sistemas-deteccion-alarmas-incendio` → térmico, gas, estación manual, sirena; `red-hidrantes-gabinetes-mangueras` → hidrante de columna).

| Métrica | Antes | Después |
|---|---:|---:|
| Fichas con cero apoyo editorial | **44** | **26** |
| Artículos sin ningún producto declarado | 14 | 2 |

**Límite declarado, sin maquillar.** No se llegó a 0 y no se puede con este trabajo: `PRODUCT_SLOTS = 3` limita a tres fichas por artículo, y los artículos que cubren las 26 restantes ya están llenos. Esas 26 son variantes y accesorios (los 6 detectores especiales, 4 paneles, los accesorios de hidrante, los sistemas fijos de nicho) **para los que no existe un artículo que los trate específicamente**. Cerrarlas requiere contenido nuevo, no más fontanería de enlaces. Subir el tope de 3 sería hacer trampa: diluiría la ruta comercial de los artículos que ya funcionan.

**3.2 · Imágenes.** Las 4 AVIF que se sirven en página, recomprimidas a `quality: 55` —la misma calidad que el propio proyecto usa en `scripts/make-variants.mjs:24`— sin reducir dimensiones:

| Imagen | Antes | Después |
|---|---:|---:|
| `productos/refacciones-manometro-valvula-extintor.avif` | 251 KB | **86 KB** (−66 %) |
| `productos/bomba-contra-incendio-cuarto-de-bombas.avif` | 250 KB | **91 KB** (−64 %) |
| `productos/racores-coples-storz.avif` | 226 KB | **84 KB** (−63 %) |
| `articulos/drones-para-bomberos-usos-e-importancia.avif` | 237 KB | **149 KB** (−37 %) |

Las **2 OG `.jpg` se dejaron intactas a propósito** (296 KB y 239 KB). Las genera `scripts/gen-og.mjs:121` con `quality: 82, mozjpeg, 4:4:4`, así que recomprimir el archivo lo revertiría en la próxima corrida del script: el fix correcto va en el generador, y bajar ahí el muestreo de croma afectaría los OG de todo el sitio — más alcance del que justifica esta tanda. Además no son activos de render: los descargan los scrapers sociales, no el visitante.

**3.3 · `robots.txt`** — retirados los dos comentarios de plantilla que pedían reemplazar el dominio.

### Estado de verificación

| Gate | Resultado |
|---|---|
| `astro check` | ✅ |
| Build | ✅ 234 páginas |
| `audit:meta` · `audit:schema` · `audit:csp` · `audit:links` | ✅ 4/4 en 0 fallas |
| Suite unitaria (`npm test`) | ⚠ **112 pasan · 1 falla** |

La falla única es **preexistente y ajena a estas tandas**: `tests/image-variants.test.mjs` exige la variante de 800 px de `public/images/generadas/base-tripode-extintor-piso.avif`. Ese directorio está **sin trackear** (archivos del 23 nov), es decir, pertenece al WIP de 113 archivos del hallazgo T2. Se resuelve al cerrar esa tanda (0.5), corriendo `images:variants`. No se tocó para no interferir con trabajo en curso de otra línea.

Reconfirmado después de cada tanda: build verde, 234 páginas, 4/4 auditores en 0 fallas, suite 112 pasan / 1 falla con la misma falla preexistente de variantes de imagen. **Sin regresiones en ninguna de las tres tandas.**

### Contenido nuevo — seis guías que cierran las 26 fichas ✅

El límite de `PRODUCT_SLOTS = 3` impedía cubrir las 26 fichas restantes con más enlazado. Se escribieron seis guías; los enlaces a ficha van **en el cuerpo**, donde ese tope no aplica.

| Guía | Fichas que cubre | Intención que ocupa |
|---|---:|---|
| `tipos-de-detectores-de-incendio-por-area` | 6 | qué detector pide cada área — frente al *sistema* de detección completo |
| `accesorios-hidrante-roscas-y-compatibilidad` | 7 | compatibilidad de rosca y diámetro — frente al *diseño* de la red |
| `sistemas-fijos-agente-limpio-co2-niebla` | 4 | comparar agentes fijos entre sí — frente a *portátil contra fijo* |
| `panel-convencional-o-direccionable` | 3 | arquitectura del panel |
| `cuando-se-justifica-un-agente-especial` | 3 | decisión por área — frente a la *taxonomía* de tipos de extintores |
| `como-montar-un-extintor-soporte-base-gabinete` | 3 | el herraje de montaje — frente a la *regla de colocación* |

Las seis intenciones se eligieron deliberadamente para no repetir el problema que resolvió la Tanda 2: cada una ocupa un hueco que ningún artículo existente tenía, y las cinco guías matrices reciben el enlace recíproco.

**Resultado: fichas con cero apoyo editorial 44 → 26 → 0 de 69.** El sitio pasa de 234 a 242 páginas, con los 4 auditores en 0 fallas.

Commit `ee5f482`, 11 archivos, 625+/2−.

### Tanda 0.5 — Commit ⚠ parcial, por imposibilidad técnica

El WIP de 113 archivos no es trabajo suelto: es una **feature completa de marcas sin aterrizar** (`src/pages/marcas/`, `BrandDirectory.astro`, `marcas.ts`, `marcas-editorial.ts`, `RelatedGuides.astro`, `public/images/generadas/`, dos suites de test y un spec e2e), más retoques de catálogo sobre fichas y componentes.

Se revisó archivo por archivo el diff contra `HEAD` para separar lo propio de lo ajeno. Resultado:

**Commiteado** — `2245cc2`, 39 archivos, 990+/48−. Cada archivo verificado como exclusivamente de esta auditoría: los dos generadores, el layout, el schema, `plantillas.ts`, el hub L3 de señalización, 20 artículos, las 3 plantillas, `robots.txt`, las 4 AVIF recomprimidas, `package.json`/`package-lock.json` y los dos informes.

**No commiteado, por estar mezclado con el WIP ajeno** (no se puede separar: el staging por hunks no está disponible en este entorno):

| Archivo | Mi cambio | Por qué está mezclado |
|---|---|---|
| `src/content/productos/extintor-clase-k.md` | `seoTitle` con «tipo K» (C7) | 96+/76− de retoques de catálogo ajenos |
| `src/content/productos/extintor-co2.md` | `seoTitle` y H1 con «de CO2» (C7) | 144+/106− |
| `src/content/productos/senalamiento-de-extintor.md` | H1 y `seoTitle` (C6) | 87+/99− |
| `src/content/productos/sistema-agente-limpio-fm-200.md` | `description` 156 → 151 car. | 124+/130− |
| `src/pages/productos/index.astro` | H2 del índice de fichas (C5) | lleva el CTA «Buscar por marca» de la feature de marcas |
| `src/data/marcas-editorial.ts` | `description` de MSA 156 → 153 car. | archivo **nuevo sin trackear**, de la feature de marcas |

**Consecuencia que hay que tener presente:** el árbol commiteado **por sí solo no pasa `audit:meta`** — le falta el recorte de la `description` del sistema FM-200, que sigue en 156 caracteres en `HEAD`. Los resultados verdes de este documento corresponden al árbol de trabajo completo (commit + WIP), que es el estado real del disco. Al cerrar la feature de marcas, esos seis cambios entran con ella.

### Pendiente inmediato

- **Tanda 0.5** — cerrar y commitear el WIP de 113 archivos (incluye el fix de la variante de imagen que mantiene la suite en rojo).
- **Tanda 0.1–0.3** — GSC, disavow y pausa de link-building: fuera del repositorio, requieren a Frank.
- **Contenido nuevo** — las 26 fichas sin apoyo editorial que quedan necesitan artículos que las traten; no se resuelven con enlazado (ver Tanda 3).
- **Tanda 4** — Project en SEMrush, GBP + `sameAs`, vigilancia de enlaces, zonas por municipio. Fuera del repositorio.

### Nota metodológica sobre los conteos de enlaces

Los números de §3 (C6) vienen del pase de Codex y cuentan **declaraciones en la fuente** (enlaces literales + relaciones tipadas). Los de esta sección cuentan **páginas construidas que renderizan el enlace dentro de `<main>`**, excluyendo header y footer. Son métricas distintas y no se deben comparar entre sí: dentro de cada una, el antes y el después sí son comparables.

---

*Auditoría consolidada de dos pases independientes (Claude + Codex CLI) cruzados contra SEMrush MX 2–3 dic 2026. El detalle de evidencia `archivo:línea` del mapa de canibalización y del grafo de enlazado está en `CODEX-hallazgos.md`, en esta misma carpeta.*
