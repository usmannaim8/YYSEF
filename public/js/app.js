import { hydrateMediaElements, registerRemoteMediaAssets, resolveMedia } from './mediaConfig.js';

const NIGERIAN_STATES = [
  'Abia', 'Adamawa', 'Akwa Ibom', 'Anambra', 'Bauchi', 'Bayelsa', 'Benue',
  'Borno', 'Cross River', 'Delta', 'Ebonyi', 'Edo', 'Ekiti', 'Enugu',
  'FCT Abuja', 'Gombe', 'Imo', 'Jigawa', 'Kaduna', 'Kano', 'Katsina',
  'Kebbi', 'Kogi', 'Kwara', 'Lagos', 'Nasarawa', 'Niger', 'Ogun', 'Ondo',
  'Osun', 'Oyo', 'Plateau', 'Rivers', 'Sokoto', 'Taraba', 'Yobe', 'Zamfara',
];

const DIVISIONS_DATA = [
  {
    id: 'Oil & Gas',
    index: '01',
    shortName: 'Oil & Gas',
    mediaKey: 'division_oil_gas',
    heading: 'Oil & Gas Haulage, Bulk Distribution & Product Sales',
    summary:
      'Direct commercial procurement, bulk trading/sales, and dedicated tanker haulage of AGO (diesel), PMS, and DPK sourced from licensed partner refineries and third-party depots nationwide (we do not own or operate a refinery or depot).',
    services: [
      'Bulk AGO (Diesel), PMS & DPK sales and commercial off-take',
      'Partner-depot loading & nationwide stainless tanker haulage (33,000L – 45,000L)',
      'Door-to-site metered distribution for industrial plants & construction camps',
      'Pipeline corridor logistics support & calibrated delivery manifests',
    ],
    standards: [
      'NUPRC / NMDPRA haulage & product trading alignment',
      'GPS-monitored tanker seals and metered volume verification',
      'Serving IPPs, factories, telecom sites & commercial fleets (non-depot operator)',
    ],
  },
  {
    id: 'Transportation & Logistics',
    index: '02',
    shortName: 'Transportation & Logistics',
    mediaKey: 'division_logistics',
    heading: 'Interstate Haulage & Heavy Fleet Operations',
    summary:
      'Engineered road freight connecting Apapa, Tin Can, Lekki Deep Sea Port, and Onne terminals to inland industrial parks and project sites nationwide.',
    services: [
      '40ft flatbed, multi-axle low-bed, container & tanker haulage',
      'Out-of-gauge heavy machinery and structural steel mobilization',
      'Dedicated port-to-warehouse contract shuttle corridors',
      'Real-time GPS tracking, convoy escort & waybill reconciliation',
    ],
    standards: [
      'Preventive maintenance intervals & pre-trip safety checklists',
      'FRSC-compliant axle load balancing & goods-in-transit cover',
      'Serving FMCG distributors, EPC contractors & industrial mills',
    ],
  },
  {
    id: 'Heavy Machinery Rentals',
    index: '03',
    shortName: 'Heavy Machinery Rentals',
    mediaKey: 'division_machinery',
    heading: 'Heavy Plant, Earthmoving & Commercial Fleet Leasing',
    summary:
      'Flexible daily, weekly, and monthly leasing across hydraulic excavators, crawler bulldozers, motor graders, heavy forklifts, tipper dump trucks, oil tankers, water tankers, and 40ft flatbeds.',
    services: [
      'Excavators, bulldozers, motor graders & heavy industrial forklifts',
      '30T quarry dump trucks, 45,000L oil tankers, 20,000L water bowsers & 40ft flatbeds',
      'Wet lease with certified operators or dry lease options',
      'On-site field mechanics & rapid nationwide mobilization',
    ],
    standards: [
      'Preventive fleet servicing & certified operator safety records',
      'Transparent Naira (NGN) daily, weekly & monthly rate tiers',
      'Serving civil contractors, quarries, energy projects & logistics hubs',
    ],
  },
  {
    id: 'Construction & Infrastructure',
    index: '04',
    shortName: 'Construction & Infrastructure',
    mediaKey: 'division_construction',
    heading: 'Civil Engineering, Industrial Warehouses & Turnkey Builds',
    summary:
      'Full-scope civil works, asphaltic road construction, stormwater drainage, structural steel industrial warehouses, commercial complexes, and residential estate developments.',
    services: [
      'Civil earthworks, highway sub-base, asphaltic roads & drainage',
      'Pre-engineered & structural steel industrial warehouses',
      'Reinforced concrete commercial annexes & residential estates',
      'Site surveying, geotechnical testing & complete MEP integration',
    ],
    standards: [
      'COREN-aligned engineering supervision & QA/QC material testing',
      'Milestone-driven project controls & zero-LTI site protocols',
      'Serving institutional developers, industrial parks & public agencies',
    ],
  },
  {
    id: 'Import & Export',
    index: '05',
    shortName: 'Import & Export',
    mediaKey: 'division_import_export',
    heading: 'Customs Clearing, Freight Forwarding & Trade Facilitation',
    summary:
      'End-to-end maritime & air freight clearance, industrial equipment sourcing, and compliant export aggregation for Nigerian agro-commodities and solid minerals.',
    services: [
      'Form M, PAAR, SONCAP & Nigerian Customs clearing at major ports',
      'International industrial machinery, spares & raw material sourcing',
      'Agro-commodities (sesame, cashew, cocoa) & solid minerals export',
      'SGS/pre-shipment inspection, container stuffing & export docs',
    ],
    standards: [
      'NEPC exporter readiness & transparent port demurrage control',
      'Single-desk coordination from port quay to final inland site',
      'Serving manufacturers, agro-exporters & procurement agencies',
    ],
  },
  {
    id: 'Manufacturing',
    index: '06',
    shortName: 'Manufacturing',
    mediaKey: 'division_manufacturing',
    heading: 'Industrial Manufacturing: Plastic Molds & Building Materials',
    summary:
      'Local production and bulk wholesale supply spanning precision plastic injection molds and molded industrial plastics through to high-tensile steel iron rods (rebar), roofing sheets, and core building materials.',
    services: [
      'Custom precision plastic injection molds, industrial crates & polymer housings',
      'High-tensile ribbed steel iron rods (10mm – 25mm TMT rebar)',
      'Long-span aluminum, galvanized & stone-coated roofing sheets',
      'Structural steel purlins, binding wire & commercial building materials',
    ],
    standards: [
      'SON / NIS quality compliance across tensile & dimensional tolerances',
      'Custom OEM mold fabrication and wholesale contractor dispatch',
      'Serving civil builders, real-estate developers & industrial packers',
    ],
  },
];

