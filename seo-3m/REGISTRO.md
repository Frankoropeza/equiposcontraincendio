# SEO-3M · equiposcontraincendio.com — registro

Estándar: `<title>` = **M1 | M2 | M3** (tres módulos, sin marca, sin recorte); la meta
description abre con M1 e incluye M2 y M3; un H1 que lidera con M1; M2 y M3 desarrollados en H2
propios. Gate: `node scripts/audit-tres-modulos.mjs` (en `postbuild`); `--estricto` falla mientras
quede una URL indexable sin migrar; `--csv` regenera la matriz.

Rama `seo/tres-modulos` (desde `origin/main` 5e5abbe). **Publicado 2026-11-30** (autorización de Frank):
`main` 4c5bc4b, deploy local con wrangler (monitor de Actions en BLOQUEADO → `[skip ci]`),
build-id verificado en equiposcontraincendio.com, HSTS y CSP presentes. Línea base para medir:
88 URLs migradas desde esta fecha; grupo de control = las 106 pendientes.

## Estado al 2026-12-03 (tras la fusión del catálogo multimarca)

| Estado | URLs |
|---|---|
| Migradas y verificadas en compilación | 229 (lotes 1 a 7: 186 · lote 8: 43) |
| Pendientes (indexables sin módulos) | 0 — el `postbuild` corre el gate en modo `--estricto` |
| Archivos de categoría del blog (pendientes de decisión) | 8 |
| Utilitarias indexables (privacidad, términos, cookies) | 3 — fuera del estándar, sin cambio de indexación |
| noindex (paginación, archivos, 404, gracias) | 11 — excluidas |

Matriz completa por URL: `seo-3m/inventario-2026-12-03.csv` (tipo, estado, módulos, title,
description y H1 actuales, errores y avisos). La del 30-nov se conserva como línea base:
`seo-3m/inventario-2026-11-30.csv`.

## Piloto: antes → después

| URL | Tipo | Title antes | M1 · M2 · M3 (después) | Car. | Evidencia |
|---|---|---|---|---|---|
| `/` | portada | Venta de equipo contra incendio: extintores y sistemas | Equipo contra incendio · Venta de equipos contra incendios · Equipo certificado NOM | 83 | Ahrefs MX 2026-09-11: «equipo contra incendio» 350/mes. M2/M3 = KEYWORDS ya elegidas por Frank; M3 no cabía con el tope de 60. |
| `/productos/extintores/` | categoría | Extintores contra incendio: venta y recarga \| CDMX, México | Extintores · Venta de extintores · Extintores para empresas | 59 | Ahrefs MX: «extintores» 8.4k, «venta de extintores» 250. M3 = hipótesis. |
| `/productos/extintor-pqs/` | ficha | Extintores PQS ABC de 1 a 70 kg \| Cotización en CDMX | Extintor PQS · Venta de extintores PQS ABC · Extintor PQS de 1 a 70 kg | 69 | Hipótesis. Capacidades 1–70 kg = variantes reales del archivo. |
| `/servicios/mantenimiento/recarga-de-extintores/` | servicio | Recarga y mantenimiento de extintores en CDMX y Edomex | Recarga de extintores · Costo de recarga de extintor · Recarga en CDMX | 71 | Hipótesis. Sin cifras de precio: la página explica qué define el costo. |
| `/cobertura/cdmx/` | geográfica | Extintores y equipo contra incendio en CDMX \| 16 alcaldías | Equipo contra incendio en CDMX · Extintores en CDMX · Servicio en 16 alcaldías | 78 | Hipótesis. Cobertura respaldada por `areaServed` y las 16 alcaldías del archivo. |
| `/blog/tipos-de-extintores/` | artículo | Tipos de extintores: qué tipo de extintor usar en cada fuego | Tipos de extintores · Tipos de extintores y su uso · Extintor por clase de fuego | 80 | Hipótesis; variantes tomadas del campo `keywords` del artículo. |

Sin datos de Search Console en esta sesión: ninguna asignación trae volumen ni posición
inventados. Las marcadas «hipótesis» deben contrastarse con GSC antes de escalar.

