const { ipcRenderer } = require("electron");

const defaultSettings = { enabled: true, accent: "#8a70ff" };
let currentSettings = { ...defaultSettings };
let toggle;
let accentPicker;

function applySettings(settings) {
  currentSettings = settings;
  const root = document.documentElement;
  root.classList.toggle("scratch-mod-enabled", settings.enabled);
  root.style.setProperty("--scratch-mod-accent", settings.accent);
  if (toggle) {
    toggle.textContent = settings.enabled ? "Tema ativado" : "Tema desativado";
    toggle.setAttribute("aria-pressed", String(settings.enabled));
  }
  if (accentPicker) accentPicker.value = settings.accent;
}

async function saveSettings(settings) {
  try {
    applySettings(await ipcRenderer.invoke("scratch-mod:settings:set", settings));
  } catch (error) {
    console.error("Scratch Mod não conseguiu salvar as preferências:", error);
  }
}

function addControls() {
  if (document.getElementById("scratch-mod-controls") || !document.body) return;

  const host = document.createElement("div");
  host.id = "scratch-mod-controls";
  host.style.cssText = "position:fixed;z-index:2147483647;top:72px;right:16px";
  const shadow = host.attachShadow({ mode: "closed" });
  const style = document.createElement("style");
  style.textContent = `
    :host { font: 14px/1.4 Arial,sans-serif; }
    .panel { display:flex; align-items:center; gap:9px; padding:8px 10px;
      border:1px solid #444655; border-radius:14px; background:#20212b;
      color:#f4f4fa; box-shadow:0 5px 18px #0005; }
    button { border:0; border-radius:9px; padding:8px 10px; background:#8a70ff;
      color:white; font:700 12px Arial,sans-serif; cursor:pointer; }
    input { width:32px; height:28px; padding:0; border:0; background:transparent; cursor:pointer; }
    label { color:#dedee8; font-size:12px; }
  `;
  const panel = document.createElement("div");
  panel.className = "panel";
  toggle = document.createElement("button");
  toggle.type = "button";
  toggle.addEventListener("click", () => {
    void saveSettings({ ...currentSettings, enabled: !currentSettings.enabled });
  });
  const label = document.createElement("label");
  label.textContent = "Cor";
  accentPicker = document.createElement("input");
  accentPicker.type = "color";
  accentPicker.setAttribute("aria-label", "Cor de destaque");
  accentPicker.addEventListener("input", () => {
    void saveSettings({ ...currentSettings, accent: accentPicker.value });
  });
  label.appendChild(accentPicker);
  panel.append(toggle, label);
  shadow.append(style, panel);
  document.body.appendChild(host);
  applySettings(currentSettings);
}

applySettings(currentSettings);
ipcRenderer.invoke("scratch-mod:settings:get")
  .then(applySettings)
  .catch((error) => console.error("Scratch Mod não conseguiu carregar as preferências:", error));

if (document.readyState === "loading") {
  document.addEventListener("DOMContentLoaded", addControls, { once: true });
} else {
  addControls();
}