const FALLBACK_MACHINERY = [
  {
    id: 1,
    name: 'CAT 320D Hydraulic Crawler Excavator',
    category: 'Excavators',
    tonnage: 21.5,
    daily_rate_ngn: 420000,
    weekly_rate_ngn: 2650000,
    monthly_rate_ngn: 9600000,
    operator_available: true,
    status: 'Available',
    media_key: 'machinery_excavator',
    specs_summary: '1.2 m3 GP bucket · 148 HP diesel · 6.7m max dig depth · GPS fleet telematics',
  },
  {
    id: 2,
    name: 'Komatsu D155AX Heavy Crawler Bulldozer',
    category: 'Bulldozers',
    tonnage: 28.4,
    daily_rate_ngn: 540000,
    weekly_rate_ngn: 3400000,
    monthly_rate_ngn: 12400000,
    operator_available: true,
    status: 'Available',
    media_key: 'machinery_bulldozer',
    specs_summary: 'Semi-U dozer blade & multi-shank ripper · 354 HP · Heavy bush clearing & bulk earthmoving',
  },
  {
    id: 3,
    name: 'CAT 140K Articulated Motor Grader',
    category: 'Graders',
    tonnage: 17.5,
    daily_rate_ngn: 390000,
    weekly_rate_ngn: 2450000,
    monthly_rate_ngn: 8900000,
    operator_available: true,
    status: 'Available',
    media_key: 'machinery_grader',
    specs_summary: '14 ft moldboard · 190 HP · Precision slope control for federal & state roadworks',
  },
  {
    id: 4,
    name: 'Hyster H360HD Heavy Duty Forklift',
    category: 'Forklifts',
    tonnage: 16.0,
    daily_rate_ngn: 260000,
    weekly_rate_ngn: 1600000,
    monthly_rate_ngn: 5800000,
    operator_available: true,
    status: 'Available',
    media_key: 'machinery_forklift',
    specs_summary: '16-ton steel coil & container handling · Side-shift carriage · Port & mill yard compliant',
  },
  {
    id: 5,
    name: 'Sinotruk HOWO 30T 10-Wheeler Dump Truck',
    category: 'Dump Trucks',
    tonnage: 30.0,
    daily_rate_ngn: 310000,
    weekly_rate_ngn: 1950000,
    monthly_rate_ngn: 7200000,
    operator_available: true,
    status: 'Available',
    media_key: 'machinery_dump_truck',
    specs_summary: '20 m3 U-shaped quarry tipper body · 371 HP · Hydraulic lift ram for granite, sand & laterite haulage',
  },
  {
    id: 6,
    name: '45,000L Tri-Axle Stainless Oil Tanker',
    category: 'Oil Tankers',
    tonnage: 40.0,
    daily_rate_ngn: 480000,
    weekly_rate_ngn: 2950000,
    monthly_rate_ngn: 10800000,
    operator_available: true,
    status: 'Available',
    media_key: 'machinery_oil_tanker',
    specs_summary: '45,000L 4-compartment insulated barrel · Calibrated flow meter · GPS security seals for AGO/PMS haulage',
  },
  {
    id: 7,
    name: '20,000L Civil Site Water Tanker (Bowser)',
    category: 'Water Tankers',
    tonnage: 20.0,
    daily_rate_ngn: 240000,
    weekly_rate_ngn: 1500000,
    monthly_rate_ngn: 5400000,
    operator_available: true,
    status: 'Available',
    media_key: 'machinery_water_tanker',
    specs_summary: '20,000L epoxy-lined tank · Pressurized rear spray bar & suction pump for road compaction & dust control',
  },
  {
    id: 8,
    name: 'Scania 40ft Tri-Axle Heavy Flatbed Trailer',
    category: 'Flatbeds',
    tonnage: 42.0,
    daily_rate_ngn: 360000,
    weekly_rate_ngn: 2250000,
    monthly_rate_ngn: 8200000,
    operator_available: true,
    status: 'Available',
    media_key: 'machinery_flatbed',
    specs_summary: '12.5m heavy steel deck · Twist-locks for 20ft/40ft containers · Heavy lashing points for rebar & girders',
  },
];

const FALLBACK_PROJECTS = [
  {
    id: 1,
    title: 'Apapa-Ibafo Bulk AGO Sales & Tanker Distribution',
    division: 'Oil & Gas',
    category: 'Oil & Gas',
    location_state: 'Lagos',
    status: 'Completed',
    year_completed: '2025',
    client_type: 'Industrial Power & Manufacturing Client',
    summary:
      'Sourced 1.8M litres/month of AGO from licensed partner terminals, executing metered bulk fuel sales and 45,000L stainless tanker delivery with zero HSE incidents.',
    media_key: 'project_oil_depot',
  },
  {
    id: 2,
    title: 'Bonny-Port Harcourt Industrial Pipeline Corridor Support',
    division: 'Oil & Gas',
    category: 'Oil & Gas',
    location_state: 'Rivers',
    status: 'Ongoing',
    year_completed: '2026',
    client_type: 'EPC Subcontractor',
    summary:
      'Delivering third-party sourced diesel supply, tanker haulage, and trenching equipment support along a 38 km midstream flowline corridor.',
    media_key: 'project_oil_depot',
  },
  {
    id: 3,
    title: 'Sagamu-Ore-Benin Steel Girder Heavy Haulage Program',
    division: 'Transportation & Logistics',
    category: 'Logistics',
    location_state: 'Ogun',
    status: 'Completed',
    year_completed: '2025',
    client_type: 'Infrastructure Consortium',
    summary:
      'Mobilized 18 multi-axle low-bed and 40ft flatbed trailers under GPS convoy tracking to move 4,200 MT of fabricated bridge steel on schedule.',
    media_key: 'project_highway_haulage',
  },
  {
    id: 4,
    title: 'Lekki Free Zone Bonded Equipment Transit Corridor',
    division: 'Transportation & Logistics',
    category: 'Logistics',
    location_state: 'Lagos',
    status: 'Ongoing',
    year_completed: '2026',
    client_type: 'Industrial Manufacturer',
    summary:
      'Dedicated port-to-plant containerized and out-of-gauge haulage service averaging 98.4% on-time gate arrival across 140 monthly trips.',
    media_key: 'project_highway_haulage',
  },
  {
    id: 5,
    title: '14,000 sqm Grade-A Logistics Warehouse & Concrete Apron',
    division: 'Construction & Infrastructure',
    category: 'Construction',
    location_state: 'Ogun',
    status: 'Completed',
    year_completed: '2024',
    client_type: 'FMCG Distribution Group',
    summary:
      'Design-build structural steel portal warehouse, 350mm fiber-reinforced heavy-duty yard slab, stormwater drainage, and 12 loading dock levelers.',
    media_key: 'project_warehouse',
  },
  {
    id: 6,
    title: 'Garki Commercial Annex & Perimeter Civil Works',
    division: 'Construction & Infrastructure',
    category: 'Construction',
    location_state: 'FCT Abuja',
    status: 'Ongoing',
    year_completed: '2026',
    client_type: 'Institutional Developer',
    summary:
      'Turnkey 5-storey reinforced concrete commercial office structure, MEP rough-in, asphalt access road, and solar-hybrid utility substation.',
    media_key: 'project_warehouse',
  },
  {
    id: 7,
    title: 'Tin Can Island Heavy Plant Customs Clearance & Delivery',
    division: 'Import & Export',
    category: 'Import & Export',
    location_state: 'Lagos',
    status: 'Completed',
    year_completed: '2025',
    client_type: 'Agro-Processing Plant',
    summary:
      'Managed Form M documentation, SONCAP verification, PAAR customs release, and final-mile flatbed delivery for 14 milling line containers in 9 days.',
    media_key: 'project_port_terminal',
  },
  {
    id: 8,
    title: 'Kano-Lagos Solid Minerals & Sesame Export Aggregation',
    division: 'Import & Export',
    category: 'Import & Export',
    location_state: 'Kano',
    status: 'Ongoing',
    year_completed: '2026',
    client_type: 'Commodity Export Syndicate',
    summary:
      'Coordinating NEPC-compliant export documentation, SGS pre-shipment inspection, stuffing, and port forwarding for 60 TEUs quarterly.',
    media_key: 'project_port_terminal',
  },
  {
    id: 9,
    title: 'Industrial Plastic Injection Molds & Heavy Crate Production',
    division: 'Manufacturing',
    category: 'Manufacturing',
    location_state: 'Ogun',
    status: 'Completed',
    year_completed: '2025',
    client_type: 'Beverage & Logistics Operators',
    summary:
      'Manufactured custom precision HDPE steel injection molds and delivered 48,000 high-impact industrial crates and molded utility casings.',
    media_key: 'project_manufacturing',
  },
  {
    id: 10,
    title: 'High-Tensile Iron Rods (Rebar) & Galvanized Roofing Supply',
    division: 'Manufacturing',
    category: 'Manufacturing',
    location_state: 'Lagos',
    status: 'Ongoing',
    year_completed: '2026',
    client_type: 'Civil & Estate Developers',
    summary:
      'Continuous fabrication and wholesale supply of SON-compliant 12mm–25mm TMT iron rods, long-span corrugated roofing sheets, and steel purlins.',
    media_key: 'project_manufacturing',
  },
];

