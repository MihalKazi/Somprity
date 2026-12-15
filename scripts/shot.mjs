import { chromium } from "playwright-core";
const [,, url = "http://localhost:3210/", out = "D:/Websites/somprity/.impeccable/review"] = process.argv;
const browser = await chromium.launch({ executablePath: "C:/Program Files/Google/Chrome/Application/chrome.exe" });
const errors = [];
for (const [name, opts] of [["desktop", { viewport: { width: 1440, height: 900 } }], ["mobile", { viewport: { width: 390, height: 844 }, deviceScaleFactor: 2, isMobile: true, hasTouch: true }]]) {
  const page = await browser.newPage(opts);
  page.on("console", (m) => m.type() === "error" && errors.push(`${name}: ${m.text()}`));
  page.on("pageerror", (e) => errors.push(`${name}: ${e.message}`));
  await page.goto(url, { waitUntil: "networkidle" });
  await page.waitForTimeout(3500);
  const info = await page.evaluate(() => ({ sw: document.documentElement.scrollWidth, cw: document.documentElement.clientWidth, pins: document.querySelectorAll(".ink-map g[role=button]").length, thread: !!document.querySelector("svg.pointer-events-none path") }));
  console.log(name, JSON.stringify(info));
  await page.screenshot({ path: `${out}/${name}-top.png` });
  // scroll through so scroll-driven reveals settle, then full page
  await page.evaluate(async () => { for (let y = 0; y < document.body.scrollHeight; y += 500) { window.scrollTo(0, y); await new Promise(r => setTimeout(r, 60)); } window.scrollTo(0, 0); });
  await page.waitForTimeout(800);
  await page.screenshot({ path: `${out}/${name}.png`, fullPage: true });
  await page.close();
}
console.log("errors:", errors.slice(0, 10));
await browser.close();
