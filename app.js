const $ = (s) => document.querySelector(s),
  main = $("main"),
  dialog = $("dialog");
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
    ["Claude Opus 5.6", "claude-color"],
    ["Claude Opus 5.5", "claude-color"],
    ["GPT-6.3 Astra", "openai"],
    ["GPT-6 Luna", "openai"],
    ["DeepSeek-V4.1-Flash", "deepseek-color"],
    ["Gemini 4 Neon", "gemini-color"],
  ],
  v1: [
    ["Gemini 3 Pro", "gemini-color"],
    ["Claude Sonnet 4.6", "claude-color"],
    ["GPT-5.2", "openai"],
    ["GLM-5", "zhipu-color"],
    ["Kimi K2.5", "kimi-color"],
    ["Qwen3.5", "qwen-color"],
  ],
};
// V2 values transcribed from the supplied v2.0.1 figure. V1 from the paper's main results table.
const scores = {
  v2: [
    [3, "Medium", 0.05, 21.3],
    [4, "High", 0.42, 35.8],
    [0, "Medium", 2.17, 35.4],
    [1, "Medium", 3.4, 33.3],
    [5, "High", 3.45, 36.3],
    [2, "Medium", 3.78, 33.8],
    [0, "xhigh", 4.59, 37.9],
    [1, "xhigh", 11.11, 37.1],
    [2, "xhigh", 24.2, 31.7],
  ],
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
let efficient = false,
  heat = false,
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
  let [a, b] = location.hash.slice(1).split("/");
  v = a === "v1" ? a : "v2";
  V2 = v === "v2";
  page = Object.hasOwn(tabs, b) ? b : "overview";
  heat = efficient = false;
  list = tasks[v];
  selected = models[v].map((_, i) => i);
  q = lang = model = effort = round = result = "";
  num = 0;
  dialog.close();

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
    link(paper, "Paper") +
    link(hf, "Hugging Face") +
    link(repoUrl, "GitHub") +
    link("mailto:yuling.shi@sjtu.edu.cn", "Contact");
  let version = `<label class="control">${I.Database} Dataset <strong>${v.toUpperCase()}</strong>${I.ChevronDown}<select aria-label="Dataset version" onchange="location.hash=this.value+'/${page}'"><option value="v2">V2</option><option value="v1" ${V2 ? "" : "selected"}>V1</option></select></label>`;
  const stats = [
    [I.Boxes, list.length, "Tasks"],
    [I.FolderGit2, unique(list.map((t) => t.repo)).length, "Repositories"],
    [I.CodeXml, 7, "Languages"],
  ]
    .map(
      ([icon, count, title]) =>
        `<div><b>${count}</b><span>${icon}${title}</span></div>`,
    )
    .join("");
  let overview = page === "overview";
  main.innerHTML =
    (overview
      ? `<section class="hero"><div><h1>SWE-Bench-<span>ProMax</span></h1><p>A continuously updated benchmark for large-scale, cross-file refactoring across seven programming languages.</p></div><div class="stats">${stats}</div></section>`
      : "") +
    `<section class="heading"><h2>${overview ? "Leaderboard" : tabs[page]}</h2><div class="tools">${version}${overview ? `<div class="chooser"><button id="choose" aria-expanded="false" onclick="toggleMenu()">${I.SlidersHorizontal} Models <span id="count"></span>${I.ChevronDown}</button><div hidden id="menu"></div></div>` : ""}</div></section><div id="content"></div>`;
  if (overview) {
    $("#content").innerHTML =
      `<section class="card" id="plot"><div class="plothead">
 <div class="viewtabs"><button onclick="setView(false)">All configurations</button><button onclick="setView(true)" title="Show the Pareto frontier">Most efficient</button></div>
 <div class="exports"><button onclick="csv()">${I.Download} CSV</button><button aria-label="Download chart as SVG" title="Download chart as SVG" onclick="saveChart()">${I.Download} SVG</button><button title="Expand chart" aria-label="Expand chart" onclick="expand()">${I.Maximize2}</button></div></div>
 <div class="chart"></div><div class="note">${I.Info}${V2 ? "V2.0.1 · Mean of 3 runs · Standard API pricing" + link("reference.png", "Reference figure") : "V1 · Mini-SWE-Agent and OpenHands" + link("https://arxiv.org/html/2608.09802v1", "Paper results")}</div></section>`;
    compare();
  } else if (page === "about") about();
  else explore();
  scrollTo(0, 0);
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
}
function setView(flag) {
  efficient = flag;
  chart();
}
function orderedRows() {
  return rows
    .filter((r) => !efficient || r[4])
    .sort(
      (a, b) =>
        dir *
        (sort > 1
          ? a[sort] - b[sort]
          : (sort ? a[1] : models[v][a[0]][0]).localeCompare(
              sort ? b[1] : models[v][b[0]][0],
            )),
    );
}
function orderBy(i) {
  dir = sort === i ? -dir : i === 3 ? -1 : 1;
  sort = i;
  chart();
}
function download(name, blob) {
  let a = document.createElement("a");
  a.href = URL.createObjectURL(blob);
  a.download = "promax-" + v + "." + name;
  a.click();
  setTimeout(() => URL.revokeObjectURL(a.href), 2000);
}
function csv() {
  download(
    "csv",
    new Blob(
      [
        [
          "Model," + (V2 ? "Effort" : "Agent") + ",Cost USD,Pass rate (%)",
          ...orderedRows().map(([i, e, c, p]) =>
            [models[v][i][0], e, c, p].join(","),
          ),
        ].join("\n"),
      ],
      { type: "text/csv" },
    ),
  );
}
function chart() {
  const data = orderedRows();
  document
    .querySelectorAll(".viewtabs button")
    .forEach((b, i) =>
      b.setAttribute("aria-pressed", Boolean(i) === efficient),
    );
  const heading = (i, title) =>
    `<button class="sort" onclick="orderBy(${i})" aria-label="Sort by ${title}">${title}${sort === i ? (dir > 0 ? I.ArrowUp : I.ArrowDown) : I.ArrowUpDown}${i > 1 ? '<span class="scale">' + (i === 3 ? "0–50%" : V2 ? "$0–25" : "$0–5") + "</span>" : ""}</button>`;
  const cols = `<div class="compareRow colnames"><span>#</span>${heading(0, "Model")}${heading(1, V2 ? "Effort" : "Agent")}${heading(3, "Pass rate")}${heading(2, "Cost / task")}</div>`;
  const body = data
    .map(([i, e, c, p]) => {
      const [name, img] = models[v][i],
        rank = 1 + rows.filter((r) => r[3] > p).length;
      return `<div class="compareRow resultRow">
 <span class="rank">${rank}</span>
 <strong>${logo(img)}${name}</strong>
 <span class="config"><span>${e}</span></span>
 <div class="metric rate"><span class="track"><i style="width:${p * 2}%"></i></span><b>${p.toFixed(1)}%</b></div>
 <div class="metric cost"><span class="track"><i style="width:${(c / (V2 ? 25 : 5)) * 100}%"></i></span><b>$${c.toFixed(2)}</b></div></div>`;
    })
    .join("");
  document
    .querySelectorAll(".chart")
    .forEach((el) => (el.innerHTML = cols + body));
}
function saveChart() {
  const data = orderedRows(),
    height = 116 + data.length * 46;
  const text = (x, y, value, weight = 500) =>
    `<text x="${x}" y="${y}" font-weight="${weight}">${value}</text>`;
  let svg = `<svg xmlns="http://www.w3.org/2000/svg" width="1020" height="${height}" font-family="Inter, Arial, sans-serif" font-size="14" fill="#142c2b"><rect width="100%" height="100%" fill="white"/>`;
  svg +=
    text(
      26,
      34,
      "SWE-Bench-ProMax " +
        v.toUpperCase() +
        " · " +
        (efficient ? "Most efficient" : "All configurations"),
      700,
    ) +
    text(26, 76, "Model") +
    text(250, 76, V2 ? "Effort" : "Agent") +
    text(430, 76, "Pass rate (0–50%)") +
    text(740, 76, "Cost / task ($0–" + (V2 ? 25 : 5) + ")");
  data.forEach(([i, e, c, p], j) => {
    const y = 116 + j * 46,
      x = 740 + (c / (V2 ? 25 : 5)) * 170;
    svg += `<path d="M26 ${y - 24}h956" stroke="#dce5e1"/><rect x="430" y="${y - 10}" width="210" height="10" fill="#e6efec"/><rect x="430" y="${y - 10}" width="${4.2 * p}" height="10" fill="#118674"/><path d="M740 ${y - 5}h170" stroke="#ddd"/><circle cx="${x}" cy="${y - 5}" r="5" fill="#c7642c"/>`;
    svg +=
      text(26, y, models[v][i][0], 600) +
      text(250, y, e) +
      text(655, y, p.toFixed(1) + "%") +
      text(925, y, "$" + c.toFixed(2));
  });
  download("svg", new Blob([svg + "</svg>"], { type: "image/svg+xml" }));
}
dialog.onclose = () => {
  dialog.innerHTML = "";
};
dialog.onclick = (e) => {
  if (e.target === dialog) dialog.close();
};
function pop(title, body, wide = false) {
  dialog.className = wide ? "big" : "";
  dialog.innerHTML = `<article><div class="sub"><h3>${title}</h3><button aria-label="Close" onclick="dialog.close()">${I.X}</button></div>${body}</article>`;
  dialog.showModal();
}
function expand() {
  pop("Model comparison", '<div class="chart"></div>', true);
  chart();
}
const runNames = ["Claude Opus 5.5", "Claude Opus 5.6", "GPT-6.3 Astra"];
const runModel = (k) => runNames[Math.floor(k / 2)],
  level = (k) => (k % 2 ? "xhigh" : "Medium");
