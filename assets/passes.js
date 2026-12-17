const PASS_PAGE_SIZE = 30;
const passUi = Object.fromEntries(["passesForm", "passesDate", "passesZone", "passesQuery", "passesSort", "passesView", "passesLatest", "passesLink", "passesDownload", "passesExportStatus", "passesResults", "passesTitle", "status", "passesRetry", "passesTable", "passesBody", "passesCards", "pager", "passesPrev", "passesNext", "passesPage"].map(id => [id, document.getElementById(id)]));
const passNarrowScreen = matchMedia("(max-width: 600px)");
let passState;
let passGeneration = 0;
let passDateLocation = null;
let passCsv = null;

function passDateBounds(date, zone) {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(date)) throw new Error("请输入有效的视频发布日期。");
  const utc = Date.parse(date + "T00:00:00Z");
  if (!Number.isFinite(utc) || new Date(utc).toISOString().slice(0, 10) !== date) throw new Error("请输入有效的视频发布日期。");
  const start = utc - (zone === "Asia/Shanghai" ? 8 * 3600000 : 0);
  return { start, end: start + 86400000 };
}

function readPassState() {
  const params = new URLSearchParams(location.search);
  const page = Number(params.get("page") || 1);
  const date = params.get("date") || "";
  const requestedSort = params.get("sort");
  return {
    date,
    zone: params.get("tz") === "UTC" ? "UTC" : "Asia/Shanghai",
    query: (params.get("query") || "").trim(),
    sort: date ? "RECENT_DESC" : ["SCORE_DESC", "SCORE_ASC"].includes(requestedSort) ? requestedSort : "RECENT_DESC",
    view: ["table", "cards"].includes(params.get("view")) ? params.get("view") : "auto",
    page: Number.isSafeInteger(page) && page > 0 && page <= 1000000 ? page : 1
  };
}

function passUrl(state) {
  const url = new URL(location.href);
  url.search = "";
  if (state.date) url.searchParams.set("date", state.date);
  if (state.zone === "UTC") url.searchParams.set("tz", "UTC");
  if (state.query) url.searchParams.set("query", state.query);
  if (state.sort !== "RECENT_DESC") url.searchParams.set("sort", state.sort);
  if (state.view !== "auto") url.searchParams.set("view", state.view);
  if (state.page > 1) url.searchParams.set("page", state.page);
  return url.href;
}

function openPassState(state) {
  const url = passUrl(state);
  if (url !== location.href) history.pushState(null, "", url);
  passState = state;
  loadPasses();
}

function passTimestamp(row) {
  const time = row?.vidUploadTime ? Date.parse(row.vidUploadTime) : NaN;
  if (!Number.isFinite(time)) throw new Error("上游记录缺少有效的视频发布日期，无法可靠定位日期。请重新查询。");
  return time;
}

async function locatePassDate(request, first, bounds) {
  const count = first.count;
  if (!count || passTimestamp(first.results[0]) < bounds.end) return 0;
  let lo = 0, hi = count;
  // One boundary search: the first video strictly before the next day's start.
  for (let probes = 0; lo < hi; probes++) {
    if (probes >= 32) throw new Error("日期定位超出请求上限，请缩小搜索条件。");
    const mid = Math.floor((lo + hi) / 2);
    const data = await request(mid, 1);
    if (!data.results.length) throw new Error("公开集合在查询期间发生变化，请重新查询。");
    if (passTimestamp(data.results[0]) >= bounds.end) lo = mid + 1;
    else hi = mid;
  }
  return lo;
}

function passCell(row, text) {
  const cell = document.createElement("td");
  cell.textContent = text;
  row.append(cell);
  return cell;
}

function passLink(container, label, href) {
  const link = document.createElement("a");
  link.textContent = label;
  link.href = href;
  link.target = "_blank";
  link.rel = "noopener noreferrer";
  container.append(link);
}

function passVideoUrl(value) {
  try {
    const url = new URL(value);
    return ["https:", "http:"].includes(url.protocol) ? url.href : "";
  } catch { return ""; }
}

