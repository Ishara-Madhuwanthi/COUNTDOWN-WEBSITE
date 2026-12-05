/**
 * Festival Countdown — Configuration & Application Logic
 * -------------------------------------------------------
 * Update image paths, default dates, or theme accents in FESTIVAL_CONFIG below.
 * Relative image paths (./images/...) work both locally and on GitHub Pages.
 */

const STORAGE_KEYS = {
  customDates: "festivalCountdown.customDates.v1",
  sortMode: "festivalCountdown.sortMode.v1",
  selectedId: "festivalCountdown.selectedId.v1",
};

const FESTIVAL_CONFIG = [
  {
    id: "christmas",
    name: "Christmas",
    shortName: "Christmas",
    tradition: "Fixed Solar Date",
    subtitle: "Celebrating warmth, lights, and togetherness on December 25.",
    dateNote: "Annual fixed date (Dec 25)",
    image: "./images/christmas.jpg",
    imagePosition: "center center",
    accent: "#ef4444",
    accentRgb: "239, 68, 68",
    fallbackGradient:
      "linear-gradient(135deg, #1b3a4b 0%, #0f2936 45%, #4a1525 100%)",
    adjustable: false,
    fixedDate: { month: 12, day: 25 },
    upcomingDates: ["2026-12-25", "2027-12-25", "2028-12-25", "2029-12-25"],
  },
  {
    id: "newyear",
    name: "New Year's Day",
    shortName: "New Year",
    tradition: "Fixed Solar Date",
    subtitle: "Ringing in a fresh chapter and midnight fireworks on January 1.",
    dateNote: "Annual fixed date (Jan 1)",
    image: "./images/newyear.jpg",
    imagePosition: "center center",
    accent: "#38bdf8",
    accentRgb: "56, 189, 248",
    fallbackGradient:
      "linear-gradient(135deg, #091534 0%, #163268 50%, #0b132b 100%)",
    adjustable: false,
    fixedDate: { month: 1, day: 1 },
    upcomingDates: ["2027-01-01", "2028-01-01", "2029-01-01", "2030-01-01"],
  },
  {
    id: "pongal",
    name: "Thai Pongal",
    shortName: "Thai Pongal",
    tradition: "Solar Harvest Festival",
    subtitle: "Tamil harvest thanksgiving honoring the sun, nature, and abundance.",
    dateNote: "Typically Jan 14 or 15",
    image: "./images/pongal.jpg",
    imagePosition: "center center",
    accent: "#f59e0b",
    accentRgb: "245, 158, 11",
    fallbackGradient:
      "linear-gradient(135deg, #43230c 0%, #8a4b0f 50%, #2a180a 100%)",
    adjustable: true,
    fixedDate: { month: 1, day: 14 },
    upcomingDates: ["2027-01-15", "2028-01-14", "2029-01-14"],
  },
  {
    id: "ramazan",
    name: "Ramazan / Eid al-Fitr",
    shortName: "Ramazan",
    tradition: "Islamic Lunar Calendar",
    subtitle: "Festival of breaking the fast, gratitude, charity, and crescent joy.",
    dateNote: "Lunar date — adjustable for moon sighting",
    image: "./images/ramazan.jpg",
    imagePosition: "center center",
    accent: "#fbbf24",
    accentRgb: "251, 191, 36",
    fallbackGradient:
      "linear-gradient(135deg, #171547 0%, #26236e 50%, #0d0c2d 100%)",
    adjustable: true,
    lunarShiftDays: 354,
    upcomingDates: ["2027-03-10", "2028-02-26"],
  },
  {
    id: "avurudu",
    name: "Sinhala & Tamil New Year",
    shortName: "Avurudu",
    tradition: "Cultural Solar Transition",
    subtitle: "Avurudu / Puthandu traditions, auspicious hearth times, and family feasts.",
    dateNote: "Apr 13/14 — adjustable for auspicious day",
    image: "./images/avurudu.jpg",
    imagePosition: "center 28%",
    accent: "#fb923c",
    accentRgb: "251, 146, 60",
    fallbackGradient:
      "linear-gradient(135deg, #4d260b 0%, #8a4314 50%, #24130a 100%)",
    adjustable: true,
    fixedDate: { month: 4, day: 14 },
    upcomingDates: ["2027-04-14", "2028-04-14", "2029-04-14"],
  },
  {
    id: "vesak",
    name: "Vesak Poya",
    shortName: "Vesak Poya",
    tradition: "Lunar Full Moon Poya",
    subtitle: "Glowing lotus lanterns and serene reflection on the May Full Moon.",
    dateNote: "May Full Moon — adjustable lunar date",
    image: "./images/vesak.jpg",
    imagePosition: "center center",
    accent: "#f43f5e",
    accentRgb: "244, 63, 94",
    fallbackGradient:
      "linear-gradient(135deg, #2d0b1a 0%, #5c132f 48%, #120710 100%)",
    adjustable: true,
    lunarShiftDays: 355,
    upcomingDates: ["2027-05-19", "2028-05-23"],
  },
  {
    id: "deepavali",
    name: "Deepavali / Diwali",
    shortName: "Deepavali",
    tradition: "Hindu Lunar Calendar",
    subtitle: "The Festival of Lights celebrating hope, radiance, and inner renewal.",
    dateNote: "Oct/Nov lunar date — adjustable",
    image: "./images/deepavali.jpg",
    imagePosition: "center center",
    accent: "#f97316",
    accentRgb: "249, 115, 22",
    fallbackGradient:
      "linear-gradient(135deg, #1b1736 0%, #6b2b27 52%, #190e1c 100%)",
    adjustable: true,
    lunarShiftDays: 354,
    upcomingDates: ["2027-10-28", "2028-10-17"],
  },
];

