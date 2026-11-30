# SEO-3M · equiposcontraincendio.com — registro

Estándar: `<title>` = **M1 | M2 | M3** (tres módulos, sin marca, sin recorte); la meta
description abre con M1 e incluye M2 y M3; un H1 que lidera con M1; M2 y M3 desarrollados en H2
propios. Gate: `node scripts/audit-tres-modulos.mjs` (en `postbuild`); `--estricto` falla mientras
quede una URL indexable sin migrar; `--csv` regenera la matriz.

Rama `seo/tres-modulos` (desde `origin/main` 5e5abbe). **Sin publicar.**

## Estado al 2026-11-30 (lote 1 = piloto)

| Estado | URLs |
|---|---|
| Migradas y verificadas en compilación | 6 |
| Pendientes (indexables sin módulos) | 188 |
| Utilitarias indexables (privacidad, términos, cookies) | 3 — fuera del estándar, sin cambio de indexación |
| noindex (paginación, archivos, 404, gracias) | 9 — excluidas |

Matriz completa por URL: `seo-3m/inventario-2026-11-30.csv` (tipo, estado, módulos, title,
description y H1 actuales, errores y avisos).

## Piloto: antes → después

| URL | Tipo | Title antes | M1 · M2 · M3 (después) | Car. | Evidencia |
|---|---|---|---|---|---|
| `/` | portada | Venta de equipo contra incendio: extintores y sistemas | Equipo contra incendio · Venta de equipos contra incendios · Equipo certificado NOM | 83 | Ahrefs MX 2026-09-11: «equipo contra incendio» 350/mes. M2/M3 = KEYWORDS ya elegidas por Frank; M3 no cabía con el tope de 60. |
| `/productos/extintores/` | categoría | Extintores contra incendio: venta y recarga \| CDMX, México | Extintores · Venta de extintores · Extintores para empresas | 59 | Ahrefs MX: «extintores» 8.4k, «venta de extintores» 250. M3 = hipótesis. |
| `/productos/extintor-pqs/` | ficha | Extintores PQS ABC de 1 a 70 kg \| Cotización en CDMX | Extintor PQS · Venta de extintores PQS ABC · Extintor PQS de 1 a 70 kg | 69 | Hipótesis. Capacidades 1–70 kg = variantes reales del archivo. |
| `/servicios/mantenimiento/recarga-de-extintores/` | servicio | Recarga y mantenimiento de extintores en CDMX y Edomex | Recarga de extintores · Costo de recarga de extintor · Recarga de extintores en CDMX | 84 | Hipótesis. Sin cifras de precio: la página explica qué define el costo. |
| `/cobertura/cdmx/` | geográfica | Extintores y equipo contra incendio en CDMX \| 16 alcaldías | Equipo contra incendio en CDMX · Extintores en CDMX · Servicio en las 16 alcaldías | 82 | Hipótesis. Cobertura respaldada por `areaServed` y las 16 alcaldías del archivo. |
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

## Decisiones y tensiones

1. **Longitud del title.** El gate anterior (`audit-meta`) rechazaba títulos >60. Con tres módulos
   completos salen 59–84 car. Solución aplicada: un title de exactamente tres módulos queda exento
   del tope de 60 (techo duro 100, aviso desde 70) y **nunca se recorta**; el resto de títulos sigue
   con el tope de 60. Consecuencia: en la SERP M3 puede verse truncado; sigue contando para
   relevancia. `buildKeywordTitle()` (que descartaba M3) ya no se usa en la portada.
2. **«en México».** El sitio declara cobertura CDMX y Edomex (`areaServed`). No se usó «en México»
   como módulo; se retiró de un H2 de recarga. Si hay venta con envío nacional, confirmar y
   se puede asignar a la portada.
3. **Canibalización.** Una URL por intención: «equipo contra incendio en CDMX» → `/cobertura/cdmx/`
   (no la portada); «tipos de extintores» → artículo (no la categoría); «mantenimiento de
   extintores» → `/servicios/mantenimiento/` (no la página de recarga).
4. **«Equipo certificado NOM»** (M3 portada) estaba ya en KEYWORDS y en el copy; la nota del sitio
   dice que la certificación se entrega «cuando el fabricante la emite». Confirmar con Frank que
   el claim aplica a todo el catálogo o matizarlo.

## Pendientes (lotes siguientes)

- 188 URLs indexables sin módulos: 68 fichas de producto, 57 artículos, 26 trámites/giros,
  6 categorías, 7 servicios, 4 herramientas, 4 plantillas, 8 archivos de categoría del blog,
  índices y páginas institucionales. Orden propuesto: categorías y servicios → fichas →
  cobertura Edomex → trámites/giros → artículos → índices.
- Footer emite H2 («Teléfono y WhatsApp», «Oficinas», «Horario») en todas las páginas: no es del
  lote SEO-3M; documentado para revisar aparte.
- `og:image:alt` usa el title completo de tres módulos: aceptable, revisar si se prefiere un alt
  descriptivo de la imagen.
- Verificación en producción: **no aplica** (no publicado). Medición posterior: registrar fecha,
  versión y URLs al publicar; comparar GSC 28 días antes/después contra las URLs no migradas.
