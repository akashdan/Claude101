// End-to-end smoke test of the built app in a phone-sized headless browser.
// Usage: node curriculum/tests/smoke.mjs [path/to/index.html]
import { chromium } from "playwright";
import path from "node:path";

const file = path.resolve(process.argv[2] || "curriculum/dist/index.html");
const browser = await chromium.launch();
const page = await browser.newPage({ viewport: { width: 390, height: 844 } });
const errors = [];
page.on("pageerror", (e) => errors.push(e.message));
page.on("console", (m) => m.type() === "error" && errors.push(m.text()));

const go = async (hash) => { await page.evaluate((h) => (location.hash = h), hash); await page.waitForTimeout(150); };
await page.goto("file://" + file);
// First run shows onboarding.
if (!(await page.$(".onb"))) errors.push("onboarding did not appear on first run");
await page.click(".goal[data-g='build']");
await page.click("#go");
await page.waitForTimeout(150);

const data = await page.evaluate(() => window.ACADEMY_DATA);
const routes = ["#/home", "#/learn", "#/practice", "#/progress", "#/more", "#/glossary", "#/search", "#/bookmarks"];
for (const t of data.tracks) routes.push(`#/track/${t.id}`, `#/exam/${t.id}`);
routes.push("#/labs");
const labs = await page.evaluate(() => (window.CAIRN_LABS || []).map((l) => l.id));
if (labs.length < 9) errors.push(`expected 9+ labs, found ${labs.length}`);
for (const id of labs) routes.push(`#/lab/${id}`);
for (const c of data.courses) routes.push(`#/course/${c.id}`, ...c.lessons.map((l) => `#/lesson/${c.id}/${l.id}`));
for (const r of routes) {
  await go(r);
  if (r.startsWith("#/lab/") && (await page.$(".empty"))) errors.push(`lab failed to render: ${r}`);
}

// Interact with every lab: click its first option/toggle/segment button.
for (const id of labs) {
  await go(`#/lab/${id}`);
  for (const sel of ["#labroot .opt", "#labroot input[type=checkbox]", "#labroot .seg button:last-child", "#labroot .trow.pick:not([disabled])"]) {
    const el = await page.$(sel);
    if (el) { await el.click(); await page.waitForTimeout(60); }
  }
}

// Complete the prompt-builder lab and confirm it records progress.
await go("#/lab/prompt-builder");
for (let k = 1; k <= 7; k++) {
  await page.click(`#labroot .lab-toggles .toggle:nth-child(${k}) input`);
  await page.waitForTimeout(40);
}

// Complete a lesson, answer a full course quiz, review flashcards.
const c = data.courses[0];
await go(`#/lesson/${c.id}/${c.lessons[0].id}`);
await page.click("#complete");
await go(`#/quiz/${c.id}`);
for (let i = 0; i < c.quiz.length; i++) {
  await page.click(".opt");
  await page.click("#nx");
}
const result = await page.textContent("main");
if (!/%/.test(result)) errors.push("quiz result screen did not render");
await go("#/flash/all");
await page.click("#fc");
await page.click("[data-r='1']");

// Timed mock exam starts with a countdown.
const timed = data.tracks.find((t) => t.examSize);
if (timed) {
  await go(`#/exam/${timed.id}`);
  await page.click("#mock");
  await page.waitForTimeout(1200);
  const timer = await page.textContent("#tm");
  if (!/\d+:\d\d/.test(timer || "")) errors.push("mock exam timer missing");
}

const state = await page.evaluate(() => JSON.parse(localStorage.getItem("cairn_v1") || "{}"));
if (!state.xp) errors.push("progress was not saved");
if (!state.labs || !state.labs["prompt-builder"]) errors.push("lab completion was not recorded");

await browser.close();
console.log(`Visited ${routes.length} screens.`);
if (errors.length) { console.error("Smoke test failed:\n" + errors.join("\n")); process.exit(1); }
console.log("Smoke test passed.");