### Cambios de contenido del piloto
- **Portada:** H1 «Equipo contra incendio y extintores para empresas en CDMX y Estado de México»
  (antes abría con «Venta…»). H2 del catálogo pasa a «Venta de equipos contra incendios: …» (M2);
  el H2 de servicios, que también empezaba con «Venta de equipos…», pasa a «Instalación y
  mantenimiento de equipo contra incendio». M3 lo desarrolla el H2 existente «Equipo certificado
  NOM y NFPA…» con su tabla de normas.
- **Extintores:** H1 «Extintores contra incendio para empresas: venta, recarga y mantenimiento»;
  H2 del catálogo filtrable «Venta de extintores: todas las capacidades en un solo lugar».
- **Ficha PQS:** H1 «Extintores PQS de polvo químico seco ABC…»; H2 «Extintor PQS de 1 a 70 kg:
  información para comparar…» (M3) y «Venta de extintores PQS ABC: cómo compararlos…» (M2).
- **Recarga:** H1 «Recarga de extintores y mantenimiento…»; FAQ «Costo de recarga de extintores:
  norma y qué incluye» (antes decía «en México», cobertura no respaldada); bloque nuevo
  «Recarga de extintores en CDMX y Estado de México» con enlaces a `/cobertura/cdmx/`,
  `/cobertura/edomex/` y prueba hidrostática.
- **CDMX:** H2 «Extintores en CDMX y equipo por tipo de inmueble» con 5 enlaces internos nuevos
  (PQS, clase K, señalización, detección, recarga); H2 de alcance pasa a «Servicio en las 16
  alcaldías de …» (data-driven; en Edomex dice «Servicio en los 12 municipios de …»).
- **Artículo:** H2 «Tipos de extintores y su uso según la clase de fuego» (M2).

## Lote 2 (2026-11-30): 6 categorías + 7 servicios (`ServiceL3`, colección `l3`)

Campo `seo.modulos` en `l3-schema.ts`; `ServiceL3` lo pasa al layout. Un H2 existente por
módulo se reescribe para desarrollar M2/M3 (no se añadieron secciones vacías).

| URL | M1 · M2 · M3 | Car. |
|---|---|---|
| `/productos/accesorios/` | Accesorios para extintor · Soportes para extintor · Gabinetes para extintor | 75 |
| `/productos/deteccion-alarmas/` | *(ajustada en lote 3, ver abajo)* | 86 |
| `/productos/equipo-bombero/` | *(ajustada en lote 3, ver abajo)* | 68 |
| `/productos/hidrantes-mangueras/` | *(ajustada en lote 3, ver abajo)* | 80 |
| `/productos/senalizacion/` | Señales de protección civil · Señales de evacuación · Señalización NOM-003-SSPC | 79 |
| `/productos/supresion-fija/` | Sistemas fijos contra incendio · Sistemas de supresión · Sistemas fijos en CDMX | 79 |
| `/servicios/capacitacion-dc3/` | Capacitación de brigada contra incendios · Constancia DC-3 · Curso de extintores | 80 |
| `/servicios/diagnostico-de-riesgo/` | Diagnóstico de riesgo de incendio · Estudio de riesgo · Diagnóstico en CDMX | 75 |
| `/servicios/gestion-documental/` | Gestión documental contra incendio · Expediente STPS · Carpeta de protección civil | 82 ⚠︎ |
| `/servicios/inspeccion/` | Inspección de equipo contra incendio · Revisión de extintor · Inspección en CDMX | 80 |
| `/servicios/instalacion/` | Instalación contra incendio · Instalación de extintores · Instalación en CDMX | 77 |
| `/servicios/mantenimiento/` | Mantenimiento de extintores · Mantenimiento NOM-154 · Mantenimiento en CDMX | 75 |
| `/servicios/prueba-hidrostatica/` | Prueba hidrostática · Retimbrado de extintores · Prueba hidrostática en CDMX | 76 |

Criterios de reparto: fichas de producto conservan su término exacto (rociadores, supresión de
cocina, lámparas, señalamiento de extintor), así que las categorías toman la familia y, si
hace falta, geo; «riesgo ordinario o alto» queda para `/herramientas/riesgo-de-incendio/`;
«bitácora de extintores» para la plantilla. Todas las asignaciones son hipótesis sin GSC.
⚠︎ 82 car.: pasa del aviso de 80, dentro del techo de 90; no hay M3 más corto sin perder
la frase completa.

