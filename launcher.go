package main

import (
	"archive/zip"
	"bytes"
	_ "embed"
	"fmt"
	"io"
	"os"
	"os/exec"
	"path/filepath"
	"strings"
)

//go:embed scratch-mod.zip
var extensionArchive []byte

func main() {
	if err := run(); err != nil {
		showError(err.Error())
	}
}

func run() error {
	localAppData := os.Getenv("LOCALAPPDATA")
	if localAppData == "" {
		configDir, err := os.UserConfigDir()
		if err != nil {
			return fmt.Errorf("não foi possível localizar a pasta de configurações: %w", err)
		}
		localAppData = configDir
	}

	appDir := filepath.Join(localAppData, "ScratchMod")
	extensionDir := filepath.Join(appDir, "extension")
	profileDir := filepath.Join(appDir, "browser-profile")

	if err := extractExtension(extensionArchive, extensionDir); err != nil {
		return fmt.Errorf("não foi possível preparar a extensão: %w", err)
	}
	if err := os.MkdirAll(profileDir, 0700); err != nil {
		return fmt.Errorf("não foi possível criar o perfil do navegador: %w", err)
	}

	browser := findBrowser(
		os.Getenv("PROGRAMFILES"),
		os.Getenv("PROGRAMFILES(X86)"),
		localAppData,
	)
	if browser == "" {
		return fmt.Errorf("instale o Google Chrome ou o Microsoft Edge e tente novamente")
	}

	command := exec.Command(
		browser,
		"--no-first-run",
		"--user-data-dir="+profileDir,
		"--disable-extensions-except="+extensionDir,
		"--load-extension="+extensionDir,
		"--app=https://scratch.mit.edu/",
	)
	if err := command.Start(); err != nil {
		return fmt.Errorf("não foi possível abrir o navegador: %w", err)
	}
	return nil
}

func findBrowser(programFiles, programFilesX86, localAppData string) string {
	roots := []string{programFiles, programFilesX86, localAppData}
	relativePaths := []string{
		filepath.Join("Google", "Chrome", "Application", "chrome.exe"),
		filepath.Join("Microsoft", "Edge", "Application", "msedge.exe"),
	}

	for _, root := range roots {
		if root == "" {
			continue
		}
		for _, relativePath := range relativePaths {
			candidate := filepath.Join(root, relativePath)
			if info, err := os.Stat(candidate); err == nil && !info.IsDir() {
				return candidate
			}
		}
	}
	return ""
}

func extractExtension(archive []byte, destination string) error {
	reader, err := zip.NewReader(bytes.NewReader(archive), int64(len(archive)))
	if err != nil {
		return err
	}
	if err := os.MkdirAll(destination, 0700); err != nil {
		return err
	}

	root, err := filepath.Abs(destination)
	if err != nil {
		return err
	}
	for _, file := range reader.File {
		if file.FileInfo().IsDir() {
			continue
		}
		name := filepath.Clean(filepath.FromSlash(file.Name))
		if name == "." || filepath.IsAbs(name) || name == ".." || strings.HasPrefix(name, ".."+string(filepath.Separator)) {
			return fmt.Errorf("caminho inválido no pacote da extensão: %q", file.Name)
		}
		path := filepath.Join(root, name)
		if !strings.HasPrefix(path, root+string(filepath.Separator)) {
			return fmt.Errorf("caminho inválido no pacote da extensão: %q", file.Name)
		}
		if err := os.MkdirAll(filepath.Dir(path), 0700); err != nil {
			return err
		}

		source, err := file.Open()
		if err != nil {
			return err
		}
		target, err := os.OpenFile(path, os.O_CREATE|os.O_TRUNC|os.O_WRONLY, 0600)
		if err != nil {
			source.Close()
			return err
		}
		_, copyErr := io.Copy(target, source)
		sourceCloseErr := source.Close()
		targetCloseErr := target.Close()
		if copyErr != nil {
			return copyErr
		}
		if sourceCloseErr != nil {
			return sourceCloseErr
		}
		if targetCloseErr != nil {
			return targetCloseErr
		}
	}
	return nil
}
