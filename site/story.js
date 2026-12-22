const $ = (id) => document.getElementById(id),
  all = (q) => Array.from(document.querySelectorAll(q)),
  esc = (s) => String(s).replaceAll("&", "&amp;").replaceAll("<", "&lt;").replaceAll(">", "&gt;"),
  link = (u, n) => '<a href="' + u + '">' + n + "</a>",
  copy = (s, n = "Copy prompt", code = false) =>
    '<div class="copyblock"><p class="' +
    (code ? "mono" : "") +
    '">' +
    esc(s) +
    '</p><button type="button" class="copier">' +
    n +
    '</button><span role="status"></span></div>';
document.addEventListener("click", async (e) => {
  let b = e.target.closest(".copier");
  if (!b) return;
  let p = b.previousElementSibling;
  try {
    await navigator.clipboard.writeText(p.textContent);
    b.nextElementSibling.textContent = "Copied ✓";
  } catch {
    let r = document.createRange();
    r.selectNodeContents(p);
    getSelection().removeAllRanges();
    getSelection().addRange(r);
    b.nextElementSibling.textContent = "Selected. Use Copy.";
  }
});
function tabs(name, fn) {
  let a = all('[data-switch="' + name + '"] button');
  a.forEach(
    (b, i) =>
      (b.onclick = () => {
        a.forEach((t) => t.setAttribute("aria-pressed", t === b));
        fn(i);
      }),
  );
  a[0].click();
}
tabs("scope", (i) => {
  $("request").innerHTML = copy(
    "Install the multi-provider-research skill for " +
      (i ? "all my projects" : "this project only") +
      " by following https://raw.githubusercontent.com/goolamabbas/multi-provider-research/main/install.md",
    "Copy install request",
  );
});
$("trial").innerHTML = copy(
  "Use the multi-provider-research skill. Based on the search tools you can see in this chat, suggest three things I might not have thought to try. For each, tell me when it would be useful and whether it could cost me anything. If you’re unsure about access or pricing, say so. Don’t run any searches or spend anything yet.",
  "Copy first question",
);
tabs("lens", (i) => {
  $("glass").classList.toggle("on", i === 1);
  $("post-icon").style.display = i === 0 ? "" : "none";
  $("table-icon").style.display = i === 1 ? "" : "none";
  all("#slip > div").forEach((result, index) => (result.hidden = index !== i));
});