const filter = (key, label, items) =>
  `<label class="control"><span>${label}</span>${I.ChevronDown}<select aria-label="${label}" onchange="${key}=this.value;this.previousElementSibling.previousElementSibling.textContent=this.value||'${label}';num=0;show()"><option value="">${label}</option>${items.map((t) => "<option>" + t + "</option>").join("")}</select></label>`;
function explore() {
  if (!V2 && page === "runs") {
    $("#content").innerHTML =
      '<section class="card prose"><h3>V1 results are available by model</h3><p>The paper reports aggregate scores. Individual runs are available for V2.</p><a href="#v1/overview">View V1 leaderboard →</a> &nbsp; <a href="#v2/runs">Explore V2 runs →</a></section>';
    return;
  }
  $("#content").innerHTML =
    `<p class="desc">${page === "tasks" ? "Search task descriptions, repositories and instance IDs. Select a row to inspect the task." : "December 23–25, 2026 · mini-swe-agent 2.4.6 · These runs are a separate evaluation from the overview figure."}</p>
 <div class="filters"><label class="search">${I.Search}<input type="search" aria-label="Search tasks" placeholder="Search tasks or repositories" oninput="q=this.value.toLowerCase().trim();num=0;show()"></label>
 ${filter("lang", "All languages", unique(list.map((t) => t.lang)).sort())}
 ${page === "runs" ? filter("model", "All models", runNames) + filter("effort", "All efforts", ["Medium", "xhigh"]) + filter("round", "All rounds", [1, 2, 3, 4]) + filter("result", "All outcomes", ["Passed", "Failed"]) : ""}
 <button onclick="route()" aria-label="Reset filters" title="Reset filters">${I.RotateCcw}</button></div>${page === "runs" ? '<div class="switch"><button class="activeView" onclick="viewRuns(false)">' + I.Table2 + ' Trials</button><button onclick="viewRuns(true)">' + I.Grid2x2 + " Heatmap</button></div>" : ""}<div id="results"></div>`;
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
  const ks = [0, 1, 2, 3, 4, 5].filter(
    (k) =>
      (!model || model === runModel(k)) && (!effort || level(k) === effort),
  );
  let cell = (t, k) => {
    const runs = t.runs.filter((r) => k === r[0] && (!round || round == r[1]));
    if (!runs.length) return "<td>—</td>";
    const n = runs.filter((r) => r[2]).length,
      f = n / runs.length;
    return `<td><button title="${esc(t.id)} · ${runModel(k)} · ${level(k)}" style="background:hsl(166 48% ${96 - 68 * f}%);color:${f > 0.7 ? "#ffffff" : "#082d28"}" onclick="detail(${t.row},${k},${round || 0})">${n} / ${runs.length}</button></td>`;
  };
  $("#results").innerHTML =
    `<div class="sub"><b>${filtered.length} tasks · Passes / runs</b><small>Darker green means higher pass rate · Round 4 covers xhigh only</small></div><div class="scroll card matrix"><table><thead><tr><th>Task</th>${ks.map((k) => "<th>" + runModel(k) + "<small>" + level(k) + "</small></th>").join("")}</tr></thead><tbody>${filtered.map((t) => '<tr><td><button onclick="detail(' + t.row + ',-1,0)">' + esc(t.id) + "</button></td>" + ks.map((k) => cell(t, k)).join("") + "</tr>").join("")}</tbody></table>${filtered.length ? "" : '<p class="empty">No matching tasks.</p>'}</div>`;
}
function show() {
  let runs = page === "runs";
  filtered = list.filter(
    (t) =>
      (!lang || t.lang === lang) &&
      (!q || (t.id + " " + t.repo + " " + t.text).toLowerCase().includes(q)),
  );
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
    `<div class="sub"><b>${total.toLocaleString()} ${runs ? "runs" : "tasks"}${runs && total ? " · " + passed + " passed (" + ((100 * passed) / total).toFixed(2) + "%)" : ""}</b>${runs ? "<small>Round 4 covers xhigh only</small>" : ""}</div><div class="card scroll"><table><thead><tr>${(runs ? ["Task", "Model", "Effort", "Round", "Calls", "Time", "Result"] : ["Repository / Task", "Language", "Files changed", "Description"]).map((h) => "<th>" + h + "</th>").join("")}</tr></thead><tbody>${filtered
      .slice(start, start + 15)
      .map((t) => {
        let id = esc(t.id),
          r = t.r;
        return (
          `<tr class="click" onclick="detail(${t.row},${r ? r[0] : -1},${r ? r[1] : 0})"><td><button>${esc(t.repo)}</button><small>${id}</small></td>` +
          (runs
            ? `<td>${runModel(r[0])}</td><td>${level(r[0])}</td><td>${r[1]}</td><td>${r[4]}</td><td>${Math.round(r[3])}s</td><td>${badge(r[2])}</td>`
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
        ? `<p>${badge(run[2])} ${runModel(k)} · ${level(k)} · Round ${n} · ${run[4]} calls · ${run[3]}s ${run[5] ? "· Regraded" : ""}</p>`
        : "") +
      (V2
        ? `<h4>Run outcomes</h4><div class="scroll"><table><thead><tr><th>Model</th><th>Effort</th><th>R1</th><th>R2</th><th>R3</th><th>R4</th></tr></thead><tbody>${[
            0, 1, 2, 3, 4, 5,
          ]
            .map(
              (j) =>
                `<tr class="${j === k ? "selectedRun" : ""}"><td>${runModel(j)}</td><td>${level(j)}</td>${[
                  1, 2, 3, 4,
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
}
function about() {
  $("#content").innerHTML =
    `<section class="card prose"><h3>Large-scale code refactoring</h3><p>SWE-Bench-ProMax tests how well coding agents can change behavior across multiple files in real GitHub repositories. Tasks span C, C++, Go, Java, Python, Rust and TypeScript.</p><p>V1 includes 170 tasks. V2 adds 80 manually reviewed tasks, each changing at least 10 files. The task explorer counts source files from the reference patch, excluding the separate test patch.</p><h3>Reading the leaderboard</h3><p>Higher pass rates and lower costs are better. The green scale runs from 0 to 50% pass rate. The amber marker shows average cost per task on a linear scale from $0 to $25 for V2 and $0 to $5 for V1. Most efficient shows the Pareto frontier among the selected models. Each configuration on this frontier has a higher pass rate than any cheaper option. Ranks reflect pass rate across all selected configurations.</p><p>V1 scores come from the ${link(paper, "COLM 2026 paper")}. V2 scores are rounded values from the ${link("reference.png", "V2.0.1 figure")}, averaged over three runs. The original figure includes standard deviation bars.</p><h3>Run data</h3><p>The December 23–25, 2026 evaluation includes 1,680 runs on 80 V2 tasks using mini-swe-agent 2.4.6. Medium has three rounds and xhigh has four. Regraded results replace the original verdicts. Reference patch failures count in the denominator. The overview uses a different results snapshot, so its pass rates may differ.</p><p>${link(hf, "Dataset and evaluation instructions")} &nbsp; ${link("mailto:yuling.shi@sjtu.edu.cn", "Contact the authors")}</p></section>`;
}
onhashchange = route;
route();
