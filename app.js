/**
 * CONFIGURACIÓN DEL ESTUDIO
 * -------------------------
 * Cambia el nombre, el número de WhatsApp (con código de país, sin + ni espacios)
 * y las rutas de tus fotos reales en la carpeta `assets/` cuando las tengas.
 */
const STUDIO_CONFIG = {
  studioName: "Estudio Fotográfico Express",
  whatsappNumber: "56912345678", // Ej: 56912345678 (Chile) o 573001234567 (Colombia)
  currencySymbol: "$",
};

// Generador de miniaturas SVG limpias como fallback visual hasta que suban fotos reales
function makePlaceholderPhoto(label, bg1, bg2, emoji) {
  const svg = `
    <svg xmlns="http://www.w3.org/2000/svg" width="600" height="360" viewBox="0 0 600 360">
      <defs>
        <linearGradient id="g" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stop-color="${bg1}"/>
          <stop offset="100%" stop-color="${bg2}"/>
        </linearGradient>
      </defs>
      <rect width="600" height="360" fill="url(#g)"/>
      <circle cx="510" cy="70" r="95" fill="rgba(255,255,255,0.08)"/>
      <circle cx="90" cy="300" r="120" fill="rgba(255,255,255,0.06)"/>
      <text x="50%" y="46%" dominant-baseline="middle" text-anchor="middle" font-size="64">${emoji}</text>
      <text x="50%" y="66%" dominant-baseline="middle" text-anchor="middle" fill="rgba(255,255,255,0.88)" font-family="Inter, sans-serif" font-size="22" font-weight="600">${label}</text>
    </svg>
  `.trim();
  return `data:image/svg+xml;charset=UTF-8,${encodeURIComponent(svg)}`;
}

// Obtiene fotos reales desde fotos/galeria.js si existen en la carpeta
function getFolderPhotos(folderKey) {
  const manifest = window.GALLERY_MANIFEST || {};
  return Array.isArray(manifest[folderKey]) ? manifest[folderKey] : [];
}

function getFirstPhotoOrFallback(folderKey, fallbackUrl) {
  const photos = getFolderPhotos(folderKey);
  return photos.length > 0 ? photos[0] : fallbackUrl;
}

