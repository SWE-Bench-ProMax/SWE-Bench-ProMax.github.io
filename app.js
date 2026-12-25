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
  let [a, b] = location.hash.slice(1).split("/");
  v = a === "v1" ? a : "v2";
  V2 = v === "v2";
  page = Object.hasOwn(tabs, b) ? b : "overview";
  heat = grouped = false;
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
    link(paper, "Paper") +
    link(hf, "Hugging Face") +
    link(repoUrl, "GitHub") +
    link("mailto:yuling.shi@sjtu.edu.cn", "Contact");
  let version = `<label class="control">${I.Database} Dataset <strong>${v.toUpperCase()}</strong>${I.ChevronDown}<select aria-label="Dataset version" onchange="location.hash=this.value+'/${page}'"><option value="v2">V2</option><option value="v1" ${V2 ? "" : "selected"}>V1</option></select></label>`;
  let stats = `${I.Boxes}${list.length} tasks <i></i>${I.FolderGit2}${unique(list.map((t) => t.repo)).length} repositories <i></i>${I.CodeXml}7 languages`;
  let overview = page === "overview";
  main.innerHTML =
    (overview
      ? `<section class="hero"><div><h1>SWE-Bench-ProMax</h1><p>Evaluating coding agents on large-scale, cross-file refactoring across seven languages.</p><div class="stats">${stats}</div></div></section>`
      : "") +
    `<section class="heading"><h2>${overview ? "Leaderboard" : tabs[page]}</h2><div class="tools">${version}${overview ? `<div class="chooser"><button id="choose" aria-expanded="false" onclick="toggleMenu()">${I.SlidersHorizontal} Models <span id="count"></span>${I.ChevronDown}</button><div hidden id="menu"></div></div>` : ""}</div></section><div id="content"></div>`;
  if (overview) {
    $("#content").innerHTML =
      `<section class="card" id="plot"><div class="plothead"><h3>Pass rate vs. cost</h3><div class="legend"><b></b>Pareto frontier <em></em>Other configurations</div><button title="Download chart as SVG" aria-label="Download chart" onclick="saveChart()">${I.Download}</button><button title="Expand chart" aria-label="Expand chart" onclick="expand()">${I.Maximize2}</button></div><div class="chart"></div><div class="note">${I.Info}${V2 ? "V2.0.1 · Mean of 3 runs · Standard API pricing" + link("reference.png", "Reference figure") : "V1 · Mini-SWE-Agent and OpenHands" + link("https://arxiv.org/html/2608.09802v1", "Paper results")}</div></section><section class="card" id="heat"></section><div id="ranking"></div>`;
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
  heatmap();
  ranking();
}
function ranking() {
  const head = [
    "Model",
    V2 ? "Reasoning effort" : "Agent",
    "Cost / task",
    "Pass rate",
  ];
  $("#ranking").innerHTML =
    `<div class="sub"><h3>Model rankings</h3><button onclick="csv()">${I.Download} CSV</button></div><div class="card scroll"><table><thead><tr><th>#</th>${head.map((name, i) => `<th><button onclick="dir=sort===${i}?-dir:${i}===3?-1:1;sort=${i};ranking()">${name}${sort === i ? (dir === 1 ? I.ArrowUp : I.ArrowDown) : I.ArrowUpDown}</button></th>`).join("")}</tr></thead><tbody>${[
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
          `<tr><td>${1 + rows.filter((r) => r[3] > p).length}</td><td><strong>${logo(models[v][i][1])}${models[v][i][0]}</strong></td><td>${e}</td><td>$${c.toFixed(2)}</td><td><span class="meter"><i style="width:${2 * p}%;background:${models[v][i][2]}"></i></span><b>${p}%</b></td></tr>`,
      )
      .join("")}</tbody></table></div>`;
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
          ...rows.map(([i, e, c, p]) => [models[v][i][0], e, c, p].join(",")),
        ].join("\n"),
      ],
      { type: "text/csv" },
    ),
  );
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
              2.17: [-70, 48],
              3.78: [92, 53],
              3.4: [-36, 86],
              3.45: [-72, -48],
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
          3.45: [-5, -45],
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
          `<g stroke="white" stroke-width="4" paint-order="stroke" pointer-events="none">` +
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
      g.onfocus =
        g.onmouseenter =
        g.onclick =
          () => {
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
      g.onkeydown = (e) => {
        if (e.key === "Enter") g.onclick();
      };
      g.onblur = g.onmouseleave = () => (tip.hidden = true);
    });
  });
}
function saveChart() {
  download(
    "svg",
    new Blob([$(".chart svg").outerHTML], { type: "image/svg+xml" }),
  );
}
onresize = () => {
  if (page === "overview") chart();
};
onscroll = () => (tip.hidden = true);
dialog.onclose = () => {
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
  dialog.showModal();
}
function expand() {
  pop("Pass rate vs. cost", '<div class="chart"></div>', true);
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
    return `<td><button title="${esc(t.id)} · ${runModel(k)} · ${level(k)}" style="background:${shade(f)};color:${f > 0.6 ? "white" : "#162644"}" onclick="detail(${t.row},${k},${round || 0})">${n} / ${runs.length}</button></td>`;
  };
  $("#results").innerHTML =
    `<div class="sub"><b>${filtered.length} tasks · Passes / runs</b><small>Darker blue means higher pass rate · Round 4 covers xhigh only</small></div><div class="scroll card matrix"><table><thead><tr><th>Task</th>${ks.map((k) => "<th>" + runModel(k) + "<small>" + level(k) + "</small></th>").join("")}</tr></thead><tbody>${filtered.map((t) => '<tr><td><button onclick="detail(' + t.row + ',-1,0)">' + esc(t.id) + "</button></td>" + ks.map((k) => cell(t, k)).join("") + "</tr>").join("")}</tbody></table>${filtered.length ? "" : '<p class="empty">No matching tasks.</p>'}</div>`;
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
    `<section class="card prose"><h3>Large-scale code refactoring</h3><p>SWE-Bench-ProMax tests how well coding agents can change behavior across multiple files in real GitHub repositories. Tasks span C, C++, Go, Java, Python, Rust and TypeScript.</p><p>V1 includes 170 tasks. V2 adds 80 manually reviewed tasks, each changing at least 10 files. The task explorer counts source files from the reference patch, excluding the separate test patch.</p><h3>Reading the leaderboard</h3><p>Higher pass rates and lower costs are better. The solid line connects configurations for which no other selected configuration is both as good or better on each metric and strictly better on at least one. The horizontal axis uses a shifted log scale to show small costs. On small screens, point numbers correspond to ranks.</p><p>V1 scores come from the ${link(paper, "COLM 2026 paper")}. V2 scores are rounded values from the ${link("reference.png", "V2.0.1 figure")}, averaged over three runs. The original figure includes standard deviation bars.</p><h3>Run data</h3><p>The December 23–25, 2026 evaluation includes 1,680 runs on 80 V2 tasks using mini-swe-agent 2.4.6. Medium has three rounds and xhigh has four. Regraded results replace the original verdicts. Reference patch failures count in the denominator. The V2 task heatmap uses these same runs. Its language view groups runs by programming language. The overview scatterplot uses a different results snapshot, so its pass rates may differ.</p><p>${link(hf, "Dataset and evaluation instructions")} &nbsp; ${link("mailto:yuling.shi@sjtu.edu.cn", "Contact the authors")}</p></section>`;
}
// Language order follows the published V1 results table.
const languages = ["Python", "Java", "TypeScript", "Go", "C", "C++", "Rust"];
const byLanguage = [
  [17.2, 15.4, 14.3, 26.1, 50, 45.5, 27.3],
  [13.8, 19.2, 32.1, 13, 65, 40.9, 40.9],
  [17.2, 15.4, 21.4, 13, 45, 31.8, 13.6],
  [13.8, 7.7, 25, 21.7, 50, 22.7, 27.3],
  [17.2, 23.1, 21.4, 17.4, 60, 31.8, 22.7],
  [17.2, 7.7, 10.7, 13, 45, 27.3, 31.8],
  [13.8, 19.2, 0, 8.7, 45, 36.4, 22.7],
  [17.2, 30.8, 53.6, 26.1, 50, 36.4, 63.6],
  [48.3, 19.2, 35.7, 26.1, 75, 36.4, 54.5],
  [20.7, 34.6, 28.6, 34.8, 65, 45.5, 36.4],
  [24.1, 30.8, 10.7, 43.5, 70, 45.5, 18.2],
  [37.9, 26.9, 17.9, 39.1, 65, 54.5, 22.7],
];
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
let grouped = false,
  mobileLang = 0;
