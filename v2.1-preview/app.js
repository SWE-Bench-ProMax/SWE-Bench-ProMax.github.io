const $ = (s) => document.querySelector(s),
  main = $("main"),
  dialog = $("dialog"),
  tip = $("#tip");
const hf = "https://huggingface.co/datasets/swe-bench-promax/SWE-Bench-ProMax",
  trajectoryDataset = hf + "-Trajectories",
  repoUrl = "https://github.com/SWE-Bench-ProMax/SWE-Bench-ProMax",
  paper = "https://arxiv.org/abs/2608.09802";
const esc = (s) =>
  String(s)
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;");
const link = (url, name) =>
  `<a href="${url}" target="_blank" rel="noopener">${name}${I.ArrowUpRight}</a>`;
const unique = (a) => [...new Set(a)];
const logo = (name) =>
  `<img width="19" height="19" src="assets/${name}.svg" alt="">`;
const models = {
  v2: [
    ["Claude Opus 5.6", "claude-color", "#cc501d"],
    ["Claude Opus 5.5", "claude-color", "#d48a58"],
    ["Tencent Hy4", "hunyuan-color", "#0284c7"],
    ["GPT-6.3 Astra", "openai", "#15836c"],
    ["GPT-6 Luna", "openai", "#007960"],
    ["DeepSeek-V4.1-Flash", "deepseek-color", "#7741ce"],
    ["Gemini 4 Neon", "gemini-color", "#195bce"],
  ],
  v1: [
    ["Gemini 3 Pro", "gemini-color", "#195bce"],
    ["Claude Sonnet 4.6", "claude-color", "#dc6639"],
    ["GPT-5.2", "openai", "#188366"],
    ["GLM-5", "zhipu-color", "#259fb6"],
    ["Kimi K2.5", "kimi-color", "#444"],
    ["Qwen3.5", "qwen-color", "#7741ce"],
  ],
};
// V2.1 Audited scores & evidence come from AUDIT_DATA (offline Docker-verified).
let evalMode = "audited"; // "audited" (V2.1 default) | "original" (V2.0.1)
let auditLangFilter = "all";
let auditQuery = "";

const auditMap = new Map(
  (typeof AUDIT_DATA !== "undefined" ? AUDIT_DATA.models : []).map((m) => [
    m.model + "|" + m.effort,
    m,
  ]),
);

function setEvalMode(mode) {
  evalMode = mode === "original" ? "original" : "audited";
  document.querySelectorAll(".evalSwitch button").forEach((btn) => {
    btn.classList.toggle("on", btn.dataset.mode === evalMode);
  });
  const noteEl = $("#plotNote");
  if (noteEl && V2) {
    noteEl.innerHTML =
      I.Info +
      (evalMode === "audited"
        ? "V2.1 (original PR tests + 28 manually reviewed audit suites) · mini-swe-agent 2.4.6 · Mean of 3 rounds · Standard API pricing"
        : "V2.0.1 (original repository PR tests only) · mini-swe-agent 2.4.6 · Mean of 3 rounds · Standard API pricing");
  }
  compare();
}

const scores = {
  get v2() {
    return configs.map((cfg, k) => {
      const eff = level(k);
      const am = auditMap.get(cfg.model + "|" + eff);
      const pct = am
        ? evalMode === "audited"
          ? am.audit_mean_pct
          : (am.v201_mean_pct ?? am.orig_mean_pct)
        : cfg.mean_pct;
      return [
        models.v2.findIndex((m) => m[0] === cfg.model),
        eff,
        cfg.ideal_cost_usd,
        pct,
      ];
    });
  },
  v1: [
    [
      [0.6, 26.5],
      [2.32, 30.6],
      [0.19, 21.8],
      [0.1, 22.9],
      [0.37, 26.5],
      [0.93, 20.6],
    ],
    [
      [1.49, 19.4],
      [4.77, 38.8],
      [3.6, 41.2],
      [0.24, 36.5],
      [0.72, 32.9],
      [0.78, 36.5],
    ],
  ].flatMap((rows, j) =>
    rows.map(([c, p], i) => [i, ["Mini-SWE-Agent", "OpenHands"][j], c, p]),
  ),
};
let listSort = "",
  listDir = 1,
  v,
  page,
  V2,
  list,
  selected,
  sort = 3,
  rankDir = -1,
  q = "",
  languageFilter = "",
  model = "",
  effort = "",
  round = "",
  result = "",
  num = 0,
  filtered = [],
  rows = [];
const tabs = {
  overview: "Overview",
  tasks: "Task explorer",
  runs: "Runs",
  blog: "Blog",
  about: "About",
};
// Save the list entry before following a run. Native links also support opening
// multiple runs in separate tabs without changing the current list.
document.addEventListener("click", event => {
  const link = event.target.closest("a.trial, a.outcome");
  if (!link || event.defaultPrevented || event.button || event.ctrlKey || event.metaKey ||
      event.shiftKey || event.altKey || $(".runPage")) return;
  event.preventDefault();
  const snapshot = {
    y: scrollY, num, listSort, listDir, query: $(".filters input[type=search]")?.value,
    filters: [...document.querySelectorAll(".filters select")].map(el => el.value),
    open: [...document.querySelectorAll(".group[open]")].map(el => el.dataset.row),
    task: dialog.open ? Number(link.hash.split("/")[3]) : null,
    offset: dialog.scrollTop,
  };
  history.replaceState({snapshot}, "");
  history.pushState({from:page}, "", link.href);
  route();
});

function restoreList(state) {
  const search = $(".filters input[type=search]");
  if (search) {
    search.value = state.query;
    q = search.value.trim().toLowerCase();
  }
  [languageFilter, model="", effort="", round="", result=""] = state.filters;
  document.querySelectorAll(".filters select").forEach((el, i) => {
    el.value = state.filters[i];
    el.parentElement.querySelector("span").textContent = el.selectedOptions[0].text;
  });
  ({num, listSort, listDir} = state);
  show();
  for (const group of document.querySelectorAll(".group"))
    group.open = state.open.includes(group.dataset.row);
  if (state.task != null) {
    detail(state.task);
    dialog.scrollTop = state.offset;
  }
  scrollTo(0, state.y);
}