function createPassCsv(rows, state) {
  const sort = { RECENT_DESC: "视频发布时间由新到旧", SCORE_DESC: "ScoreV2由高到低", SCORE_ASC: "ScoreV2由低到高" }[state.sort];
  const csvRows = [["通关ID", "视频发布时间（原始值）", "发布日期筛选", "日期时区", "搜索词", "排序", "页码", "玩家ID", "玩家公开名称", "谱面ID", "曲名", "曲师", "难度", "准度（接口原值）", "ScoreV2（接口原值）", "速度（倍数）", "视频链接", "官方记录链接"]];
  for (const pass of rows) {
    const id = Number.isSafeInteger(pass.id) && pass.id > 0 ? pass.id : "";
    csvRows.push([id, pass.vidUploadTime ?? "", state.date, state.zone, state.query, sort, state.page, pass.playerId ?? "", toText(pass.player?.name) ?? "", pass.levelId ?? "", toText(pass.level?.song) ?? "", toText(pass.level?.artist) ?? "", toText(pass.level?.difficulty?.name) ?? "", pass.accuracy ?? "", pass.scoreV2 ?? "", pass.speed ?? "", passVideoUrl(pass.videoLink), id ? "https://tuforums.com/passes/" + id : ""]);
  }
  return createCsv(csvRows, "tuf-passes-" + (state.date || "latest") + "-page-" + state.page + ".csv");
}

function syncPassView() {
  const cards = passState.view === "cards" || (passState.view === "auto" && passNarrowScreen.matches);
  const hasRows = passUi.passesBody.childElementCount > 0;
  passUi.passesView.value = passState.view;
  passUi.passesTable.hidden = !hasRows || cards;
  passUi.passesCards.hidden = !hasRows || !cards;
  passUi.passesLink.href = passUrl(passState);
  const returnUrl = new URL(passUrl(passState));
  const returnTo = "passes.html" + returnUrl.search + "#passesResults";
  for (const link of passUi.passesResults.querySelectorAll(".passLevelLink")) {
    const url = new URL(link.href);
    url.searchParams.set("returnTo", returnTo);
    link.href = url.href;
  }
}

function renderPassRows(rows, state) {
  const formatter = new Intl.DateTimeFormat("sv-SE", { timeZone: state.zone, year: "numeric", month: "2-digit", day: "2-digit", hour: "2-digit", minute: "2-digit", second: "2-digit", hourCycle: "h23" });
  for (const pass of rows) {
    const row = document.createElement("tr");
    row.dataset.passId = pass.id;
    const dateCell = passCell(row, "");
    const time = document.createElement("time");
    time.dateTime = pass.vidUploadTime;
    time.textContent = formatter.format(passTimestamp(pass));
    dateCell.append(time);
    const player = passCell(row, "");
    if (Number.isSafeInteger(pass.playerId) && pass.playerId > 0) passLink(player, pass.player?.name || "未知玩家", "https://tuforums.com/profile/" + pass.playerId);
    else player.textContent = pass.player?.name || "未知玩家";
    const level = passCell(row, "");
    if (Number.isSafeInteger(pass.levelId) && pass.levelId > 0) {
      const link = document.createElement("a");
      link.className = "passLevelLink";
      link.href = "level.html?id=" + pass.levelId;
      link.textContent = pass.level?.song || "未知谱面";
      level.append(link);
    } else level.textContent = pass.level?.song || "未知谱面";
    const artist = document.createElement("small");
    artist.textContent = [pass.level?.artist, pass.level?.difficulty?.name, pass.speed == null ? null : pass.speed + "×"].filter(Boolean).join(" · ");
    level.append(artist);
    const accuracy = pass.accuracy == null ? "—" : formatAccuracy(pass.accuracy);
    const score = pass.scoreV2 == null ? "—" : formatScore(pass.scoreV2);
    passCell(row, accuracy + " / " + score);
    const links = passCell(row, "");
    if (Number.isSafeInteger(pass.id) && pass.id > 0) passLink(links, "官方记录 #" + pass.id, "https://tuforums.com/passes/" + pass.id);
    const videoUrl = passVideoUrl(pass.videoLink);
    if (videoUrl) {
      links.append(document.createElement("br"));
      passLink(links, "观看视频", videoUrl);
    }
    passUi.passesBody.append(row);
    const card = document.createElement("article");
    card.className = "passCard";
    card.dataset.passId = pass.id;
    const heading = document.createElement("h3");
    heading.append(level.firstChild.cloneNode(true));
    const metadata = artist.cloneNode(true);
    metadata.className = "passCardArtist";
    const fields = document.createElement("dl");
    fields.className = "passCardFields";
    for (const [label, content] of [["视频发布日期", time], ["玩家", player.firstChild], ["准度", accuracy], ["ScoreV2", score]]) {
      const field = document.createElement("div");
      const term = document.createElement("dt");
      term.textContent = label;
      const value = document.createElement("dd");
      if (content instanceof Node) value.append(content.cloneNode(true));
      else value.textContent = content;
      field.append(term, value);
      fields.append(field);
    }
    const cardLinks = document.createElement("div");
    cardLinks.className = "passCardLinks";
    cardLinks.append(...Array.from(links.querySelectorAll("a"), link => link.cloneNode(true)));
    card.append(heading, metadata, fields, cardLinks);
    passUi.passesCards.append(card);
  }
}

