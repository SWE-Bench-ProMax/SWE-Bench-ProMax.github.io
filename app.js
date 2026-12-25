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
let price = "ideal_cost_usd";
const scores = {
  get v2() {
    return configs.map((cfg, k) => [
      models.v2.findIndex((m) => m[0] === cfg.model),
      level(k),
      cfg[price],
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
let heat = false,
  v,
  page,
  V2,
  list,
  selected,
  sort = 3,
  dir = -1,
  q = "",
  lang = "",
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
function route() {
  let [a, b, config, task, trial] = location.hash.slice(1).split("/");
  v = a === "v1" ? a : "v2";
  V2 = v === "v2";
  page = Object.hasOwn(tabs, b) ? b : "overview";
  heat = false;
  list = tasks[v];
  selected = models[v].map((_, i) => i);
  q = lang = model = effort = round = result = "";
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
  let version = `<label class="control">${I.Database} Dataset <strong>${v.toUpperCase()}</strong>${I.ChevronDown}<select aria-label="Dataset version" onchange="location.hash=this.value+'/${page}'"><option value="v2">V2</option><option value="v1" ${V2 ? "" : "selected"}>V1</option></select></label>`;
  let stats = `<a href="#${v}/tasks">${I.Boxes}${list.length} tasks</a> <i></i>${I.FolderGit2}${unique(list.map((t) => t.repo)).length} repositories <i></i>${I.CodeXml}7 languages`;
  let overview = page === "overview";
  main.innerHTML =
    (overview
      ? `<section class="hero"><div><h1>SWE-Bench-ProMax</h1><p>Evaluating coding agents on large-scale, cross-file refactoring across seven languages.</p><div class="stats">${stats}</div></div></section>`
      : "") +
    `<section class="heading"><h2>${overview ? "Leaderboard" : tabs[page]}</h2><div class="tools">${version}${overview ? `<div class="chooser"><button id="choose" aria-expanded="false" onclick="toggleMenu()">${I.SlidersHorizontal} Models <span id="count"></span>${I.ChevronDown}</button><div hidden id="menu"></div></div>` : ""}</div></section><div id="content"></div>`;
  if (overview) {
    $("#content").innerHTML =
      `<section class="card" id="plot"><div class="plothead"><h3>Pass rate vs. cost</h3>${V2 ? `<label class="control price">${price === "ideal_cost_usd" ? "Ideal cache" : "Actual cache"}${I.ChevronDown}<select aria-label="Cache pricing" onchange="price=this.value;this.parentNode.firstChild.textContent=this.selectedOptions[0].text;compare()"><option value="ideal_cost_usd">Ideal cache</option><option value="actual_cost_usd" ${price === "actual_cost_usd" ? "selected" : ""}>Actual cache</option></select></label>` : ""}<div class="legend"><b></b>Pareto frontier <em></em>Other configurations</div><button title="Expand chart" aria-label="Expand chart" onclick="expand()">${I.Maximize2}</button></div><div class="chart"></div><div class="note">${I.Info}${V2 ? "V2.0.1 · Mean of 3 rounds · Standard API pricing" + link("reference.png?v=201", "Reference figure") : "V1 · Mini-SWE-Agent and OpenHands" + link("https://arxiv.org/html/2608.09802v1", "Paper results")}</div></section><div id="ranking"></div>`;
    compare();
  } else if (page === "about") about();
  else explore();
  if (V2 && page === "runs" && /^[0-8]$/.test(config)) {
    const k = Number(config);
    for (const [label, value] of [
      ["All models", runModel(k)],
      ["All efforts", level(k)],
    ]) {
      const select = $('[aria-label="' + label + '"]');
      select.value = value;
      select.dispatchEvent(new Event("change"));
    }
    if (list[task]?.runs?.some((r) => r[0] === k && r[1] === Number(trial)))
      detail(Number(task), k, Number(trial));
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
  if ($("#menu") && !$("#menu").hidden && !e.target.closest(".chooser"))
    toggleMenu();
});
onkeydown = (e) => {
  if (e.key === "Escape" && $("#menu") && !$("#menu").hidden) toggleMenu();
};
function choose(i) {
  if (i < 0) selected = models[v].map((_, j) => j);
  else if (selected.includes(i)) selected = selected.filter((j) => j !== i);
  else selected.push(i);
  compare();
}
function compare() {
  $("#count").textContent = selected.length;
  $("#menu").innerHTML =
    '<div>Compare models<button onclick="choose(-1)">Select all</button></div>' +
    models[v]
      .map(
        ([name, img], i) =>
          `<label><input type="checkbox" onchange="choose(${i})" ${selected.includes(i) ? "checked" : ""} ${selected.length === 1 && selected[0] === i ? "disabled" : ""}>${logo(img)}${name}</label>`,
      )
      .join("");
  rows = scores[v]
    .filter((r) => selected.includes(r[0]))
    .sort((a, b) => a[2] - b[2])
    .map((r, i, a) => [...r, a.slice(0, i).every((x) => x[3] < r[3])]);
  chart();
  ranking();
}
function ranking() {
  const head = [
    "Model",
    V2 ? "Reasoning effort" : "Agent",
    "Cost / task",
    V2 ? "Pass rate ± SD" : "Pass rate",
    "Explore",
  ];
  $("#ranking").innerHTML =
    `<div class="sub"><h3>Model rankings</h3><small>Select a model for details</small></div><div class="card scroll"><table><thead><tr><th>#</th>${head.map((name, i) => (i === 4 ? "<th>Explore</th>" : `<th><button onclick="dir=sort===${i}?-dir:${i}===3?-1:1;sort=${i};ranking()">${name}${sort === i ? (dir === 1 ? I.ArrowUp : I.ArrowDown) : I.ArrowUpDown}</button></th>`)).join("")}</tr></thead><tbody>${[
      ...rows,
    ]
      .sort(
        (a, b) =>
          dir *
          (sort > 1
            ? a[sort] - b[sort]
            : (sort ? a[1] : models[v][a[0]][0]).localeCompare(
                sort ? b[1] : models[v][b[0]][0],
              )),
      )
      .map(
        ([i, e, c, p], j) =>
          `<tr class="click" onclick="openConfig(${i},'${e}')"><td>${1 + rows.filter((r) => r[3] > p).length}</td><td><button class="modelName">${logo(models[v][i][1])}${models[v][i][0]} ${I.ChevronRight}</button></td><td>${e}</td><td>$${c.toFixed(2)}</td><td><span class="meter"><i style="width:${2 * p}%;background:${models[v][i][2]}"></i></span><b>${p}%</b>${V2 ? `<span class="sd"> ± ${configs[configKey(i, e)].sd_pct}</span>` : ""}</td><td class="actionText">${configKey(i, e) >= 0 ? "Trajectories" : "Results"} →</td></tr>`,
      )
      .join("")}</tbody></table></div>`;
}
function chart() {
  document.querySelectorAll(".chart").forEach((el) => {
    const w = el.clientWidth,
      h = el.closest("dialog") ? Math.max(380, innerHeight - 210) : 320,
      small = w < 730,
      L = 44,
      R = w - 26,
      B = h - 53,
      T = 42;
    let X = (c) =>
      L +
      ((R - L) * Math.log(1 + c / (V2 ? 0.8 : 0.1))) /
        Math.log(1 + (V2 ? 26 : 5) / (V2 ? 0.8 : 0.1));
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
        ? String(rows.filter((r) => r[3] > p).length + 1)
        : name;
      let width = small
          ? 22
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
          3.49: [-5, -45],
          3.4: [-10, 30],
          3.78: [26, 5],
          2.17: [-16, 26],
          0.05: [30, -8],
        };
        if (offsets[c]) options.unshift(offsets[c]);
      }
      for (let d = 60; d < h; d += 24)
        options.push([0, d], [0, -d], [-width * 0.7, d], [width * 0.7, d]);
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
            `font-weight="${f ? 680 : 550}" fill="${f ? color : "#424956"}" font-size="13"`,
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
      svg += `<g tabindex="0" role="button" aria-label="${title}" data-point="${j}" style="cursor:pointer"><circle cx="${x}" cy="${y}" r="11" fill="transparent"/><circle cx="${x}" cy="${y}" r="6.3" stroke-width="2.7" fill="${f ? color : "white"}" stroke="${f ? "white" : color}"/></g>`;
    });
    el.innerHTML = svg + "</svg>";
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
      g.onclick = () => openConfig(t.i, t.e);
      g.onkeydown = (e) => {
        if (e.key === "Enter") g.onclick();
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
  if (/^#v2\/runs\/\d+\/\d+\/\d+$/.test(location.hash))
    history.replaceState(
      null,
      "",
      location.hash.split("/").slice(0, 3).join("/"),
    );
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
const runNames = unique(configs.map((c) => c.model));
const indices = configs.map((_, i) => i);
const runModel = (k) => configs[k].model,
  level = (k) =>
    ({ medium: "Medium", high: "High", xhigh: "xhigh" })[configs[k].effort];
const filter = (key, label, items) =>
  `<label class="control"><span>${label}</span>${I.ChevronDown}<select aria-label="${label}" onchange="${key}=this.value;this.previousElementSibling.previousElementSibling.textContent=this.value||'${label}';num=0;show()"><option value="">${label}</option>${items.map((t) => "<option>" + t + "</option>").join("")}</select></label>`;
function explore() {
  if (!V2 && page === "runs") {
    $("#content").innerHTML =
      '<section class="card prose"><h3>V1 results are available by model</h3><p>The paper reports aggregate scores. Individual runs are available for V2.</p><a href="#v1/overview">View V1 leaderboard →</a> &nbsp; <a href="#v2/runs">Explore V2 runs →</a></section>';
    return;
  }
  $("#content").innerHTML =
    `<p class="desc">${page === "tasks" ? "Search task descriptions, repositories and instance IDs. Select a row to inspect the task." : "V2.0.1 · 9 configurations · 3 rounds each · mini-swe-agent 2.4.6. Select a run to inspect its trajectory and model patch."}</p>
 <div class="filters"><label class="search">${I.Search}<input type="search" aria-label="Search tasks" placeholder="Search tasks or repositories" oninput="q=this.value.toLowerCase().trim();num=0;show()"></label>
 ${filter("lang", "All languages", unique(list.map((t) => t.lang)).sort())}
 ${page === "runs" ? filter("model", "All models", runNames) + filter("effort", "All efforts", ["Medium", "High", "xhigh"]) + filter("round", "All rounds", [1, 2, 3]) + filter("result", "All outcomes", ["Passed", "Failed"]) : ""}
 <button onclick="location.hash==='#'+v+'/'+page?route():location.hash=v+'/'+page" aria-label="Reset filters" title="Reset filters">${I.RotateCcw}</button></div>${page === "runs" ? '<div class="switch"><button class="activeView" onclick="viewRuns(false)">' + I.Table2 + ' Trials</button><button onclick="viewRuns(true)">' + I.Grid2x2 + " Heatmap</button></div>" : ""}<div id="configSummary"></div><div id="results"></div>`;
  show();
}
function viewRuns(useHeat) {
  heat = useHeat;
  num = 0;
  result = "";
  document
    .querySelectorAll(".switch button")
    .forEach((el, i) => el.classList.toggle("activeView", !!i === heat));
  let out = $('[aria-label="All outcomes"]');
  out.value = "";
  out.parentElement.querySelector("span").textContent = "All outcomes";
  out.parentElement.style.display = heat ? "none" : "";
  show();
}
function matrix() {
  const ks = indices.filter(
    (k) =>
      (!model || model === runModel(k)) && (!effort || level(k) === effort),
  );
  let cell = (t, k) => {
    const runs = t.runs.filter((r) => k === r[0] && (!round || round == r[1]));
    if (!runs.length) return "<td>—</td>";
    const n = runs.filter((r) => r[2]).length,
      f = n / runs.length;
    return `<td><button title="${esc(t.id)} · ${runModel(k)} · ${level(k)}" style="background:${shade(f)};color:${f > 0.6 ? "white" : "#162644"}" onclick="detail(${t.row},${k},${round || 0})">${n} / ${runs.length}</button></td>`;
  };
  $("#results").innerHTML =
    `<div class="sub"><b>${filtered.length} tasks · Passes / runs</b><small>Darker blue means higher pass rate</small></div><div class="scroll card matrix"><table><thead><tr><th>Task</th>${ks.map((k) => "<th>" + runModel(k) + "<small>" + level(k) + "</small></th>").join("")}</tr></thead><tbody>${filtered.map((t) => '<tr><td><button onclick="detail(' + t.row + ',-1,0)">' + esc(t.id) + "</button></td>" + ks.map((k) => cell(t, k)).join("") + "</tr>").join("")}</tbody></table>${filtered.length ? "" : '<p class="empty">No matching tasks.</p>'}</div>`;
}
function show() {
  let runs = page === "runs";
  filtered = list.filter(
    (t) =>
      (!lang || t.lang === lang) &&
      (!q || (t.id + " " + t.repo + " " + t.text).toLowerCase().includes(q)),
  );
  if (runs) {
    const cfg = configs.find(
      (c, k) => runModel(k) === model && level(k) === effort,
    );
    $("#configSummary").innerHTML = cfg
      ? `<div class="configSummary"><b>All 240 runs</b><span>Pass@3 · ${cfg.pass_at_3_pct}%</span><span>Passed all 3 · ${cfg.pass_all_3_pct}%</span><span>Avg. steps · ${cfg.avg_steps}</span><span>Ideal cache · $${cfg.ideal_cost_usd.toFixed(2)}</span><span>Actual cache · $${cfg.actual_cost_usd.toFixed(2)}</span></div>`
      : "";
  }
  if (runs && heat) return matrix();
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
  let start = num * 15,
    total = filtered.length,
    passed = runs ? filtered.filter((t) => t.r[2]).length : 0;
  $("#results").innerHTML =
    `<div class="sub"><b>${total.toLocaleString()} ${runs ? "runs" : "tasks"}${runs && total ? " · " + passed + " passed (" + ((100 * passed) / total).toFixed(2) + "%)" : ""}</b>${runs ? "<small>Reference patches passed all 2,160 evaluations</small>" : ""}</div><div class="card scroll"><table><thead><tr>${(runs ? ["Task", "Model", "Effort", "Round", "Model calls", "Observed time", "Result", "Trajectory"] : ["Repository / Task", "Language", "Files changed", "Description"]).map((h) => "<th>" + h + "</th>").join("")}</tr></thead><tbody>${filtered
      .slice(start, start + 15)
      .map((t) => {
        let id = esc(t.id),
          r = t.r;
        return (
          `<tr class="click" onclick="detail(${t.row},${r ? r[0] : -1},${r ? r[1] : 0})"><td><button>${esc(t.repo)}</button><small>${id}</small></td>` +
          (runs
            ? `<td>${runModel(r[0])}</td><td>${level(r[0])}</td><td>${r[1]}</td><td>${r[4]}</td><td>${r[3] === null ? "—" : Math.round(r[3]) + "s"}</td><td>${badge(r[2])}</td><td class="actionText">View steps →</td>`
            : `<td>${t.lang}</td><td>${t.files}</td><td><div class="clip">${esc(t.text.slice(0, 240))}</div></td>`) +
          "</tr>"
        );
      })
      .join(
        "",
      )}</tbody></table>${total ? "" : '<p class="empty">No matches. Try removing a filter.</p>'}</div><div class="pager"><button aria-label="Previous page" ${num ? "" : "disabled"} onclick="num--;show();scrollTo(0,0)">${I.ChevronLeft}</button>${total ? start + 1 : 0}–${Math.min(total, start + 15)} of ${total}<button aria-label="Next page" ${start + 15 >= total ? "disabled" : ""} onclick="num++;show();scrollTo(0,0)">${I.ChevronRight}</button></div>`;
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
function detail(i, k, n) {
  let t = list[i];
  let run = t.runs.find((r) => r[0] === k && r[1] === n);
  pop(
    esc(t.repo),
    `<small>${esc(t.id)} · ${t.lang} · ${t.files} files</small><p>${link("https://github.com/" + encodeURI(t.repo) + "/tree/" + encodeURIComponent(t.commit), "Base commit")} &nbsp; ${link(hf + "/viewer/" + v + "/test?row=" + i, "Dataset row")}</p>` +
      (run
        ? `<p>${badge(run[2])} ${runModel(k)} · ${level(k)} · Round ${n} · ${run[4]} model calls ${run[3] === null ? "" : "· " + run[3] + "s observed"}</p><details class="patch" ontoggle="if(this.open)loadPatch(this,${i},${k},${n})"><summary>Model patch${run[5] ? "" : " · Empty"}</summary><div></div></details><section id="trajectory"></section>`
        : "") +
      (V2
        ? `<h4>Run outcomes · Select a round to view its trajectory</h4><div class="scroll"><table><thead><tr><th>Model</th><th>Effort</th><th>R1</th><th>R2</th><th>R3</th></tr></thead><tbody>${indices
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
                        ? `<button onclick="detail(${i},${j},${b})">${badge(r[2])}</button>`
                        : "—") +
                      "</td>"
                    );
                  })
                  .join("")}</tr>`,
            )
            .join("")}</tbody></table></div>`
        : "") +
      `<h4>Task description</h4><div class="description">${esc(t.text)}</div>`,
  );
  if (run) trajectory(i, k, n);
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
  <p>${V2 ? link("reference.png?v=201", "Reference figure") : link(paper, "Read paper")} &nbsp; <a href="#v2/runs">Browse available trajectories →</a></p>`,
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
function copyRun(button, i, k, n) {
  copyText(button, new URL(`#v2/runs/${k}/${i}/${n}`, location.href).href);
}
async function loadPatch(section, i, k, n) {
  const panel = section.querySelector("div");
  if (panel.childNodes.length) return;
  panel.textContent = "Loading patch…";
  try {
    const res = await fetch("patches/" + i + ".bin?v=201");
    if (!res.ok) throw Error(res.status);
    const data = await new Response(
      res.body.pipeThrough(new DecompressionStream("gzip")),
    ).json();
    const patch = data[k + "-" + n];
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

async function trajectory(i, k, n) {
  const panel = $("#trajectory");
  panel.innerHTML = "<p>Loading trajectory…</p>";
  try {
    const response = await fetch("traces/" + i + ".json?v=201");
    if (!response.ok) throw Error(response.status);
    const [status, steps, inputs, outputs] = (await response.json())[
      k + "-" + n
    ];
    if (!panel.isConnected) return;
    panel.innerHTML = `<div class="traceHead"><h4>Tool trajectory · ${steps.length} steps</h4><button onclick="copyRun(this,${i},${k},${n})">Copy link</button></div>
    <small>${inputs.toLocaleString()} input tokens · ${outputs.toLocaleString()} output tokens · ${esc(status)}</small><small> Each row summarizes one tool action. Commands, raw output and private paths are omitted.</small>
    <div class="filters"><label class="search">${I.Search}<input type="search" placeholder="Find a tool or file" aria-label="Search trajectory"></label><label><input type="checkbox"> Nonzero exits</label></div>
    <div class="traceList" tabindex="0"></div>`;
    const field = panel.querySelector("[type=search]"),
      errors = panel.querySelector("[type=checkbox]"),
      target = panel.querySelector(".traceList");
    function paint() {
      const query = field.value.trim().toLowerCase();
      target.innerHTML =
        steps
          .map(([action, files, rc, ms, size], j) => {
            const warn = rc !== null && rc !== 0 && action !== "Submit";
            if (
              (errors.checked && !warn) ||
              !(action + " " + files.join(" ")).toLowerCase().includes(query)
            )
              return "";
            const duration =
              ms === null
                ? "—"
                : ms < 1000
                  ? ms + " ms"
                  : (ms / 1000).toFixed(1) + " s";
            const exit =
              action === "Submit" ? "Submit" : rc === null ? "—" : "Exit " + rc;
            return `<div class="step"><span>${j + 1}</span><div><b>${esc(action)}</b>${files.length ? "<small>" + files.map(esc).join(" · ") + "</small>" : ""}</div><span>${duration}</span><span class="${warn ? "warn" : ""}">${exit}</span>${size === null ? "" : "<small>" + size.toLocaleString() + " output characters</small>"}</div>`;
          })
          .join("") || '<p class="empty">No matching steps</p>';
      target.scrollTop = 0;
    }
    field.oninput = errors.onchange = paint;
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
    `<section class="card prose"><h3>Large-scale code refactoring</h3><p>SWE-Bench-ProMax tests how well coding agents can change behavior across multiple files in real GitHub repositories. Tasks span C, C++, Go, Java, Python, Rust and TypeScript.</p><p>V1 includes 170 tasks. V2 adds 80 manually reviewed tasks, each changing at least 10 files. The task explorer counts source files from the reference patch, excluding the separate test patch.</p><section id="citation"><div class="traceHead"><h3>Cite this benchmark</h3><button onclick="copyText(this,bibtex)">Copy BibTeX</button></div><p>Yuling Shi et al. (2026). ${link(paper, "SWE-Bench ProMax: Benchmarking Agents on Large-Scale Multilingual Code Refactoring")}</p><pre>${esc(bibtex)}</pre></section><h3>Reading the leaderboard</h3><p>Higher pass rates and lower costs are better. The solid line connects configurations for which no other selected configuration is both as good or better on each metric and strictly better on at least one. The horizontal axis uses a shifted log scale to show small costs. On small screens, point numbers correspond to ranks.</p><p>V1 scores come from the ${link(paper, "COLM 2026 paper")}. V2.0.1 results use three rounds of 80 tasks per configuration. The ranking reports the mean pass rate and sample standard deviation in percentage points. The ${link("reference.png?v=201", "reference figure")} uses ideal cache pricing. Toggle the chart to see costs under observed cache usage. Both use standard API rates across all 240 runs per configuration.</p><h3>Run data</h3><p>All 2,160 evaluations use mini-swe-agent 2.4.6 and the corrected v2.0.1 tests. The reference patch passed every evaluation. Across nine configurations, agents solved 45 of the 80 tasks at least once. Pass@3 counts tasks solved at least once in three rounds of one configuration. Observed time spans the first and last logged events. A tool step is a single action, and one model call may produce multiple actions. The model patch comes from the submitted prediction.</p><p>${link(hf, "Dataset and evaluation instructions")} &nbsp; ${link("mailto:yuling.shi@sjtu.edu.cn", "Contact the authors")}</p></section>`;
}
const blues = [
  "#edf1f8",
  "#c9dafe",
  "#9dbdfd",
  "#7099f2",
  "#406ad4",
  "#2d54bf",
  "#173889",
];
const shade = (f) => blues[Math.round(f * 6)];
onhashchange = route;
route();
