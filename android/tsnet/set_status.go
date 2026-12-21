package main

import "time"

func (m *manager) setStatusCause(state string, cause string) {
	m.mu.Lock()
	defer m.mu.Unlock()
	if m.state != state {
		m.since = time.Now()
	}
	m.state = state
	m.url = ""
	m.host = ""
	m.cause = cause
}

func (m *manager) setReady(url string) {
	m.mu.Lock()
	defer m.mu.Unlock()
	if m.state != "ready" {
		m.since = time.Now()
	}
	m.state, m.url, m.cause = "ready", url, ""
}

func (m *manager) setListener(ready bool) {
	m.mu.Lock()
	defer m.mu.Unlock()
	m.listener = ready
}

func (m *manager) setListenerAddress(address string) {
	m.mu.Lock()
	defer m.mu.Unlock()
	m.listenerAddr = address
}

func (m *manager) setCause(cause string) {
	m.mu.Lock()
	defer m.mu.Unlock()
	m.cause = cause
}
