import type { FAQ } from './categories';

export interface Country {
  slug: string;
  name: string;
  region: string;
  summary: string;
  intro: string[];
  authority: string;
  rules: string[];
  fairs: string[];
  hubs: string[];
  strong: string[]; // category slugs with strong demand
  tips: string[];
  faqs: FAQ[];
}

export const COUNTRIES: Country[] = [
  {
    slug: 'germany',
    name: 'Germany',
    region: 'Europe',
    summary: "Europe's largest food market, with powerful retail groups and a dense importer network.",
    intro: [
      "Germany is Europe's largest food and beverage market and one of the world's biggest food importers. Retail is concentrated around a few large groups and discounters, which buy through central purchasing and specialised importers.",
      'German buyers are known for strict quality requirements, precise documentation and long-term supplier relationships. Organic, private label and value-for-money ranges are particularly strong.',
    ],
    authority: 'Federal Office of Consumer Protection and Food Safety (BVL), within EU food law',
    rules: ['EU General Food Law and hygiene regulations apply', 'EU Food Information to Consumers (FIC) labelling, in German', 'IFS certification widely expected by retail', 'Strong demand for EU Organic certification'],
    fairs: ['Anuga (Cologne)', 'BIOFACH (Nuremberg)', 'ISM (Cologne)', 'Fruit Logistica (Berlin)'],
    hubs: ['Hamburg', 'Cologne', 'Munich', 'Frankfurt', 'Berlin'],
    strong: ['organic-health-food', 'confectionery-snacks', 'fruits-vegetables', 'tea-coffee', 'spices-herbs', 'pet-food'],
    tips: ['Prepare German-language labels and spec sheets.', 'Lead with certifications (IFS, organic) and reliability.', 'Expect detailed questions and a slower but loyal relationship.'],
    faqs: [
      { q: 'Is Germany a good market for food exporters?', a: "Yes. Germany is Europe's largest food market and imports large volumes across almost every food category." },
      { q: 'What certification do German food buyers expect?', a: 'IFS Food is widely expected by German retail, along with EU Organic for organic products.' },
      { q: 'Which trade fair is best for Germany?', a: 'Anuga in Cologne is one of the world’s largest food fairs; BIOFACH is the reference for organic.' },
    ],
  },
  {
    slug: 'france',
    name: 'France',
    region: 'Europe',
    summary: 'A large, quality-driven market with strong retail groups and gourmet demand.',
    intro: [
      'France combines a large mass-market retail sector with a strong culture of gourmet and specialty food. Importers, central buyers and food-service distributors all play an important role.',
      'Labelling in French is mandatory, and buyers appreciate products with clear origin, quality marks and a credible story.',
    ],
    authority: 'DGAL and DGCCRF, within EU food law',
    rules: ['EU food law and FIC labelling, in French', 'IFS widely used by retailers', 'Strong interest in organic and origin labels', 'Sanitary certificates for animal products'],
    fairs: ['SIAL Paris', 'Sirha Lyon', 'Natexpo (Paris)', 'Salon de l’Agriculture'],
    hubs: ['Paris (Rungis)', 'Marseille', 'Lyon', 'Bordeaux', 'Le Havre'],
    strong: ['gourmet-food', 'fruits-vegetables', 'dairy-products', 'organic-health-food', 'fish-seafood', 'ethnic-food'],
    tips: ['Use French for labels and ideally for first contact.', 'Rungis wholesale market is a key hub for fresh products.', 'SIAL Paris (every two years) is the major meeting point.'],
    faqs: [
      { q: 'Do I need French labels to export food to France?', a: 'Yes. Mandatory food information must be provided in French under EU and French rules.' },
      { q: 'What are the strongest food categories in France?', a: 'Gourmet, fresh produce, dairy, seafood, organic and ethnic foods all show strong import demand.' },
      { q: 'Which fair matters most for France?', a: 'SIAL Paris is the leading food fair in France and one of the largest worldwide.' },
    ],
  },
  {
    slug: 'italy',
    name: 'Italy',
    region: 'Europe',
    summary: 'A major processor and importer of raw materials, with a strong food-service sector.',
    intro: [
      'Italy is known as a food exporter, but it is also a large importer of raw materials for its processing industry: grains, coffee, nuts, olive oil, seafood and meat.',
      'Italian buyers include processors, importers, food-service distributors and retail groups, with demand concentrated in the north.',
    ],
    authority: 'Ministry of Health, within EU food law',
    rules: ['EU food law and FIC labelling, in Italian', 'Origin labelling rules for some products', 'IFS / BRCGS common', 'Sanitary certificates for animal products'],
    fairs: ['Cibus (Parma)', 'TuttoFood (Milan)', 'HOST Milano', 'Marca (Bologna, private label)'],
    hubs: ['Milan', 'Verona', 'Bologna', 'Naples', 'Genoa'],
    strong: ['tea-coffee', 'fish-seafood', 'fruits-vegetables', 'olive-oil-vinegar', 'grains-rice', 'meat-products'],
    tips: ['Target processors for raw materials, distributors for finished goods.', 'Coffee, nuts and seafood are significant import needs.', 'Northern Italy concentrates most importers.'],
    faqs: [
      { q: 'Does Italy import food?', a: 'Yes. Italy imports large volumes of raw materials such as coffee, grains, nuts, seafood and meat for its food industry.' },
      { q: 'Which Italian fairs should exporters attend?', a: 'Cibus in Parma and TuttoFood in Milan are the main food fairs.' },
      { q: 'Where are Italian importers located?', a: 'Mostly in northern Italy, around Milan, Verona, Bologna and the main ports.' },
    ],
  },
  {
    slug: 'spain',
    name: 'Spain',
    region: 'Europe',
    summary: 'A large seafood and food-service market and a gateway to Southern Europe.',
    intro: [
      'Spain is one of the largest seafood markets in Europe and has a large food-service and tourism sector. It also imports grains, meat, dairy and processed foods.',
      'Importers in Barcelona, Madrid, Valencia and Vigo serve both domestic and re-export markets.',
    ],
    authority: 'Spanish Agency for Food Safety and Nutrition (AESAN), within EU food law',
    rules: ['EU food law and FIC labelling, in Spanish', 'IUU catch certificates for seafood', 'IFS / BRCGS for retail', 'Sanitary certificates for animal products'],
    fairs: ['Alimentaria (Barcelona)', 'Seafood Expo Global (Barcelona)', 'Salón Gourmets (Madrid)', 'Fruit Attraction (Madrid)'],
    hubs: ['Madrid', 'Barcelona', 'Valencia', 'Vigo', 'Algeciras'],
    strong: ['fish-seafood', 'frozen-food', 'meat-products', 'grains-rice', 'dairy-products', 'gourmet-food'],
    tips: ['Seafood exporters should prioritise Vigo and Barcelona.', 'Food service and tourism drive seasonal demand.', 'Alimentaria and Seafood Expo Global are key events.'],
    faqs: [
      { q: 'Is Spain a big seafood importer?', a: 'Yes. Spain is one of the largest seafood consumers and importers in Europe.' },
      { q: 'Which fair is best for Spain?', a: 'Alimentaria in Barcelona for food in general, Seafood Expo Global for seafood.' },
      { q: 'Do I need Spanish labels?', a: 'Yes. Mandatory food information must be in Spanish for products sold in Spain.' },
    ],
  },
  {
    slug: 'netherlands',
    name: 'Netherlands',
    region: 'Europe',
    summary: "Europe's trade and logistics hub, re-exporting food across the continent.",
    intro: [
      'The Netherlands is a leading gateway for food entering Europe. Rotterdam and the Dutch trading houses import fruit, vegetables, nuts, spices, cocoa and many other products for re-export.',
      'Dutch importers are international, efficient and price-aware, and many buy for several European countries at once.',
    ],
    authority: 'Netherlands Food and Consumer Product Safety Authority (NVWA), within EU food law',
    rules: ['EU food law and import controls at Rotterdam', 'FIC labelling (Dutch for local retail)', 'GlobalG.A.P. and BRCGS common', 'Strong organic and sustainability focus'],
    fairs: ['PLMA World of Private Label (Amsterdam)', 'Fruit Logistica (Berlin, key for Dutch traders)', 'Horecava (Amsterdam)', 'Anuga (Cologne)'],
    hubs: ['Rotterdam', 'Amsterdam', 'Barendrecht', 'Venlo', 'Utrecht'],
    strong: ['fruits-vegetables', 'spices-herbs', 'confectionery-snacks', 'organic-health-food', 'tea-coffee', 'fish-seafood'],
    tips: ['Use Dutch traders to reach several EU markets at once.', 'English is widely accepted in business.', 'Be competitive and precise on logistics and specs.'],
    faqs: [
      { q: 'Why export food to the Netherlands?', a: 'The Netherlands is a major EU gateway: many Dutch importers re-export to other European countries.' },
      { q: 'Can I do business in English with Dutch importers?', a: 'Yes. English is widely used in Dutch international trade.' },
      { q: 'Which port handles most food imports?', a: 'Rotterdam is the main port of entry for food into the EU.' },
    ],
  },
  {
    slug: 'belgium',
    name: 'Belgium',
    region: 'Europe',
    summary: 'A compact, multilingual market and logistics base next to France, Germany and the Netherlands.',
    intro: [
      'Belgium is a compact but wealthy market with major ports (Antwerp, Zeebrugge) and a strong food-processing industry, notably in chocolate, frozen vegetables and seafood.',
      'Belgian importers often cover Benelux and neighbouring markets, and work in French, Dutch and English.',
    ],
    authority: 'Federal Agency for the Safety of the Food Chain (FASFC/AFSCA), within EU food law',
    rules: ['EU food law and FIC labelling (French and Dutch)', 'BRCGS / IFS common', 'Sanitary certificates for animal products', 'Organic per EU rules'],
    fairs: ['SIAL Paris (nearby)', 'Anuga (Cologne, nearby)', 'Horeca Expo (Ghent)', 'Seafood Expo Global (Barcelona)'],
    hubs: ['Antwerp', 'Brussels', 'Ghent', 'Zeebrugge', 'Liège'],
    strong: ['confectionery-snacks', 'frozen-food', 'fish-seafood', 'fruits-vegetables', 'ethnic-food', 'honey-sugar-spreads'],
    tips: ['Prepare bilingual labels (French and Dutch).', 'Antwerp is a key entry point for many products.', 'Belgian importers often supply Benelux as a whole.'],
    faqs: [
      { q: 'Which languages are needed for Belgian food labels?', a: 'Labels generally need French and Dutch (and German in some areas).' },
      { q: 'Is Belgium a good entry to Europe?', a: 'Yes. Its ports and central location make it a convenient base for Benelux and neighbouring markets.' },
      { q: 'What food sectors are strong in Belgium?', a: 'Chocolate and confectionery, frozen vegetables, seafood and ethnic foods.' },
    ],
  },
  {
    slug: 'united-kingdom',
    name: 'United Kingdom',
    region: 'Europe',
    summary: 'A large import-dependent market with its own post-Brexit food rules.',
    intro: [
      'The United Kingdom imports a large share of its food, making it one of the most attractive markets for exporters. Retail is concentrated, and there is a strong ethnic food and food-service sector.',
      'Since Brexit, the UK applies its own import controls, labelling and certification requirements, separate from the EU.',
    ],
    authority: 'Food Standards Agency (FSA) and Food Standards Scotland',
    rules: ['UK-specific import controls and documentation', 'UK labelling rules (importer address in the UK)', 'BRCGS is the reference standard', 'Sanitary and phytosanitary checks for many products'],
    fairs: ['IFE London', 'Speciality & Fine Food Fair (London)', 'Natural & Organic Products Europe (London)', 'Lunar Asian food fairs'],
    hubs: ['London', 'Manchester', 'Birmingham', 'Felixstowe', 'Leicester'],
    strong: ['ethnic-food', 'fruits-vegetables', 'confectionery-snacks', 'frozen-food', 'grains-rice', 'soft-drinks-juice'],
    tips: ['Check UK-specific import requirements, separate from the EU.', 'BRCGS certification is highly valued.', 'Ethnic and food-service channels are strong entry points.'],
    faqs: [
      { q: 'Are UK food import rules the same as the EU?', a: 'No. Since Brexit, the UK has its own import controls and labelling requirements.' },
      { q: 'Which certification matters in the UK?', a: 'BRCGS is the leading food safety standard for UK retail.' },
      { q: 'What are the best channels in the UK?', a: 'Ethnic wholesalers, food service and specialty retail are common entry points.' },
    ],
  },
  {
    slug: 'united-states',
    name: 'United States',
    region: 'North America',
    summary: "The world's largest food import market, with strict FDA and USDA requirements.",
    intro: [
      'The United States is the largest food importing country in the world, with demand in every category from specialty coffee to seafood, spices, olive oil and ethnic foods.',
      'Market entry requires FDA facility registration for most foods, compliance with FSMA rules (including the Foreign Supplier Verification Program on the importer side) and US-specific labelling.',
    ],
    authority: 'Food and Drug Administration (FDA) and USDA (meat, poultry, organic)',
    rules: ['FDA food facility registration and prior notice', 'FSMA and FSVP requirements', 'US nutrition labelling format', 'USDA FSIS rules for meat and poultry; USDA NOP for organic'],
    fairs: ['Summer Fancy Food Show (New York)', 'Natural Products Expo West (Anaheim)', 'Seafood Expo North America (Boston)', 'Sweets & Snacks Expo'],
    hubs: ['New York / New Jersey', 'Los Angeles', 'Miami', 'Chicago', 'Houston'],
    strong: ['spices-herbs', 'tea-coffee', 'fish-seafood', 'olive-oil-vinegar', 'gourmet-food', 'organic-health-food'],
    tips: ['Register your facility with the FDA before shipping.', 'Adapt labels to the US Nutrition Facts format.', 'Regional distributors are often easier to reach than national chains.'],
    faqs: [
      { q: 'What is needed to export food to the US?', a: 'Typically FDA facility registration, prior notice for shipments, compliant US labelling and an importer meeting FSVP requirements.' },
      { q: 'Is the US the largest food import market?', a: 'Yes. The United States is the world’s largest food importer by value.' },
      { q: 'Which US fair suits specialty food?', a: 'The Summer Fancy Food Show in New York is the leading specialty food event.' },
    ],
  },
  {
    slug: 'united-arab-emirates',
    name: 'United Arab Emirates',
    region: 'Middle East',
    summary: "A food re-export hub for the Gulf, Middle East and Africa, home of Gulfood.",
    intro: [
      'The UAE imports most of its food and Dubai acts as a re-export hub for the Gulf, Middle East, Africa and Central Asia. Importers range from large trading groups to specialised distributors.',
      'Halal requirements, Arabic labelling and product registration are key steps for market entry.',
    ],
    authority: 'Ministry of Climate Change and Environment (MOCCAE) and emirate-level food authorities (e.g. Dubai Municipality)',
    rules: ['Halal certification for meat and many products', 'Arabic labelling (with English accepted alongside)', 'Product registration with local authorities', 'Shelf-life and date labelling rules'],
    fairs: ['Gulfood (Dubai)', 'Gulfood Manufacturing (Dubai)', 'SIAL Middle East (Abu Dhabi)', 'Speciality Food Festival (Dubai)'],
    hubs: ['Dubai', 'Jebel Ali', 'Abu Dhabi', 'Sharjah'],
    strong: ['grains-rice', 'fruits-vegetables', 'spices-herbs', 'dairy-products', 'meat-products', 'confectionery-snacks'],
    tips: ['Gulfood in Dubai is the key annual meeting point.', 'Use a recognised Halal certifier.', 'Dubai importers can open doors to wider GCC and African markets.'],
    faqs: [
      { q: 'Why target the UAE?', a: 'The UAE imports most of its food and re-exports widely across the Gulf, Middle East and Africa.' },
      { q: 'Is Halal certification required?', a: 'For meat and many food products, yes. Use a certifier recognised by UAE authorities.' },
      { q: 'What is Gulfood?', a: 'Gulfood is a major annual food trade fair held in Dubai.' },
    ],
  },
  {
    slug: 'saudi-arabia',
    name: 'Saudi Arabia',
    region: 'Middle East',
    summary: 'The largest food market in the Gulf, with fast-growing retail and food service.',
    intro: [
      'Saudi Arabia is the largest food market in the GCC and imports a large share of its needs, from rice, grains and meat to dairy, confectionery and processed foods.',
      'Retail modernisation and a booming food-service sector create opportunities, with SFDA registration and Halal compliance as prerequisites.',
    ],
    authority: 'Saudi Food and Drug Authority (SFDA)',
    rules: ['SFDA product and facility requirements', 'Halal certification from an SFDA-recognised body', 'Arabic labelling (bilingual common)', 'Gulf (GSO) standards'],
    fairs: ['Saudi Food Show (Riyadh)', 'Foodex Saudi (Jeddah)', 'Gulfood (Dubai)', 'HORECA Riyadh'],
    hubs: ['Riyadh', 'Jeddah', 'Dammam'],
    strong: ['grains-rice', 'meat-products', 'dairy-products', 'confectionery-snacks', 'frozen-food', 'baby-food'],
    tips: ['Check SFDA requirements and Halal recognition early.', 'Ramadan drives seasonal demand: plan months ahead.', 'Distributors in Riyadh, Jeddah and Dammam cover different regions.'],
    faqs: [
      { q: 'Who regulates food imports in Saudi Arabia?', a: 'The Saudi Food and Drug Authority (SFDA).' },
      { q: 'Is Saudi Arabia a big food importer?', a: 'Yes. It is the largest food market in the Gulf and imports a large share of its food.' },
      { q: 'When should I plan Ramadan shipments?', a: 'Several months in advance, as importers stock up ahead of the season.' },
    ],
  },
  {
    slug: 'poland',
    name: 'Poland',
    region: 'Europe',
    summary: 'A fast-growing Central European market and food-processing powerhouse.',
    intro: [
      'Poland is one of the largest food markets in Central Europe, with a strong processing industry and growing demand for imported products such as tropical fruit, coffee, seafood, spices and specialty foods.',
      'Discounters and modern retail chains dominate, alongside wholesalers serving traditional trade.',
    ],
    authority: 'Chief Sanitary Inspectorate (GIS), within EU food law',
    rules: ['EU food law and FIC labelling, in Polish', 'IFS / BRCGS common', 'Sanitary certificates for animal products', 'Organic per EU rules'],
    fairs: ['WorldFood Poland (Warsaw)', 'Polagra Food (Poznań)', 'Anuga (Cologne)', 'PLMA Amsterdam'],
    hubs: ['Warsaw', 'Poznań', 'Gdańsk / Gdynia', 'Wrocław', 'Kraków'],
    strong: ['fruits-vegetables', 'tea-coffee', 'fish-seafood', 'spices-herbs', 'sports-nutrition', 'pet-food'],
    tips: ['Polish-language labels are mandatory.', 'Discounters and private label offer volume.', 'Polish importers often re-export to neighbouring countries.'],
    faqs: [
      { q: 'Is Poland a good market for food exporters?', a: 'Yes. Poland is a large and growing Central European market with strong import demand.' },
      { q: 'Which fair is best for Poland?', a: 'WorldFood Poland in Warsaw and Polagra in Poznań.' },
      { q: 'Do I need Polish labels?', a: 'Yes. Mandatory food information must be in Polish.' },
    ],
  },
  {
    slug: 'canada',
    name: 'Canada',
    region: 'North America',
    summary: 'A diverse, import-friendly market with bilingual labelling rules.',
    intro: [
      'Canada imports a wide range of foods, supported by a multicultural population and strong demand for ethnic, organic and specialty products.',
      'Exporters need to comply with the Safe Food for Canadians Regulations and bilingual (English and French) labelling.',
    ],
    authority: 'Canadian Food Inspection Agency (CFIA)',
    rules: ['Safe Food for Canadians Regulations (licensed importers)', 'Bilingual English/French labelling', 'Canadian nutrition facts format', 'Canada Organic Regime for organic products'],
    fairs: ['SIAL Canada (Montreal/Toronto)', 'Grocery & Specialty Food West (Vancouver)', 'RC Show (Toronto)', 'Summer Fancy Food Show (New York)'],
    hubs: ['Toronto', 'Montreal', 'Vancouver', 'Calgary'],
    strong: ['ethnic-food', 'fruits-vegetables', 'organic-health-food', 'fish-seafood', 'tea-coffee', 'pasta-noodles'],
    tips: ['Prepare bilingual labels from the start.', 'Work with a licensed Canadian importer.', 'Ethnic food demand is strong in Toronto and Vancouver.'],
    faqs: [
      { q: 'Do Canadian food labels need to be bilingual?', a: 'Yes. Most food labels must be in both English and French.' },
      { q: 'Who regulates food imports in Canada?', a: 'The Canadian Food Inspection Agency (CFIA).' },
      { q: 'Which fair suits Canada?', a: 'SIAL Canada is the main food trade fair in the country.' },
    ],
  },
];
