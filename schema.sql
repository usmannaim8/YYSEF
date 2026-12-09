-- ============================================================================
-- YYSEF NIGERIA LIMITED (yysef.ng / yysef.com.ng)
-- PostgreSQL Schema & Seed Data (Compatible with Neon & Standard PostgreSQL)
-- ============================================================================

CREATE TABLE IF NOT EXISTS media_assets (
  id SERIAL PRIMARY KEY,
  media_key VARCHAR(100) NOT NULL UNIQUE,
  media_type VARCHAR(16) NOT NULL CHECK (media_type IN ('image', 'video')),
  url TEXT NOT NULL,
  alt_text TEXT NOT NULL,
  section_tag VARCHAR(64) NOT NULL,
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS machinery_rentals (
  id SERIAL PRIMARY KEY,
  name VARCHAR(160) NOT NULL,
  category VARCHAR(64) NOT NULL,
  tonnage NUMERIC(6, 1) NOT NULL CHECK (tonnage > 0),
  daily_rate_ngn INTEGER NOT NULL CHECK (daily_rate_ngn > 0),
  weekly_rate_ngn INTEGER NOT NULL CHECK (weekly_rate_ngn > 0),
  monthly_rate_ngn INTEGER NOT NULL CHECK (monthly_rate_ngn > 0),
  operator_available BOOLEAN NOT NULL DEFAULT TRUE,
  status VARCHAR(32) NOT NULL DEFAULT 'Available' CHECK (status IN ('Available', 'Deployed', 'Maintenance')),
  media_key VARCHAR(100) NOT NULL REFERENCES media_assets(media_key) ON UPDATE CASCADE,
  specs_summary TEXT NOT NULL,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS projects (
  id SERIAL PRIMARY KEY,
  title VARCHAR(200) NOT NULL,
  division VARCHAR(80) NOT NULL,
  category VARCHAR(80) NOT NULL,
  location_state VARCHAR(64) NOT NULL,
  status VARCHAR(24) NOT NULL CHECK (status IN ('Completed', 'Ongoing')),
  year_completed VARCHAR(16) NOT NULL,
  client_type VARCHAR(120) NOT NULL,
  summary TEXT NOT NULL,
  media_key VARCHAR(100) NOT NULL REFERENCES media_assets(media_key) ON UPDATE CASCADE,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS quote_requests (
  id SERIAL PRIMARY KEY,
  reference_code VARCHAR(32) NOT NULL UNIQUE,
  division VARCHAR(80) NOT NULL,
  company_name VARCHAR(180) NOT NULL,
  contact_name VARCHAR(140) NOT NULL,
  email VARCHAR(180) NOT NULL,
  phone VARCHAR(40) NOT NULL,
  site_state VARCHAR(64) NOT NULL,
  timeline_or_duration VARCHAR(120) NOT NULL,
  dynamic_details JSONB NOT NULL DEFAULT '{}'::jsonb,
  status VARCHAR(32) NOT NULL DEFAULT 'Received' CHECK (status IN ('Received', 'Under Review', 'Quoted', 'Closed')),
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- Indexes for common query patterns
CREATE INDEX IF NOT EXISTS idx_machinery_category ON machinery_rentals (category);
CREATE INDEX IF NOT EXISTS idx_machinery_tonnage ON machinery_rentals (tonnage);
CREATE INDEX IF NOT EXISTS idx_machinery_status ON machinery_rentals (status);
CREATE INDEX IF NOT EXISTS idx_projects_category ON projects (category);
CREATE INDEX IF NOT EXISTS idx_projects_status ON projects (status);
CREATE INDEX IF NOT EXISTS idx_quote_requests_ref ON quote_requests (reference_code);
CREATE INDEX IF NOT EXISTS idx_quote_requests_division ON quote_requests (division);
CREATE INDEX IF NOT EXISTS idx_quote_requests_created_at ON quote_requests (created_at DESC);

-- ============================================================================
-- Seed Data: Centralized Media Assets
-- Replace URLs here or in public/js/mediaConfig.js when final brand media is ready.
-- ============================================================================
INSERT INTO media_assets (media_key, media_type, url, alt_text, section_tag) VALUES
  ('hero_main', 'image', '/src/assets/images/hero_industrial_operations_1796746724395.jpg', 'YYSEF Nigeria Limited integrated industrial operations, tanker fleet, heavy excavators, and port gantry cranes', 'hero'),
  ('about_facility', 'image', '/src/assets/images/division_construction_civil_1796746725724.jpg', 'YYSEF Nigeria Limited structural engineering yard and civil construction operations', 'about'),
  ('division_oil_gas', 'image', '/src/assets/images/machinery_oil_tanker_1796799966563.jpg', '45,000-litre stainless steel petroleum tanker truck staged for bulk AGO, PMS, and DPK haulage and distribution', 'divisions'),
  ('division_logistics', 'image', '/src/assets/images/division_logistics_fleet_1796746725012.jpg', 'Heavy flatbed and low-bed haulage fleet transporting structural steel along coastal corridor', 'divisions'),
  ('division_machinery', 'image', '/src/assets/images/division_heavy_machinery_1796746724960.jpg', 'Hydraulic crawler excavator and motor grader performing earthworks on compacted laterite site', 'divisions'),
  ('division_construction', 'image', '/src/assets/images/division_construction_civil_1796746725724.jpg', 'Large-scale steel frame industrial warehouse and civil engineering concrete pier works', 'divisions'),
  ('division_import_export', 'image', '/src/assets/images/division_import_export_1796746725517.jpg', 'Deep-water container port terminal with gantry cranes and international cargo operations', 'divisions'),
  ('division_manufacturing', 'image', '/src/assets/images/division_manufacturing_1796799968594.jpg', 'YYSEF industrial manufacturing floor producing plastic injection molds, steel iron rods, and corrugated roofing sheets', 'divisions'),
  ('machinery_excavator', 'image', '/src/assets/images/division_heavy_machinery_1796746724960.jpg', 'CAT 320D Hydraulic Crawler Excavator digging heavy laterite earthworks', 'machinery'),
  ('machinery_bulldozer', 'image', '/src/assets/images/machinery_bulldozer_1796799967215.jpg', 'Komatsu D155AX Heavy Crawler Bulldozer with front steel blade and rear ripper grading earth', 'machinery'),
  ('machinery_grader', 'image', '/src/assets/images/division_heavy_machinery_1796746724960.jpg', 'CAT 140K Articulated Motor Grader leveling highway sub-base surface', 'machinery'),
  ('machinery_forklift', 'image', '/src/assets/images/machinery_forklift_1796799967128.jpg', 'Hyster H360HD Heavy Duty Diesel Forklift lifting banded structural steel bundles', 'machinery'),
  ('machinery_dump_truck', 'image', '/src/assets/images/machinery_dump_truck_1796799966489.jpg', 'Sinotruk HOWO 30-Ton 10-Wheeler Tipping Dump Truck discharging laterite at quarry earthworks site', 'machinery'),
  ('machinery_oil_tanker', 'image', '/src/assets/images/machinery_oil_tanker_1796799966563.jpg', '45,000-litre tri-axle stainless steel petroleum oil tanker semi-trailer truck', 'machinery'),
  ('machinery_water_tanker', 'image', '/src/assets/images/machinery_water_tanker_1796799966926.jpg', '20,000-litre heavy-duty civil site water tanker bowser truck spraying roadbed', 'machinery'),
  ('machinery_flatbed', 'image', '/src/assets/images/division_logistics_fleet_1796746725012.jpg', 'Scania 40ft Tri-Axle Heavy Flatbed Trailer hauling structural steel girders', 'machinery'),
  ('project_oil_depot', 'image', '/src/assets/images/division_oil_gas_1796746724780.jpg', 'Bulk AGO loading at licensed partner depot gantry and metered petroleum tanker distribution', 'projects'),
  ('project_highway_haulage', 'image', '/src/assets/images/division_logistics_fleet_1796746725012.jpg', 'Interstate heavy haulage corridor convoy moving industrial plant equipment', 'projects'),
  ('project_warehouse', 'image', '/src/assets/images/division_construction_civil_1796746725724.jpg', 'Turnkey structural steel logistics warehouse and reinforced apron construction', 'projects'),
  ('project_port_terminal', 'image', '/src/assets/images/division_import_export_1796746725517.jpg', 'Customs clearing and bulk export freight forwarding operations at maritime quay', 'projects'),
  ('project_manufacturing', 'image', '/src/assets/images/division_manufacturing_1796799968594.jpg', 'Plastic injection molding line, iron rebar rods, and galvanized roofing sheet manufacturing plant', 'projects')
ON CONFLICT (media_key) DO UPDATE SET
  url = EXCLUDED.url,
  alt_text = EXCLUDED.alt_text,
  section_tag = EXCLUDED.section_tag,
  updated_at = NOW();

-- ============================================================================
-- Seed Data: Heavy Machinery & Commercial Fleet Rentals (Idempotent insert)
-- ============================================================================
INSERT INTO machinery_rentals (name, category, tonnage, daily_rate_ngn, weekly_rate_ngn, monthly_rate_ngn, operator_available, status, media_key, specs_summary)
SELECT * FROM (VALUES
  ('CAT 320D Hydraulic Crawler Excavator', 'Excavators', 21.5, 420000, 2650000, 9600000, TRUE, 'Available', 'machinery_excavator', '1.2 m3 GP bucket · 148 HP diesel · 6.7m max dig depth · GPS fleet telematics'),
  ('Komatsu D155AX Heavy Crawler Bulldozer', 'Bulldozers', 28.4, 540000, 3400000, 12400000, TRUE, 'Available', 'machinery_bulldozer', 'Semi-U dozer blade & multi-shank ripper · 354 HP · Heavy bush clearing & bulk earthmoving'),
  ('CAT 140K Articulated Motor Grader', 'Graders', 17.5, 390000, 2450000, 8900000, TRUE, 'Available', 'machinery_grader', '14 ft moldboard · 190 HP · Precision slope control for federal & state roadworks'),
  ('Hyster H360HD Heavy Duty Forklift', 'Forklifts', 16.0, 260000, 1600000, 5800000, TRUE, 'Available', 'machinery_forklift', '16-ton steel coil & container handling · Side-shift carriage · Port & mill yard compliant'),
  ('Sinotruk HOWO 30T 10-Wheeler Dump Truck', 'Dump Trucks', 30.0, 310000, 1950000, 7200000, TRUE, 'Available', 'machinery_dump_truck', '20 m3 U-shaped quarry tipper body · 371 HP · Hydraulic lift ram for granite, sand & laterite haulage'),
  ('45,000L Tri-Axle Stainless Oil Tanker', 'Oil Tankers', 40.0, 480000, 2950000, 10800000, TRUE, 'Available', 'machinery_oil_tanker', '45,000L 4-compartment insulated barrel · Calibrated flow meter · GPS security seals for AGO/PMS haulage'),
  ('20,000L Civil Site Water Tanker (Bowser)', 'Water Tankers', 20.0, 240000, 1500000, 5400000, TRUE, 'Available', 'machinery_water_tanker', '20,000L epoxy-lined tank · Pressurized rear spray bar & suction pump for road compaction & dust control'),
  ('Scania 40ft Tri-Axle Heavy Flatbed Trailer', 'Flatbeds', 42.0, 360000, 2250000, 8200000, TRUE, 'Available', 'machinery_flatbed', '12.5m heavy steel deck · Twist-locks for 20ft/40ft containers · Heavy lashing points for rebar & girders')
) AS seed(name, category, tonnage, daily_rate_ngn, weekly_rate_ngn, monthly_rate_ngn, operator_available, status, media_key, specs_summary)
WHERE NOT EXISTS (SELECT 1 FROM machinery_rentals LIMIT 1);

-- ============================================================================
-- Seed Data: Completed & Ongoing Projects Portfolio
-- ============================================================================
INSERT INTO projects (title, division, category, location_state, status, year_completed, client_type, summary, media_key)
SELECT * FROM (VALUES
  ('Apapa-Ibafo Bulk AGO Sales & Tanker Distribution', 'Oil & Gas', 'Oil & Gas', 'Lagos', 'Completed', '2025', 'Industrial Power & Manufacturing Client', 'Sourced 1.8M litres/month of AGO from licensed partner terminals, executing metered bulk fuel sales and 45,000L stainless tanker delivery with zero HSE incidents.', 'project_oil_depot'),
  ('Bonny-Port Harcourt Industrial Pipeline Corridor Support', 'Oil & Gas', 'Oil & Gas', 'Rivers', 'Ongoing', '2026', 'EPC Subcontractor', 'Delivering third-party sourced diesel supply, tanker haulage, and trenching equipment support along a 38 km midstream flowline corridor.', 'project_oil_depot'),
  ('Sagamu-Ore-Benin Steel Girder Heavy Haulage Program', 'Transportation & Logistics', 'Logistics', 'Ogun', 'Completed', '2025', 'Infrastructure Consortium', 'Mobilized 18 multi-axle low-bed and 40ft flatbed trailers under GPS convoy tracking to move 4,200 MT of fabricated bridge steel on schedule.', 'project_highway_haulage'),
  ('Lekki Free Zone Bonded Equipment Transit Corridor', 'Transportation & Logistics', 'Logistics', 'Lagos', 'Ongoing', '2026', 'Industrial Manufacturer', 'Dedicated port-to-plant containerized and out-of-gauge haulage service averaging 98.4% on-time gate arrival across 140 monthly trips.', 'project_highway_haulage'),
  ('14,000 sqm Grade-A Logistics Warehouse & Concrete Apron', 'Construction & Infrastructure', 'Construction', 'Ogun', 'Completed', '2024', 'FMCG Distribution Group', 'Design-build structural steel portal warehouse, 350mm fiber-reinforced heavy-duty yard slab, stormwater drainage, and 12 loading dock levelers.', 'project_warehouse'),
  ('Garki Commercial Annex & Perimeter Civil Works', 'Construction & Infrastructure', 'Construction', 'FCT Abuja', 'Ongoing', '2026', 'Institutional Developer', 'Turnkey 5-storey reinforced concrete commercial office structure, MEP rough-in, asphalt access road, and solar-hybrid utility substation.', 'project_warehouse'),
  ('Tin Can Island Heavy Plant Customs Clearance & Delivery', 'Import & Export', 'Import & Export', 'Lagos', 'Completed', '2025', 'Agro-Processing Plant', 'Managed Form M documentation, SONCAP verification, PAAR customs release, and final-mile flatbed delivery for 14 milling line containers in 9 days.', 'project_port_terminal'),
  ('Kano-Lagos Solid Minerals & Sesame Export Aggregation', 'Import & Export', 'Import & Export', 'Kano', 'Ongoing', '2026', 'Commodity Export Syndicate', 'Coordinating NEPC-compliant export documentation, SGS pre-shipment inspection, stuffing, and port forwarding for 60 TEUs quarterly.', 'project_port_terminal'),
  ('Industrial Plastic Injection Molds & Heavy Crate Production', 'Manufacturing', 'Manufacturing', 'Ogun', 'Completed', '2025', 'Beverage & Logistics Operators', 'Manufactured custom precision HDPE steel injection molds and delivered 48,000 high-impact industrial crates and molded utility casings.', 'project_manufacturing'),
  ('High-Tensile Iron Rods (Rebar) & Galvanized Roofing Supply', 'Manufacturing', 'Manufacturing', 'Lagos', 'Ongoing', '2026', 'Civil & Estate Developers', 'Continuous fabrication and wholesale supply of SON-compliant 12mm–25mm TMT iron rods, long-span corrugated roofing sheets, and steel purlins.', 'project_manufacturing')
) AS seed(title, division, category, location_state, status, year_completed, client_type, summary, media_key)
WHERE NOT EXISTS (SELECT 1 FROM projects LIMIT 1);
