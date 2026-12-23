/* =====================================================================
   LowerThird Studio — Creator Overlay Builder
   ===================================================================== */

const STORAGE_KEY = "lowerthird_studio_v1";

const PLATFORMS = {
  youtube: {
    name: "YouTube",
    cta: "SUBSCRIBE",
    done: "SUBSCRIBED",
    handle: "@yourhandle • Subscribe for more!",
    accent1: "#22a7ff",
    accent2: "#ff8c1a",
    btnBg: "#ff0033",
    secondary: "bell",
    badge: `<svg viewBox="0 0 24 24" width="12" height="12" fill="currentColor"><path d="M9.5 15.5v-7l6 3.5-6 3.5z"/></svg>`,
  },
  twitch: {
    name: "Twitch",
    cta: "FOLLOW",
    done: "FOLLOWING",
    handle: "twitch.tv/yourchannel",
    accent1: "#9146ff",
    accent2: "#00f5d4",
    btnBg: "#9146ff",
    secondary: "heart",
    badge: `<svg viewBox="0 0 24 24" width="12" height="12" fill="currentColor"><path d="M4 3h16v11l-4 4h-4l-3 3H7v-3H4V3zm3 2v10h3v2.5L12.5 15H16l2-2V5H7zm4 2h2v5h-2V7zm4 0h2v5h-2V7z"/></svg>`,
  },
  kick: {
    name: "Kick",
    cta: "FOLLOW",
    done: "FOLLOWING",
    handle: "kick.com/yourchannel",
    accent1: "#53fc18",
    accent2: "#00d4ff",
    btnBg: "#2ec400",
    secondary: "heart",
    badge: `<svg viewBox="0 0 24 24" width="12" height="12" fill="currentColor"><path d="M5 3h5v6l6-6h4l-7 8 7 10h-4l-6-8v8H5V3z"/></svg>`,
  },
  instagram: {
    name: "Instagram",
    cta: "FOLLOW",
    done: "FOLLOWING",
    handle: "@yourinstagram",
    accent1: "#f58529",
    accent2: "#dd2a7b",
    btnBg: "#dd2a7b",
    secondary: "heart",
    badge: `<svg viewBox="0 0 24 24" width="12" height="12" fill="none" stroke="currentColor" stroke-width="2.4"><rect x="3" y="3" width="18" height="18" rx="5"/><circle cx="12" cy="12" r="4"/></svg>`,
  },
  tiktok: {
    name: "TikTok",
    cta: "FOLLOW",
    done: "FOLLOWING",
    handle: "@yourtiktok",
    accent1: "#00f2ea",
    accent2: "#ff0050",
    btnBg: "#ff0050",
    secondary: "heart",
    badge: `<svg viewBox="0 0 24 24" width="12" height="12" fill="currentColor"><path d="M16 3v2.5a4.5 4.5 0 0 0 4 4V12a7 7 0 0 1-4-1.3V16a5 5 0 1 1-5-5v2.6a2.4 2.4 0 1 0 2.4 2.4V3H16z"/></svg>`,
  },
  x: {
    name: "X / Twitter",
    cta: "FOLLOW",
    done: "FOLLOWING",
    handle: "@yourhandle",
    accent1: "#1d9bf0",
    accent2: "#ffffff",
    btnBg: "#1d9bf0",
    secondary: "bell",
    badge: `<svg viewBox="0 0 24 24" width="11" height="11" fill="currentColor"><path d="M18.2 3h3.3l-7.2 8.2L22.8 21h-6.6l-5.2-6.8L5 21H1.7l7.7-8.8L1.2 3h6.8l4.7 6.2L18.2 3z"/></svg>`,
  },
  discord: {
    name: "Discord",
    cta: "JOIN",
    done: "JOINED",
    handle: "discord.gg/yourserver",
    accent1: "#5865f2",
    accent2: "#00d4ff",
    btnBg: "#5865f2",
    secondary: "bell",
    badge: `<svg viewBox="0 0 24 24" width="12" height="12" fill="currentColor"><path d="M20 5a16 16 0 0 0-4-1.2l-.5 1a14 14 0 0 0-7 0L8 3.8A16 16 0 0 0 4 5C1.8 8.4 1.2 11.7 1.5 15a16 16 0 0 0 5 2.5l1-1.6a10 10 0 0 1-1.6-.8l.4-.3a11 11 0 0 0 11.4 0l.4.3a10 10 0 0 1-1.6.8l1 1.6a16 16 0 0 0 5-2.5c.4-3.8-.6-7.1-2.5-10zM8.5 13.5c-.8 0-1.5-.8-1.5-1.7s.7-1.7 1.5-1.7 1.5.8 1.5 1.7-.7 1.7-1.5 1.7zm7 0c-.8 0-1.5-.8-1.5-1.7s.7-1.7 1.5-1.7 1.5.8 1.5 1.7-.7 1.7-1.5 1.7z"/></svg>`,
  },
  spotify: {
    name: "Spotify",
    cta: "FOLLOW",
    done: "FOLLOWING",
    handle: "Listen on Spotify",
    accent1: "#1db954",
    accent2: "#1ed760",
    btnBg: "#1db954",
    secondary: "heart",
    badge: `<svg viewBox="0 0 24 24" width="12" height="12" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"><path d="M4 9a13 13 0 0 1 16 0"/><path d="M6 13a10 10 0 0 1 12 0"/><path d="M8 17a7 7 0 0 1 8 0"/></svg>`,
  },
  github: {
    name: "GitHub",
    cta: "STAR",
    done: "STARRED",
    handle: "github.com/yourname",
    accent1: "#58a6ff",
    accent2: "#bc8cff",
    btnBg: "#238636",
    secondary: "bell",
    badge: `<svg viewBox="0 0 24 24" width="12" height="12" fill="currentColor"><path d="M12 2a10 10 0 0 0-3.2 19.5c.5.1.7-.2.7-.5v-1.7c-2.8.6-3.4-1.3-3.4-1.3-.5-1.2-1.1-1.5-1.1-1.5-.9-.6.1-.6.1-.6 1 .1 1.5 1 1.5 1 .9 1.5 2.4 1.1 3 .8.1-.6.3-1.1.6-1.3-2.2-.3-4.6-1.1-4.6-5 0-1.1.4-2 1-2.7-.1-.2-.4-1.3.1-2.7 0 0 .8-.3 2.7 1a9.4 9.4 0 0 1 5 0c1.9-1.3 2.7-1 2.7-1 .5 1.4.2 2.5.1 2.7.6.7 1 1.6 1 2.7 0 3.9-2.4 4.7-4.6 5 .4.3.7.9.7 1.9V21c0 .3.2.6.7.5A10 10 0 0 0 12 2z"/></svg>`,
  },
  custom: {
    name: "Custom",
    cta: "JOIN NOW",
    done: "JOINED",
    handle: "Your custom tagline",
    accent1: "#22a7ff",
    accent2: "#ff8c1a",
    btnBg: "#ff0033",
    secondary: "bell",
    badge: `<svg viewBox="0 0 24 24" width="12" height="12" fill="currentColor"><path d="M12 2l2.9 6.2 6.8.7-5.1 4.6 1.5 6.7L12 16.8 5.9 20.2l1.5-6.7L2.3 8.9l6.8-.7L12 2z"/></svg>`,
  },
};

