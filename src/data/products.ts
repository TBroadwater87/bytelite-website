export type ProductAvailability =
  | 'private-development'
  | 'prototype'
  | 'planned'
  | 'not-available';

export const PRODUCT_AVAILABILITY_LABEL: Record<ProductAvailability, string> = {
  'private-development': 'In private development',
  prototype: 'Prototype stage',
  planned: 'Future concept',
  'not-available': 'Not available',
};

export type ProductKind = 'software' | 'physical' | 'future';

export interface ConsumerProduct {
  id: 'celestial' | 'compatibility-app' | 'party-game' | 'personal-representation-service';
  displayName: string;
  href: string;
  kind: ProductKind;
  category: string;
  oneLine: string;
  availability: ProductAvailability;
  availabilityDetail: string;
  whatExistsToday: readonly string[];
  whatDoesNotExist: readonly string[];
  audienceNotice?: string;
  /** Shown in the main catalog. Future concepts are listed separately and quietly. */
  featured: boolean;
}

export const CELESTIAL_NAME = 'ByteLite Celestial';
export const CELESTIAL_TAGLINE = 'Your stars. Your story. Every day.';
export const COMPATIBILITY_APP_NAME = 'Compatibility app';
export const PARTY_GAME_NAME = 'Cordel Play';
export const PERSONAL_REPRESENTATION_SERVICE_NAME = 'ByteLite Personal';

export const CONSUMER_PRODUCTS: readonly ConsumerProduct[] = [
  {
    id: 'celestial',
    displayName: CELESTIAL_NAME,
    href: '/celestial',
    kind: 'software',
    category: 'Android app',
    oneLine: 'Horoscope and Tarot for Android, with two original illustrated decks and their own stories.',
    availability: 'private-development',
    availabilityDetail:
      'In private development and owner testing on Android. There is no public download, store listing, beta sign-up or price yet.',
    whatExistsToday: [
      'A private Android development build with daily horoscopes, Tarot readings, a combined daily reading, a real shuffle, reflection prompts, reading history and a journal.',
      'Two original decks, Bridge of Dawn and Skyway to Infinity, in production.',
    ],
    whatDoesNotExist: ['A public release, download or beta.', 'A published price.', 'Music.'],
    featured: true,
  },
  {
    id: 'compatibility-app',
    displayName: COMPATIBILITY_APP_NAME,
    href: '/compatibility-app',
    kind: 'software',
    category: 'Mobile application',
    oneLine: 'A privacy-focused relationship and compatibility application.',
    availability: 'private-development',
    availabilityDetail:
      'Not publicly released. There is no app-store listing, public price or sign-up, and its public name will be announced before any release.',
    whatExistsToday: [
      'An application and supporting server under private development and internal testing.',
      'Privacy controls for data export, deletion and profile visibility under internal test.',
    ],
    whatDoesNotExist: ['A public release or public beta.', 'A published price.', 'Independent security or privacy review.'],
    featured: true,
  },
  {
    id: 'party-game',
    displayName: PARTY_GAME_NAME,
    href: '/cordel-play',
    kind: 'physical',
    category: 'Physical board game for adults',
    oneLine: 'A consent-first board game for adults.',
    availability: 'prototype',
    availabilityDetail:
      'Component designs and concept renderings exist. The game has not been manufactured, and no price, shipping date or preorder exists.',
    whatExistsToday: ['A draft rule book, card-back designs and a consent cup design.', 'Concept renderings of those components.'],
    whatDoesNotExist: [
      'Completed full-session playtesting.',
      'Manufacturing validation or manufactured inventory.',
      'A price, shipping date or refund process.',
      'Any way to buy or preorder it.',
    ],
    audienceNotice: 'Adults only (18+).',
    featured: true,
  },
  {
    id: 'personal-representation-service',
    displayName: PERSONAL_REPRESENTATION_SERVICE_NAME,
    href: '/licensing#models-heading',
    kind: 'future',
    category: 'Future concept',
    oneLine: 'A possible personal service built on the data representation research, if and when that research works.',
    availability: 'planned',
    availabilityDetail:
      'Depends on research that has not yet demonstrated net size reduction. Nothing can be bought, and no price is published.',
    whatExistsToday: ['A proposed commercial model, described on the licensing page.'],
    whatDoesNotExist: ['A working product.', 'A published price.', 'Any way to subscribe.'],
    featured: false,
  },
];

export const FEATURED_PRODUCTS = CONSUMER_PRODUCTS.filter((product) => product.featured);

export function consumerProduct(id: ConsumerProduct['id']): ConsumerProduct {
  const product = CONSUMER_PRODUCTS.find((candidate) => candidate.id === id);
  if (!product) throw new Error(`Unknown product: ${id}`);
  return product;
}

/** Celestial features, verified against the private development build of 19 December 2026. */
export type CelestialFeatureState = 'in-build' | 'planned';

export interface CelestialFeature {
  title: string;
  body: string;
  state: CelestialFeatureState;
}

export const CELESTIAL_FEATURES: readonly CelestialFeature[] = [
  { title: 'Your daily horoscope', body: 'A daily reading for your sign, a birth chart and sign compatibility, calculated on the phone.', state: 'in-build' },
  { title: 'Tarot, ten cards deep', body: 'The ten-card Celtic Cross, each position explained in plain language.', state: 'in-build' },
  { title: 'Stars and cards together', body: 'A combined daily reading where the cards speak to the day\'s horoscope.', state: 'in-build' },
  { title: 'A real shuffle', body: 'Riffle all 78 cards by hand and stop when it feels right.', state: 'in-build' },
  { title: 'Reflection, not prediction', body: 'Questions for each card to help you think it through, offered as reflection rather than forecast.', state: 'in-build' },
  { title: 'History and journal', body: 'Return to past readings and keep your own notes beside them.', state: 'in-build' },
  { title: 'Card library and stories', body: 'Every card with its meaning, and story chapters from both decks.', state: 'in-build' },
  { title: 'Private by default', body: 'Readings and personal details stay on the phone. No account is needed.', state: 'in-build' },
  { title: 'Music', body: 'Original ambient music for readings is being explored.', state: 'planned' },
];

export interface CelestialDeck {
  id: 'bridge-of-dawn' | 'skyway-to-infinity';
  name: string;
  /** Optional: shown only once the owner has cleared it for publication. */
  subtitle?: string;
  genre: string;
  hero?: string;
  description: string;
}

export const CELESTIAL_DECKS: readonly CelestialDeck[] = [
  {
    id: 'bridge-of-dawn',
    name: 'Bridge of Dawn',
    genre: 'Classical and medieval fantasy',
    description:
      'All 78 traditional cards, told as one continuous story set in a classical and medieval world.',
  },
  {
    id: 'skyway-to-infinity',
    name: 'Skyway to Infinity',
    subtitle: 'The Odyssey of Vega',
    genre: 'Futuristic science fantasy',
    hero: 'Vega',
    description:
      'All 78 traditional cards, retold as one continuous story of the far future. Vega travels with Glim, here in robotic form.',
  },
];
