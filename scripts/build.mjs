import { mkdir, readFile, writeFile, cp } from "node:fs/promises";
import { resolve, join } from "node:path";
import { pathToFileURL } from "node:url";
import { chromium } from "playwright";
import { PDFDocument, PDFName } from "pdf-lib";
import { readCV, escape, sourceURL } from "./source.mjs";
import { render } from "./render.mjs";

const rawURL = "https://raw.githubusercontent.com/DanlexSV/Resume/main/CV.md";

async function documentPDF(page, cv) {
  const data = await page.pdf({ tagged: true, outline: true, printBackground: true, preferCSSPageSize: true });
  const doc = await PDFDocument.load(data, { updateMetadata: false });
  const title = await page.title();
  doc.setTitle(title);
  doc.setAuthor(cv.profile.name);
  doc.setCreator("DanlexSV/Resume");
  doc.setSubject(rawURL + " · SHA-256 " + cv.hash);
  doc.setKeywords(cv.skills.flatMap(group => group.list));
  const xml = `<x:xmpmeta xmlns:x="adobe:ns:meta/">
    <rdf:RDF xmlns:rdf="http://www.w3.org/1999/02/22-rdf-syntax-ns#">
      <rdf:Description rdf:about="" xmlns:dc="http://purl.org/dc/elements/1.1/">
        <dc:title><rdf:Alt><rdf:li xml:lang="x-default">${escape(title)}</rdf:li></rdf:Alt></dc:title>
        <dc:creator><rdf:Seq><rdf:li>${escape(cv.profile.name)}</rdf:li></rdf:Seq></dc:creator>
        <dc:source>${rawURL}</dc:source>
        <dc:identifier>urn:sha256:${cv.hash}</dc:identifier>
        <dc:relation><rdf:Bag><rdf:li>${sourceURL}</rdf:li></rdf:Bag></dc:relation>
      </rdf:Description>
    </rdf:RDF></x:xmpmeta>`;
  const metadata = doc.context.stream(Buffer.from(xml), { Type: "Metadata", Subtype: "XML" });
  doc.catalog.set(PDFName.of("Metadata"), doc.context.register(metadata));
  if (!doc.getPageCount() || doc.getPages().some(p =>
    Math.abs(p.getWidth() - 595.28) > 2 || Math.abs(p.getHeight() - 841.89) > 2)) {
    throw new Error("Se esperaba un documento A4.");
  }
  return { bytes: await doc.save(), pages: doc.getPageCount() };
}

async function edition(page, dest, cv, options) {
  const file = join(dest, options.full ? "completo.html" : "index.html");
  await writeFile(file, render(cv, options));
  await page.emulateMedia({ media: "print" });
  await page.goto(pathToFileURL(file).href);
  await page.evaluate(async () => {
    await document.fonts.ready;
    await Promise.all([...document.images].map(img => img.decode()));
    if (!document.fonts.check("400 14px InterCV")) throw new Error("No se pudo cargar Inter.");
    if (!document.querySelector("main h1")?.textContent.trim()) throw new Error("Falta el nombre.");
  });
  const pdf = await documentPDF(page, cv);
  await page.emulateMedia({ media: "screen" });
  for (const width of [320, 390, 768, 830, 831, 1280]) {
    await page.setViewportSize({ width, height: 960 });
    const overflow = await page.evaluate(() => {
      const bad = [...document.querySelectorAll(".company-name,.skills li,.contact a,.role,.work,.dates,.document table")];
      return document.documentElement.scrollWidth > innerWidth + 1 ||
        bad.some(el => el.clientWidth && el.scrollWidth > el.clientWidth + 2);
    });
    if (overflow) {
      if (!options.full && !options.fallback) return null;
      throw new Error(`El CV completo supera el ancho de ${width}px.`);
    }
  }
  return pdf;
}

export async function build(markdown, dest) {
  const cv = readCV(markdown);
  await mkdir(dest, { recursive: true });
  await cp("assets", join(dest, "assets"), { recursive: true });
  await writeFile(join(dest, "CV.md"), markdown);

  const browser = await chromium.launch({ headless: true });
  try {
    const page = await browser.newPage({ viewport: { width: 1280, height: 1440 } });
    const errors = [];
    page.on("pageerror", e => errors.push(e.message));
    page.on("requestfailed", r => errors.push(r.url()));
    await page.route(/^https?:/, route => route.abort());
    const full = await edition(page, dest, cv, { full: true });
    const compact = cv.compact ? await edition(page, dest, cv, {}) : null;
    const fallback = compact?.pages !== 1;
    if (fallback) {
      console.warn("El resumen no cabe o ha cambiado la estructura. Se publica la edición completa en ambos enlaces.");
      await writeFile(join(dest, "index.html"), render(cv, { fallback: true }));
      await writeFile(join(dest, "completo.html"), render(cv, { full: true, fallback: true }));
    }
    if (errors.length) throw new Error(errors.join("\n"));
    await writeFile(join(dest, "CV-completo.pdf"), full.bytes);
    await writeFile(join(dest, "CV.pdf"), fallback ? full.bytes : compact.bytes);
    console.log("CV.md SHA-256:", cv.hash);
    console.log("Resumen:", fallback ? "edición completa" : "1 página", "· Completo:", full.pages, "páginas");
    return { fallback, pages: full.pages, hash: cv.hash };
  } finally {
    await browser.close();
  }
}

if (process.argv[1] && import.meta.url === pathToFileURL(resolve(process.argv[1])).href) {
  await build(await readFile("CV.md"), resolve("dist"));
}