const THEMES = [
  { name: "Obsidian", cardBg: "#0e0f16", text: "#ffffff", muted: "#a6aec4", accent1: "#22a7ff", accent2: "#ff8c1a" },
  { name: "Neon Cyber", cardBg: "#0b0618", text: "#ffffff", muted: "#b7a6ff", accent1: "#00f5d4", accent2: "#ff007a" },
  { name: "Glass Light", cardBg: "#f2f5fb", text: "#111827", muted: "#4b5563", accent1: "#2563eb", accent2: "#06b6d4" },
  { name: "Sunset Fire", cardBg: "#1a0d12", text: "#fff7ed", muted: "#fdba74", accent1: "#ff4b1f", accent2: "#ff9068" },
  { name: "Emerald", cardBg: "#071a14", text: "#ecfdf5", muted: "#6ee7b7", accent1: "#10b981", accent2: "#06b6d4" },
  { name: "Minimal", cardBg: "#18181b", text: "#fafafa", muted: "#a1a1aa", accent1: "#52525b", accent2: "#a1a1aa" },
];

const CURSORS = {
  arrow: `<svg viewBox="0 0 28 28" width="28" height="28"><path d="M5.5 3.5l16 11.5-7.2 1.1-3.4 6.9-2.8-1.3 3.3-6.7-5.9-3.1z" fill="#fff" stroke="#0a0a0e" stroke-width="1.8" stroke-linejoin="round"/></svg>`,
  hand: `<svg viewBox="0 0 24 24" width="26" height="26"><path d="M9 11V4a1.5 1.5 0 0 1 3 0v5h1.5a1.5 1.5 0 0 1 1.5 1.5V12h1.2a1.5 1.5 0 0 1 1.5 1.5v.5h.8a1.5 1.5 0 0 1 1.5 1.5V17a5 5 0 0 1-5 5h-3.2a5 5 0 0 1-3.8-1.8L5.5 16a1.4 1.4 0 0 1 2-1.9L9 15.5V11z" fill="#fff" stroke="#0a0a0e" stroke-width="1.6" stroke-linejoin="round"/></svg>`,
  none: "",
};

const SECONDARY_ICONS = {
  bell: `<svg viewBox="0 0 24 24" width="21" height="21" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9"/><path d="M13.73 21a2 2 0 0 1-3.46 0"/></svg>`,
  heart: `<svg viewBox="0 0 24 24" width="21" height="21" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M20.8 4.6a5.5 5.5 0 0 0-7.8 0L12 5.7l-1-1.1a5.5 5.5 0 0 0-7.8 7.8l1 1.1L12 21.3l7.8-7.8 1-1.1a5.5 5.5 0 0 0 0-7.8z"/></svg>`,
};

const VERIFIED_ICONS = {
  check: `<svg viewBox="0 0 24 24" width="18" height="18"><circle cx="12" cy="12" r="10" fill="#a8b0c4"/><path d="M9.8 15.2l-3-3 1.4-1.4 1.6 1.6 5.2-5.2 1.4 1.4-6.6 6.6z" fill="#0e0f16"/></svg>`,
  star: `<svg viewBox="0 0 24 24" width="18" height="18" fill="#fbbf24"><path d="M12 2l2.9 6.2 6.8.7-5.1 4.6 1.5 6.7L12 16.8 5.9 20.2l1.5-6.7L2.3 8.9l6.8-.7L12 2z"/></svg>`,
  crown: `<svg viewBox="0 0 24 24" width="18" height="18" fill="#f59e0b"><path d="M3 18h18l-2-10-4.5 4L12 5l-2.5 7L5 8l-2 10z"/></svg>`,
  none: "",
};

const DEFAULT_STATE = {
  platform: "youtube",
  name: "YOUR CHANNEL",
  handle: "@yourhandle • Subscribe for more!",
  cta: "SUBSCRIBE",
  done: "SUBSCRIBED",
  avatar: "avatar.jpg",
  avatarShape: "circle",
  verified: "check",
  showBadge: true,
  showRing: true,
  showSecondary: true,
  cardStyle: "pill",
  font: "'Inter', sans-serif",
  position: "bottom-left",
  scale: 1,
  glow: 85,
  accent1: "#22a7ff",
  accent2: "#ff8c1a",
  btnBg: "#ff0033",
  cardBg: "#0e0f16",
  text: "#ffffff",
  muted: "#a6aec4",
  entry: "pop",
  cursorStyle: "arrow",
  particles: "burst",
  speed: 1,
  hold: 2,
  loop: true,
  sound: false,
  bg: "bg-dark",
  guides: false,
};

