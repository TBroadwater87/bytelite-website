import { defineConfig } from "astro/config";
import sitemap from "@astrojs/sitemap";
import tailwindcss from "tailwindcss";
import autoprefixer from "autoprefixer";

const SITE_ORIGIN = "https://www.thebytelite.com";

export const DISCOVERABLE_ROUTES = [
  '/',
  '/research',
  '/research/machine-cognition',
  '/research/data-representation',
  '/research/vision',
  '/research/audio',
  '/research/milestones',
  '/research/approaches-to-ai',
  '/validation',
  '/products',
  '/celestial',
  '/compatibility-app',
  '/cordel-play',
  '/founder-access',
  '/support',
  '/supporter-pack',
  '/partnerships',
  '/licensing',
  '/about',
  '/contact',
  '/privacy',
  '/terms',
];

function routePathOfAbsoluteUrl(absoluteUrl) {
  return absoluteUrl.replace(/^https?:\/\/[^/]+/, '').replace(/\/$/, '') || '/';
}

// Browsers whose vendor prefixes the production CSS keeps. Without this list Vite's CSS minifier
// targets only the newest browsers and removes prefixes that older supported ones still need.
const SUPPORTED_BROWSERS_FOR_CSS = ['chrome111', 'edge111', 'firefox114', 'safari16.4', 'ios16.4'];

export default defineConfig({
  site: SITE_ORIGIN,
  integrations: [
    sitemap({
      filter: (pageUrl) => DISCOVERABLE_ROUTES.includes(routePathOfAbsoluteUrl(pageUrl)),
      serialize: (item) => {
        const routePath = routePathOfAbsoluteUrl(item.url);
        return { ...item, url: routePath === '/' ? `${SITE_ORIGIN}/` : `${SITE_ORIGIN}${routePath}` };
      },
    }),
  ],
  build: {
    inlineStylesheets: 'auto'
  },
  image: {
    service: {
      entrypoint: 'astro/assets/services/sharp'
    }
  },
  // The @astrojs/tailwind integration stops at Astro 5. These are the same two PostCSS plugins it
  // installed, in the same order, wired directly.
  vite: {
    css: { postcss: { plugins: [tailwindcss(), autoprefixer()] } },
    build: { cssTarget: SUPPORTED_BROWSERS_FOR_CSS },
  },
  compressHTML: true,
  prefetch: {
    prefetchAll: true
  },
});