const narrow = matchMedia("(max-width: 760px)");
narrow.onchange = () => {
  if (page === "overview") heatmap();
};
function heatmap() {
  const byTask = V2 && !grouped;
  const compact = byTask && narrow.matches;
  const visible = compact ? [languages[mobileLang]] : languages;
  const groups = visible.map((l) => list.filter((t) => t.lang === l));
  const keys = V2
    ? [2, 3, 0, 1, 4, 5].filter((k) => selected.includes([1, 1, 0, 0, 2, 2][k]))
    : scores.v1.map((_, i) => i).filter((k) => selected.includes(k % 6));
  const caption = V2
    ? "Dec 23–25 evaluation · 1,680 runs · Separate from V2.0.1 above"
    : "V1 · Per-language results from the paper";
  const data = keys
    .map((k) => {
      const model = V2 ? runModel(k) : models.v1[k % 6][0],
        config = V2 ? level(k) : scores.v1[k][1];
      const name = `<div class="hmName">${logo(V2 ? (k >= 4 ? "openai" : "claude-color") : models.v1[k % 6][1])}${model}<small>${config}</small></div>`;
      const tiles = groups
        .map((tasks, j) => {
          const trials = (t) => t.runs.filter((r) => r[0] === k);
          if (!byTask) {
            const rs = tasks.flatMap(trials);
            const value = V2
              ? (100 * rs.filter((r) => r[2]).length) / rs.length
              : byLanguage[k][j];
            const f = value / 100;
            return `<span class="hmAvg" style="background:${shade(f)};color:${f >= 0.75 ? "white" : "#14213c"}">${value.toFixed(1)}%</span>`;
          }
          return (
            '<div class="tileGroup">' +
            tasks
              .map((t) => {
                const rs = trials(t),
                  n = rs.filter((r) => r[2]).length;
                const label =
                  esc(t.id) +
                  " · " +
                  model +
                  " " +
                  config +
                  " · " +
                  n +
                  "/" +
                  rs.length +
                  " passed";
                return `<button aria-label="${label}" data-label="${label}" style="background:${shade(n / rs.length)}" onclick="tip.hidden=true;detail(${t.row},${k},0)"></button>`;
              })
              .join("") +
            "</div>"
          );
        })
        .join("");
      return name + tiles;
    })
    .join("");
  $("#heat").innerHTML =
    `<div class="plothead"><h3>${V2 ? "Task" : "Language"} heatmap</h3>
 <div class="range">0%${blues.map((b) => '<i style="background:' + b + '"></i>').join("")}100%</div>
 ${V2 ? `<div class="hmView"><button aria-pressed="${byTask}" onclick="grouped=false;heatmap()">By task</button><button aria-pressed="${grouped}" onclick="grouped=true;heatmap()">By language</button></div>` : ""}</div>
 ${compact ? `<label class="control">${visible[0]} ${I.ChevronDown}<select aria-label="Heatmap language" onchange="mobileLang=this.selectedIndex;heatmap()">${languages.map((l, i) => "<option " + (mobileLang === i ? "selected" : "") + ">" + l + "</option>").join("")}</select></label>` : ""}
 ${!keys.length ? '<p class="empty">No per-task results for this selection. <button onclick="choose(-1)">Show all models</button></p>' : ""}
 <div class="scroll"><div class="heatGrid ${byTask ? "individual" : ""}" style="grid-template-columns:${V2 ? 236 : 282}px ${groups.map((g) => (byTask ? g.length : 1) + "fr").join(" ")}">
 <span class="hmName">Model · ${V2 ? "Effort" : "Agent"}</span>${visible.map((l, i) => "<span>" + (narrow.matches ? ["Py", "Java", "TS", "Go", "C", "C++", "Rust"][i] : l) + "</span>").join("")}${data}</div></div>
 <div class="note">${I.Info}${caption}${byTask ? "<span>Select a cell to inspect a task.</span>" : ""}</div>`;
  $("#heat")
    .querySelectorAll("[data-label]")
    .forEach((button) => {
      button.onfocus = button.onmouseenter = () => {
        const r = button.getBoundingClientRect();
        tip.textContent = button.dataset.label;
        tip.hidden = false;
        tip.style.left =
          Math.max(
            6,
            Math.min(
              innerWidth - tip.offsetWidth - 6,
              r.x - tip.offsetWidth / 2,
            ),
          ) + "px";
        tip.style.top = Math.max(5, r.top - tip.offsetHeight - 8) + "px";
      };
      button.onblur = button.onmouseleave = () => (tip.hidden = true);
    });
}

onhashchange = route;
route();
