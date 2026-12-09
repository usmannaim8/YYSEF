import test from 'node:test';
import assert from 'node:assert/strict';
import {
  SEED_MACHINERY,
  SEED_PROJECTS,
  filterMachinery,
  filterProjects,
  generateReferenceCode,
  validateQuotePayload,
} from './domain.js';

test('generateReferenceCode formats RFQ-YYYY-XXXXXX', () => {
  const code = generateReferenceCode(new Date('2026-06-15T10:00:00Z'), () => 0.5);
  assert.equal(code, 'RFQ-2026-550000');
});

test('filterMachinery covers new equipment types and excludes cranes', () => {
  assert.equal(
    SEED_MACHINERY.some((m) => m.category === 'Cranes'),
    false
  );

  for (const cat of ['Dump Trucks', 'Oil Tankers', 'Water Tankers', 'Flatbeds']) {
    const matched = filterMachinery(SEED_MACHINERY, { category: cat });
    assert.equal(matched.length, 1, `Expected 1 item in ${cat}`);
    assert.ok(matched[0].daily_rate_ngn > 0);
    assert.ok(matched[0].weekly_rate_ngn > 0);
    assert.ok(matched[0].monthly_rate_ngn > 0);
  }

  const graders = filterMachinery(SEED_MACHINERY, {
    category: 'Graders',
    tonnageRange: 'under-20',
    operatorOnly: true,
  });
  assert.equal(graders.length, 1);
  assert.equal(graders[0].name, 'CAT 140K Articulated Motor Grader');
});

test('filterProjects filters by category including Manufacturing and status', () => {
  const ongoingConstruction = filterProjects(SEED_PROJECTS, {
    category: 'Construction',
    status: 'Ongoing',
  });
  assert.equal(ongoingConstruction.length, 1);
  assert.equal(ongoingConstruction[0].location_state, 'FCT Abuja');

  const manufacturingProjects = filterProjects(SEED_PROJECTS, {
    category: 'Manufacturing',
    status: 'All',
  });
  assert.equal(manufacturingProjects.length, 2);

  const completedAll = filterProjects(SEED_PROJECTS, {
    category: 'All',
    status: 'Completed',
  });
  assert.equal(completedAll.length, 5);
});

test('validateQuotePayload accepts Heavy Machinery and Manufacturing RFQs and rejects invalid payloads', () => {
  const machineryResult = validateQuotePayload({
    division: 'Heavy Machinery Rentals',
    companyName: 'Dangote Contractors Ltd',
    contactName: 'Ibrahim Musa',
    email: 'imusa@contractor.ng',
    phone: '+2348031234567',
    siteState: 'Lagos',
    timelineOrDuration: 'Monthly (30 Days)',
    dynamicDetails: {
      machineType: 'Sinotruk HOWO 30T 10-Wheeler Dump Truck',
      tonnageCapacity: '30.0 Tons',
      rentalDuration: 'Monthly Contract (30+ Days)',
      operatorPreference: 'With Certified Operator',
    },
  });

  assert.equal(machineryResult.valid, true);
  assert.equal(machineryResult.sanitized.siteState, 'Lagos');

  const manufacturingResult = validateQuotePayload({
    division: 'Manufacturing',
    companyName: 'Mainland Builders Ltd',
    contactName: 'Sadiq Bello',
    email: 'procurement@mainlandbuilders.ng',
    phone: '+2348095551122',
    siteState: 'Ogun',
    timelineOrDuration: '2 Weeks Lead Time',
    dynamicDetails: {
      productCategory: 'Steel Iron Rods / Rebar',
      materialSpec: '16mm High-Tensile TMT Rebar',
      orderQuantity: '80 Metric Tons',
      deliverySchedule: 'Scheduled Project Supply',
    },
  });

  assert.equal(manufacturingResult.valid, true);
  assert.equal(manufacturingResult.sanitized.division, 'Manufacturing');

  const invalidResult = validateQuotePayload({
    division: 'Oil & Gas',
    companyName: '',
    contactName: 'A',
    email: 'not-an-email',
    phone: '12',
    siteState: 'UnknownState',
    timelineOrDuration: '',
    dynamicDetails: {},
  });

  assert.equal(invalidResult.valid, false);
  assert.ok(invalidResult.errors.companyName);
  assert.ok(invalidResult.errors.email);
  assert.ok(invalidResult.errors.siteState);
  assert.ok(invalidResult.errors['dynamicDetails.productService']);
});