function route() {
  document.title = "SWE-Bench-ProMax";
  const url = new URL(location.href);
  if (url.searchParams.has("v")) {
    url.searchParams.delete("v");
    history.replaceState(history.state, "", url);
  }
  let [a, b, config, task, trial] = location.hash.slice(1).split("/");
  v = a === "v1" ? a : "v2";
  page = b === "audit" ? "audit" : (Object.hasOwn(tabs, b) ? b : "overview");
  if ((page === "blog" || page === "audit") && v === "v1") {
    v = "v2";
    history.replaceState(history.state, "", "#v2/" + page);
  }
  V2 = v === "v2";
  if (!V2 && sort === 5) { sort = 3; rankDir = -1; }
  listSort = "";
  list = tasks[v];
  selected = models[v].map((_, i) => i);
  q = languageFilter = model = effort = round = result = "";
  const runIndex = configs.findIndex((c, k) => c.slug === config || String(k) === config);
  if (V2 && page === "runs") {
    if (runIndex >= 0) {
      model = runModel(runIndex);
      effort = level(runIndex);
      if (config !== configs[runIndex].slug) {
        const path = location.hash.split("/");
        path[2] = configs[runIndex].slug;
        history.replaceState(history.state, "", path.join("/"));
      }
    } else if (config) {
      const [key, intensity] = config.split("_");
      model = configs.find(c => modelSlug(c) === key)?.model || "";
      effort = efforts.find(e => e.toLowerCase() === intensity) || "";
    }
  }
  num = 0;
  dialog.close();
  tip.hidden = true;
  $("nav").innerHTML = Object.entries(tabs)
    .map(
      ([id, title]) =>
        `<a class="${id === page ? "active" : ""}" href="#${id === "blog" ? "v2" : v}/${id}">${title}</a>`,
    )
    .join("");
  $("aside").innerHTML =
    link(paper, I.FileText + "Paper") +
    link(page === "about" || page === "blog" ? hf : hf + "/viewer/" + v, logo("huggingface-color") + "Dataset") +
    link(repoUrl, logo("github") + "<span>GitHub</span>");
  $("footer").innerHTML =
    "<b>SWE-Bench-ProMax</b>" +
    `<a href="#${v}/${page === "overview" ? "overview" : "about"}/citation">Cite</a>` +
    link(paper, "Paper") +
    link(hf, "Hugging Face") +
    link(repoUrl, "GitHub") +
    link("mailto:yuling.shi@sjtu.edu.cn", "Contact");
  if (V2 && page === "runs" && runIndex >= 0 && /^\d+$/.test(task) && /^[123]$/.test(trial) && list[Number(task)]) {
    runPage(Number(task), runIndex, Number(trial));
    scrollTo(0, 0);
    return;
  }
  let version = `<label class="control">${I.Database} Dataset <strong>${v.toUpperCase()}</strong>${I.ChevronDown}<select aria-label="Dataset version" onchange="location.hash=this.value+'/${page}'"><option value="v2">V2</option><option value="v1" ${V2 ? "" : "selected"}>V1</option></select></label>`;
  const allTasks = [...tasks.v1, ...tasks.v2];
  const stats = `<div class="stats">${I.Boxes}<b>${allTasks.length} tasks</b><span>(<a href="#v1/tasks">V1: ${tasks.v1.length}</a> + <a href="#v2/tasks">V2: ${tasks.v2.length}</a>)</span><i></i>${I.FolderGit2}<span>${unique(allTasks.map(t => t.repo)).length} repos<span class="suffix">itories</span></span><i></i>${I.CodeXml}<span>${unique(allTasks.map(t => t.lang)).length} lang<span class="suffix">uage</span>s</span></div>`;
  let overview = page === "overview";
  const evalSwitchHtml =
    overview && V2 && typeof AUDIT_DATA !== "undefined"
      ? `<div class="evalSwitch" role="group" aria-label="Evaluation suite"><button type="button" data-mode="audited" class="${evalMode === "audited" ? "on" : ""}" onclick="setEvalMode('audited')">V2.1 <span class="tag">Audited</span></button><button type="button" data-mode="original" class="${evalMode === "original" ? "on" : ""}" onclick="setEvalMode('original')">V2.0.1 <span class="tag">PR tests</span></button></div>`
      : "";
  const updatesStrip =
    overview && V2
      ? `<div class="updatesStrip"><span class="upBadge">V2.1 Update</span><span>Added <b>28 manually reviewed behavioral audit suites</b> on top of original PR tests. <a href="#v2/blog/v2-1-audit">Read the V2.1 audit post &rarr;</a> · <a href="#v2/audit">Browse audit suites &rarr;</a></span></div>`
      : "";
  const pageHeading = overview ? "Leaderboard" : (page === "audit" ? "V2.1 Audit Suites & Evidence" : tabs[page]);
  const heroLinks = `<div class="heroLinks">${link(repoUrl, logo("github") + "GitHub")}${link(hf, logo("huggingface-color") + "Dataset")}${link(paper, I.FileText + "Paper")}</div>`;
  main.innerHTML =
    (overview
      ? `<section class="hero"><div><h1>SWE-Bench-ProMax</h1><p>Evaluating coding agents on extreme-scale code refactoring across seven languages.</p>${stats}${heroLinks}${updatesStrip}</div></section>`
      : "") +
    `<section class="heading"><h2>${pageHeading}</h2><div class="tools">${evalSwitchHtml}${page === "about" || page === "blog" || page === "audit" ? "" : version}${overview ? `<div class="chooser"><button id="choose" aria-expanded="false" onclick="toggleMenu()">${I.SlidersHorizontal} Models <span id="count"></span>${I.ChevronDown}</button><div hidden id="menu"></div></div>` : ""}</div></section><div id="content"></div>`;
  if (overview) {
    $("#content").innerHTML =
      `<section class="card" id="plot"><div class="plothead"><h3>Pass rate vs. cost</h3><div class="legend ${v}"><b></b>Pareto frontier</div>${V2 ? "" : `<button title="Expand chart" aria-label="Expand chart" onclick="expand()">${I.Maximize2}</button>`}</div><div class="chart"></div><div class="note" id="plotNote">${I.Info}${V2 ? (evalMode === "audited" ? "V2.1 (original PR tests + 28 manually reviewed audit suites) · mini-swe-agent 2.4.6 · Mean of 3 rounds · Standard API pricing" : "V2.0.1 (original repository PR tests only) · mini-swe-agent 2.4.6 · Mean of 3 rounds · Standard API pricing") : "V1 · Mini-SWE-Agent and OpenHands" + link("https://arxiv.org/html/2608.09802v1", "Paper results")}</div></section><div id="ranking" class="${v}"></div>${V2 && typeof AUDIT_DATA !== "undefined" ? `<details id="auditCompare"><summary class="citeSummary"><span>Compare V2.1 with original PR tests (28 added audit suites)</span>${I.ChevronDown}</summary><div class="citeBody"><div id="auditDropSection"></div><p style="margin:14px 0 2px;font-size:13.5px;"><a href="#v2/audit">Inspect all 28 audit suites &amp; evidence &rarr;</a></p></div></details>` : ""}${V2 && typeof scaleComparisonHtml === "function" ? `<details id="scaleCompare"><summary class="citeSummary"><span>How large are V2 tasks? (avg 38.9 files · 2,536 changed lines)</span>${I.ChevronDown}</summary><div class="citeBody">${scaleComparisonHtml()}</div></details>` : ""}${citation(true)}`;
    compare();
    if (V2 && typeof AUDIT_DATA !== "undefined") {
      renderAuditDropChart();
    }
  } else if (page === "audit") {
    document.title = "V2.1 Audit Suites · SWE-Bench-ProMax";
    $("#content").innerHTML = `<p style="margin:0 0 14px;font-size:13.5px;"><a href="#v2">&larr; Back to Leaderboard</a> · <a href="#v2/blog/v2-1-audit">Read the V2.1 audit post &rarr;</a></p><div id="auditExplorerSection"></div>`;
    renderAuditExplorer();
  } else if (page === "about") about();
  else if (page === "blog") renderBlog(config);
  else {
    explore();
    if (history.state?.snapshot) {
      restoreList(history.state.snapshot);
      return;
    }
  }
  scrollTo(0, 0);
  if ((overview || page === "about") && config === "citation") {
    const el = $("#citation");
    if (el) {
      el.open = true;
      el.scrollIntoView();
    }
  }
}
function toggleMenu() {
  $("#menu").hidden = !$("#menu").hidden;
  $("#choose").setAttribute("aria-expanded", !$("#menu").hidden);
}
document.addEventListener("click", (e) => {
  if ($("#menu") && !$("#menu").hidden && !(V2 ? e.composedPath().includes($(".chooser")) : e.target.closest(".chooser")))
    toggleMenu();
});
onkeydown = (e) => {
  if (e.key === "Escape" && $("#menu") && !$("#menu").hidden) toggleMenu();
};
function choose(i) {
  if (i < 0) selected = V2 && selected.length === models[v].length ? [] : models[v].map((_, j) => j);
  else if (selected.includes(i)) selected = selected.filter((j) => j !== i);
  else selected.push(i);
  compare();
}
function compare() {
  $("#count").textContent = selected.length;
  $("#menu").innerHTML =
    '<div>Compare models<button onclick="choose(-1)">' + (V2 && selected.length === models[v].length ? "Clear all" : "Select all") + '</button></div>' +
    models[v]
      .map(
        ([name, img], i) =>
          `<label><input type="checkbox" onchange="choose(${i})" ${selected.includes(i) ? "checked" : ""} ${!V2 && selected.length === 1 && selected[0] === i ? "disabled" : ""}>${logo(img)}${name}</label>`,
      )
      .join("");
  const costSortable = scores[v].filter((r) => selected.includes(r[0]));
  const priced = costSortable.filter((r) => r[2] != null).sort((a, b) => a[2] - b[2]);
  const frontierKeys = new Set(
    priced
      .filter((r, i, a) => a.slice(0, i).every((x) => x[3] < r[3]))
      .map((r) => r[0] + "|" + r[1]),
  );
  rows = costSortable
    .sort((a, b) => (a[2] ?? 9999) - (b[2] ?? 9999))
    .map((r) => {
      const k = V2 ? configKey(r[0], r[1]) : -1;
      const am = V2 ? auditMap.get(models.v2[r[0]][0] + "|" + r[1]) : null;
      const steps = V2 ? (k >= 0 ? configs[k].avg_steps : am?.avg_steps ?? null) : null;
      return [...r, frontierKeys.has(r[0] + "|" + r[1]), steps];
    });
  chart();
  ranking();
}
function ranking() {
  const head = [
    "Model",
    V2 ? "Effort" : "Agent",
    "Cost / task",
    V2 ? "Pass rate ± SD" : "Pass rate",
    ...(V2 ? ["Avg. steps"] : []),
    "Explore",
  ];
  const colIdx = (name) =>
    name === "Model" ? 0
    : name === "Effort" || name === "Agent" ? 1
    : name === "Cost / task" ? 2
    : name.startsWith("Pass rate") ? 3
    : name === "Avg. steps" ? 5
    : -1;
  $("#ranking").innerHTML =
    `<div class="sub"><h3>Model rankings ${V2 ? `<span class="tag" style="margin-left:6px;font-size:12px;font-weight:650;padding:2px 7px;border-radius:5px;background:${evalMode === "audited" ? "#eff6ff" : "#f1f5f9"};color:${evalMode === "audited" ? "#1d4ed8" : "#475569"}">${evalMode === "audited" ? "V2.1" : "V2.0.1"}</span>` : ""}</h3><small>${V2 ? "80 tasks · 3-round mean · " : ""}Select a model for details</small></div><div class="card scroll"><table><thead><tr><th>#</th>${head.map((name) => { const i = colIdx(name); return i < 0 ? `<th>${name}</th>` : `<th><button onclick="rankDir=sort===${i}?-rankDir:${i}===3?-1:1;sort=${i};ranking()">${name}${sort === i ? (rankDir === 1 ? I.ArrowUp : I.ArrowDown) : I.ArrowUpDown}</button></th>`; }).join("")}</tr></thead><tbody>${[
      ...rows,
    ]
      .sort(
        (a, b) =>
          rankDir *
          (sort > 1
            ? (a[sort] ?? 9999) - (b[sort] ?? 9999)
            : sort === 1 && V2
              ? efforts.indexOf(a[1]) - efforts.indexOf(b[1])
              : (sort ? a[1] : models[v][a[0]][0]).localeCompare(
                sort ? b[1] : models[v][b[0]][0],
              )),
      )
      .map(([i, e, c, p, , steps]) => {
        const k = configKey(i, e);
        const am = V2 ? auditMap.get(models.v2[i][0] + "|" + e) : null;
        const sd = V2
          ? am
            ? evalMode === "audited"
              ? am.audit_sd_pct
              : (am.v201_sd_pct ?? am.orig_sd_pct)
            : configs[k]?.sd_pct
          : null;
        const rankNum = 1 + rows.filter((r) => r[3] > p).length;
        const costHtml = c == null ? `<span class="mutedNa" title="Standard API pricing unavailable">N/A</span>` : `$${c.toFixed(2)}`;
        return `<tr class="click" onclick="openConfig(${i},'${e}')"><td>${rankNum}</td><td><button class="modelName">${logo(models[v][i][1])}${models[v][i][0]} ${I.ChevronRight}</button></td><td>${e}</td><td>${costHtml}</td><td><span class="rateCell"><span class="meter"><i style="width:${Math.min(100, 2 * p)}%;background:${models[v][i][2]}"></i></span><span class="rateVal"><b>${p.toFixed(2)}%</b>${V2 && sd != null ? `<span class="sd"> ± ${sd.toFixed(2)}</span>` : ""}</span></span></td>${V2 ? `<td>${steps != null ? steps.toFixed(1) : "-"}</td>` : ""}<td class="actionText">${k >= 0 ? "Runs" : "Details"} →</td></tr>`;
      })
      .join("")}</tbody></table></div>`;
}
function chart() {
  document.querySelectorAll(".chart").forEach((el) => {
    const w = el.clientWidth,
      h = el.closest("dialog") ? Math.max(440, innerHeight - 210) : w < 460 ? 430 : 410,
      small = w < 730,
      L = 44,
      R = w - 26,
      B = h - 53,
      T = 42;
    const offset = V2 ? 0.8 : 0.1;
    const X = (c) =>
      L + (R - L) * Math.log1p(c / offset) / Math.log1p((V2 ? 26 : 5) / offset);
    const yMin = V2 ? 10 : 15;
    const ySpan = V2 ? 30 : 30;
    let Y = (p) => B - ((B - T) * (p - yMin)) / ySpan;
    let svg = `<svg xmlns="http://www.w3.org/2000/svg" width="${w}" height="${h}" font-family="Inter,Arial,sans-serif" font-size="12" fill="#70757d"><rect width="100%" height="100%" fill="white"/>`;
    const line = (x, y, u, z, stroke = "#e6e7e8", dash = "4 4") =>
      `<path d="M${x} ${y}L${u} ${z}" stroke="${stroke}" stroke-dasharray="${dash}"/>`;
    const txt = (x, y, t, anchor = "middle", style = "") =>
      `<text x="${x}" y="${y}" text-anchor="${anchor}" ${style}>${t}</text>`;
    svg +=
      txt(3, 16, V2 && evalMode === "audited" ? "Audited pass rate (V2.1)" : "Pass rate", "start", 'font-weight="550"') +
      txt(
        w / 2,
        h - 3,
        "Average cost per task (USD)",
        "middle",
        'font-weight="550"',
      );
    for (let y = yMin; y <= (V2 ? 40 : 45); y += 5)
      svg +=
        line(
          L,
          Y(y),
          R,
          Y(y),
          "#e6e7e8",
          y === yMin ? "none" : "4 4",
        ) + txt(L - 10, Y(y) + 4, y + "%", "end");
    for (let x of V2
      ? small
        ? [0, 0.5, 2, 5, 25]
        : [0, 0.5, 1, 2, 5, 10, 25]
      : small
        ? [0, 0.2, 1, 5]
        : [0, 0.1, 0.2, 0.5, 1, 2, 5])
      svg += line(X(x), T, X(x), B, "#efefef") + txt(X(x), B + 21, "$" + x);
    let pts = rows
      .filter((r) => r[2] != null)
      .map(([i, e, c, p, f]) => ({
        i,
        e,
        c,
        p,
        f,
        x: X(c),
        y: Y(p),
        color: models[v][i][2],
        name: models[v][i][0],
      }));
    for (let a of pts)
      for (let b of pts)
        if (a.i === b.i && a.c < b.c)
          svg += line(a.x, a.y, b.x, b.y, a.color + "77", "5 5");
    svg +=
      '<polyline points="' +
      pts
        .filter((t) => t.f)
        .map((t) => t.x + "," + t.y)
        .join(" ") +
      '" fill="none" stroke="#343940" stroke-linejoin="round" ' +
      (V2 ? 'stroke-width="2" stroke-linecap="round" stroke-dasharray="0 6"' : 'stroke-width="2.4"') +
      '/>';
    let boxes = pts.map((t) => [t.x - 11, t.y - 11, t.x + 11, t.y + 11]);
    for (let t of [...pts].sort((a, b) => b.f - a.f || b.p - a.p)) {
      let { x, y, name, color, f, p, c, e } = t;
      let label = small
        ? name.replace("Claude ", "").replace("GPT-6.3 Astra", "Astra").replace("GPT-6 Luna", "Luna").replace("Gemini 4 Neon", "Neon").replace("DeepSeek-V4.1-Flash", "DeepSeek") + (V2 ? " · " + e : " · " + (e === "OpenHands" ? "OH" : "Mini"))
        : name;
      let width = small
          ? label.length * 6.3 + 9
          : Math.max(V2 ? 150 : 190, label.length * 7.2 + 12),
        height = small ? 19 : 37;
      let options = small
        ? [
            [0, -22],
            [0, 22],
            [-22, 0],
            [22, 0],
          ]
        : [
            [0, -36],
            [width / 2 + 14, 0],
            [-width / 2 - 14, 0],
            [0, 36],
            [-width * 0.58, 38],
            [width * 0.58, -38],
            [width * 0.58, 38],
            [-width * 0.58, -38],
          ];
      if (!small) {
        const offsets = V2
          ? {
              ".05": [100, -10],
              2.32: [-74, 40],
              2.17: [-74, 40],
              3.78: [86, 40],
              3.46: [-66, 50],
              3.4: [-66, 50],
              4.2: [-72, -40],
              4.59: [78, -36],
              3.49: [-44, -36],
              24.2: [-18, 44],
            }
          : {
              ".1": [-85, 0],
              ".19": [0, 35],
              ".78": [-30, -44],
              ".93": [0, 34],
              ".6": [0, 34],
              ".37": [0, -36],
              ".72": [-94, -4],
              2.32: [0, 40],
            };
        const preferred = offsets[String(c).replace(/^0/, "")];
        if (preferred) options.unshift(preferred);
      } else if (V2) {
        const offsets = {
          4.59: [28, -46],
          4.2: [-5, -45],
          3.49: [-18, -46],
          3.4: [-32, 54],
          3.78: [65, 36],
          2.17: [-80, 52],
          1.12: [-35, -46],
          0.05: [30, -8],
        };
        if (offsets[c]) options.unshift(offsets[c]);
      }
      for (let d = 60; d < h; d += 24)
        options.push([0, d], [0, -d], [-width * 0.7, d], [width * 0.7, d]);
      // Try more positions for clustered points.
      if (V2 || small)
        for (let dx = width; dx < w; dx += width / 2)
          for (let dy = 0; dy < h; dy += height + 4)
            options.push([dx, dy], [dx, -dy], [-dx, dy], [-dx, -dy]);
      for (let [dx, dy] of options) {
        let u = Math.min(w - width / 2 - 3, Math.max(L + width / 2, x + dx)),
          z = y + dy,
          a = u - width / 2,
          b = z - height / 2;
        if (
          b < 3 ||
          b + height > B - 1 ||
          boxes.some(
            ([l, t, r, m]) => a < r && a + width > l && b < m && b + height > t,
          )
        )
          continue;
        boxes.push([a, b, a + width, b + height]);
        if (V2) {
          // Connect only distant labels, stopping just outside the text box.
          const endX = Math.max(a - 3, Math.min(x, a + width + 3));
          const endY = Math.max(b - 3, Math.min(y, b + height + 3));
          if (Math.hypot(x - endX, y - endY) > (small ? 16 : 24))
            svg += line(x, y, endX, endY, "#d1d5db", "none");
        } else if (Math.hypot(x - u, y - z) > (small ? 24 : 47))
          svg += line(x, y, u, z, "#bcc1c8", "none");
        svg +=
          `<g stroke="white" stroke-width="4" paint-order="stroke" style="cursor:pointer" data-point="${pts.indexOf(t)}">` +
          txt(
            u,
            z + (small ? 4 : -3),
            label,
            "middle",
            `font-weight="${f ? 680 : 550}" fill="${f ? color : "#424956"}" font-size="${small ? 11 : 13}"`,
          ) +
          (small
            ? ""
            : txt(
                u,
                z + 14,
                e + " · " + p + "% · $" + c.toFixed(2),
                "middle",
                'font-size="11.5"',
              )) +
          "</g>";
        break;
      }
    }
    pts.forEach(({ x, y, f, color, name, e, c, p }, j) => {
      let title = name + " · " + e + " · " + p + "% · $" + c.toFixed(2);
      svg += `<g tabindex="0" role="button" aria-label="${title}" data-point="${j}" style="cursor:pointer"><circle cx="${x}" cy="${y}" r="11" fill="transparent"/><circle cx="${x}" cy="${y}" r="${w < 300 ? 4.6 : 6.3}" stroke-width="${w < 300 ? 2 : 2.7}" fill="${f ? color : "white"}" stroke="${f ? "white" : color}"/></g>`;
    });
    el.innerHTML = svg + "</svg>";
    // Keep the visible centers selectable even when touch targets overlap.
    const dots = el.querySelectorAll("g[role=button]");
    dots.forEach((g, j) => {
      const point = pts[j];
      const gap = Math.min(...pts.filter(t => t !== point).map(t => Math.hypot(t.x - point.x, t.y - point.y)));
      g.firstChild.setAttribute("r", Math.min(12, gap * 0.6));
    });
    el.querySelectorAll("[data-point]").forEach((g) => {
      let t = pts[g.dataset.point];
      g.onfocus = g.onmouseenter = () => {
        let r = g.getBoundingClientRect();
        (el.closest("dialog") || document.body).append(tip);
        tip.hidden = false;
        tip.innerHTML =
          "<b>" +
          t.name +
          " · " +
          t.e +
          "</b><br>" +
          t.p +
          "% pass rate · $" +
          t.c.toFixed(2) +
          " / task";
        tip.style.left =
          Math.max(
            6,
            Math.min(
              innerWidth - tip.offsetWidth - 6,
              r.x - tip.offsetWidth / 2,
            ),
          ) + "px";
        tip.style.top = Math.max(5, r.top - 70) + "px";
      };
      g.onclick = event => {
        let target = t;
        if (event && g.hasAttribute("role")) {
          const bounds = g.ownerSVGElement.getBoundingClientRect();
          const distance = point => Math.hypot(event.clientX - bounds.left - point.x, event.clientY - bounds.top - point.y);
          target = pts.reduce((a, b) => distance(a) <= distance(b) ? a : b);
        }
        openConfig(target.i, target.e);
      };
      g.onkeydown = (event) => {
        if (event.key === "Enter" || event.key === " ") {
          event.preventDefault();
          g.onclick();
        }
      };
      g.onblur = g.onmouseleave = () => (tip.hidden = true);
    });
  });
}
onresize = () => {
  if (page === "overview") chart();
};
onscroll = () => (tip.hidden = true);
dialog.onclose = () => {
  if (dialog.open) return;
  tip.hidden = true;
  document.body.append(tip);
  dialog.innerHTML = "";
};
dialog.onclick = (e) => {
  if (e.target === dialog) dialog.close();
};
function pop(title, body, wide = false) {
  dialog.className = wide ? "big" : "";
  dialog.innerHTML = `<article><div class="sub"><h3>${title}</h3><button aria-label="Close" onclick="dialog.close()">${I.X}</button></div>${body}</article>`;
  if (!dialog.open) dialog.showModal();
  dialog.scrollTop = 0;
}
function expand() {
  pop("Pass rate vs. cost", '<div class="chart"></div>', true);
  chart();
}
const efforts = ["Medium", "High", "xhigh"];
const runNames = unique(configs.map((c) => c.model));
const indices = configs.map((_, i) => i);
const runModel = (k) => configs[k].model,
  level = (k) =>
    ({ medium: "Medium", high: "High", xhigh: "xhigh" })[configs[k].effort];
