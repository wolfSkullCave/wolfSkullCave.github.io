import PROJECTS from "./designProjects.js";

const CAT_LABELS = {
  services: "Services",
  corporate: "Corporate",
  property: "Property",
  community: "Community",
};

function thumb(id) {
  return `https://drive.google.com/thumbnail?id=${id}&sz=w600`;
}
function full(id) {
  return `https://drive.google.com/thumbnail?id=${id}&sz=w1200`;
}

function buildGrid(cat) {
  const grid = document.getElementById("grid");
  const noR = document.getElementById("noResults");
  const filtered =
    cat === "all" ? PROJECTS : PROJECTS.filter((p) => p.cat === cat);
  grid.innerHTML = "";
  if (!filtered.length) {
    noR.classList.add("show");
    return;
  }
  noR.classList.remove("show");
  filtered.forEach((p, i) => {
    const card = document.createElement("div");
    card.className = "card";
    card.innerHTML = `
      <img class="card-thumb" src="${thumb(p.id)}" alt="${p.name}" loading="lazy"
           onerror="this.style.display='none';this.nextElementSibling.style.display='flex'">
      <div class="card-thumb-placeholder" style="display:none">🌐</div>
      <div class="card-body">
        <div class="card-title">${p.name}</div>
        <div class="card-url">${p.url}</div>
        <span class="cat-badge cat-${p.cat}">${CAT_LABELS[p.cat]}</span>
      </div>`;
    card.addEventListener("click", () => openModal(p));
    grid.appendChild(card);
  });
}

function updateCounts() {
  const cats = ["all", "corporate", "services", "property", "community"];
  cats.forEach((c) => {
    const n =
      c === "all"
        ? PROJECTS.length
        : PROJECTS.filter((p) => p.cat === c).length;
    document.getElementById("cnt-" + c).textContent = n;
  });
}

function openModal(p) {
  document.getElementById("modalImg").src = full(p.id);
  document.getElementById("modalTitle").textContent = p.name;
  document.getElementById("modalUrl").innerHTML =
    `<a href="https://${p.url}" target="_blank" rel="noopener">🔗 ${p.url}</a>
     &nbsp;<span class="cat-badge cat-${p.cat}" style="vertical-align:middle">${CAT_LABELS[p.cat]}</span>
     &nbsp;&nbsp;<a href="${full(p.id)}" target="_blank" rel="noopener" style="font-size:0.82rem;color:var(--muted);text-decoration:none;border:1px solid var(--border);border-radius:4px;padding:2px 9px;">↗ Open image</a>`;
  document.getElementById("modal").classList.add("open");
}

function closeModal(e) {
  if (e.target === document.getElementById("modal")) {
    document.getElementById("modal").classList.remove("open");
  }
}

document.getElementById("modal").addEventListener("click", closeModal);

document.addEventListener("keydown", (e) => {
  if (e.key === "Escape")
    document.getElementById("modal").classList.remove("open");
});

document.querySelectorAll(".filter-btn").forEach((btn) => {
  btn.addEventListener("click", () => {
    document
      .querySelectorAll(".filter-btn")
      .forEach((b) => b.classList.remove("active"));
    btn.classList.add("active");
    buildGrid(btn.dataset.cat);
  });
});

export { updateCounts, buildGrid };
