# Building Separate Intelligence and Search

From the repository root with Node 22, run `npm ci --ignore-scripts`, `npm run build` and `npm run check`. Open `_site/index.html` for the complete offline guide. GitHub Pages deploys the contents of `_site/`.

- Edit the narrative, navigation, provider profiles and sources in `story.html`.
- Edit the interactions, connection options and fragment routing in `story.js`. Keep the provider indices stable because existing setup links use them.
- Edit the layout in `story.css`. The builder embeds the same original WebP in the opening and the lens.
- Update `SKILL_VERSION` in `home-data.cjs` alongside the version references checked by the site verifier.
- Set the footer’s “Last updated” date and its `datetime` attribute to the publication date of each substantive guide revision. Leave that date alone for skill badge updates. Keep original experiment dates and change a price or capability check date only when you verify that information again.
- Keep older shared links working via the fixed routes in `build.cjs`. The previous page templates and Markdown references are outside the current build.

Before release, inspect desktop and phone layouts, including both travel scenarios, the six discoveries, connection choices, copy controls, installation scopes and sources. Check the social card whenever the opening changes.