## Lote 3 (2026-11-30): 68 fichas de producto

Módulos por ficha en `seoModulos` (frontmatter); matriz completa en el CSV. Patrón:
M1 = producto en singular con su modificador (lo que dice el H1); M2 = intención comercial
(«venta de …») o el término alterno real (CO2 sobre ruedas, sustituto del Novec 1230);
M3 = especificidad respaldada por las variantes del archivo (capacidades, medidas, aplicación).
El H2 de la ficha técnica y el de la guía de compra se reescriben para abrir con M3 y M2
(se conserva su texto anterior como acento). H1 reescrito solo donde no lideraba con M1
(fotoeléctrico, etiqueta y collarín, gabinete para extintor, panel de voz, pitón, racores,
pin de seguridad, FK-5-1-12, FM-200).

Etiqueta y collarín, refacciones y pin/sello no se venden sueltos (se colocan en el servicio):
sus módulos no llevan «venta».

**Criterio categoría ↔ ficha** (para no competir): la categoría toma la familia en plural y la
ficha el singular con modificador. Por eso se ajustaron tres categorías del lote 2:
- `/productos/deteccion-alarmas/`: Alarma contra incendio · Sistema de detección de humo ·
  Alarma contra incendio en CDMX (86 car.). «Detectores de humo» y «panel de alarma» son de sus fichas.
- `/productos/equipo-bombero/`: Equipo para bomberos · Venta de equipo de bombero · EPP para
  brigada (68). «Trajes para bomberos» es de su ficha.
- `/productos/hidrantes-mangueras/`: Hidrantes contra incendio · Mangueras contra incendio ·
  Red de hidrantes NTC 2024 (80). «Gabinete contra incendio» es de su ficha.
- `/productos/accesorios/`: soportes y gabinetes en plural; las fichas en singular.

El gate rechazó dos módulos redundantes (detección por aspiración, sirena estroboscópica) y
se corrigieron. 14 títulos quedan entre 81 y 90 car. (aviso, dentro del techo).

## Edomex (2026-11-30)

`/cobertura/edomex/`: Equipo contra incendio en Edomex · Extintores en Edomex · Servicio en 12
municipios (83 car.). H2 «Extintores y equipo en el Estado de México: perfil de riesgo» y 5
enlaces internos nuevos (diagnóstico, recarga, hidrantes, detección, capacitación DC-3).
Con esto queda migrada toda la parte comercial: portada, categorías, fichas, servicios y cobertura.

## Lote 5 (2026-11-30): Protección Civil — 23 giros, 2 trámites y el índice

Evidencia: cada giro trae `kwPrincipal` y `kwSecundarias` investigadas (con `sources` y
`verifiedAt`); los módulos salen de ahí. Patrón: M1 = «Protección Civil para <giro>»,
M2 = requisito o subsector del giro (requisitos para abrir un bar, programa interno, NOM-009…),
M3 = equipo o trámite concreto (extintores para <giro>, dictamen de bomberos, alerta sísmica…).
«Protección Civil» va con mayúscula (es la institución).

`GiroL3` y la ficha de trámite leen `seoH2` (sección → módulo): el H2 de esa sección abre con
el módulo y el encabezado original pasa a acento («Extintores por nivel: qué equipo revisar»).
H1 reescritos para liderar con M1 donde abrían con «Requisitos de…» (8 giros); la frase
«requisitos» se conserva en el acento.

Índice `/proteccion-civil/`: Permiso de Protección Civil · Trámite de Protección Civil ·
Protección Civil por giro (sin cambiar H2: ya los cubrían). Trámite CDMX: Programa Interno
de Protección Civil CDMX · Trámite en línea · Quién firma el programa. Trámite Edomex:
Programa de Protección Civil Edomex · Programa Específico · Revalidación del programa.

## Lote 6 (2026-11-30): índices, herramientas, plantillas e institucionales (15)

