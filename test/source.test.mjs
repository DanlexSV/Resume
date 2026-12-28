import test from "node:test";
import assert from "node:assert/strict";
import { readCV } from "../scripts/source.mjs";
import { render } from "../scripts/render.mjs";

const example = `# Nombre de prueba

**Ingeniería de software**

Sevilla, España · Remoto · Disponibilidad inmediata

[perfil@example.org](mailto:perfil@example.org) · 600 00 00 00 · [GitHub](https://github.com/example)

Primer resumen de prueba.

## Proyectos

### [Proyecto uno](https://example.org/project)

**Mayo de 2025 – enero de 2026** · Python y FastAPI

Primer párrafo publicado.

Detalles para la versión completa.

## Tecnologías

| Área | Herramientas |
| --- | --- |
| Agentes de IA | Codex, Claude y Gemini |
| Backend | FastAPI y Python |

## Idiomas

Español nativo · Inglés B2
`;

test("el resumen se alimenta del Markdown, también con finales de línea de Windows", () => {
  const cv = readCV(example);
  const win = readCV(example.replaceAll("\n", "\r\n"));
  assert.deepEqual(win.profile, cv.profile);
  assert.deepEqual(win.groups, cv.groups);
  assert.deepEqual(cv.skills[0].list, ["Codex", "Claude", "Gemini"]);
  assert.equal(cv.profile.phone, "600 00 00 00");
  assert.equal(cv.groups.projects[0].dates, "May 2025 – ene 2026");
  assert.ok(cv.compact);
  const compact = render(cv);
  assert.match(compact, /Primer párrafo publicado/);
  assert.doesNotMatch(compact, /Detalles para la versión completa/);
  assert.match(render(cv, { full: true }), /Detalles para la versión completa/);
  assert.match(compact, /href="tel:600000000"/);
});

test("los cambios de identidad, correo, rol, proyectos y agentes no conservan datos anteriores", () => {
  const changed = example.replace("Nombre de prueba", "Otro nombre").replace("Ingeniería de software", "Software & AI")
    .replaceAll("perfil@example.org", "nuevo@example.org").replace("Proyecto uno", "Proyecto dos")
    .replace("Gemini", "Agente nuevo").replace("Primer párrafo publicado.", "Descripción nueva.");
  const cv = readCV(changed);
  assert.notEqual(cv.hash, readCV(example).hash);
  for (const full of [true, false]) {
    const html = render(cv, { full });
    for (const label of ["Otro nombre", "Software &amp; AI", "nuevo@example.org", "Proyecto dos", "Agente nuevo", "Descripción nueva."]) {
      assert.ok(html.includes(label));
    }
    assert.doesNotMatch(html, /Nombre de prueba|Proyecto uno|perfil@example\.org|Primer párrafo publicado/);
  }
});

test("las nuevas secciones y los cambios solo en el detalle actualizan la edición completa", () => {
  const changed = example.replace("Detalles para la versión completa.", "Detalle revisado.") +
    "\n## Publicaciones\n\nArtículo nuevo.\n";
  const updated = readCV(changed);
  assert.match(updated.full, /id="publicaciones"/);
  assert.match(updated.full, /Detalle revisado/);
  assert.doesNotMatch(updated.full, /Detalles para la versión completa/);
  assert.notEqual(readCV(example).hash, updated.hash);
});

test("el HTML escrito en el CV se interpreta como texto, sin cargar contenido externo", () => {
  const cv = readCV(example + '\n<script>alert(1)</script>\n\n![img](https://example.org/pixel.png)\n\n[bad](javascript:x)\n');
  assert.doesNotMatch(cv.full, /<script|<img|href="javascript:/i);
  assert.match(cv.full, /&lt;script&gt;/);
});

test("un formato libre conserva el texto completo y un fichero vacío detiene la publicación", () => {
  const cv = readCV("# Perfil\n\n## Nuevo apartado\n\nNuevo contenido.");
  assert.equal(cv.compact, false);
  assert.match(render(cv, { fallback: true }), /Nuevo contenido/);
  assert.throws(() => readCV(""), /título/);
});