function switchPanels(name, ...selectors) {
  tabs(name, (i) => {
    for (const selector of selectors) all(selector).forEach((panel, j) => (panel.hidden = j !== i));
  });
}
switchPanels("trip", "#purpose > p", "#sample > div");
switchPanels("flight", "#baggage > div");
tabs("job", (i) => {
  $("kind").textContent = i ? "Perplexity Ask · Opening line" : "Perplexity Search · Two of six results";
  $("back").textContent = i
    ? "“Yes. On a regular Friday, catch the 7:45–8:00 pm Garden Rhapsody, then Spectra’s 9:00–9:15 pm show.”"
    : "Garden Rhapsody · 7.45 and 8.45 pm. Spectra · Fridays at 8, 9 and 10 pm.";
});
const providers = [
  [
    "Exa",
    "https://mcp.exa.ai/mcp",
    "Exa uses the tools listed after <code>tools=</code>. <code>&amp;login</code> opens browser sign-in.",
    "Choose the Exa team whose credits you want to use.",
    "",
  ],
  [
    "Keenable",
    "https://api.keenable.ai/mcp-oauth",
    "Search for pages and read known URLs. The <code>/mcp-oauth</code> address requests sign-in so you can use your account allowance.",
    "Confirm which Keenable account will supply your allowance.",
    "Look for search_web_pages and fetch_page_content.",
  ],
  [
    "Parallel",
    "https://mcp.parallel.ai/mcp?login",
    "Search and read pages. Signing in with <code>?login</code> can also make paid research available. ",
    "Choose the Parallel account to bill after included usage.",
    "Look for web_search and web_fetch. Check whether web_research is also enabled.",
  ],
  [
    "Octen",
    "https://mcp.octen.ai/mcp?toolsets=search",
    "The <code>search</code> group includes search and extraction. Broad searches can generate several billable queries.",
    "On the consent page, check the Octen account and API key the connection will use.",
    "Look for broad_search and extract.",
  ],
  [
    "Perplexity",
    "https://api.perplexity.ai/mcp",
    "This connection offers search, page reading and provider-written answers. Research can incur additional model and tool charges. API usage is billed separately.",
    "Choose the API organisation to bill before approving access.",
    "Look for perplexity_search and perplexity_context. Check which answer and research tools are enabled.",
  ],
  [
    "X",
    "https://api.x.com/mcp?read_only=true",
    "The <code>read_only</code> setting excludes write tools. Reading posts can still spend X API credits. ",
    "",
    "Check that search is available and that posting and other write tools are absent.",
  ],
];
// The legacy numbered setup links follow the original provider order.
const providerTabs = all("#providerTabs a");
let selectedProvider = 0;
function panelId(index) {
  return "source-" + providers[index][0].toLowerCase();
}
const apps = [
  [
    "codex mcp add NAME --url ",
    "Codex normally saves this in your user configuration, available across projects.",
    "If the browser doesn’t open, run <code>codex mcp login NAME</code>. Use <code>/mcp</code> in Codex to check the connection.",
    "https://developers.openai.com/codex/mcp",
  ],
  [
    "opencode mcp add NAME --url ",
    "Run this in your project. OpenCode writes to the project configuration. Add <code>--global</code> before <code>--url</code> for all projects.",
    "Open <code>/mcps</code> in OpenCode, select the server and sign in if prompted.",
    "https://opencode.ai/docs/mcp-servers/",
  ],
  [
    "cmd mcp add --transport http NAME ",
    "Run this in your project. The default is private to you in that project. Insert <code>--scope user</code> before the server name for all projects.",
    "Open <code>/mcp</code> in Command Code, choose the server and authenticate if prompted.",
    "https://commandcode.ai/docs/mcp",
  ],
];
function setup() {
  let [name, url, intro, consent, expect] = providers[selectedProvider],
    n = name.toLowerCase(),
    isX = n === "x",
    isExa = n === "exa";
  $("cli").hidden = isX;
  $("xroute").hidden = !isX;
  $("exaOptions").hidden = !isExa;
  if (isExa) {
    let b = $("bundle").selectedIndex;
    let spec =
      "web_search_exa,web_fetch_exa" +
      (b ? ",web_search_advanced_exa" : "") +
      (b === 2 ? ",agent_tools" : "");
    url += "?tools=" + spec + "&login";
    intro =
      "<p>" +
      [
        "Find pages and read URLs. This selection leaves out advanced search and Agent.",
        "Find and read pages, then use filters or targeted highlights when they help. Agent is excluded.",
        '<b>Starting an Agent run costs money.</b> This adds two tools to advanced search. One starts a research job and the other checks its progress or retrieves the result. <a href="#partners">Connect partners</a> are chosen per job and can add charges.',
      ][b] +
      "</p><p>" +
      intro +
      "</p>";
    expect =
      "Look for " +
      spec
        .replace("agent_tools", "agent_run,agent_run_status")
        .split(",")
        .map((v) => "<code>" + v + "</code>")
        .join(", ") +
      ".";
  }
  $("setupLabel").textContent = "Connect " + name;
  $("setupNote").textContent = isX ? "Read-only MCP and OAuth" : "Codex · OpenCode · Command Code";
  $("setupHint").textContent = isX
    ? "You’ll need an X developer account and a registered app."
    : "I recommend connecting your " + name + " account by signing in or using an API key. " +
      "These commands use a macOS or Linux shell.";
  $("access").innerHTML = intro;
  $("address").innerHTML = copy(url, "Copy server address", true);
  $("refs").innerHTML = link($(panelId(selectedProvider)).dataset.docs, name + " MCP documentation ↗");
  let [command, scope, signin, ref] = apps[$("app").selectedIndex];
  $("setup").innerHTML = isX
    ? ""
    : "<p>" +
      scope +
      "</p>" +
      copy(command.replace("NAME", n) + "'" + url + "'", "Copy command", true) +
      '<p class="small">' +
      link(ref, $("app").selectedOptions[0].text + " MCP instructions ↗") +
      "</p>";
  $("auth").innerHTML = isX ? "" : "<p>" + signin.replace("NAME", n) + " " + consent + "</p>";
  $("checks").innerHTML = copy(
    "Which " +
      name +
      " tools can you see in this chat? List their names and what each can do. Don’t run any tools or change settings.",
  );
  $("expect").innerHTML = expect;
}
$("bundle").onchange = $("app").onchange = setup;
function updateTabLinks() {
  for (const tab of providerTabs) {
    const id = tab.getAttribute("aria-controls");
    const i = providers.findIndex((_, index) => panelId(index) === id);
    tab.href = $("connect").open ? "#connect/" + i : "#" + id;
  }
}
// Synchronise links before a second click or keyboard navigation can change the hash.
$("connect")
  .querySelector("summary")
  .addEventListener("click", (event) => {
    event.preventDefault();
    $("connect").open = !$("connect").open;
    updateTabLinks();
    const target = $("connect").open ? "#connect/" + selectedProvider : "#" + panelId(selectedProvider);
    history.replaceState(null, "", target);
  });
