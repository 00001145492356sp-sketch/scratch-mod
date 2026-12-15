const preview = document.getElementById("preview");
const previewToggle = document.getElementById("preview-toggle");
const accentInput = document.getElementById("accent");
const enabledInput = document.getElementById("enabled");

function applyAccent(value) {
  document.documentElement.style.setProperty("--accent", value);
}

previewToggle.addEventListener("click", () => {
  const enabled = preview.classList.toggle("dark");
  previewToggle.setAttribute("aria-pressed", String(enabled));
  previewToggle.textContent = enabled ? "Ver tema claro" : "Ver tema escuro";
  enabledInput.checked = enabled;
});

enabledInput.addEventListener("change", () => {
  preview.classList.toggle("dark", enabledInput.checked);
  previewToggle.setAttribute("aria-pressed", String(enabledInput.checked));
  previewToggle.textContent = enabledInput.checked ? "Ver tema claro" : "Ver tema escuro";
});

accentInput.addEventListener("input", () => applyAccent(accentInput.value));
