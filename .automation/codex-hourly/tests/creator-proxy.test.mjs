import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs/promises';

const source = await fs.readFile(new URL('../../../functions/_lib/proxy.js', import.meta.url), 'utf8');
const { onRequest } = await import('data:text/javascript;base64,' + Buffer.from(source).toString('base64'));

test('creator search proxy permits only its anonymous public read route', async t => {
  const calls = [];
  t.mock.method(globalThis, 'fetch', async (url, init) => {
    calls.push({ url, init });
    return new Response('{"total":0,"results":[]}', { headers: { 'set-cookie': 'fixture=secret', 'content-type': 'application/json' } });
  });
  const request = (path, method = 'GET') => onRequest({ request: new Request('https://example.test' + path, { method, headers: { authorization: 'fixture-token', cookie: 'fixture=1', accept: 'application/json' } }) });
  const result = await request('/v3/creators/search?query=%40crackthrough&offset=0&limit=20');
  assert.equal(result.status, 200);
  assert.equal(calls[0].url, 'https://api.tuforums.com/v3/creators/search?query=%40crackthrough&offset=0&limit=20');
  assert.equal(calls[0].init.headers.get('authorization'), null);
  assert.equal(calls[0].init.headers.get('cookie'), null);
  assert.equal(calls[0].init.headers.get('accept'), 'application/json');
  assert.equal(result.headers.get('set-cookie'), null);
  assert.equal((await request('/v3/creators/search', 'POST')).status, 405);
  assert.equal((await request('/v3/creators/search', 'DELETE')).status, 405);
  assert.equal((await request('/v3/creators/me')).status, 404);
  assert.equal((await request('/v3/creators/1143/follow', 'POST')).status, 404);
  assert.equal(calls.length, 1);
  const options = await request('/v3/creators/search', 'OPTIONS');
  assert.equal(options.status, 204);
  assert.equal(options.headers.get('access-control-allow-methods'), 'GET,HEAD,OPTIONS');
  await request('/v3/creators/search', 'HEAD');
  assert.equal(calls[1].init.method, 'HEAD');
  await request('/v3/players/leaderboard');
  assert.equal(calls[2].init.headers.get('authorization'), 'fixture-token');
  assert.equal(calls[2].init.headers.get('cookie'), 'fixture=1');
});
