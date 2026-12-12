// Controlled navigation data; no live API calls. Run with node, then open localhost:8766/passes.html.
import http from 'node:http';
import fs from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const root = fileURLToPath(new URL('../../../', import.meta.url));
const allowed = new Set(['passes.html', 'level.html', 'index.html', 'assets/common.js', 'assets/common.css', 'assets/passes.js', 'assets/level.css', 'assets/index.css']);

function fixtures() {
  const panel = document.createElement('aside');
  panel.style = 'margin:64px 16px 16px;padding:12px;border:2px solid #555';
  panel.innerHTML = '<strong>受控导航测试：全部 API 为合成数据</strong><p>搜索测试词：测试 &amp; +/#；empty 返回空集；error 返回503</p><pre id=fixtureLog></pre>';
  document.body.prepend(panel);
  const level = { id: 5549, song: '测试 & +/# 谱面', artist: 'Fixture Artist', difficulty: { id: 1, name: 'P13', color: '#567abc', baseScore: 100 }, tilecount: 692, bpm: 160, levelLengthInMs: 132000 };
  const rows = Array.from({ length: 96 }, (_, i) => ({
    id: 10000 + i, levelId: level.id, level, playerId: i % 5 + 1, player: { name: 'Fixture ' + (i % 5 + 1) },
    vidUploadTime: new Date(Date.parse('2026-12-12T06:00:00Z') - i * 1800000).toISOString(),
    accuracy: 0.98 + (i % 3) * 0.005, speed: i % 2 ? 1.2 : 1, scoreV2: 100 + i, judgements: { perfect: 100 }
  }));
  const requests = [];
  window.fetch = async (url, options) => {
    const parsed = new URL(url, location.href);
    const params = parsed.searchParams;
    requests.push(parsed.pathname + parsed.search + ' credentials=' + options?.credentials);
    document.getElementById('fixtureLog').textContent = requests.join('\n');
    if (parsed.pathname === '/v2/database/passes') {
      const query = params.get('query') || '';
      if (query === 'error') return new Response('', { status: 503 });
      const sort = params.get('sort');
      const filtered = query === 'empty' ? [] : [...rows];
      if (sort === 'SCORE_DESC') filtered.sort((a, b) => b.scoreV2 - a.scoreV2);
      else if (sort === 'SCORE_ASC') filtered.sort((a, b) => a.scoreV2 - b.scoreV2);
      const start = Number(params.get('offset') || 0);
      return Response.json({ count: filtered.length, results: filtered.slice(start, start + Number(params.get('limit') || 30)) });
    }
    if (parsed.pathname === '/v2/database/levels/byId/5549') return Response.json(level);
    if (parsed.pathname === '/v2/database/passes/level/5549') return Response.json(rows.slice(0, 45));
    if (parsed.pathname === '/v2/database/difficulties') return Response.json([level.difficulty]);
    if (parsed.pathname === '/v2/database/levels') return Response.json({ total: 1, results: [level] });
    if (parsed.pathname === '/v2/database/difficulties/tags') return Response.json([]);
    throw new Error('Unexpected fixture request: ' + parsed.pathname);
  };
}

const server = http.createServer(async (req, res) => {
  const filename = new URL(req.url, 'http://localhost').pathname.slice(1);
  if (!allowed.has(filename)) { res.writeHead(404); res.end(); return; }
  try {
    let content = await fs.readFile(path.join(root, filename), 'utf8');
    if (filename.endsWith('.html')) content = content.replace('<script src="assets/common.js">', '<script>(' + fixtures.toString() + ')();</script><script src="assets/common.js">');
    const type = filename.endsWith('.html') ? 'text/html' : filename.endsWith('.js') ? 'text/javascript' : 'text/css';
    res.writeHead(200, { 'Content-Type': type + '; charset=utf-8', 'Cache-Control': 'no-store' });
    res.end(content);
  } catch (error) { res.writeHead(500); res.end(error.message); }
});
server.listen(8766, '127.0.0.1', () => console.log('Synthetic navigation fixtures: http://127.0.0.1:8766/passes.html'));
