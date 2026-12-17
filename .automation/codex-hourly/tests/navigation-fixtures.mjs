// Synthetic data on normal routes; /real/ serves the app unchanged for live API checks.
// Run with node, then open localhost:8766/passes.html.
import http from 'node:http';
import fs from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const root = fileURLToPath(new URL('../../../', import.meta.url));
const allowed = new Set(['passes.html', 'level.html', 'index.html', 'creators.html', 'assets/creators.js', 'assets/common.js', 'assets/common.css', 'assets/passes.js', 'assets/level-compare.js', 'assets/level.css', 'assets/index.css', 'statistics.html', 'assets/statistics.js', 'assets/statistics.css']);

function fixtures() {
  if (new URLSearchParams(location.search).has('fixtureClipboardBlocked')) {
    Object.defineProperty(navigator, 'clipboard', { value: { writeText: async () => { throw new Error('Synthetic clipboard denial'); } } });
  }
  const panel = document.createElement('aside');
  panel.style = 'margin:64px 16px 16px;padding:12px;border:2px solid #555';
  panel.innerHTML = '<strong>受控导航测试：全部 API 为合成数据</strong><p>搜索：empty 空集；error 503；cards 长名/零值/缺失/链接；slow 延迟。比较：5550正常，5551缺失，5552零值/空标签，5553不存在，5554延迟，5555错误，5556空响应，5557无效标签，5558同名与长名。</p><details><summary>请求记录</summary><pre id=fixtureLog></pre></details>';
  document.body.prepend(panel);
  const level = { id: 5549, song: '测试 & +/# 谱面', artist: 'Fixture Artist', difficulty: { id: 1, name: 'P13', color: '#567abc', baseScore: 100 }, tilecount: 692, bpm: 160, levelLengthInMs: 132000 };
  level.tags = [{ id: 1, name: 'Common tag', group: 'VFX' }, { id: 1, name: 'Duplicate ignored', group: 'VFX' }, { id: 2, name: 'Current only', group: 'Play Style' }];
  const currentTagMode = new URLSearchParams(location.search).get('fixtureCurrentTags');
  if (currentTagMode === 'missing') delete level.tags;
  if (currentTagMode === 'empty') level.tags = [];
  const judgementExamples = [
    { ePerfect: 0, perfect: 0, perfectMinus: 0, perfectPlus: 0, lPerfect: 0, earlyDouble: 0, earlySingle: 0, lateSingle: 0, lateDouble: 0 },
    { perfect: 100 }, {}, null, [],
    { perfect: false, earlyDouble: [], ePerfect: '', lateDouble: {} }
  ];
  const rows = Array.from({ length: 96 }, (_, i) => ({
    id: 10000 + i, levelId: level.id, level, playerId: i % 5 + 1, player: { name: 'Fixture ' + (i % 5 + 1) },
    vidUploadTime: new Date(Date.parse('2026-12-12T06:00:00Z') - i * 1800000).toISOString(),
    accuracy: 0.98 + (i % 3) * 0.005, speed: i % 2 ? 1.2 : 1, scoreV2: 100 + i,
    judgements: i < judgementExamples.length ? judgementExamples[i] : { perfect: 100 }
  }));
  const requests = [];
  window.fetch = async (url, options) => {
    const parsed = new URL(url, location.href);
    const params = parsed.searchParams;
    requests.push(parsed.pathname + parsed.search + ' credentials=' + options?.credentials);
    document.getElementById('fixtureLog').textContent = requests.join('\n');
    if (parsed.pathname === '/v3/creators/search') {
      const query = params.get('query') || '';
      if (query === 'error') return new Response('', { status: 503 });
      if (query === 'malformed') return Response.json({ total: 'invalid', results: [] });
      if (query === 'null') return Response.json(null);
      if (query === 'badrow') return Response.json({ total: 1, results: [null] });
      if (query === 'slow') await new Promise(resolve => setTimeout(resolve, 4000));
      const creators = Array.from({ length: 45 }, (_, i) => ({ id: 1143 + i, name: 'Fixture Creator ' + (i + 1), user: { username: 'fixture' + i }, chartsTotal: i, totalChartClears: i * 10, totalChartLikes: i }));
      creators[0] = { ...creators[0], name: '<img src=x onerror=alert(1)> 长名'.repeat(10) };
      creators[1] = { ...creators[1], name: 'A'.repeat(240), user: null, chartsTotal: null, totalChartClears: '', totalChartLikes: false };
      creators[2] = { ...creators[2], id: null, name: '', user: { username: {} }, chartsTotal: [], totalChartClears: {}, totalChartLikes: -1 };
      const filtered = query === 'empty' ? [] : query === '@crackthrough' ? [{ id: 1143, name: 'CrackThrough', user: { username: 'crackthrough' }, chartsTotal: 4, totalChartClears: 42, totalChartLikes: 6 }] : creators;
      const offset = Number(params.get('offset') || 0);
      return Response.json({ total: filtered.length, results: filtered.slice(offset, offset + Number(params.get('limit') || 20)) });
    }
    if (parsed.pathname === '/v2/database/passes') {
      const query = params.get('query') || '';
      if (query === 'error') return new Response('', { status: 503 });
      const sort = params.get('sort');
      const filtered = query === 'empty' ? [] : [...rows];
      if (query === 'cards') {
        filtered[0] = { ...filtered[0], level: { ...level, song: '<img src=x onerror=alert(1)> 长曲名 & +/#'.repeat(6) }, videoLink: 'https://example.com/video?x=1&y=2' };
        filtered[1] = { ...filtered[1], accuracy: 0, scoreV2: 0, speed: 0, videoLink: 'javascript:alert(1)' };
        filtered[2] = { ...filtered[2], levelId: null, level: null, playerId: null, player: null, accuracy: null, scoreV2: null, speed: null, videoLink: 'invalid URL' };
        filtered[3] = { ...filtered[3], level: { ...level, song: 'A'.repeat(240) }, player: { name: '玩家'.repeat(50) } };
      }
      if (query === 'slow') await new Promise(resolve => setTimeout(resolve, 4000));
      if (sort === 'SCORE_DESC') filtered.sort((a, b) => b.scoreV2 - a.scoreV2);
      else if (sort === 'SCORE_ASC') filtered.sort((a, b) => a.scoreV2 - b.scoreV2);
      const start = Number(params.get('offset') || 0);
      return Response.json({ count: filtered.length, results: filtered.slice(start, start + Number(params.get('limit') || 30)) });
    }
    if (parsed.pathname === '/v2/database/statistics') {
      const mode = new URLSearchParams(location.search).get('fixtureStats');
      if (mode === 'error') return new Response('', { status: 503 });
      if (mode === 'empty') return Response.json({ overview: {}, difficulties: { all: [] } });
      return Response.json({
        overview: { totalLevels: 16, totalPasses: 27, totalPlayers: 8, totalActivePlayers: 3, passesLast30Days: 4 },
        difficulties: { all: [
          { id: 1, name: 'P1', type: 'PGU', sortOrder: 1, color: '#0099ff', levelCount: 4, passCount: 12 },
          { id: 2, name: 'P2', type: 'PGU', sortOrder: 2, color: '#00a2ff', levelCount: 0, passCount: 3 },
          { id: 41, name: 'U1', type: 'PGU', sortOrder: 42, color: '#7B4FB2', levelCount: 2, passCount: 0 },
          { id: 61, name: 'GQ0 (G1~G4)', type: 'SPECIAL', sortOrder: 78, color: '#f1a105', levelCount: 5, passCount: 1 },
          { id: 1003, name: 'Marathon', type: 'LEGACY', sortOrder: 75, color: '#ffffff', levelCount: 0, passCount: 0 }
        ] }
      });
    }
    if (parsed.pathname === '/v2/database/levels/byId/5549') return Response.json(level);
    const compareId = Number(parsed.pathname.match(/^\/v2\/database\/levels\/byId\/(555[0-8])$/)?.[1]);
    if (compareId) {
      if (compareId === 5553) return new Response('', { status: 404 });
      if (compareId === 5555) return new Response('', { status: 503 });
      if (compareId === 5556) return Response.json({});
      if (compareId === 5554) await new Promise((resolve) => setTimeout(resolve, 3000));
      const other = { ...level, id: compareId, song: '<img src=x onerror=alert(1)> 长曲名比较测试 & +/#', difficulty: { ...level.difficulty, name: 'P15', baseScore: 120 }, tilecount: 800, bpm: 150, levelLengthInMs: 157250 };
      other.tags = [{ id: 1, name: 'Common tag', group: 'VFX' }, { id: 3, name: 'Compared only', group: 'Gameplay' }];
      if (compareId === 5551) { other.difficulty.baseScore = null; other.bpm = null; other.tilecount = null; other.levelLengthInMs = null; delete other.tags; }
      if (compareId === 5552) { other.difficulty.baseScore = 0; other.bpm = 0; other.tilecount = 0; other.levelLengthInMs = 0; other.tags = []; }
      if (compareId === 5557) other.tags = [null, { id: 0, name: 'Invalid' }, { id: 4, name: ' ' }];
      if (compareId === 5558) other.tags = [{ id: 4, name: 'Common tag', group: 'VFX' }, { id: 5, name: '<img src=x onerror=alert(1)>长标签'.repeat(8), group: 'Long group' }];
      return Response.json(other);
    }
    if (parsed.pathname === '/v2/database/passes/level/5549') {
      const passMode = new URLSearchParams(location.search).get('fixturePassMode');
      if (passMode === 'empty') return Response.json([]);
      if (passMode === 'error') return new Response('', { status: 503 });
      return Response.json(rows.slice(0, 45));
    }
    if (/^\/v2\/database\/passes\/level\/555[0-8]$/.test(parsed.pathname)) return Response.json([]);
    if (parsed.pathname === '/v2/database/difficulties') return Response.json([level.difficulty]);
    if (parsed.pathname === '/v2/database/levels') return Response.json({ total: 1, results: [level] });
    if (parsed.pathname === '/v2/database/difficulties/tags') return Response.json([]);
    throw new Error('Unexpected fixture request: ' + parsed.pathname);
  };
}

const server = http.createServer(async (req, res) => {
  const requestPath = new URL(req.url, 'http://localhost').pathname.slice(1);
  const live = requestPath.startsWith('real/');
  const filename = live ? requestPath.slice(5) : requestPath;
  if (!allowed.has(filename)) { res.writeHead(404); res.end(); return; }
  try {
    let content = await fs.readFile(path.join(root, filename), 'utf8');
    if (!live && filename.endsWith('.html')) content = content.replace('<script src="assets/common.js">', '<script>(' + fixtures.toString() + ')();</script><script src="assets/common.js">');
    const type = filename.endsWith('.html') ? 'text/html' : filename.endsWith('.js') ? 'text/javascript' : 'text/css';
    res.writeHead(200, { 'Content-Type': type + '; charset=utf-8', 'Cache-Control': 'no-store' });
    res.end(content);
  } catch (error) { res.writeHead(500); res.end(error.message); }
});
const port = Number(process.env.TUF_FIXTURE_PORT) || 8766;
server.listen(port, '127.0.0.1', () => console.log('Synthetic navigation fixtures: http://127.0.0.1:' + port + '/passes.html'));
