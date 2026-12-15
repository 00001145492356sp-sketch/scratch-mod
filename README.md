# Scratch Mod

Site estático e extensão independentes, além do aplicativo desktop Electron com tema escuro para o Scratch.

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

## Aplicativo Electron para Windows

O aplicativo abre `scratch.mit.edu` numa janela Electron dedicada, sem exigir Chrome ou Edge instalados. O tema e a cor de destaque podem ser alterados no painel flutuante dentro do Scratch; as preferências ficam salvas localmente.

Para executar em modo de desenvolvimento:

```sh
npm install
npm start
```

Para gerar o aplicativo Electron para Windows x64, execute o build em um computador Windows:

```sh
npm run build:win
```

O executável fica em `dist/ScratchMod/ScratchMod.exe`; mantenha a pasta `resources` ao lado dele. A automação do GitHub Actions empacota o aplicativo completo num ZIP para download.

## GitHub Pages

O conteúdo do site fica na raiz do repositório e pode ser publicado pelo GitHub Pages a partir da branch `main`.

Scratch Mod não é afiliado à Scratch Foundation. A extensão só atua em `scratch.mit.edu` e não coleta dados.