const modelSlug = cfg => cfg.slug.slice(0, cfg.slug.lastIndexOf("_"));
const runsLink = k => "#v2/runs/" + configs[k].slug;

function syncRunURL() {
  const cfg = configs.find(c => c.model === model);
  const key = (cfg ? modelSlug(cfg) : "all") + (effort ? "_" + effort.toLowerCase() : "");
  const hash = "#v2/runs" + (cfg || effort ? "/" + key : "");
  if (location.hash !== hash) history.replaceState(null, "", hash);
}

function changeFilter(select, key) {
  if (key === "model" && model && effort &&
      !indices.some(k => runModel(k) === model && level(k) === effort)) {
    effort = "";
    const control = $('[aria-label="All efforts"]');
    control.value = "";
    control.parentElement.querySelector("span").textContent = control.options[0].text;
  }
  select.parentElement.querySelector("span").textContent = select.selectedOptions[0].text;
  if (page === "runs") syncRunURL();
  num = 0;
  show();
}

function modelReport(k) {
  const cfg = configs[k];
  const [, icon] = models.v2.find(([name]) => name === cfg.model);
  const rounds = cfg.runs.length;
  const counts = Array(rounds + 1).fill(0);
  let total = 0;
  for (const task of list) {
    const trials = task.runs.filter(r => r[0] === k);
    total += trials.length;
    counts[trials.filter(r => r[2]).length]++;
  }
  const bars = counts.map((count, wins) =>
    `<div class="distRow"><span>${wins} ${wins === 1 ? "pass" : "passes"}</span>
      <span class="distTrack"><i style="width:${100 * count / list.length}%"></i></span>
      <b>${count}</b></div>`).join("");
  return `<section class="card modelReport">
    <div class="modelScore">
      <h3>${logo(icon)}${cfg.model} <span class="effort">${level(k)}</span></h3>
      <div class="scoreValue"><b>${cfg.mean_pct.toFixed(2)}%</b><span>± ${cfg.sd_pct.toFixed(2)} SD</span></div>
      <div class="scoreCaption">Mean pass rate · ${rounds} rounds · ${total} runs</div>
      <div class="scoreMeta"><span>Avg. steps <b>${cfg.avg_steps.toFixed(1)}</b></span><span>Cost / task <b>${cfg.ideal_cost_usd == null ? "N/A" : "$" + cfg.ideal_cost_usd.toFixed(2)}</b></span></div>
    </div>
    <div class="distribution"><h4>Passes per task <span>${list.length} tasks</span></h4>${bars}</div>
  </section>`;
}

