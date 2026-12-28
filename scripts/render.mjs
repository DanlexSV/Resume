import { readFileSync } from "node:fs";
import { escape as e, siteURL, sourceURL, slug } from "./source.mjs";

const sprite = readFileSync(new URL("../assets/icons.svg", import.meta.url), "utf8");
const symbols = new Set([...sprite.matchAll(/<symbol id="([^"]+)"/g)].map(m => m[1]));
const logos = new Map([
  ["imaweb", "imaweb.svg"], ["iteggo-consulting", "iteggo-consulting.png"],
  ["universidad-europea", "universidad-europea.png"], ["teide-iv", "teide-iv.png"],
]);
const sectors = new Map([["Automoción", "automocion"], ["Consultoría", "consultoria"], ["Pagos en línea", "pagos"]]);
const aliases = new Map([["C++", "cpp"], ["API REST", "rest"], ["Codex CLI", "codex"], ["Vue.js", "vue"]]);

function icon(key) {
  if (!symbols.has(key)) return "";
  return `<svg aria-hidden="true"${key.startsWith("ui-") ? ' class="icon"' : ""}><use href="#${key}"/></svg>`;
}
const techKey = name => "tech-" + (aliases.get(name) ?? slug(name));

function tools(names, agents = false) {
  if (!names.length) return "";
  return `<ul class="tools${agents ? " agents" : ""}" aria-label="Tecnologías">${
    names.map(name => `<li>${icon(techKey(name))}${e(name)}</li>`).join("")
  }</ul>`;
}

function badges(item, group) {
  if (group === "projects") return tools(item.tools.filter(t => symbols.has(techKey(t))).slice(0, 3));
  if (group === "education") return "";
  // Only draw a badge if its technology is mentioned in this entry.
  const text = [...item.paragraphs, ...item.details].join(" ");
  const choices = ["PHP", "Symfony", "Laravel", "Stripe", "Vue", "MySQL", "Docker", "React", "Python", "FastAPI", "Java", "RabbitMQ"];
  const matches = choices.filter(name => new RegExp(`\\b${name}\\b`, "i").test(text));
  return tools(matches.slice(0, group === "experience" ? 4 : 3).map(t => t === "Vue" ? "Vue.js" : t));
}

function article(item, group) {
  const { name, summary, subtitle, dates, sector, id } = item;
  const education = group === "education";
  const company = education ? subtitle : name;
  const logo = logos.get(slug(company));
  const image = logo ? `<img src="assets/${logo}" width="18" height="18" alt="">` : "";
  const organization = `<div class="company">${image}<span class="${education ? "institution" : "company-name"}">${e(company)}</span></div>`;
  const title = education ? name.replace(/^Técnico Superior en /, "") : subtitle;
  const workTitle = ["experience", "education"].includes(group) ? `<h3>${e(title)}</h3>` : "";
  const heading = group === "projects"
    ? `<h3><a href="${e(item.url ?? sourceURL + "#" + id)}">${e(name)}</a></h3>`
    : group === "freelance" ? `<h3>${e(name)}</h3>` : organization;
  return `<article id="entry-${e(id)}">
    <div class="employer" role="group">
      ${heading}
      ${sector ? `<span class="sector">${icon("sector-" + sectors.get(sector))}${e(sector)}</span>` : ""}
      <span class="dates">${e(dates)}</span>
    </div>
    <div class="work" role="group">${workTitle}<p>${e(summary)}</p>${badges(item, group)}</div>
  </article>`;
}

function contact(p) {
  function row(key, label, href) {
    return label ? `<a href="${e(href)}">${icon("ui-" + key)}${e(label)}</a>` : "";
  }
  function network(key, name, url) {
    if (!url) return "";
    const handle = new URL(url).pathname.split("/").filter(Boolean).at(-1);
    return row(key, handle ? name + " · " + handle : name, url);
  }
  return `<div class="group contacts">
    <div class="cap">Contacto</div>
    <div class="contact">
      <span>${icon("ui-location")}${e(p.place)}</span>
      ${row("mail", p.email, "mailto:" + p.email)}
      ${row("phone", p.phone, "tel:" + p.phone.replace(/[^\d+]/g, ""))}
      ${network("github", "GitHub", p.github)}
      ${network("linkedin", "LinkedIn", p.linkedin)}
      <a href="${sourceURL}" aria-label="CV completo en GitHub">${icon("ui-web")}<span class="cv-link">CV completo · CV.md<small>github.com/DanlexSV/Resume</small></span></a>
    </div>
  </div>
  ${p.mode || p.availability ? `<div class="group distinction">
    <div class="cap">Disponibilidad</div>
    <div class="cert">${icon("ui-location")}<div><b>${e(p.mode)}</b><p>${e(p.availability)}</p></div></div>
  </div>` : ""}`;
}

function sidebar({ profile, skills, languages }) {
  const agent = g => g.label.toLowerCase() === "agentes de ia";
  const skill = g => `<div><b>${e(g.label)}</b>${tools(g.list, agent(g))}</div>`;
  return `<aside data-sidebar>
    <div class="pic"><img src="assets/portrait.jpg" width="126" height="126" alt=""></div>
    ${contact(profile)}
    <div class="group featured-skills" id="stack">
      <div class="cap">Tecnologías</div>
      <div class="skills">${skills.filter(agent).map(skill).join("")}</div>
    </div>
    <div class="sidebar-details">
      <div class="group skill-details"><div class="cap">Tecnologías</div>
        <div class="skills">${skills.filter(g => !agent(g)).map(skill).join("")}</div>
      </div>
      ${languages.length ? `<div class="group languages"><div class="cap">Idiomas</div>
        <ul>${languages.map(s => `<li>${e(s.replace(/ (\S+)$/, (_, level) => " · " + level[0].toUpperCase() + level.slice(1)))}</li>`).join("")}</ul>
      </div>` : ""}
    </div>
  </aside>`;
}

function summary(cv) {
  const { profile, groups, labels } = cv;
  const [role, ...specialty] = profile.role.split(" · ");
  const sections = Object.entries(groups).filter(([, entries]) => entries.length).map(([type, entries]) =>
    `<section id="${type}" class="${type}">
      <h2>${icon("ui-" + type)}${e(labels[type])}</h2>
      <div class="timeline" data-entries>${entries.map(item => article(item, type)).join("\n")}</div>
    </section>`).join("\n");
  return `<main>
    <section class="sheet" id="perfil" aria-label="Trayectoria profesional">
      <div class="columns">
        <div class="right" data-content>
          <header><h1 class="name">${e(profile.name)}<span aria-hidden="true">.</span></h1>
          <div class="role">${e(role)} ${specialty.length ? `<span class="specialty"><span>· </span>${e(specialty.join(" · "))}</span>` : ""}</div></header>
          <p class="bio" id="about">${e(profile.summary)}</p>
          ${sections}
        </div>
        ${sidebar(cv)}
      </div>
    </section>
  </main>`;
}

export function render(cv, { full = false, fallback = false } = {}) {
  const { name, role, summary: description } = cv.profile;
  const title = [name, role].filter(Boolean).join(" | ");
  const active = 'aria-current="page"';
  const pdf = full ? "CV-completo.pdf" : "CV.pdf";
  const canonical = siteURL + (full ? "completo.html" : "");
  return `<!doctype html>
<html lang="es" data-design="actual" data-featured-skills>
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>${e(title)}</title>
  <meta name="author" content="${e(name)}">
  <meta name="description" content="${e(description)}">
  <meta name="cv-sha256" content="${cv.hash}">
  <link rel="canonical" href="${canonical}">
  <link rel="alternate" type="text/markdown" href="CV.md">
  <link rel="alternate" type="application/pdf" href="${pdf}">
  <link rel="icon" href="assets/favicon.svg" type="image/svg+xml">
  <link rel="stylesheet" href="assets/summary.css">
  <link rel="stylesheet" href="assets/site.css">
  ${full || fallback ? '<link rel="stylesheet" href="assets/full.css">' : ""}
</head>
<body>
  ${sprite}
  <nav class="bar" aria-label="Versiones del currículum">
    <div class="toggle">
      ${fallback ? `<a href="${sourceURL}">CV.md</a>` :
        `<a href="index.html" ${!full ? active : ""}>Resumen</a>
        <a href="completo.html" ${full ? active : ""}>Completo</a>`}
    </div>
    <a class="save" href="${pdf}" download>${icon("ui-download")}<span>Descargar <b>PDF</b></span></a>
  </nav>
  ${full || fallback ? `<main class="document">${cv.full}</main>` : summary(cv)}
</body>
</html>
`;
}