let state = { ...DEFAULT_STATE };
let timers = [];
let audioCtx = null;

/* =====================================================================
   DOM References
   ===================================================================== */
const el = {
  stage: document.getElementById("stage"),
  safeGuides: document.getElementById("safeGuides"),
  lt: document.getElementById("lowerThird"),
  ltCard: document.getElementById("ltCard"),
  avatarWrap: document.getElementById("avatarWrap"),
  avatarRing: document.getElementById("avatarRing"),
  avatarImg: document.getElementById("avatarImg"),
  avatarPreviewSmall: document.getElementById("avatarPreviewSmall"),
  platformBadge: document.getElementById("platformBadge"),
  channelName: document.getElementById("channelName"),
  channelHandle: document.getElementById("channelHandle"),
  verifiedIcon: document.getElementById("verifiedIcon"),
  subBtn: document.getElementById("subBtn"),
  subRipple: document.getElementById("subRipple"),
  subTextDefault: document.getElementById("subTextDefault"),
  subTextDone: document.getElementById("subTextDone"),
  subParticles: document.getElementById("subParticles"),
  secondaryWrap: document.getElementById("secondaryWrap"),
  bellBtn: document.getElementById("bellBtn"),
  secondaryIcon: document.getElementById("secondaryIcon"),
  cursor: document.getElementById("cursor"),
  toast: document.getElementById("toast"),
  platformGrid: document.getElementById("platformGrid"),
  themeGrid: document.getElementById("themeGrid"),

  // Controls
  replayBtn: document.getElementById("replayBtn"),
  randomBtn: document.getElementById("randomBtn"),
  loopToggle: document.getElementById("loopToggle"),
  soundToggle: document.getElementById("soundToggle"),
  toggleSidebarBtn: document.getElementById("toggleSidebarBtn"),
  showUiBtn: document.getElementById("showUiBtn"),

  nameInput: document.getElementById("nameInput"),
  handleInput: document.getElementById("handleInput"),
  ctaInput: document.getElementById("ctaInput"),
  doneInput: document.getElementById("doneInput"),
  avatarDropzone: document.getElementById("avatarDropzone"),
  avatarFileInput: document.getElementById("avatarFileInput"),
  resetAvatarBtn: document.getElementById("resetAvatarBtn"),
  avatarShapeSelect: document.getElementById("avatarShapeSelect"),
  verifiedSelect: document.getElementById("verifiedSelect"),
  showBadgeToggle: document.getElementById("showBadgeToggle"),
  showRingToggle: document.getElementById("showRingToggle"),
  showSecondaryToggle: document.getElementById("showSecondaryToggle"),

  cardStyleSelect: document.getElementById("cardStyleSelect"),
  fontSelect: document.getElementById("fontSelect"),
  positionSelect: document.getElementById("positionSelect"),
  scaleRange: document.getElementById("scaleRange"),
  scaleVal: document.getElementById("scaleVal"),
  glowRange: document.getElementById("glowRange"),
  glowVal: document.getElementById("glowVal"),

  colorAccent1: document.getElementById("colorAccent1"),
  colorAccent2: document.getElementById("colorAccent2"),
  colorButton: document.getElementById("colorButton"),
  colorCardBg: document.getElementById("colorCardBg"),
  colorText: document.getElementById("colorText"),
  colorMuted: document.getElementById("colorMuted"),

  entrySelect: document.getElementById("entrySelect"),
  cursorSelect: document.getElementById("cursorSelect"),
  particleSelect: document.getElementById("particleSelect"),
  speedRange: document.getElementById("speedRange"),
  speedVal: document.getElementById("speedVal"),
  holdRange: document.getElementById("holdRange"),
  holdVal: document.getElementById("holdVal"),
  guidesToggle: document.getElementById("guidesToggle"),

  exportHtmlBtn: document.getElementById("exportHtmlBtn"),
  copyObsUrlBtn: document.getElementById("copyObsUrlBtn"),
  copyShareUrlBtn: document.getElementById("copyShareUrlBtn"),
  copyEmbedBtn: document.getElementById("copyEmbedBtn"),
  exportJsonBtn: document.getElementById("exportJsonBtn"),
  importJsonBtn: document.getElementById("importJsonBtn"),
  importJsonInput: document.getElementById("importJsonInput"),
  resetAllBtn: document.getElementById("resetAllBtn"),
};

/* =====================================================================
   Utilities
   ===================================================================== */
function showToast(msg) {
  el.toast.textContent = msg;
  el.toast.classList.add("show");
  clearTimeout(showToast._t);
  showToast._t = setTimeout(() => el.toast.classList.remove("show"), 2200);
}

function saveState() {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  } catch {
    // ignore quota errors for huge uploaded avatars
  }
}

function loadState() {
  // Check URL hash config first (for shared / OBS links)
  const params = new URLSearchParams(window.location.search);
  if (params.get("obs") === "1") {
    document.body.classList.add("obs-mode");
  }
  const preset = params.get("preset");
  if (window.location.hash.startsWith("#cfg=")) {
    try {
      const encoded = window.location.hash.slice(5);
      const parsed = JSON.parse(decodeURIComponent(escape(atob(encoded))));
      state = { ...DEFAULT_STATE, ...parsed };
      if (params.get("obs") === "1") state.bg = "bg-transparent";
      return;
    } catch {
      // fall through to localStorage
    }
  }
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (raw) state = { ...DEFAULT_STATE, ...JSON.parse(raw) };
  } catch {
    // ignore
  }
  // Apply quick-start preset from landing page link if provided
  if (preset === "youtube") {
    Object.assign(state, { platform: "youtube", cta: "SUBSCRIBE", done: "SUBSCRIBED", handle: "@yourhandle • Subscribe for more!", accent1: "#22a7ff", accent2: "#ff8c1a", btnBg: "#ff0033", cardStyle: "pill", cardBg: "#0e0f16" });
  } else if (preset === "twitch") {
    Object.assign(state, { platform: "twitch", cta: "FOLLOW", done: "FOLLOWING", handle: "twitch.tv/yourchannel", accent1: "#9146ff", accent2: "#00f5d4", btnBg: "#9146ff", cardStyle: "rounded", cardBg: "#120c20" });
  } else if (preset === "neon") {
    Object.assign(state, { platform: "youtube", cta: "SUBSCRIBE", done: "SUBSCRIBED", accent1: "#00f5d4", accent2: "#ff007a", btnBg: "#ff007a", cardStyle: "neon", particles: "confetti", cardBg: "#0b0618", glow: 100 });
  } else if (preset === "minimal") {
    Object.assign(state, { platform: "custom", cta: "FOLLOW", done: "FOLLOWING", handle: "Creator • Podcast • Tutorials", accent1: "#52525b", accent2: "#a1a1aa", btnBg: "#27272a", cardStyle: "glass", cardBg: "#18181b", glow: 35, showRing: false });
  }
}