const DATA = {
  sessionTypes: [
    {
      id: "Estudio fotográfico",
      letter: "A",
      tag: "Estudio",
      folder: "tipos/estudio",
      desc: "Iluminación profesional, fondos y ambiente climatizado.",
      image: getFirstPhotoOrFallback("tipos/estudio", makePlaceholderPhoto("Sesión en Estudio", "#1e293b", "#334155", "📸")),
    },
    {
      id: "Exteriores",
      letter: "B",
      tag: "Aire libre",
      folder: "tipos/exteriores",
      desc: "Luz natural en locación urbana, parque o playa.",
      image: getFirstPhotoOrFallback("tipos/exteriores", makePlaceholderPhoto("Sesión en Exteriores", "#0f4c5c", "#2a6f97", "🌿")),
    },
    {
      id: "Evento social",
      letter: "C",
      tag: "Eventos",
      folder: "tipos/evento-social",
      desc: "Cobertura de celebraciones, cumpleaños y bodas.",
      image: getFirstPhotoOrFallback("tipos/evento-social", makePlaceholderPhoto("Evento Social", "#4a1942", "#893168", "🥂")),
    },
  ],

  motives: [
    { id: "Cumpleaños", folder: "estilos/cumpleanos", emoji: "🎂", colors: ["#7c2d12", "#c2410c"] },
    { id: "Book profesional", folder: "estilos/book-profesional", emoji: "💼", colors: ["#1e293b", "#475569"] },
  ],

  photoPlans: [
    {
      id: "5 Fotografías",
      letter: "A",
      price: 40000,
      tag: "Básico",
      popular: false,
      includedOutfits: "1 Cambio.",
      includes: ["5 fotos editadas en alta resolución", "1 cambio de vestuario incluido", "Entrega digital rápida"],
      image: makePlaceholderPhoto("Plan 5 Fotos", "#27272a", "#52525b", "✨"),
    },
    {
      id: "10 Fotografías",
      letter: "B",
      price: 50000,
      tag: "Express 50k",
      popular: true,
      includedOutfits: "1 Cambio.",
      includes: ["10 fotos editadas en alta resolución", "1 cambio de vestuario incluido", "Dirección de poses + entrega en 48h"],
      image: makePlaceholderPhoto("Plan 10 Fotos Express", "#1d4ed8", "#1e40af", "🔥"),
    },
    {
      id: "20 Fotografías",
      letter: "C",
      price: 60000,
      tag: "Completo",
      popular: false,
      includedOutfits: "2 Cambios.",
      includes: ["20 fotos editadas en alta resolución", "2 cambios de vestuario incluidos", "Prioridad en entrega digital"],
      image: makePlaceholderPhoto("Plan 20 Fotos", "#6d28d9", "#4c1d95", "👑"),
    },
  ],

  durations: [
    { id: "1 hora incluida", letter: "A", price: 0, label: "1 hora", sub: "Incluida" },
    { id: "2 horas", letter: "B", price: 15000, label: "2 horas", sub: "+$ 15.000" },
    { id: "3 horas", letter: "C", price: 30000, label: "3 horas", sub: "+$ 30.000" },
  ],

  addons: {
    makeup: {
      price: 50000,
      image: getFirstPhotoOrFallback("adicionales/maquillaje", makePlaceholderPhoto("Maquillaje", "#7f1d1d", "#be123c", "💄")),
    },
    hair: {
      price: 45000,
      image: getFirstPhotoOrFallback("adicionales/peinado", makePlaceholderPhoto("Peinado", "#78350f", "#b45309", "💇‍♀️")),
    },
    cake: {
      price: 20000,
      image: getFirstPhotoOrFallback("adicionales/torta", makePlaceholderPhoto("Torta", "#831843", "#db2777", "🎂")),
    },
  },

  outfits: [
    { id: "1 Cambio.", letter: "A", label: "1 Cambio" },
    { id: "2 Cambios.", letter: "B", label: "2 Cambios" },
    { id: "3 Cambios.", letter: "C", label: "3 Cambios" },
  ],

  schedules: [
    { id: "Mañana (09:00 a 12:00)", letter: "A", label: "Mañana (09:00 a 12:00)" },
    { id: "Tarde (12:00 a 18:00)", letter: "B", label: "Tarde (12:00 a 18:00)" },
    { id: "Noche (18:00 a 20:00)", letter: "C", label: "Noche (18:00 a 20:00)" },
    { id: "Cualquier horario disponible.", letter: "D", label: "Cualquier horario disponible" },
  ],
};

const state = {
  sessionType: null,
  motive: null,
  photoPlan: null,
  duration: null,
  makeup: null,
  hair: null,
  cake: null,
  outfits: null,
  schedule: null,
};

function formatCLP(amount) {
  return `${STUDIO_CONFIG.currencySymbol} ${amount.toLocaleString("es-CL")}`;
}

