// Builds public/files/Resume_PetarK.pdf from cv/resume.md + cv/style.css.
// Usage: npm run cv
// Markdown is converted to HTML in memory only, then printed to PDF by Edge/Chrome.
import { readFile } from "node:fs/promises";
import { fileURLToPath } from "node:url";
import { marked } from "marked";
import { chromium } from "playwright-core";

const root = (p) => fileURLToPath(new URL(`../${p}`, import.meta.url));
const OUTPUT = root("public/files/Resume_PetarK.pdf");

const md = await readFile(root("cv/resume.md"), "utf8");
const css = await readFile(root("cv/style.css"), "utf8");

const body = marked.parse(md);

const html = `<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8" />
<title>Petar Komordžić — CV</title>
<style>${css}</style>
</head>
<body>${body}</body>
</html>`;

// Use an installed Edge/Chrome so no browser download is needed.
async function launch() {
  for (const channel of ["msedge", "chrome"]) {
    try {
      return await chromium.launch({ channel });
    } catch {
      // try the next one
    }
  }
  throw new Error("No Microsoft Edge or Google Chrome found to render the PDF.");
}

const browser = await launch();
try {
  const page = await browser.newPage();
  await page.setContent(html);
  await page.pdf({ path: OUTPUT, format: "A4", printBackground: true, preferCSSPageSize: true });
  console.log(`CV written to ${OUTPUT}`);
} finally {
  await browser.close();
}