/* ==========================================================================
   Date & Storage Utilities
   ========================================================================== */

function parseLocalDate(isoDate) {
  const [year, month, day] = isoDate.split("-").map(Number);
  return new Date(year, month - 1, day, 0, 0, 0, 0);
}

function formatIsoDate(date) {
  const y = date.getFullYear();
  const m = String(date.getMonth() + 1).padStart(2, "0");
  const d = String(date.getDate()).padStart(2, "0");
  return `${y}-${m}-${d}`;
}

function addDays(date, days) {
  const copy = new Date(date.getTime());
  copy.setDate(copy.getDate() + days);
  return copy;
}

function isValidIsoDate(value) {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(value)) return false;
  const parsed = parseLocalDate(value);
  return !Number.isNaN(parsed.getTime()) && formatIsoDate(parsed) === value;
}

function loadJsonStorage(key, fallback) {
  try {
    const raw = localStorage.getItem(key);
    return raw ? JSON.parse(raw) : fallback;
  } catch {
    return fallback;
  }
}

function saveJsonStorage(key, value) {
  try {
    localStorage.setItem(key, JSON.stringify(value));
  } catch {
    // Ignore storage errors in restricted environments
  }
}

/**
 * Resolves the active upcoming (or today's) occurrence for a festival,
 * automatically rolling over once the festival's calendar day concludes.
 */
function resolveFestivalTarget(festival, now, customDates) {
  const customIso = customDates[festival.id];
  if (festival.adjustable && customIso && isValidIsoDate(customIso)) {
    const customStart = parseLocalDate(customIso);
    const customEnd = addDays(customStart, 1);
    if (now < customEnd) {
      return {
        iso: customIso,
        targetDate: customStart,
        endOfDay: customEnd,
        isCustom: true,
      };
    }
  }

  for (const iso of festival.upcomingDates) {
    const start = parseLocalDate(iso);
    const end = addDays(start, 1);
    if (now < end) {
      return {
        iso,
        targetDate: start,
        endOfDay: end,
        isCustom: false,
      };
    }
  }

  // Fallback rollover beyond listed dates
  if (festival.fixedDate) {
    let year = now.getFullYear();
    let candidate = new Date(
      year,
      festival.fixedDate.month - 1,
      festival.fixedDate.day,
      0,
      0,
      0,
      0
    );
    if (now >= addDays(candidate, 1)) {
      year += 1;
      candidate = new Date(
        year,
        festival.fixedDate.month - 1,
        festival.fixedDate.day,
        0,
        0,
        0,
        0
      );
    }
    return {
      iso: formatIsoDate(candidate),
      targetDate: candidate,
      endOfDay: addDays(candidate, 1),
      isCustom: false,
    };
  }

  // Approximate lunar rollover if past all pre-configured dates
  const lastIso = festival.upcomingDates[festival.upcomingDates.length - 1];
  let candidate = parseLocalDate(lastIso);
  const shift = festival.lunarShiftDays || 354;
  while (now >= addDays(candidate, 1)) {
    candidate = addDays(candidate, shift);
  }
  return {
    iso: formatIsoDate(candidate),
    targetDate: candidate,
    endOfDay: addDays(candidate, 1),
    isCustom: false,
  };
}

