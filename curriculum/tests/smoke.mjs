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

const data = await page.evaluate(() => window.ACADEMY_DATA);
const routes = ["#/home", "#/learn", "#/practice", "#/progress", "#/more", "#/glossary", "#/search", "#/bookmarks"];
for (const t of data.tracks) routes.push(`#/track/${t.id}`, `#/exam/${t.id}`);
for (const c of data.courses) routes.push(`#/course/${c.id}`, ...c.lessons.map((l) => `#/lesson/${c.id}/${l.id}`));
for (const r of routes) await go(r);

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

const state = await page.evaluate(() => JSON.parse(localStorage.getItem("claude_academy_v1") || "{}"));
if (!state.xp) errors.push("progress was not saved");

await browser.close();
console.log(`Visited ${routes.length} screens.`);
if (errors.length) { console.error("Smoke test failed:\n" + errors.join("\n")); process.exit(1); }
console.log("Smoke test passed.");
