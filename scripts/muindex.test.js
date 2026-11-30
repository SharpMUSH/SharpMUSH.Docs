import assert from 'node:assert/strict';
import test from 'node:test';
import { fetchGames, splitByReach, toGame, webAddress, joinLine, reachedAgo, cacheHeaders } from '../src/lib/muindex.js';

const now = new Date('2026-11-30T12:00:00Z');

const row = (over = {}) => ({
  name: 'SharpMUSH Community',
  url: '/g/sharpmush-community',
  codebase: 'SharpMUSH 1.1.2',
  playersNow: 14,
  playersNowState: 'declared',
  playersNowProvenance: { age: '1h' },
  lastReachableAt: '2026-11-30T11:00:00Z',
  endpoints: [
    { host: 'old.example', port: 23, kind: 'telnet', state: 'gone' },
    { host: 'telnet.sharpmush.com', port: 4201, kind: 'telnet', state: 'active' },
  ],
  fields: {
    ssl: { value: '4203' },
    status: { value: 'Open Beta' },
    genre: { value: 'Modern' },
    website: { value: 'mush.sharpmush.com' },
  },
  ...over,
});

test('a row becomes the connect line, facts and MUIndex page the page prints', () => {
  assert.deepEqual(toGame(row()), {
    name: 'SharpMUSH Community',
    page: 'https://mu-index.com/g/sharpmush-community',
    address: 'telnet.sharpmush.com 4201',
    tlsPort: '4203',
    website: 'https://mush.sharpmush.com/',
    status: 'Open Beta',
    genre: 'Modern',
    version: 'SharpMUSH 1.1.2',
    players: 14,
    playersSource: 'reported by the game',
    playersAge: '1h',
    lastReachableAt: '2026-11-30T11:00:00Z',
  });
});

test('a row without details or a count says unknown rather than inventing values', () => {
  const game = toGame(row({ endpoints: null, fields: null, playersNow: null, playersNowState: 'unknown' }));
  assert.equal(game.address, null);
  assert.equal(game.website, null);
  assert.equal(game.players, null);
  assert.equal(game.playersSource, null);
});

test('only http and https websites are linked', () => {
  assert.equal(webAddress('javascript:alert(1)'), null);
  assert.equal(webAddress('http://game.example/'), 'http://game.example/');
  assert.equal(webAddress('game.example'), 'https://game.example/');
});

test('games not reached in 30 days, or never, are former', () => {
  const games = [
    toGame(row({ name: 'A' })),
    toGame(row({ name: 'B', lastReachableAt: '2026-10-01T00:00:00Z' })),
    toGame(row({ name: 'C', lastReachableAt: null })),
  ];
  const { recent, former } = splitByReach(games, now);
  assert.deepEqual(recent.map((g) => g.name), ['A']);
  assert.deepEqual(former.map((g) => g.name), ['B', 'C']);
});

test('the front page line counts other games, and says nothing with none', () => {
  assert.equal(joinLine(0), null);
  assert.equal(joinLine(1), 'Join 1 other game running SharpMUSH.');
  assert.equal(joinLine(7), 'Join 7 other games running SharpMUSH.');
});

test('reach reads as days, then as a date', () => {
  assert.equal(reachedAgo('2026-11-30T01:00:00Z', now), 'today');
  assert.equal(reachedAgo('2026-11-25T12:00:00Z', now), '5 days ago');
  assert.equal(reachedAgo('2026-08-01T00:00:00Z', now), '1 August 2026');
});

test('fetchGames asks for SharpMUSH games with details and pages to the total', async () => {
  const asked = [];
  const pages = [
    { generatedAt: 'g', total: 51, count: 50, games: Array.from({ length: 50 }, (_, i) => row({ name: `G${i}` })) },
    { generatedAt: 'g', total: 51, count: 1, games: [row({ name: 'G50' })] },
  ];
  const fetchImpl = async (url) => {
    asked.push(url);
    return { ok: true, json: async () => pages[asked.length - 1] };
  };
  const { games } = await fetchGames({ adult: true, fetchImpl });
  assert.equal(games.length, 51);
  assert.equal(asked.length, 2);
  const first = asked[0].searchParams;
  assert.equal(first.get('codebase'), 'SharpMUSH');
  assert.equal(first.get('include'), 'details');
  assert.equal(first.get('adult'), '1');
  assert.equal(asked[1].searchParams.get('offset'), '50');
});

test('fetchGames sends the reader key only when one is set', async () => {
  const sent = [];
  const fetchImpl = async (url, init) => {
    sent.push(init.headers);
    return { ok: true, json: async () => ({ total: 0, count: 0, games: [] }) };
  };
  await fetchGames({ fetchImpl, readerKey: 'k' });
  await fetchGames({ fetchImpl, readerKey: null });
  assert.equal(sent[0]['x-mui-reader-key'], 'k');
  assert.equal('x-mui-reader-key' in sent[1], false);
});

test('fetchGames throws when MUIndex refuses, so the page shows the failure', async () => {
  const fetchImpl = async () => ({ ok: false, status: 429 });
  await assert.rejects(fetchGames({ fetchImpl }), /429/);
});

test('a failed read is cached for a minute, a good one for 15', () => {
  assert.match(cacheHeaders(true)['Netlify-CDN-Cache-Control'], /s-maxage=900/);
  assert.match(cacheHeaders(false)['Netlify-CDN-Cache-Control'], /s-maxage=60\b/);
});