function updateReport() {
  const panel = $("#configSummary");
  const selection = model + "/" + effort;
  if (panel.dataset.selection === selection) return;
  panel.dataset.selection = selection;
  const matches = indices.filter(k => runModel(k) === model && (!effort || level(k) === effort));
  document.title = model ? [model, effort, "Runs", "ProMax"].filter(Boolean).join(" · ") : "Runs · ProMax";
  panel.innerHTML = matches.map(modelReport).join("");
}

const filter = (key, label, items, value = "") =>
  `<label class="control"><span>${value || label}</span>${I.ChevronDown}<select aria-label="${label}" onchange="${key}=this.value;changeFilter(this,'${key}')"><option value="">${label}</option>${items.map((t) => (value === t ? "<option selected>" : "<option>") + t + "</option>").join("")}</select></label>`;
function explore() {
  if (!V2 && page === "runs") {
    $("#content").innerHTML =
      '<section class="card prose"><h3>V1 results are available by model</h3><p>The paper reports aggregate scores. Individual runs are available for V2.</p><a href="#v1/overview">View V1 leaderboard →</a> &nbsp; <a href="#v2/runs">Explore V2 runs →</a></section>';
    return;
  }
  $("#content").innerHTML =
    `<div id="configSummary"></div><p class="desc">${page === "tasks" ? (V2 ? "Select a row to inspect the task." : "Search task descriptions, repositories and instance IDs. Select a row to inspect the task.") : `Expand a task to compare rounds, inspect trajectories, and view model patches · ${link(trajectoryDataset, "Download V2 trajectories on Hugging Face")}`}</p>
 <div class="filters">${!V2 || page === "runs" ? `<label class="search">${I.Search}<input type="search" aria-label="Search tasks" placeholder="Search tasks or repositories" oninput="q=this.value.toLowerCase().trim();num=0;show()"></label>` : ""}
 ${filter("languageFilter", "All languages", unique(list.map((t) => t.lang)).sort())}
 ${page === "runs" ? filter("model", "All models", runNames, model) + filter("effort", "All efforts", efforts, effort) + filter("round", "All rounds", ["Round 1", "Round 2", "Round 3"]) + filter("result", "All outcomes", ["Passed", "Failed"]) : ""}
 <button onclick="history.replaceState(null,'');location.hash==='#'+v+'/'+page?route():location.hash=v+'/'+page" aria-label="Reset filters" title="Reset filters">${I.RotateCcw}</button></div><div id="results"></div>`;
  show();
}
function sortList(key) {
  listDir = listSort === key ? -listDir : 1;
  listSort = key;
  num = 0;
  show();
}
function listHeading(key) {
  if (!V2 || key !== "Files changed")
    return `<th>${key}</th>`;
  const icon = listSort !== key ? I.ArrowUpDown : listDir === 1 ? I.ArrowUp : I.ArrowDown;
  return `<th><button onclick="sortList('${key}')">${key}${icon}</button></th>`;
}
function jumpPage(input) {
  if (!input.value || !input.checkValidity()) {
    input.value = num + 1;
    return;
  }
  num = input.valueAsNumber - 1;
  show();
  scrollTo(0, 0);
}
function show() {
  let runs = page === "runs";
  filtered = list.filter(
    (t) =>
      (!languageFilter || t.lang === languageFilter) &&
      (!q || (t.id + " " + t.repo + " " + t.text).toLowerCase().includes(q)),
  );
  if (runs) {
    const choices = $('[aria-label="All efforts"]');
    for (const option of choices.options) {
      option.classList.toggle("unavailable", !!model && !!option.value &&
        !indices.some(k => runModel(k) === model && level(k) === option.value));
    }
    choices.parentElement.classList.toggle("unavailable", choices.selectedOptions[0].classList.contains("unavailable"));
    updateReport();
  }

  if (runs)
    filtered = filtered.flatMap((t) =>
      t.runs
        .filter(
          ([k, n, p]) =>
            (!model || model === runModel(k)) &&
            (!effort || level(k) === effort) &&
            (!round || "Round " + n === round) &&
            (!result || (p ? "Passed" : "Failed") === result),
        )
        .map((r) => ({ ...t, r })),
    );
  if (listSort) {
    const value = t => runs ? t.r[listSort === "Steps" ? 4 : 3] : t.files;
    filtered.sort((a, b) => {
      const x = value(a), y = value(b);
      if (x == null || y == null) return Number(x == null) - Number(y == null);
      return listDir * (x - y);
    });
  }
  const groups = new Map();
  if (runs) {
    for (const {row, r} of filtered) {
      if (!groups.has(row)) groups.set(row, []);
      groups.get(row).push(r);
    }
  }
  const items = runs ? [...groups.keys()].map(i => list[i]) : filtered;
  const start = num * 15, total = items.length, pages = Math.ceil(total / 15);
  const count = filtered.length;
  const slice = items.slice(start, start + 15);
  const summary = runs
    ? `${total} tasks · ${count.toLocaleString()} runs`
    : `${total} tasks`;
  const body = runs
    ? `<div class="runSort">Sort by <button onclick="listSort='';num=0;show()">Task</button>${["Steps", "Duration"].map(key => `<button onclick="sortList('${key}')">${key}${listSort !== key ? I.ArrowUpDown : listDir === 1 ? I.ArrowUp : I.ArrowDown}</button>`).join("")}<button type="button" onclick="toggleRunGroups(this)" style="margin-left:auto">Expand all</button></div>` +
      slice.map((t, idx) => {
        const rs = groups.get(t.row);
        const autoOpen = (model && idx < 3) || (!model && idx === 0 && rs.length <= 12);
        return runGroup(t, rs, autoOpen);
      }).join("")
    : `<div class="card scroll"><table><thead><tr>${["Repository / Task", "Language", "Files changed", "Description"].map(listHeading).join("")}</tr></thead><tbody>${slice.map(t =>
      `<tr class="click" onclick="detail(${t.row})"><td><button>${esc(t.repo)}</button><small>${esc(t.id)}</small></td><td>${t.lang}</td><td>${t.files}</td><td><div class="clip">${esc(t.text.slice(0, 240))}</div></td></tr>`).join("")}</tbody></table></div>`;
  $("#results").classList.toggle("taskList", V2 && !runs);
  $("#results").innerHTML =
    `<div class="sub"><b>${summary}</b></div>${body}${total ? "" : '<p class="empty">No matches. Try removing a filter.</p>'}<div class="pager"><button aria-label="Previous page" ${num ? "" : "disabled"} onclick="num--;show();scrollTo(0,0)">${I.ChevronLeft}</button>${total ? start + 1 : 0}–${Math.min(total, start + 15)} of ${total}${runs && total ? `<label>Page <input type="number" min="1" max="${pages}" aria-label="Page number" value="${num+1}" onchange="jumpPage(this)" onkeydown="if(event.key==='Enter')this.blur()"> / ${pages}</label>` : ""}<button aria-label="Next page" ${start + 15 >= total ? "disabled" : ""} onclick="num++;show();scrollTo(0,0)">${I.ChevronRight}</button></div>`;
}
function toggleRunGroups(btn) {
  const boxes = [...document.querySelectorAll("#results details.group")];
  const openAll = boxes.some(d => !d.open);
  boxes.forEach(d => (d.open = openAll));
  btn.textContent = openAll ? "Collapse all" : "Expand all";
}
function runGroup(t, runs, openByDefault = false) {
  const passes = runs.filter(([, , passed]) => passed).length;
  return `<details class="card group" data-row="${t.row}"${openByDefault ? " open" : ""}><summary>${I.ChevronRight}<span><b>${esc(t.repo)}</b><small>${esc(t.id)} · ${t.lang}</small></span><span class="passCount" title="Passed runs / total runs">${passes}/${runs.length} passed</span></summary>${runs.map(([k,n,p,time,calls]) =>
    `<a class="trial" href="${runsLink(k)}/${t.row}/${n}"><span class="trialModel"><b>${runModel(k)}</b><span class="effort">${level(k)}</span></span><span>Round ${n}</span><span>${calls} steps · ${time == null ? "-" : Math.round(time)+"s"}</span>${badge(p)}${I.ChevronRight}</a>`).join("")}</details>`;
}
function badge(p) {
  return (
    '<span class="status ' +
    (p ? "pass" : "") +
    '">' +
    (p ? "Passed" : "Failed") +
    "</span>"
  );
}
function detail(i) {
  const t = list[i];
  pop(
    esc(t.repo),
    `<small>${esc(t.id)} · ${t.lang} · ${t.files} files</small><p>${link("https://github.com/" + encodeURI(t.repo) + "/tree/" + encodeURIComponent(t.commit), "Base commit")} &nbsp; ${link(hf + "/viewer/" + v + "/test?row=" + i, "Dataset row")}</p>` +
      (V2 ? `<details class="patch" ontoggle="if(this.open)loadPatch(this,${i},-1,0)"><summary>Reference patch · ${t.files} files</summary><div></div></details>` : "") +
      (V2 ? outcomes(i) : "") +
      `<h4>Task description</h4><div class="description">${esc(t.text)}</div>`,
  );
}

