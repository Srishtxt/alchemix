"use strict";

const STORAGE_KEY = "herbostandard-batches-v1";

const plantData = [
  {
    id: "turmeric",
    name: "Turmeric",
    latin: "Curcuma longa L.",
    part: "Dried rhizome",
    tag: "Verified reference",
    description: "A rhizomatous perennial (Haridra). Dried rhizomes are documented in the Ayurvedic Pharmacopoeia of India.",
    preparation: "Rhizomes are cleaned, cured, dried, and milled. Record drying and processing conditions for each batch.",
    community: "Kandhamal producers describe earthen-pot curing and ventilated shade-drying practices. Community notes are distinct from pharmacopoeial references.",
    citation: "Ayurvedic Pharmacopoeia of India (API), Part I, Vol. I — Monograph: Haridra."
  },
  {
    id: "neem",
    name: "Neem",
    latin: "Azadirachta indica A. Juss.",
    part: "Dried leaf",
    tag: "Verified reference",
    description: "Evergreen tree (Nimba) native to the Indian subcontinent. Dried leaves and stem bark have documented monographs in API.",
    preparation: "Shade-dried leaves may be used in aqueous preparations. Document the plant part, drying method, and process conditions.",
    community: "Mayurbhanj gatherers describe collecting mature leaves before monsoon onset and drying them under ventilated thatch roofs.",
    citation: "Ayurvedic Pharmacopoeia of India (API), Part I, Vol. II — Monograph: Nimba."
  },
  {
    id: "ashwagandha",
    name: "Ashwagandha",
    latin: "Withania somnifera (L.) Dunal",
    part: "Dried root",
    tag: "Verified reference",
    description: "Small woody shrub (Ashvagandha). Its dried roots are documented in classical Ayurvedic references.",
    preparation: "Root powder or extracts are described in references. Record processing conditions and confirm the applicable monograph.",
    community: "Regional notes describe washing roots in spring water, cutting into pieces, and drying away from direct midday heat.",
    citation: "Ayurvedic Pharmacopoeia of India (API), Part I, Vol. I — Monograph: Asvagandha."
  }
];

const referenceBatch = {
  id: "REF-TUR-KND-2025-004",
  plant: "Turmeric",
  source: "Kandhamal Cooperative, Odisha",
  part: "Dried Rhizome",
  method: "Aqueous Decoction",
  temperature: 75,
  duration: 45,
  ratio: "8.0 L / kg"
};

const qualityStandards = {
  turmeric: {
    source: "Ayurvedic Pharmacopoeia of India (API), Part I, Vol. I · Curcuma longa, dried rhizome.",
    moisture: 12,
    ash: 9,
    extractive: 12
  },
  neem: { source: "Consult the applicable API monograph for this plant part; no numeric limits are asserted in this preview." },
  ashwagandha: { source: "Consult the applicable API monograph for this plant part; no numeric limits are asserted in this preview." }
};

const views = {
  dashboard: "Dashboard",
  plants: "Plant Library",
  batches: "Batch Records",
  golden: "Golden Batch Intelligence",
  quality: "Quality Assessment",
  constituents: "Active Constituent Profiling",
  regulatory: "Regulatory Guide",
  reports: "Reports & AdiProof Passport",
  vault: "Knowledge Vault"
};

let batches = loadBatches();
let activePlant = "turmeric";
let toastTimer;

function loadBatches() {
  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (!saved) return [];
    const parsed = JSON.parse(saved);
    if (!Array.isArray(parsed)) throw new TypeError("Saved batch data is not a list.");
    return parsed.filter((record) => record && typeof record.id === "string");
  } catch (error) {
    console.error("Could not read saved batch records.", error);
    window.addEventListener("DOMContentLoaded", () => showToast("Saved batch data could not be read. New records can still be entered.", true), { once: true });
    return [];
  }
}

function saveBatches() {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(batches));
    return true;
  } catch (error) {
    console.error("Could not save batch records in this browser.", error);
    showToast("Could not save this batch in browser storage. Check browser storage settings.", true);
    return false;
  }
}

function escapeHtml(value) {
  return String(value ?? "").replace(/[&<>"']/g, (character) => ({
    "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;"
  })[character]);
}