function renderAllOptions() {
  document.getElementById("studioBadge").textContent = STUDIO_CONFIG.studioName;

  // 1. Tipo de sesión (tarjetas con foto)
  const sessionContainer = document.getElementById("sessionTypeOptions");
  DATA.sessionTypes.forEach((item) => {
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = "visual-card";
    btn.dataset.value = item.id;
    btn.innerHTML = `
      <div class="card-photo">
        <img src="${item.image}" alt="${item.id}" loading="lazy" />
        <span class="photo-tag">${item.tag}</span>
      </div>
      <div class="card-body">
        <div class="card-title-row">
          <span class="card-title">${item.id}</span>
          <span class="letter-badge">${item.letter}</span>
        </div>
        <p class="card-desc">${item.desc}</p>
      </div>
    `;
    btn.addEventListener("click", () => selectField("sessionType", item.id, sessionContainer, btn));
    sessionContainer.appendChild(btn);
  });

  // 2. Motivo + mini galería
  const motiveContainer = document.getElementById("motiveOptions");
  DATA.motives.forEach((motive, idx) => {
    const letter = String.fromCharCode(65 + idx);
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = "choice-btn";
    btn.dataset.value = motive.id;
    btn.innerHTML = `<span class="letter-badge">${letter}</span><span>${motive.id}</span>`;
    btn.addEventListener("click", () => {
      selectField("motive", motive.id, motiveContainer, btn);
      renderStyleGallery(motive);
    });
    motiveContainer.appendChild(btn);
  });

  // Mostrar galería inicial del primer estilo para que el cliente vea fotos desde el inicio
  renderStyleGallery(DATA.motives[0]);

  // 3. Planes de fotos (tarjetas con foto + qué incluye)
  const planContainer = document.getElementById("photoPlanOptions");
  DATA.photoPlans.forEach((plan) => {
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = "plan-card";
    btn.dataset.value = plan.id;
    btn.innerHTML = `
      <div class="card-photo">
        <img src="${plan.image}" alt="${plan.id}" loading="lazy" />
        <span class="photo-tag">${plan.tag}</span>
        ${plan.popular ? `<span class="popular-badge">Más pedido</span>` : ""}
      </div>
      <div class="card-body">
        <div class="card-title-row">
          <span class="card-title">${plan.id}</span>
          <span class="card-price">${formatCLP(plan.price)}</span>
        </div>
        <ul class="plan-includes">
          ${plan.includes.map((inc) => `<li>${inc}</li>`).join("")}
        </ul>
      </div>
    `;
    btn.addEventListener("click", () => {
      selectField("photoPlan", plan, planContainer, btn);
      if (plan.includedOutfits) {
        const outfitsContainer = document.getElementById("outfitsOptions");
        const targetBtn = outfitsContainer.querySelector(`button[data-value="${plan.includedOutfits}"]`);
        if (targetBtn) {
          selectField("outfits", plan.includedOutfits, outfitsContainer, targetBtn);
        }
      }
    });
    planContainer.appendChild(btn);
  });

  // 4. Horas
  const durationContainer = document.getElementById("durationOptions");
  DATA.durations.forEach((dur) => {
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = "choice-btn";
    btn.innerHTML = `<span class="letter-badge">${dur.letter}</span><span>${dur.label}</span><span class="choice-sub">${dur.sub}</span>`;
    btn.addEventListener("click", () => selectField("duration", dur, durationContainer, btn));
    durationContainer.appendChild(btn);
  });

  // 5. Adicionales (visual + Si/No)
  [
    { key: "makeup", containerId: "makeupOptions", visualKey: "makeup" },
    { key: "hair", containerId: "hairOptions", visualKey: "hair" },
    { key: "cake", containerId: "cakeOptions", visualKey: "cake" },
  ].forEach(({ key, containerId, visualKey }) => {
    const visualEl = document.querySelector(`[data-visual="${visualKey}"]`);
    visualEl.style.backgroundImage = `url("${DATA.addons[key].image}")`;

    const container = document.getElementById(containerId);
    [
      { label: "Sí", letter: "A", val: true },
      { label: "No", letter: "B", val: false },
    ].forEach((opt) => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "choice-btn";
      btn.innerHTML = `<span class="letter-badge">${opt.letter}</span><span>${opt.label}</span>`;
      btn.addEventListener("click", () => selectField(key, opt.val, container, btn));
      container.appendChild(btn);
    });
  });

  // 6. Vestuario
  const outfitsContainer = document.getElementById("outfitsOptions");
  DATA.outfits.forEach((item) => {
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = "choice-btn";
    btn.dataset.value = item.id;
    btn.innerHTML = `<span class="letter-badge">${item.letter}</span><span>${item.label}</span>`;
    btn.addEventListener("click", () => selectField("outfits", item.id, outfitsContainer, btn));
    outfitsContainer.appendChild(btn);
  });

  // 7. Horarios
  const scheduleContainer = document.getElementById("scheduleOptions");
  DATA.schedules.forEach((item) => {
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = "choice-btn";
    btn.innerHTML = `<span class="letter-badge">${item.letter}</span><span>${item.label}</span>`;
    btn.addEventListener("click", () => selectField("schedule", item.id, scheduleContainer, btn));
    scheduleContainer.appendChild(btn);
  });

  // Set min date to today
  const dateInput = document.getElementById("preferredDate");
  dateInput.min = new Date().toISOString().split("T")[0];
}