function outcomes(i, k = -1) {
  const t = list[i];
  return `<h4>Run outcomes</h4><small>Open a Passed or Failed result to see the run details and model patch.</small><div class="scroll"><table><thead><tr><th>Model</th><th>Effort</th><th>R1</th><th>R2</th><th>R3</th></tr></thead><tbody>${indices
            .map(
              (j) =>
                `<tr class="${j === k ? "selectedRun" : ""}"><td>${runModel(j)}</td><td>${level(j)}</td>${[
                  1, 2, 3,
                ]
                  .map((b) => {
                    let r = t.runs.find((a) => a[0] === j && a[1] === b);
                    return (
                      "<td>" +
                      (r
                        ? `<a class="outcome" aria-label="${runModel(j)} ${level(j)} round ${b}, ${r[2] ? "passed" : "failed"}, view run details" href="${runsLink(j)}/${i}/${b}">${badge(r[2])}</a>`
                        : "-") +
                      "</td>"
                    );
                  })
                  .join("")}</tr>`,
            )
            .join("")}</tbody></table></div>`;
}

function runPage(i, k, n) {
  const t = list[i];
  const run = t.runs.find(r => r[0] === k && r[1] === n);
  const name = runModel(k) + " · " + level(k) + " · Round " + n;
  const from = history.state?.from;
  const slug = configs[k].slug;
  const auditSuite = typeof AUDIT_DATA !== "undefined" ? AUDIT_DATA.suites.find(s => s.instance_id === t.id) : null;
  const wasAuditKilled = !!(auditSuite && auditSuite.killed_run_ids.includes(`${slug}(round${n})`));
  const auditBanner = wasAuditKilled
    ? `<div class="auditCatchBox"><div class="auditCatchHead"><span class="auditCatchBadge">Caught by V2.1 audit</span><span>Passed original repository PR tests, failed added V2.1 behavioral check${auditSuite.checks.length > 1 ? "s" : ""}.</span><a href="#v2/audit">View audit evidence &rarr;</a></div><ul>${auditSuite.checks.map(c => `<li>${esc(c.title)}</li>`).join("")}</ul></div>`
    : "";
  document.title = t.id + " · " + name + " · ProMax";
  main.innerHTML = `<div class="runPage">
    <div class="sectionHead"><a href="${from === 'tasks' ? '#v2/tasks' : runsLink(k)}" id="returnList">← ${from === 'tasks' ? 'Task explorer' : 'Runs'}</a>
    <button onclick="copyText(this,location.origin+location.pathname+location.hash)">Copy link</button></div>
    <h1>${esc(t.repo)} <span>${badge(run[2])}</span></h1>
    <small>${esc(t.id)} · ${t.lang}</small>
    <div class="runMeta"><b>${runModel(k)} <span class="effort">${level(k)}</span></b><span>Round ${n}</span><span>${run[4]} steps${run[3] === null ? "" : " · " + run[3] + "s"}</span></div>
    ${auditBanner}
    <div class="runContext">
      <details class="patch" id="runModelPatch"${run[5] ? " open" : ""} ontoggle="if(this.open)loadPatch(this,${i},${k},${n})"><summary>Model patch${run[5] ? "" : " · Empty"}</summary><div></div></details>
      <details class="traj" id="runTrajPanel" open ontoggle="if(this.open)loadTrajectory(this,${i},${k},${n})"><summary>Execution trajectory · ${run[4]} steps</summary><div></div></details>
      <details><summary>Task description</summary><div class="description">${esc(t.text)}</div>
      <p>${link("https://github.com/" + encodeURI(t.repo) + "/tree/" + encodeURIComponent(t.commit), "Base commit")} · ${link(hf + "/viewer/v2/test?row=" + i, "Dataset row")}</p></details>
      <details class="patch" ontoggle="if(this.open)loadPatch(this,${i},-1,0)"><summary>Reference patch · ${t.files} files</summary><div></div></details>
      <details><summary>Other runs</summary>${outcomes(i,k)}</details>
    </div>
    </div>`;
  const patchEl = $("#runModelPatch");
  if (patchEl && patchEl.open) loadPatch(patchEl, i, k, n);
  const trajEl = $("#runTrajPanel");
  if (trajEl && trajEl.open) loadTrajectory(trajEl, i, k, n);
  if (from) $("#returnList").onclick = event => {
    if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
    event.preventDefault();
    history.back();
  };

}
function configKey(i, e) {
  if (!V2) return -1;
  return indices.findIndex(
    (k) => runModel(k) === models.v2[i][0] && level(k) === e,
  );
}
function openConfig(i, e) {
  tip.hidden = true;
  const k = configKey(i, e);
  if (k >= 0) {
    location.hash = runsLink(k);
    return;
  }
  const [name, img] = models[v][i];
  const am = V2 ? auditMap.get(name + "|" + e) : null;
  if (V2 && am) {
    pop(
      logo(img) + " " + name + " (" + e + ")",
      `<p>Evaluated across all 80 V2 tasks (3 rounds, offline Docker <code>--network none</code>). Full trajectory bundle pending public upload.</p>
      <div class="scroll"><table><thead><tr><th>Suite</th><th>Pass rate ± SD</th><th>Round solved (/80)</th><th>Avg. steps</th></tr></thead><tbody>
      <tr><td><b>Audited V2.1</b> (28 suites)</td><td><b>${am.audit_mean_pct.toFixed(2)}%</b> ± ${am.audit_sd_pct.toFixed(2)}</td><td>${am.audit_rounds.join(", ")}</td><td>${am.avg_steps != null ? am.avg_steps.toFixed(1) : "-"}</td></tr>
      <tr><td>Original V2.0.1</td><td>${am.orig_mean_pct.toFixed(2)}% ± ${am.orig_sd_pct.toFixed(2)}</td><td>${am.orig_rounds.join(", ")}</td><td>${am.avg_steps != null ? am.avg_steps.toFixed(1) : "-"}</td></tr>
      <tr><td>Audit Drop</td><td colspan="3"><b>${am.abs_delta_pp.toFixed(2)} pp (${am.rel_drop_pct.toFixed(1)}%)</b> · ${am.total_killed} verified kills across 3 rounds (${am.killed_rounds.join(", ")})</td></tr>
      </tbody></table></div>`,
    );
    return;
  }
  pop(
    logo(img) + " " + name,
    `<p>${V2 ? "No matching configuration." : "The V1 paper reports aggregate results. Individual runs are available for all V2 configurations."}</p>
  <div class="scroll"><table><thead><tr><th>${V2 ? "Effort" : "Agent"}</th><th>Pass rate</th><th>Cost / task</th></tr></thead><tbody>${scores[
    v
  ]
    .filter((r) => r[0] === i)
    .map(
      ([, level, c, p]) =>
        `<tr class="${level === e ? "selectedRun" : ""}"><td>${level}</td><td>${p}%</td><td>${c == null ? "N/A" : "$" + c.toFixed(2)}</td></tr>`,
    )
    .join("")}</tbody></table></div>
  <p>${V2 ? "" : link(paper, "Read paper")} &nbsp; <a href="#v2/runs">Browse V2 runs →</a></p>`,
  );
}

