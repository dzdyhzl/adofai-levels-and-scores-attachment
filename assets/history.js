const historyForm = document.getElementById("historyForm");
const historyDate = document.getElementById("historyDate");
const historyMetric = document.getElementById("historyMetric");
const historyQuery = document.getElementById("historyQuery");
const historyOrder = document.getElementById("historyOrder");
const historySubmit = document.getElementById("historySubmit");
const historyLink = document.getElementById("historyLink");
const historyDownload = document.getElementById("historyDownload");
const historyDateButtons = document.querySelectorAll("#historyDateNav button");
const retryBounds = document.getElementById("retryBounds");
const historyResults = document.getElementById("historyResults");
const historyTitle = document.getElementById("historyTitle");
const historyBody = document.getElementById("historyBody");
const historyTable = document.getElementById("historyTable");
const historyPager = document.getElementById("pager");
const historyNumbers = document.getElementById("pageNumbers");
const historyJumpForm = document.getElementById("historyJumpForm");
const historyJumpInput = document.getElementById("jumpInput");
const historyJumpHint = document.getElementById("historyJumpHint");
const historyStatus = document.getElementById("status");
const HISTORY_PAGE_SIZE = 20;
const historyMetrics = {
  rankedScore: { label: "排位分名次", field: "historicalRankedScoreRank", rankField: "rankedScoreRank" },
  generalScore: { label: "总分名次", field: "historicalGeneralScoreRank", rankField: "generalScoreRank" }
};
let historyRequest = 0;
let submittedHistory = null;
let historyCsv = null;
const comparePanel = document.getElementById("comparePanel");
const compareForm = document.getElementById("compareForm");
const compareFrom = document.getElementById("compareFrom");
const compareTo = document.getElementById("compareTo");
const compareStatus = document.getElementById("compareStatus");
const compareTable = document.getElementById("compareTable");
const compareBody = document.getElementById("compareBody");
const compareLink = document.getElementById("compareLink");
const compareDownload = document.getElementById("compareDownload");
let compareCsv = null;
const rankViewKeys = ["compare", "trend", "from", "to", "version", "trendMetric"];
let compareVersion;
let comparePlayer = null;
let compareRequest = 0;
let historyScoringVersion;
const trendButton = document.getElementById("trendButton");
const trendDownload = document.getElementById("trendDownload");
const trendLink = document.getElementById("trendLink");
const trendResults = document.getElementById("trendResults");
const trendStatus = document.getElementById("trendStatus");
const trendData = document.getElementById("trendData");
const trendMetric = document.getElementById("trendMetric");
const trendSummary = document.getElementById("trendSummary");
const trendChart = document.getElementById("trendChart");
const trendBody = document.getElementById("trendBody");
let trendRequest = 0;
let trendSnapshot = null;

function clearHistoryResults(preserveComparison = false) {
  if (!preserveComparison) {
    clearRankTrend();
    clearRankComparison();
    comparePlayer = null;
    comparePanel.hidden = true;
  }
  historyCsv = null;
  historyDownload.disabled = true;
  historyBody.replaceChildren();
  historyTable.hidden = true;
  historyPager.hidden = true;
  historyStatus.classList.remove("error");
}

function syncHistoryUrl(page, method) {
  const url = new URL(location.href);
  for (const key of ["date", "metric", "query", "order", "page"]) url.searchParams.delete(key);
  url.searchParams.set("date", submittedHistory.date);
  if (submittedHistory.metric !== "rankedScore") url.searchParams.set("metric", submittedHistory.metric);
  if (submittedHistory.name) url.searchParams.set("query", submittedHistory.name);
  if (submittedHistory.order === "desc") url.searchParams.set("order", "desc");
  if (page > 1) url.searchParams.set("page", String(page));
  const mainUrl = new URL(url);
  for (const key of rankViewKeys) mainUrl.searchParams.delete(key);
  mainUrl.hash = "";
  const viewUrl = method === "replaceState" ? url : mainUrl;
  if (viewUrl.href !== location.href) history[method](null, "", viewUrl);
  historyLink.href = mainUrl.href;
  historyLink.hidden = false;
}

