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
  rankedScore: { label: "排位分名次", field: "historicalRankedScoreRank" },
  generalScore: { label: "总分名次", field: "historicalGeneralScoreRank" }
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
const compareKeys = ["compare", "from", "to", "version"];
let compareVersion;
let comparePlayer = null;
let compareRequest = 0;
let historyScoringVersion;

function clearHistoryResults(preserveComparison = false) {
  if (!preserveComparison) {
    ++compareRequest;
    comparePlayer = null;
    comparePanel.hidden = true;
    compareLink.hidden = true;
    compareCsv = null;
    compareDownload.disabled = true;
    comparePanel.setAttribute("aria-busy", "false");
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
  for (const key of compareKeys) mainUrl.searchParams.delete(key);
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
      button.textContent = "对比名次";
      button.setAttribute("aria-label", "对比 " + (player.name ?? player.id) + " 的两日名次");
      button.addEventListener("click", () => selectComparePlayer(player));
      row.cells[1].append(document.createElement("br"), button);
      historyBody.append(row);
    }
    historyStatus.textContent = data.count
      ? "匹配 " + data.count + " 位玩家 · 第 " + page + " / " + pages + " 页 · 按历史名次" + (query.order === "desc" ? "降序" : "升序")
      : "该日期及查询条件下没有匹配玩家。";
    if (data.results.length) {
      historyCsv = {
        text: "\uFEFF" + csvRows.map(row => row.map(historyCsvCell).join(",")).join("\r\n") + "\r\n",
        filename: "tuf-history-" + query.date + "-" + query.metric + "-" + query.order + "-page-" + page + ".csv"
      };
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
  document.getElementById("compareTitle").textContent = (player.name ?? "—") + "（ID：" + player.id + "）· 两日名次对比";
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

function restoreRankComparison(params) {
  if (!compareKeys.some(key => params.has(key))) return;
  const id = params.get("compare") || "";
  comparePlayer = /^[1-9]\d*$/.test(id) && Number.isSafeInteger(Number(id)) ? { id: Number(id) } : null;
  compareVersion = params.get("version");
  compareFrom.value = params.get("from") || "";
  compareTo.value = params.get("to") || "";
  document.getElementById("compareTitle").textContent = (comparePlayer ? "玩家 ID：" + comparePlayer.id : "无效玩家 ID") + " · 两日名次对比";
  comparePanel.hidden = false;
  loadRankComparison("replaceState");
}

function syncCompareUrl(method) {
  const url = new URL(location.href);
  const params = new URLSearchParams({ compare: String(comparePlayer.id), from: compareFrom.value, to: compareTo.value, version: compareVersion });
  for (const [key, value] of params) url.searchParams.set(key, value);
  if (url.href !== location.href) history[method](null, "", url);
  const link = new URL(location.pathname, location.origin);
  link.search = params.toString();
  compareLink.href = link.href;
}

async function loadRankComparison(historyMethod = "pushState") {
  const request = ++compareRequest;
  const player = comparePlayer;
  const version = compareVersion;
  const from = compareFrom.value;
  const to = compareTo.value;
  compareCsv = null;
  compareDownload.disabled = true;
  compareBody.replaceChildren();
  compareTable.hidden = true;
  compareLink.hidden = true;
  compareStatus.classList.remove("error");
  comparePanel.setAttribute("aria-busy", "false");
  if (!player || !compareVersion || compareVersion !== historyScoringVersion) {
    compareStatus.classList.add("error");
    compareStatus.textContent = !player ? "固定对比链接的玩家 ID 无效，须为正安全整数。请从榜单重新选择玩家。"
      : "固定对比链接缺少计分版本或与当前可用版本不符（当前：" + historyScoringVersion + "）。不会自动切换版本；请从榜单重新选择玩家。";
    return;
  }
  if (!compareForm.checkValidity() || from > to) {
    compareStatus.classList.add("error");
    compareStatus.textContent = "请选择可用范围内的有效日期，结束日期不得早于起始日期。";
    compareForm.reportValidity();
    return;
  }
  syncCompareUrl(historyMethod);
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
    for (const [label, field] of [["排位分名次", "rankedScoreRank"], ["总分名次", "generalScoreRank"]]) {
      const ranks = points.map(point => point?.[field]);
      const valid = ranks.map(rank => Number.isSafeInteger(rank) && rank > 0);
      const delta = ranks[0] - ranks[1];
      const change = !valid.every(Boolean) ? "无法比较" : delta === 0 ? "持平" : (delta > 0 ? "上升 " : "下降 ") + Math.abs(delta) + " 名";
      const values = [label, ...ranks.map((rank, i) => valid[i] ? rank : points[i] ? "名次缺失" : "无快照"), change];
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
    compareCsv = {
      text: "\uFEFF" + csvRows.map(row => row.map(historyCsvCell).join(",")).join("\r\n") + "\r\n",
      filename: "tuf-history-compare-" + player.id + "-" + from + "-to-" + to + ".csv"
    };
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

function historyCsvCell(value) {
  const text = String(value);
  const prefix = /^\s*[=+\-@]|^[\t\r\n]/.test(text) ? "'" : "";
  return '"' + prefix + text.replaceAll('"', '""') + '"';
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
  loadHistoryPage(page, historyMethod);
}

function restoreHistoryView() {
  const params = new URLSearchParams(location.search);
  historyDate.value = params.has("date") ? params.get("date") : historyDate.max;
  historyMetric.value = params.get("metric") === "generalScore" ? "generalScore" : "rankedScore";
  historyQuery.value = (params.get("query") || "").trim();
  historyOrder.value = params.get("order") === "desc" ? "desc" : "asc";
  const pageText = params.get("page") || "";
  const page = /^[1-9]\d*$/.test(pageText) && Number.isSafeInteger(Number(pageText) * HISTORY_PAGE_SIZE)
    ? Number(pageText) : 1;
  submitHistory(page, "replaceState");
  restoreRankComparison(params);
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