| URL | M1 · M2 · M3 |
|---|---|
| `/productos/` | Material contra incendios · Catálogo contra incendios · Equipo con ficha técnica |
| `/servicios/` | Servicios contra incendio · Mantenimiento contra incendio · Servicio en CDMX y Edomex |
| `/cobertura/` | Extintores cerca de mí · Venta y recarga de extintores · Cobertura en CDMX y Edomex |
| `/blog/` | Prevención de incendios en empresas · Guías contra incendio · Normas contra incendio |
| `/contacto/` | Contacto CONINC · Cotizar equipo contra incendio · Oficinas en Miguel Hidalgo |
| `/nosotros/` | CONINC equipos contra incendios · Empresa contra incendios · Proveedor en CDMX |
| `/recursos/` | Recursos de Protección Civil · Guías para negocios · Formatos y calculadoras |
| `/herramientas/` | Herramientas de la NOM-002 · Calculadoras gratis · Centro de trabajo en regla |
| `/herramientas/cuantos-extintores-necesito/` | ¿Cuántos extintores necesito? · Calculadora de extintores · Extintores según NOM-002 |
| `/herramientas/riesgo-de-incendio/` | Riesgo de incendio ordinario o alto · Tabla 1 NOM-002 · Calculadora de riesgo |
| `/herramientas/verifica-tu-extintor/` | Verifica tu extintor · Revisión en 12 puntos · Extintor vigente |
| `/plantillas/` | Formatos de Protección Civil · Formatos STPS gratis · Formatos en Excel y Word |
| `/plantillas/acta-simulacro-evacuacion/` | Acta de simulacro de evacuación · Formato de simulacro · Acta en Word |
| `/plantillas/bitacora-revision-extintores/` | Bitácora de extintores · Check list de extintores · Revisión mensual de extintores |
| `/plantillas/censo-brigada-emergencia/` | Censo de brigada de emergencia · Formato de brigada · Censo en Excel |

La marca entra como módulo solo donde es la búsqueda (contacto, nosotros); nunca como 4.º módulo.

**Archivos de categoría del blog (8) — DECIDIDO el 2026-12-03: se quedan como están.** Son
listados de artículos: sus intenciones posibles («guías de extintores», «costos de equipo…») ya
las cubren artículos y categorías de producto, y añadir tres módulos los haría competir. Frank
descartó tanto la introducción editorial propia como el `noindex,follow`: siguen indexables, sin
módulos, y el gate los cuenta aparte como «archivo». No volver a proponerlo sin dato nuevo de
Search Console.

## Lote 7 (2026-11-30): 57 artículos del blog

Redactados en paralelo por tres agentes con un brief común (evidencia: el campo `keywords` de
cada artículo; lista de módulos ya ocupados por páginas comerciales para no competir) y un
verificador en fuente (`check-art`). Solo se tocaron `seoModulos`, `seoDescription`, `title`
(10 casos, siempre ≤ 70 por el esquema) y encabezados `##` existentes; ningún ancla enlazada.
Revisión posterior: se corrigieron dos choques entre artículos («dron con cámara térmica»,
«brigada contra incendio» usados como M3 en otros artículos) y tres módulos incompletos
(«requisitos», «cuánto cuesta», «cuándo es obligatoria»). Muestra de descripciones contrastada
con el cuerpo de cada artículo (1.50 m, 200 m², NOM-017-STPS-2024, doce requisitos: presentes).

Casos a vigilar en Search Console (posible solapamiento informativo ↔ comercial):
`programa-interno-proteccion-civil` (M1 «Programa Interno de Protección Civil») frente al trámite
CDMX; `mantenimiento-recarga-extintores-nom` frente a mantenimiento y recarga; `constancia-dc-3-que-es`
(«Qué es la constancia DC-3») frente a capacitación DC-3. Módulos telegráficos por el límite de 60:
«Fórmula NOM-002», «Comparar proveedores», «Color y forma», «Visto bueno».

60 títulos quedan entre 81 y 90 caracteres (aviso, dentro del techo).

## Lote 8 (2026-12-03): 43 páginas del catálogo multimarca

La rama `codex/catalogo-multimarca` salió el 23-nov, antes del estándar, y al fusionarla a `main`
trajo 43 URLs nuevas sin módulos: 26 de marca (índice y 25 fichas), 8 fichas de producto, 2
categorías L3 y 6 guías del blog. Se migraron en la misma fusión, así que el gate `--estricto`
nunca quedó en rojo en `main`.

