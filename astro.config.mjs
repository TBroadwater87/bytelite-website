import { defineConfig } from "astro/config";
import tailwind from "@astrojs/tailwind";
import sitemap from "@astrojs/sitemap";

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

export default defineConfig({
  site: SITE_ORIGIN,
  integrations: [
    tailwind({ applyBaseStyles: false }),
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
  compressHTML: true,
  prefetch: {
    prefetchAll: true
  },
});