function renderAuditDropChart() {
  const host = $("#auditDropSection");
  if (!host || typeof AUDIT_DATA === "undefined") return;
  const colorBySlug = {
    "claude-opus-5.6_xhigh": ["#c84a1e", "#faeae4"],
    "claude-opus-5.6_medium": ["#df6a38", "#fbf0eb"],
    "claude-opus-5.5_xhigh": ["#d48a58", "#faf2ec"],
    "hy4_high": ["#0284c7", "#e0f2fe"],
    "gemini-4-neon_high": ["#195bce", "#e8effb"],
    "deepseek-v4.1-flash_high": ["#7741ce", "#f1ebfa"],
    "gpt-6.3-astra_xhigh": ["#2c9982", "#eaf5f3"],
    "gpt-6.3-astra_medium": ["#15836c", "#e6f3f0"],
    "claude-opus-5.5_medium": ["#dfa478", "#fbf5f0"],
    "gpt-6-luna_medium": ["#5c8c82", "#eef4f3"],
  };
  const iconByModel = Object.fromEntries(models.v2.map(([n, ic]) => [n, ic]));
  const scaleMax = 44;
  const rowsHtml = AUDIT_DATA.models
    .map((m) => {
      const [col, tint] = colorBySlug[m.slug] || ["#2957d4", "#eff6ff"];
      const wAudit = (m.audit_mean_pct / scaleMax) * 100;
      const wOrig = (m.orig_mean_pct / scaleMax) * 100;
      const wDrop = Math.max(0, wOrig - wAudit);
      const rdelta =
        m.rank_delta > 0
          ? `<span class="rdelta up">▲${m.rank_delta}</span>`
          : m.rank_delta < 0
            ? `<span class="rdelta down">▼${Math.abs(m.rank_delta)}</span>`
            : `<span class="rdelta same">-</span>`;
      const relAbs = Math.abs(m.rel_drop_pct);
      const cls = relAbs < 5 ? "low" : relAbs < 15 ? "mid" : "high";
      const dStr = m.abs_delta_pp < 0 ? `−${Math.abs(m.abs_delta_pp).toFixed(2)} pp` : "0.00 pp";
      const hatch = `repeating-linear-gradient(-45deg, ${tint}, ${tint} 3px, ${col}33 3px, ${col}33 4.5px)`;
      return `<div class="cmpRow">
        <div class="cmpRank">#${m.rank_audited}${rdelta}</div>
        <div class="cmpModel">${logo(iconByModel[m.model] || "openai")}<div class="mtxt"><div class="mname">${esc(m.model)}</div><div class="meff">${esc(m.effort)} effort</div></div></div>
        <div class="cmpTrack">
          <div class="cmpSolid" style="width:${wAudit.toFixed(2)}%;background:${col};${wDrop < 0.01 ? "border-radius:4px;" : ""}">${m.audit_mean_pct.toFixed(2)}%</div>
          ${wDrop > 0.01 ? `<div class="cmpDrop" style="left:${wAudit.toFixed(2)}%;width:${wDrop.toFixed(2)}%;background:${hatch};border-color:${col};"></div>` : ""}
          <span class="cmpOrig" style="left:calc(${wOrig.toFixed(2)}% + 7px);">${m.orig_mean_pct.toFixed(2)}%</span>
        </div>
        <div class="cmpDeltaCol"><span class="dropPill ${cls}">${dStr} <span class="kills">(${m.rel_drop_pct.toFixed(1)}%)</span></span></div>
      </div>`;
    })
    .join("");
  host.innerHTML = `<div class="auditDropCard" style="border:none;padding:0;box-shadow:none;">
      <p style="margin:0 0 12px;font-size:13.5px;color:#475569;line-height:1.55;">V2.1 adds 28 manually reviewed behavior test suites on top of the original repository PR tests. Solid bars pass both; hatched segments passed original PR tests only. <a href="#v2/blog/v2-1-audit" style="color:var(--accent);font-weight:600;">Read the V2.1 audit blog &rarr;</a></p>
      <div class="auditLegend">
        <span class="legItem"><span class="swSolid"></span><b>V2.1</b></span>
        <span class="legItem"><span class="swDash"></span><b>Original PR tests only</b></span>
        <span class="legItem" style="margin-left:auto;color:#64748b;">Bar end = Original PR tests</span>
      </div>
      ${rowsHtml}
    </div>`;
}

function setAuditLang(lang) {
  auditLangFilter = lang;
  renderAuditExplorer();
}
function setAuditQuery(val) {
  auditQuery = val.trim().toLowerCase();
  renderAuditExplorer();
  const inp = $("#auditSearchInput");
  if (inp) {
    inp.focus();
    inp.setSelectionRange(inp.value.length, inp.value.length);
  }
}

function renderAuditExplorer() {
  const host = $("#auditExplorerSection");
  if (!host || typeof AUDIT_DATA === "undefined") return;
  const langs = ["all", ...unique(AUDIT_DATA.suites.map((s) => s.language)).sort()];
  const filteredSuites = AUDIT_DATA.suites.filter((s) => {
    if (auditLangFilter !== "all" && s.language !== auditLangFilter) return false;
    if (!auditQuery) return true;
    const hay = [
      s.instance_id,
      s.language,
      ...s.killed_run_ids,
      ...s.checks.map((c) => c.title + " " + (c.grounding || "")),
    ]
      .join(" ")
      .toLowerCase();
    return hay.includes(auditQuery);
  });

  const renderCard = (s, openByDefault = false) => {
      const checkSummary = s.checks.map((c) => c.title).join(" · ");
      const checksHtml = s.checks
        .map(
          (c) => `<div class="checkBlock">
            <div class="checkHead"><span class="basisChip">${esc(c.basis_type || "SPEC")}</span>${esc(c.title)}</div>
            ${c.grounding ? `<div><b>Grounding:</b> ${esc(c.grounding)}</div>` : ""}
            ${c.verification_method ? `<div><b>Verification:</b> ${esc(c.verification_method)}</div>` : ""}
          </div>`,
        )
        .join("");
      const taskIdx = tasks.v2.findIndex((t) => t.id === s.instance_id);
      const killsHtml = s.killed_run_ids.length
        ? `<div class="killedList">${s.killed_run_ids
            .map((id) => {
              const m = id.match(/^(.+)\(round([123])\)$/);
              if (m && taskIdx >= 0) {
                return `<a class="killedChip" href="#v2/runs/${encodeURIComponent(m[1])}/${taskIdx}/${m[2]}" title="Inspect trajectory and patch">${esc(id)} &rarr;</a>`;
              }
              return `<span class="killedChip">${esc(id)}</span>`;
            })
            .join("")}</div>`
        : `<div style="color:#047857;font-size:12.5px;margin-top:6px;">Passed by all current models (kept as a coverage guard for future models).</div>`;
      const rightBadge = s.audit_killed_runs === 0
        ? `<span class="killBadge zero">Coverage guard</span>`
        : `<span class="killBadge">${s.audit_killed_runs} / ${s.original_passing_runs} caught</span>`;
      return `<details class="suiteItem"${openByDefault ? " open" : ""}>
        <summary class="suiteSummary">
          <div class="suiteLeft">
            <span class="suiteId">${esc(s.instance_id)}</span>
            <span class="langTag">${esc(s.language)}</span>
            <span class="suiteTitle">${esc(checkSummary.slice(0, 96))}${checkSummary.length > 96 ? "…" : ""}</span>
          </div>
          <div class="suiteRight">
            <span class="goldBadge">Golden PASS</span>
            ${rightBadge}
          </div>
        </summary>
        <div class="suiteBody">
          ${checksHtml}
          <div style="font-size:12px;color:#64748b;">Script: <code>${esc(s.audit_script_path)}</code> · Offline Docker verified (<code>--network none</code>)</div>
          ${killsHtml}
        </div>
      </details>`;
    };

  const caughtSuites = filteredSuites.filter((s) => s.audit_killed_runs > 0);
  const guardSuites = filteredSuites.filter((s) => s.audit_killed_runs === 0);
  const suiteCards = caughtSuites.map((s, idx) => renderCard(s, idx < 2)).join("");
  const guardSection = guardSuites.length
    ? `<details id="guardSuitesBox" style="margin-top:16px;border:1px solid var(--line);border-radius:10px;background:#f8fafc;">
        <summary style="padding:11px 14px;cursor:pointer;font-size:13.5px;font-weight:600;color:#475569;list-style:none;display:flex;align-items:center;justify-content:space-between;">
          <span>${guardSuites.length} additional coverage guards (passed by all current models)</span>${I.ChevronDown}
        </summary>
        <div style="padding:0 12px 12px;display:flex;flex-direction:column;gap:8px;">${guardSuites.map((s) => renderCard(s, false)).join("")}</div>
      </details>`
    : "";

  host.innerHTML = `<div class="card auditDropCard">
      <div class="auditKpis">
        <div class="auditKpi"><div class="kVal">${AUDIT_DATA.audited_tasks} / ${AUDIT_DATA.total_tasks}</div><div class="kLbl">Tasks With Added Audit Suites</div></div>
        <div class="auditKpi"><div class="kVal">${AUDIT_DATA.total_checks}</div><div class="kLbl">Behavioral &amp; Compiler Checks</div></div>
        <div class="auditKpi"><div class="kVal">${AUDIT_DATA.audited_tasks}/${AUDIT_DATA.audited_tasks} PASS</div><div class="kLbl">Offline Golden Verification</div></div>
        <div class="auditKpi"><div class="kVal">${AUDIT_DATA.total_kills}</div><div class="kLbl">False Passes Caught</div></div>
      </div>
      <div class="auditControls">
        <div class="langPills">${langs
          .map(
            (l) =>
              `<button type="button" class="langPill ${auditLangFilter === l ? "on" : ""}" onclick="setAuditLang('${l}')">${l === "all" ? `All (${AUDIT_DATA.suites.length})` : l.toUpperCase()}</button>`,
          )
          .join("")}</div>
        <div style="display:flex;align-items:center;gap:8px;flex-wrap:wrap;">
          <input id="auditSearchInput" class="auditSearch" type="search" placeholder="Filter by task, check, or model…" value="${esc(auditQuery)}" oninput="setAuditQuery(this.value)" />
          <button type="button" class="langPill" onclick="toggleAuditSuites(this)">Expand all</button>
        </div>
      </div>
      <div id="suiteList">${suiteCards || (!guardSuites.length ? '<p style="padding:12px 0;color:#64748b;">No matching audit suites.</p>' : "")}${guardSection}</div>
    </div>`;
}
function toggleAuditSuites(btn) {
  const boxes = [...document.querySelectorAll("#suiteList > details.suiteItem")];
  const openAll = boxes.some((d) => !d.open);
  boxes.forEach((d) => (d.open = openAll));
  btn.textContent = openAll ? "Collapse all" : "Expand all";
}
async function copyText(button, value) {
  const label = button.textContent;
  try {
    await navigator.clipboard.writeText(value);
    button.textContent = "Copied";
  } catch {
    window.prompt("Copy this text", value);
    return;
  }
  setTimeout(() => (button.textContent = label), 1800);
}
async function readCompressed(path) {
  const res = await fetch(path + "?v=202");
  if (!res.ok) throw Error(res.status);
  return new Response(res.body.pipeThrough(new DecompressionStream("gzip"))).text();
}