function encodeConfigUrl(obsMode = false) {
  const lite = { ...state };
  if (lite.avatar && lite.avatar.startsWith("data:") && lite.avatar.length > 8000) {
    lite.avatar = "avatar.jpg";
  }
  const b64 = btoa(unescape(encodeURIComponent(JSON.stringify(lite))));
  const base = window.location.href.split("#")[0].split("?")[0];
  return obsMode ? `${base}?obs=1#cfg=${b64}` : `${base}#cfg=${b64}`;
}

/* =====================================================================
   Web Audio SFX (zero external files)
   ===================================================================== */
function playTone(freq, duration = 0.08, type = "sine", gainVal = 0.08) {
  if (!state.sound) return;
  try {
    if (!audioCtx) audioCtx = new (window.AudioContext || window.webkitAudioContext)();
    const osc = audioCtx.createOscillator();
    const gain = audioCtx.createGain();
    osc.type = type;
    osc.frequency.setValueAtTime(freq, audioCtx.currentTime);
    gain.gain.setValueAtTime(gainVal, audioCtx.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.0001, audioCtx.currentTime + duration);
    osc.connect(gain);
    gain.connect(audioCtx.destination);
    osc.start();
    osc.stop(audioCtx.currentTime + duration);
  } catch {
    // ignore autoplay restrictions
  }
}

/* =====================================================================
   Render State to UI & Lower Third
   ===================================================================== */
function applyState() {
  const root = document.documentElement.style;
  root.setProperty("--accent-1", state.accent1);
  root.setProperty("--accent-2", state.accent2);
  root.setProperty("--btn-bg", state.btnBg);
  root.setProperty("--card-bg", state.cardBg);
  root.setProperty("--text", state.text);
  root.setProperty("--muted", state.muted);
  root.setProperty("--lt-font", state.font);
  root.setProperty("--lt-scale", state.scale);
  root.setProperty("--glow-opacity", state.glow / 100);

  el.channelName.textContent = state.name || "YOUR CHANNEL";
  el.channelHandle.textContent = state.handle || "";
  el.subTextDefault.textContent = state.cta || "SUBSCRIBE";
  el.subTextDone.textContent = state.done || "SUBSCRIBED";

  el.avatarImg.src = state.avatar || "avatar.jpg";
  el.avatarPreviewSmall.src = state.avatar || "avatar.jpg";
  el.avatarWrap.className = `avatar-wrap shape-${state.avatarShape}`;
  el.avatarRing.classList.toggle("hidden", !state.showRing);

  const plat = PLATFORMS[state.platform] || PLATFORMS.youtube;
  el.platformBadge.innerHTML = plat.badge;
  el.platformBadge.classList.toggle("hidden", !state.showBadge);
  el.secondaryIcon.innerHTML = SECONDARY_ICONS[plat.secondary] || SECONDARY_ICONS.bell;
  el.secondaryWrap.classList.toggle("hidden", !state.showSecondary);

  el.verifiedIcon.innerHTML = VERIFIED_ICONS[state.verified] || "";
  el.cursor.innerHTML = CURSORS[state.cursorStyle] || "";

  el.lt.classList.remove("style-pill", "style-rounded", "style-sharp", "style-glass", "style-neon");
  el.lt.classList.add(`style-${state.cardStyle}`);

  el.lt.classList.remove("anim-pop", "anim-slide-up", "anim-slide-left", "anim-slide-right", "anim-zoom");
  el.lt.classList.add(`anim-${state.entry}`);

  el.stage.className = `stage pos-${state.position}`;
  el.safeGuides.classList.toggle("visible", state.guides);

  document.body.classList.remove("bg-dark", "bg-green", "bg-blue", "bg-transparent");
  document.body.classList.add(state.bg);

  // Sync sidebar inputs
  el.nameInput.value = state.name;
  el.handleInput.value = state.handle;
  el.ctaInput.value = state.cta;
  el.doneInput.value = state.done;
  el.avatarShapeSelect.value = state.avatarShape;
  el.verifiedSelect.value = state.verified;
  el.showBadgeToggle.checked = state.showBadge;
  el.showRingToggle.checked = state.showRing;
  el.showSecondaryToggle.checked = state.showSecondary;

  el.cardStyleSelect.value = state.cardStyle;
  el.fontSelect.value = state.font;
  el.positionSelect.value = state.position;
  el.scaleRange.value = state.scale;
  el.scaleVal.textContent = `${Number(state.scale).toFixed(2)}×`;
  el.glowRange.value = state.glow;
  el.glowVal.textContent = `${state.glow}%`;

  el.colorAccent1.value = state.accent1;
  el.colorAccent2.value = state.accent2;
  el.colorButton.value = state.btnBg;
  el.colorCardBg.value = state.cardBg;
  el.colorText.value = state.text;
  el.colorMuted.value = state.muted;

  el.entrySelect.value = state.entry;
  el.cursorSelect.value = state.cursorStyle;
  el.particleSelect.value = state.particles;
  el.speedRange.value = state.speed;
  el.speedVal.textContent = `${Number(state.speed).toFixed(1)}×`;
  el.holdRange.value = state.hold;
  el.holdVal.textContent = `${Number(state.hold).toFixed(1)}s`;
  el.loopToggle.checked = state.loop;
  el.soundToggle.checked = state.sound;
  el.guidesToggle.checked = state.guides;

  document.querySelectorAll(".bg-btn").forEach((b) => {
    b.classList.toggle("active", b.dataset.bg === state.bg);
  });
  document.querySelectorAll(".platform-card").forEach((b) => {
    b.classList.toggle("active", b.dataset.platform === state.platform);
  });

  saveState();
}

