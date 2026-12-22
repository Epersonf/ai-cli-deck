package main

import (
	"os"
	"path/filepath"
	"testing"
)

func TestForgetAccountRemovesIdentityButNotPeerData(t *testing.T) {
	dir := t.TempDir()
	m := newManager(dir, "http://127.0.0.1:1")
	for _, name := range []string{"tailscaled.state", "enabled"} {
		if err := os.WriteFile(filepath.Join(dir, name), []byte("x"), 0600); err != nil {
			t.Fatal(err)
		}
	}
	if err := os.WriteFile(filepath.Join(dir, "runtime-events.jsonl"), []byte("{}"), 0600); err != nil {
		t.Fatal(err)
	}
	if err := m.forgetAccount(); err != nil {
		t.Fatal(err)
	}
	for _, name := range []string{"tailscaled.state", "enabled"} {
		if _, err := os.Stat(filepath.Join(dir, name)); !os.IsNotExist(err) {
			t.Fatalf("%s should be gone", name)
		}
	}
	if _, err := os.Stat(filepath.Join(dir, "runtime-events.jsonl")); err != nil {
		t.Fatal("event log must stay")
	}
	if m.wanted() {
		t.Fatal("node must not be wanted after forgetting the account")
	}
}