async function loadHistoryPage(page, historyMethod = "pushState", preserveComparison = false) {
  syncHistoryUrl(page, historyMethod);
  const query = submittedHistory;
  const request = ++historyRequest;
  const metric = historyMetrics[query.metric];
  clearHistoryResults(preserveComparison);
  historyResults.setAttribute("aria-busy", "true");
  historyTitle.textContent = query.date + " · " + metric.label + (query.name ? " · 查询：" + query.name : "");
  historyStatus.textContent = "正在查询历史名次…";
  const params = new URLSearchParams({
    date: query.date,
    metric: query.metric,
    order: query.order,
    offset: String((page - 1) * HISTORY_PAGE_SIZE),
    limit: String(HISTORY_PAGE_SIZE)
  });
  if (query.name) params.set("query", query.name);
  try {
    const data = await fetchJson(API_BASE + "/v3/players/leaderboard-history?" + params);
    if (request !== historyRequest) return;
    const pages = Math.max(1, Math.ceil(data.count / HISTORY_PAGE_SIZE));
    if (page > pages) return loadHistoryPage(pages, "replaceState", true);
    historyJumpInput.max = String(pages);
    historyJumpInput.value = String(page);
    historyJumpHint.textContent = "共 " + pages + " 页；输入范围内的整数页码，沿用已提交条件。";
    const csvRows = [["快照日期", "名次指标", "名次顺序", "姓名查询", "页码", "历史名次", "玩家（当前公开名称）", "玩家 ID"]];
    for (const player of data.results) {
      const values = [player[metric.field] ?? "—", player.name ?? "—", player.id];
      csvRows.push([query.date, query.metric, query.order, query.name, page, ...values]);
      const row = document.createElement("tr");
      row.dataset.playerId = String(player.id);
      for (const value of values) {
        const cell = document.createElement("td");
        cell.textContent = String(value);
        row.append(cell);
      }
      const button = document.createElement("button");
      button.type = "button";
      button.textContent = "对比 / 趋势";
      button.setAttribute("aria-label", "查看 " + (player.name ?? player.id) + " 的两日对比与区间趋势");
      button.addEventListener("click", () => selectComparePlayer(player));
      row.cells[1].append(document.createElement("br"), button);
      historyBody.append(row);
    }
    historyStatus.textContent = data.count
      ? "匹配 " + data.count + " 位玩家 · 第 " + page + " / " + pages + " 页 · 按历史名次" + (query.order === "desc" ? "降序" : "升序")
      : "该日期及查询条件下没有匹配玩家。";
    if (data.results.length) {
      historyCsv = createHistoryCsv(csvRows, "tuf-history-" + query.date + "-" + query.metric + "-" + query.order + "-page-" + page + ".csv");
      historyDownload.disabled = false;
    }
    historyTable.hidden = data.results.length === 0;
    renderPageNumbers(historyNumbers, page, pages, loadHistoryPage);
    historyPager.hidden = pages <= 1;
  } catch (error) {
    if (request !== historyRequest) return;
    historyStatus.classList.add("error");
    historyStatus.textContent = "历史查询失败（" + error.message + "），请重新查询。";
  } finally {
    if (request === historyRequest) historyResults.setAttribute("aria-busy", "false");
  }
}

function selectComparePlayer(player) {
  comparePlayer = player;
  compareVersion = historyScoringVersion;
  document.getElementById("compareTitle").textContent = (player.name ?? "—") + "（ID：" + player.id + "）· 两日对比 / 区间趋势";
  compareTo.value = submittedHistory.date;
  const start = new Date(compareTo.value + "T00:00:00Z");
  start.setUTCDate(start.getUTCDate() - 7);
  const from = start.toISOString().slice(0, 10);
  compareFrom.value = from < historyDate.min ? historyDate.min : from;
  comparePanel.hidden = false;
  loadRankComparison();
  comparePanel.scrollIntoView({ block: "start" });
  compareFrom.focus({ preventScroll: true });
}