async function loadPasses() {
  const generation = ++passGeneration;
  const state = { ...passState };
  passUi.passesDate.value = state.date;
  passUi.passesZone.value = state.zone;
  passUi.passesQuery.value = state.query;
  passUi.passesSort.value = state.sort;
  passUi.passesSort.disabled = Boolean(state.date);
  passUi.passesLink.href = passUrl(state);
  passUi.passesResults.setAttribute("aria-busy", "true");
  passUi.passesTable.hidden = true;
  passUi.passesCards.hidden = true;
  passUi.passesBody.replaceChildren();
  passUi.passesCards.replaceChildren();
  passUi.passesView.value = state.view;
  passUi.pager.hidden = true;
  passUi.passesRetry.hidden = true;
  passCsv = null;
  passUi.passesDownload.disabled = true;
  passUi.passesExportStatus.textContent = "";
  passUi.status.className = "";
  passUi.status.textContent = "正在查询公开通关记录…";
  passUi.passesTitle.textContent = (state.date ? state.date : "最新") + " · 视频发布日期 · " + state.zone + (state.sort === "SCORE_DESC" ? " · ScoreV2 高分优先" : state.sort === "SCORE_ASC" ? " · ScoreV2 低分优先" : "");
  let requests = 0;
  const request = async (offset, limit) => {
    if (++requests > 34) throw new Error("日期定位超出请求上限，请缩小搜索条件。");
    const params = new URLSearchParams({ sort: state.sort, deletedFilter: "hide", offset, limit, query: state.query });
    const data = await fetchJson(API_BASE + "/v2/database/passes?" + params);
    if (generation !== passGeneration) throw new DOMException("Superseded", "AbortError");
    if (!Array.isArray(data.results) || !Number.isSafeInteger(data.count) || data.count < 0) throw new Error("公开接口返回了无效的记录集合。");
    return data;
  };
  try {
    const bounds = state.date ? passDateBounds(state.date, state.zone) : null;
    let offset = (state.page - 1) * PASS_PAGE_SIZE;
    if (bounds) {
      const key = JSON.stringify([state.date, state.zone, state.query]);
      if (passDateLocation?.key !== key) {
        passUi.status.textContent = "正在定位该日的视频发布日期…";
        const first = await request(0, 1);
        const start = await locatePassDate(request, first, bounds);
        passDateLocation = { key, start };
      }
      offset += passDateLocation.start;
    }
    const data = await request(offset, PASS_PAGE_SIZE + 1);
    data.results.forEach(passTimestamp);
    if (bounds && data.results.some(row => passTimestamp(row) >= bounds.end)) throw new Error("公开集合在查询期间发生变化，请重新查询。");
    const matching = bounds ? data.results.filter(row => passTimestamp(row) >= bounds.start && passTimestamp(row) < bounds.end) : data.results;
    const rows = matching.slice(0, PASS_PAGE_SIZE);
    const hasNext = matching.length > PASS_PAGE_SIZE;
    renderPassRows(rows, state);
    if (rows.length) {
      passCsv = createPassCsv(rows, state);
      passUi.passesDownload.disabled = false;
    }
    syncPassView();
    const sortDescription = state.sort === "SCORE_DESC" ? "按 ScoreV2 从高到低。" : state.sort === "SCORE_ASC" ? "按 ScoreV2 从低到高。" : "按视频发布时间由新到旧。";
    passUi.status.textContent = rows.length ? "本页 " + rows.length + " 条" + (bounds ? "当日记录" : "；当前公开集合 " + formatCount(data.count) + " 条") + "，" + sortDescription : (state.page > 1 ? "本页没有记录，公开集合可能已更新，请返回上一页或重新查询。" : (bounds ? "所选日期和搜索条件下暂无公开记录。" : "搜索条件下暂无公开记录。"));
    passUi.passesPage.textContent = "第 " + state.page + " 页";
    passUi.passesPrev.disabled = state.page <= 1;
    passUi.passesNext.disabled = !hasNext;
    passUi.pager.hidden = !hasNext && state.page <= 1;
    passUi.passesResults.dataset.requests = requests;
    if (location.hash === "#passesResults") passUi.passesResults.scrollIntoView({ block: "start" });
  } catch (error) {
    if (generation !== passGeneration) return;
    passDateLocation = null;
    passUi.status.className = "error";
    passUi.status.textContent = "查询失败：" + error.message;
    passUi.passesRetry.hidden = false;
  } finally {
    if (generation === passGeneration) passUi.passesResults.setAttribute("aria-busy", "false");
  }
}

