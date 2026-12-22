package main

import "time"

func (m *manager) setStatusCause(state string, cause string) {
	m.mu.Lock()
	shouldLog := cause != "" && cause != m.cause
	if m.state != state {
		m.since = time.Now()
	}
	m.state = state
	m.url = ""
	m.host = ""
	m.cause = cause
	switch state {
	case "starting", "needs-approval":
		m.stage = "node-authenticating"
	case "https-required":
		m.stage = "https-listener-starting"
	case "error":
		m.stage = "error"
	}
	m.stageSince = time.Now()
	m.mu.Unlock()
	if shouldLog {
		m.logCause(cause)
	}
}

func (m *manager) setStage(stage string, cause string) {
	m.mu.Lock()
	shouldLog := cause != "" && (cause != m.cause || stage != m.stage)
	if m.stage != stage {
		m.endStage()
		m.stageSince = time.Now()
	}
	m.stage = stage
	m.cause = cause
	m.mu.Unlock()
	if shouldLog {
		m.logCause(cause)
	}
}

func (m *manager) setReady(url string) {
	m.mu.Lock()
	defer m.mu.Unlock()
	if m.state != "ready" {
		m.since = time.Now()
	}
	m.state, m.url, m.cause = "ready", url, ""
	m.endStage()
	m.stage, m.stageSince = "proxy-checking", time.Now()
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
