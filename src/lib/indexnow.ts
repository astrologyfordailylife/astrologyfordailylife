import sitemap from '@/app/sitemap';

export const INDEXNOW_HOST = 'www.astrologyfordailylife.com';
export const INDEXNOW_KEY = 'c65d5a54067f47caa8beec31eca12d18';
export const INDEXNOW_ENDPOINT = 'https://api.indexnow.org/indexnow';

export function getIndexNowUrls(): string[] {
  const urls = sitemap()
    .map((entry) => entry.url)
    .filter((url): url is string => typeof url === 'string');

  const unique = new Set<string>();
  for (const url of urls) {
    let parsed: URL;
    try {
      parsed = new URL(url);
    } catch (error) {
      throw new Error(`Invalid URL in sitemap: ${url}`, { cause: error });
    }

    if (parsed.protocol !== 'https:' || parsed.hostname !== INDEXNOW_HOST) {
      throw new Error(`Unexpected host or protocol in sitemap URL: ${url}`);
    }

    unique.add(parsed.toString());
  }

  return [...unique];
}
