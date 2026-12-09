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
if (labs.length < 18) errors.push(`expected 18 labs, found ${labs.length}`);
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
let wrongSeen = 0;
for (let i = 0; i < c.quiz.length; i++) {
  await page.click(".opt:last-child");
  if (await page.$(".opt.wrong")) {
    wrongSeen++;
    if (!(await page.$(".opt.wrong .why"))) errors.push("wrong option shows no explanation");
  }
  await page.click("#nx");
}
if (!wrongSeen) console.log("note: no wrong answers picked; option notes not exercised by this run");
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

// Practice workbenches: the valid example passes, each first challenge fails.
for (const id of labs.filter((l) => l.startsWith("wb-"))) {
  await go(`#/lab/${id}`);
  await page.click("#labroot #run");
  if (await page.$("#labroot .wb.e")) errors.push(`${id}: valid example reported errors`);
  await page.click("#labroot #ch button[data-c='0']");
  await page.click("#labroot #run");
  if (!(await page.$("#labroot .wb.e"))) errors.push(`${id}: challenge #1 reported no errors`);
}

// Customer simulation: play every decision to a debrief.
await go("#/lab/sim-claims");
for (let k = 0; k < 12 && !(await page.$("#labroot .lab-result")); k++) {
  await page.click("#labroot .lab-opts .opt");
  await page.click("#labroot #nx");
}
if (!(await page.$("#labroot .debrief"))) errors.push("customer simulation did not reach a debrief");

// Adaptive study plan and weak-spot drill.
const target = new Date(Date.now() + 21 * 864e5).toISOString().slice(0, 10);
await go("#/plan");
await page.selectOption("#pt", "dev-cert");
await page.fill("#pd", target);
await page.click("#pm button[data-v='45']");
await page.click("#ps");
await page.waitForTimeout(150);
const tasks = await page.$$(".task");
if (tasks.length < 3) errors.push(`study plan shows ${tasks.length} tasks`);
if (!/days to go/.test(await page.textContent("main"))) errors.push("study plan countdown missing");
await go("#/drill/dev-cert/5");
for (let i = 0; i < 5; i++) { await page.click(".opt"); await page.click("#nx"); }
await go("#/home");
if (!(await page.$(".plan-card"))) errors.push("plan card missing on Home");

// Predictive back hooks and the large-screen navigation rail.
await page.evaluate(() => window.cairnBack.progress(0.5, true));
if (!(await page.evaluate(() => document.documentElement.classList.contains("pb")))) errors.push("predictive back progress not applied");
await page.evaluate(() => window.cairnBack.cancel());
await page.evaluate(() => window.cairnInsets(24, 0, 16, 0));
await page.setViewportSize({ width: 1024, height: 768 });
const navW = await page.evaluate(() => document.getElementById("nav").getBoundingClientRect().width);
if (navW > 120) errors.push(`navigation rail not used on a wide screen (width ${navW})`);

const state = await page.evaluate(() => JSON.parse(localStorage.getItem("cairn_v1") || "{}"));
if (!state.qs || Object.keys(state.qs).length < 5) errors.push("per-question stats were not recorded");
if (!state.plan || state.plan.track !== "dev-cert") errors.push("study plan was not saved");
const today = await page.evaluate(() => { const d = new Date(); return d.getFullYear() + "-" + String(d.getMonth() + 1).padStart(2, "0") + "-" + String(d.getDate()).padStart(2, "0"); });
if (!(state.planDone && state.planDone[today] && state.planDone[today].drill)) errors.push("drill completion not recorded in the plan");
if (!state.xp) errors.push("progress was not saved");
if (!state.labs || !state.labs["prompt-builder"]) errors.push("lab completion was not recorded");

await browser.close();
console.log(`Visited ${routes.length} screens.`);
if (errors.length) { console.error("Smoke test failed:\n" + errors.join("\n")); process.exit(1); }
console.log("Smoke test passed.");
