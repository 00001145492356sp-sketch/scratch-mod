(function () {
  "use strict";

  let settings = { enabled: true, accent: "#8a70ff" };
  let toggle;

  const applySettings = (settings) => {
    document.documentElement.classList.toggle("scratch-mod-enabled", settings.enabled !== false);
    document.documentElement.style.setProperty(
      "--scratch-mod-accent",
      /^#[0-9a-f]{6}$/i.test(settings.accent || "") ? settings.accent : "#8a70ff"
    );
    if (toggle) {
      toggle.textContent = settings.enabled === false ? "SM · OFF" : "SM · ON";
      toggle.setAttribute("aria-pressed", String(settings.enabled !== false));
      toggle.style.background = settings.accent || "#8a70ff";
    }
  };

  const createToggle = () => {
    if (toggle || !document.body) return;

    toggle = document.createElement("button");
    toggle.type = "button";
    toggle.id = "scratch-mod-toggle";
    toggle.setAttribute("aria-label", "Ativar ou desativar o tema do Scratch Mod");
    toggle.style.cssText = [
      "position:fixed",
      "z-index:2147483647",
      "top:72px",
      "right:16px",
      "padding:8px 12px",
      "border:0",
      "border-radius:999px",
      "color:#fff",
      "font:700 12px/1.2 Arial,sans-serif",
      "letter-spacing:.02em",
      "box-shadow:0 3px 12px rgba(0,0,0,.24)",
      "cursor:pointer"
    ].join(";");
    toggle.addEventListener("click", () => {
      settings = { ...settings, enabled: settings.enabled === false };
      applySettings(settings);
      chrome.storage.sync.set({ enabled: settings.enabled });
    });
    document.body.appendChild(toggle);
    applySettings(settings);
  };

  chrome.storage.sync.get({ enabled: true, accent: "#8a70ff" }, (storedSettings) => {
    settings = storedSettings;
    applySettings(settings);
    createToggle();
  });
  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", createToggle, { once: true });
  } else {
    createToggle();
  }

  chrome.storage.onChanged.addListener((changes, areaName) => {
    if (areaName !== "sync") return;

    chrome.storage.sync.get({ enabled: true, accent: "#8a70ff" }, (storedSettings) => {
      settings = storedSettings;
      applySettings(settings);
    });
  });
})();
