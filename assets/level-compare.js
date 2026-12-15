function setupLevelComparison(currentLevel, currentDifficulty) {
  const panel = document.getElementById("comparePanel");
  const form = document.getElementById("compareForm");
  const input = document.getElementById("compareId");
  const status = document.getElementById("compareStatus");
  const clear = document.getElementById("clearCompare");
  const share = document.getElementById("shareCompare");
  const manualShare = document.getElementById("manualCompareShare");
  const shareUrl = document.getElementById("compareShareUrl");
  const result = document.getElementById("compareResult");
  const body = document.getElementById("compareBody");
  const tagsResult = document.getElementById("compareTags");
  const tagStatus = document.getElementById("compareTagStatus");
  const tagGroups = document.getElementById("compareTagGroups");
  const currentRows = new Map(levelInfoRows(currentLevel, currentDifficulty));
  let generation = 0;
  let requestedId = null;

  function numericValue(value) {
    return value == null || String(value).trim() === "" || !Number.isFinite(Number(value))
      ? null : Number(value);
  }

  function readTags(level) {
    if (!Array.isArray(level.tags)) return null;
    const tags = new Map();
    let invalid = false;
    for (const tag of level.tags) {
      const id = String(tag?.id ?? "");
      const name = typeof tag?.name === "string" ? tag.name.trim() : "";
      if (!/^[0-9]+$/.test(id) || !Number.isSafeInteger(Number(id)) || Number(id) <= 0 || !name) {
        invalid = true;
        continue;
      }
      const key = String(Number(id));
      if (!tags.has(key)) tags.set(key, { name, group: toText(tag.group) || "未分组" });
    }
    return { tags, invalid };
  }

  function renderTags(other) {
    tagGroups.replaceChildren();
    const current = readTags(currentLevel);
    const compared = readTags(other);
    tagsResult.hidden = false;
    if (!current || !compared) {
      const missing = [!current && `当前 #${currentLevel.id}`, !compared && `对比 #${other.id}`].filter(Boolean);
      tagStatus.textContent = `${missing.join("、")}未返回标签列表，无法判定共同或独有标签；缺失不等同于无标签。`;
      return;
    }
    tagStatus.textContent = "仅比较两侧返回的有效 ID 和名称，重复 ID 只计一次；空列表表示接口未列出标签。";
    const invalidLevels = [current.invalid && ("当前 #" + currentLevel.id), compared.invalid && ("对比 #" + other.id)].filter(Boolean);
    if (invalidLevels.length) tagStatus.textContent = invalidLevels.join("、") + "含无效标签项；只显示有效 ID，集合差异可能不完整。";
    for (const [title, tags] of [
      ["两者都有", [...current.tags].filter(([id]) => compared.tags.has(id))],
      [`仅当前 #${currentLevel.id}`, [...current.tags].filter(([id]) => !compared.tags.has(id))],
      [`仅对比 #${other.id}`, [...compared.tags].filter(([id]) => !current.tags.has(id))]
    ]) {
      const section = document.createElement("section");
      const heading = document.createElement("h4");
      heading.textContent = `${title}（${tags.length}）`;
      section.append(heading);
      if (!tags.length) {
        const empty = document.createElement("p");
        empty.textContent = invalidLevels.length ? "无可确认标签" : "无此类标签";
        section.append(empty);
      } else {
        const list = document.createElement("ul");
        for (const [id, tag] of tags) {
          const item = document.createElement("li");
          const link = document.createElement("a");
          link.href = `index.html?search=1&tagId=${encodeURIComponent(id)}#result`;
          link.textContent = `${tag.group} · ${tag.name}`;
          link.setAttribute("aria-label", `查找标签 ${tag.group} · ${tag.name}（#${id}）的谱面`);
          item.append(link);
          list.append(item);
        }
        section.append(list);
      }
      tagGroups.append(section);
    }
  }

  function render(other, difficulty) {
    const otherRows = new Map(levelInfoRows(other, difficulty));
    document.getElementById("compareCurrent").textContent = `当前 #${currentLevel.id}`;
    const otherHeading = document.getElementById("compareOther");
    const link = document.createElement("a");
    link.href = `level.html?id=${encodeURIComponent(other.id)}`;
    link.textContent = `查看对比 #${other.id}`;
    otherHeading.replaceChildren(link);
    const numbers = {
      "谱面底分": [currentDifficulty?.baseScore ?? currentLevel.baseScore, difficulty?.baseScore ?? other.baseScore, 1, ""],
      "歌曲时长": [currentLevel.levelLengthInMs, other.levelLengthInMs, 1000, " 秒"],
      "总轨道数": [currentLevel.tilecount ?? currentLevel.tileCount, other.tilecount ?? other.tileCount, 1, ""],
      "初始 BPM": [currentLevel.bpm, other.bpm, 1, ""]
    };
    body.replaceChildren();
    for (const label of new Set([...currentRows.keys(), ...otherRows.keys()])) {
      const row = document.createElement("tr");
      const heading = document.createElement("th");
      heading.scope = "row";
      heading.textContent = label;
      row.append(heading);
      for (const [rows, diff] of [[currentRows, currentDifficulty], [otherRows, difficulty]]) {
        const cell = document.createElement("td");
        const value = rows.get(label);
        if (label === "评级" && value && diff) cell.append(createDiffBadge(diff, value));
        else cell.textContent = value ?? "未获取到";
        row.append(cell);
      }
      if (numbers[label]) {
        const [first, second, scale, unit] = numbers[label];
        const a = numericValue(first);
        const b = numericValue(second);
        if (a != null && b != null && (label !== "歌曲时长" || (a > 0 && b > 0))) {
          const delta = Number(((b - a) / scale).toFixed(2)) || 0;
          const note = document.createElement("small");
          note.className = "compareDelta";
          note.textContent = `差值 ${delta > 0 ? "+" : ""}${delta.toLocaleString("zh-CN", { maximumFractionDigits: 2 })}${unit}`;
          row.lastElementChild.append(note);
        }
      }
      body.append(row);
    }
    renderTags(other);
  }

  async function compare(raw, writeHistory = false) {
    const token = ++generation;
    const valid = /^[0-9]+$/.test(raw) && Number.isSafeInteger(Number(raw)) && Number(raw) > 0;
    requestedId = valid ? String(Number(raw)) : raw;
    input.value = requestedId;
    input.removeAttribute("aria-invalid");
    clear.disabled = !raw;
    share.disabled = true;
    manualShare.hidden = true;
    result.hidden = true;
    tagsResult.hidden = true;
    status.classList.remove("error");
    panel.removeAttribute("aria-busy");
    if (writeHistory) {
      const url = new URL(location.href);
      if (requestedId) url.searchParams.set("compare", requestedId);
      else url.searchParams.delete("compare");
      if (url.href !== location.href) history.pushState(null, "", url);
    }
    if (!raw) {
      status.textContent = "尚未选择对比谱面。";
      return;
    }
    if (!valid || requestedId === String(currentLevel.id)) {
      status.textContent = valid ? "请选择与当前谱面不同的 ID。" : "请输入有效的正整数谱面 ID。";
      status.classList.add("error");
      input.setAttribute("aria-invalid", "true");
      return;
    }
    status.textContent = `正在加载对比谱面 #${requestedId}…`;
    panel.setAttribute("aria-busy", "true");
    try {
      const rawLevel = await fetchJson(`${API_BASE}/v2/database/levels/byId/${requestedId}`);
      if (token !== generation) return;
      const other = rawLevel?.level || rawLevel?.data || rawLevel;
      if (String(other?.id) !== requestedId || other.isHidden || other.isDeleted) throw new Error("未找到可公开查看的谱面");
      const difficulty = await resolveDifficulty(API_BASE, other);
      if (token !== generation) return;
      render(other, difficulty);
      result.hidden = false;
      share.disabled = false;
      status.textContent = `正在比较 #${currentLevel.id} 与 #${other.id}。数值差保留至多两位小数；链接会重新获取公开数据。`;
    } catch (error) {
      if (token !== generation) return;
      status.textContent = `比较失败：${error.message}。可重新比较或更换 ID；当前谱面的信息与通关记录仍可使用。`;
      status.classList.add("error");
    } finally {
      if (token === generation) panel.removeAttribute("aria-busy");
    }
  }

  form.addEventListener("submit", (event) => {
    event.preventDefault();
    compare(input.value.trim(), true);
  });
  clear.addEventListener("click", () => {
    compare("", true);
    input.focus();
  });
  share.addEventListener("click", async () => {
    const currentView = location.href;
    const url = new URL(currentView);
    url.hash = "comparePanel";
    try {
      await navigator.clipboard.writeText(url.href);
      if (location.href === currentView) status.textContent = "已复制，打开链接即可恢复两张谱面的比较。";
    } catch {
      if (location.href !== currentView) return;
      manualShare.hidden = false;
      shareUrl.value = url.href;
      shareUrl.focus();
      shareUrl.select();
      status.textContent = "无法自动复制，请手动复制已选中的比较链接。";
    }
  });
  addEventListener("popstate", () => {
    const id = new URLSearchParams(location.search).get("compare") || "";
    if (id !== requestedId) compare(id);
  });
  panel.hidden = false;
  return compare(new URLSearchParams(location.search).get("compare") || "");
}
