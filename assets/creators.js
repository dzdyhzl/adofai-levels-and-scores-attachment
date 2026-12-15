const CREATOR_PAGE_SIZE = 20;
const creatorUi = Object.fromEntries(["creatorForm", "creatorQuery", "creatorAll", "creatorLink", "creatorResults", "creatorStatus", "creatorRetry", "creatorCards", "creatorPage", "pager", "pageNumbers"].map(id => [id, document.getElementById(id)]));
let creatorGeneration = 0;
let creatorState = readCreatorState();

function readCreatorState() {
  const params = new URLSearchParams(location.search);
  const page = Number(params.get("page") || 1);
  return { query: (params.get("query") || "").trim(), page: Number.isSafeInteger(page) && page > 0 && page <= 1000000 ? page : 1 };
}

function creatorUrl(state) {
  const url = new URL(location.href);
  url.search = "";
  if (state.query) url.searchParams.set("query", state.query);
  if (state.page > 1) url.searchParams.set("page", state.page);
  return url.href;
}

function openCreatorState(state, restoreInput = true) {
  const url = creatorUrl(state);
  if (url !== location.href) history.pushState(null, "", url);
  creatorState = state;
  loadCreators(restoreInput);
}

function creatorCount(value) {
  const scalar = typeof value === "number" || (typeof value === "string" && value.trim() !== "");
  return scalar && Number.isSafeInteger(Number(value)) && Number(value) >= 0 ? formatCount(value) : "—";
}

function creatorLevelSearchUrl(field, name) {
  const url = new URL("index.html", location.href);
  url.searchParams.set(field, name);
  return url.href;
}

function renderCreator(creator) {
  const card = document.createElement("article");
  card.className = "creatorCard";
  const heading = document.createElement("h3");
  const searchableName = typeof creator.name === "string" ? creator.name.trim() : "";
  const name = searchableName || "未知创作者";
  const validId = Number.isSafeInteger(creator.id) && creator.id > 0;
  if (validId) {
    const link = document.createElement("a");
    link.textContent = name;
    link.href = "https://tuforums.com/creator/" + creator.id;
    link.target = "_blank";
    link.rel = "noopener noreferrer";
    heading.append(link);
  } else heading.textContent = name;
  const identity = document.createElement("p");
  identity.className = "creatorIdentity";
  identity.textContent = [validId ? "ID " + creator.id : "ID 缺失", typeof creator.user?.username === "string" && creator.user.username.trim() ? "@" + creator.user.username : "无关联用户名"].join(" · ");
  const counts = document.createElement("dl");
  counts.className = "creatorCounts";
  for (const [label, value] of [["谱面数", creator.chartsTotal], ["谱面通关数", creator.totalChartClears], ["谱面点赞数", creator.totalChartLikes]]) {
    const field = document.createElement("div");
    const term = document.createElement("dt");
    term.textContent = label;
    const amount = document.createElement("dd");
    amount.textContent = creatorCount(value);
    field.append(term, amount);
    counts.append(field);
  }
  card.append(heading, identity, counts);
  if (searchableName) {
    const actions = document.createElement("div");
    actions.className = "creatorActions";
    actions.setAttribute("aria-label", name + "的谱面搜索快捷方式");
    for (const [field, label] of [["charterName", "按采音师搜索"], ["vfxerName", "按特效师搜索"]]) {
      const link = document.createElement("a");
      link.className = "creatorSearchLink";
      link.href = creatorLevelSearchUrl(field, searchableName);
      link.textContent = label;
      link.setAttribute("aria-label", label + "：" + name);
      actions.append(link);
    }
    card.append(actions);
  }
  return card;
}

async function loadCreators(restoreInput = true) {
  const generation = ++creatorGeneration;
  const state = { ...creatorState };
  if (restoreInput) creatorUi.creatorQuery.value = state.query;
  creatorUi.creatorLink.href = creatorUrl(state);
  creatorUi.creatorResults.setAttribute("aria-busy", "true");
  creatorUi.creatorCards.replaceChildren();
  creatorUi.pager.hidden = true;
  creatorUi.creatorRetry.hidden = true;
  creatorUi.creatorStatus.className = "";
  creatorUi.creatorStatus.textContent = "正在查询公开创作者…";
  const request = async () => {
    const params = new URLSearchParams({ query: state.query, limit: CREATOR_PAGE_SIZE, offset: (state.page - 1) * CREATOR_PAGE_SIZE });
    const data = await fetchJson(API_BASE + "/v3/creators/search?" + params);
    if (generation !== creatorGeneration) throw new DOMException("Superseded", "AbortError");
    if (!Array.isArray(data?.results) || !Number.isSafeInteger(data.total) || data.total < 0 || data.results.some(row => !row || typeof row !== "object" || Array.isArray(row))) throw new Error("公开接口返回了无效的创作者集合。");
    return data;
  };
  try {
    let data = await request();
    let pages = Math.max(1, Math.ceil(data.total / CREATOR_PAGE_SIZE));
    if (state.page > pages) {
      state.page = pages;
      data = await request();
      pages = Math.max(1, Math.ceil(data.total / CREATOR_PAGE_SIZE));
      creatorState = state;
      history.replaceState(null, "", creatorUrl(state));
      creatorUi.creatorLink.href = creatorUrl(state);
    }
    creatorUi.creatorCards.append(...data.results.map(renderCreator));
    creatorUi.creatorStatus.textContent = data.results.length ? "本页 " + data.results.length + " 位；当前公开集合 " + formatCount(data.total) + " 位创作者。" : "搜索条件下暂无公开创作者。";
    creatorUi.creatorPage.textContent = "第 " + state.page + " / " + pages + " 页";
    renderPageNumbers(creatorUi.pageNumbers, state.page, pages, page => openCreatorState({ ...creatorState, page }, false));
    creatorUi.pager.hidden = data.total <= CREATOR_PAGE_SIZE;
  } catch (error) {
    if (generation !== creatorGeneration) return;
    creatorUi.creatorStatus.className = "error";
    creatorUi.creatorStatus.textContent = "查询失败：" + error.message;
    creatorUi.creatorRetry.hidden = false;
  } finally {
    if (generation === creatorGeneration) creatorUi.creatorResults.setAttribute("aria-busy", "false");
  }
}

creatorUi.creatorForm.addEventListener("submit", event => {
  event.preventDefault();
  openCreatorState({ query: creatorUi.creatorQuery.value.trim(), page: 1 });
});
creatorUi.creatorAll.addEventListener("click", () => openCreatorState({ query: "", page: 1 }));
creatorUi.creatorRetry.addEventListener("click", () => loadCreators(false));
addEventListener("popstate", () => { creatorState = readCreatorState(); loadCreators(); });
loadCreators();