const zipIndexCache = new Map();

async function fetchRange(url, start, end) {
  const res = await fetch(url, { headers: { Range: `bytes=${start}-${end}` } });
  if (res.status !== 206 && res.status !== 200) throw Error("HTTP " + res.status);
  return { buf: new Uint8Array(await res.arrayBuffer()), headers: res.headers };
}

async function loadZipIndex(slug) {
  if (zipIndexCache.has(slug)) return zipIndexCache.get(slug);
  const rel = slug === "hy4_high" ? "v2.1/hy4_high.zip" : `v2.0.1/${slug}.zip`;
  const url = `${trajectoryDataset}/resolve/main/${rel}`;
  const probe = await fetch(url, { headers: { Range: "bytes=0-0" } });
  if (probe.status !== 206 && probe.status !== 200) throw Error("HTTP " + probe.status);
  const cr = probe.headers.get("Content-Range") || "";
  const total = Number(cr.split("/")[1] || probe.headers.get("Content-Length") || 0);
  if (!total) throw Error("Missing archive size");
  const tailLen = Math.min(total, 65557);
  const tailStart = total - tailLen;
  const { buf: tail } = await fetchRange(url, tailStart, total - 1);
  const tdv = new DataView(tail.buffer, tail.byteOffset, tail.byteLength);
  let eocd = -1;
  for (let p = tail.length - 22; p >= 0; p--) {
    if (tdv.getUint32(p, true) === 0x06054b50) { eocd = p; break; }
  }
  if (eocd < 0) throw Error("Invalid ZIP header");
  const cdSize = tdv.getUint32(eocd + 12, true);
  const cdOffset = tdv.getUint32(eocd + 16, true);
  let cdBuf;
  if (cdOffset >= tailStart && cdOffset + cdSize <= total) {
    cdBuf = tail.subarray(cdOffset - tailStart, cdOffset - tailStart + cdSize);
  } else {
    cdBuf = (await fetchRange(url, cdOffset, cdOffset + cdSize - 1)).buf;
  }
  const cdv = new DataView(cdBuf.buffer, cdBuf.byteOffset, cdBuf.byteLength);
  const dec = new TextDecoder();
  const entries = new Map();
  let off = 0;
  while (off + 46 <= cdBuf.length && cdv.getUint32(off, true) === 0x02014b50) {
    const method = cdv.getUint16(off + 10, true);
    const compSize = cdv.getUint32(off + 20, true);
    const nameLen = cdv.getUint16(off + 28, true);
    const extraLen = cdv.getUint16(off + 30, true);
    const commLen = cdv.getUint16(off + 32, true);
    const localOff = cdv.getUint32(off + 42, true);
    const name = dec.decode(cdBuf.subarray(off + 46, off + 46 + nameLen));
    entries.set(name, { method, compSize, localOff, nameLen });
    off += 46 + nameLen + extraLen + commLen;
  }
  const idx = { url, entries };
  zipIndexCache.set(slug, idx);
  return idx;
}

async function fetchTrajectoryJson(slug, roundNum, instanceId) {
  const { url, entries } = await loadZipIndex(slug);
  const member = `${slug}/round${roundNum}/${instanceId}.traj.json`;
  const ent = entries.get(member);
  if (!ent) throw Error("Trajectory member not found");
  const fetchEnd = ent.localOff + 30 + ent.nameLen + 1024 + ent.compSize;
  const { buf } = await fetchRange(url, ent.localOff, fetchEnd);
  const dv = new DataView(buf.buffer, buf.byteOffset, buf.byteLength);
  if (dv.getUint32(0, true) !== 0x04034b50) throw Error("Bad local header");
  const lName = dv.getUint16(26, true);
  const lExtra = dv.getUint16(28, true);
  const start = 30 + lName + lExtra;
  const payload = buf.subarray(start, start + ent.compSize);
  let text;
  if (ent.method === 8) {
    text = await new Response(
      new Blob([payload]).stream().pipeThrough(new DecompressionStream("deflate-raw")),
    ).text();
  } else if (ent.method === 0) {
    text = new TextDecoder().decode(payload);
  } else {
    throw Error("Unsupported compression " + ent.method);
  }
  return { doc: JSON.parse(text), archiveUrl: url };
}

function parseTrajSteps(messages) {
  const steps = [];
  let cur = null;
  for (const m of messages || []) {
    const role = m.role;
    const isAssistant = role === "assistant" || (!role && (Array.isArray(m.output) || m.extra?.actions));
    const isTool = role === "tool" || m.type === "function_call_output";
    if (isAssistant) {
      const cmds = [];
      if (Array.isArray(m.extra?.actions)) {
        for (const a of m.extra.actions) if (a?.command) cmds.push(String(a.command));
      }
      if (!cmds.length && Array.isArray(m.tool_calls)) {
        for (const tc of m.tool_calls) {
          try {
            const args = JSON.parse(tc.function?.arguments || "{}");
            if (args.command) cmds.push(String(args.command));
          } catch {}
        }
      }
      let msgText = typeof m.content === "string" ? m.content.trim() : "";
      if (!msgText && Array.isArray(m.output)) {
        const parts = [];
        for (const item of m.output) {
          if (item.type === "message" && Array.isArray(item.content)) {
            for (const c of item.content) if (c.text) parts.push(c.text);
          }
        }
        msgText = parts.join("\n").trim();
      }
      let reasoning = m.reasoning_content || "";
      if (!reasoning && m.extra?.response?.choices?.[0]?.message?.reasoning_content) {
        reasoning = m.extra.response.choices[0].message.reasoning_content;
      }
      cur = {
        step: steps.length + 1,
        msg: msgText,
        reasoning: String(reasoning || "").trim(),
        cmds,
        outputs: [],
      };
      steps.push(cur);
    } else if (isTool && cur) {
      let outText = "";
      let rc = m.extra?.returncode;
      if (typeof m.extra?.raw_output === "string") {
        outText = m.extra.raw_output;
      } else {
        const raw = typeof m.content === "string" ? m.content : (typeof m.output === "string" ? m.output : "");
        try {
          const parsed = JSON.parse(raw);
          if (parsed && typeof parsed === "object") {
            if (rc == null && parsed.returncode != null) rc = parsed.returncode;
            outText = parsed.output ?? (parsed.output_head ? parsed.output_head + "\n...[truncated]...\n" + (parsed.output_tail || "") : raw);
          } else {
            outText = raw;
          }
        } catch {
          outText = raw;
        }
      }
      cur.outputs.push({ text: String(outText || ""), rc });
    }
  }
  return steps;
}

