const enabledInput = document.getElementById("enabled");
const accentInput = document.getElementById("accent");
const status = document.getElementById("status");

chrome.storage.sync.get({ enabled: true, accent: "#8a70ff" }, (settings) => {
  enabledInput.checked = settings.enabled;
  accentInput.value = settings.accent;
});

function saveSettings() {
  chrome.storage.sync.set({
    enabled: enabledInput.checked,
    accent: accentInput.value
  }, () => {
    status.textContent = "Preferências salvas";
  });
}

enabledInput.addEventListener("change", saveSettings);
accentInput.addEventListener("input", saveSettings);
