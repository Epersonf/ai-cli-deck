package main

import "time"

func (m *manager) snapshot() status {
	m.mu.Lock()
	defer m.mu.Unlock()
	return status{State: m.state, URL: stringValue(m.url), LoginURL: stringValue(m.loginURL), Host: stringValue(m.host), Cause: stringValue(m.cause), Stage: m.stage, ElapsedMS: time.Since(m.stageSince).Milliseconds()}
}