function getFestivalStatus(festival, now, customDates) {
  const resolved = resolveFestivalTarget(festival, now, customDates);
  const diffMs = resolved.targetDate.getTime() - now.getTime();
  const isToday = now >= resolved.targetDate && now < resolved.endOfDay;

  if (isToday || diffMs <= 0) {
    return {
      ...resolved,
      isToday: true,
      diffMs: 0,
      days: 0,
      hours: 0,
      minutes: 0,
      seconds: 0,
    };
  }

  const totalSeconds = Math.floor(diffMs / 1000);
  const days = Math.floor(totalSeconds / 86400);
  const hours = Math.floor((totalSeconds % 86400) / 3600);
  const minutes = Math.floor((totalSeconds % 3600) / 60);
  const seconds = totalSeconds % 60;

  return {
    ...resolved,
    isToday: false,
    diffMs,
    days,
    hours,
    minutes,
    seconds,
  };
}

function formatLongDate(date) {
  return new Intl.DateTimeFormat(undefined, {
    weekday: "long",
    year: "numeric",
    month: "long",
    day: "numeric",
  }).format(date);
}

function formatShortDate(date) {
  return new Intl.DateTimeFormat(undefined, {
    month: "short",
    day: "numeric",
    year: "numeric",
  }).format(date);
}

function formatPad(num) {
  return String(num).padStart(2, "0");
}

/* ==========================================================================
   Application State & DOM References
   ========================================================================== */

const state = {
  customDates: loadJsonStorage(STORAGE_KEYS.customDates, {}),
  sortMode: loadJsonStorage(STORAGE_KEYS.sortMode, "upcoming"),
  selectedId: loadJsonStorage(STORAGE_KEYS.selectedId, null),
  activeBackdropSlot: "a",
  currentBackdropImage: "",
  cardOrderSignature: "",
  isEditorOpen: false,
};

const dom = {
  backdropFallback: document.getElementById("backdrop-fallback"),
  backdropImgA: document.getElementById("backdrop-img-a"),
  backdropImgB: document.getElementById("backdrop-img-b"),
  localClock: document.getElementById("local-clock"),
  nextUpBanner: document.getElementById("next-up-banner"),
  nextUpLabel: document.getElementById("next-up-label"),
  nextUpValue: document.getElementById("next-up-value"),
  nextUpAction: document.getElementById("next-up-action"),
  heroTradition: document.getElementById("hero-tradition"),
  heroStatus: document.getElementById("hero-status"),
  heroCustomBadge: document.getElementById("hero-custom-badge"),
  toggleDateEditor: document.getElementById("toggle-date-editor"),
  dateEditorPanel: document.getElementById("date-editor-panel"),
  dateEditorForm: document.getElementById("date-editor-form"),
  dateEditorHint: document.getElementById("date-editor-hint"),
  customDateInput: document.getElementById("custom-date-input"),
  resetDateBtn: document.getElementById("reset-date-btn"),
  heroTitle: document.getElementById("hero-title"),
  heroSubtitle: document.getElementById("hero-subtitle"),
  heroTargetDate: document.getElementById("hero-target-date"),
  heroDateNote: document.getElementById("hero-date-note"),
  celebrationBanner: document.getElementById("celebration-banner"),
  celebrationMessage: document.getElementById("celebration-message"),
  cdDays: document.getElementById("cd-days"),
  cdHours: document.getElementById("cd-hours"),
  cdMinutes: document.getElementById("cd-minutes"),
  cdSeconds: document.getElementById("cd-seconds"),
  progressLabel: document.getElementById("progress-label"),
  progressPercent: document.getElementById("progress-percent"),
  progressTrack: document.getElementById("progress-track"),
  progressFill: document.getElementById("progress-fill"),
  sortUpcomingBtn: document.getElementById("sort-upcoming"),
  sortCalendarBtn: document.getElementById("sort-calendar"),
  festivalGrid: document.getElementById("festival-grid"),
};

const cardRefs = new Map();

/* ==========================================================================
   Backdrop Crossfade & Fallback Handling
   ========================================================================== */

function setupBackdropImageHandlers(imgEl) {
  imgEl.addEventListener("error", () => {
    imgEl.classList.add("is-error");
    imgEl.classList.remove("is-visible");
  });

  imgEl.addEventListener("load", () => {
    imgEl.classList.remove("is-error");
  });
}

setupBackdropImageHandlers(dom.backdropImgA);
setupBackdropImageHandlers(dom.backdropImgB);