const state = {
  activeDivision: DIVISIONS_DATA[0].id,
  machineryFilter: {
    category: 'All',
    tonnageRange: 'all',
    operatorOnly: false,
  },
  projectFilter: {
    category: 'All',
    status: 'All',
  },
  rfqDivision: 'Heavy Machinery Rentals',
  rfqPrefill: {},
};

function escapeHtml(value) {
  return String(value ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

function formatNaira(amount) {
  return `₦${Number(amount || 0).toLocaleString('en-NG')}`;
}

function renderMediaImg(mediaKey, className = '') {
  const asset = resolveMedia(mediaKey);
  const combinedClass = [className, asset.imgClass].filter(Boolean).join(' ');
  return `
    <img
      src="${escapeHtml(asset.url)}"
      alt="${escapeHtml(asset.altText)}"
      class="${escapeHtml(combinedClass)}"
      referrerpolicy="no-referrer"
      loading="lazy"
      data-media-key="${escapeHtml(mediaKey)}"
    />
  `;
}

/* ============================================================================
   MOBILE NAVIGATION
   ============================================================================ */
function setupMobileMenu() {
  const toggle = document.getElementById('mobile-menu-toggle');
  const mobileNav = document.getElementById('mobile-nav');
  if (!toggle || !mobileNav) return;

  toggle.addEventListener('click', () => {
    const isExpanded = toggle.getAttribute('aria-expanded') === 'true';
    toggle.setAttribute('aria-expanded', String(!isExpanded));
    mobileNav.hidden = isExpanded;
  });

  mobileNav.querySelectorAll('a').forEach((link) => {
    link.addEventListener('click', () => {
      toggle.setAttribute('aria-expanded', 'false');
      mobileNav.hidden = true;
    });
  });
}

/* ============================================================================
   DIVISIONS SHOWCASE
   ============================================================================ */
function selectDivision(divisionId, { scrollToPanel = true } = {}) {
  const validDivision = DIVISIONS_DATA.find((d) => d.id === divisionId);
  if (!validDivision) return;

  state.activeDivision = validDivision.id;
  renderDivisionTabs();
  renderDivisionDetail();

  if (scrollToPanel) {
    const panel = document.getElementById('division-detail-panel');
    if (panel) {
      const prefersReduced =
        typeof window !== 'undefined' &&
        window.matchMedia &&
        window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      panel.scrollIntoView({
        behavior: prefersReduced ? 'auto' : 'smooth',
        block: 'start',
      });
    }
  }
}

function renderDivisionTabs() {
  const container = document.getElementById('division-tabs');
  if (!container) return;

  if (!container.children.length) {
    container.innerHTML = DIVISIONS_DATA.map((div) => {
      const selected = div.id === state.activeDivision;
      return `
        <button
          type="button"
          role="tab"
          id="division-tab-${escapeHtml(div.index)}"
          aria-controls="division-detail-panel"
          class="division-tab-btn"
          aria-selected="${selected ? 'true' : 'false'}"
          data-division-id="${escapeHtml(div.id)}"
        >
          <span class="division-tab-num tabular-nums">${escapeHtml(div.index)}</span>
          <span class="division-tab-name">${escapeHtml(div.shortName)}</span>
        </button>
      `;
    }).join('');

    container.querySelectorAll('.division-tab-btn').forEach((btn) => {
      btn.addEventListener('click', () => {
        selectDivision(btn.getAttribute('data-division-id'), { scrollToPanel: true });
      });
    });
  } else {
    container.querySelectorAll('.division-tab-btn').forEach((btn) => {
      const selected = btn.getAttribute('data-division-id') === state.activeDivision;
      btn.setAttribute('aria-selected', selected ? 'true' : 'false');
    });
  }
}

function renderDivisionDetail() {
  const panel = document.getElementById('division-detail-panel');
  if (!panel) return;
  const div = DIVISIONS_DATA.find((d) => d.id === state.activeDivision) || DIVISIONS_DATA[0];
  panel.setAttribute('aria-labelledby', `division-tab-${div.index}`);

  panel.innerHTML = `
    <div class="division-media-wrap">
      ${renderMediaImg(div.mediaKey, 'division-media-img').replace('loading="lazy"', 'loading="eager"')}
    </div>
    <div class="division-info-wrap">
      <div>
        <p class="division-index-line">Division ${escapeHtml(div.index)} · ${escapeHtml(div.shortName)}</p>
        <h3 class="division-heading">${escapeHtml(div.heading)}</h3>
        <p class="division-summary">${escapeHtml(div.summary)}</p>

        <div class="division-columns">
          <div>
            <h4 class="division-subhead">Scope of Services</h4>
            <ul class="division-list">
              ${div.services.map((s) => `<li>${escapeHtml(s)}</li>`).join('')}
            </ul>
          </div>
          <div>
            <h4 class="division-subhead">Operational Standards &amp; Clients</h4>
            <ul class="division-list">
              ${div.standards.map((s) => `<li>${escapeHtml(s)}</li>`).join('')}
            </ul>
          </div>
        </div>
      </div>

      <div class="division-actions">
        <button type="button" class="btn btn-primary" data-quote-division="${escapeHtml(div.id)}">
          Request Quote for ${escapeHtml(div.shortName)}
        </button>
        <a href="/assets/corporate-profile.pdf" download class="btn btn-outline-dark">
          Download Corporate Profile (PDF)
        </a>
      </div>
    </div>
  `;

  hydrateMediaElements(panel);

  const quoteBtn = panel.querySelector('[data-quote-division]');
  if (quoteBtn) {
    quoteBtn.addEventListener('click', () => {
      preselectRfqDivision(div.id);
    });
  }
}

/* ============================================================================
   HEAVY MACHINERY CATALOG
   ============================================================================ */
function renderMachineryFilterButtons() {
  const container = document.getElementById('machinery-category-filters');
  if (!container) return;
  const categories = [
    'All',
    'Excavators',
    'Bulldozers',
    'Graders',
    'Forklifts',
    'Dump Trucks',
    'Oil Tankers',
    'Water Tankers',
    'Flatbeds',
  ];

  container.innerHTML = categories
    .map(
      (cat) => `
      <button
        type="button"
        class="filter-btn ${state.machineryFilter.category === cat ? 'is-active' : ''}"
        data-machinery-cat="${escapeHtml(cat)}"
      >
        ${escapeHtml(cat)}
      </button>
    `
    )
    .join('');

  container.querySelectorAll('[data-machinery-cat]').forEach((btn) => {
    btn.addEventListener('click', () => {
      state.machineryFilter.category = btn.getAttribute('data-machinery-cat');
      renderMachineryFilterButtons();
      void loadAndRenderMachinery();
    });
  });
}

function setupMachineryControls() {
  renderMachineryFilterButtons();

  const tonnageSelect = document.getElementById('tonnage-filter');
  const operatorCheckbox = document.getElementById('operator-only-filter');
  const resetBtn = document.getElementById('machinery-reset-btn');

  if (tonnageSelect) {
    tonnageSelect.addEventListener('change', (e) => {
      state.machineryFilter.tonnageRange = e.target.value;
      void loadAndRenderMachinery();
    });
  }

  if (operatorCheckbox) {
    operatorCheckbox.addEventListener('change', (e) => {
      state.machineryFilter.operatorOnly = e.target.checked;
      void loadAndRenderMachinery();
    });
  }

  if (resetBtn) {
    resetBtn.addEventListener('click', () => {
      state.machineryFilter = { category: 'All', tonnageRange: 'all', operatorOnly: false };
      if (tonnageSelect) tonnageSelect.value = 'all';
      if (operatorCheckbox) operatorCheckbox.checked = false;
      renderMachineryFilterButtons();
      void loadAndRenderMachinery();
    });
  }
}

function filterLocalMachinery(items) {
  return items.filter((item) => {
    const { category, tonnageRange, operatorOnly } = state.machineryFilter;
    if (category !== 'All' && item.category !== category) return false;
    const tons = Number(item.tonnage);
    if (tonnageRange === 'under-20' && tons >= 20) return false;
    if (tonnageRange === '20-35' && (tons < 20 || tons > 35.99)) return false;
    if (tonnageRange === 'over-35' && tons <= 35.99) return false;
    if (operatorOnly && !item.operator_available) return false;
    return true;
  });
}

async function loadAndRenderMachinery() {
  const grid = document.getElementById('machinery-grid');
  const countLabel = document.getElementById('machinery-count-label');
  const resetBtn = document.getElementById('machinery-reset-btn');
  if (!grid || !countLabel) return;

  const hasActiveFilter =
    state.machineryFilter.category !== 'All' ||
    state.machineryFilter.tonnageRange !== 'all' ||
    state.machineryFilter.operatorOnly;
  if (resetBtn) resetBtn.hidden = !hasActiveFilter;

  const params = new URLSearchParams();
  if (state.machineryFilter.category !== 'All') {
    params.set('category', state.machineryFilter.category);
  }
  if (state.machineryFilter.tonnageRange !== 'all') {
    params.set('tonnageRange', state.machineryFilter.tonnageRange);
  }
  if (state.machineryFilter.operatorOnly) {
    params.set('operatorAvailable', 'true');
  }

  let items = [];
  try {
    const res = await fetch(`/api/machinery?${params.toString()}`);
    if (!res.ok) throw new Error('API request failed');
    const data = await res.json();
    items = Array.isArray(data.items) ? data.items : [];
  } catch {
    items = filterLocalMachinery(FALLBACK_MACHINERY);
  }

  countLabel.textContent = `Showing ${items.length} ${items.length === 1 ? 'unit' : 'units'}`;

  if (items.length === 0) {
    grid.innerHTML = `
      <div class="empty-state-box">
        <h3>No machinery or fleet units match these filters</h3>
        <p>Adjust your category, tonnage range, or operator preference to view available equipment.</p>
      </div>
    `;
    return;
  }

  grid.innerHTML = items
    .map((item) => {
      const statusClass = item.status === 'Available' ? 'status-text-available' : 'status-text-deployed';
      const operatorLabel = item.operator_available
        ? 'With or without certified operator'
        : 'Dry lease (without operator)';
      return `
        <article class="catalog-card">
          <div class="card-media-box">
            ${renderMediaImg(item.media_key)}
          </div>
          <div class="card-body">
            <div class="card-meta-line">
              <span>${escapeHtml(item.category)}</span>
              <span aria-hidden="true">·</span>
              <span class="tabular-nums">${escapeHtml(item.tonnage)} Tons</span>
              <span aria-hidden="true">·</span>
              <span class="${statusClass}">${escapeHtml(item.status)}</span>
            </div>

            <h3 class="card-title">${escapeHtml(item.name)}</h3>
            <p class="card-summary">${escapeHtml(item.specs_summary)}</p>

            <div class="rate-table" aria-label="Rental duration tiers">
              <div>
                <span class="rate-cell-label">Daily Rate</span>
                <span class="rate-cell-val tabular-nums">${escapeHtml(formatNaira(item.daily_rate_ngn))}</span>
              </div>
              <div>
                <span class="rate-cell-label">Weekly Rate</span>
                <span class="rate-cell-val tabular-nums">${escapeHtml(formatNaira(item.weekly_rate_ngn))}</span>
              </div>
              <div>
                <span class="rate-cell-label">Monthly Rate</span>
                <span class="rate-cell-val tabular-nums">${escapeHtml(formatNaira(item.monthly_rate_ngn))}</span>
              </div>
            </div>

            <div class="card-footer-row">
              <span class="operator-note">${escapeHtml(operatorLabel)}</span>
              <button
                type="button"
                class="btn btn-primary btn-sm"
                data-quote-machine="${escapeHtml(item.name)}"
                data-quote-tonnage="${escapeHtml(item.tonnage)} Tons"
                data-quote-operator="${item.operator_available ? 'With Certified Operator' : 'Without Operator (Dry Lease)'}"
              >
                Quote This Unit
              </button>
            </div>
          </div>
        </article>
      `;
    })
    .join('');

  hydrateMediaElements(grid);

  grid.querySelectorAll('[data-quote-machine]').forEach((btn) => {
    btn.addEventListener('click', () => {
      preselectRfqDivision('Heavy Machinery Rentals', {
        machineType: btn.getAttribute('data-quote-machine'),
        tonnageCapacity: btn.getAttribute('data-quote-tonnage'),
        operatorPreference: btn.getAttribute('data-quote-operator'),
      });
    });
  });
}

/* ============================================================================
   PROJECTS PORTFOLIO
   ============================================================================ */
function renderProjectFilterButtons() {
  const catContainer = document.getElementById('project-category-filters');
  const statusContainer = document.getElementById('project-status-filters');
  if (catContainer) {
    const categories = ['All', 'Construction', 'Oil & Gas', 'Logistics', 'Import & Export', 'Manufacturing'];
    catContainer.innerHTML = categories
      .map(
        (cat) => `
        <button
          type="button"
          class="filter-btn ${state.projectFilter.category === cat ? 'is-active' : ''}"
          data-project-cat="${escapeHtml(cat)}"
        >
          ${escapeHtml(cat)}
        </button>
      `
      )
      .join('');

    catContainer.querySelectorAll('[data-project-cat]').forEach((btn) => {
      btn.addEventListener('click', () => {
        state.projectFilter.category = btn.getAttribute('data-project-cat');
        renderProjectFilterButtons();
        void loadAndRenderProjects();
      });
    });
  }

  if (statusContainer) {
    const statuses = ['All', 'Completed', 'Ongoing'];
    statusContainer.innerHTML = statuses
      .map(
        (st) => `
        <button
          type="button"
          class="filter-btn ${state.projectFilter.status === st ? 'is-active' : ''}"
          data-project-status="${escapeHtml(st)}"
        >
          ${escapeHtml(st)}
        </button>
      `
      )
      .join('');

    statusContainer.querySelectorAll('[data-project-status]').forEach((btn) => {
      btn.addEventListener('click', () => {
        state.projectFilter.status = btn.getAttribute('data-project-status');
        renderProjectFilterButtons();
        void loadAndRenderProjects();
      });
    });
  }
}

async function loadAndRenderProjects() {
  const grid = document.getElementById('projects-grid');
  const countLabel = document.getElementById('projects-count-label');
  if (!grid || !countLabel) return;

  const params = new URLSearchParams();
  if (state.projectFilter.category !== 'All') {
    params.set('category', state.projectFilter.category);
  }
  if (state.projectFilter.status !== 'All') {
    params.set('status', state.projectFilter.status);
  }

  let items = [];
  try {
    const res = await fetch(`/api/projects?${params.toString()}`);
    if (!res.ok) throw new Error('API request failed');
    const data = await res.json();
    items = Array.isArray(data.items) ? data.items : [];
  } catch {
    items = FALLBACK_PROJECTS.filter((p) => {
      if (state.projectFilter.category !== 'All' && p.category !== state.projectFilter.category) return false;
      if (state.projectFilter.status !== 'All' && p.status !== state.projectFilter.status) return false;
      return true;
    });
  }

  countLabel.textContent = `Showing ${items.length} ${items.length === 1 ? 'project' : 'projects'}`;

  if (items.length === 0) {
    grid.innerHTML = `
      <div class="empty-state-box">
        <h3>No projects match the selected filters</h3>
        <p>Select "All" under category or status to view our full portfolio.</p>
      </div>
    `;
    return;
  }

  grid.innerHTML = items
    .map((proj) => {
      const statusClass = proj.status === 'Completed' ? 'status-text-available' : 'status-text-deployed';
      return `
        <article class="catalog-card">
          <div class="card-media-box">
            ${renderMediaImg(proj.media_key)}
          </div>
          <div class="card-body">
            <div class="card-meta-line">
              <span>${escapeHtml(proj.category)}</span>
              <span aria-hidden="true">·</span>
              <span>${escapeHtml(proj.location_state)}</span>
              <span aria-hidden="true">·</span>
              <span class="${statusClass}">${escapeHtml(proj.status)}</span>
              <span aria-hidden="true">·</span>
              <span class="tabular-nums">${escapeHtml(proj.year_completed)}</span>
            </div>

            <h3 class="card-title">${escapeHtml(proj.title)}</h3>
            <p class="card-summary">${escapeHtml(proj.summary)}</p>

            <div class="card-footer-row">
              <span class="operator-note">Client Sector: ${escapeHtml(proj.client_type)}</span>
              <button
                type="button"
                class="btn btn-outline-dark btn-sm"
                data-project-quote="${escapeHtml(proj.division)}"
              >
                Inquire Similar Scope
              </button>
            </div>
          </div>
        </article>
      `;
    })
    .join('');

  hydrateMediaElements(grid);

  grid.querySelectorAll('[data-project-quote]').forEach((btn) => {
    btn.addEventListener('click', () => {
      preselectRfqDivision(btn.getAttribute('data-project-quote'));
    });
  });
}

/* ============================================================================
   SMART MULTI-DIVISION RFQ SYSTEM
   ============================================================================ */
function buildStateOptions(selectedState = 'Lagos') {
  return NIGERIAN_STATES.map(
    (st) => `<option value="${escapeHtml(st)}" ${st === selectedState ? 'selected' : ''}>${escapeHtml(st)}</option>`
  ).join('');
}

function renderRfqDivisionControls() {
  const pillContainer = document.getElementById('rfq-division-selector');
  const selectEl = document.getElementById('rfq-division-select');
  const headingEl = document.getElementById('rfq-dynamic-heading');

  if (pillContainer) {
    pillContainer.innerHTML = DIVISIONS_DATA.map(
      (div) => `
      <button
        type="button"
        class="rfq-div-pill ${state.rfqDivision === div.id ? 'is-selected' : ''}"
        data-rfq-div="${escapeHtml(div.id)}"
      >
        ${escapeHtml(div.shortName)}
      </button>
    `
    ).join('');

    pillContainer.querySelectorAll('[data-rfq-div]').forEach((btn) => {
      btn.addEventListener('click', () => {
        state.rfqDivision = btn.getAttribute('data-rfq-div');
        state.rfqPrefill = {};
        renderRfqDivisionControls();
        renderRfqDynamicFields();
      });
    });
  }

  if (selectEl) {
    selectEl.innerHTML = DIVISIONS_DATA.map(
      (div) =>
        `<option value="${escapeHtml(div.id)}" ${state.rfqDivision === div.id ? 'selected' : ''}>${escapeHtml(div.id)}</option>`
    ).join('');
  }

  if (headingEl) {
    headingEl.textContent = `Step 3 · ${state.rfqDivision} Specifications`;
  }
}

function renderRfqDynamicFields() {
  const container = document.getElementById('rfq-dynamic-fields');
  if (!container) return;

  const pre = state.rfqPrefill || {};
  const div = state.rfqDivision;

  if (div === 'Heavy Machinery Rentals') {
    const machineVal = pre.machineType || 'CAT 320D Hydraulic Crawler Excavator';
    const tonnageVal = pre.tonnageCapacity || '21.5 Tons';
    const opVal = pre.operatorPreference || 'With Certified Operator';

    container.innerHTML = `
      <div class="form-field">
        <label for="dyn-machineType">Equipment Type / Model *</label>
        <input id="dyn-machineType" name="machineType" type="text" value="${escapeHtml(machineVal)}" placeholder="e.g. Hydraulic Excavator, 30T Dump Truck, 45,000L Oil Tanker, or 40ft Flatbed" required />
        <p class="field-error" id="error-dynamicDetails.machineType"></p>
      </div>
      <div class="form-field">
        <label for="dyn-tonnageCapacity">Required Tonnage / Capacity *</label>
        <input id="dyn-tonnageCapacity" name="tonnageCapacity" type="text" value="${escapeHtml(tonnageVal)}" placeholder="e.g. 30 Tons or 45,000 Litres" required />
        <p class="field-error" id="error-dynamicDetails.tonnageCapacity"></p>
      </div>
      <div class="form-field">
        <label for="dyn-operatorPreference">Operator Availability *</label>
        <select id="dyn-operatorPreference" name="operatorPreference" required>
          <option value="With Certified Operator" ${opVal === 'With Certified Operator' ? 'selected' : ''}>With Certified Operator</option>
          <option value="Without Operator (Dry Lease)" ${opVal === 'Without Operator (Dry Lease)' ? 'selected' : ''}>Without Operator (Dry Lease)</option>
        </select>
        <p class="field-error" id="error-dynamicDetails.operatorPreference"></p>
      </div>
      <div class="form-field">
        <label for="dyn-rentalDuration">Rental Tier *</label>
        <select id="dyn-rentalDuration" name="rentalDuration">
          <option value="Daily Hire (1–6 Days)">Daily Hire (1–6 Days)</option>
          <option value="Weekly Hire (1–3 Weeks)">Weekly Hire (1–3 Weeks)</option>
          <option value="Monthly Contract (30+ Days)" selected>Monthly Contract (30+ Days)</option>
        </select>
      </div>
    `;
  } else if (div === 'Oil & Gas') {
    container.innerHTML = `
      <div class="form-field">
        <label for="dyn-productService">Product Supply / Haulage Service *</label>
        <select id="dyn-productService" name="productService" required>
          <option value="Bulk AGO (Diesel) Supply & Delivery">Bulk AGO (Diesel) Supply &amp; Delivery</option>
          <option value="PMS (Premium Motor Spirit) Supply & Haulage">PMS (Premium Motor Spirit) Supply &amp; Haulage</option>
          <option value="DPK (Dual Purpose Kerosene) Supply">DPK (Dual Purpose Kerosene) Supply</option>
          <option value="Partner-Depot Tanker Haulage & Distribution">Partner-Depot Tanker Haulage &amp; Distribution</option>
          <option value="Pipeline Logistics & Field Fuel Support">Pipeline Logistics &amp; Field Fuel Support</option>
        </select>
        <p class="field-error" id="error-dynamicDetails.productService"></p>
      </div>
      <div class="form-field">
        <label for="dyn-volumeQuantity">Volume / Quantity *</label>
        <input id="dyn-volumeQuantity" name="volumeQuantity" type="text" placeholder="e.g. 45,000 Litres or 200,000L/Month" required />
        <p class="field-error" id="error-dynamicDetails.volumeQuantity"></p>
      </div>
      <div class="form-field">
        <label for="dyn-deliverySchedule">Delivery Frequency *</label>
        <select id="dyn-deliverySchedule" name="deliverySchedule">
          <option value="Single Spot Delivery">Single Spot Delivery</option>
          <option value="Weekly Scheduled Replenishment">Weekly Scheduled Replenishment</option>
          <option value="Monthly Supply Contract">Monthly Supply Contract</option>
        </select>
      </div>
    `;
  } else if (div === 'Transportation & Logistics') {
    container.innerHTML = `
      <div class="form-field">
        <label for="dyn-fleetType">Cargo / Fleet Type *</label>
        <select id="dyn-fleetType" name="fleetType" required>
          <option value="40ft Flatbed Trailer">40ft Flatbed Trailer</option>
          <option value="30T Quarry Tipping Dump Truck">30T Quarry Tipping Dump Truck</option>
          <option value="45,000L Stainless Oil Tanker">45,000L Stainless Oil Tanker</option>
          <option value="20,000L Water Tanker Bowser">20,000L Water Tanker Bowser</option>
          <option value="Container Haulage (20ft / 40ft)">Container Haulage (20ft / 40ft)</option>
        </select>
        <p class="field-error" id="error-dynamicDetails.fleetType"></p>
      </div>
      <div class="form-field">
        <label for="dyn-pickupState">Pickup State *</label>
        <select id="dyn-pickupState" name="pickupState" required>
          ${buildStateOptions('Lagos')}
        </select>
        <p class="field-error" id="error-dynamicDetails.pickupState"></p>
      </div>
      <div class="form-field">
        <label for="dyn-dropoffState">Drop-off State *</label>
        <select id="dyn-dropoffState" name="dropoffState" required>
          ${buildStateOptions('FCT Abuja')}
        </select>
        <p class="field-error" id="error-dynamicDetails.dropoffState"></p>
      </div>
      <div class="form-field">
        <label for="dyn-cargoWeight">Cargo Weight / Volume *</label>
        <input id="dyn-cargoWeight" name="cargoWeight" type="text" placeholder="e.g. 32 Metric Tons or 2 x 40ft Containers" required />
        <p class="field-error" id="error-dynamicDetails.cargoWeight"></p>
      </div>
      <div class="form-field">
        <label for="dyn-contractType">Trip / Contract Type *</label>
        <select id="dyn-contractType" name="contractType" required>
          <option value="One-Off Interstate Trip">One-Off Interstate Trip</option>
          <option value="Multi-Trip Project Mobilization">Multi-Trip Project Mobilization</option>
          <option value="Dedicated Monthly Fleet Retainer">Dedicated Monthly Fleet Retainer</option>
        </select>
        <p class="field-error" id="error-dynamicDetails.contractType"></p>
      </div>
    `;
  } else if (div === 'Construction & Infrastructure') {
    container.innerHTML = `
      <div class="form-field">
        <label for="dyn-projectType">Construction Project Type *</label>
        <select id="dyn-projectType" name="projectType" required>
          <option value="Civil Engineering & Roadworks">Civil Engineering &amp; Roadworks</option>
          <option value="Industrial Warehouse / Factory">Industrial Warehouse / Factory</option>
          <option value="Commercial Building Development">Commercial Building Development</option>
          <option value="Residential Estate Construction">Residential Estate Construction</option>
        </select>
        <p class="field-error" id="error-dynamicDetails.projectType"></p>
      </div>
      <div class="form-field">
        <label for="dyn-budgetTier">Approximate Scope / Budget Tier *</label>
        <select id="dyn-budgetTier" name="budgetTier" required>
          <option value="NGN 50M – 150M">NGN 50M – 150M</option>
          <option value="NGN 150M – 500M">NGN 150M – 500M</option>
          <option value="NGN 500M – 2B">NGN 500M – 2B</option>
          <option value="Above NGN 2B (EPC / Institutional)">Above NGN 2B (EPC / Institutional)</option>
        </select>
        <p class="field-error" id="error-dynamicDetails.budgetTier"></p>
      </div>
      <div class="form-field">
        <label for="dyn-targetStartDate">Target Mobilization Date *</label>
        <input id="dyn-targetStartDate" name="targetStartDate" type="date" required />
      </div>
    `;
  } else if (div === 'Import & Export') {
    container.innerHTML = `
      <div class="form-field">
        <label for="dyn-tradeDirection">Trade Direction *</label>
        <select id="dyn-tradeDirection" name="tradeDirection" required>
          <option value="Import">Import (Into Nigeria)</option>
          <option value="Export">Export (From Nigeria)</option>
        </select>
        <p class="field-error" id="error-dynamicDetails.tradeDirection"></p>
      </div>
      <div class="form-field">
        <label for="dyn-commodityDescription">Commodity / Cargo Description *</label>
        <input id="dyn-commodityDescription" name="commodityDescription" type="text" placeholder="e.g. Industrial milling plant or 40 MT sesame seed" required />
        <p class="field-error" id="error-dynamicDetails.commodityDescription"></p>
      </div>
      <div class="form-field">
        <label for="dyn-originDestination">Origin / Destination Port or Country *</label>
        <input id="dyn-originDestination" name="originDestination" type="text" placeholder="e.g. Rotterdam to Tin Can Island, Lagos" required />
        <p class="field-error" id="error-dynamicDetails.originDestination"></p>
      </div>
      <div class="form-field">
        <label for="dyn-clearingScope">Clearing &amp; Logistics Scope *</label>
        <select id="dyn-clearingScope" name="clearingScope" required>
          <option value="Full Customs Clearing + Inland Delivery">Full Customs Clearing + Inland Delivery</option>
          <option value="Freight Forwarding & Port Clearance Only">Freight Forwarding &amp; Port Clearance Only</option>
          <option value="Export Aggregation, Inspection & Forwarding">Export Aggregation, Inspection &amp; Forwarding</option>
        </select>
        <p class="field-error" id="error-dynamicDetails.clearingScope"></p>
      </div>
    `;
  } else if (div === 'Manufacturing') {
    container.innerHTML = `
      <div class="form-field">
        <label for="dyn-productCategory">Manufactured Product Line *</label>
        <select id="dyn-productCategory" name="productCategory" required>
          <option value="Plastic Injection Molds & Molded Products">Plastic Injection Molds &amp; Molded Products</option>
          <option value="Steel Iron Rods (TMT Rebar)">Steel Iron Rods (TMT Rebar)</option>
          <option value="Roofing Sheets & Structural Purlins">Roofing Sheets &amp; Structural Purlins</option>
          <option value="General Building Materials Wholesale">General Building Materials Wholesale</option>
          <option value="Custom OEM Batch Fabrication">Custom OEM Batch Fabrication</option>
        </select>
        <p class="field-error" id="error-dynamicDetails.productCategory"></p>
      </div>
      <div class="form-field">
        <label for="dyn-materialSpec">Dimensions / Gauge / Material Spec *</label>
        <input id="dyn-materialSpec" name="materialSpec" type="text" placeholder="e.g. 16mm TMT Rebar, 0.55mm Long-Span Roof, or HDPE Crate Mold" required />
        <p class="field-error" id="error-dynamicDetails.materialSpec"></p>
      </div>
      <div class="form-field">
        <label for="dyn-orderQuantity">Order Volume / Tonnage *</label>
        <input id="dyn-orderQuantity" name="orderQuantity" type="text" placeholder="e.g. 50 Metric Tons or 5,000 Molded Units" required />
        <p class="field-error" id="error-dynamicDetails.orderQuantity"></p>
      </div>
      <div class="form-field">
        <label for="dyn-deliverySchedule">Supply Cadence *</label>
        <select id="dyn-deliverySchedule" name="deliverySchedule">
          <option value="One-Off Bulk Order">One-Off Bulk Order</option>
          <option value="Scheduled Project Supply">Scheduled Project Supply</option>
          <option value="Monthly Recurring Offtake">Monthly Recurring Offtake</option>
        </select>
      </div>
    `;
  }
}

function preselectRfqDivision(divisionId, prefill = {}) {
  state.rfqDivision = divisionId;
  state.rfqPrefill = prefill;
  renderRfqDivisionControls();
  renderRfqDynamicFields();

  const formEl = document.getElementById('rfq-form');
  const confirmEl = document.getElementById('rfq-confirmation');
  if (formEl) formEl.hidden = false;
  if (confirmEl) confirmEl.hidden = true;

  const rfqSection = document.getElementById('rfq');
  if (rfqSection) {
    rfqSection.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }
}

function clearRfqErrors() {
  document.querySelectorAll('.field-error').forEach((el) => {
    el.textContent = '';
  });
  document.querySelectorAll('#rfq-form .has-error').forEach((el) => {
    el.classList.remove('has-error');
  });
  const alertEl = document.getElementById('rfq-form-alert');
  if (alertEl) {
    alertEl.hidden = true;
    alertEl.textContent = '';
  }
}

function applyRfqErrors(fieldErrors = {}, message = '') {
  Object.entries(fieldErrors).forEach(([key, msg]) => {
    const errorEl = document.getElementById(`error-${key}`);
    if (errorEl) {
      errorEl.textContent = msg;
    }
    const cleanName = key.replace('dynamicDetails.', '');
    const inputEl = document.querySelector(`#rfq-form [name="${cleanName}"]`);
    if (inputEl) {
      inputEl.classList.add('has-error');
    }
  });

  if (message) {
    const alertEl = document.getElementById('rfq-form-alert');
    if (alertEl) {
      alertEl.textContent = message;
      alertEl.hidden = false;
    }
  }
}

function showConfirmation(response) {
  const formEl = document.getElementById('rfq-form');
  const confirmEl = document.getElementById('rfq-confirmation');
  const refEl = document.getElementById('confirm-ref-code');
  const summaryEl = document.getElementById('confirm-summary-list');

  if (!formEl || !confirmEl || !refEl || !summaryEl) return;

  const quote = response.quote || {};
  refEl.textContent = response.referenceCode || quote.reference_code;

  const detailsEntries = Object.entries(quote.dynamic_details || {}).map(([k, v]) => {
    const label = k
      .replace(/([A-Z])/g, ' $1')
      .replace(/^./, (c) => c.toUpperCase());
    return { label, value: String(v) };
  });

  const rows = [
    { label: 'Operating Division', value: quote.division },
    { label: 'Company', value: quote.company_name },
    { label: 'Contact Person', value: quote.contact_name },
    { label: 'Email & Phone', value: `${quote.email} · ${quote.phone}` },
    { label: 'Site / Delivery State', value: quote.site_state },
    { label: 'Schedule / Duration', value: quote.timeline_or_duration },
    ...detailsEntries,
  ];

  summaryEl.innerHTML = rows
    .map(
      (r) => `
      <div class="confirmation-row">
        <dt>${escapeHtml(r.label)}</dt>
        <dd>${escapeHtml(r.value)}</dd>
      </div>
    `
    )
    .join('');

  formEl.hidden = true;
  confirmEl.hidden = false;
  const rfqSection = document.getElementById('rfq');
  if (rfqSection) {
    rfqSection.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }
}

function setupRfqForm() {
  const stateSelect = document.getElementById('rfq-state');
  if (stateSelect) {
    stateSelect.innerHTML = buildStateOptions('Lagos');
  }

  const divSelect = document.getElementById('rfq-division-select');
  if (divSelect) {
    divSelect.addEventListener('change', (e) => {
      state.rfqDivision = e.target.value;
      state.rfqPrefill = {};
      renderRfqDivisionControls();
      renderRfqDynamicFields();
    });
  }

  renderRfqDivisionControls();
  renderRfqDynamicFields();

  const form = document.getElementById('rfq-form');
  const submitBtn = document.getElementById('rfq-submit-btn');
  const newBtn = document.getElementById('rfq-new-btn');

  if (newBtn && form) {
    newBtn.addEventListener('click', () => {
      const confirmEl = document.getElementById('rfq-confirmation');
      form.reset();
      state.rfqPrefill = {};
      renderRfqDivisionControls();
      renderRfqDynamicFields();
      clearRfqErrors();
      if (confirmEl) confirmEl.hidden = true;
      form.hidden = false;
    });
  }

  if (form) {
    form.addEventListener('submit', async (e) => {
      e.preventDefault();
      clearRfqErrors();

      const fd = new FormData(form);
      const dynamicContainer = document.getElementById('rfq-dynamic-fields');
      const dynamicDetails = {};
      if (dynamicContainer) {
        dynamicContainer.querySelectorAll('input, select, textarea').forEach((field) => {
          if (field.name) {
            dynamicDetails[field.name] = field.value;
          }
        });
      }

      const payload = {
        division: String(fd.get('division') || ''),
        companyName: String(fd.get('companyName') || ''),
        contactName: String(fd.get('contactName') || ''),
        email: String(fd.get('email') || ''),
        phone: String(fd.get('phone') || ''),
        siteState: String(fd.get('siteState') || ''),
        timelineOrDuration: String(fd.get('timelineOrDuration') || ''),
        notes: String(fd.get('notes') || ''),
        dynamicDetails,
      };

      if (submitBtn) {
        submitBtn.disabled = true;
        submitBtn.textContent = 'Submitting Quote Request...';
      }

      try {
        const res = await fetch('/api/quotes', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(payload),
        });
        const data = await res.json();

        if (!res.ok) {
          applyRfqErrors(
            data.fieldErrors || {},
            data.error || 'Please review the highlighted fields.'
          );
          return;
        }

        showConfirmation(data);
      } catch {
        applyRfqErrors({}, 'Network error submitting RFQ. Please verify connection and retry.');
      } finally {
        if (submitBtn) {
          submitBtn.disabled = false;
          submitBtn.textContent = 'Submit Quote Request';
        }
      }
    });
  }
}

/* ============================================================================
   BOOT
   ============================================================================ */
async function init() {
  setupMobileMenu();

  // Attempt to load centralized media registry from API (gracefully keeps local mediaConfig.js defaults if offline)
  try {
    const mediaRes = await fetch('/api/media');
    if (mediaRes.ok) {
      const mediaData = await mediaRes.json();
      registerRemoteMediaAssets(mediaData.items);
    }
  } catch {
    // Keep default MEDIA_CATALOG from mediaConfig.js
  }

  hydrateMediaElements(document);
  renderDivisionTabs();
  renderDivisionDetail();
  document.querySelectorAll('[data-select-division]').forEach((link) => {
    link.addEventListener('click', (e) => {
      e.preventDefault();
      selectDivision(link.getAttribute('data-select-division'), { scrollToPanel: true });
    });
  });
  setupMachineryControls();
  renderProjectFilterButtons();
  setupRfqForm();

  await Promise.all([loadAndRenderMachinery(), loadAndRenderProjects()]);
}

document.addEventListener('DOMContentLoaded', () => {
  void init();
});