function restoreRankView(params) {
  if (!rankViewKeys.some(key => params.has(key))) return;
  const isTrend = params.has("trend");
  const id = params.get(isTrend ? "trend" : "compare") || "";
  comparePlayer = !(isTrend && params.has("compare")) && /^[1-9]\d*$/.test(id) && Number.isSafeInteger(Number(id)) ? { id: Number(id) } : null;
  compareVersion = params.get("version");
  compareFrom.value = params.get("from") || "";
  compareTo.value = params.get("to") || "";
  trendMetric.value = params.get("trendMetric") === "generalScore" ? "generalScore" : "rankedScore";
  document.getElementById("compareTitle").textContent = (comparePlayer ? "玩家 ID：" + comparePlayer.id : "无效玩家 ID") + " · 两日对比 / 区间趋势";
  comparePanel.hidden = false;
  if (isTrend) loadRankTrend("replaceState");
  else loadRankComparison("replaceState");
}

function syncRankUrl(kind, snapshot, method) {
  const url = new URL(location.href);
  const { playerId, from, to, version } = snapshot;
  const params = new URLSearchParams({ [kind]: String(playerId), from, to, version });
  if (kind === "trend" && trendMetric.value === "generalScore") params.set("trendMetric", "generalScore");
  for (const key of rankViewKeys) url.searchParams.delete(key);
  for (const [key, value] of params) url.searchParams.set(key, value);
  if (url.href !== location.href) history[method](null, "", url);
  const link = new URL(location.pathname, location.origin);
  link.search = params.toString();
  link.hash = "comparePanel";
  (kind === "trend" ? trendLink : compareLink).href = link.href;
}

function clearRankComparison() {
  ++compareRequest;
  compareCsv = null;
  compareDownload.disabled = true;
  compareBody.replaceChildren();
  compareTable.hidden = true;
  compareLink.hidden = true;
  compareStatus.textContent = "";
  compareStatus.classList.remove("error");
  comparePanel.setAttribute("aria-busy", "false");
}

async function loadRankComparison(historyMethod = "pushState") {
  clearRankTrend();
  clearRankComparison();
  const request = compareRequest;
  const player = comparePlayer;
  const version = compareVersion;
  const from = compareFrom.value;
  const to = compareTo.value;
  const inputError = rankRangeError();
  if (inputError) {
    compareStatus.classList.add("error");
    compareStatus.textContent = inputError;
    compareForm.reportValidity();
    return;
  }
  syncRankUrl("compare", { playerId: player.id, from, to, version }, historyMethod);
  comparePanel.setAttribute("aria-busy", "true");
  compareStatus.textContent = from + " → " + to + " · 正在查询两日名次…";
  try {
    const dates = [...new Set([from, to])];
    const snapshots = await Promise.all(dates.map(async date => {
      const params = new URLSearchParams({ from: date, to: date, scoringVersion: version });
      const data = await fetchJson(API_BASE + "/v3/players/" + encodeURIComponent(player.id) + "/rank-history?" + params);
      return data.series.find(point => point.date === date);
    }));
    if (request !== compareRequest) return;
    const points = [from, to].map(date => snapshots[dates.indexOf(date)]);
    const csvRows = [["玩家 ID", "起始日期", "结束日期", "计分版本", "名次指标", "起始名次", "结束名次", "结束相对起始"]];
    for (const { label, rankField: field } of Object.values(historyMetrics)) {
      const ranks = points.map(point => point?.[field]);
      const valid = ranks.map(isHistoryRank);
      const delta = ranks[0] - ranks[1];
      const change = !valid.every(Boolean) ? "无法比较" : delta === 0 ? "持平" : (delta > 0 ? "上升 " : "下降 ") + Math.abs(delta) + " 名";
      const values = [label, ...points.map(point => historyRankText(point, field)), change];
      csvRows.push([player.id, from, to, version, ...values]);
      const row = document.createElement("tr");
      for (const value of values) {
        const cell = document.createElement("td");
        cell.textContent = String(value);
        row.append(cell);
      }
      compareBody.append(row);
    }
    compareStatus.textContent = from + " → " + to + " · 结束日期相对起始日期的名次变化";
    compareTable.hidden = false;
    compareLink.hidden = false;
    compareCsv = createHistoryCsv(csvRows, "tuf-history-compare-" + player.id + "-" + from + "-to-" + to + ".csv");
    compareDownload.disabled = false;
  } catch (error) {
    if (request !== compareRequest) return;
    compareStatus.classList.add("error");
    compareStatus.textContent = "两日对比失败（" + error.message + "），请点击更新对比重试。";
  } finally {
    if (request === compareRequest) comparePanel.setAttribute("aria-busy", "false");
  }
}

