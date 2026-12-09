/**
 * Centralized Media Configuration for YYSEF NIGERIA LIMITED (yysef.ng / yysef.com.ng)
 *
 * Swap any URL in MEDIA_CATALOG below (or update the matching `media_assets` row in PostgreSQL)
 * to update hero banners, division showcases, machinery cards, and project visuals site-wide.
 */

export const MEDIA_CATALOG = {
  hero_main: {
    mediaType: 'image',
    url: '/src/assets/images/hero_industrial_operations_1796746724395.jpg',
    altText:
      'YYSEF Nigeria Limited integrated industrial operations, tanker fleet, heavy excavators, and port gantry cranes',
    sectionTag: 'hero',
    fallbackLabel: 'Integrated Industrial Operations',
  },
  about_facility: {
    mediaType: 'image',
    url: '/src/assets/images/division_construction_civil_1796746725724.jpg',
    altText: 'YYSEF Nigeria Limited structural engineering yard and civil construction operations',
    sectionTag: 'about',
    fallbackLabel: 'Engineering & Operations Hub',
  },
  division_oil_gas: {
    mediaType: 'image',
    url: '/src/assets/images/machinery_oil_tanker_1796799966563.jpg',
    altText: '45,000-litre stainless steel petroleum tanker truck staged for bulk AGO, PMS, and DPK haulage and distribution',
    sectionTag: 'divisions',
    fallbackLabel: 'Oil & Gas Haulage & Distribution',
  },
  division_logistics: {
    mediaType: 'image',
    url: '/src/assets/images/division_logistics_fleet_1796746725012.jpg',
    altText: 'Heavy flatbed and low-bed haulage fleet transporting structural steel along coastal corridor',
    sectionTag: 'divisions',
    fallbackLabel: 'Transportation & Fleet Haulage',
  },
  division_machinery: {
    mediaType: 'image',
    url: '/src/assets/images/division_heavy_machinery_1796746724960.jpg',
    altText: 'Hydraulic crawler excavator and motor grader performing earthworks on compacted laterite site',
    sectionTag: 'divisions',
    fallbackLabel: 'Heavy Machinery Rentals',
  },
  division_construction: {
    mediaType: 'image',
    url: '/src/assets/images/division_construction_civil_1796746725724.jpg',
    altText: 'Large-scale steel frame industrial warehouse and civil engineering concrete pier works',
    sectionTag: 'divisions',
    fallbackLabel: 'Construction & Infrastructure',
  },
  division_import_export: {
    mediaType: 'image',
    url: '/src/assets/images/division_import_export_1796746725517.jpg',
    altText: 'Deep-water container port terminal with gantry cranes and international cargo operations',
    sectionTag: 'divisions',
    fallbackLabel: 'Import & Export Clearing',
  },
  division_manufacturing: {
    mediaType: 'image',
    url: '/src/assets/images/division_manufacturing_1796799968594.jpg',
    altText: 'YYSEF industrial manufacturing floor producing plastic injection molds, steel iron rods, and corrugated roofing sheets',
    sectionTag: 'divisions',
    fallbackLabel: 'Manufacturing & Building Materials',
  },
  machinery_excavator: {
    mediaType: 'image',
    url: '/src/assets/images/division_heavy_machinery_1796746724960.jpg',
    altText: 'CAT 320D Hydraulic Crawler Excavator digging heavy laterite earthworks',
    sectionTag: 'machinery',
    fallbackLabel: 'CAT 320D Crawler Excavator',
    imgClass: 'media-focus-excavator',
  },
  machinery_bulldozer: {
    mediaType: 'image',
    url: '/src/assets/images/machinery_bulldozer_1796799967215.jpg',
    altText: 'Komatsu D155AX Heavy Crawler Bulldozer with front steel blade and rear ripper grading earth',
    sectionTag: 'machinery',
    fallbackLabel: 'Komatsu D155AX Bulldozer',
  },
  machinery_grader: {
    mediaType: 'image',
    url: '/src/assets/images/division_heavy_machinery_1796746724960.jpg',
    altText: 'CAT 140K Articulated Motor Grader leveling highway sub-base surface',
    sectionTag: 'machinery',
    fallbackLabel: 'CAT 140K Motor Grader',
    imgClass: 'media-focus-grader',
  },
  machinery_forklift: {
    mediaType: 'image',
    url: '/src/assets/images/machinery_forklift_1796799967128.jpg',
    altText: 'Hyster H360HD Heavy Duty Diesel Forklift lifting banded structural steel bundles',
    sectionTag: 'machinery',
    fallbackLabel: 'Hyster H360HD Forklift',
  },
  machinery_dump_truck: {
    mediaType: 'image',
    url: '/src/assets/images/machinery_dump_truck_1796799966489.jpg',
    altText: 'Sinotruk HOWO 30-Ton 10-Wheeler Tipping Dump Truck discharging laterite at quarry earthworks site',
    sectionTag: 'machinery',
    fallbackLabel: 'Sinotruk HOWO 30T Dump Truck',
  },
  machinery_oil_tanker: {
    mediaType: 'image',
    url: '/src/assets/images/machinery_oil_tanker_1796799966563.jpg',
    altText: '45,000-litre tri-axle stainless steel petroleum oil tanker semi-trailer truck',
    sectionTag: 'machinery',
    fallbackLabel: '45,000L Stainless Oil Tanker',
  },
  machinery_water_tanker: {
    mediaType: 'image',
    url: '/src/assets/images/machinery_water_tanker_1796799966926.jpg',
    altText: '20,000-litre heavy-duty civil site water tanker bowser truck spraying roadbed',
    sectionTag: 'machinery',
    fallbackLabel: '20,000L Civil Water Tanker',
  },
  machinery_flatbed: {
    mediaType: 'image',
    url: '/src/assets/images/division_logistics_fleet_1796746725012.jpg',
    altText: 'Scania 40ft Tri-Axle Heavy Flatbed Trailer hauling structural steel girders',
    sectionTag: 'machinery',
    fallbackLabel: 'Scania 40ft Flatbed Trailer',
  },
  project_oil_depot: {
    mediaType: 'image',
    url: '/src/assets/images/division_oil_gas_1796746724780.jpg',
    altText: 'Bulk AGO loading at licensed partner depot gantry and metered petroleum tanker distribution',
    sectionTag: 'projects',
    fallbackLabel: 'Downstream Energy Distribution',
  },
  project_highway_haulage: {
    mediaType: 'image',
    url: '/src/assets/images/division_logistics_fleet_1796746725012.jpg',
    altText: 'Interstate heavy haulage corridor convoy moving industrial plant equipment',
    sectionTag: 'projects',
    fallbackLabel: 'Interstate Logistics Project',
  },
  project_warehouse: {
    mediaType: 'image',
    url: '/src/assets/images/division_construction_civil_1796746725724.jpg',
    altText: 'Turnkey structural steel logistics warehouse and reinforced apron construction',
    sectionTag: 'projects',
    fallbackLabel: 'Infrastructure Construction Project',
  },
  project_port_terminal: {
    mediaType: 'image',
    url: '/src/assets/images/division_import_export_1796746725517.jpg',
    altText: 'Customs clearing and bulk export freight forwarding operations at maritime quay',
    sectionTag: 'projects',
    fallbackLabel: 'Import & Export Operations',
  },
  project_manufacturing: {
    mediaType: 'image',
    url: '/src/assets/images/division_manufacturing_1796799968594.jpg',
    altText: 'Plastic injection molding line, iron rebar rods, and galvanized roofing sheet manufacturing plant',
    sectionTag: 'projects',
    fallbackLabel: 'Manufacturing & Materials Supply',
  },
};

