// Synthetic browser fixtures: node .automation/codex-hourly/tests/history-fixtures.mjs
// http://127.0.0.1:8766/history.html?compare=25&from=2026-12-01&to=2026-12-05&version=fixture-v1
import http from 'node:http';
import fs from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const root = fileURLToPath(new URL('../../../', import.meta.url));
const allowed = new Set(['history.html', 'assets/common.js', 'assets/history.js', 'assets/common.css', 'assets/ranking.css', 'assets/history.css']);

function fixtures() {
  const panel = document.createElement('aside');
  panel.style = 'padding:16px;border:2px solid #555;margin:64px 16px 16px;background:#fff;color:#111';
  panel.innerHTML = '<strong>受控测试：全部 API 响应为合成数据</strong> <label for=fixtureMode>样例模式</label> <select id=fixtureMode><option value=missing>缺快照与缺字段</option><option value=empty>空区间</option><option value=error>请求失败</option><option value=sampled>非逐日采样</option><option value=mismatch>版本不匹配</option><option value=slow>手动释放响应</option></select> <button id=fixtureRelease>释放等待响应</button><pre id=fixtureLog></pre>';
  document.body.prepend(panel);
  const mode = document.getElementById('fixtureMode');
  const log = document.getElementById('fixtureLog');
  const requests = [];
  const pending = [];
  document.getElementById('fixtureRelease').addEventListener('click', () => {
    for (const release of pending.splice(0)) release();
  });
  window.fetch = async (url, options) => {
    const parsed = new URL(url, location.href);
    const params = parsed.searchParams;
    const activeMode = mode.value;
    requests.push(parsed.pathname + parsed.search + ' · credentials=' + options?.credentials);
    log.textContent = requests.length + ' requests\n' + requests.join('\n');
    if (parsed.pathname.endsWith('/bounds')) {
      return Response.json({ minDate: '2019-11-01', maxDate: '2026-12-11', scoringVersion: 'fixture-v1' });
    }
    if (parsed.pathname.endsWith('/leaderboard-history')) {
      const offset = Number(params.get('offset'));
      return Response.json({ count: 45, results: Array.from({ length: Math.min(20, 45 - offset) }, (_, i) => ({
        id: 25 + offset + i, name: i === 0 ? '=SUM(1,2) "测试"' : 'Fixture ' + (offset + i),
        historicalRankedScoreRank: offset + i + 1, historicalGeneralScoreRank: offset + i + 2
      })) });
    }
    if (!/\/players\/\d+\/rank-history$/.test(parsed.pathname)) throw new Error('Unexpected fixture request: ' + url);
    const from = params.get('from'), to = params.get('to');
    if (activeMode === 'slow') await new Promise(resolve => pending.push(resolve));
    if (activeMode === 'error') return new Response('', { status: 503 });
    const days = Math.round((Date.parse(to) - Date.parse(from)) / 86400000) + 1;
    const series = [];
    for (let i = 0; i < days; i++) {
      if (activeMode === 'empty' || i === 1) continue;
      series.push({ date: new Date(Date.parse(from) + i * 86400000).toISOString().slice(0, 10),
        rankedScoreRank: i === 2 ? 0 : i === 0 ? 5 : 3, generalScoreRank: i === 2 ? null : i + 3 });
    }
    return Response.json({ from, to, scoringVersion: activeMode === 'mismatch' ? 'wrong-version' : 'fixture-v1',
      sampleStepDays: activeMode === 'sampled' ? 2 : 1, maxPoints: 2000, series });
  };
}

const server = http.createServer(async (req, res) => {
  const filename = new URL(req.url, 'http://localhost').pathname.slice(1);
  if (!allowed.has(filename)) { res.writeHead(404); res.end(); return; }
  try {
    let content = await fs.readFile(path.join(root, filename), 'utf8');
    if (filename === 'history.html') content = content.replace('<script src="assets/common.js">', '<script>(' + fixtures.toString() + ')();</script><script src="assets/common.js">');
    const type = filename.endsWith('.html') ? 'text/html' : filename.endsWith('.js') ? 'text/javascript' : 'text/css';
    res.writeHead(200, { 'Content-Type': type + '; charset=utf-8', 'Cache-Control': 'no-store' });
    res.end(content);
  } catch (error) { res.writeHead(500); res.end(error.message); }
});
server.listen(8766, '127.0.0.1', () => console.log('Synthetic fixtures: http://127.0.0.1:8766/history.html'));
