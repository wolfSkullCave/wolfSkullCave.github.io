import DEV_PROJECTS from "./devProjects.js";

export function buildDev() {
  const grid = document.getElementById("devGrid");
  grid.innerHTML = DEV_PROJECTS.map((p) => {
    const features = p.features
      ? `<ul class="features">${p.features.map((f) => `<li>${f}</li>`).join("")}</ul>`
      : "";
    const shots =
      p.images && p.images.length
        ? `<div class="shots">${p.images
            .map(
              (src) =>
                `<img src="${src}" alt="${p.name} screenshot" loading="lazy" />`,
            )
            .join("")}</div>`
        : "";
    const links = p.private
      ? `<div class="dev-links"><span class="private">Private repository</span></div>`
      : `<div class="dev-links">
           <a href="${p.live}" target="_blank" rel="noopener">Live demo</a>
           <a href="${p.source}" target="_blank" rel="noopener">Source code</a>
         </div>`;
    return `
    <article class="dev-card${p.featured ? " featured" : ""}">
      <h3>${p.name}${p.note ? ` <span class="dev-note">${p.note}</span>` : ""}</h3>
      <p>${p.desc}</p>
      ${features}
      ${shots}
      <ul class="stack">${p.stack.map((t) => `<li>${t}</li>`).join("")}</ul>
      ${links}
    </article>`;
  }).join("");
}