function applyThemeAndBackdrop(festival) {
  const root = document.documentElement;
  root.style.setProperty("--accent", festival.accent);
  root.style.setProperty("--accent-rgb", festival.accentRgb);
  root.style.setProperty("--fallback-gradient", festival.fallbackGradient);

  if (state.currentBackdropImage === festival.image) {
    return;
  }
  state.currentBackdropImage = festival.image;

  const incoming =
    state.activeBackdropSlot === "a" ? dom.backdropImgB : dom.backdropImgA;
  const outgoing =
    state.activeBackdropSlot === "a" ? dom.backdropImgA : dom.backdropImgB;

  incoming.classList.remove("is-error");
  incoming.style.objectPosition = festival.imagePosition || "center center";

  const showIncoming = () => {
    incoming.classList.add("is-visible");
    outgoing.classList.remove("is-visible");
    state.activeBackdropSlot = state.activeBackdropSlot === "a" ? "b" : "a";
  };

  incoming.onload = showIncoming;
  incoming.src = festival.image;

  if (incoming.complete && incoming.naturalWidth > 0) {
    showIncoming();
  }
}

function preloadFestivalImages() {
  FESTIVAL_CONFIG.forEach((festival) => {
    const img = new Image();
    img.src = festival.image;
  });
}

/* ==========================================================================
   Card Rendering & Updates
   ========================================================================== */

function getSortedFestivals(statusesById) {
  if (state.sortMode === "calendar") {
    return [...FESTIVAL_CONFIG];
  }
  return [...FESTIVAL_CONFIG].sort((a, b) => {
    const sa = statusesById.get(a.id);
    const sb = statusesById.get(b.id);
    if (sa.isToday !== sb.isToday) return sa.isToday ? -1 : 1;
    return sa.diffMs - sb.diffMs;
  });
}

function buildFestivalCards(orderedFestivals) {
  dom.festivalGrid.innerHTML = "";
  cardRefs.clear();

  orderedFestivals.forEach((festival) => {
    const card = document.createElement("button");
    card.type = "button";
    card.className = "festival-card";
    card.setAttribute("role", "tab");
    card.dataset.festivalId = festival.id;
    card.style.setProperty("--card-accent-rgb", festival.accentRgb);

    const thumb = document.createElement("div");
    thumb.className = "card-thumb";

    const fallback = document.createElement("div");
    fallback.className = "card-thumb-fallback";
    fallback.style.background = festival.fallbackGradient;

    const img = document.createElement("img");
    img.className = "card-thumb-img";
    img.src = festival.image;
    img.alt = festival.name;
    img.loading = "lazy";
    img.addEventListener("error", () => img.classList.add("is-error"));

    thumb.append(fallback, img);

    const body = document.createElement("div");
    body.className = "card-body";

    const top = document.createElement("div");
    top.className = "card-top";

    const nameEl = document.createElement("span");
    nameEl.className = "card-name";
    nameEl.textContent = festival.shortName;

    const badgeEl = document.createElement("span");
    badgeEl.className = "card-badge";
    badgeEl.hidden = true;

    top.append(nameEl, badgeEl);

    const dateEl = document.createElement("span");
    dateEl.className = "card-date";

    const remainingEl = document.createElement("span");
    remainingEl.className = "card-remaining";

    body.append(top, dateEl, remainingEl);
    card.append(thumb, body);

    card.addEventListener("click", () => {
      selectFestival(festival.id);
    });

    dom.festivalGrid.appendChild(card);
    cardRefs.set(festival.id, { card, badgeEl, dateEl, remainingEl });
  });
}

function formatCompactRemaining(status) {
  if (status.isToday) return "Happening Today";
  if (status.days > 0) {
    return `${status.days}d ${formatPad(status.hours)}h ${formatPad(status.minutes)}m`;
  }
  return `${formatPad(status.hours)}h ${formatPad(status.minutes)}m ${formatPad(status.seconds)}s`;
}

/* ==========================================================================
   Selection & Date Editor Actions
   ========================================================================== */

function selectFestival(id, { closeEditor = true } = {}) {
  state.selectedId = id;
  saveJsonStorage(STORAGE_KEYS.selectedId, id);
  if (closeEditor) {
    setDateEditorOpen(false);
  }
  render();
}

function setDateEditorOpen(isOpen) {
  state.isEditorOpen = isOpen;
  dom.dateEditorPanel.hidden = !isOpen;
  dom.toggleDateEditor.setAttribute("aria-expanded", String(isOpen));
}

