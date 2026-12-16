const weeklyUi = Object.fromEntries([
  "weeklyResults", "previousWeek", "nextWeek", "weekLabel", "weeklyShare", "copyWeeklyLink",
  "weeklyManualLink", "shareStatus", "weeklyStatus", "retryWeekly", "weeklyChoices", "weeklySelection",
  "selectedSummary", "selectedTitle", "selectedDescription", "selectedInfo", "weeklyDetail",
  "officialLevel", "selectedStatus", "retrySelected"
].map(id => [id, document.getElementById(id)]));

let weeklyState = readWeeklyState();
let weeklySchedules = [];
let loadedWeek = null;
let scheduleRequest = 0;
let levelRequest = 0;

function validWeekStart(value) {
  if (typeof value !== "string" || !/^\d{4}-\d{2}-\d{2}$/.test(value)) return false;
  const date = new Date(value + "T00:00:00Z");
  return !Number.isNaN(date.getTime()) && date.toISOString().slice(0, 10) === value && date.getUTCDay() === 1;
}

function readWeeklyState() {
  const params = new URLSearchParams(location.search);
  const requestedPosition = Number(params.get("position"));
  return {
    weekStart: validWeekStart(params.get("weekStart")) ? params.get("weekStart") : null,
    position: Number.isSafeInteger(requestedPosition) && requestedPosition > 0 && requestedPosition <= 1000 ? requestedPosition : 1
  };
}

function currentWeekStart() {
  const date = new Date();
  date.setUTCHours(0, 0, 0, 0);
  date.setUTCDate(date.getUTCDate() - (date.getUTCDay() + 6) % 7);
  return date.toISOString().slice(0, 10);
}

function shiftWeek(weekStart, amount) {
  const date = new Date(weekStart + "T00:00:00Z");
  date.setUTCDate(date.getUTCDate() + amount * 7);
  return date.toISOString().slice(0, 10);
}

function weeklyUrl() {
  const url = new URL("weekly.html", location.href);
  if (weeklyState.weekStart) url.searchParams.set("weekStart", weeklyState.weekStart);
  if (weeklyState.position > 1) url.searchParams.set("position", String(weeklyState.position));
  url.hash = "weeklyResults";
  return url.href;
}

function updateWeeklyUrl(replace = false) {
  if (!weeklyState.weekStart) return;
  const url = weeklyUrl();
  if (url !== location.href) {
    if (replace) history.replaceState(null, "", url);
    else history.pushState(null, "", url);
  }
  weeklyUi.weeklyShare.href = url;
  weeklyUi.weeklyManualLink.value = url;
}

function updateWeekControls() {
  if (!weeklyState.weekStart) {
    weeklyUi.weekLabel.textContent = "正在读取当前周…";
    weeklyUi.previousWeek.disabled = true;
    weeklyUi.nextWeek.disabled = true;
    weeklyUi.copyWeeklyLink.disabled = true;
    weeklyUi.weeklyShare.setAttribute("aria-disabled", "true");
    weeklyUi.weeklyShare.href = "#weeklyResults";
    return;
  }
  weeklyUi.weekLabel.textContent = "本周起始：" + weeklyState.weekStart + "（UTC）";
  weeklyUi.previousWeek.disabled = false;
  weeklyUi.nextWeek.disabled = shiftWeek(weeklyState.weekStart, 1) > currentWeekStart();
  weeklyUi.copyWeeklyLink.disabled = false;
  weeklyUi.weeklyShare.removeAttribute("aria-disabled");
}

function orderedSchedules(data) {
  if (!data || !Array.isArray(data.schedules)) throw new Error("公开排期没有返回有效的精选列表。");
  if (data.schedules.some(row => !row || typeof row !== "object" || Array.isArray(row))) throw new Error("公开排期包含无效记录。");
  const rows = data.schedules.filter(row => row.isActive === true && row.listType === "primary").sort((left, right) => left.position - right.position);
  const positions = new Set();
  for (const row of rows) {
    const levelId = row?.scheduledCuration?.levelId;
    const week = typeof row.weekStart === "string" ? row.weekStart.slice(0, 10) : "";
    if (!Number.isSafeInteger(row.position) || row.position < 0 || positions.has(row.position) || !Number.isSafeInteger(levelId) || levelId <= 0 || !validWeekStart(week) || (weeklyState.weekStart && week !== weeklyState.weekStart)) {
      throw new Error("公开排期包含无效序号或谱面 ID。");
    }
    positions.add(row.position);
  }
  return rows;
}

