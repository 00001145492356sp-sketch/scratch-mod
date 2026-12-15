# Scratch Mod

Site e extensão de navegador independentes, com tema escuro e melhorias visuais para o Scratch.

## Site

O site é estático e pode ser servido localmente com:

```sh
python3 server.py
```

Depois abra `http://localhost:4173`.

## Instalar a extensão

1. Abra `chrome://extensions` ou `edge://extensions`.
2. Ative o **Modo de desenvolvedor**.
3. Clique em **Carregar sem compactacao** e selecione esta pasta.

Também é possível baixar o arquivo `scratch-mod.zip` pelo site.

## Aplicativo para Windows

O `ScratchMod.exe` abre o Scratch em uma janela dedicada do Chrome ou Edge e carrega automaticamente a extensão incluída. O tema pode ser alternado pelo botão **SM** no canto superior da página. É necessário ter o Chrome ou Edge instalado.

Para compilar a partir do código em Windows com Go instalado:

```powershell
Compress-Archive -Path manifest.json,popup.html,popup.css,popup.js,content.js,theme.css -DestinationPath scratch-mod.zip -Force
go build -ldflags="-H windowsgui" -o ScratchMod.exe .
```

## GitHub Pages

O conteúdo do site fica na raiz do repositório e pode ser publicado pelo GitHub Pages a partir da branch `main`.

Scratch Mod não é afiliado à Scratch Foundation. A extensão só atua em `scratch.mit.edu` e não coleta dados.
