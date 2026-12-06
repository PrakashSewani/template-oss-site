import type { APIRoute } from 'astro';

// Absolute sitemap URL is required by the robots.txt spec, so this is generated from `site` rather than shipped as a static file.
export const GET: APIRoute = ({ site }) => {
  const sitemap = new URL('/sitemap-index.xml', site);
  return new Response(`User-agent: *\nAllow: /\n\nSitemap: ${sitemap.href}\n`, {
    headers: { 'Content-Type': 'text/plain; charset=utf-8' },
  });
};