function showProvider(key, part) {
  const connecting = key === "connect";
  if (connecting && /^[0-5]$/.test(part)) selectedProvider = Number(part);
  const requested = providers.findIndex((_, i) => panelId(i) === key);
  if (requested >= 0) selectedProvider = requested;
  const id = panelId(selectedProvider);
  for (const tab of providerTabs) {
    const active = tab.getAttribute("aria-controls") === id;
    tab.setAttribute("aria-selected", String(active));
    tab.tabIndex = active ? 0 : -1;
    $(tab.getAttribute("aria-controls")).hidden = !active;
  }
  $("connect").open = connecting;
  updateTabLinks();
  setup();
  return $("tab-" + providers[selectedProvider][0].toLowerCase());
}
$("providerTabs").addEventListener("keydown", (e) => {
  const i = providerTabs.indexOf(e.target);
  if (i < 0 || e.altKey || e.ctrlKey || e.metaKey) return;
  const n = providerTabs.length;
  const next = { ArrowLeft: (i + n - 1) % n, ArrowRight: (i + 1) % n, Home: 0, End: n - 1, " ": i };
  if (!Object.hasOwn(next, e.key)) return;
  e.preventDefault();
  providerTabs[next[e.key]].click();
});
const menu = $("contents");
document.addEventListener("click", (e) => {
  if (!menu.contains(e.target) || e.target.closest("a")) menu.open = false;
});
document.addEventListener("keydown", (e) => {
  if (e.key === "Escape" && menu.open) {
    menu.open = false;
    menu.querySelector("summary").focus();
  }
});
const pages = all("main>article"),
  features = all("[data-tools]");
function expand(tile) {
  for (const t of features) {
    t.setAttribute("aria-expanded", t === tile);
    $(t.id + "-panel").hidden = t !== tile;
  }
}
function choose(tile) {
  const selected = tile.getAttribute("aria-expanded") === "true";
  expand(selected ? null : tile);
  history.replaceState(null, "", selected ? "#discover" : "#" + tile.id);
  tile.focus({ preventScroll: true });
  const box = tile.getBoundingClientRect();
  if (box.top < 85 || box.bottom > innerHeight - (selected ? 0 : 220))
    tile.scrollIntoView({ block: "start" });
}
features.forEach((tile) => {
  const panel = $(tile.id + "-panel");
  const tools = tile.dataset.tools
    .split(",")
    .map((k) => link("#connect/" + k, providers[k][0] + " setup →"))
    .join(" ");
  const foot = document.createElement("div");
  foot.className = "discovery-actions";
  foot.innerHTML = tools + '<button type="button">Close ↑</button>';
  panel.append(foot);
  tile.onclick = foot.querySelector("button").onclick = () => choose(tile);
  panel.addEventListener("keydown", (e) => {
    if (e.key === "Escape") choose(tile);
  });
  const controls = panel.querySelector("[data-switch]");
  if (!controls) return;
  controls.setAttribute("role", "group");
  controls.setAttribute("aria-label", tile.querySelector("strong").textContent);
  const name = controls.dataset.switch;
  tabs(name, (i) => {
    for (const selector of ["[aria-live] > div", ".instructions > p"]) {
      panel.querySelectorAll(selector).forEach((child, j) => (child.hidden = i !== j));
    }
    if (name === "company")
      panel.querySelectorAll(".receipt > div").forEach((row, j) => row.classList.toggle("picked", i === j));
  });
});
expand(null);
function jump() {
  let [key, part] = location.hash.slice(1).split("/");
  const aliases = {
    "optional-skill": "skill",
    "quick-install": "skill",
    budget: "providers",
    start: "connect",
    "who-does-the-thinking": "thinking",
    "recorded-comparisons": "evidence",
    records: "evidence",
    "add-the-optional-research-skill": "skill",
  };
  if (Object.hasOwn(aliases, key)) key = aliases[key];
  let el = $(key) || $("home"),
    page = el.closest("article") || $("home");
  pages.forEach((p) => (p.hidden = p !== page));
  if (el.matches(".tile")) expand(el);
  if (key === "financial-check") {
    expand($("partners"));
    el.open = true;
    el = el.querySelector("summary");
  }
  if (page.id === "providers") {
    const tab = showProvider(key, part);
    document.title = tab.textContent + " · Provider guide · Separate Intelligence and Search";
    if (key === "providers" || key === "budget") window.scrollTo(0, 0);
    else $("providerTabs").scrollIntoView({ block: "start" });
    tab.focus({ preventScroll: true });
    return;
  }
  document.title =
    page.id === "home"
      ? "Keep your AI. Upgrade how it searches."
      : page.querySelector("h2").textContent.trim() + " · Separate Intelligence and Search";
  if (el === page || el.id === "main") window.scrollTo(0, 0);
  else el.scrollIntoView();
  if (location.hash) {
    if (!el.matches("summary,button")) el.tabIndex = -1;
    el.focus({ preventScroll: true });
  }
}
window.addEventListener("hashchange", jump);
document.addEventListener("click", (e) => {
  let a = e.target.closest('a[href^="#"]');
  // Return to the reader’s place when they use Back after leaving the story.
  const origin = a?.closest("#directory, #getting-started");
  if (origin && !e.metaKey && !e.ctrlKey && !e.shiftKey && !e.altKey) {
    history.replaceState(null, "", "#" + origin.id);
  }
  if (a && a.hash === location.hash) {
    e.preventDefault();
    jump();
  }
});
jump();
