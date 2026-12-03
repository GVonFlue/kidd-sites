import { NextResponse } from 'next/server';

// Host-based routing, Build Standard §5.
// Order matters: the last entry is the fallback for unknown hosts.
const DOMAIN_MAP = [
  { match: 'cornerstonemgmt', brand: 'cornerstone' },
  { match: 'agentkidd', brand: 'agent' },
];

const BRANDS = DOMAIN_MAP.map((d) => d.brand);
const DEFAULT_BRAND = DOMAIN_MAP[DOMAIN_MAP.length - 1].brand;

/**
 * TEMPORARY REVIEW MODE.
 *
 * Set ALLOW_BRAND_OVERRIDE=1 in Vercel to make ?brand= work in production.
 *
 * This exists for exactly one situation: the site is deployed and the domains
 * are not pointed yet. Without it the .vercel.app URL can only ever show Agent
 * Kidd, because brand routing comes from the Host header and there is only one
 * host. With it, reviewers can reach both brands on the preview URL.
 *
 * The override only ever works on a non-production host (the .vercel.app URLs).
 * On agentkidd.com and cornerstonemgmt.co the Host header decides, always.
 */
const REVIEW_MODE = process.env.ALLOW_BRAND_OVERRIDE === '1';

/**
 * NOINDEX RULE (launch check W8/W14, fixed 2026-12-03).
 *
 * Any host that is not one of the two real domains (every *.vercel.app preview
 * and production alias) is served `X-Robots-Tag: noindex, nofollow`, so those
 * URLs can never compete with the real domains in search.
 *
 * The real domains are NEVER noindexed. Before this fix the header was tied to
 * REVIEW_MODE, which was still on in production after DNS was pointed, so both
 * live domains were telling Google to drop every page.
 */
function isRealDomain(host) {
  return DOMAIN_MAP.some((d) => host.includes(d.match));
}

export function middleware(request) {
  const url = request.nextUrl.clone();

  // Brand override: always available in development, and in production only
  // while REVIEW_MODE is deliberately switched on.
  // Pinned to a cookie so navigation inside the site stays on that brand.
  const requested = url.searchParams.get('brand');
  const cookieBrand = request.cookies.get('brand')?.value;
  const host = request.headers.get('host') || '';
  const realDomain = isRealDomain(host);
  const overrideAllowed = !realDomain && (process.env.NODE_ENV !== 'production' || REVIEW_MODE);

  let brand;
  let setCookie = null;

  if (overrideAllowed && requested && BRANDS.includes(requested)) {
    brand = requested;
    setCookie = requested;
  } else {
    const entry = DOMAIN_MAP.find((d) => host.includes(d.match));
    if (entry) {
      brand = entry.brand;
    } else if (overrideAllowed && cookieBrand && BRANDS.includes(cookieBrand)) {
      brand = cookieBrand;
    } else {
      brand = DEFAULT_BRAND;
    }
  }

  // Already rewritten — don't double-prefix.
  if (url.pathname === `/${brand}` || url.pathname.startsWith(`/${brand}/`)) {
    const passthrough = NextResponse.next();
    if (!realDomain) passthrough.headers.set('x-robots-tag', 'noindex, nofollow');
    return passthrough;
  }

  url.searchParams.delete('brand');
  url.pathname = `/${brand}${url.pathname === '/' ? '' : url.pathname}`;

  const res = NextResponse.rewrite(url);
  if (setCookie) res.cookies.set('brand', setCookie, { path: '/', httpOnly: false });
  // Keep preview and alias URLs out of search. Never the real domains.
  if (!realDomain) res.headers.set('x-robots-tag', 'noindex, nofollow');
  return res;
}

// Must exclude /api, /_next and static files or API routes and assets break.
export const config = {
  matcher: ['/((?!api|_next|.*\\..*).*)'],
};