/* =====================================================================
   Animation Engine
   ===================================================================== */
function schedule(fn, delay) {
  const id = setTimeout(fn, delay / Math.max(0.25, state.speed));
  timers.push(id);
  return id;
}

function clearTimers() {
  timers.forEach((id) => clearTimeout(id));
  timers = [];
}

function getCursorTarget(target) {
  const cardRect = el.ltCard.getBoundingClientRect();
  const rect = target.getBoundingClientRect();
  const s = Number(state.scale) || 1;
  return {
    x: (rect.left - cardRect.left + rect.width * 0.56) / s,
    y: (rect.top - cardRect.top + rect.height * 0.58) / s,
  };
}

function moveCursor(x, y, scale = 1) {
  el.cursor.style.transform = `translate(${x}px, ${y}px) scale(${scale})`;
}

function spawnParticles() {
  el.subParticles.innerHTML = "";
  if (state.particles === "none") return;

  const colors = [state.accent1, state.accent2, state.btnBg, "#ffffff", "#ffd166"];
  const count = state.particles === "confetti" ? 18 : 12;

  for (let i = 0; i < count; i++) {
    const dot = document.createElement("span");
    dot.className = state.particles === "confetti" ? "particle confetti" : "particle";
    const angle = (Math.PI * 2 * i) / count + (Math.random() - 0.5) * 0.35;
    const dist = 36 + Math.random() * 34;
    dot.style.setProperty("--dx", `${Math.cos(angle) * dist}px`);
    dot.style.setProperty("--dy", `${Math.sin(angle) * dist}px`);
    dot.style.background = colors[i % colors.length];
    el.subParticles.appendChild(dot);
  }
}

function resetAnim() {
  clearTimers();
  el.lt.classList.remove("enter", "expand", "exit");
  el.subBtn.classList.remove("pressing", "subscribed");
  el.subRipple.classList.remove("animate");
  el.subParticles.innerHTML = "";
  el.bellBtn.classList.remove("pressing", "active", "ringing");
  el.cursor.classList.remove("visible");
  moveCursor(440, 110, 1);
}

function playAnimation() {
  resetAnim();
  const hasCursor = state.cursorStyle !== "none";
  const hasSecondary = state.showSecondary;

  schedule(() => {
    el.lt.classList.add("enter");
    playTone(320, 0.08, "triangle", 0.05);
  }, 150);

  schedule(() => {
    el.lt.classList.add("expand");
  }, 550);

  if (hasCursor) {
    schedule(() => {
      const p = getCursorTarget(el.subBtn);
      el.cursor.classList.add("visible");
      moveCursor(p.x, p.y, 1);
    }, 1350);
  }

  schedule(() => {
    if (hasCursor) {
      const p = getCursorTarget(el.subBtn);
      moveCursor(p.x, p.y, 0.84);
    }
    el.subBtn.classList.add("pressing");
    el.subRipple.classList.remove("animate");
    void el.subRipple.offsetWidth;
    el.subRipple.classList.add("animate");
  }, 2050);

  schedule(() => {
    if (hasCursor) {
      const p = getCursorTarget(el.subBtn);
      moveCursor(p.x, p.y, 1);
    }
    el.subBtn.classList.remove("pressing");
    el.subBtn.classList.add("subscribed");
    spawnParticles();
    playTone(580, 0.12, "sine", 0.08);
  }, 2220);

  let endTime = 2600;
  if (hasSecondary) {
    if (hasCursor) {
      schedule(() => {
        const p = getCursorTarget(el.bellBtn);
        moveCursor(p.x, p.y, 1);
      }, 2700);
    }
    schedule(() => {
      if (hasCursor) {
        const p = getCursorTarget(el.bellBtn);
        moveCursor(p.x, p.y, 0.84);
      }
      el.bellBtn.classList.add("pressing");
    }, 3350);
    schedule(() => {
      if (hasCursor) {
        const p = getCursorTarget(el.bellBtn);
        moveCursor(p.x, p.y, 1);
      }
      el.bellBtn.classList.remove("pressing");
      el.bellBtn.classList.add("active", "ringing");
      playTone(880, 0.22, "sine", 0.07);
    }, 3520);
    endTime = 4100;
  }

  if (hasCursor) {
    schedule(() => {
      moveCursor(560, 120, 1);
      el.cursor.classList.remove("visible");
    }, endTime);
  }

  const holdMs = Math.max(1000, state.hold * 1000);
  schedule(() => {
    el.lt.classList.remove("expand");
  }, endTime + holdMs);

  schedule(() => {
    el.lt.classList.add("exit");
    el.lt.classList.remove("enter");
  }, endTime + holdMs + 480);

  schedule(() => {
    if (state.loop) playAnimation();
  }, endTime + holdMs + 1450);
}

/* =====================================================================
   Build Platform & Theme Grids
   ===================================================================== */