**Fichas de producto nuevas (8)** — puerta y cortina cortafuego, pintura intumescente, camilla
rígida, DEA, manta ignífuga, campana de alarma y gabinete para traje. Mismo criterio del lote 3:
M1 = la familia en singular que ya encabeza el H1; M2 = la intención comercial («venta de…»,
«venta e instalación»), que pasa al H2 de la vitrina; M3 = el dato que define la cotización
(resistencia en minutos, espesor por perfil, temperatura de servicio, nivel sonoro, medidas y
capacidad, gabinete y vigencias, claro/manto/control, cinturones de sujeción), que pasa al H2
de la guía. Los textos anteriores de esos dos H2 se conservan como acento.

**Categorías L3 nuevas (2)** — `proteccion-pasiva` (M1 «protección pasiva contra incendio» ·
«puerta y cortina» · «pintura intumescente») y `rescate-primeros-auxilios` (M1 «rescate y primeros
auxilios» · «botiquín y camilla» · «desfibrilador DEA»). En las dos, el H2 de la vitrina pasa a
nombrar las familias para desarrollar M2 y M3; se respeta el criterio categoría ↔ ficha (la
categoría nombra las familias, la ficha el producto en singular).

**Guías del blog (6)** — accesorios de hidrante, montaje de extintor, agente especial, panel
convencional o direccionable, sistemas fijos y detectores por área. Los módulos salen de los `##`
que ya tenía cada guía; solo se reescribió un encabezado («Manguera: 1½ o 2½…» → «Rosca y diámetro
de manguera: …») para que un H2 desarrollara M2.

**Páginas de marca (26)** — el directorio multimarca es plantilla, así que los módulos viven en
los datos: `marcas-editorial.ts` lleva por marca el campo `m1` (nombre + su especialidad, p. ej.
«Amerex extintores portátiles», «Tornatech controladores de bombas») y su `metaDescription`
redactada sobre lo que esa marca pide al cotizar. M2 y M3 son comunes a las 26 —«guías por
familia» y «datos para cotizar»— porque son los dos H2 fijos de la plantilla
(`src/pages/marcas/[marca].astro`), reescritos para desarrollarlos. El índice `/marcas/` usa
«marcas de equipo contra incendio · guías por familia · catálogo multimarca».

La marca no compite con la ficha de producto: M1 lleva el nombre del fabricante y la página enlaza
a la guía de familia, que es la que conserva la intención de producto. El enfoque es deliberado:
las fichas de marca son guías de selección, no listas de SKU.

**Cinco fichas ya migradas rompieron el H1 al fusionar** (base trípode, refacciones de manómetro y
válvula, soporte vehicular, soportes y accesorios, tablero de brigada): la rama había reescrito su
`heroAccent` y el H1 dejó de llevar la palabra clave de M1. Se devolvió al acento («para
extintor», «para brigada»), sin tocar los módulos.

**Criterio de fusión del frontmatter SEO:** donde la rama y `main` tocaron la misma ficha, ganó
`main` en title, description y módulos (su versión ya estaba migrada) y ganó la rama en cuerpo,
FAQ y variantes (reescritura de integridad editorial). El enlazado interno nuevo de la rama
(`relatedProducts`, `relatedServices` de la auditoría C2/C3/C8) se portó encima.

Publicado el 2026-12-03 en `main` (`c332b0a`), deploy por Action —monitor de Actions en OK— y
build-id verificado en el dominio. Gates en verde: 122 tests, 19 e2e, 252 páginas,
`audit-tres-modulos --estricto` con 229 ok, 0 errores y 0 pendientes.

## Decisiones (confirmadas por Frank el 2026-11-30)

1. **Longitud del title — regla profesional.** El ejemplo de Frank era ilustrativo; el ajuste es
   nuestro. Regla del gate: «M1 | M2» cabe entero en los 60 car. que muestra Google (lo visible
   lleva la búsqueda principal y la intención comercial), el title completo ≤ 90 (error) y aviso
   desde 80 para valorar acortar M3. Nunca se recorta ni se descarta un módulo.
   `audit-meta` exime de su tope de 60 solo a los títulos de exactamente tres módulos.
   La portada queda en 83 a propósito: M1 | M2 visibles completos (58 car.) y M3 es el claim
   confirmado «equipo certificado NOM».