function showToast(message, isError = false) {
  const toast = document.getElementById("toast");
  if (!toast) return;
  toast.textContent = message;
  toast.classList.toggle("error", isError);
  toast.classList.add("visible");
  window.clearTimeout(toastTimer);
  toastTimer = window.setTimeout(() => toast.classList.remove("visible"), 3200);
}

function goToView(viewName) {
  if (!Object.hasOwn(views, viewName)) return;
  document.querySelectorAll(".view").forEach((view) => view.classList.toggle("active", view.id === `view-${viewName}`));
  document.querySelectorAll(".navigation [data-view]").forEach((link) => {
    const isActive = link.dataset.view === viewName;
    link.classList.toggle("active", isActive);
    if (isActive) link.setAttribute("aria-current", "page");
    else link.removeAttribute("aria-current");
  });
  document.getElementById("current-section").textContent = views[viewName];
  document.title = `${views[viewName]} — HerboStandard AI`;
  document.getElementById("sidebar").classList.remove("open");
  document.querySelector(".sidebar-scrim").classList.remove("visible");
  document.querySelector(".mobile-menu").setAttribute("aria-expanded", "false");
  if (location.hash !== `#${viewName}`) history.replaceState(null, "", `#${viewName}`);
  if (viewName === "batches" || viewName === "dashboard" || viewName === "golden" || viewName === "reports") renderAll();
  window.scrollTo({ top: 0, behavior: "smooth" });
}

function plantIllustration(plantId, plantName) {
  const drawings = {
    turmeric: '<path d="M29 70c2-17 1-30-5-45m5 21C20 39 15 31 12 23m18 10c6-11 13-16 21-19m-22 8c7 0 13 3 18 9" fill="none" stroke="#526d52" stroke-width="2.4" stroke-linecap="round"/><path d="M24 70c-4-4-3-8 1-10l4 4c2-6 7-6 9-2 4-5 9-3 8 2 5-1 7 3 4 6l-7 6H29z" fill="#c38b50" stroke="#9e7547" stroke-width="1.5"/><path d="M25 25c-8-2-12-7-13-15 9 2 14 6 16 13m11-7c2-8 8-12 17-12-3 8-8 12-15 14M17 37c-8 0-13-4-17-12 9 0 15 3 19 10" fill="#819477"/>',
    neem: '<path d="M31 72c2-20 1-40 1-61M31 32 15 20m17 25 17-13m-18 25L14 44" fill="none" stroke="#526d52" stroke-width="2.2" stroke-linecap="round"/><path d="M16 20 9 15m10 8-7 1m21 3 7-7m-6 11 8-1m-8 16-7-6m7 9 8-3M14 44 6 41m9 6-7 4" fill="none" stroke="#819477" stroke-width="5" stroke-linecap="round"/><circle cx="31" cy="12" r="3" fill="#b77c5b"/>',
    ashwagandha: '<path d="M31 70c1-19 0-37 1-57m0 22L17 23m15 17 16-14m-17 5 10-13" fill="none" stroke="#526d52" stroke-width="2.2" stroke-linecap="round"/><path d="M17 23c-8-1-12-6-14-14 9 1 14 5 16 12m29 5c2-8 7-12 16-13-3 8-7 12-15 15m-4-27c-7 2-10 7-11 15 8-2 12-6 13-14" fill="#819477"/><circle cx="21" cy="46" r="3" fill="#b77c5b"/><circle cx="42" cy="48" r="3" fill="#b77c5b"/><circle cx="26" cy="56" r="2.5" fill="#b77c5b"/><path d="M30 69c-7 4-9 10-8 14m11-14c6 4 8 9 7 14m-9-13v13" fill="none" stroke="#b48b60" stroke-width="2" stroke-linecap="round"/>'
  };
  return `<svg viewBox="0 0 64 84" role="img" aria-label="${escapeHtml(plantName)} botanical illustration"><path d="M4 78h56" stroke="#d7dfd3" stroke-width="1.5" stroke-linecap="round"/>${drawings[plantId]}</svg>`;
}