function buildGrids() {
  Object.entries(PLATFORMS).forEach(([key, p]) => {
    const btn = document.createElement("button");
    btn.className = "platform-card";
    btn.dataset.platform = key;
    btn.innerHTML = `<span class="plat-dot" style="background:${p.btnBg}">${p.badge}</span><span>${p.name}</span>`;
    btn.addEventListener("click", () => {
      state.platform = key;
      state.cta = p.cta;
      state.done = p.done;
      state.handle = p.handle;
      state.accent1 = p.accent1;
      state.accent2 = p.accent2;
      state.btnBg = p.btnBg;
      applyState();
      playAnimation();
      showToast(`${p.name} preset applied`);
    });
    el.platformGrid.appendChild(btn);
  });

  THEMES.forEach((t) => {
    const btn = document.createElement("button");
    btn.className = "theme-card";
    btn.innerHTML = `<span class="theme-swatch" style="background:linear-gradient(135deg,${t.accent1},${t.accent2})"></span><span>${t.name}</span>`;
    btn.addEventListener("click", () => {
      state.cardBg = t.cardBg;
      state.text = t.text;
      state.muted = t.muted;
      state.accent1 = t.accent1;
      state.accent2 = t.accent2;
      applyState();
      showToast(`${t.name} theme applied`);
    });
    el.themeGrid.appendChild(btn);
  });
}

/* =====================================================================
   Exporters
   ===================================================================== */
function downloadFile(filename, content, type = "text/plain") {
  const blob = new Blob([content], { type });
  const a = document.createElement("a");
  a.href = URL.createObjectURL(blob);
  a.download = filename;
  a.click();
  URL.revokeObjectURL(a.href);
}

function exportJson() {
  downloadFile("lowerthird-preset.json", JSON.stringify(state, null, 2), "application/json");
  showToast("Preset JSON downloaded");
}