dom.toggleDateEditor.addEventListener("click", () => {
  const nextOpen = !state.isEditorOpen;
  if (nextOpen) {
    const festival = getSelectedFestival();
    const status = getFestivalStatus(festival, new Date(), state.customDates);
    dom.customDateInput.value = status.iso;
  }
  setDateEditorOpen(nextOpen);
});

dom.dateEditorForm.addEventListener("submit", (event) => {
  event.preventDefault();
  const festival = getSelectedFestival();
  const chosenIso = dom.customDateInput.value;
  if (!festival.adjustable || !isValidIsoDate(chosenIso)) return;

  state.customDates[festival.id] = chosenIso;
  saveJsonStorage(STORAGE_KEYS.customDates, state.customDates);
  setDateEditorOpen(false);
  render();
});

dom.resetDateBtn.addEventListener("click", () => {
  const festival = getSelectedFestival();
  delete state.customDates[festival.id];
  saveJsonStorage(STORAGE_KEYS.customDates, state.customDates);
  setDateEditorOpen(false);
  render();
});

dom.nextUpBanner.addEventListener("click", () => {
  const { nextUpFestival } = computeAllStatuses(new Date());
  if (nextUpFestival) {
    selectFestival(nextUpFestival.id);
    window.scrollTo({ top: 0, behavior: "smooth" });
  }
});

dom.sortUpcomingBtn.addEventListener("click", () => {
  state.sortMode = "upcoming";
  saveJsonStorage(STORAGE_KEYS.sortMode, "upcoming");
  render();
});

dom.sortCalendarBtn.addEventListener("click", () => {
  state.sortMode = "calendar";
  saveJsonStorage(STORAGE_KEYS.sortMode, "calendar");
  render();
});

/* ==========================================================================
   Main Render Loop
   ========================================================================== */

function computeAllStatuses(now) {
  const statusesById = new Map();
  let nextUpFestival = null;
  let nextUpStatus = null;

  FESTIVAL_CONFIG.forEach((festival) => {
    const status = getFestivalStatus(festival, now, state.customDates);
    statusesById.set(festival.id, status);

    if (!nextUpStatus) {
      nextUpFestival = festival;
      nextUpStatus = status;
    } else if (status.isToday && !nextUpStatus.isToday) {
      nextUpFestival = festival;
      nextUpStatus = status;
    } else if (status.isToday === nextUpStatus.isToday && status.diffMs < nextUpStatus.diffMs) {
      nextUpFestival = festival;
      nextUpStatus = status;
    }
  });

  return { statusesById, nextUpFestival, nextUpStatus };
}

function getSelectedFestival(fallbackFestival = FESTIVAL_CONFIG[0]) {
  return (
    FESTIVAL_CONFIG.find((item) => item.id === state.selectedId) ||
    fallbackFestival
  );
}

