// check.mjs — opens every page in headless Chromium and reports:
//   console errors, page errors, failed requests, missing resources,
//   horizontal overflow at 360 px and 1440 px,
//   quiz question count, figure count, interactive-element count.
import puppeteer from "puppeteer-core";
import fs from "fs";
import path from "path";

const ROOT = process.argv[2] || "/scratch/work/site";
const EXE = process.env.CHROME || "/usr/bin/chromium";

const pages = ["index.html", "glossary.html", "sources.html", "reading-order.html"];
for (const f of fs.readdirSync(path.join(ROOT, "modules")).sort()) {
  if (f.endsWith(".html")) pages.push("modules/" + f);
}

const browser = await puppeteer.launch({
  executablePath: EXE,
  args: ["--no-sandbox", "--disable-dev-shm-usage", "--allow-file-access-from-files"],
});
const results = [];
for (const p of pages) {
  const page = await browser.newPage();
  const consoleErrors = [], pageErrors = [], failed = [];
  page.on("console", (m) => {
    if (m.type() === "error") consoleErrors.push(m.text());
  });
  page.on("pageerror", (e) => pageErrors.push(String(e)));
  page.on("requestfailed", (r) => failed.push(r.url() + " :: " + (r.failure() || {}).errorText));
  page.on("response", (r) => {
    if (r.status() >= 400) failed.push(r.url() + " :: HTTP " + r.status());
  });
  await page.setViewport({ width: 1440, height: 900 });
  await page.goto("file://" + path.join(ROOT, p), { waitUntil: "load" });
  await new Promise((r) => setTimeout(r, 120));
  const wide = await page.evaluate(() => ({
    sw: document.documentElement.scrollWidth,
    iw: window.innerWidth,
  }));
  await page.setViewport({ width: 360, height: 780 });
  await new Promise((r) => setTimeout(r, 120));
  const narrow = await page.evaluate(() => ({
    sw: document.documentElement.scrollWidth,
    iw: window.innerWidth,
  }));
  const stats = await page.evaluate(() => ({
    quizzes: document.querySelectorAll(".quiz .q").length,
    figures: document.querySelectorAll("figure img, figure svg").length,
    interactives: document.querySelectorAll(".stepper, .widget").length,
    quizUnbuilt: document.querySelectorAll('.quiz[data-built="1"]').length,
    cites: document.querySelectorAll(".cites li").length,
    h1: (document.querySelector("h1") || {}).textContent || "",
  }));
  results.push({ p, consoleErrors, pageErrors, failed, wide, narrow, stats });
  await page.close();
}
await browser.close();

let bad = 0;
console.log("page".padEnd(42), "360sw", "1440sw", "quiz", "fig", "int", "cite", "errs");
for (const r of results) {
  const overflow360 = r.narrow.sw > r.narrow.iw + 1;
  const overflow1440 = r.wide.sw > r.wide.iw + 1;
  const errs = r.consoleErrors.length + r.pageErrors.length + r.failed.length;
  const isModule = r.p.startsWith("modules/");
  const problems = [];
  if (overflow360) problems.push("HSCROLL-360(" + r.narrow.sw + ">" + r.narrow.iw + ")");
  if (overflow1440) problems.push("HSCROLL-1440");
  if (errs) problems.push("ERRS");
  if (isModule) {
    if (r.stats.quizzes < 5) problems.push("QUIZ<5(" + r.stats.quizzes + ")");
    if (r.stats.figures < 1) problems.push("NO-FIG");
    if (r.stats.interactives < 1) problems.push("NO-INTERACTIVE");
    if (r.stats.cites < 1) problems.push("NO-CITE");
  }
  if (problems.length) bad++;
  console.log(
    r.p.padEnd(42),
    String(r.narrow.sw).padEnd(6),
    String(r.wide.sw).padEnd(6),
    String(r.stats.quizzes).padEnd(4),
    String(r.stats.figures).padEnd(3),
    String(r.stats.interactives).padEnd(3),
    String(r.stats.cites).padEnd(4),
    errs,
    problems.length ? "  <<< " + problems.join(" ") : ""
  );
  if (errs) {
    console.log("   console:", r.consoleErrors.slice(0, 5));
    console.log("   pageerr:", r.pageErrors.slice(0, 5));
    console.log("   failed :", r.failed.slice(0, 5));
  }
}
console.log(bad === 0 ? "\nALL PAGES OK" : `\n${bad} page(s) with problems`);
