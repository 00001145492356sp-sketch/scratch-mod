(function () {
  "use strict";

  const applySettings = (settings) => {
    document.documentElement.classList.toggle("scratch-mod-enabled", settings.enabled !== false);
    document.documentElement.style.setProperty(
      "--scratch-mod-accent",
      /^#[0-9a-f]{6}$/i.test(settings.accent || "") ? settings.accent : "#8a70ff"
    );
  };

  chrome.storage.sync.get({ enabled: true, accent: "#8a70ff" }, applySettings);
  chrome.storage.onChanged.addListener((changes, areaName) => {
    if (areaName !== "sync") return;

    chrome.storage.sync.get({ enabled: true, accent: "#8a70ff" }, applySettings);
  });
})();