2. **Geolocalización: depende del sitio.** «En México» era un ejemplo. Cada sitio usa la cobertura
   que declara (`SITE.business.areaServed`); aquí CDMX y Edomex. Nada de «en México» en este sitio.
3. **«Equipo certificado NOM» aplica a todo el catálogo.** Se retiró el matiz «cuando el
   fabricante la emite» del copy de la portada.
4. **Canibalización.** Una URL por intención: «equipo contra incendio en CDMX» → `/cobertura/cdmx/`
   (no la portada); «tipos de extintores» → artículo (no la categoría); «mantenimiento de
   extintores» → `/servicios/mantenimiento/` (no la página de recarga).

## Pendientes (lotes siguientes)

- Footer emite H2 («Teléfono y WhatsApp», «Oficinas», «Horario») en todas las páginas: no es del
  lote SEO-3M; documentado para revisar aparte.
- `og:image:alt` usa el title completo de tres módulos: aceptable, revisar si se prefiere un alt
  descriptivo de la imagen.
- Verificación en producción: **no aplica** (no publicado). Medición posterior: registrar fecha,
  versión y URLs al publicar; comparar GSC 28 días antes/después contra las URLs no migradas.

## Inventario 2026-12-05 · línea base del clúster de trajes

`seo-3m/inventario-2026-12-05.csv` · 259 URLs indexables (el 12-03 eran 251).

Ocho URLs nuevas, seis del clúster de trajes para bomberos y dos de paginación:
`/productos/trajes-para-bomberos/`, `/productos/traje-forestal-brigada/`,
`/blog/cuanto-cuesta-un-traje-de-bombero/`, `/blog/lavado-inspeccion-y-retiro-del-traje-estructural/`,
`/blog/como-medir-tallas-de-chaqueton-y-pantalon/`, `/blog/traje-de-bombero-o-ropa-antiflama/`.

### Canibalización de M1 · dos casos, ambos corregidos

El diff contra el inventario del 12-03 se usó para comprobar la regla 4 de arriba («una URL por
intención») de forma medible, comparando el M1 de cada URL. Resultado: **el 12-03 había cero M1
duplicados en todo el sitio; el 12-05 aparecieron dos colisiones**, de origen distinto.

1. **`Trajes para bomberos`** — `/productos/trajes-para-bomberos/` y
   `/productos/conjunto-estructural-chaqueton-pantalon/`. Introducida al crear el hub: se publicó la
   página nueva con el término comercial sin bajar la ficha. Corregido: la ficha pasa a
   `Chaquetón y pantalón de bombero | Conjunto tricapa | Tallaje y ajuste`.

2. **`Señales de protección civil`** — `/productos/senalizacion/` y
   `/blog/senales-proteccion-civil-significado/`. **Regresión de la pasada de acortado de títulos
   del 12-05**: el M1 del artículo pasó de «Señales de protección civil y su significado» a
   «Señales de protección civil», que es el M1 que la categoría ya tenía desde el 11-30. El resto de
   esa pasada quedó limpio: fue la única colisión que produjo. Corregido restaurando el M1 largo del
   artículo; `title` y `seoTitle` del archivo nunca habían perdido «y su significado», así que la
   página ya era coherente con el cambio.

Tras ambas correcciones: **cero M1 duplicados en las 259 URLs**.

### Medición pendiente, con un obstáculo

La comparación en GSC que pide el apartado anterior **no se puede hacer hoy desde las herramientas
de esta sesión**: el dominio está verificado en Google (`dist/googleea33e2049c95a267.html`) pero la
propiedad **no está conectada** al workspace CONINC de ZeroRank, y el sitio **no tiene ninguna
analítica instalada** —ni Clarity, ni GA, ni GTM—. Mientras eso no se resuelva, la línea base
medible es este CSV: URLs, M1/M2/M3, títulos, descriptions y H1 del día de publicación.