const runtimeOverrides = new Map();

/**
 * Merges database media_assets overrides (fetched from /api/media) into the runtime catalog.
 */
export function registerRemoteMediaAssets(items = []) {
  if (!Array.isArray(items)) return;
  for (const item of items) {
    if (item && item.media_key && item.url) {
      const localDefault = MEDIA_CATALOG[item.media_key];
      runtimeOverrides.set(item.media_key, {
        mediaType: item.media_type === 'video' ? 'video' : 'image',
        url: item.url,
        altText: item.alt_text || localDefault?.altText || 'YYSEF industrial asset',
        sectionTag: item.section_tag || 'general',
        fallbackLabel: localDefault?.fallbackLabel || 'YYSEF Operations',
        imgClass: localDefault?.imgClass || '',
      });
    }
  }
}

/**
 * Resolves a semantic media_key to its active asset configuration with safe fallback.
 */
export function resolveMedia(mediaKey) {
  if (runtimeOverrides.has(mediaKey)) {
    return runtimeOverrides.get(mediaKey);
  }
  if (MEDIA_CATALOG[mediaKey]) {
    return MEDIA_CATALOG[mediaKey];
  }
  return {
    mediaType: 'image',
    url: MEDIA_CATALOG.hero_main.url,
    altText: 'YYSEF NIGERIA LIMITED industrial operations',
    sectionTag: 'general',
    fallbackLabel: 'YYSEF NIGERIA LIMITED',
    imgClass: '',
  };
}

/**
 * Hydrates any static DOM element carrying data-media-key with the resolved asset.
 */
export function hydrateMediaElements(root = document) {
  const nodes = root.querySelectorAll('[data-media-key]');
  nodes.forEach((el) => {
    const key = el.getAttribute('data-media-key');
    const asset = resolveMedia(key);
    if (el.tagName === 'IMG') {
      el.setAttribute('src', asset.url);
      el.setAttribute('alt', asset.altText);
      el.setAttribute('referrerpolicy', 'no-referrer');
      if (asset.imgClass) {
        el.classList.add(asset.imgClass);
      }
      el.onerror = () => {
        const wrapper = el.parentElement;
        if (wrapper) {
          wrapper.classList.add('media-fallback-active');
          wrapper.setAttribute('data-fallback-label', asset.fallbackLabel);
        }
        el.style.display = 'none';
      };
    }
  });
}
