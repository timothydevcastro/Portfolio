---
name: verify
description: Check a change to this portfolio in hidden Chrome and Safari's engine, on desktop and phone sizes, and measure how fast the homepage loads. Use after any change to the site's HTML, CSS, JS, images or build, and before any push to main.
---

Run everything from the project root. Nothing here opens a window. Never replace these checks with a visible browser window.

1. Build: `npm run build`. If it fails, stop and report the error.
2. Behaviour: `node .claude/skills/verify/check.mjs`. It covers the intro, portrait, all screens, project links and popups, and scrolling. Add `--scroll` for scrolling only.
3. Speed: `node .claude/skills/verify/speed.mjs x 5`. Run it alone, never beside another check. The portrait must appear in under 2000 ms on the simulated phone, and the turn should last about 1600 ms.
4. Look at the screenshots of every screen you changed. The folder is printed by step 2. Passing checks do not prove that it looks right.
5. Try to break the change itself: a direct link, going back, a narrow window, reduced motion.

Give a web address instead of `x` to test the live site.

Report what ran, what failed and what was not covered. These checks do not cover a real phone, a real trackpad, the Safari app itself or Firefox.

First use on a new computer: `npm install` in this folder, then `npx playwright-core install webkit`. Chrome must be installed.