function curationTypes(row) {
  const types = row?.scheduledCuration?.types;
  return Array.isArray(types)
    ? types.map(item => typeof item?.name === "string" ? item.name.trim() : "").filter(Boolean).join(" · ")
    : "";
}

function renderChoices() {
  weeklyUi.weeklyChoices.replaceChildren();
  weeklySchedules.forEach((row, index) => {
    const position = index + 1;
    const levelId = row.scheduledCuration.levelId;
    const button = document.createElement("button");
    button.type = "button";
    button.className = "weeklyChoice";
    button.setAttribute("aria-pressed", String(position === weeklyState.position));
    button.setAttribute("aria-label", "第 " + position + " 项精选，谱面 ID " + levelId);
    const title = document.createElement("span");
    title.textContent = "精选 " + position + " · #" + levelId;
    const type = document.createElement("span");
    type.className = "weeklyChoiceType";
    type.textContent = curationTypes(row) || "官网每周精选";
    button.append(title, type);
    button.addEventListener("click", () => selectPosition(position));
    weeklyUi.weeklyChoices.append(button);
  });
}

function buildLevelDetailUrl(levelId) {
  const target = new URL("level.html", location.href);
  target.searchParams.set("id", String(levelId));
  const returnUrl = new URL(weeklyUrl());
  target.searchParams.set("returnTo", "weekly.html" + returnUrl.search + returnUrl.hash);
  return target.href;
}

async function renderSelected() {
  const row = weeklySchedules[weeklyState.position - 1];
  const generation = ++levelRequest;
  if (!row) {
    weeklyUi.weeklySelection.hidden = true;
    return;
  }

  const levelId = row.scheduledCuration.levelId;
  weeklyUi.weeklySelection.hidden = false;
  weeklyUi.weeklySelection.setAttribute("aria-busy", "true");
  weeklyUi.selectedSummary.textContent = "精选 " + weeklyState.position + " / " + weeklySchedules.length + " · 谱面 #" + levelId + (curationTypes(row) ? " · " + curationTypes(row) : "");
  weeklyUi.selectedTitle.textContent = "正在读取谱面信息…";
  weeklyUi.selectedDescription.textContent = "";
  weeklyUi.selectedInfo.replaceChildren();
  weeklyUi.selectedStatus.className = "";
  weeklyUi.selectedStatus.textContent = "正在读取公开谱面…";
  weeklyUi.retrySelected.hidden = true;
  weeklyUi.weeklyDetail.href = buildLevelDetailUrl(levelId);
  weeklyUi.officialLevel.href = "https://tuforums.com/levels/" + levelId;

  try {
    const level = await fetchJson(API_BASE + "/v2/database/levels/byId/" + levelId);
    if (generation !== levelRequest) return;
    if (!level || typeof level !== "object" || Array.isArray(level) || Number(level.id) !== levelId) {
      throw new Error("公开接口没有返回对应的谱面。");
    }
    const difficulty = await resolveDifficulty(API_BASE, level);
    if (generation !== levelRequest) return;
    weeklyUi.selectedTitle.textContent = levelTitle(level) || "谱面 #" + levelId;
    weeklyUi.selectedDescription.textContent = toText(row.scheduledCuration.shortDescription) || "";
    for (const [label, value] of levelInfoRows(level, difficulty)) {
      const field = document.createElement("div");
      const term = document.createElement("dt");
      term.textContent = label;
      const detail = document.createElement("dd");
      detail.textContent = value ?? "—";
      field.append(term, detail);
      weeklyUi.selectedInfo.append(field);
    }
    weeklyUi.selectedStatus.textContent = "谱面资料来自官网当前公开数据。";
  } catch (error) {
    if (generation !== levelRequest) return;
    weeklyUi.selectedStatus.className = "error";
    weeklyUi.selectedStatus.textContent = "谱面读取失败：" + error.message;
    weeklyUi.retrySelected.hidden = false;
  } finally {
    if (generation === levelRequest) weeklyUi.weeklySelection.setAttribute("aria-busy", "false");
  }
}

