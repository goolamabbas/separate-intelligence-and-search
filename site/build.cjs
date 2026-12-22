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
// A downloaded copy keeps the illustration, controls and all the reading paths.
const story = read("story.html")
  .replaceAll("@VERSION@", SKILL_VERSION)
  .replaceAll("@BASE@", base)
  .replace("/* @CSS@ */", () => read("story.css"))
  .replaceAll(
    "@IMAGE@",
    "data:image/webp;base64," + fs.readFileSync(path.join(root, "assets/brain-vs-eyes.webp"), "base64"),
  )
  .replace("/* @JS@ */", () => read("story.js"))
  .replace("/* @CONNECT@ */", () => JSON.stringify(setupGuide).replaceAll("<", "\\u003c"));
fs.writeFileSync(path.join(out, "index.html"), story);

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
  const target = (k) => (k.startsWith(git) ? k : up + "index.html#" + k);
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