function renderPlantList(query = "") {
  const normalizedQuery = query.trim().toLowerCase();
  const matches = plantData.filter((plant) =>
    `${plant.name} ${plant.latin} ${plant.part}`.toLowerCase().includes(normalizedQuery)
  );
  const grid = document.getElementById("plant-grid");
  if (!matches.length) {
    grid.innerHTML = '<div class="empty-state"><span class="empty-mark">⌕</span><strong>No matching plants</strong><p>Try a common name, botanical name, or plant part.</p></div>';
    return;
  }
  grid.innerHTML = matches.map((plant) => `
    <button class="plant-card${plant.id === activePlant ? " selected" : ""}" type="button" data-plant-id="${plant.id}" aria-pressed="${plant.id === activePlant}">
      <span class="plant-avatar">${plantIllustration(plant.id, plant.name)}</span>
      <span class="plant-card-copy"><strong>${escapeHtml(plant.name)}</strong><small>${escapeHtml(plant.latin)}</small><span class="plant-tag">${escapeHtml(plant.tag)} · ${escapeHtml(plant.part)}</span></span>
    </button>`).join("");
}

function renderPlantDetail(plantId = activePlant) {
  const plant = plantData.find((item) => item.id === plantId) ?? plantData[0];
  activePlant = plant.id;
  document.getElementById("plant-detail").innerHTML = `
    <span class="eyebrow">INDIVIDUAL PLANT PROFILE</span>
    <h2>${escapeHtml(plant.name)}</h2><div class="latin">${escapeHtml(plant.latin)}</div>
    <div class="detail-badges"><span class="badge sage">Verified reference</span><span class="badge neutral">Community-provided notes</span></div>
    <div class="detail-section"><strong>Description &amp; documented use</strong><p>${escapeHtml(plant.description)}</p></div>
    <div class="detail-section"><strong>Preparation reference</strong><p>${escapeHtml(plant.preparation)}</p></div>
    <div class="detail-section community"><strong>Regional practice &amp; preparation notes</strong><p>${escapeHtml(plant.community)}</p></div>
    <p class="citation"><strong>Source citation:</strong> ${escapeHtml(plant.citation)}</p>`;
  renderPlantList(document.getElementById("plant-search").value);
}

function emptyState(title, description, buttonLabel, targetView) {
  return `<div class="empty-state"><span class="empty-mark">❧</span><strong>${escapeHtml(title)}</strong><p>${escapeHtml(description)}</p>${buttonLabel ? `<button class="button secondary" type="button" data-view="${targetView}">${escapeHtml(buttonLabel)}</button>` : ""}</div>`;
}

function batchMarkup(record, includeActions = false) {
  return `<tr>
    <td><span class="table-primary">${escapeHtml(record.id)}</span><span class="table-secondary">${escapeHtml(record.plant)} · ${escapeHtml(record.part)}</span></td>
    <td>${escapeHtml(record.source || "Not recorded")}</td>
    <td>${escapeHtml(record.method || "Not recorded")}</td>
    <td><span class="mono">${escapeHtml(record.createdAt || "Draft")}</span></td>
    ${includeActions ? `<td><div class="table-actions"><button class="small-action" type="button" data-action="view-report" data-id="${escapeHtml(record.id)}">Passport</button><button class="small-action danger" type="button" data-action="delete-batch" data-id="${escapeHtml(record.id)}" aria-label="Delete ${escapeHtml(record.id)}">Delete</button></div></td>` : ""}
  </tr>`;
}

function renderBatchLists() {
  const dashboardContainer = document.getElementById("dashboard-batches");
  const batchList = document.getElementById("batch-list");
  const count = document.getElementById("batch-count");
  const recent = [...batches].slice(-4).reverse();
  dashboardContainer.innerHTML = recent.length
    ? `<div class="table-wrap"><table><thead><tr><th>Batch</th><th>Source</th><th>Preparation</th><th>Recorded</th></tr></thead><tbody>${recent.map((record) => batchMarkup(record)).join("")}</tbody></table></div>`
    : emptyState("No batch records logged yet", "Start by documenting a herbal harvest and preparation batch to establish traceability history.", "Record a batch", "batches");
  batchList.innerHTML = batches.length
    ? `<div class="table-wrap"><table><thead><tr><th>Batch</th><th>Source</th><th>Preparation</th><th>Recorded</th><th>Actions</th></tr></thead><tbody>${[...batches].reverse().map((record) => batchMarkup(record, true)).join("")}</tbody></table></div>`
    : emptyState("Your batch register is empty", "Saved records stay in this browser. Add a batch to begin a local traceability history.", "Add a batch", "batches");
  count.textContent = `${batches.length} ${batches.length === 1 ? "record" : "records"}`;
}

