const fs = require("node:fs");
const path = require("node:path");

if (process.platform !== "win32") {
  throw new Error("O pacote Windows precisa ser gerado em Windows.");
}

const root = path.join(__dirname, "..");
const electronDist = path.join(root, "node_modules", "electron", "dist");
const output = path.join(root, "dist", "ScratchMod");

if (!fs.existsSync(path.join(electronDist, "electron.exe"))) {
  throw new Error("Binários Windows do Electron não encontrados. Execute npm ci em Windows.");
}

fs.rmSync(output, { recursive: true, force: true });
fs.mkdirSync(output, { recursive: true });
fs.cpSync(electronDist, output, { recursive: true });

const executable = path.join(output, "electron.exe");
fs.renameSync(executable, path.join(output, "ScratchMod.exe"));

const appDir = path.join(output, "resources", "app");
fs.mkdirSync(appDir, { recursive: true });
const runtimeDir = path.join(appDir, "electron");
fs.mkdirSync(runtimeDir, { recursive: true });
for (const filename of ["main.js", "preload.js", "settings.js"]) {
  fs.copyFileSync(path.join(root, "electron", filename), path.join(runtimeDir, filename));
}
fs.copyFileSync(path.join(root, "theme.css"), path.join(appDir, "theme.css"));
fs.writeFileSync(
  path.join(appDir, "package.json"),
  JSON.stringify({ name: "scratch-mod", version: "1.0.0", main: "electron/main.js" }, null, 2)
);

console.log(`Aplicativo Electron Windows gerado em ${output}`);