passUi.passesForm.addEventListener("submit", event => {
  event.preventDefault();
  passDateLocation = null;
  openPassState({ date: passUi.passesDate.value, zone: passUi.passesZone.value, query: passUi.passesQuery.value.trim(), sort: passUi.passesDate.value ? "RECENT_DESC" : passUi.passesSort.value, view: passState.view, page: 1 });
});
passUi.passesDate.addEventListener("input", () => {
  passUi.passesSort.disabled = Boolean(passUi.passesDate.value);
  if (passUi.passesDate.value) passUi.passesSort.value = "RECENT_DESC";
});
passUi.passesLatest.addEventListener("click", () => {
  passDateLocation = null;
  openPassState({ ...passState, date: "", page: 1 });
});
passUi.passesDownload.addEventListener("click", () => {
  if (!passCsv) return;
  downloadCsv(passCsv);
  passUi.passesExportStatus.textContent = "已下载本页 " + (passUi.passesBody.childElementCount || passUi.passesCards.childElementCount) + " 条记录。";
});
passUi.passesPrev.addEventListener("click", () => openPassState({ ...passState, page: passState.page - 1 }));
passUi.passesNext.addEventListener("click", () => openPassState({ ...passState, page: passState.page + 1 }));
passUi.passesRetry.addEventListener("click", () => { passDateLocation = null; loadPasses(); });
passUi.passesView.addEventListener("change", () => {
  passState = { ...passState, view: passUi.passesView.value };
  const url = passUrl(passState);
  if (url !== location.href) history.pushState(null, "", url);
  syncPassView();
});
passNarrowScreen.addEventListener("change", syncPassView);
addEventListener("popstate", () => {
  const state = readPassState();
  const sameQuery = ["date", "zone", "query", "sort", "page"].every(key => state[key] === passState[key]);
  passState = state;
  if (sameQuery) syncPassView();
  else loadPasses();
});
passState = readPassState();
loadPasses();