function batchOptions() {
  return batches.map((record) => `<option value="${escapeHtml(record.id)}">${escapeHtml(record.id)} · ${escapeHtml(record.plant)}</option>`).join("");
}

function updateGoldenView() {
  const reviewSelect = document.getElementById("review-batch");
  const priorValue = reviewSelect.value;
  reviewSelect.innerHTML = batches.length
    ? `<option value="demo">Illustrative sample · HS-OD-KND-2026-014</option>${batchOptions()}`
    : '<option value="demo">Illustrative sample · HS-OD-KND-2026-014</option>';
  if ([...reviewSelect.options].some((option) => option.value === priorValue)) reviewSelect.value = priorValue;
  const selectedRecord = batches.find((record) => record.id === reviewSelect.value);
  const current = selectedRecord ?? { ...referenceBatch, id: "HS-OD-KND-2026-014", temperature: 86, duration: 38 };
  const comparisons = [
    { name: "Plant part used", reference: referenceBatch.part, value: current.part || referenceBatch.part, type: "text" },
    { name: "Preparation method", reference: referenceBatch.method, value: current.method || referenceBatch.method, type: "text" },
    { name: "Water / solvent ratio", reference: referenceBatch.ratio, value: current.ratio || referenceBatch.ratio, type: "text" },
    { name: "Extraction duration", reference: `${referenceBatch.duration} min`, value: current.duration ? `${current.duration} min` : "Not recorded", type: "number", base: referenceBatch.duration, actual: Number(current.duration) },
    { name: "Extraction temperature", reference: `${referenceBatch.temperature} °C`, value: current.temperature ? `${current.temperature} °C` : "Not recorded", type: "number", base: referenceBatch.temperature, actual: Number(current.temperature) }
  ];
  const counts = { pass: 0, warn: 0, fail: 0 };
  document.getElementById("comparison-rows").innerHTML = comparisons.map((item) => {
    let status = "Aligned", level = "pass";
    if (item.type === "text") {
      if (item.value === "Not recorded") { status = "Not recorded"; level = "warn"; }
      else if (item.value.toLowerCase() !== item.reference.toLowerCase()) { status = "Review difference"; level = "warn"; }
    } else if (!Number.isFinite(item.actual) || item.actual === 0) {
      status = "Not recorded"; level = "warn";
    } else {
      const percent = Math.abs((item.actual - item.base) / item.base) * 100;
      if (percent > 15) { status = "Significant deviation"; level = "fail"; }
      else if (percent > 5) { status = "Minor deviation"; level = "warn"; }
    }
    counts[level] += 1;
    return `<tr><td class="table-primary">${escapeHtml(item.name)}</td><td>${escapeHtml(item.reference)}</td><td>${escapeHtml(item.value)}</td><td><span class="status ${level}">${escapeHtml(status)}</span></td></tr>`;
  }).join("");
  document.getElementById("deviation-summary").innerHTML = `
    <div class="metric-card pass"><span>Aligned parameters</span><strong>${counts.pass}</strong></div>
    <div class="metric-card warn"><span>Minor / unrecorded</span><strong>${counts.warn}</strong></div>
    <div class="metric-card fail"><span>Significant deviations</span><strong>${counts.fail}</strong></div>`;
}

function qualityStatus(value, maximum, minimum = null) {
  if (value === "" || value === null || !Number.isFinite(Number(value))) return { label: "Lab test needed", level: "warn" };
  const numeric = Number(value);
  if ((maximum !== null && numeric > maximum) || (minimum !== null && numeric < minimum)) return { label: "Outside documented limit", level: "fail" };
  return { label: "Within documented limit", level: "pass" };
}

