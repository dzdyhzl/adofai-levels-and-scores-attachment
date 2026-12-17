const statsUi = Object.fromEntries([
  "statisticsPanel", "statsOverview", "statsMetric", "statsType", "statsSort",
  "resetStats", "copyStatsLink", "statsShareStatus", "manualStatsShare",
  "statsShareUrl", "statsStatus", "retryStats", "statsTableWrap",
  "statsValueHeading", "statsBody"
].map((id) => [id, document.getElementById(id)]));

const STATS_DEFAULTS = { metric: "levels", type: "all", sort: "rank" };
const STATS_METRICS = {
  levels: { field: "levelCount", label: "谱面数量" },
  passes: { field: "passCount", label: "通关次数" }
};
const STATS_TYPES = new Set(["all", "PGU", "SPECIAL", "LEGACY"]);
const STATS_SORTS = new Set(["rank", "count-desc", "count-asc"]);
let statsData = null;
let statsRequest = 0;
let statsState = readStatsState();

function readStatsState() {
  const params = new URLSearchParams(location.search);
  const requestedMetric = params.get("metric");
  const requestedType = params.get("type");
  const requestedSort = params.get("sort");
  return {
    metric: STATS_METRICS[requestedMetric] ? requestedMetric : STATS_DEFAULTS.metric,
    type: STATS_TYPES.has(requestedType) ? requestedType : STATS_DEFAULTS.type,
    sort: STATS_SORTS.has(requestedSort) ? requestedSort : STATS_DEFAULTS.sort
  };
}

function statsUrl(state = statsState) {
  const url = new URL(location.href);
  for (const key of ["metric", "type", "sort"]) url.searchParams.delete(key);
  if (state.metric !== STATS_DEFAULTS.metric) url.searchParams.set("metric", state.metric);
  if (state.type !== STATS_DEFAULTS.type) url.searchParams.set("type", state.type);
  if (state.sort !== STATS_DEFAULTS.sort) url.searchParams.set("sort", state.sort);
  url.hash = "statsTable";
  return url;
}

function syncStatsUrl(method = "replaceState") {
  const url = statsUrl();
  if (url.href !== location.href) history[method](null, "", url);
}

function statsCount(value) {
  const number = Number(value);
  return Number.isFinite(number) && number >= 0 ? number.toLocaleString("zh-CN") : "—";
}

function statsColor(value) {
  return /^#[0-9a-f]{6}$/i.test(String(value || "")) ? String(value) : "#aab4c6";
}

function statsRows() {
  const all = Array.isArray(statsData?.difficulties?.all) ? statsData.difficulties.all : [];
  const metric = STATS_METRICS[statsState.metric];
  const rows = all.filter((item) => {
    const name = String(item?.name ?? "").trim();
    return name && (statsState.type === "all" || String(item?.type ?? "") === statsState.type);
  });
  return rows.sort((a, b) => {
    const aRank = Number.isFinite(Number(a?.sortOrder)) ? Number(a.sortOrder) : Number.POSITIVE_INFINITY;
    const bRank = Number.isFinite(Number(b?.sortOrder)) ? Number(b.sortOrder) : Number.POSITIVE_INFINITY;
    if (statsState.sort === "rank") return aRank - bRank || String(a.name).localeCompare(String(b.name));
    const aCount = Number(a?.[metric.field]);
    const bCount = Number(b?.[metric.field]);
    const aValid = Number.isFinite(aCount) && aCount >= 0;
    const bValid = Number.isFinite(bCount) && bCount >= 0;
    if (!aValid || !bValid) return aValid ? -1 : bValid ? 1 : aRank - bRank;
    if (aCount !== bCount) return (bCount - aCount) * (statsState.sort === "count-desc" ? 1 : -1);
    return aRank - bRank || String(a.name).localeCompare(String(b.name));
  });
}

function statsSearchUrl(item) {
  const name = String(item?.name ?? "").trim();
  const type = String(item?.type ?? "");
  if (type === "PGU" && /^[PGU](?:[1-9]|1[0-9]|20)$/.test(name)) {
    const url = new URL("index.html", location.href);
    url.searchParams.set("minDiff", name);
    url.searchParams.set("maxDiff", name);
    url.hash = "result";
    return url.href;
  }
  let special = "";
  if (/^(Unranked|Impossible|Censored|P0)$/i.test(name)) special = name;
  else if (/^GQ/i.test(name)) special = "GQ";
  else if (/^UQ/i.test(name)) special = "UQ";
  if (special) {
    const url = new URL("index.html", location.href);
    url.searchParams.set("special", special);
    url.hash = "result";
    return url.href;
  }
  return null;
}

function renderStatsOverview() {
  const labels = [
    ["总谱面", statsData?.overview?.totalLevels],
    ["总通关", statsData?.overview?.totalPasses],
    ["总玩家", statsData?.overview?.totalPlayers],
    ["活跃玩家", statsData?.overview?.totalActivePlayers],
    ["近30天通关", statsData?.overview?.passesLast30Days]
  ];
  statsUi.statsOverview.replaceChildren(...labels.map(([label, value]) => {
    const card = document.createElement("dl");
    card.className = "statsOverviewCard";
    const term = document.createElement("dt");
    term.textContent = label;
    const definition = document.createElement("dd");
    definition.textContent = statsCount(value);
    card.append(term, definition);
    return card;
  }));
}

