// interact.mjs — functional smoke test: build every widget and stepper, click
// through each stepper to the end, answer one quiz question per module, and
// collect any error that appears while doing it.
import puppeteer from "puppeteer-core";
import fs from "fs";
import path from "path";

const ROOT = process.argv[2] || "/scratch/work/site";
const EXE = process.env.CHROME || "/usr/local/bin/chromium";
const pages = fs.readdirSync(path.join(ROOT, "modules")).filter((f) => f.endsWith(".html")).sort();

const browser = await puppeteer.launch({
  executablePath: EXE,
  args: ["--no-sandbox", "--disable-dev-shm-usage", "--allow-file-access-from-files"],
});
let bad = 0;
for (const p of pages) {
  const page = await browser.newPage();
  const errors = [];
  page.on("console", (m) => m.type() === "error" && errors.push(m.text()));
  page.on("pageerror", (e) => errors.push(String(e)));
  await page.goto("file://" + path.join(ROOT, "modules", p), { waitUntil: "load" });
  await new Promise((r) => setTimeout(r, 100));

  const built = await page.evaluate(() => ({
    widgets: document.querySelectorAll(".widget").length,
    widgetsBuilt: document.querySelectorAll('.widget[data-built="1"]').length,
    widgetOutputs: Array.from(document.querySelectorAll(".widget .out")).map((n) => (n.textContent || "").trim().length),
    steppers: document.querySelectorAll(".stepper").length,
    stepperStatus: Array.from(document.querySelectorAll(".stepper-status")).map((n) => n.textContent),
    quizBuilt: document.querySelectorAll('.quiz[data-built="1"]').length,
    quizQ: document.querySelectorAll(".quiz .q").length,
  }));

  // click the first button of any widget whose output starts empty, then re-measure
  await page.evaluate(() => {
    document.querySelectorAll(".widget").forEach((w) => {
      const out = w.querySelector(".out");
      if (out && !(out.textContent || "").trim()) {
        const b = w.querySelector("button");
        if (b) b.click();
      }
    });
  });
  const filled = await page.evaluate(() =>
    Array.from(document.querySelectorAll(".widget .out")).map((n) => (n.textContent || "").trim().length)
  );

  // click every stepper to its last step, then back to the first
  const stepperCount = built.steppers;
  for (let i = 0; i < stepperCount; i++) {
    await page.evaluate((idx) => {
      const s = document.querySelectorAll(".stepper")[idx];
      const next = s.querySelector("[data-next]");
      let guard = 0;
      while (next && !next.disabled && guard++ < 40) next.click();
    }, i);
    await page.evaluate((idx) => {
      const s = document.querySelectorAll(".stepper")[idx];
      const prev = s.querySelector("[data-prev]");
      let guard = 0;
      while (prev && !prev.disabled && guard++ < 40) prev.click();
    }, i);
  }

  // answer the first question of the quiz (wrong answer path, then check feedback)
  await page.evaluate(() => {
    const first = document.querySelector(".quiz .q");
    if (first) {
      const inputs = first.querySelectorAll("input");
      if (inputs.length) {
        inputs[inputs.length - 1].click();
        inputs[0].click();
      }
    }
  });
  const feedback = await page.evaluate(() => {
    const f = document.querySelector(".quiz .feedback");
    return f ? { cls: f.className, len: (f.textContent || "").length } : null;
  });

  const problems = [];
  if (built.widgets !== built.widgetsBuilt) problems.push("widget not built");
  if (filled.some((n) => n === 0)) problems.push("empty widget output after click");
  if (built.quizBuilt < 1) problems.push("quiz not built");
  if (built.quizQ < 5) problems.push("quiz <5");
  if (!feedback || feedback.len < 20 || !/correct|wrong/.test(feedback.cls)) problems.push("no quiz feedback");
  if (errors.length) problems.push("errors: " + errors.slice(0, 2).join(" | "));
  if (problems.length) bad++;
  console.log(
    p.padEnd(38),
    "widgets", built.widgetsBuilt + "/" + built.widgets,
    "steppers", built.steppers,
    "quiz", built.quizQ,
    "feedback", feedback ? feedback.cls.split(" ")[1] : "none",
    problems.length ? " <<< " + problems.join("; ") : " OK"
  );
  await page.close();
}
await browser.close();
console.log(bad === 0 ? "\nALL INTERACTIONS OK" : `\n${bad} page(s) with interaction problems`);
