const test = require("node:test");
const assert = require("node:assert/strict");
const { DEFAULT_SETTINGS, isExternalHttpUrl, isScratchUrl, normalizeSettings } = require("./settings");

test("normalizes invalid settings to safe defaults", () => {
  assert.deepEqual(normalizeSettings({ enabled: "yes", accent: "red" }), DEFAULT_SETTINGS);
  assert.deepEqual(normalizeSettings(null), DEFAULT_SETTINGS);
});

test("keeps valid theme preferences", () => {
  assert.deepEqual(normalizeSettings({ enabled: false, accent: "#123abc" }), {
    enabled: false,
    accent: "#123abc"
  });
});

test("only accepts HTTPS links to the Scratch site", () => {
  assert.equal(isScratchUrl("https://scratch.mit.edu/projects/1"), true);
  assert.equal(isScratchUrl("http://scratch.mit.edu/"), false);
  assert.equal(isScratchUrl("https://scratch.mit.edu.example.com/"), false);
});

test("only opens regular HTTP(S) links outside the app", () => {
  assert.equal(isExternalHttpUrl("https://scratchfoundation.org/"), true);
  assert.equal(isExternalHttpUrl("mailto:hello@example.com"), false);
  assert.equal(isExternalHttpUrl("file:///C:/Windows/win.ini"), false);
});
