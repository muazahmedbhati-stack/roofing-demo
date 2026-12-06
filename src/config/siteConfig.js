export const REGIONS = {
  us: {
    key: 'us',
    code: 'US',
    short: 'US · $',
    label: 'United States',
    currency: '$',
    rate: 1,
    unit: 'sq ft',
    areaFactor: 1,
    minArea: 1400,
    maxArea: 7000,
    defaultArea: 3200,
    stepArea: 100,
    standard: 'UL 2218 Class 4 · ASTM B370',
    phonePlaceholder: '+1 (214) 555-0192',
    addressPlaceholder: '1234 Preston Rd, Dallas 75205',
  },
  uk: {
    key: 'uk',
    code: 'UK',
    short: 'UK · £',
    label: 'United Kingdom',
    currency: '£',
    rate: 0.79,
    unit: 'm²',
    areaFactor: 0.092903,
    minArea: 130,
    maxArea: 650,
    defaultArea: 300,
    stepArea: 10,
    standard: 'BS 5534 · BBA Heritage Spec',
    phonePlaceholder: '+44 20 7946 0921',
    addressPlaceholder: '14 Kensington Park Rd, London W11',
  },
  eu: {
    key: 'eu',
    code: 'EU',
    short: 'EU · €',
    label: 'Europe',
    currency: '€',
    rate: 0.92,
    unit: 'm²',
    areaFactor: 0.092903,
    minArea: 130,
    maxArea: 650,
    defaultArea: 300,
    stepArea: 10,
    standard: 'EN 13501-5 · Eurocode Wind',
    phonePlaceholder: '+49 89 1234 5678',
    addressPlaceholder: 'Maximilianstraße 28, München',
  },
  uae: {
    key: 'uae',
    code: 'UAE',
    short: 'UAE · AED',
    label: 'UAE & GCC',
    currency: 'AED ',
    rate: 3.67,
    unit: 'm²',
    areaFactor: 0.092903,
    minArea: 130,
    maxArea: 650,
    defaultArea: 300,
    stepArea: 10,
    standard: 'ESMA · High-Albedo Thermal',
    phonePlaceholder: '+971 50 123 4567',
    addressPlaceholder: 'Emirates Hills, Sector E, Dubai',
  },
};

export function getSiteBrandConfig() {
  const defaults = {
    brand: 'RIDGELINE',
    legalName: 'Ridgeline Architectural Roofing Co.',
    city: 'Dallas · Fort Worth',
    address: '8350 N Central Expy, Ste 700 · Dallas, TX 75206',
    license: 'Lic. #48921 · GAF Master Elite® #ME-98214',
    phone: '(214) 833-7663',
    phoneHref: 'tel:2148337663',
    whatsapp: '',
    initialRegion: 'us',
  };

  if (typeof window === 'undefined') return defaults;

  const params = new URLSearchParams(window.location.search);
  const regionParam = params.get('region')?.toLowerCase();
  const brandParam = params.get('brand')?.trim();
  const cityParam = params.get('city')?.trim();
  const phoneParam = params.get('phone')?.trim();
  const whatsappParam = params.get('whatsapp')?.trim();

  const cleanPhone = phoneParam || defaults.phone;

  return {
    brand: brandParam ? brandParam.toUpperCase() : defaults.brand,
    legalName: brandParam ? `${brandParam} Architectural Systems` : defaults.legalName,
    city: cityParam || defaults.city,
    address: cityParam ? `${cityParam} · Private Architectural Division` : defaults.address,
    license: brandParam ? 'ISO 9001 · Certified Envelope Division' : defaults.license,
    phone: cleanPhone,
    phoneHref: `tel:${cleanPhone.replace(/[^\d+]/g, '')}`,
    whatsapp: whatsappParam || '',
    initialRegion: regionParam && REGIONS[regionParam] ? regionParam : defaults.initialRegion,
  };
}

export function formatCurrencyValue(usdAmount, region) {
  const converted = Math.round(usdAmount * region.rate);
  return `${region.currency}${converted.toLocaleString()}`;
}

export function createAuditReference() {
  const code = Math.floor(100000 + Math.random() * 900000);
  return `RL-${code}`;
}

export async function recordAuditLead(payload) {
  const refId = createAuditReference();
  const entry = {
    ...payload,
    refId,
    submittedAt: new Date().toISOString(),
  };

  try {
    const existing = JSON.parse(localStorage.getItem('ridgeline_audit_requests') || '[]');
    existing.unshift(entry);
    localStorage.setItem('ridgeline_audit_requests', JSON.stringify(existing.slice(0, 20)));
  } catch {}

  const endpoint =
    (typeof import.meta !== 'undefined' && import.meta.env?.VITE_FORM_ENDPOINT) || '';

  if (endpoint) {
    try {
      await fetch(endpoint, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify(entry),
      });
    } catch {}
  }

  return entry;
}
