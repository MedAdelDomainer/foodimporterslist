// ============================================================
//  MAIN SETTINGS — edit this file to change links, promo, stats
// ============================================================

export const SITE = {
  name: 'Food Importers List',
  domain: 'FoodImportersList.com',
  url: 'https://foodimporterslist.com',
  tagline: 'Find food importers, distributors and B2B buyers worldwide',
  twitter: '@foodimporterslist',
  // Web3Forms key used by the contact form
  web3formsKey: '08126683-efd2-40c3-bf8a-028e374383c9',
  updated: '2026-12-18',
  // Google Analytics 4 measurement ID (e.g. 'G-XXXXXXX'). Leave empty to disable.
  ga4: '',
};

// ---------- Affiliate (Avangate / 2Checkout) ----------
export const AFF_ID = '21892';
const BFI = 'https://bestfoodimporters.com';

/** Builds a tracked deep link to any BestFoodImporters page. */
export function aff(path: string = '/'): string {
  const target = `${BFI}${path}?AFFILIATE=${AFF_ID}`;
  return `https://secure.2checkout.com/affiliate.php?ACCOUNT=BESTDATA&AFFILIATE=${AFF_ID}&PATH=${encodeURIComponent(target)}`;
}

export const LINKS = {
  home: aff('/'),
  pricing: aff('/pricing/'),
  complete: aff('/importers-distributors-database/complete-food-package/'),
  demo: aff('/'),
};

// ---------- Promo banner (coupon) ----------
// Set enabled: true and fill in the code to show a site-wide banner.
export const PROMO = {
  enabled: false,
  code: 'FIL10',
  percent: 10,
  until: '31 December 2026',
};

// ---------- Key figures (as listed by BestFoodImporters, Dec 2026) ----------
export const STATS = {
  companies: '45,000+',
  contacts: '62,000+',
  countries: '215',
  categories: '19',
  since: '2009',
  trustpilot: '4.7',
};

// ---------- Plans (as listed on bestfoodimporters.com/pricing, Dec 2026) ----------
export const PLANS = [
  {
    name: 'Single Food Category',
    price: '€449',
    period: '6 months',
    credits: '3,000–7,000 credits',
    scope: '1 of 19 food categories',
    best: false,
  },
  {
    name: 'Complete Database',
    price: '€899',
    period: '6 months',
    credits: '7,000–15,000 credits',
    scope: 'All 19 categories · 45,000+ companies',
    best: true,
  },
];

export const NAV = [
  { label: 'Databases', href: '/food-importers/' },
  { label: 'Products', href: '/importers/' },
  { label: 'Countries', href: '/countries/' },
  { label: 'Review', href: '/bestfoodimporters-review/' },
  { label: 'Tools', href: '/tools/' },
  { label: 'Guides', href: '/blog/' },
];
