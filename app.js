const $ = (s) => document.querySelector(s),
  main = $("main"),
  dialog = $("dialog"),
  tip = $("#tip");
const hf = "https://huggingface.co/datasets/swe-bench-promax/SWE-Bench-ProMax",
  repoUrl = "https://github.com/key4127/SWE-Bench-ProMax",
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
// V2 summaries come from the release. The V1 table comes from the paper.

const scores = {
  get v2() {
    return configs.map((cfg, k) => [
      models.v2.findIndex((m) => m[0] === cfg.model),
      level(k),
      cfg.ideal_cost_usd,
      cfg.mean_pct,
    ]);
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
  about: "About",
};
// Save the list entry before following a run. Native links also support opening
// multiple trajectories in separate tabs without changing the current list.
document.addEventListener("click", event => {
  const link = event.target.closest("a.trial, a.outcome");
  if (!link || event.defaultPrevented || event.button || event.ctrlKey || event.metaKey ||
      event.shiftKey || event.altKey || $("#trajectory")) return;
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
  V2 = v === "v2";
  page = Object.hasOwn(tabs, b) ? b : "overview";
  if (!V2 && sort === 5) { sort = 3; rankDir = -1; }
  listSort = "";
  list = tasks[v];
  selected = models[v].map((_, i) => i);
  q = languageFilter = model = effort = round = result = "";
  if (V2 && page === "runs" && indices.some(k => String(k) === config)) {
    model = runModel(Number(config));
    effort = level(Number(config));
  }
  num = 0;
  dialog.close();
  tip.hidden = true;
  $("nav").innerHTML = Object.entries(tabs)
    .map(
      ([id, title]) =>
        `<a class="${id === page ? "active" : ""}" href="#${v}/${id}">${title}</a>`,
    )
    .join("");
  $("aside").innerHTML =
    link(paper, I.FileText + "Paper") +
    link(hf + "/viewer/" + v, logo("huggingface-color") + "Dataset") +
    link(repoUrl, logo("github") + "<span>GitHub</span>");
  $("footer").innerHTML =
    "<b>SWE-Bench-ProMax</b>" +
    `<a href="#${v}/about/citation">Cite</a>` +
    link(paper, "Paper") +
    link(hf, "Hugging Face") +
    link(repoUrl, "GitHub") +
    link("mailto:yuling.shi@sjtu.edu.cn", "Contact");
  if (V2 && page === "runs" && model && /^\d+$/.test(task) && /^[123]$/.test(trial) && list[Number(task)]) {
    runPage(Number(task), Number(config), Number(trial));
    scrollTo(0, 0);
    return;
  }
  let version = `<label class="control">${I.Database} Dataset <strong>${v.toUpperCase()}</strong>${I.ChevronDown}<select aria-label="Dataset version" onchange="location.hash=this.value+'/${page}'"><option value="v2">V2</option><option value="v1" ${V2 ? "" : "selected"}>V1</option></select></label>`;
  const allTasks = [...tasks.v1, ...tasks.v2];
  const stats = `<div class="stats">${I.Boxes}<b>${allTasks.length} tasks</b><span>(<a href="#v1/tasks">V1: ${tasks.v1.length}</a> + <a href="#v2/tasks">V2: ${tasks.v2.length}</a>)</span><i></i>${I.FolderGit2}<span>${unique(allTasks.map(t => t.repo)).length} repos<span class="suffix">itories</span></span><i></i>${I.CodeXml}<span>${unique(allTasks.map(t => t.lang)).length} lang<span class="suffix">uage</span>s</span></div>`;
  let overview = page === "overview";
  main.innerHTML =
    (overview
      ? `<section class="hero"><div><h1>SWE-Bench-ProMax</h1><p>Evaluating coding agents on large-scale, cross-file refactoring across seven languages.</p>${stats}</div></section>`
      : "") +
    `<section class="heading"><h2>${overview ? "Leaderboard" : tabs[page]}</h2><div class="tools">${version}${overview ? `<div class="chooser"><button id="choose" aria-expanded="false" onclick="toggleMenu()">${I.SlidersHorizontal} Models <span id="count"></span>${I.ChevronDown}</button><div hidden id="menu"></div></div>` : ""}</div></section><div id="content"></div>`;
  if (overview) {
    $("#content").innerHTML =
      `<section class="card" id="plot"><div class="plothead"><h3>Pass rate vs. cost</h3><div class="legend"><b></b>Pareto frontier <em></em>Other configurations</div>${V2 ? "" : `<button title="Expand chart" aria-label="Expand chart" onclick="expand()">${I.Maximize2}</button>`}</div><div class="chart"></div><div class="note">${I.Info}${V2 ? "V2.0.1 · mini-swe-agent 2.4.6 · Mean of 3 rounds · Standard API pricing" : "V1 · Mini-SWE-Agent and OpenHands" + link("https://arxiv.org/html/2608.09802v1", "Paper results")}</div></section><div id="ranking" class="${v}"></div>`;
    compare();
  } else if (page === "about") about();
  else {
    explore();
    if (history.state?.snapshot) {
      restoreList(history.state.snapshot);
      return;
    }
  }
  scrollTo(0, 0);
  if (page === "about" && config === "citation")
    $("#citation").scrollIntoView();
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
  rows = scores[v]
    .filter((r) => selected.includes(r[0]))
    .sort((a, b) => a[2] - b[2])
    .map((r, i, a) => [...r, a.slice(0, i).every((x) => x[3] < r[3]), V2 ? configs[configKey(r[0], r[1])].avg_steps : null]);
  chart();
  ranking();
}
function ranking() {
  const head = [
    "Model",
    V2 ? "Reasoning effort" : "Agent",
    "Cost / task",
    V2 ? "Pass rate ± SD" : "Pass rate",
    ...(V2 ? ["Avg. steps"] : []),
    "Explore",
  ];
  $("#ranking").innerHTML =
    `<div class="sub"><h3>Model rankings</h3><small>${V2 ? "Bar scale 0–100% · " : ""}Select a model for details</small></div><div class="card scroll"><table><thead><tr><th>#</th>${head.map((name, index) => { const i = index === 4 ? 5 : index; return (name === "Explore" ? "<th>Explore</th>" : `<th><button onclick="rankDir=sort===${i}?-rankDir:${i}===3?-1:1;sort=${i};ranking()">${name}${sort === i ? (rankDir === 1 ? I.ArrowUp : I.ArrowDown) : I.ArrowUpDown}</button></th>`)}).join("")}</tr></thead><tbody>${[
      ...rows,
    ]
      .sort(
        (a, b) =>
          rankDir *
          (sort > 1
            ? a[sort] - b[sort]
            : sort === 1 && V2
              ? efforts.indexOf(a[1]) - efforts.indexOf(b[1])
              : (sort ? a[1] : models[v][a[0]][0]).localeCompare(
                sort ? b[1] : models[v][b[0]][0],
              )),
      )
      .map(
        ([i, e, c, p, , steps]) =>
          `<tr class="click" onclick="openConfig(${i},'${e}')"><td>${1 + rows.filter((r) => r[3] > p).length}</td><td><button class="modelName">${logo(models[v][i][1])}${models[v][i][0]} ${I.ChevronRight}</button></td><td>${e}</td><td>$${c.toFixed(2)}</td><td><span class="meter"><i style="width:${V2 ? p : 2 * p}%;background:${models[v][i][2]}"></i></span><b>${p}%</b>${V2 ? `<span class="sd"> ± ${configs[configKey(i, e)].sd_pct}</span>` : ""}</td>${V2 ? `<td>${steps.toFixed(1)}</td>` : ""}<td class="actionText">${configKey(i, e) >= 0 ? "Trajectories" : "Results"} →</td></tr>`,
      )
      .join("")}</tbody></table></div>`;
}
function chart() {
  document.querySelectorAll(".chart").forEach((el) => {
    const w = el.clientWidth,
      h = el.closest("dialog") ? Math.max(380, innerHeight - 210) : w < 460 ? 380 : 320,
      small = w < 730,
      L = 44,
      R = w - 26,
      B = h - 53,
      T = 42;
    const offset = V2 ? 0.8 : 0.1;
    const X = (c) =>
      L + (R - L) * Math.log1p(c / offset) / Math.log1p((V2 ? 26 : 5) / offset);
    let Y = (p) => B - ((B - T) * (p - (V2 ? 20 : 15))) / (V2 ? 20 : 30);
    let svg = `<svg xmlns="http://www.w3.org/2000/svg" width="${w}" height="${h}" font-family="Inter,Arial,sans-serif" font-size="12" fill="#70757d"><rect width="100%" height="100%" fill="white"/>`;
    const line = (x, y, u, z, stroke = "#e6e7e8", dash = "4 4") =>
      `<path d="M${x} ${y}L${u} ${z}" stroke="${stroke}" stroke-dasharray="${dash}"/>`;
    const txt = (x, y, t, anchor = "middle", style = "") =>
      `<text x="${x}" y="${y}" text-anchor="${anchor}" ${style}>${t}</text>`;
    svg +=
      txt(3, 16, "Pass rate", "start", 'font-weight="550"') +
      txt(
        w / 2,
        h - 3,
        "Average cost per task (USD)",
        "middle",
        'font-weight="550"',
      );
    for (let y = V2 ? 20 : 15; y <= (V2 ? 40 : 45); y += 5)
      svg +=
        line(
          L,
          Y(y),
          R,
          Y(y),
          "#e6e7e8",
          y === (V2 ? 20 : 15) ? "none" : "4 4",
        ) + txt(L - 10, Y(y) + 4, y + "%", "end");
    for (let x of V2
      ? small
        ? [0, 0.5, 2, 5, 25]
        : [0, 0.5, 1, 2, 5, 10, 25]
      : small
        ? [0, 0.2, 1, 5]
        : [0, 0.1, 0.2, 0.5, 1, 2, 5])
      svg += line(X(x), T, X(x), B, "#efefef") + txt(X(x), B + 21, "$" + x);
    let pts = rows.map(([i, e, c, p, f]) => ({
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
      '" fill="none" stroke="#343940" stroke-width="2.4" stroke-linejoin="round"/>';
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
              2.32: [-70, 48],
              2.17: [-70, 48],
              3.78: [92, 53],
              3.46: [-36, 86],
              3.4: [-36, 86],
              4.2: [-72, -48],
              3.49: [-72, -48],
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
          4.2: [-5, -45],
          3.49: [-56, -52],
          3.4: [-60, 52],
          3.78: [54, 32],
          2.17: [-60, 23],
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
        if (Math.hypot(x - u, y - z) > (small ? 24 : 47))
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
const filter = (key, label, items, value = "") =>
  `<label class="control"><span>${value || label}</span>${I.ChevronDown}<select aria-label="${label}" onchange="${key}=this.value;this.previousElementSibling.previousElementSibling.textContent=this.value||'${label}';num=0;show()"><option value="">${label}</option>${items.map((t) => (value === t ? "<option selected>" : "<option>") + t + "</option>").join("")}</select></label>`;
function explore() {
  if (!V2 && page === "runs") {
    $("#content").innerHTML =
      '<section class="card prose"><h3>V1 results are available by model</h3><p>The paper reports aggregate scores. Individual runs are available for V2.</p><a href="#v1/overview">View V1 leaderboard →</a> &nbsp; <a href="#v2/runs">Explore V2 runs →</a></section>';
    return;
  }
  $("#content").innerHTML =
    `<p class="desc">${page === "tasks" ? (V2 ? "Select a row to inspect the task." : "Search task descriptions, repositories and instance IDs. Select a row to inspect the task.") : `V2.0.1 · ${configs.length} configurations · 3 rounds each · mini-swe-agent 2.4.6. Expand a task and select a run to open its trajectory.`}</p>
 <div class="filters">${!V2 || page === "runs" ? `<label class="search">${I.Search}<input type="search" aria-label="Search tasks" placeholder="Search tasks or repositories" oninput="q=this.value.toLowerCase().trim();num=0;show()"></label>` : ""}
 ${filter("languageFilter", "All languages", unique(list.map((t) => t.lang)).sort())}
 ${page === "runs" ? filter("model", "All models", runNames, model) + filter("effort", "All efforts", efforts, effort) + filter("round", "All rounds", [1, 2, 3]) + filter("result", "All outcomes", ["Passed", "Failed"]) : ""}
 <button onclick="history.replaceState(null,'');location.hash==='#'+v+'/'+page?route():location.hash=v+'/'+page" aria-label="Reset filters" title="Reset filters">${I.RotateCcw}</button></div><div id="configSummary"></div><div id="results"></div>`;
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
    const cfg = configs.find(
      (c, k) => runModel(k) === model && level(k) === effort,
    );
    $("#configSummary").innerHTML = cfg
      ? `<div class="configSummary"><b>All 240 runs</b><span>Pass@3 · ${cfg.pass_at_3_pct}%</span><span>Passed all 3 · ${cfg.pass_all_3_pct}%</span><span>Avg. steps · ${cfg.avg_steps}</span><span>Cost / task · $${cfg.ideal_cost_usd.toFixed(2)}</span></div>`
      : "";
  }

  if (runs)
    filtered = filtered.flatMap((t) =>
      t.runs
        .filter(
          ([k, n, p]) =>
            (!model || model === runModel(k)) &&
            (!effort || level(k) === effort) &&
            (!round || n == round) &&
            (!result || (p ? "Passed" : "Failed") === result),
        )
        .map((r) => ({ ...t, r })),
    );
  if (listSort) {
    const value = t => runs ? t.r[listSort === "Model calls" ? 4 : 3] : t.files;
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
    ? `<div class="runSort">Sort by <button onclick="listSort='';num=0;show()">Task</button>${["Model calls", "Observed time"].map(key => `<button onclick="sortList('${key}')">${key}${listSort !== key ? I.ArrowUpDown : listDir === 1 ? I.ArrowUp : I.ArrowDown}</button>`).join("")}</div>` +
      slice.map(t => runGroup(t, groups.get(t.row))).join("")
    : `<div class="card scroll"><table><thead><tr>${["Repository / Task", "Language", "Files changed", "Description"].map(listHeading).join("")}</tr></thead><tbody>${slice.map(t =>
      `<tr class="click" onclick="detail(${t.row})"><td><button>${esc(t.repo)}</button><small>${esc(t.id)}</small></td><td>${t.lang}</td><td>${t.files}</td><td><div class="clip">${esc(t.text.slice(0, 240))}</div></td></tr>`).join("")}</tbody></table></div>`;
  $("#results").classList.toggle("taskList", V2 && !runs);
  $("#results").innerHTML =
    `<div class="sub"><b>${summary}</b></div>${body}${total ? "" : '<p class="empty">No matches. Try removing a filter.</p>'}<div class="pager"><button aria-label="Previous page" ${num ? "" : "disabled"} onclick="num--;show();scrollTo(0,0)">${I.ChevronLeft}</button>${total ? start + 1 : 0}–${Math.min(total, start + 15)} of ${total}${runs && total ? `<label>Page <input type="number" min="1" max="${pages}" aria-label="Page number" value="${num+1}" onchange="jumpPage(this)" onkeydown="if(event.key==='Enter')this.blur()"> / ${pages}</label>` : ""}<button aria-label="Next page" ${start + 15 >= total ? "disabled" : ""} onclick="num++;show();scrollTo(0,0)">${I.ChevronRight}</button></div>`;
}
function runGroup(t, runs) {
  return `<details class="card group" data-row="${t.row}"><summary>${I.ChevronRight}<span><b>${esc(t.repo)}</b><small>${esc(t.id)} · ${t.lang}</small></span></summary>${runs.map(([k,n,p,time,calls]) =>
    `<a class="trial" href="#v2/runs/${k}/${t.row}/${n}"><b>${runModel(k)} · ${level(k)}</b><span>Round ${n}</span><span>${calls} calls · ${time == null ? "—" : Math.round(time)+"s"}</span>${badge(p)}${I.ChevronRight}</a>`).join("")}</details>`;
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
  return `<h4>Run outcomes</h4><small>Open a Passed or Failed result to see the trajectory and model patch.</small><div class="scroll"><table><thead><tr><th>Model</th><th>Effort</th><th>R1</th><th>R2</th><th>R3</th></tr></thead><tbody>${indices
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
                        ? `<a class="outcome" aria-label="${runModel(j)} ${level(j)} round ${b}, ${r[2] ? "passed" : "failed"}, view trajectory" href="#v2/runs/${j}/${i}/${b}">${badge(r[2])}</a>`
                        : "—") +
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
  document.title = t.id + " · " + name + " · ProMax";
  main.innerHTML = `<div class="runPage">
    <div class="traceHead"><a href="${from === 'tasks' ? '#v2/tasks' : '#v2/runs/'+k}" id="returnList">← ${from === 'tasks' ? 'Task explorer' : 'Runs'}</a>
    <button onclick="copyText(this,location.origin+location.pathname+location.hash)">Copy link</button></div>
    <h1>${esc(t.repo)} <span>${badge(run[2])}</span></h1>
    <small>${esc(t.id)} · ${t.lang}</small>
    <div class="runMeta"><b>${name}</b><span>${run[4]} model calls${run[3] === null ? "" : " · " + run[3] + "s observed"}</span></div>
    <div class="runContext">
      <details><summary>Task description</summary><div class="description">${esc(t.text)}</div>
      <p>${link("https://github.com/" + encodeURI(t.repo) + "/tree/" + encodeURIComponent(t.commit), "Base commit")} · ${link(hf + "/viewer/v2/test?row=" + i, "Dataset row")}</p></details>
      <details class="patch" ontoggle="if(this.open)loadPatch(this,${i},${k},${n})"><summary>Model patch${run[5] ? "" : " · Empty"}</summary><div></div></details>
      <details class="patch" ontoggle="if(this.open)loadPatch(this,${i},-1,0)"><summary>Reference patch · ${t.files} files</summary><div></div></details>
      <details><summary>Other runs</summary>${outcomes(i,k)}</details>
    </div>
    <section id="trajectory" aria-label="Trajectory"></section></div>`;
  if (from) $("#returnList").onclick = event => {
    if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
    event.preventDefault();
    history.back();
  };
  trajectory(i,k,n);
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
    location.hash = "v2/runs/" + k;
    return;
  }
  const [name, img] = models[v][i];
  pop(
    logo(img) + " " + name,
    `<p>${V2 ? "No matching configuration." : "The V1 paper reports aggregate results. Individual trajectories are available for all V2 configurations."}</p>
  <div class="scroll"><table><thead><tr><th>${V2 ? "Effort" : "Agent"}</th><th>Pass rate</th><th>Cost / task</th></tr></thead><tbody>${scores[
    v
  ]
    .filter((r) => r[0] === i)
    .map(
      ([, level, c, p]) =>
        `<tr class="${level === e ? "selectedRun" : ""}"><td>${level}</td><td>${p}%</td><td>$${c.toFixed(2)}</td></tr>`,
    )
    .join("")}</tbody></table></div>
  <p>${V2 ? "" : link(paper, "Read paper")} &nbsp; <a href="#v2/runs">Browse available trajectories →</a></p>`,
  );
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
async function loadPatch(section, i, k, n) {
  const panel = section.querySelector("div");
  if (panel.childNodes.length) return;
  panel.textContent = "Loading patch…";
  try {
    const patch = await readCompressed(k < 0 ? `reference/${i}/patch.bin` : `patches/${i}/${k}-${n}.bin`);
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

async function conversation(target, i, k, n, steps) {
  target.textContent = "Loading conversation…";
  try {
    const events = JSON.parse(await readCompressed(`logs/${i}/${k}-${n}.bin`));
    if (!target.isConnected) return;
    const labels = {system:"System", user:"User", assistant:"Assistant", command:"Command", output:"Output"};
    let step = 0;
    const entries = events.map(([role, body, code], j) => {
      const entry = document.createElement("section");
      entry.className = role;
      const heading = document.createElement("b");
      heading.textContent = labels[role] + (role === "command" ? " " + (++step) : code != null ? " · Exit " + code : "");
      const pre = document.createElement("pre");
      entry.append(heading, pre);
      if (typeof body === "string") pre.textContent = body || "(empty)";
      else {
        pre.textContent = body.first + "…";
        const more = document.createElement("button");
        let part = 0;
        more.textContent = "Load full output (1 / " + body.count + ")";
        more.onclick = async () => {
          more.disabled = true;
          try {
            const text = await readCompressed(`chunks/${i}/${k}-${n}-${j}-${part}.bin`);
            if (!part) pre.textContent = "";
            pre.append(text);
            if (++part === body.count) more.remove();
            else more.textContent = "Load more (" + (part + 1) + " / " + body.count + ")";
          } catch {
            more.textContent = "Retry loading output";
          } finally {
            more.disabled = false;
          }
        };
        entry.append(more);
      }
      return entry;
    });

    // The release preserves call order for outputs, including parallel calls.
    const results = entries.filter(el => el.className === "output");
    const timeline = [], cards = [];
    let index = 0;
    for (const entry of entries) {
      const role = entry.className;
      if (role === "output") continue;
      if (role === "assistant") {
        timeline.push(entry);
        continue;
      }
      const card = document.createElement("details");
      const title = document.createElement("summary");
      card.append(title);
      if (role === "command") {
        const [action, , rc, ms] = steps[index];
        const elapsed = ms == null ? "" : ms < 1000 ? ms + " ms" : (ms/1000).toFixed(1) + " s";
        const exit = action === "Submit" ? "Submit" : rc == null ? "—" : "Exit " + rc;
        title.innerHTML = `<span class="ordinal">${index+1}</span><strong>${esc(action)}</strong><small>${elapsed}</small><span class="status ${rc && action !== "Submit" ? "" : "pass"}">${exit}</span>`;
        const preview = document.createElement("code");
        preview.textContent = entry.querySelector("pre").textContent.split("\n", 1)[0].slice(0, 180);
        title.append(preview);
        card.append(entry, results[index++]);
        cards.push(card);
      } else {
        title.textContent = role === "system" ? "System prompt" : "User request";
        card.append(entry);
      }
      timeline.push(card);
    }
    const panel = target.closest("#trajectory");
    target.replaceChildren(...timeline);
    const rawLog = panel.querySelector(".rawLog");
    // Reuse the same nodes, including any extra output the reader loaded.
    const anchors = entries.map(entry => {
      const anchor = document.createComment("event");
      entry.before(anchor);
      return anchor;
    });
    panel.switchLog = raw => {
      if (raw) rawLog.replaceChildren(...entries);
      else entries.forEach((entry, j) => anchors[j].after(entry));
    };
    if (!panel.querySelector(".rawLog").hidden) panel.switchLog(true);
    target.jump = j => {
      const card = cards[j];
      if (!card) return;
      card.open = true;
      card.scrollIntoView({block:"start"});
      card.firstChild.focus({preventScroll:true});
    };
    if (target.pending != null && !target.hidden) target.jump(target.pending);
  } catch {
    target.innerHTML = "Conversation unavailable. <button>Retry</button>";
    target.querySelector("button").onclick = () => conversation(target, i, k, n, steps);
  }
}
async function trajectory(i, k, n) {
  const panel = $("#trajectory");
  panel.innerHTML = "<p>Loading trajectory…</p>";
  try {
    const response = await fetch(`traces/${i}/${k}-${n}.json?v=201`);
    if (!response.ok) throw Error(response.status);
    const [status, steps, inputs, outputs] = await response.json();
    if (!panel.isConnected) return;
    panel.innerHTML = `<small>${inputs.toLocaleString()} input tokens · ${outputs.toLocaleString()} output tokens · ${esc(status)}</small><div class="traceTabs"><button aria-pressed="true">Timeline</button><button aria-pressed="false">Steps (${steps.length})</button><button aria-pressed="false">Raw log</button><button class="toTop" onclick="scrollTo(0,0)">↑ Top</button></div>
    <div class="conversation timeline" tabindex="0"></div><div class="conversation rawLog" tabindex="0" hidden></div><div class="summaryView" hidden>
    <div class="filters"><label><input type="checkbox"> Nonzero exits</label></div>
    <div class="traceList" tabindex="0"></div></div>`;
    const log = panel.querySelector(".conversation");
    conversation(log, i, k, n, steps);
    const views = [log, panel.querySelector(".summaryView"), panel.querySelector(".rawLog")];
    const buttons = panel.querySelectorAll(".traceTabs [aria-pressed]");
    buttons.forEach((button, j) => button.onclick = () => {
      if (views[j].hidden === false) return;
      const pinned = panel.querySelector(".traceTabs").getBoundingClientRect().top <= 1;
      if (!views[2].hidden || j === 2) panel.switchLog?.(j === 2);
      views.forEach((view, index) => view.hidden = j !== index);
      if (pinned) panel.scrollIntoView({block:"start"});
      buttons.forEach(b => b.setAttribute("aria-pressed", String(b === button)));
    });
    panel.querySelector(".traceList").onclick = event => {
      const row = event.target.closest("[data-step]");
      if (!row) return;
      buttons[0].click();
      log.pending = Number(row.dataset.step);
      log.jump?.(log.pending);
    };
    const errors = panel.querySelector("[type=checkbox]"),
      target = panel.querySelector(".traceList");
    function paint() {
      target.innerHTML =
        steps
          .map(([action, files, rc, ms, size], j) => {
            const warn = rc !== null && rc !== 0 && action !== "Submit";
            if (errors.checked && !warn) return "";
            const duration =
              ms === null
                ? "—"
                : ms < 1000
                  ? ms + " ms"
                  : (ms / 1000).toFixed(1) + " s";
            const exit =
              action === "Submit" ? "Submit" : rc === null ? "—" : "Exit " + rc;
            return `<button class="step" data-step="${j}"><span>${j + 1}</span><div><b>${esc(action)}</b>${files.length ? "<small>" + files.map(esc).join(" · ") + "</small>" : ""}</div><span>${duration}</span><span class="${warn ? "warn" : ""}">${exit}</span>${size === null ? "" : "<small>" + size.toLocaleString() + " output characters</small>"}</button>`;
          })
          .join("") || '<p class="empty">No matching steps</p>';
      target.scrollTop = 0;
    }
    errors.onchange = paint;
    paint();
  } catch {
    panel.innerHTML = "<p>Trajectory unavailable. <button>Retry</button></p>";
    panel.querySelector("button").onclick = () => trajectory(i, k, n);
  }
}

const bibtex = `@misc{shi2026swebenchpromaxbenchmarkingagents,
      title={SWE-Bench ProMax: Benchmarking Agents on Large-Scale Multilingual Code Refactoring},
      author={Yuling Shi and Jinghan Xu and Kelin Fu and Wenhao Zeng and Shilin He and Lei Zhang and Yue Liu and Zelin Zhao and Terry Yue Zhuo and Jialun Cao and Siyu Ye and Tianyu Liu and Kai Cai and Shing-Chi Cheung and Xiaodong Gu},
      year={2026},
      eprint={2608.09802},
      archivePrefix={arXiv},
      primaryClass={cs.CL},
      url={https://arxiv.org/abs/2608.09802},
}`;
function about() {
  $("#content").innerHTML =
    `<section class="card prose"><h3>Large-scale code refactoring</h3><p>SWE-Bench-ProMax tests how well coding agents can change behavior across multiple files in real GitHub repositories. Tasks span C, C++, Go, Java, Python, Rust and TypeScript.</p><p>V1 includes 170 tasks. V2 adds 80 manually reviewed tasks, each changing at least 10 files. The task explorer counts source files from the reference patch, excluding the separate test patch.</p><h3>Reading the leaderboard</h3><p>Higher pass rates and lower costs are better. The solid line connects configurations for which no other selected configuration is both as good or better on each metric and strictly better on at least one. The horizontal axis uses a shifted log scale to show small costs. Select a point or its label to explore results for that configuration.</p><p>V1 scores come from the ${link(paper, "COLM 2026 paper")}. V2.0.1 results use three rounds of 80 tasks per configuration. The ranking reports the mean pass rate and sample standard deviation in percentage points. Costs and average steps use all 240 runs per configuration. Costs use standard API rates.</p><h3>Run data</h3><p>All 2,160 evaluations use mini-swe-agent 2.4.6 and the corrected v2.0.1 tests. The reference patch passed every evaluation. Across nine configurations, agents solved 45 of the 80 tasks at least once. Pass@3 counts tasks solved at least once in three rounds of one configuration. Observed time spans the first and last logged events. A tool step is a single action, and one model call may produce multiple actions. The model patch comes from the submitted prediction.</p><p>${link(hf, "Dataset and evaluation instructions")} &nbsp; ${link("mailto:yuling.shi@sjtu.edu.cn", "Contact the authors")}</p><section id="citation"><div class="traceHead"><h3>Cite this benchmark</h3><button onclick="copyText(this,bibtex)">Copy BibTeX</button></div><p>Yuling Shi et al. (2026). ${link(paper, "SWE-Bench ProMax: Benchmarking Agents on Large-Scale Multilingual Code Refactoring")}</p><pre>${esc(bibtex)}</pre></section></section>`;
}
onhashchange = route;
route();
