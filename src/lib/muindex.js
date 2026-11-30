// Games running SharpMUSH, read from MUIndex's public API (mu-index.com/about/api).
// The page and the front-page count are rendered on Netlify and cached there, so only Netlify
// calls MUIndex, at most once per cache window.

export const MUINDEX = 'https://mu-index.com';

// Where the API is read from: MUIndex itself, unless MUINDEX_API names a stand-in for local runs.
const API = (typeof process !== 'undefined' && process.env?.MUINDEX_API) || MUINDEX;

// MUIndex's reader key, set in Netlify's environment. With it, MUIndex's limits on filtered listings
// (which crawlers fill) don't apply; without it (local runs, forks) the page reads under those limits.
const READER_KEY = (typeof process !== 'undefined' && process.env?.MUINDEX_READER_KEY) || null;

// A game MUIndex reached within this many days is listed; one last reached longer ago is under Former.
export const RECENT_DAYS = 30;

// The most rows MUIndex returns per page when each row carries its addresses (include=details).
const PAGE = 50;

const DAY_MS = 24 * 60 * 60 * 1000;

/**
 * Every non-archived SharpMUSH game MUIndex knows, most players first.
 * Throws when MUIndex cannot be read; the caller shows that, never an empty list.
 */
export async function fetchGames({ adult = false, fetchImpl = fetch, timeoutMs = 8000, readerKey = READER_KEY } = {}) {
  const games = [];
  let generatedAt = null;
  for (let offset = 0; ; offset += PAGE) {
    const url = new URL('/api/games', API);
    url.searchParams.set('codebase', 'SharpMUSH');
    url.searchParams.set('sort', 'players');
    url.searchParams.set('include', 'details');
    url.searchParams.set('limit', String(PAGE));
    url.searchParams.set('offset', String(offset));
    if (adult) url.searchParams.set('adult', '1');

    const response = await fetchImpl(url, {
      headers: { accept: 'application/json', ...(readerKey ? { 'x-mui-reader-key': readerKey } : {}) },
      signal: AbortSignal.timeout(timeoutMs),
    });
    if (!response.ok) throw new Error(`MUIndex answered ${response.status}`);
    const body = await response.json();
    generatedAt ??= body.generatedAt ?? null;
    games.push(...(body.games ?? []));
    if (!body.count || offset + body.count >= (body.total ?? 0)) break;
  }
  return { games: games.map(toGame), generatedAt };
}

/** Splits games into those reached recently and the former ones, keeping MUIndex's order. */
export function splitByReach(games, now = new Date()) {
  const cutoff = now.getTime() - RECENT_DAYS * DAY_MS;
  const recent = [];
  const former = [];
  for (const game of games) {
    const reached = game.lastReachableAt ? Date.parse(game.lastReachableAt) : NaN;
    (reached >= cutoff ? recent : former).push(game);
  }
  return { recent, former };
}

/** One listing row reduced to what the page prints. */
export function toGame(row) {
  const fields = row.fields ?? {};
  const field = (key) => {
    const value = fields[key]?.value;
    return typeof value === 'string' && value.trim() !== '' ? value.trim() : null;
  };
  const telnet = (row.endpoints ?? [])
    .filter((e) => e.kind === 'telnet' && e.host && e.port)
    .sort((a, b) => (a.state === 'active' ? 0 : 1) - (b.state === 'active' ? 0 : 1))[0];
  const ssl = field('ssl');
  const provenance = row.playersNowProvenance;

  return {
    name: row.name,
    page: new URL(row.url, MUINDEX).href,
    address: telnet ? `${telnet.host} ${telnet.port}` : null,
    tlsPort: ssl && /^\d+$/.test(ssl) && ssl !== '0' && ssl !== '1' ? ssl : null,
    website: webAddress(field('website')),
    status: field('status'),
    genre: field('genre'),
    version: row.codebase ?? null,
    players: typeof row.playersNow === 'number' ? row.playersNow : null,
    playersSource: row.playersNowState === 'measured' ? 'counted by MUIndex'
      : row.playersNowState === 'declared' ? 'reported by the game' : null,
    playersAge: provenance?.age ?? null,
    lastReachableAt: row.lastReachableAt ?? null,
  };
}

/** A website a game reports, only when it is an http(s) address. */
export function webAddress(value) {
  if (!value) return null;
  try {
    const url = new URL(/^[a-z][a-z0-9+.-]*:/i.test(value) ? value : `https://${value}`);
    return url.protocol === 'https:' || url.protocol === 'http:' ? url.href : null;
  } catch {
    return null;
  }
}

/** "today", "yesterday", "5 days ago", or the date for anything older than a month. */
export function reachedAgo(iso, now = new Date()) {
  if (!iso) return null;
  const days = Math.floor((now.getTime() - Date.parse(iso)) / DAY_MS);
  if (days <= 0) return 'today';
  if (days === 1) return 'yesterday';
  if (days <= RECENT_DAYS) return `${days} days ago`;
  return new Date(iso).toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC' });
}

/** The front page's line, or null when there is no other game to join. */
export function joinLine(count) {
  if (count <= 0) return null;
  return `Join ${count} other ${count === 1 ? 'game' : 'games'} running SharpMUSH.`;
}

/** Cache headers: 15 minutes at Netlify's CDN, one minute when MUIndex could not be read. */
export function cacheHeaders(ok) {
  return {
    'Cache-Control': 'public, max-age=0, must-revalidate',
    'Netlify-CDN-Cache-Control': ok
      ? 'public, durable, s-maxage=900, stale-while-revalidate=3600'
      : 'public, durable, s-maxage=60',
  };
}
