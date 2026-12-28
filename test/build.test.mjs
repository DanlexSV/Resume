import test from "node:test";
import assert from "node:assert/strict";
import { mkdtemp, rm, readFile } from "node:fs/promises";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { PDFDocument } from "pdf-lib";
import { build } from "../scripts/build.mjs";

test("los dos PDF, las páginas y el Markdown corresponden al mismo contenido", async t => {
  const dir = await mkdtemp(join(tmpdir(), "resume-test-"));
  t.after(() => rm(dir, { recursive: true, force: true }));
  const original = await readFile("CV.md", "utf8");
  const source = original.replace(/^# .+$/m, "# Perfil de prueba") +
    "\n\n## Experiencia adicional\n\n" + "Texto extenso de verificación. ".repeat(300);
  const { hash, pages } = await build(Buffer.from(source), dir);
  assert.equal(await readFile(join(dir, "CV.md"), "utf8"), source);
  assert.ok(pages >= 2);
  for (const file of ["index.html", "completo.html"]) {
    const html = await readFile(join(dir, file), "utf8");
    assert.ok(html.includes(hash));
    assert.match(html, /Perfil de prueba/);
    if (file === "completo.html") assert.match(html, /Experiencia adicional/);
  }
  for (const file of ["CV.pdf", "CV-completo.pdf"]) {
    const pdf = await PDFDocument.load(await readFile(join(dir, file)));
    assert.ok(pdf.getSubject().includes(hash));
    assert.equal(pdf.getAuthor(), "Perfil de prueba");
    assert.ok(pdf.getPageCount() >= 1);
  }
});

test("una ficha demasiado larga se publica íntegra en la versión principal", async t => {
  const dir = await mkdtemp(join(tmpdir(), "resume-overflow-"));
  t.after(() => rm(dir, { recursive: true, force: true }));
  const source = `# Perfil de prueba

**Software**

Madrid, España · Remoto · Disponibilidad inmediata

[perfil@example.org](mailto:perfil@example.org) · 600 00 00 00

Resumen de prueba.

## Proyectos

### Proyecto extenso

**Mayo de 2025** · Python

${"Descripción detallada del trabajo. ".repeat(190)} Fin de la ficha.

## Tecnologías

| Grupo | Herramientas |
| --- | --- |
| Lenguajes | Python |
`;
  const result = await build(Buffer.from(source), dir);
  assert.equal(result.fallback, true);
  assert.ok(result.pages >= 2);
  assert.match(await readFile(join(dir, "index.html"), "utf8"), /Fin de la ficha/);
  assert.deepEqual(await readFile(join(dir, "CV.pdf")), await readFile(join(dir, "CV-completo.pdf")));
});
