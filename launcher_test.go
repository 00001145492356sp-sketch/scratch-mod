package main

import (
	"archive/zip"
	"bytes"
	"os"
	"path/filepath"
	"testing"
)

func TestFindBrowserUsesInstalledBrowser(t *testing.T) {
	root := t.TempDir()
	chrome := filepath.Join(root, "Google", "Chrome", "Application", "chrome.exe")
	if err := os.MkdirAll(filepath.Dir(chrome), 0700); err != nil {
		t.Fatal(err)
	}
	if err := os.WriteFile(chrome, []byte("browser"), 0600); err != nil {
		t.Fatal(err)
	}

	if got := findBrowser(root, "", ""); got != chrome {
		t.Fatalf("findBrowser() = %q, want %q", got, chrome)
	}
}

func TestExtractExtensionWritesArchiveFiles(t *testing.T) {
	var archive bytes.Buffer
	writer := zip.NewWriter(&archive)
	file, err := writer.Create("manifest.json")
	if err != nil {
		t.Fatal(err)
	}
	if _, err := file.Write([]byte(`{"manifest_version":3}`)); err != nil {
		t.Fatal(err)
	}
	if err := writer.Close(); err != nil {
		t.Fatal(err)
	}

	destination := filepath.Join(t.TempDir(), "extension")
	if err := extractExtension(archive.Bytes(), destination); err != nil {
		t.Fatal(err)
	}
	contents, err := os.ReadFile(filepath.Join(destination, "manifest.json"))
	if err != nil {
		t.Fatal(err)
	}
	if string(contents) != `{"manifest_version":3}` {
		t.Fatalf("unexpected extracted file: %s", contents)
	}
}

func TestExtractExtensionRejectsTraversal(t *testing.T) {
	var archive bytes.Buffer
	writer := zip.NewWriter(&archive)
	file, err := writer.Create("../outside.txt")
	if err != nil {
		t.Fatal(err)
	}
	if _, err := file.Write([]byte("bad")); err != nil {
		t.Fatal(err)
	}
	if err := writer.Close(); err != nil {
		t.Fatal(err)
	}

	if err := extractExtension(archive.Bytes(), filepath.Join(t.TempDir(), "extension")); err == nil {
		t.Fatal("extractExtension() accepted a traversal path")
	}
}
