import { CELESTIAL_NAME, COMPATIBILITY_APP_NAME, PARTY_GAME_NAME } from './products';
import { CUSTOMER_PORTAL_URL } from './commerce';

export interface NavigationLink {
  label: string;
  href: string;
  description?: string;
  badge?: string;
}

export interface NavigationGroup {
  label: string;
  href: string;
  links: readonly NavigationLink[];
}

export const PRODUCTS_MENU: NavigationGroup = {
  label: 'Products',
  href: '/products',
  links: [
    { label: CELESTIAL_NAME, href: '/celestial', description: 'Horoscope and Tarot for Android' },
    { label: COMPATIBILITY_APP_NAME, href: '/compatibility-app', description: 'Privacy-focused relationships' },
    { label: PARTY_GAME_NAME, href: '/cordel-play', description: 'Consent-first board game', badge: '18+' },
    { label: 'All products', href: '/products', description: 'Everything in development' },
  ],
};

export const RESEARCH_MENU: NavigationGroup = {
  label: 'Research',
  href: '/research',
  links: [
    { label: 'Research overview', href: '/research', description: 'Four programs, one standard of evidence' },
    { label: 'Machine Cognition', href: '/research/machine-cognition', description: 'Answers that show their sources' },
    { label: 'Data Representation', href: '/research/data-representation', description: 'Every byte, exactly' },
    { label: 'Vision', href: '/research/vision', description: 'The structure of images' },
    { label: 'Audio', href: '/research/audio', description: 'The structure of sound' },
    { label: 'Validation', href: '/validation', description: 'Who tested what, and how' },
    { label: 'Approaches to AI', href: '/research/approaches-to-ai', description: 'How this work differs, with sources' },
  ],
};

export const PRIMARY_LINKS: readonly NavigationLink[] = [
  { label: 'Discoveries', href: '/research/milestones' },
  { label: 'Partnerships', href: '/partnerships' },
  { label: 'About', href: '/about' },
];

export const FOOTER_GROUPS: readonly NavigationGroup[] = [
  {
    label: 'Products',
    href: '/products',
    links: [
      { label: CELESTIAL_NAME, href: '/celestial' },
      { label: COMPATIBILITY_APP_NAME, href: '/compatibility-app' },
      { label: `${PARTY_GAME_NAME} (18+)`, href: '/cordel-play' },
      { label: 'All products', href: '/products' },
      { label: 'Founder access', href: '/founder-access' },
      { label: 'Supporter Pack', href: '/supporter-pack' },
    ],
  },
  {
    label: 'Research',
    href: '/research',
    links: [
      { label: 'Overview', href: '/research' },
      { label: 'Machine Cognition', href: '/research/machine-cognition' },
      { label: 'Data Representation', href: '/research/data-representation' },
      { label: 'Vision', href: '/research/vision' },
      { label: 'Audio', href: '/research/audio' },
      { label: 'Discoveries', href: '/research/milestones' },
      { label: 'Validation', href: '/validation' },
    ],
  },
  {
    label: 'Company',
    href: '/about',
    links: [
      { label: 'About the founder', href: '/about' },
      { label: 'Partnerships', href: '/partnerships' },
      { label: 'Licensing', href: '/licensing' },
      { label: 'Help and support', href: '/support' },
      { label: 'Contact', href: '/contact' },
      ...(CUSTOMER_PORTAL_URL ? [{ label: 'Billing', href: '/billing' }] : []),
    ],
  },
  {
    label: 'Legal',
    href: '/terms',
    links: [
      { label: 'Privacy', href: '/privacy' },
      { label: 'Terms', href: '/terms' },
      { label: 'Responsible disclosure', href: '/responsible-disclosure' },
    ],
  },
];
