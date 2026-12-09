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

function clearHistoryResults() {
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
  if (url.href !== location.href) history[method](null, "", url);
  historyLink.href = url.href;
  historyLink.hidden = false;
}

async function loadHistoryPage(page, historyMethod = "pushState") {
  syncHistoryUrl(page, historyMethod);
  const query = submittedHistory;
  const request = ++historyRequest;
  const metric = historyMetrics[query.metric];
  clearHistoryResults();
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
    if (page > pages) return loadHistoryPage(pages, "replaceState");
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

function historyCsvCell(value) {
  const text = String(value);
  const prefix = /^\s*[=+\-@]|^[\t\r\n]/.test(text) ? "'" : "";
  return '"' + prefix + text.replaceAll('"', '""') + '"';
}

historyDownload.addEventListener("click", () => {
  const link = document.createElement("a");
  link.href = URL.createObjectURL(new Blob([historyCsv.text], { type: "text/csv;charset=utf-8" }));
  link.download = historyCsv.filename;
  link.click();
  setTimeout(() => URL.revokeObjectURL(link.href), 1000);
});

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
    historyDate.min = bounds.minDate;
    historyDate.max = bounds.maxDate;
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
