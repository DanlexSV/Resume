import MarkdownIt from "markdown-it";
import { createHash } from "node:crypto";

const md = new MarkdownIt({ html: false, linkify: false, typographer: false });
// A CV is text with links. Never load a third-party image, HTML, or script during printing.
md.disable("image");
md.validateLink = href => /^(?:https:\/\/|mailto:|tel:|#)/i.test(href);

export const escape = md.utils.escapeHtml;
export const sourceURL = "https://github.com/DanlexSV/Resume/blob/main/CV.md";
export const siteURL = "https://danlexsv.github.io/Resume/";

export function slug(label) {
  return label.toLowerCase().trim().replace(/[^\p{Letter}\p{Number} _-]/gu, "").replaceAll(" ", "-");
}

function text(token) {
  return token.children.map(child => child.type.endsWith("break") ? " " : child.content).join("").trim();
}

function links(token) {
  return token.children.filter(t => t.type === "link_open").map(t => t.attrGet("href"));
}

export function items(value) {
  return value.split(/\s*,\s*|\s+y\s+/i).map(s => s.trim()).filter(Boolean);
}

const months = /enero|febrero|marzo|abril|mayo|junio|julio|agosto|septiembre|octubre|noviembre|diciembre/gi;
export function shortDate(value = "") {
  return value.replace(months, word => word.slice(0, 3)).replaceAll(" de ", " ").replace(/actualidad/gi, "hoy");
}

function parseHeader(title, paragraphs) {
  const values = paragraphs.map(text);
  const contact = paragraphs.find(p => links(p).some(url => url.startsWith("mailto:")));
  const urls = contact ? links(contact) : [];
  const [place, mode, availability] = (values[1] ?? "").split(/\s*·\s*/);
  return {
    name: title,
    role: values[0] ?? "",
    place: place?.replace(", ", " · ") ?? "",
    mode: mode?.replace(" en " + place.split(",")[0], "") ?? "",
    availability: availability ?? "",
    summary: values[3] ?? "",
    email: urls.find(url => url.startsWith("mailto:"))?.slice(7) ?? "",
    phone: contact ? text(contact).split("·").map(s => s.trim()).find(s => /^\+?[\d ()-]{7,}$/.test(s)) ?? "" : "",
    github: urls.find(url => /^https:\/\/github\.com\//i.test(url)),
    linkedin: urls.find(url => /^https:\/\/(?:www\.)?linkedin\.com\//i.test(url)),
  };
}

// Read the same Markdown tokens for the compact view and the full document.
// A dated entry consists of a heading, a metadata line, then a summary paragraph.
export function readCV(input) {
  const hash = createHash("sha256").update(input).digest("hex");
  const source = input.toString("utf8").replace(/^\uFEFF/, "");
  const tokens = md.parse(source, {});
  const header = [], sections = [], skills = [], languages = [];
  const headings = new Set();
  let title = "", section, entry, row, activeTable = false;
  for (const [i, token] of tokens.entries()) {
    if (token.type === "heading_open") {
      const label = tokens[i + 1];
      const name = text(label);
      const base = slug(name);
      let id = base;
      for (let k = 1; headings.has(id); k++) id = base + "-" + k;
      headings.add(id);
      token.attrSet("id", id);
      if (token.tag === "h1" && !title) title = name;
      if (token.tag === "h2") {
        section = { name, id, entries: [] };
        sections.push(section);
        entry = null;
      }
      if (section && token.tag === "h3") {
        entry = { name, id, url: links(label)[0], paragraphs: [], details: [] };
        section.entries.push(entry);
      }
    }
    if (entry && token.type === "paragraph_open" && token.level > 0) {
      entry.details.push(text(tokens[i + 1]));
    }
    if (token.type === "paragraph_open" && token.level === 0) {
      const next = tokens[i + 1];
      if (!section) {
        header.push(next);
        if (links(next).some(href => href.startsWith(siteURL))) token.attrSet("class", "editions");
        else if (links(next).length > 2 && links(next).every(url => url.startsWith("#"))) token.attrSet("class", "contents");
      } else if (entry) {
        entry.paragraphs.push(text(next));
      } else if (section.id === "idiomas") {
        languages.push(...text(next).split(/\s*·\s*/));
      }
    }
    if (section?.id === "tecnologías" && !entry) {
      if (token.type === "tbody_open") activeTable = true;
      if (token.type === "tbody_close") activeTable = false;
      if (activeTable && token.type === "tr_open") row = [];
      if (activeTable && token.type === "td_open") row.push(text(tokens[i + 1]));
      if (activeTable && token.type === "tr_close" && row[1]) skills.push({ label: row[0], list: items(row[1]) });
    }
  }

  if (!title || !source.trim()) throw new Error("CV.md necesita un título de nivel 1 con el nombre.");
  const profile = parseHeader(title, header);
  const groups = { projects: [], experience: [], freelance: [], education: [] };
  const labels = { projects: "Proyectos de IA y software" };
  const map = new Map([
    ["ia-aplicada", "projects"], ["proyectos", "projects"], ["experiencia-profesional", "experience"],
    ["experiencia-freelance", "freelance"], ["formación", "education"],
  ]);
  let unstructured = false;
  for (const block of sections) {
    const group = map.get(block.id);
    if (!group) continue;
    if (group !== "projects") labels[group] = block.name;
    for (const item of block.entries) {
      const [meta = "", summary = ""] = item.paragraphs;
      if (!/\b(?:19|20)\d{2}\b/.test(meta)) continue;
      if (!summary) { unstructured = true; continue; }
      const fields = meta.split(/\s*·\s*/);
      const project = group === "projects";
      const date = project ? fields[0] : fields[1];
      if (!date) { unstructured = true; continue; }
      groups[group].push({
        ...item, summary, dates: shortDate(date), subtitle: project ? "" : fields[0],
        sector: fields[2] ?? "", tools: project ? items(fields[1] ?? "") : [],
      });
    }
  }
  const compact = !!(profile.summary && profile.email && skills.length && !unstructured &&
    Object.values(groups).some(group => group.length));
  return { profile, groups, labels, skills, languages, compact, hash,
    full: md.renderer.render(tokens, md.options, {}) };
}
