package main

import (
	"encoding/json"
	"net/http"
)

// handleSocks tells the deck server where to dial other tailnet devices from: tsnet's own SOCKS5 proxy on loopback.
// Only reachable with the control secret, because the proxy reaches every device of the tailnet.
func (m *manager) handleSocks(w http.ResponseWriter, _ *http.Request) {
	m.mu.Lock()
	node, up := m.node, m.host != ""
	m.mu.Unlock()
	if node == nil || !up {
		http.Error(w, "not connected", http.StatusServiceUnavailable)
		return
	}
	address, password, _, err := node.Loopback()
	if err != nil {
		http.Error(w, "unavailable", http.StatusServiceUnavailable)
		return
	}
	w.Header().Set("Content-Type", "application/json")
	_ = json.NewEncoder(w).Encode(map[string]string{"address": address, "user": "tsnet", "password": password})
}
