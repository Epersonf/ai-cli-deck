package main

import (
	"encoding/json"
	"log"
	"os"
	"path/filepath"
	"strings"
	"time"
)

func (m *manager) logCause(cause string) {
	m.logMu.Lock()
	defer m.logMu.Unlock()
	log.Printf("node cause: %s", cause)
	if err := os.MkdirAll(m.stateDir, 0700); err != nil {
		return
	}
	file, err := os.OpenFile(filepath.Join(m.stateDir, "runtime-events.jsonl"), os.O_APPEND|os.O_CREATE|os.O_WRONLY, 0600)
	if err != nil {
		return
	}
	defer file.Close()
	_ = json.NewEncoder(file).Encode(map[string]string{
		"at": time.Now().UTC().Format(time.RFC3339Nano), "component": "tailscale", "cause": cause,
	})
	_ = file.Sync()
	_ = file.Close()
	path := filepath.Join(m.stateDir, "runtime-events.jsonl")
	info, err := os.Stat(path)
	if err != nil || info.Size() <= 64*1024 {
		return
	}
	data, err := os.ReadFile(path)
	if err != nil {
		return
	}
	lines := strings.Split(strings.TrimSpace(string(data)), "\n")
	if len(lines) > 100 {
		lines = lines[len(lines)-100:]
	}
	temporary := path + ".tmp"
	if os.WriteFile(temporary, []byte(strings.Join(lines, "\n")+"\n"), 0600) == nil {
		_ = os.Rename(temporary, path)
	} else {
		_ = os.Remove(temporary)
	}
}
