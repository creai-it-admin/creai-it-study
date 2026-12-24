import { DECK_CSP, streamMedia } from '@/lib/storage';

// Publish only the one deck chosen for the application page: the 여울 3기 recruiting deck (16 slides).
// It replaced Foundation OT v2 (library/211cc024-…/decks/72c9bb61-….html) here on 2026-12-24.
// Other uploads remain private until explicitly selected for publication.
const PUBLIC_OT_PATH = 'apply/intro/dc3dd8a2-01e4-4be9-83cc-4b7db4e61e5f.html';
const PUBLIC_OT_ETAG = '"intro-dc3dd8a2-01e4-4be9-83cc-4b7db4e61e5f"';
const CACHE_CONTROL = 'public, max-age=3600, s-maxage=86400, stale-while-revalidate=604800';

export async function GET(req: Request) {
  if (req.headers.get('if-none-match') === PUBLIC_OT_ETAG) {
    return new Response(null, {
      status: 304,
      headers: { ETag: PUBLIC_OT_ETAG, 'Cache-Control': CACHE_CONTROL },
    });
  }
  try {
    const stream = await streamMedia(PUBLIC_OT_PATH);
    return new Response(stream, {
      headers: {
        'Content-Type': 'text/html; charset=utf-8',
        'Content-Security-Policy': DECK_CSP,
        'Cache-Control': CACHE_CONTROL,
        ETag: PUBLIC_OT_ETAG,
        'X-Content-Type-Options': 'nosniff',
        'Referrer-Policy': 'no-referrer',
      },
    });
  } catch {
    return new Response('소개 자료를 불러오지 못했습니다. 잠시 후 다시 시도해 주세요.', {
      status: 502,
      headers: { 'Content-Type': 'text/plain; charset=utf-8', 'Cache-Control': 'no-store' },
    });
  }
}
