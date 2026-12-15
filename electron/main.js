const { app, BrowserWindow, dialog, ipcMain, Menu, shell } = require("electron");
const fs = require("node:fs");
const path = require("node:path");
const { DEFAULT_SETTINGS, isExternalHttpUrl, isScratchUrl, normalizeSettings } = require("./settings");

const scratchUrl = "https://scratch.mit.edu/";
const settingsPath = () => path.join(app.getPath("userData"), "settings.json");

function readSettings() {
  try {
    return normalizeSettings(JSON.parse(fs.readFileSync(settingsPath(), "utf8")));
  } catch (error) {
    if (error.code === "ENOENT") return DEFAULT_SETTINGS;
    throw new Error(`Não foi possível ler as preferências do Scratch Mod: ${error.message}`);
  }
}

function writeSettings(value) {
  const settings = normalizeSettings(value);
  const filePath = settingsPath();
  const temporaryPath = `${filePath}.tmp`;
  fs.mkdirSync(path.dirname(filePath), { recursive: true });
  fs.writeFileSync(temporaryPath, JSON.stringify(settings, null, 2), { mode: 0o600 });
  fs.renameSync(temporaryPath, filePath);
  return settings;
}

ipcMain.handle("scratch-mod:settings:get", () => readSettings());
ipcMain.handle("scratch-mod:settings:set", (_event, value) => writeSettings(value));

function openExternalUrl(url) {
  if (isExternalHttpUrl(url)) {
    void shell.openExternal(url).catch((error) => {
      dialog.showErrorBox("Scratch Mod", `Não foi possível abrir o link: ${error.message}`);
    });
  } else {
    console.warn("Scratch Mod bloqueou um link externo com protocolo não permitido.");
  }
}

async function createWindow() {
  const win = new BrowserWindow({
    width: 1440,
    height: 920,
    minWidth: 900,
    minHeight: 650,
    title: "Scratch Mod",
    backgroundColor: "#171820",
    show: false,
    webPreferences: {
      preload: path.join(__dirname, "preload.js"),
      contextIsolation: true,
      nodeIntegration: false,
      sandbox: true
    }
  });

  win.once("ready-to-show", () => win.show());
  win.webContents.on("did-finish-load", async () => {
    try {
      const css = fs.readFileSync(path.join(__dirname, "..", "theme.css"), "utf8");
      await win.webContents.insertCSS(css);
    } catch (error) {
      dialog.showErrorBox("Scratch Mod", `Não foi possível aplicar o tema: ${error.message}`);
    }
  });

  win.webContents.setWindowOpenHandler(({ url }) => {
    if (isScratchUrl(url)) {
      void win.loadURL(url).catch((error) => {
        dialog.showErrorBox("Scratch Mod", `Não foi possível abrir a página: ${error.message}`);
      });
    } else {
      openExternalUrl(url);
    }
    return { action: "deny" };
  });
  win.webContents.on("will-navigate", (event, url) => {
    if (!isScratchUrl(url)) {
      event.preventDefault();
      openExternalUrl(url);
    }
  });

  await win.loadURL(scratchUrl);
}

app.whenReady()
  .then(() => {
    Menu.setApplicationMenu(null);
    return createWindow();
  })
  .catch((error) => {
    dialog.showErrorBox("Scratch Mod", error.message);
    app.quit();
  });

app.on("window-all-closed", () => app.quit());