function renderQuality() {
  const plantKey = document.getElementById("quality-plant").value;
  const standard = qualityStandards[plantKey];
  const data = [
    { label: "Moisture (loss on drying)", value: document.getElementById("quality-moisture").value, standard: standard.moisture ? `Not more than ${standard.moisture.toFixed(1)}%` : "Consult applicable plant monograph", max: standard.moisture ?? null },
    { label: "pH (10% aqueous suspension)", value: document.getElementById("quality-ph").value, standard: "No universal limit stated here; record for batch consistency", max: null },
    { label: "Total ash", value: document.getElementById("quality-ash").value, standard: standard.ash ? `Not more than ${standard.ash.toFixed(1)}%` : "Consult applicable plant monograph", max: standard.ash ?? null },
    { label: "Water-soluble extractive", value: document.getElementById("quality-extractive").value, standard: standard.extractive ? `Not less than ${standard.extractive.toFixed(1)}%` : "Consult applicable plant monograph", max: null, min: standard.extractive ?? null }
  ];
  document.getElementById("quality-source").textContent = `Source: ${standard.source}`;
  document.getElementById("quality-rows").innerHTML = data.map((item) => {
    const status = item.max === null && item.min === null
      ? (item.value === "" ? { label: "Record / verify", level: "warn" } : { label: "Recorded", level: "neutral" })
      : qualityStatus(item.value, item.max, item.min);
    const value = item.value === "" ? "Not recorded" : `${escapeHtml(item.value)}${item.label.includes("pH") ? "" : "%"}`;
    return `<tr><td class="table-primary">${escapeHtml(item.label)}</td><td class="mono">${value}</td><td>${escapeHtml(item.standard)}</td><td><span class="status ${status.level}">${escapeHtml(status.label)}</span></td></tr>`;
  }).join("");
}

function updateRegulatoryPath() {
  const type = document.getElementById("reg-type").value;
  const use = document.getElementById("reg-use").value;
  const ayushSelected = use === "therapeutic" || type === "ayush";
  document.getElementById("path-ayush").classList.toggle("selected", ayushSelected);
  document.getElementById("path-fssai").classList.toggle("selected", !ayushSelected);
}

function currentReportRecord() {
  return batches.at(-1) ?? {
    id: "HS-OD-KND-2026-014",
    plant: "Turmeric",
    source: "Kandhamal Cooperative, Odisha",
    part: "Dried Rhizome",
    method: "Aqueous Decoction",
    temperature: 75,
    duration: 45,
    ratio: "8.0 L / kg",
    notes: "Illustrative sample record"
  };
}

function reportField(label, value) {
  return `<div><small>${escapeHtml(label)}</small><strong>${escapeHtml(value || "Not recorded")}</strong></div>`;
}

function renderReport() {
  const record = currentReportRecord();
  const sample = !batches.length;
  document.getElementById("report-title").textContent = `${record.plant} — ${record.part}${record.method ? ` · ${record.method}` : ""}`;
  document.getElementById("report-batch-id").textContent = `Batch ID: ${record.id}${sample ? " · Illustrative sample" : ""}`;
  document.getElementById("report-identification").innerHTML = [
    reportField("Plant", record.plant),
    reportField("Raw material source", record.source),
    reportField("Plant part used", record.part),
    reportField("Recorded", record.createdAt || (sample ? "Illustrative" : "Not recorded"))
  ].join("");
  document.getElementById("report-preparation").innerHTML = [
    reportField("Method", record.method),
    reportField("Temperature", record.temperature ? `${record.temperature} °C` : "Not recorded"),
    reportField("Duration", record.duration ? `${record.duration} min` : "Not recorded"),
    reportField("Solvent ratio", record.ratio)
  ].join("");
  document.getElementById("report-quality").innerHTML = `
    <tr><td>Moisture (LOD)</td><td>Not recorded</td><td>Compare with plant-specific documented reference.</td></tr>
    <tr><td>Total ash</td><td>Not recorded</td><td>Compare with plant-specific documented reference.</td></tr>
    <tr><td>Extractive value</td><td>Pending lab test</td><td>Recommended prior to commercial release.</td></tr>`;
}