function exportStandaloneHtml() {
  const safeName = state.name.replace(/[<>&"]/g, "");
  const safeHandle = state.handle.replace(/[<>&"]/g, "");
  const plat = PLATFORMS[state.platform] || PLATFORMS.youtube;
  const cursorSvg = CURSORS[state.cursorStyle] || "";
  const secSvg = SECONDARY_ICONS[plat.secondary] || SECONDARY_ICONS.bell;
  const verSvg = VERIFIED_ICONS[state.verified] || "";

  const html = `<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="UTF-8" />
<meta name="viewport" content="width=device-width,initial-scale=1" />
<title>${safeName} — Lower Third</title>
<link href="https://fonts.googleapis.com/css2?family=Bebas+Neue&family=Inter:wght@500;600;700;800&family=Montserrat:wght@600;700;800&family=Outfit:wght@500;600;700;800&family=Poppins:wght@500;600;700;800&family=Roboto+Mono:wght@500;700&family=Space+Grotesk:wght@500;700&display=swap" rel="stylesheet" />
<style>
  *{box-sizing:border-box;margin:0;padding:0}
  body{background:transparent;min-height:100vh;overflow:hidden;display:flex;padding:44px;font-family:${state.font};}
  body.pos-bottom-left{align-items:flex-end;justify-content:flex-start}
  body.pos-bottom-center{align-items:flex-end;justify-content:center}
  body.pos-bottom-right{align-items:flex-end;justify-content:flex-end}
  body.pos-top-left{align-items:flex-start;justify-content:flex-start}
  body.pos-top-center{align-items:flex-start;justify-content:center}
  body.pos-top-right{align-items:flex-start;justify-content:flex-end}
  body.pos-center{align-items:center;justify-content:center}
  .lt{position:relative;display:inline-flex;align-items:center;opacity:0;transform:translateY(36px) scale(${state.scale * 0.92});transition:opacity .45s cubic-bezier(.16,1,.3,1),transform .55s cubic-bezier(.34,1.56,.64,1)}
  .lt.enter{opacity:1;transform:translate(0,0) scale(${state.scale})}
  .lt.exit{opacity:0;transform:translateY(26px) scale(${state.scale * 0.94})}
  .glow{position:absolute;inset:-2px;border-radius:999px;background:linear-gradient(115deg,${state.accent1},${state.accent2});opacity:${state.glow / 100};z-index:0}
  .card{position:relative;z-index:1;display:flex;align-items:center;gap:16px;padding:10px 18px 10px 10px;border-radius:999px;background:${state.cardBg};}
  .av{position:relative;width:66px;height:66px;flex-shrink:0}
  .ring{position:absolute;inset:-3px;border-radius:50%;background:conic-gradient(${state.accent1},${state.accent2},${state.accent1});animation:spin 4.5s linear infinite}
  .av img{position:relative;width:100%;height:100%;border-radius:50%;object-fit:cover;border:3px solid ${state.cardBg};display:block}
  .badge{position:absolute;right:-2px;bottom:-1px;width:22px;height:22px;border-radius:6px;background:${state.btnBg};color:#fff;display:flex;align-items:center;justify-content:center;border:2px solid ${state.cardBg}}
  .info{display:flex;flex-direction:column;gap:2px;max-width:0;opacity:0;overflow:hidden;white-space:nowrap;transition:max-width .65s cubic-bezier(.16,1,.3,1),opacity .45s ease .1s}
  .lt.expand .info{max-width:360px;opacity:1}
  .name{font-size:20px;font-weight:800;color:${state.text};display:flex;align-items:center;gap:6px}
  .sub{font-size:12.5px;font-weight:500;color:${state.muted}}
  .acts{display:flex;align-items:center;gap:10px;max-width:0;opacity:0;overflow:hidden;transition:max-width .65s cubic-bezier(.16,1,.3,1),opacity .45s ease .12s}
  .lt.expand .acts{max-width:260px;opacity:1;padding-left:8px;overflow:visible}
  .btn{height:40px;min-width:124px;padding:0 18px;border:none;border-radius:999px;background:${state.btnBg};color:#fff;font-family:inherit;font-size:13px;font-weight:800;letter-spacing:.5px;display:inline-flex;align-items:center;justify-content:center;transition:all .25s ease}
  .btn.done{background:#272936;color:#e6e9f2}
  .bell{width:40px;height:40px;border-radius:50%;border:1px solid rgba(255,255,255,.15);background:rgba(255,255,255,.08);color:#d7dceb;display:flex;align-items:center;justify-content:center}
  .bell.active{border-color:${state.accent2};color:${state.accent2}}
  .cur{position:absolute;left:0;top:0;width:28px;height:28px;pointer-events:none;z-index:20;opacity:0;transition:transform .65s cubic-bezier(.16,1,.3,1),opacity .25s ease}
  .cur.show{opacity:1}
  @keyframes spin{to{transform:rotate(360deg)}}
</style>
</head>
<body class="pos-${state.position}">
  <div class="lt" id="lt">
    <div class="glow"></div>
    <div class="card" id="card">
      <div class="av">
        ${state.showRing ? '<div class="ring"></div>' : ""}
        <img src="${state.avatar}" alt="Avatar" />
        ${state.showBadge ? `<span class="badge">${plat.badge}</span>` : ""}
      </div>
      <div class="info">
        <div class="name"><span>${safeName}</span>${verSvg}</div>
        <div class="sub">${safeHandle}</div>
      </div>
      <div class="acts">
        <div class="btn" id="btn">${state.cta}</div>
        ${state.showSecondary ? `<div class="bell" id="bell">${secSvg}</div>` : ""}
      </div>
      <div class="cur" id="cur">${cursorSvg}</div>
    </div>
  </div>
<script>
  const lt=document.getElementById('lt'),btn=document.getElementById('btn'),bell=document.getElementById('bell'),cur=document.getElementById('cur'),card=document.getElementById('card');
  const pos=e=>{const c=card.getBoundingClientRect(),r=e.getBoundingClientRect();return{x:(r.left-c.left+r.width*.55)/${state.scale},y:(r.top-c.top+r.height*.58)/${state.scale}}};
  function run(){
    lt.className='lt';btn.className='btn';btn.textContent='${state.cta}';if(bell)bell.className='bell';cur.className='cur';
    setTimeout(()=>lt.classList.add('enter'),150);
    setTimeout(()=>lt.classList.add('expand'),550);
    setTimeout(()=>{const p=pos(btn);cur.classList.add('show');cur.style.transform='translate('+p.x+'px,'+p.y+'px)'},1300);
    setTimeout(()=>{btn.classList.add('done');btn.textContent='✓ ${state.done}'},2150);
    if(bell){
      setTimeout(()=>{const p=pos(bell);cur.style.transform='translate('+p.x+'px,'+p.y+'px)'},2650);
      setTimeout(()=>bell.classList.add('active'),3350);
    }
    setTimeout(()=>cur.classList.remove('show'),3950);
    setTimeout(()=>lt.classList.remove('expand'),${3950 + state.hold * 1000});
    setTimeout(()=>lt.classList.add('exit'),${4400 + state.hold * 1000});
    ${state.loop ? `setTimeout(run,${5300 + state.hold * 1000});` : ""}
  }
  window.addEventListener('load',run);
</script>
</body>
</html>`;

  downloadFile(`${safeName.toLowerCase().replace(/\s+/g, "-") || "lowerthird"}.html`, html, "text/html");
  showToast("Standalone OBS HTML downloaded!");
}

/* =====================================================================
   Event Wiring
   ===================================================================== */
function bindEvents() {
  // Tabs
  document.querySelectorAll(".tab").forEach((tab) => {
    tab.addEventListener("click", () => {
      document.querySelectorAll(".tab").forEach((t) => t.classList.remove("active"));
      document.querySelectorAll(".panel").forEach((p) => p.classList.remove("active"));
      tab.classList.add("active");
      document.getElementById(`panel-${tab.dataset.tab}`).classList.add("active");
    });
  });

  // Topbar
  el.replayBtn.addEventListener("click", playAnimation);
  el.randomBtn.addEventListener("click", () => {
    const platKeys = Object.keys(PLATFORMS);
    const pKey = platKeys[Math.floor(Math.random() * platKeys.length)];
    const t = THEMES[Math.floor(Math.random() * THEMES.length)];
    const styles = ["pill", "rounded", "sharp", "glass", "neon"];
    const entries = ["pop", "slide-up", "slide-left", "slide-right", "zoom"];
    const shapes = ["circle", "rounded", "hex"];
    const p = PLATFORMS[pKey];
    state.platform = pKey;
    state.cta = p.cta;
    state.done = p.done;
    state.cardBg = t.cardBg;
    state.text = t.text;
    state.muted = t.muted;
    state.accent1 = t.accent1;
    state.accent2 = t.accent2;
    state.btnBg = p.btnBg;
    state.cardStyle = styles[Math.floor(Math.random() * styles.length)];
    state.entry = entries[Math.floor(Math.random() * entries.length)];
    state.avatarShape = shapes[Math.floor(Math.random() * shapes.length)];
    state.particles = Math.random() > 0.4 ? "confetti" : "burst";
    applyState();
    playAnimation();
    showToast(`Surprise: ${p.name} • ${t.name}`);
  });
  el.loopToggle.addEventListener("change", () => { state.loop = el.loopToggle.checked; saveState(); });
  el.soundToggle.addEventListener("change", () => { state.sound = el.soundToggle.checked; saveState(); });

  const toggleUi = () => document.body.classList.toggle("ui-hidden");
  el.toggleSidebarBtn.addEventListener("click", toggleUi);
  el.showUiBtn.addEventListener("click", toggleUi);

  // Content inputs
  el.nameInput.addEventListener("input", () => { state.name = el.nameInput.value; applyState(); });
  el.handleInput.addEventListener("input", () => { state.handle = el.handleInput.value; applyState(); });
  el.ctaInput.addEventListener("input", () => { state.cta = el.ctaInput.value; applyState(); });
  el.doneInput.addEventListener("input", () => { state.done = el.doneInput.value; applyState(); });

  el.avatarShapeSelect.addEventListener("change", () => { state.avatarShape = el.avatarShapeSelect.value; applyState(); });
  el.verifiedSelect.addEventListener("change", () => { state.verified = el.verifiedSelect.value; applyState(); });
  el.showBadgeToggle.addEventListener("change", () => { state.showBadge = el.showBadgeToggle.checked; applyState(); });
  el.showRingToggle.addEventListener("change", () => { state.showRing = el.showRingToggle.checked; applyState(); });
  el.showSecondaryToggle.addEventListener("change", () => { state.showSecondary = el.showSecondaryToggle.checked; applyState(); });

  // Avatar upload + drag/drop
  const handleAvatarFile = (file) => {
    if (!file || !file.type.startsWith("image/")) return;
    const reader = new FileReader();
    reader.onload = () => {
      state.avatar = reader.result;
      applyState();
      showToast("Profile picture updated");
    };
    reader.readAsDataURL(file);
  };
  el.avatarDropzone.addEventListener("click", () => el.avatarFileInput.click());
  el.avatarFileInput.addEventListener("change", (e) => handleAvatarFile(e.target.files[0]));
  el.avatarDropzone.addEventListener("dragover", (e) => { e.preventDefault(); el.avatarDropzone.classList.add("dragover"); });
  el.avatarDropzone.addEventListener("dragleave", () => el.avatarDropzone.classList.remove("dragover"));
  el.avatarDropzone.addEventListener("drop", (e) => {
    e.preventDefault();
    el.avatarDropzone.classList.remove("dragover");
    handleAvatarFile(e.dataTransfer.files[0]);
  });
  el.resetAvatarBtn.addEventListener("click", () => {
    state.avatar = "avatar.jpg";
    applyState();
    showToast("Avatar reset to default");
  });

  // Style
  el.cardStyleSelect.addEventListener("change", () => { state.cardStyle = el.cardStyleSelect.value; applyState(); });
  el.fontSelect.addEventListener("change", () => { state.font = el.fontSelect.value; applyState(); });
  el.positionSelect.addEventListener("change", () => { state.position = el.positionSelect.value; applyState(); });
  el.scaleRange.addEventListener("input", () => { state.scale = Number(el.scaleRange.value); applyState(); });
  el.glowRange.addEventListener("input", () => { state.glow = Number(el.glowRange.value); applyState(); });

  el.colorAccent1.addEventListener("input", () => { state.accent1 = el.colorAccent1.value; applyState(); });
  el.colorAccent2.addEventListener("input", () => { state.accent2 = el.colorAccent2.value; applyState(); });
  el.colorButton.addEventListener("input", () => { state.btnBg = el.colorButton.value; applyState(); });
  el.colorCardBg.addEventListener("input", () => { state.cardBg = el.colorCardBg.value; applyState(); });
  el.colorText.addEventListener("input", () => { state.text = el.colorText.value; applyState(); });
  el.colorMuted.addEventListener("input", () => { state.muted = el.colorMuted.value; applyState(); });

  // Animate
  el.entrySelect.addEventListener("change", () => { state.entry = el.entrySelect.value; applyState(); playAnimation(); });
  el.cursorSelect.addEventListener("change", () => { state.cursorStyle = el.cursorSelect.value; applyState(); playAnimation(); });
  el.particleSelect.addEventListener("change", () => { state.particles = el.particleSelect.value; applyState(); });
  el.speedRange.addEventListener("input", () => { state.speed = Number(el.speedRange.value); applyState(); });
  el.holdRange.addEventListener("input", () => { state.hold = Number(el.holdRange.value); applyState(); });
  el.guidesToggle.addEventListener("change", () => { state.guides = el.guidesToggle.checked; applyState(); });

  document.querySelectorAll(".bg-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      state.bg = btn.dataset.bg;
      applyState();
    });
  });

  // Export
  el.exportHtmlBtn.addEventListener("click", exportStandaloneHtml);
  el.copyObsUrlBtn.addEventListener("click", () => {
    navigator.clipboard?.writeText(encodeConfigUrl(true));
    showToast("Clean OBS link copied!");
  });
  el.copyShareUrlBtn.addEventListener("click", () => {
    navigator.clipboard?.writeText(encodeConfigUrl(false));
    showToast("Editable share link copied!");
  });
  el.copyEmbedBtn.addEventListener("click", () => {
    const url = encodeConfigUrl(true);
    const code = `<iframe src="${url}" width="800" height="220" frameborder="0" allowtransparency="true" style="background:transparent"></iframe>`;
    navigator.clipboard?.writeText(code);
    showToast("Embed iframe code copied!");
  });
  el.exportJsonBtn.addEventListener("click", exportJson);
  el.importJsonBtn.addEventListener("click", () => el.importJsonInput.click());
  el.importJsonInput.addEventListener("change", (e) => {
    const file = e.target.files[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      try {
        state = { ...DEFAULT_STATE, ...JSON.parse(reader.result) };
        applyState();
        playAnimation();
        showToast("Preset imported!");
      } catch {
        showToast("Invalid JSON preset");
      }
    };
    reader.readAsText(file);
  });
  el.resetAllBtn.addEventListener("click", () => {
    state = { ...DEFAULT_STATE };
    localStorage.removeItem(STORAGE_KEY);
    applyState();
    playAnimation();
    showToast("All settings reset");
  });

  // Keyboard shortcuts
  document.addEventListener("keydown", (e) => {
    if (e.ctrlKey && e.key.toLowerCase() === "s") {
      e.preventDefault();
      exportJson();
      return;
    }
    if (["INPUT", "SELECT", "TEXTAREA"].includes(e.target.tagName)) return;
    if (e.key.toLowerCase() === "h") toggleUi();
    if (e.key.toLowerCase() === "r") playAnimation();
  });
}

/* =====================================================================
   Init
   ===================================================================== */
loadState();
buildGrids();
bindEvents();
applyState();
window.addEventListener("load", playAnimation);
