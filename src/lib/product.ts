import config from '../../product.config.json';

export type Product = typeof config;
export const product: Product = config;

export interface Release {
  version: string;
  name: string;
  url: string;
  date: string;
  notes: string;
}

/**
 * Latest releases of the product repo, fetched at BUILD time (the site is static).
 * Only public product repos expose releases without credentials; for everything else this
 * returns [] and the pages fall back to the copy in product.config.json.
 * Never throws: a failing GitHub call must not fail the site build.
 */
export async function getReleases(limit = 10): Promise<Release[]> {
  if (product.releases !== 'github' || !product.repo) return [];
  try {
    const res = await fetch(`https://api.github.com/repos/${product.repo}/releases?per_page=${limit}`, {
      headers: { Accept: 'application/vnd.github+json', 'User-Agent': 'site-build' },
    });
    if (!res.ok) return [];
    const data = (await res.json()) as Array<{ tag_name: string; name: string | null; html_url: string; published_at: string; body: string | null; draft: boolean }>;
    return data
      .filter((r) => !r.draft)
      .map((r) => ({
        version: r.tag_name,
        name: r.name || r.tag_name,
        url: r.html_url,
        date: r.published_at,
        notes: r.body ?? '',
      }));
  } catch {
    return [];
  }
}
