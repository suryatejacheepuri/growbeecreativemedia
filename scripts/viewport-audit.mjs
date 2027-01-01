import { chromium } from "playwright";

const pages = [
  ["home", "/"],
  ["about", "/about"],
  ["services", "/services"],
  ["portfolio", "/portfolio"],
  ["contact", "/contact"],
  ["rayudu", "/portfolio/rayudu-gari-military-hotel"],
];

const widths = [320, 375, 768, 1024, 1440, 1920];

const browser = await chromium.launch();
const issues = [];

for (const [slug, path] of pages) {
  for (const width of widths) {
  const page = await browser.newPage({ viewport: { width, height: 900 } });
    await page.goto(`http://localhost:3000${path}`, { waitUntil: "networkidle" });
    const overflow = await page.evaluate(() => {
      const doc = document.documentElement;
      return doc.scrollWidth > doc.clientWidth + 1;
    });
    if (overflow) {
      issues.push({ slug, width, path });
    }
    await page.close();
  }
}

await browser.close();
console.log(JSON.stringify({ issues, tested: pages.length * widths.length }, null, 2));