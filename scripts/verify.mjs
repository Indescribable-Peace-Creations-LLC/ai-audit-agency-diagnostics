import { chromium } from "playwright";
import { mkdir } from "node:fs/promises";

const base = process.env.BASE_URL || "http://127.0.0.1:4173";
const routes = [
  "/",
  "/early-learning-academy",
  "/firgrove-vet",
  "/puyallup-valley-pt",
  "/graham-family-dental",
  "/kellys-creature-comforts",
  "/grant-spangle-pt",
  "/basic-steps-learning",
  "/luck-dental-center",
  "/westside-dental",
];
const viewports = [
  { name: "desktop", width: 1280, height: 800 },
  { name: "mobile", width: 390, height: 844 },
];

const artifactDir = "/opt/cursor/artifacts";
await mkdir(artifactDir, { recursive: true });

const browser = await chromium.launch({ headless: true });
const failures = [];

for (const viewport of viewports) {
  const context = await browser.newContext({
    viewport: { width: viewport.width, height: viewport.height },
  });
  const page = await context.newPage();
  const consoleErrors = [];
  const failedRequests = [];

  page.on("console", (msg) => {
    if (msg.type() === "error") consoleErrors.push(`${page.url()} ${msg.text()}`);
  });
  page.on("pageerror", (error) => {
    consoleErrors.push(`${page.url()} ${error.message}`);
  });
  page.on("requestfailed", (request) => {
    failedRequests.push(`${request.url()} ${request.failure()?.errorText || "failed"}`);
  });
  page.on("response", (response) => {
    if (response.status() >= 400) {
      failedRequests.push(`${response.url()} HTTP ${response.status()}`);
    }
  });

  for (const route of routes) {
    consoleErrors.length = 0;
    failedRequests.length = 0;
    const response = await page.goto(`${base}${route}`, { waitUntil: "networkidle" });
    const status = response?.status() ?? 0;
    const overflow = await page.evaluate(() => {
      const doc = document.documentElement;
      return {
        scrollWidth: doc.scrollWidth,
        clientWidth: doc.clientWidth,
        bodyScrollWidth: document.body.scrollWidth,
      };
    });
    const title = await page.title();
    const h1 = await page.locator("h1").first().textContent();
    const hasLeadDirectory =
      route === "/"
        ? await page.locator("a[href='/early-learning-academy']").count()
        : 0;

    if (status !== 200) failures.push(`${viewport.name} ${route} status ${status}`);
    if (consoleErrors.length) failures.push(`${viewport.name} ${route} console: ${consoleErrors.join(" | ")}`);
    if (failedRequests.length) failures.push(`${viewport.name} ${route} network: ${failedRequests.join(" | ")}`);
    if (overflow.scrollWidth > overflow.clientWidth + 1 || overflow.bodyScrollWidth > overflow.clientWidth + 1) {
      failures.push(
        `${viewport.name} ${route} overflow scroll=${overflow.scrollWidth} body=${overflow.bodyScrollWidth} client=${overflow.clientWidth}`,
      );
    }
    if (!h1) failures.push(`${viewport.name} ${route} missing h1`);
    if (hasLeadDirectory) failures.push("homepage lists a lead route");

    if (route !== "/") {
      const observed = await page.getByRole("heading", { name: "What we observed on your public pages" }).count();
      const boundary = await page.getByRole("heading", { name: "Admin-only data boundary" }).count();
      const feedback = await page.getByRole("link", { name: "Open feedback email" }).count();
      const printBtn = await page.getByRole("button", { name: "Print / Save as PDF" }).count();
      if (!observed || !boundary || !feedback || !printBtn) {
        failures.push(`${viewport.name} ${route} missing required sections`);
      }
    }

    const slug = route === "/" ? "home" : route.slice(1);
    if (viewport.name === "desktop" && (route === "/" || route === "/early-learning-academy" || route === "/luck-dental-center")) {
      await page.screenshot({
        path: `${artifactDir}/${slug}_desktop.png`,
        fullPage: true,
      });
    }
    if (viewport.name === "mobile" && (route === "/" || route === "/early-learning-academy")) {
      await page.screenshot({
        path: `${artifactDir}/${slug}_mobile.png`,
        fullPage: true,
      });
    }

    console.log(
      `${viewport.name} ${route} status=${status} title=${title} h1=${h1?.trim()} overflow=${overflow.scrollWidth}/${overflow.clientWidth}`,
    );
  }

  if (viewport.name === "desktop") {
    await page.goto(`${base}/early-learning-academy`, { waitUntil: "networkidle" });
    await page.getByLabel("Enrollment steps and the current special, in director-approved wording").check();
    await page.getByLabel("Anything you want added or changed").fill("Please include tour times.");
    const href = await page.getByRole("link", { name: "Open feedback email" }).getAttribute("href");
    if (!href?.startsWith("mailto:ceo@indescribablepeacecreations.com?")) {
      failures.push("feedback mailto missing");
    }
    if (!href?.includes("Please+include+tour+times.") && !href?.includes("Please%20include%20tour%20times.")) {
      failures.push(`feedback mailto body missing notes: ${href}`);
    }
    await page.screenshot({
      path: `${artifactDir}/early_learning_feedback_desktop.png`,
      fullPage: false,
    });
  }

  await context.close();
}

await browser.close();

if (failures.length) {
  console.error("FAILURES:");
  for (const failure of failures) console.error(`- ${failure}`);
  process.exit(1);
}

console.log("All routes passed.");
