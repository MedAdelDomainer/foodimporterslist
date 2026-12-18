// Food trade fairs 2027 — dates as announced by organisers (checked Dec 2026). Always confirm on the official site.
export interface Fair { name: string; start: string; end: string; city: string; country: string; focus: string; cats: string[]; url: string }

export const FAIRS: Fair[] = [
  { name: 'ISM', start: '2027-01-31', end: '2027-02-03', city: 'Cologne', country: 'Germany', focus: 'Sweets and snacks', cats: ['confectionery-snacks'], url: 'https://www.ism-cologne.com/' },
  { name: 'Fruit Logistica', start: '2027-02-03', end: '2027-02-05', city: 'Berlin', country: 'Germany', focus: 'Fresh produce, dried fruit and nuts', cats: ['fruits-vegetables'], url: 'https://www.fruitlogistica.com/' },
  { name: 'BIOFACH', start: '2027-02-16', end: '2027-02-19', city: 'Nuremberg', country: 'Germany', focus: 'Certified organic food', cats: ['organic-health-food'], url: 'https://www.biofach.de/' },
  { name: 'Natural Products Expo West', start: '2027-03-02', end: '2027-03-05', city: 'Anaheim', country: 'United States', focus: 'Natural, organic and healthy products', cats: ['organic-health-food', 'sports-nutrition'], url: 'https://www.expowest.com/' },
  { name: 'FOODEX Japan', start: '2027-03-09', end: '2027-03-12', city: 'Tokyo', country: 'Japan', focus: 'All food and beverages', cats: [], url: 'https://foodex.jma.or.jp/en/' },
  { name: 'Gulfood', start: '2027-03-15', end: '2027-03-19', city: 'Dubai', country: 'United Arab Emirates', focus: 'All food and beverages', cats: [], url: 'https://www.gulfood.com/' },
  { name: 'Seafood Expo Global', start: '2027-04-20', end: '2027-04-22', city: 'Barcelona', country: 'Spain', focus: 'Fish and seafood', cats: ['fish-seafood'], url: 'https://www.seafoodexpo.com/global/' },
  { name: 'Cibus', start: '2027-05-04', end: '2027-05-06', city: 'Parma', country: 'Italy', focus: 'Italian food (Made in Italy)', cats: ['pasta-noodles', 'gourmet-food'], url: 'https://www.cibus.it/en/' },
  { name: 'Vitafoods Europe', start: '2027-05-18', end: '2027-05-20', city: 'Barcelona', country: 'Spain', focus: 'Nutraceuticals and supplements', cats: ['sports-nutrition'], url: 'https://www.vitafoods.eu.com/' },
  { name: 'SIAL China', start: '2027-05-18', end: '2027-05-20', city: 'Shanghai', country: 'China', focus: 'All food and beverages', cats: [], url: 'https://www.sialchina.com/' },
  { name: 'PLMA World of Private Label', start: '2027-05-25', end: '2027-05-26', city: 'Amsterdam', country: 'Netherlands', focus: 'Private label', cats: [], url: 'https://www.plmainternational.com/' },
  { name: 'Summer Fancy Food Show', start: '2027-07-25', end: '2027-07-27', city: 'New York', country: 'United States', focus: 'Specialty and gourmet food', cats: ['gourmet-food'], url: 'https://www.specialtyfood.com/' },
  { name: 'Anuga', start: '2027-10-09', end: '2027-10-13', city: 'Cologne', country: 'Germany', focus: 'All food and beverages', cats: [], url: 'https://www.anuga.com/' },
];