async function loadWeek() {
  const generation = ++scheduleRequest;
  levelRequest += 1;
  loadedWeek = null;
  weeklySchedules = [];
  weeklyUi.weeklyChoices.replaceChildren();
  weeklyUi.weeklySelection.hidden = true;
  weeklyUi.weeklyResults.setAttribute("aria-busy", "true");
  weeklyUi.weeklyStatus.className = "";
  weeklyUi.weeklyStatus.textContent = "正在读取官网公开排期…";
  weeklyUi.retryWeekly.hidden = true;
  updateWeekControls();

  const params = new URLSearchParams();
  if (weeklyState.weekStart) params.set("weekStart", weeklyState.weekStart);
  const endpoint = API_BASE + "/v2/admin/curations/schedules" + (params.size ? "?" + params : "");
  try {
    const data = await fetchJson(endpoint);
    if (generation !== scheduleRequest) return;
    const rows = orderedSchedules(data);
    const responseWeek = typeof rows[0]?.weekStart === "string" ? rows[0].weekStart.slice(0, 10) : "";
    if (!weeklyState.weekStart) weeklyState.weekStart = validWeekStart(responseWeek) ? responseWeek : currentWeekStart();
    weeklySchedules = rows;
    loadedWeek = weeklyState.weekStart;
    weeklyState.position = rows.length ? Math.min(weeklyState.position, rows.length) : 1;
    updateWeeklyUrl(true);
    updateWeekControls();
    if (!rows.length) {
      weeklyUi.weeklyStatus.textContent = "这一周没有公开的每周精选。";
      return;
    }
    weeklyUi.weeklyStatus.textContent = "本周公开精选 " + rows.length + " 项；选择序号查看谱面。";
    renderChoices();
    await renderSelected();
  } catch (error) {
    if (generation !== scheduleRequest) return;
    if (!weeklyState.weekStart) weeklyState.weekStart = currentWeekStart();
    updateWeeklyUrl(true);
    updateWeekControls();
    weeklyUi.weeklyStatus.className = "error";
    weeklyUi.weeklyStatus.textContent = "精选排期读取失败：" + error.message;
    weeklyUi.retryWeekly.hidden = false;
  } finally {
    if (generation === scheduleRequest) weeklyUi.weeklyResults.setAttribute("aria-busy", "false");
  }
}

function selectPosition(position) {
  if (position === weeklyState.position) return;
  weeklyState.position = position;
  updateWeeklyUrl();
  [...weeklyUi.weeklyChoices.children].forEach((button, index) => button.setAttribute("aria-pressed", String(index + 1 === position)));
  renderSelected();
  weeklyUi.shareStatus.textContent = "";
  weeklyUi.weeklyManualLink.hidden = true;
}

function changeWeek(amount) {
  weeklyState = { weekStart: shiftWeek(weeklyState.weekStart, amount), position: 1 };
  updateWeeklyUrl();
  weeklyUi.shareStatus.textContent = "";
  weeklyUi.weeklyManualLink.hidden = true;
  loadWeek();
}

weeklyUi.previousWeek.addEventListener("click", () => changeWeek(-1));
weeklyUi.nextWeek.addEventListener("click", () => changeWeek(1));
weeklyUi.retryWeekly.addEventListener("click", loadWeek);
weeklyUi.retrySelected.addEventListener("click", renderSelected);
weeklyUi.copyWeeklyLink.addEventListener("click", async () => {
  const url = weeklyUrl();
  try {
    if (!navigator.clipboard?.writeText) throw new Error("clipboard unavailable");
    await navigator.clipboard.writeText(url);
    if (url !== weeklyUrl()) return;
    weeklyUi.shareStatus.textContent = "已复制当前精选链接。";
    weeklyUi.weeklyManualLink.hidden = true;
  } catch {
    if (url !== weeklyUrl()) return;
    weeklyUi.weeklyManualLink.value = url;
    weeklyUi.weeklyManualLink.hidden = false;
    weeklyUi.weeklyManualLink.focus();
    weeklyUi.weeklyManualLink.select();
    weeklyUi.shareStatus.textContent = "无法自动复制；链接已选中，可手动复制。";
  }
});

window.addEventListener("popstate", () => {
  weeklyUi.weeklyManualLink.hidden = true;
  weeklyUi.shareStatus.textContent = "";
  const nextState = readWeeklyState();
  weeklyState = nextState;
  if (loadedWeek && nextState.weekStart === loadedWeek) {
    weeklyState.position = weeklySchedules.length ? Math.min(weeklyState.position, weeklySchedules.length) : 1;
    updateWeeklyUrl(true);
    updateWeekControls();
    renderChoices();
    if (weeklySchedules.length) renderSelected();
  } else loadWeek();
});

updateWeekControls();
loadWeek();