const lightboxState = {
  items: [],
  index: 0,
};

function renderStyleGallery(motiveObj) {
  const titleEl = document.getElementById("galleryStyleTitle");
  const countEl = document.getElementById("galleryCount");
  const gridEl = document.getElementById("styleGalleryGrid");

  const realPhotos = getFolderPhotos(motiveObj.folder);
  const isPlaceholder = realPhotos.length === 0;

  const items = isPlaceholder
    ? [1, 2, 3].map((n) => ({
        src: makePlaceholderPhoto(
          `${motiveObj.id} · Foto ${n}`,
          motiveObj.colors[0],
          motiveObj.colors[1],
          motiveObj.emoji
        ),
        caption: `${motiveObj.id} — Ejemplo ${n} (coloca tus fotos en fotos/${motiveObj.folder}/)`,
        badge: "Ejemplo",
      }))
    : realPhotos.map((src, idx) => ({
        src,
        caption: `${motiveObj.id} — Foto ${idx + 1} de ${realPhotos.length}`,
        badge: "Ampliar",
      }));

  titleEl.textContent = `Estilo: ${motiveObj.id}`;
  countEl.textContent = isPlaceholder
    ? `Carpeta: fotos/${motiveObj.folder}/`
    : `${realPhotos.length} foto${realPhotos.length === 1 ? "" : "s"}`;

  gridEl.innerHTML = "";
  items.forEach((item, idx) => {
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = "gallery-thumb";
    btn.innerHTML = `
      <img src="${item.src}" alt="${item.caption}" loading="lazy" />
      <span class="gallery-thumb-badge">${item.badge}</span>
    `;
    btn.addEventListener("click", () => openLightbox(items, idx));
    gridEl.appendChild(btn);
  });
}

function openLightbox(items, startIndex) {
  lightboxState.items = items;
  lightboxState.index = startIndex;
  updateLightboxView();
  document.getElementById("lightboxModal").hidden = false;
}

function updateLightboxView() {
  const current = lightboxState.items[lightboxState.index];
  if (!current) return;
  document.getElementById("lightboxImg").src = current.src;
  document.getElementById("lightboxImg").alt = current.caption;
  document.getElementById("lightboxCaption").textContent = current.caption;
}

function closeLightbox() {
  document.getElementById("lightboxModal").hidden = true;
}

function stepLightbox(delta) {
  const len = lightboxState.items.length;
  if (!len) return;
  lightboxState.index = (lightboxState.index + delta + len) % len;
  updateLightboxView();
}

function selectField(fieldKey, value, container, clickedBtn) {
  state[fieldKey] = value;
  container.querySelectorAll("button").forEach((b) => b.classList.remove("selected"));
  clickedBtn.classList.add("selected");

  const group = container.closest(".field-group");
  clearError(group);
  updateTotalsAndProgress();
}

function clearError(group) {
  if (!group) return;
  group.classList.remove("has-error");
  const err = group.querySelector(".error-msg");
  if (err) err.textContent = "";
}

function setError(group, message) {
  group.classList.add("has-error");
  const err = group.querySelector(".error-msg");
  if (err) err.textContent = message;
}

function calculateTotal() {
  let total = 0;
  if (state.photoPlan) total += state.photoPlan.price;
  if (state.duration) total += state.duration.price;
  if (state.makeup === true) total += DATA.addons.makeup.price;
  if (state.hair === true) total += DATA.addons.hair.price;
  if (state.cake === true) total += DATA.addons.cake.price;
  return total;
}