function renderStatsTable() {
  const metric = STATS_METRICS[statsState.metric];
  const rows = statsRows();
  statsUi.statsMetric.value = statsState.metric;
  statsUi.statsType.value = statsState.type;
  statsUi.statsSort.value = statsState.sort;
  statsUi.statsValueHeading.textContent = metric.label;
  statsUi.statsBody.replaceChildren(...rows.map((item) => {
    const row = document.createElement("tr");
    const nameCell = document.createElement("td");
    const name = document.createElement("span");
    name.className = "statsDifficulty";
    const dot = document.createElement("span");
    dot.className = "statsDifficultyDot";
    dot.style.background = statsColor(item.color);
    dot.setAttribute("aria-hidden", "true");
    const text = document.createElement("span");
    text.className = "statsDifficultyName";
    text.textContent = String(item.name);
    name.append(dot, text);
    nameCell.append(name);

    const typeCell = document.createElement("td");
    typeCell.textContent = String(item.type || "未知");

    const valueCell = document.createElement("td");
    valueCell.className = "statsValue";
    valueCell.textContent = statsCount(item[metric.field]);

    const actionCell = document.createElement("td");
    const href = statsSearchUrl(item);
    if (href) {
      const link = document.createElement("a");
      link.className = "statsSearchLink";
      link.href = href;
      link.textContent = "筛选谱面";
      actionCell.append(link);
    } else {
      actionCell.textContent = "—";
      actionCell.className = "hint";
    }
    row.append(nameCell, typeCell, valueCell, actionCell);
    return row;
  }));
  statsUi.statsTableWrap.hidden = rows.length === 0;
  statsUi.statsStatus.textContent = rows.length
    ? "显示 " + rows.length + " 个难度；统计口径：" + metric.label + "。"
    : "当前难度组暂无公开统计。";
}

function applyStatsState(method = "replaceState") {
  syncStatsUrl(method);
  if (statsData) renderStatsTable();
  statsUi.copyStatsLink.disabled = !statsData;
}

async function loadStats() {
  const request = ++statsRequest;
  statsUi.statisticsPanel.setAttribute("aria-busy", "true");
  statsUi.statsStatus.classList.remove("error");
  statsUi.statsStatus.textContent = "正在读取公开难度统计…";
  statsUi.statsTableWrap.hidden = true;
  statsUi.retryStats.hidden = true;
  statsUi.copyStatsLink.disabled = true;
  try {
    const data = await fetchJson(API_BASE + "/v2/database/statistics");
    if (request !== statsRequest) return;
    const difficulties = Array.isArray(data?.difficulties?.all) ? data.difficulties.all : [];
    if (!data?.overview || !difficulties.length) throw new Error("公开统计为空");
    statsData = data;
    renderStatsOverview();
    renderStatsTable();
    syncStatsUrl("replaceState");
    statsUi.copyStatsLink.disabled = false;
  } catch (error) {
    if (request !== statsRequest) return;
    statsData = null;
    statsUi.statsOverview.replaceChildren();
    statsUi.statsBody.replaceChildren();
    statsUi.statsTableWrap.hidden = true;
    statsUi.statsStatus.classList.add("error");
    statsUi.statsStatus.textContent = "统计读取失败：" + error.message + "。请重新查询。";
    statsUi.retryStats.hidden = false;
  } finally {
    if (request === statsRequest) statsUi.statisticsPanel.setAttribute("aria-busy", "false");
  }
}

async function copyStatsLink() {
  const url = statsUrl().href;
  statsUi.statsShareStatus.textContent = "";
  statsUi.manualStatsShare.hidden = true;
  try {
    await navigator.clipboard.writeText(url);
    statsUi.statsShareStatus.textContent = "已复制当前视图链接。";
  } catch {
    statsUi.statsShareUrl.value = url;
    statsUi.manualStatsShare.hidden = false;
    statsUi.statsShareUrl.focus();
    statsUi.statsShareUrl.select();
    statsUi.statsShareStatus.textContent = "剪贴板不可用，请手动复制下方链接。";
  }
}

statsUi.statsMetric.addEventListener("change", () => {
  statsState = { ...statsState, metric: statsUi.statsMetric.value };
  applyStatsState("pushState");
});
statsUi.statsType.addEventListener("change", () => {
  statsState = { ...statsState, type: statsUi.statsType.value };
  applyStatsState("pushState");
});
statsUi.statsSort.addEventListener("change", () => {
  statsState = { ...statsState, sort: statsUi.statsSort.value };
  applyStatsState("pushState");
});
statsUi.resetStats.addEventListener("click", () => {
  statsState = { ...STATS_DEFAULTS };
  applyStatsState("pushState");
});
statsUi.retryStats.addEventListener("click", loadStats);
statsUi.copyStatsLink.addEventListener("click", copyStatsLink);
addEventListener("popstate", () => {
  statsState = readStatsState();
  applyStatsState("replaceState");
});

loadStats();
