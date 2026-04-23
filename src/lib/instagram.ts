const INSTAGRAM_HOSTS = new Set([
  'instagram.com',
  'www.instagram.com',
  'instagr.am',
  'www.instagr.am',
]);

function decodeHtmlEntities(value: string) {
  return value
    .replace(/&amp;/g, '&')
    .replace(/&#x27;/g, "'")
    .replace(/&#39;/g, "'")
    .replace(/&quot;/g, '"');
}

export function normalizeInstagramPostUrl(rawUrl: string) {
  try {
    const parsed = new URL(String(rawUrl || '').trim());
    if (!INSTAGRAM_HOSTS.has(parsed.hostname.toLowerCase())) {
      return null;
    }

    const pathParts = parsed.pathname.split('/').filter(Boolean);
    if (pathParts.length < 2) {
      return null;
    }

    const resourceType = pathParts[0]?.toLowerCase();
    const supportedTypes = new Set(['p', 'reel', 'reels', 'tv']);
    if (!supportedTypes.has(resourceType)) {
      return null;
    }

    const normalized = new URL(
      `/${resourceType}/${pathParts[1]}/`,
      'https://www.instagram.com'
    );

    return normalized.toString();
  } catch {
    return null;
  }
}

export function isInstagramPostUrl(rawUrl: string) {
  return Boolean(normalizeInstagramPostUrl(rawUrl));
}

export async function resolveInstagramImage(rawUrl: string) {
  const normalizedUrl = normalizeInstagramPostUrl(rawUrl);
  if (!normalizedUrl) {
    throw new Error('La URL de Instagram no es valida.');
  }

  const response = await fetch(normalizedUrl, {
    headers: {
      'user-agent':
        'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0.0.0 Safari/537.36',
      accept:
        'text/html,application/xhtml+xml,application/xml;q=0.9,image/avif,image/webp,*/*;q=0.8',
      'accept-language': 'es-ES,es;q=0.9,en;q=0.8',
      'cache-control': 'no-cache',
    },
  });

  if (!response.ok) {
    throw new Error('Instagram no devolvio una pagina valida para ese enlace.');
  }

  const html = await response.text();
  const patterns = [
    /<meta[^>]+property=["']og:image["'][^>]+content=["']([^"']+)["']/i,
    /<meta[^>]+content=["']([^"']+)["'][^>]+property=["']og:image["']/i,
  ];

  for (const pattern of patterns) {
    const match = html.match(pattern);
    const imageUrl = match?.[1] ? decodeHtmlEntities(match[1]) : '';
    if (imageUrl) {
      return {
        imageUrl,
        sourceUrl: normalizedUrl,
      };
    }
  }

  throw new Error('No se pudo extraer la foto de esa publicacion de Instagram.');
}