function updateTotalsAndProgress() {
  const total = calculateTotal();
  const formatted = formatCLP(total);

  document.getElementById("stickyTotal").textContent = formatted;
  document.getElementById("summaryTotal").textContent = formatted;

  // Resumen
  const summaryHeadline = document.getElementById("summaryHeadline");
  const summaryList = document.getElementById("summaryList");
  const items = [];

  if (state.sessionType) items.push(["Tipo de sesión", state.sessionType]);
  if (state.motive) items.push(["Motivo", state.motive]);
  if (state.photoPlan) items.push(["Plan", `${state.photoPlan.id} (${formatCLP(state.photoPlan.price)})`]);
  if (state.duration) items.push(["Duración", state.duration.id]);
  if (state.makeup !== null) items.push(["Maquillaje", state.makeup ? `Sí (${formatCLP(DATA.addons.makeup.price)})` : "No"]);
  if (state.hair !== null) items.push(["Peinado", state.hair ? `Sí (${formatCLP(DATA.addons.hair.price)})` : "No"]);
  if (state.cake !== null) items.push(["Torta", state.cake ? `Sí (${formatCLP(DATA.addons.cake.price)})` : "No"]);
  if (state.outfits) items.push(["Vestuario", state.outfits]);
  if (state.schedule) items.push(["Horario", state.schedule]);

  summaryHeadline.textContent = state.photoPlan
    ? `${state.photoPlan.id}${state.sessionType ? ` · ${state.sessionType}` : ""}`
    : "Selecciona tu plan para ver el detalle";

  summaryList.innerHTML = items
    .map(([k, v]) => `<li><span>${k}</span><strong>${v}</strong></li>`)
    .join("");

  // Progreso (12 campos obligatorios)
  const requiredFields = [
    state.sessionType !== null,
    state.motive !== null,
    state.photoPlan !== null,
    state.duration !== null,
    state.makeup !== null,
    state.hair !== null,
    state.cake !== null,
    state.outfits !== null,
    document.getElementById("fullName").value.trim().length > 0,
    document.getElementById("phone").value.trim().length > 0,
    document.getElementById("preferredDate").value.trim().length > 0,
    state.schedule !== null,
  ];
  const completed = requiredFields.filter(Boolean).length;
  const pct = Math.round((completed / requiredFields.length) * 100);
  document.getElementById("progressFill").style.width = `${pct}%`;
}

function validateForm() {
  let firstInvalid = null;

  const checks = [
    { field: "sessionType", valid: state.sessionType !== null, msg: "Selecciona el tipo de sesión." },
    { field: "motive", valid: state.motive !== null, msg: "Selecciona el motivo de la sesión." },
    { field: "photoPlan", valid: state.photoPlan !== null, msg: "Elige un plan de fotografías." },
    { field: "duration", valid: state.duration !== null, msg: "Selecciona cuántas horas necesitas." },
    { field: "makeup", valid: state.makeup !== null, msg: "Indica si deseas maquillaje." },
    { field: "hair", valid: state.hair !== null, msg: "Indica si deseas peinado." },
    { field: "cake", valid: state.cake !== null, msg: "Indica si deseas torta." },
    { field: "outfits", valid: state.outfits !== null, msg: "Selecciona los cambios de vestuario." },
    {
      field: "fullName",
      valid: document.getElementById("fullName").value.trim().length >= 2,
      msg: "Ingresa tu nombre y apellido.",
    },
    {
      field: "phone",
      valid: document.getElementById("phone").value.trim().length >= 6,
      msg: "Ingresa un número de teléfono válido.",
    },
    {
      field: "preferredDate",
      valid: document.getElementById("preferredDate").value.trim().length > 0,
      msg: "Selecciona una fecha de preferencia.",
    },
    { field: "schedule", valid: state.schedule !== null, msg: "Selecciona un horario preferido." },
  ];

  checks.forEach(({ field, valid, msg }) => {
    const group = document.querySelector(`.field-group[data-field="${field}"]`);
    if (!valid) {
      setError(group, msg);
      if (!firstInvalid) firstInvalid = group;
    } else {
      clearError(group);
    }
  });

  if (firstInvalid) {
    firstInvalid.scrollIntoView({ behavior: "smooth", block: "center" });
    return false;
  }
  return true;
}