compareForm.addEventListener("submit", event => {
  event.preventDefault();
  loadRankComparison();
});

function isHistoryRank(rank) {
  return Number.isSafeInteger(rank) && rank > 0;
}

function historyRankText(point, field) {
  return isHistoryRank(point?.[field]) ? point[field] : point ? "名次缺失" : "无快照";
}

function rankRangeError() {
  if (!comparePlayer) return "固定名次链接的玩家 ID 无效或同时指定了对比与趋势，须只指定一个正安全整数 ID。请从榜单重新选择玩家。";
  if (!compareVersion || compareVersion !== historyScoringVersion) return "固定名次链接缺少计分版本或与当前可用版本不符（当前：" + historyScoringVersion + "）。不会自动切换版本；请从榜单重新选择玩家。";
  if (!compareForm.checkValidity() || compareFrom.value > compareTo.value) return "请选择可用范围内的有效日期，结束日期不得早于起始日期。";
  return "";
}

function clearRankTrend() {
  ++trendRequest;
  trendSnapshot = null;
  trendDownload.disabled = true;
  trendLink.hidden = true;
  trendData.hidden = true;
  trendBody.replaceChildren();
  trendChart.replaceChildren();
  trendStatus.textContent = "";
  trendStatus.classList.remove("error");
  trendResults.setAttribute("aria-busy", "false");
}

async function loadRankTrend(historyMethod = "pushState") {
  clearRankTrend();
  const request = trendRequest;
  const player = comparePlayer;
  const version = compareVersion;
  const from = compareFrom.value;
  const to = compareTo.value;
  const dayMs = 86400000;
  const days = (Date.parse(to) - Date.parse(from)) / dayMs + 1;
  const inputError = rankRangeError() || (days > 366 ? "区间含首尾最多366天，请缩短日期范围后重试。" : "");
  if (inputError) {
    trendStatus.classList.add("error");
    trendStatus.textContent = inputError;
    compareForm.reportValidity();
    return;
  }
  trendResults.setAttribute("aria-busy", "true");
  trendStatus.textContent = "玩家 ID：" + player.id + " · " + from + " → " + to + " · 正在查询逐日名次…";
  try {
    const params = new URLSearchParams({ from, to, scoringVersion: version });
    const data = await fetchJson(API_BASE + "/v3/players/" + encodeURIComponent(player.id) + "/rank-history?" + params);
    if (request !== trendRequest) return;
    if (data.scoringVersion !== version || data.from !== from || data.to !== to) throw new Error("返回的日期或计分版本与查询不符");
    if (data.sampleStepDays !== 1 || data.maxPoints < days) throw new Error("接口未提供该区间的完整逐日采样，请缩短范围后重试");
    const points = new Map(data.series.map(point => [point.date, point]));
    const rows = Array.from({ length: days }, (_, i) => {
      const date = new Date(Date.parse(from) + i * dayMs).toISOString().slice(0, 10);
      return { date, point: points.get(date) };
    });
    for (const { date, point } of rows) {
      const row = document.createElement("tr");
      for (const value of [date, ...Object.values(historyMetrics).map(metric => historyRankText(point, metric.rankField))]) {
        const cell = document.createElement("td");
        cell.textContent = String(value);
        row.append(cell);
      }
      trendBody.append(row);
    }
    trendSnapshot = { playerId: player.id, version, from, to, rows };
    const count = rows.filter(row => row.point).length;
    trendStatus.textContent = "玩家 ID：" + player.id + " · " + from + " → " + to + " · UTC 逐日 · " + count + "/" + days + " 日有快照 · 计分版本：" + version + (count ? "" : " · 区间内无快照");
    trendData.hidden = false;
    renderRankTrend();
    syncRankUrl("trend", trendSnapshot, historyMethod);
    trendLink.hidden = false;
    trendDownload.disabled = false;
  } catch (error) {
    if (request !== trendRequest) return;
    trendStatus.classList.add("error");
    trendStatus.textContent = "区间趋势失败（" + error.message + "），请点击查看区间趋势重试。";
  } finally {
    if (request === trendRequest) trendResults.setAttribute("aria-busy", "false");
  }
}

