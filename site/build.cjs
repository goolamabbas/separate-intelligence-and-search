const fs = require("node:fs");
const path = require("node:path");
const { SKILL_VERSION } = require("./home-data.cjs");
const root = path.join(__dirname, "..");
const out = path.join(root, "_site");
const base = "https://goolamabbas.github.io/separate-intelligence-and-search/";
const git = "https://github.com/goolamabbas/separate-intelligence-and-search/";
const read = (name) => fs.readFileSync(path.join(__dirname, name), "utf8");
fs.rmSync(out, { recursive: true, force: true });
fs.cpSync(path.join(root, "assets"), path.join(out, "assets"), { recursive: true });
fs.writeFileSync(path.join(out, ".nojekyll"), "");
const setupGuide = fs.readFileSync(path.join(root, "connect.md"), "utf8");
fs.writeFileSync(path.join(out, "connect.md"), setupGuide);
// The order of these names is part of the old #connect/0 … #connect/5 contract.
const providers = ["exa", "keenable", "parallel", "octen", "perplexity", "x"];
const descriptions = {
  index: "Choose the sources your AI assistant can reach. Explore six providers, connect one and decide who does the thinking.",
  skill: "See how Codex chose two search services for one question. Try the optional multi-provider-research skill.",
  connect: "Explore what six search services can do, then ask your assistant to connect one or follow the setup instructions yourself.",
  exa: "Explore library lending rules, specialist databases and earlier versions of web pages with Exa.",
  keenable: "Check insurance exclusions, older information and museum visits with Keenable.",
  octen: "Find presentation slides, compare photographs and check original filings with Octen.",
  parallel: "Look inside a camera bag, compare airfares and check original research with Parallel.",
  perplexity: "Check whether you can reuse a museum image and compare two ways to plan an evening in Singapore with Perplexity.",
  x: "Find original posts on X, follow replies and check when a conversation started.",
};
const evidence = git + "tree/main/evidence/six-discoveries-2026-12-20";
const bookmarks = {
  home: "#main", lenses: "#main", librarian: "#purpose", portable: "#podcast",
  takeaway: "#discover", providers: "#discover", budget: "#discover",
  "who-does-the-thinking": "#museums", "recorded-comparisons": evidence,
  evidence, records: evidence, posts: "x.html#launch", past: "skill.html#python",
  wide: evidence + "/03-search-fanout", passage: evidence + "/04-dynamic-highlights",
  research: "perplexity.html#friday", partners: "exa.html#figures",
  "financial-check": "exa.html#figures", baggage: "keenable.html#bags",
  start: "connect.html", connect: "connect.html", skill: "skill.html",
  "quick-install": "skill.html#install", "add-the-optional-research-skill": "skill.html",
};
providers.forEach((name, i) => {
  bookmarks["source-" + name] = name + ".html";
  bookmarks["connect/" + i] = "connect.html#" + name;
});
const guide = name => read("guide/" + name);
const setupRoutes = {
  exa: "?try=guitar#exa",
  keenable: "?try=bags#keenable",
  octen: "?try=slides#octen",
  parallel: "?try=pictures#parallel",
  perplexity: "?try=hokusai#perplexity",
  x: "?try=dhh#x",
};
const layout = guide("layout.html");
const head = guide("head.html");
for (const asset of ["reader.js", "style.css", "provider.css", "museum.css", "perplexity.css", "field.css", "field.js", "questions.css", "choose.css", "choose.js"]) {
  fs.copyFileSync(path.join(__dirname, "guide", asset), path.join(out, asset));
}
fs.cpSync(path.join(__dirname, "guide/media"), out, { recursive: true });
for (const [name, description] of Object.entries(descriptions)) {
  const provider = providers.includes(name);
  const title = provider ? "What can I do with " + (name === "x" ? "X" : name[0].toUpperCase()+name.slice(1)) + "?"
    : {index: "Keep your AI. Upgrade how it searches.", skill: "Optional research skill", connect: "Connect a provider"}[name];
  const file = name + ".html";
  const extra = name === "skill" || name === "connect" ? guide(name + ".extra.html") : "";
  const legacy = name === "index" ? `<script>
    const bookmarks = ${JSON.stringify(bookmarks)};
    function openBookmark() {
      const key = location.hash.slice(1);
      if (Object.hasOwn(bookmarks, key)) location.replace(bookmarks[key]);
    }
    window.addEventListener("hashchange", openBookmark);
    openBookmark();
  </script>` : "";
  const styles = provider ? ["provider"] : [];
  if (name === "index") styles.push("museum");
  if (name === "perplexity") styles.push("perplexity");
  styles.push("field");
  if (provider) styles.push("questions");
  if (name === "connect") styles.push("choose");
  const html = head.replaceAll("@TITLE@", title).replaceAll("@DESCRIPTION@", description)
    .replaceAll("@URL@", name === "index" ? base : base + file).replaceAll("@BASE@", base)
    .replace("@PROVIDER_CSS@", styles.map(sheet => `<link rel="stylesheet" href="${sheet}.css">`).join("\n  "))
    + "</head><body>" + layout.replace("@DEFAULT@", setupRoutes[name] || "")
      .replace("@CONTENT@", () => guide(file)).replace("@EXTRA@", () => extra + legacy)
      .replaceAll("@VERSION@", SKILL_VERSION)
      .replace("@CONNECT@", () => JSON.stringify(setupGuide).replaceAll("<", "\\u003c"))
    + "</body></html>";
  fs.writeFileSync(path.join(out, file), html);
}

