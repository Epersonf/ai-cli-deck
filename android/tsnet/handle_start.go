package main

import (
	"encoding/json"
	"net/http"
)

func (m *manager) handleStart(w http.ResponseWriter, _ *http.Request) {
	if err := m.start(); err != nil {
		http.Error(w, "unavailable", http.StatusServiceUnavailable)
		return
	}
	w.Header().Set("Content-Type", "application/json")
	_ = json.NewEncoder(w).Encode(m.snapshot())
}
