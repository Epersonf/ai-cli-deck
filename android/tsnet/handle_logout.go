package main

import (
	"encoding/json"
	"net/http"
	"os"
	"path/filepath"
)

// forgetAccount stops the node and deletes the Tailscale identity kept in the state directory,
// so the next start asks for a login again (possibly with another account).
func (m *manager) forgetAccount() error {
	m.stopNode()
	for _, name := range []string{"tailscaled.state", "certs", "profile-data", "enabled"} {
		if err := os.RemoveAll(filepath.Join(m.stateDir, name)); err != nil {
			return err
		}
	}
	return nil
}

func (m *manager) handleLogout(w http.ResponseWriter, _ *http.Request) {
	if err := m.forgetAccount(); err != nil {
		http.Error(w, "unavailable", http.StatusServiceUnavailable)
		return
	}
	if err := m.start(); err != nil {
		http.Error(w, "unavailable", http.StatusServiceUnavailable)
		return
	}
	w.Header().Set("Content-Type", "application/json")
	_ = json.NewEncoder(w).Encode(m.snapshot())
}
