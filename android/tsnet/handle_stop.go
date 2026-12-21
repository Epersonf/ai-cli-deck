package main

import (
	"encoding/json"
	"net/http"
)

func (m *manager) handleStop(w http.ResponseWriter, _ *http.Request) {
	m.stopNode()
	w.Header().Set("Content-Type", "application/json")
	_ = json.NewEncoder(w).Encode(m.snapshot())
}