function renderRankTrend() {
  if (!trendSnapshot) return;
  const { from, to, rows } = trendSnapshot;
  const { label, rankField } = historyMetrics[trendMetric.value];
  const ranks = rows.map(row => row.point?.[rankField]).filter(isHistoryRank);
  trendChart.replaceChildren();
  trendChart.toggleAttribute("hidden", !ranks.length);
  trendSummary.textContent = label + "：" + ranks.length + "/" + rows.length + " 日有有效名次" + (ranks.length ? "；已观测最佳 " + Math.min(...ranks) + "，最末 " + Math.max(...ranks) + "。缺失不参与统计，断线处不插值。" : "。该指标没有有效名次，详见逐日表。");
  if (!ranks.length) return;
  const svg = (tag, attrs, text) => {
    const element = document.createElementNS("http://www.w3.org/2000/svg", tag);
    for (const [key, value] of Object.entries(attrs)) element.setAttribute(key, String(value));
    if (text !== undefined) element.textContent = text;
    return element;
  };
  const best = Math.min(...ranks), worst = Math.max(...ranks);
  const x = i => rows.length === 1 ? 400 : 56 + i / (rows.length - 1) * 716;
  const y = rank => best === worst ? 114 : 24 + (rank - best) / (worst - best) * 180;
  trendChart.append(svg("title", { id: "trendChartTitle" }, from + " 至 " + to + " " + label + "，数字小的名次在上；完整日期与缺失见逐日表。"));
  for (const rank of new Set([best, worst])) {
    trendChart.append(svg("line", { x1: 56, x2: 772, y1: y(rank), y2: y(rank), class: "trendGrid" }), svg("text", { x: 48, y: y(rank) + 5, "text-anchor": "end" }, rank));
  }
  trendChart.append(svg("text", { x: 56, y: 240 }, from));
  if (from !== to) trendChart.append(svg("text", { x: 772, y: 240, "text-anchor": "end" }, to));
  let path = "", connected = false;
  rows.forEach(({ point }, i) => {
    const rank = point?.[rankField];
    if (!isHistoryRank(rank)) { connected = false; return; }
    path += (connected ? " L " : " M ") + x(i) + " " + y(rank);
    connected = true;
  });
  trendChart.append(svg("path", { d: path, class: "trendLine" }));
  rows.forEach(({ date, point }, i) => {
    const rank = point?.[rankField];
    if (!isHistoryRank(rank)) return;
    const circle = svg("circle", { cx: x(i), cy: y(rank), r: 3.5, class: "trendPoint" });
    circle.append(svg("title", {}, date + " · " + label + " " + rank));
    trendChart.append(circle);
  });
}

trendButton.addEventListener("click", () => loadRankTrend());
trendMetric.addEventListener("change", () => {
  renderRankTrend();
  if (trendSnapshot) syncRankUrl("trend", trendSnapshot, "pushState");
});
trendDownload.addEventListener("click", () => {
  if (!trendSnapshot) return;
  const { playerId, version, from, to, rows } = trendSnapshot;
  const csvRows = [["玩家 ID", "起始日期", "结束日期", "计分版本", "UTC 日期", ...Object.values(historyMetrics).map(metric => metric.label)]];
  for (const { date, point } of rows) {
    csvRows.push([playerId, from, to, version, date, ...Object.values(historyMetrics).map(metric => historyRankText(point, metric.rankField))]);
  }
  downloadHistoryCsv(createHistoryCsv(csvRows, "tuf-history-trend-" + playerId + "-" + from + "-to-" + to + ".csv"));
});

function historyCsvCell(value) {
  const text = String(value);
  const prefix = /^\s*[=+\-@]|^[\t\r\n]/.test(text) ? "'" : "";
  return '"' + prefix + text.replaceAll('"', '""') + '"';
}

function createHistoryCsv(rows, filename) {
  return { text: "\uFEFF" + rows.map(row => row.map(historyCsvCell).join(",")).join("\r\n") + "\r\n", filename };
}

function downloadHistoryCsv(csv) {
  const link = document.createElement("a");
  link.href = URL.createObjectURL(new Blob([csv.text], { type: "text/csv;charset=utf-8" }));
  link.download = csv.filename;
  link.click();
  setTimeout(() => URL.revokeObjectURL(link.href), 1000);
}

