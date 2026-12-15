const DEFAULT_SETTINGS = Object.freeze({
  enabled: true,
  accent: "#8a70ff"
});

function normalizeSettings(value = {}) {
  if (!value || typeof value !== "object" || Array.isArray(value)) value = {};
  return {
    enabled: typeof value.enabled === "boolean" ? value.enabled : DEFAULT_SETTINGS.enabled,
    accent: typeof value.accent === "string" && /^#[0-9a-f]{6}$/i.test(value.accent)
      ? value.accent
      : DEFAULT_SETTINGS.accent
  };
}

function isScratchUrl(value) {
  try {
    const url = new URL(value);
    return url.protocol === "https:" && url.hostname === "scratch.mit.edu";
  } catch {
    return false;
  }
}

function isExternalHttpUrl(value) {
  try {
    const url = new URL(value);
    return url.protocol === "https:" || url.protocol === "http:";
  } catch {
    return false;
  }
}

module.exports = { DEFAULT_SETTINGS, isExternalHttpUrl, isScratchUrl, normalizeSettings };
