package main

import "time"

func (m *manager) setStatus(state string, url string) {
	m.mu.Lock()
	defer m.mu.Unlock()
	if m.state != state {
		m.since = time.Now()
	}
	m.state = state
	m.url = url
}