function render() {
  const now = new Date();

  // Clean up any expired custom dates so rollovers stay tidy
  let customChanged = false;
  Object.keys(state.customDates).forEach((id) => {
    const iso = state.customDates[id];
    if (!isValidIsoDate(iso) || now >= addDays(parseLocalDate(iso), 1)) {
      delete state.customDates[id];
      customChanged = true;
    }
  });
  if (customChanged) {
    saveJsonStorage(STORAGE_KEYS.customDates, state.customDates);
  }

  // Local time readout
  dom.localClock.textContent = new Intl.DateTimeFormat(undefined, {
    dateStyle: "medium",
    timeStyle: "medium",
  }).format(now);

  const { statusesById, nextUpFestival, nextUpStatus } = computeAllStatuses(now);

  // Default initial selection to whichever festival is Next Up
  if (!state.selectedId || !statusesById.has(state.selectedId)) {
    state.selectedId = nextUpFestival.id;
  }

  const selectedFestival = getSelectedFestival(nextUpFestival);
  const selectedStatus = statusesById.get(selectedFestival.id);

  // Update "Next Up" header banner
  const isViewingNextUp = selectedFestival.id === nextUpFestival.id;
  dom.nextUpBanner.classList.toggle("is-focused", isViewingNextUp);
  dom.nextUpLabel.textContent = nextUpStatus.isToday ? "Today" : "Next Up";
  dom.nextUpValue.textContent = nextUpStatus.isToday
    ? `${nextUpFestival.name} — Celebrating Today!`
    : `${nextUpFestival.name} in ${nextUpStatus.days}d ${formatPad(nextUpStatus.hours)}h ${formatPad(nextUpStatus.minutes)}m`;
  dom.nextUpAction.textContent = isViewingNextUp ? "Viewing" : "Focus";

  // Update background & theme tokens
  applyThemeAndBackdrop(selectedFestival);

  // Update Hero Stage
  dom.heroTradition.textContent = selectedFestival.tradition;
  dom.heroTitle.textContent = selectedFestival.name;
  dom.heroSubtitle.textContent = selectedFestival.subtitle;
  dom.heroTargetDate.textContent = formatLongDate(selectedStatus.targetDate);
  dom.heroDateNote.textContent = selectedFestival.dateNote
    ? `• ${selectedFestival.dateNote}`
    : "";

  if (selectedStatus.isToday) {
    dom.heroStatus.hidden = false;
    dom.heroStatus.textContent = "Today";
    dom.heroStatus.classList.add("is-today");
  } else if (isViewingNextUp) {
    dom.heroStatus.hidden = false;
    dom.heroStatus.textContent = "Next Up";
    dom.heroStatus.classList.remove("is-today");
  } else {
    dom.heroStatus.hidden = true;
  }

  dom.heroCustomBadge.hidden = !selectedStatus.isCustom;

  // Date editor visibility for lunar/cultural dates
  dom.toggleDateEditor.hidden = !selectedFestival.adjustable;
  if (!selectedFestival.adjustable && state.isEditorOpen) {
    setDateEditorOpen(false);
  }
  dom.resetDateBtn.disabled = !selectedStatus.isCustom;
  dom.dateEditorHint.textContent = `Adjust the local or lunar date for ${selectedFestival.name}.`;

  // Celebration banner when festival is today
  dom.celebrationBanner.hidden = !selectedStatus.isToday;
  if (selectedStatus.isToday) {
    dom.celebrationMessage.textContent = `Happy ${selectedFestival.name}! Celebrating today — rolls over automatically after midnight.`;
  }

  // Live 4-unit digits
  dom.cdDays.textContent = formatPad(selectedStatus.days);
  dom.cdHours.textContent = formatPad(selectedStatus.hours);
  dom.cdMinutes.textContent = formatPad(selectedStatus.minutes);
  dom.cdSeconds.textContent = formatPad(selectedStatus.seconds);

  // Annual countdown progress bar
  const cycleMs = 365 * 24 * 60 * 60 * 1000;
  const pct = selectedStatus.isToday
    ? 100
    : Math.max(0, Math.min(100, Math.round((1 - selectedStatus.diffMs / cycleMs) * 100)));
  dom.progressLabel.textContent = selectedStatus.isToday
    ? "Festival day has arrived"
    : `Year-cycle proximity to ${selectedFestival.shortName}`;
  dom.progressPercent.textContent = `${pct}%`;
  dom.progressFill.style.width = `${pct}%`;
  dom.progressTrack.setAttribute("aria-valuenow", String(pct));

  // Sort buttons
  dom.sortUpcomingBtn.classList.toggle("is-active", state.sortMode === "upcoming");
  dom.sortCalendarBtn.classList.toggle("is-active", state.sortMode === "calendar");

  // Rebuild card list only when ordering changes
  const ordered = getSortedFestivals(statusesById);
  const signature = ordered.map((f) => f.id).join("|");
  if (signature !== state.cardOrderSignature) {
    state.cardOrderSignature = signature;
    buildFestivalCards(ordered);
  }

  // Update each card's live state in place
  ordered.forEach((festival) => {
    const ref = cardRefs.get(festival.id);
    if (!ref) return;
    const status = statusesById.get(festival.id);
    const isActive = festival.id === selectedFestival.id;
    const isNextUp = festival.id === nextUpFestival.id;

    ref.card.classList.toggle("is-active", isActive);
    ref.card.setAttribute("aria-selected", String(isActive));

    if (status.isToday) {
      ref.badgeEl.hidden = false;
      ref.badgeEl.textContent = "Today";
      ref.badgeEl.classList.add("is-today");
    } else if (isNextUp) {
      ref.badgeEl.hidden = false;
      ref.badgeEl.textContent = "Next Up";
      ref.badgeEl.classList.remove("is-today");
    } else {
      ref.badgeEl.hidden = true;
    }

    const customTag = status.isCustom ? " (Custom)" : "";
    ref.dateEl.textContent = `${formatShortDate(status.targetDate)}${customTag}`;
    ref.remainingEl.textContent = formatCompactRemaining(status);
  });
}

// Initialize & tick every second
render();
preloadFestivalImages();
setInterval(render, 1000);