function renderAll() {
  renderBatchLists();
  updateGoldenView();
  renderReport();
  const selectedId = constituentBatch.value;
  constituentBatch.innerHTML =
    '<option value="">Select a saved batch…</option>' + batchOptions();
  if (batches.some((batch) => batch.id === selectedId)) {
    constituentBatch.value = selectedId;
  }
  syncConstituentPlant();
}

function openBatchForm() {
  const panel = document.getElementById("batch-form-panel");
  panel.hidden = false;
  panel.scrollIntoView({ behavior: "smooth", block: "start" });
  panel.querySelector('input[name="id"]').focus({ preventScroll: true });
}

function handleBatchSubmit(form) {
  const formData = new FormData(form);
  const record = Object.fromEntries(formData.entries());
  record.id = record.id.trim();
  if (batches.some((batch) => batch.id.toLowerCase() === record.id.toLowerCase())) {
    form.elements.id.setCustomValidity("A batch with this ID already exists.");
    form.elements.id.reportValidity();
    form.elements.id.addEventListener("input", () => form.elements.id.setCustomValidity(""), { once: true });
    return;
  }
  record.createdAt = new Intl.DateTimeFormat("en-IN", { dateStyle: "medium" }).format(new Date());
  batches.push(record);
  if (!saveBatches()) {
    batches.pop();
    return;
  }
  form.reset();
  document.getElementById("batch-form-panel").hidden = true;
  renderAll();
  showToast(`Batch ${record.id} saved in this browser.`);
}

function deleteBatch(id) {
  const record = batches.find((batch) => batch.id === id);
  if (!record) return;
  if (!window.confirm(`Delete batch ${record.id} from this browser?`)) return;
  const previous = batches;
  batches = batches.filter((batch) => batch.id !== id);
  if (!saveBatches()) {
    batches = previous;
    return;
  }
  renderAll();
  showToast(`Batch ${id} deleted.`);
}

function downloadReport() {
  const record = currentReportRecord();
  const values = [
    ["HerboStandard AI — AdiProof Traceability Passport (Illustrative)"],
    ["Batch ID", record.id],
    ["Plant", record.plant],
    ["Source", record.source || "Not recorded"],
    ["Plant part", record.part || "Not recorded"],
    ["Method", record.method || "Not recorded"],
    ["Temperature", record.temperature ? `${record.temperature} °C` : "Not recorded"],
    ["Duration", record.duration ? `${record.duration} minutes` : "Not recorded"],
    ["Solvent ratio", record.ratio || "Not recorded"],
    ["Notes", record.notes || "Not recorded"],
    [],
    ["Notice", "Illustrative documentation only. Not a laboratory certificate."]
  ];
  const csv = values.map((row) => row.map((field) => `"${String(field ?? "").replace(/"/g, '""')}"`).join(",")).join("\r\n");
  const blob = new Blob(["\uFEFF", csv], { type: "text/csv;charset=utf-8" });
  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");
  link.href = url;
  link.download = `adiproof-${record.id.replace(/[^a-z0-9-]/gi, "-")}.csv`;
  document.body.append(link);
  link.click();
  link.remove();
  window.setTimeout(() => URL.revokeObjectURL(url), 1000);
  showToast("Traceability report downloaded as CSV.");
}

document.addEventListener("click", (event) => {
  const viewControl = event.target.closest("[data-view]");
  if (viewControl) {
    event.preventDefault();
    goToView(viewControl.dataset.view);
    return;
  }
  const plantControl = event.target.closest("[data-plant-id]");
  if (plantControl) {
    renderPlantDetail(plantControl.dataset.plantId);
    return;
  }
  const actionControl = event.target.closest("[data-action]");
  if (!actionControl) return;
  switch (actionControl.dataset.action) {
    case "toggle-menu": {
      const sidebar = document.getElementById("sidebar");
      const isOpen = sidebar.classList.toggle("open");
      document.querySelector(".sidebar-scrim").classList.toggle("visible", isOpen);
      actionControl.setAttribute("aria-expanded", String(isOpen));
      break;
    }
    case "close-menu":
      document.getElementById("sidebar").classList.remove("open");
      document.querySelector(".sidebar-scrim").classList.remove("visible");
      document.querySelector(".mobile-menu").setAttribute("aria-expanded", "false");
      break;
    case "new-batch":
      goToView("batches");
      openBatchForm();
      break;
    case "close-batch":
      document.getElementById("batch-form-panel").hidden = true;
      break;
    case "delete-batch":
      deleteBatch(actionControl.dataset.id);
      break;
    case "assess-quality":
      renderQuality();
      showToast("Quality comparison updated. Verify all readings with qualified laboratory testing.");
      break;
    case "print-report":
      window.print();
      break;
    case "download-report":
      downloadReport();
      break;
    case "view-report":
      renderReport();
      goToView("reports");
      break;
    default:
      break;
  }
});