function buildWhatsappMessage() {
  const fullName = document.getElementById("fullName").value.trim();
  const phone = document.getElementById("phone").value.trim();
  const email = document.getElementById("email").value.trim();
  const preferredDate = document.getElementById("preferredDate").value;
  const notes = document.getElementById("notes").value.trim();
  const total = formatCLP(calculateTotal());

  const lines = [
    `Hola *${STUDIO_CONFIG.studioName}*, quiero cotizar una sesión fotográfica:`,
    "",
    `• *Nombre:* ${fullName}`,
    `• *Teléfono:* ${phone}`,
    email ? `• *Correo:* ${email}` : null,
    "",
    `📸 *Detalles de la sesión*`,
    `• *Tipo:* ${state.sessionType}`,
    `• *Motivo:* ${state.motive}`,
    `• *Plan:* ${state.photoPlan.id} (${formatCLP(state.photoPlan.price)})`,
    `• *Duración:* ${state.duration.id}`,
    `• *Vestuario:* ${state.outfits}`,
    "",
    `✨ *Adicionales*`,
    `• *Maquillaje:* ${state.makeup ? `Sí (${formatCLP(DATA.addons.makeup.price)})` : "No"}`,
    `• *Peinado:* ${state.hair ? `Sí (${formatCLP(DATA.addons.hair.price)})` : "No"}`,
    `• *Torta:* ${state.cake ? `Sí (${formatCLP(DATA.addons.cake.price)})` : "No"}`,
    "",
    `📅 *Preferencia de agenda*`,
    `• *Fecha:* ${preferredDate}`,
    `• *Horario:* ${state.schedule}`,
    notes ? `• *Comentarios:* ${notes}` : null,
    "",
    `💰 *Total estimado:* ${total}`,
  ];

  return lines.filter((l) => l !== null).join("\n");
}

document.addEventListener("DOMContentLoaded", () => {
  renderAllOptions();

  ["fullName", "phone", "email", "preferredDate", "notes"].forEach((id) => {
    const el = document.getElementById(id);
    el.addEventListener("input", () => {
      clearError(el.closest(".field-group"));
      updateTotalsAndProgress();
    });
  });

  const form = document.getElementById("quoteForm");
  const modal = document.getElementById("confirmModal");
  const preview = document.getElementById("whatsappPreview");
  const openBtn = document.getElementById("openWhatsappBtn");

  form.addEventListener("submit", (e) => {
    e.preventDefault();
    if (!validateForm()) return;

    const message = buildWhatsappMessage();
    const encoded = encodeURIComponent(message);
    const waUrl = `https://wa.me/${STUDIO_CONFIG.whatsappNumber}?text=${encoded}`;

    preview.textContent = message;
    openBtn.href = waUrl;
    modal.hidden = false;
  });

  document.getElementById("closeModalBtn").addEventListener("click", () => {
    modal.hidden = true;
  });

  modal.addEventListener("click", (e) => {
    if (e.target === modal) modal.hidden = true;
  });

  // Lightbox controls
  const lightbox = document.getElementById("lightboxModal");
  document.getElementById("lightboxClose").addEventListener("click", closeLightbox);
  document.getElementById("lightboxPrev").addEventListener("click", () => stepLightbox(-1));
  document.getElementById("lightboxNext").addEventListener("click", () => stepLightbox(1));
  lightbox.addEventListener("click", (e) => {
    if (e.target === lightbox) closeLightbox();
  });
  document.addEventListener("keydown", (e) => {
    if (lightbox.hidden) return;
    if (e.key === "Escape") closeLightbox();
    if (e.key === "ArrowLeft") stepLightbox(-1);
    if (e.key === "ArrowRight") stepLightbox(1);
  });

  updateTotalsAndProgress();
});
