export interface VariantMeta {
  title: string;
  description: string;
  keywords: string;
  url: string;
  siteName: string;
  shortName: string;
  subject: string;
  classification: string;
  categories: string[];
  features: string[];
}

import brand from '../../brand.config.json';

// C-LAB Geo Desk ships only the `full` variant. The other keys alias it so
// legacy lookups keep working; naming comes from /brand.config.json.
const FULL_META: VariantMeta = {
  title: `${brand.productName} | ${brand.tagline}`,
  description: brand.description,
  keywords: 'geopolitical dashboard, global map, markets, energy, climate, earthquakes, conflict data, macro data, OSINT, real-time monitoring',
  // Upstream canonicalizes the dashboard document on /dashboard (/ is the welcome page).
  url: `${brand.publicUrl}/dashboard`,
  siteName: brand.productName,
  shortName: brand.shortName,
  subject: brand.tagline,
  classification: 'Geo-intelligence dashboard',
  categories: ['news', 'productivity'],
  features: [
    'Real-time global map',
    'Market and macro data',
    'Earthquake and natural-hazard alerts',
    'Conflict and unrest data',
    'Infrastructure monitoring',
    'Energy and commodities',
  ],
};

export const VARIANT_META: { full: VariantMeta; [k: string]: VariantMeta } = {
  full: FULL_META,
  tech: FULL_META,
  happy: FULL_META,
  finance: FULL_META,
  commodity: FULL_META,
  energy: FULL_META,
};