document.getElementById("plant-search").addEventListener("input", (event) => renderPlantList(event.target.value));
document.getElementById("batch-form").addEventListener("submit", (event) => {
  event.preventDefault();
  if (event.currentTarget.reportValidity()) handleBatchSubmit(event.currentTarget);
});
const constituentForm = document.getElementById("constituent-form");
const constituentBatch = constituentForm.elements.namedItem("batchId");
const constituentPlant = document.getElementById("constituent-plant");

function syncConstituentPlant() {
  const batch = batches.find((record) => record.id === constituentBatch.value);
  constituentPlant.value = batch?.plant ?? "";
}

constituentBatch.addEventListener("change", syncConstituentPlant);
const constituentList = document.getElementById("constituent-list");
const constituentStatus = document.getElementById("constituent-status");
const constituentStorageKey = "herbostandard.constituentProfiles";

function readConstituentProfiles() {
  return JSON.parse(localStorage.getItem(constituentStorageKey) ?? "[]");
}

function renderConstituentProfiles(profiles) {
  const items = profiles.map(({ plant, batchId, marker, method, value, unit }) => {
    const item = document.createElement("li");
    item.textContent = `${plant} · Batch ${batchId} · ${marker}: ${value} ${unit} (${method})`;
    return item;
  });

  if (items.length === 0) {
    const item = document.createElement("li");
    item.textContent = "No constituent profiles saved yet.";
    items.push(item);
  }

  constituentList.replaceChildren(...items);
}

constituentForm.addEventListener("submit", (event) => {
  event.preventDefault();

  const profile = Object.fromEntries(
    Array.from(new FormData(constituentForm), ([name, value]) => [name, value.trim()])
  );

  if (Object.values(profile).some((value) => value === "")) {
    constituentStatus.textContent = "Complete all six fields before saving.";
    return;
  }

  try {
    const profiles = [profile, ...readConstituentProfiles()];
    localStorage.setItem(constituentStorageKey, JSON.stringify(profiles));
    renderConstituentProfiles(profiles);
    constituentForm.reset();
    constituentStatus.textContent = "Profile saved in this browser.";
  } catch {
    constituentStatus.textContent = "Could not save this profile. Your entries are still in the form.";
  }
});

try {
  renderConstituentProfiles(readConstituentProfiles());
} catch {
  constituentStatus.textContent = "Could not load saved profiles from this browser.";
}

document.getElementById("review-batch").addEventListener("change", updateGoldenView);
document.getElementById("quality-plant").addEventListener("change", renderQuality);
document.getElementById("reg-type").addEventListener("change", updateRegulatoryPath);
document.getElementById("reg-use").addEventListener("change", updateRegulatoryPath);
window.addEventListener("hashchange", () => goToView(location.hash.slice(1) || "dashboard"));
window.addEventListener("keydown", (event) => {
  if (event.key === "Escape" && document.getElementById("sidebar").classList.contains("open")) {
    document.getElementById("sidebar").classList.remove("open");
    document.querySelector(".sidebar-scrim").classList.remove("visible");
    document.querySelector(".mobile-menu").setAttribute("aria-expanded", "false");
  }
});

renderPlantList();
renderPlantDetail("turmeric");
renderQuality();
updateRegulatoryPath();
renderAll();
goToView(views[location.hash.slice(1)] ? location.hash.slice(1) : "dashboard");