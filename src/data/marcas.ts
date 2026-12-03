import type { ProductCategory } from '../config/site';

export type CatalogBrand = {
  slug: string;
  name: string;
  aliases: string[];
  categories: ProductCategory['slug'][];
  summary: string;
  selection: string;
  products: string[];
  source: string;
  reviewedAt: string;
};

// Las relaciones son GUÍAS DE FAMILIA, no SKU ni afirmaciones de compatibilidad.
// La disponibilidad, precio y documentación se confirman por modelo al cotizar.
const reviewedAt = '2026-11-23';
const honeywell = 'https://buildings.honeywell.com/us/en/solutions/fire';
const msa = 'https://gb.msasafety.com/globe?default=1&locale=en&regionIso=GB';

const brandEntries: CatalogBrand[] = [
  { slug: 'amerex', name: 'Amerex', aliases: [], categories: ['extintores'],
    summary: 'Extintores portátiles y sobre ruedas para distintas clases de fuego.',
    selection: 'Indica el agente, la capacidad y el modelo solicitado. Para reemplazar un equipo, envía una foto de la etiqueta y del soporte.',
    products: ['extintor-pqs', 'extintor-co2', 'extintor-clase-k', 'extintor-agua'], source: 'https://amerex-fire.com/products/fire-extinguishers', reviewedAt },
  { slug: 'kidde', name: 'Kidde', aliases: [], categories: ['extintores'],
    summary: 'Extintores de uso comercial con referencias identificadas por modelo.',
    selection: 'Comparte el código de producto de la etiqueta. La capacidad de agente, el peso total y la clasificación son datos distintos que deben revisarse juntos.',
    products: ['extintor-pqs', 'extintor-vehicular'], source: 'https://www.kidde.com/products/commercial-fire-extinguishers', reviewedAt },
  { slug: 'badger', name: 'Badger', aliases: ['Badger Fire Protection'], categories: ['extintores', 'supresion-fija'],
    summary: 'Extintores industriales y comerciales, y sistemas de supresión para cocina.',
    selection: 'Especifica si necesitas un extintor, una unidad móvil o un componente de supresión. Para refacciones, incluye serie y modelo del equipo instalado.',
    products: ['extintor-pqs', 'extintor-movil-pqs', 'sistema-supresion-cocina-ul300'], source: 'https://www.badgerfire.com/products', reviewedAt },
  { slug: 'buckeye', name: 'Buckeye', aliases: ['Buckeye Fire Equipment'], categories: ['extintores'],
    summary: 'Extintores manuales y móviles, agentes de extinción y equipos de espuma.',
    selection: 'Señala el tipo de riesgo y la referencia requerida. Si buscas una unidad sobre ruedas, agrega los requisitos de movilidad y espacio de almacenamiento.',
    products: ['extintor-pqs', 'extintor-movil-pqs', 'extintor-co2'], source: 'https://buckeyef.com/', reviewedAt },
  { slug: 'ansul', name: 'ANSUL', aliases: [], categories: ['extintores'],
    summary: 'Extintores portátiles, unidades móviles y equipos para riesgos de cocina.',
    selection: 'Incluye la línea y el modelo de ANSUL que solicita el proyecto. Una sustitución requiere comparar el agente, la clasificación y la documentación del equipo.',
    products: ['extintor-pqs', 'extintor-movil-pqs', 'extintor-clase-k'], source: 'https://www.ansul.com/portable-fire-extinguishers-and-spill-control-products', reviewedAt },
  { slug: 'extinguimex', name: 'ExtinguiMex', aliases: ['Extingui Mex'], categories: ['extintores'],
    summary: 'Fabricación mexicana de extintores para integrar al equipamiento del inmueble.',
    selection: 'Envía el tipo de extintor, la capacidad y la cantidad requerida. Solicita la ficha y la documentación correspondiente al modelo que se cotice.',
    products: ['extintor-pqs'], source: 'https://extinguimex.com/Landing/Oferta_de_Extintor.html', reviewedAt },
  { slug: 'notifier', name: 'Notifier', aliases: ['Honeywell Notifier'], categories: ['deteccion-alarmas'],
    summary: 'Sistemas de detección, paneles y dispositivos para alarma de incendio.',
    selection: 'Para ampliar un sistema, envía el modelo del panel, protocolo del lazo y código del dispositivo. La marca por sí sola no acredita compatibilidad.',
    products: ['panel-alarma-direccionable', 'modulo-direccionable-monitor-y-control', 'estacion-manual-de-alarma'], source: honeywell, reviewedAt },
  { slug: 'fire-lite', name: 'Fire-Lite', aliases: ['Fire Lite', 'Firelite', 'Honeywell Fire Lite'], categories: ['deteccion-alarmas'],
    summary: 'Paneles de alarma y componentes de detección para sistemas contra incendio.',
    selection: 'Indica modelo del panel y cantidad de zonas o dispositivos del proyecto. Para una reposición, agrega el código exacto de la pieza existente.',
    products: ['panel-alarma-contra-incendio', 'panel-alarma-direccionable', 'modulo-direccionable-monitor-y-control'], source: honeywell, reviewedAt },
  { slug: 'silent-knight', name: 'Silent Knight', aliases: ['Honeywell Silent Knight'], categories: ['deteccion-alarmas'],
    summary: 'Soluciones de alarma de incendio para detección y notificación.',
    selection: 'Comparte el panel instalado y la función del componente: detectar, notificar o controlar. La cotización debe identificar la referencia y su compatibilidad.',
    products: ['panel-alarma-direccionable', 'sirena-estroboscopica'], source: honeywell, reviewedAt },
  { slug: 'system-sensor', name: 'System Sensor', aliases: ['Honeywell System Sensor'], categories: ['deteccion-alarmas'],
    summary: 'Dispositivos de detección y notificación para sistemas de alarma.',
    selection: 'Incluye el código del dispositivo y de la base, cuando corresponda. En notificación, indica montaje, alimentación y ambiente interior o exterior.',
    products: ['detector-humo-fotoelectrico', 'sirena-estroboscopica', 'detector-de-monoxido-de-carbono'], source: honeywell, reviewedAt },
  { slug: 'gamewell-fci', name: 'Gamewell-FCI', aliases: ['Gamewell FCI', 'Honeywell Gamewell'], categories: ['deteccion-alarmas'],
    summary: 'Sistemas de detección y alarma para protección de inmuebles.',
    selection: 'Documenta el sistema instalado antes de solicitar ampliaciones: panel, versión y referencias de los dispositivos. Envía esa información junto con el alcance del proyecto.',
    products: ['panel-alarma-direccionable', 'panel-de-voz-y-evacuacion'], source: honeywell, reviewedAt },
  { slug: 'xtralis', name: 'Xtralis', aliases: ['VESDA', 'Honeywell Xtralis'], categories: ['deteccion-alarmas'],
    summary: 'Detección especializada de humo para proyectos que requieren revisar la solución por aplicación.',
    selection: 'Para detección por aspiración, comparte planos, características del recinto y referencia solicitada. Incluye las necesidades de integración con el panel de incendio.',
    products: ['detector-por-aspiracion'], source: 'https://buildings.honeywell.com/us/en/brands/our-brands', reviewedAt },
  { slug: 'hochiki', name: 'Hochiki', aliases: ['Hochiki America'], categories: ['deteccion-alarmas'],
    summary: 'Equipos de alarma y dispositivos direccionables para detección de incendios.',
    selection: 'Identifica el protocolo y panel donde se conectará el equipo. Si es una instalación nueva, incluye el número de puntos y el tipo de inmueble.',
    products: ['detector-humo-fotoelectrico', 'detector-termico', 'panel-alarma-direccionable'], source: 'https://www.hochikiamerica.com/hochiki', reviewedAt },
  { slug: 'edwards', name: 'Edwards', aliases: ['EST', 'Edwards Fire Safety'], categories: ['deteccion-alarmas'],
    summary: 'Sistemas y componentes de alarma para detección y seguridad de edificios.',
    selection: 'Comparte la serie del sistema y la referencia de cada componente. Para reemplazos, adjunta la etiqueta; no basta con que el dispositivo tenga una apariencia similar.',
    products: ['panel-alarma-direccionable', 'modulo-direccionable-monitor-y-control'], source: 'https://www.edwardsfiresafety.com/products', reviewedAt },
  { slug: 'simplex', name: 'Simplex', aliases: [], categories: ['deteccion-alarmas'],
    summary: 'Soluciones de detección y sistemas de alarma de incendio.',
    selection: 'Envía la serie del panel y el modelo buscado. Indica si el alcance es suministro, sustitución o ampliación para revisar también la programación necesaria.',
    products: ['panel-alarma-direccionable', 'modulo-direccionable-monitor-y-control'], source: 'https://www.simplexfire.com/', reviewedAt },
  { slug: 'potter', name: 'Potter', aliases: ['Potter Electric', 'Potter Signal'], categories: ['deteccion-alarmas'],
    summary: 'Alarmas, módulos y dispositivos de supervisión de redes de rociadores.',
    selection: 'Distingue si necesitas un componente del panel o un dispositivo de supervisión de la red hidráulica. Envía modelo, alimentación y datos de la conexión.',
    products: ['panel-alarma-direccionable', 'modulo-direccionable-monitor-y-control', 'sirena-estroboscopica'], source: 'https://www.pottersignal.com/fire-system-products', reviewedAt },
  { slug: 'macurco', name: 'Macurco', aliases: ['Macurco Gas Detection', 'Aerionics'], categories: ['deteccion-alarmas'],
    summary: 'Detectores de gases, controladores y accesorios para monitoreo de ambientes.',
    selection: 'Especifica el gas a detectar, el modelo y el tipo de salida requerido. Verifica si la referencia sigue vigente o si el fabricante señala un reemplazo.',
    products: ['detector-de-gas', 'detector-de-monoxido-de-carbono'], source: 'https://macurco.com/shop/', reviewedAt },
  { slug: 'viking', name: 'Viking', aliases: ['Viking Group'], categories: ['supresion-fija'],
    summary: 'Rociadores, válvulas y sistemas de protección contra incendio.',
    selection: 'Para rociadores, envía el SIN o modelo, orientación, factor K y temperatura. Para válvulas, indica medida, conexión y función dentro del sistema.',
    products: ['rociadores-contra-incendio', 'valvulas-de-control-y-diluvio'], source: 'https://www.vikinggroupinc.com/products', reviewedAt },
  { slug: 'tyco', name: 'Tyco', aliases: ['Tyco Fire'], categories: ['supresion-fija'],
    summary: 'Rociadores, válvulas, accesorios y componentes de sistemas hidráulicos.',
    selection: 'Indica la referencia técnica y las condiciones que pide el proyecto. Para una sustitución, comparte el marcado del rociador o la placa de la válvula.',
    products: ['rociadores-contra-incendio', 'valvulas-de-control-y-diluvio'], source: 'https://www.tyco-fire.com/products-and-solutions', reviewedAt },
  { slug: 'victaulic', name: 'Victaulic', aliases: ['FireLock', 'VicFlex'], categories: ['supresion-fija', 'hidrantes-mangueras'],
    summary: 'Conexiones para tubería, válvulas y rociadores para protección contra incendio.',
    selection: 'Para conexiones, especifica estilo, diámetro y tubería. Los coples de tubería y los racores de manguera son componentes diferentes; identifica cuál requiere tu instalación.',
    products: ['valvulas-de-control-y-diluvio', 'rociadores-contra-incendio'], source: 'https://www.victaulic.com/fire-protection-products/', reviewedAt },
  { slug: 'msa', name: 'MSA Safety', aliases: ['MSA'], categories: ['equipo-bombero'],
    summary: 'Protección para bomberos, con equipos de respiración y líneas de indumentaria.',
    selection: 'Para un ERA, comparte plataforma, cilindro y configuración requerida. En refacciones, identifica el equipo completo para revisar compatibilidad y documentación.',
    products: ['equipo-respiracion-autonoma-era', 'casco-brigada-contra-incendio'], source: msa, reviewedAt },
  { slug: 'cairns', name: 'Cairns', aliases: ['MSA Cairns'], categories: ['equipo-bombero'],
    summary: 'Cascos de bombero de la línea MSA Cairns.',
    selection: 'Indica modelo de casco, talla o ajuste y accesorios necesarios. Para un visor o suspensión de reemplazo, envía la referencia del casco existente.',
    products: ['casco-brigada-contra-incendio'], source: msa, reviewedAt },
  { slug: 'globe', name: 'Globe', aliases: ['MSA Globe'], categories: ['equipo-bombero'],
    summary: 'Indumentaria y botas de bombero de la línea MSA Globe.',
    selection: 'Comparte uso previsto, tallas y configuración de la dotación. Esta ficha corresponde a indumentaria Globe de MSA, no a la línea de rociadores del mismo nombre.',
    products: ['conjunto-estructural-chaqueton-pantalon', 'botas-brigada-contra-incendio'], source: msa, reviewedAt },
  { slug: 'draeger', name: 'Dräger', aliases: ['Drager', 'Draeger'], categories: ['equipo-bombero', 'deteccion-alarmas'],
    summary: 'Protección respiratoria y detección de gases para respuesta a emergencias.',
    selection: 'En respiración, especifica plataforma y configuración; en detección, gases y aplicación. Adjunta el modelo para solicitar consumibles o reemplazos compatibles.',
    products: ['equipo-respiracion-autonoma-era', 'detector-de-gas'], source: 'https://www.draeger.com/es_mx/Safety/Firefighter-Equipment', reviewedAt },
  { slug: 'bullard', name: 'Bullard', aliases: [], categories: ['equipo-bombero'],
    summary: 'Cascos y equipos de imagen térmica para labores de bomberos.',
    selection: 'Indica el tipo de intervención y el modelo solicitado. Para accesorios de casco, comparte la referencia del equipo y la pieza que deseas sustituir.',
    products: ['casco-brigada-contra-incendio'], source: 'https://www.bullard.com/resources/training/', reviewedAt },
  { slug: 'tornatech', name: 'Tornatech', aliases: [], categories: ['supresion-fija'],
    summary: 'Controladores para bombas contra incendio eléctricas, diésel y jockey.',
    selection: 'Envía la placa del motor, tensión, potencia y tipo de arranque. El tablero se selecciona para el conjunto de bombeo; no es una bomba independiente.',
    products: ['bomba-contra-incendio-nfpa-20', 'bomba-jockey-presurizadora'], source: 'https://www.tornatech.com/products/', reviewedAt },
];

export const marcas = brandEntries.sort((a, b) => a.name.localeCompare(b.name, 'es-MX'));

export function normalizeBrandSearch(value: string): string {
  return value.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase().replace(/[-_]/g, ' ').trim();
}

export function filterBrands(brands: CatalogBrand[], query: string, category: string): CatalogBrand[] {
  const terms = normalizeBrandSearch(query).split(/\s+/).filter(Boolean);
  return brands.filter((brand) => {
    if (category && !brand.categories.some((item) => item === category)) return false;
    const text = normalizeBrandSearch([brand.name, ...brand.aliases, brand.summary].join(' '));
    return terms.every((term) => text.includes(term));
  });
}