async function loadTrajectory(section, i, k, n) {
  const panel = section.querySelector("div");
  if (panel.childNodes.length) return;
  const slug = configs[k].slug;
  const iid = list[i].id;
  panel.textContent = "Loading trajectory from Hugging Face...";
  try {
    const { doc, archiveUrl } = await fetchTrajectoryJson(slug, n, iid);
    const steps = parseTrajSteps(doc.messages);
    if (!steps.length) {
      panel.textContent = "No execution steps recorded.";
      return;
    }
    const hasReasoning = steps.some((s) => s.reasoning);
    const renderList = (query, expandAll, openReasoning) => {
      const qLower = query.trim().toLowerCase();
      const matched = qLower
        ? steps.filter((s) =>
            (s.cmds.join("\n") + "\n" + s.msg + "\n" + s.reasoning + "\n" + s.outputs.map((o) => o.text).join("\n"))
              .toLowerCase()
              .includes(qLower),
          )
        : steps;
      const html = matched
        .map((s) => {
          const firstCmd = (s.cmds[0] || s.msg || "(model step)").split("\n")[0].slice(0, 120);
          const lastRc = s.outputs.length ? s.outputs[s.outputs.length - 1].rc : null;
          const rcBadge =
            lastRc == null
              ? ""
              : `<span class="trajRc ${lastRc === 0 ? "ok" : "err"}">rc=${lastRc}</span>`;
          const reasonHtml = s.reasoning
            ? `<details class="trajReason" ${openReasoning ? "open" : ""}><summary>Reasoning (${s.reasoning.length.toLocaleString()} chars)</summary><pre>${esc(s.reasoning)}</pre></details>`
            : "";
          const msgHtml = s.msg ? `<div class="trajMsg">${esc(s.msg)}</div>` : "";
          const cmdHtml = s.cmds.map((c) => `<pre class="trajCmd">$ ${esc(c)}</pre>`).join("");
          const outHtml = s.outputs
            .map((o, idx) => {
              const lines = o.text ? o.text.split("\n").length : 0;
              const label = `Output${s.outputs.length > 1 ? " #" + (idx + 1) : ""} (${lines} ${lines === 1 ? "line" : "lines"}${o.rc != null ? ", rc=" + o.rc : ""})`;
              return `<details class="trajOut" ${lines <= 12 ? "open" : ""}><summary>${label}</summary><pre>${esc(o.text || "(empty)")}</pre></details>`;
            })
            .join("");
          return `<details class="trajStep" ${expandAll || openReasoning || s.step <= 2 ? "open" : ""}>
            <summary><span class="trajNum">Step ${s.step}</span><span class="trajPreview">${esc(firstCmd)}</span>${rcBadge}</summary>
            <div class="trajBody">${reasonHtml}${msgHtml}${cmdHtml}${outHtml}</div>
          </details>`;
        })
        .join("");
      return html || '<p style="color:#64748b;font-size:13px;">No matching steps.</p>';
    };
    let expanded = false;
    let showReasoning = false;
    panel.innerHTML = `<div class="trajToolbar">
      <span><b>${steps.length} steps</b> (${doc.messages.length} messages)</span>
      <input type="search" placeholder="Filter commands, reasoning, or output..." aria-label="Filter trajectory steps" />
      <button type="button" data-act="toggle">Expand all</button>
      ${hasReasoning ? '<button type="button" data-act="reasoning">Show reasoning</button>' : ""}
      <button type="button" data-act="end">Last step &darr;</button>
      ${link(archiveUrl, "Download ZIP")}
    </div><div class="trajList">${renderList("", false, false)}</div>`;
    const inp = panel.querySelector("input");
    const btn = panel.querySelector('button[data-act="toggle"]');
    const rBtn = panel.querySelector('button[data-act="reasoning"]');
    const endBtn = panel.querySelector('button[data-act="end"]');
    const listEl = panel.querySelector(".trajList");
    inp.oninput = () => { listEl.innerHTML = renderList(inp.value, expanded, showReasoning); };
    btn.onclick = () => {
      expanded = !expanded;
      btn.textContent = expanded ? "Collapse all" : "Expand all";
      listEl.innerHTML = renderList(inp.value, expanded, showReasoning);
    };
    if (rBtn) {
      rBtn.onclick = () => {
        showReasoning = !showReasoning;
        rBtn.classList.toggle("on", showReasoning);
        rBtn.textContent = showReasoning ? "Hide reasoning" : "Show reasoning";
        listEl.innerHTML = renderList(inp.value, expanded, showReasoning);
      };
    }
    endBtn.onclick = () => {
      const last = listEl.querySelector(".trajStep:last-child");
      if (last) {
        last.open = true;
        last.scrollIntoView({ behavior: "smooth", block: "center" });
      }
    };
  } catch (err) {
    const isHy4 = slug === "hy4_high";
    panel.innerHTML = isHy4
      ? `<p style="color:#64748b;font-size:13.5px;">Tencent Hy4 trajectory archive is staged and pending upload to Hugging Face. You can inspect the full submitted patch below.</p>`
      : `<p style="color:#64748b;font-size:13.5px;">Could not stream trajectory (${esc(err.message)}). ${link(trajectoryDataset, "Open on Hugging Face")} <button type="button">Retry</button></p>`;
    const retry = panel.querySelector("button");
    if (retry) retry.onclick = () => { panel.replaceChildren(); loadTrajectory(section, i, k, n); };
  }
}
async function loadPatch(section, i, k, n) {
  const panel = section.querySelector("div");
  if (panel.childNodes.length) return;
  panel.textContent = "Loading patch…";
  try {
    const patch = await readCompressed(k < 0 ? `../reference/${i}/patch.bin` : (k === 9 ? `patches/${i}/${k}-${n}.bin` : `../patches/${i}/${k}-${n}.bin`));
    if (!patch) {
      panel.textContent = "No changes submitted.";
      return;
    }
    const files = patch.split(/^(?=diff --git )/m);
    const pick = document.createElement("select"),
      pre = document.createElement("pre");
    pick.setAttribute("aria-label", "Changed file");
    files.forEach((body, j) =>
      pick.add(
        new Option(
          body.split("\n", 1)[0].split(" b/").pop().slice(0, 200) || "Patch",
          j,
        ),
      ),
    );
    function render() {
      const body = files[pick.selectedIndex];
      if (body.length > 200000) pre.textContent = body;
      else
        pre.innerHTML = body
          .split("\n")
          .map(
            (line) =>
              `<span class="${line.startsWith("+") ? "added" : line.startsWith("-") ? "removed" : line.startsWith("@@") ? "hunk" : ""}">${esc(line)}</span>`,
          )
          .join("\n");
      pre.scrollTop = pre.scrollLeft = 0;
    }
    pick.onchange = render;
    panel.replaceChildren(pick, pre);
    render();
  } catch {
    panel.innerHTML = "<p>Could not open the patch. <button>Retry</button></p>";
    panel.querySelector("button").onclick = () => {
      panel.replaceChildren();
      loadPatch(section, i, k, n);
    };
  }
}

const bibtex = `@inproceedings{shi2026swebench,
  title={{SWE}-Bench ProMax: Benchmarking Agents on Large-Scale Multilingual Code Refactoring},
  author={Yuling Shi and Jinghan Xu and Kelin Fu and Wenhao Zeng and Yingwei Ma and Shilin He and Lei Zhang and Yue Liu and Zelin Zhao and Terry Yue Zhuo and Jialun Cao and Siyu Ye and Tianyu Liu and Kai Cai and Shing-Chi Cheung and Xiaodong Gu},
  booktitle={Third Conference on Language Modeling},
  year={2026},
  url={https://openreview.net/forum?id=12gyjCxLXM}
}`;
function citation(collapsed = false) {
  return `<details id="citation"${collapsed ? "" : " open"}><summary class="citeSummary"><span>Cite this benchmark</span>${I.ChevronDown}</summary><div class="citeBody"><div class="sectionHead"><p>Yuling Shi et al. (2026). ${link(paper, "SWE-Bench ProMax: Benchmarking Agents on Large-Scale Multilingual Code Refactoring")}</p><button onclick="copyText(this,bibtex)">Copy BibTeX</button></div><pre>${esc(bibtex)}</pre></div></details>`;
}
function about() {
  const cliIdx = tasks.v2.findIndex(t => t.id === "cli__cli-c_0c2eea6");
  const devIdx = tasks.v2.findIndex(t => t.id === "apache__devlake-8877");
  const cliTask = tasks.v2[cliIdx];
  const devTask = tasks.v2[devIdx];
  $("#content").innerHTML =
    `<section class="card prose">
    <h3>Benchmark overview</h3>
    <p>SWE-Bench-ProMax evaluates whether coding agents can perform extreme-scale code refactoring across seven languages (C, C++, Go, Java, Python, Rust and TypeScript) inside isolated offline Docker environments.</p>
    <p><a href="#v1/tasks">V1</a> includes 170 tasks from post-2025 issues. <a href="#v2/tasks">V2</a> adds 80 manually reviewed tasks from post-2026 issues, each modifying at least 10 files (averaging 38.9 files and 2,536 changed lines). V2.1 adds <a href="#v2/audit">28 manually reviewed behavioral audit suites</a> on top of the original repository tests.</p>
    <h3>Prompt design</h3>
    <p>Real refactoring requests rarely enumerate every internal type or helper name. Rather than turning prompts into artificial checklists, we intentionally omit symbols that can be inferred directly from the task description or existing repository conventions (${link("https://hamel.dev/blog/posts/benchmarks/", "related discussion")}).</p>
    <section class="example">
      <h4>Inferring from the task description · <code>MutableSafeURL</code></h4>
      <p>In <code>cli__cli-c_0c2eea6</code> (${cliTask.files} changed files), the prompt asks for a <code>SafeURL</code> interface with <em>mutable and immutable implementations</em>. Even though <code>MutableSafeURL</code> does not exist in <code>base_commit</code>, <b>27 / 27 runs (9 configs × 3 rounds, all 6 model families)</b> independently defined both <code>MutableSafeURL</code> and <code>ImmutableSafeURL</code>.</p>
      <div class="exampleLinks"><a href="#v2/runs/claude-opus-5.6_xhigh/${cliIdx}/1">Inspect run</a> ${link(hf + "/viewer/v2/test?row=" + cliTask.row, "V2 task")}</div>
    </section>
    <section class="example">
      <h4>Inferring from repository conventions · <code>RootlyTaskData</code></h4>
      <p>In <code>apache__devlake-8877</code> (${devTask.files} changed files), existing plugins in <code>base_commit</code> follow a consistent pattern: ${link("https://github.com/apache/incubator-devlake/blob/420e494b4ede9a16c4bfb59de099c797bcd7f5f1/backend/plugins/github/tasks/task_data.go", "GithubTaskData")}, ${link("https://github.com/apache/incubator-devlake/blob/420e494b4ede9a16c4bfb59de099c797bcd7f5f1/backend/plugins/gitlab/tasks/task_data.go", "GitlabTaskData")} and ${link("https://github.com/apache/incubator-devlake/blob/420e494b4ede9a16c4bfb59de099c797bcd7f5f1/backend/plugins/jira/tasks/task_data.go", "JiraTaskData")}. When adding a new Rootly plugin, <b>27 / 27 runs (9 configs × 3 rounds, all 6 model families)</b> inferred <code>RootlyTaskData</code> directly from sibling plugins, and 4 model families passed the full end-to-end plugin suite.</p>
      <div class="exampleLinks"><a href="#v2/runs/claude-opus-5.6_xhigh/${devIdx}/2">Inspect run</a> ${link(hf + "/viewer/v2/test?row=" + devTask.row, "V2 task")}</div>
    </section>
    <h3>Evaluation and data</h3>
    <p>In V2.1, each configuration runs all 80 tasks three times with <code>mini-swe-agent 2.4.6</code> (2,400 runs across 10 configurations; 100% reference patch pass rate across original PR tests and all 28 audit suites; official standard API pricing). All sanitized patches and trajectories are publicly released for open inspection and analysis.</p>
    <p>${link(trajectoryDataset, "Download V2 trajectories")} &nbsp; ${link(hf, "Dataset and evaluation guide")} &nbsp; ${link("mailto:yuling.shi@sjtu.edu.cn", "Contact")}</p>
    <h3>Submit to the leaderboard</h3>
    <p>Community submissions are very welcome! Whether you evaluated a new model with a standard scaffold or built a new agent, method, or model for extreme-scale code refactoring, feel free to open a ${link(repoUrl + "/issues", "GitHub issue / PR")} or ${link("mailto:yuling.shi@sjtu.edu.cn", "email us")} with your predictions and trajectories to be listed.</p>
    ${citation()}</section>`;
}
onhashchange = route;
route();
