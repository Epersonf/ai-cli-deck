package main

import (
	"encoding/json"
	"net/http"
)

func (m *manager) handleRestart(w http.ResponseWriter, _ *http.Request) {
	m.mu.Lock()
	node := m.node
	wanted := m.wanted()
	m.mu.Unlock()
	if !wanted {
		if err := m.start(); err != nil {
			http.Error(w, "unavailable", http.StatusServiceUnavailable)
			return
		}
	} else if node != nil {
		m.setStatusCause("starting", "manual reconnect requested")
		go m.restart(node)
	} else if err := m.start(); err != nil {
		http.Error(w, "unavailable", http.StatusServiceUnavailable)
		return
	}
	w.Header().Set("Content-Type", "application/json")
	_ = json.NewEncoder(w).Encode(m.snapshot())
}