// Keep old bookmarks usable. Only fixed destinations may leave this site.
const budget = "run-a-deep-multi-source-investigation-with-a-budget-check";
const ultra = "when-agent-ultra-is-worth-it";
const routes = {
  "": [
    "home",
    {
      "who-does-the-thinking": "thinking",
      "recorded-comparisons": git + "blob/main/README.md#research-records",
      "what-if-you-have-30-workshop-rooms": "research",
      "add-the-optional-research-skill": "skill",
      "optional-skill": "skill",
      "quick-install": "skill",
      start: "connect",
      budget: "providers",
      librarian: "librarian",
    },
  ],
  "connecting-providers": [
    "connect",
    {
      "keenable-connection-readiness": "connect/1",
      "parallel-connection-readiness": "connect/2",
      "octen-setup": "connect/3",
      "claude-code-connect-directly-to-exa": "connect/0",
    },
  ],
  "choosing-providers": ["providers", { [ultra]: git + "blob/main/docs/choosing-providers.md#" + ultra }],
  costs: ["providers"],
  "research-prompts": ["home", { [budget]: git + "blob/main/docs/research-prompts.md#" + budget }],
  "clean-energy-case-study": [git + "blob/main/docs/clean-energy-case-study.md"],
  "india-saas-case-study": [git + "tree/main/evidence/india-saas-benchmark"],
  "tinyfish-beginner": [git + "tree/main/archive/tinyfish-beginner"],
  "exa-ultra-case-study": [git + "tree/main/archive/exa-ultra-case-study"],
};
for (const [slug, [defaultKey, keys = {}]] of Object.entries(routes)) {
  const dir = path.join(out, "guide", slug);
  fs.mkdirSync(dir, { recursive: true });
  const up = slug ? "../../" : "../";
  const target = (k) => {
    const dest = bookmarks[k] || "#" + k;
    if (k.startsWith(git)) return k;
    if (dest.startsWith(git)) return dest;
    return up + (dest.startsWith("#") ? "index.html" : "") + dest;
  };
  if (["choosing-providers", "costs", "connecting-providers"].includes(slug)) {
    ["exa", "keenable", "parallel", "octen", "perplexity", "x"].forEach((name, i) => {
      keys[name] = slug === "connecting-providers" ? "connect/" + i : "source-" + name;
    });
  }
  const links = Object.fromEntries(Object.entries(keys).map(([k, v]) => [k, target(v)]));
  fs.writeFileSync(
    path.join(dir, "index.html"),
    `<!doctype html><html lang="en">
  <meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
  <meta name="robots" content="noindex"><link rel="canonical" href="${base}">
  <title>Separate Intelligence and Search</title>
  <p><a href="${target(defaultKey)}">Continue to the updated guide or archived material</a></p>
  <script>
  const routes=${JSON.stringify(links)};
  const key=location.hash.slice(1);
  const destination=Object.hasOwn(routes,key)?routes[key]:document.querySelector('a').getAttribute('href');
  location.replace(location.protocol==='file:'?destination:destination.replace('index.html#','#'));
  </script></html>`,
  );
}