historyDownload.addEventListener("click", () => downloadHistoryCsv(historyCsv));
compareDownload.addEventListener("click", () => downloadHistoryCsv(compareCsv));

function updateHistoryDateButtons() {
  const date = submittedHistory?.date;
  for (const button of historyDateButtons) {
    const atStart = button.dataset.date === "min" || button.dataset.date === "-1";
    button.disabled = historySubmit.disabled || !date || (atStart ? date <= historyDate.min : date >= historyDate.max);
  }
}

for (const button of historyDateButtons) {
  button.addEventListener("click", () => {
    historyDate.value = submittedHistory.date;
    historyMetric.value = submittedHistory.metric;
    historyOrder.value = submittedHistory.order;
    historyQuery.value = submittedHistory.name;
    const target = button.dataset.date;
    if (target === "min" || target === "max") historyDate.value = historyDate[target];
    else historyDate.stepUp(Number(target));
    submitHistory();
  });
}

function submitHistory(page = 1, historyMethod = "pushState") {
  if (!historyDate.checkValidity()) {
    ++historyRequest;
    submittedHistory = null;
    updateHistoryDateButtons();
    historyLink.hidden = true;
    clearHistoryResults();
    historyResults.setAttribute("aria-busy", "false");
    historyTitle.textContent = "历史名次";
    historyStatus.classList.add("error");
    historyStatus.textContent = "请选择可用范围内的有效日期。";
    historyDate.reportValidity();
    return;
  }
  submittedHistory = { date: historyDate.value, metric: historyMetric.value, name: historyQuery.value.trim(), order: historyOrder.value };
  updateHistoryDateButtons();
  return loadHistoryPage(page, historyMethod);
}

async function restoreHistoryView() {
  const params = new URLSearchParams(location.search);
  historyDate.value = params.has("date") ? params.get("date") : historyDate.max;
  historyMetric.value = params.get("metric") === "generalScore" ? "generalScore" : "rankedScore";
  historyQuery.value = (params.get("query") || "").trim();
  historyOrder.value = params.get("order") === "desc" ? "desc" : "asc";
  const pageText = params.get("page") || "";
  const page = /^[1-9]\d*$/.test(pageText) && Number.isSafeInteger(Number(pageText) * HISTORY_PAGE_SIZE)
    ? Number(pageText) : 1;
  const pageLoad = submitHistory(page, "replaceState");
  restoreRankView(params);
  await pageLoad;
  if (location.hash === "#comparePanel" && !comparePanel.hidden) comparePanel.scrollIntoView({ block: "start" });
}

historyJumpForm.addEventListener("submit", (event) => {
  event.preventDefault();
  loadHistoryPage(Number(historyJumpInput.value));
});

historyForm.addEventListener("submit", (event) => {
  event.preventDefault();
  submitHistory();
});
addEventListener("popstate", () => {
  if (!historySubmit.disabled) restoreHistoryView();
});

async function loadHistoryBounds() {
  historySubmit.disabled = true;
  updateHistoryDateButtons();
  retryBounds.hidden = true;
  historyResults.setAttribute("aria-busy", "true");
  historyStatus.classList.remove("error");
  historyStatus.textContent = "正在读取可用日期…";
  try {
    const bounds = await fetchJson(API_BASE + "/v3/players/leaderboard-history/bounds");
    historyScoringVersion = bounds.scoringVersion;
    for (const input of [historyDate, compareFrom, compareTo]) {
      input.min = bounds.minDate;
      input.max = bounds.maxDate;
    }
    document.getElementById("boundsHint").textContent = "可用日期：" + bounds.minDate + " 至 " + bounds.maxDate + "；接口日期快照，不表示采集时刻。";
    historySubmit.disabled = false;
    restoreHistoryView();
  } catch (error) {
    historyResults.setAttribute("aria-busy", "false");
    historyStatus.classList.add("error");
    historyStatus.textContent = "可用日期读取失败（" + error.message + "）。";
    retryBounds.hidden = false;
  }
}

retryBounds.addEventListener("click", loadHistoryBounds);
loadHistoryBounds();
