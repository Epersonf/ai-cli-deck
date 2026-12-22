package main

import (
	"fmt"
	"os"
	"tailscale.com/tsnet"
	"time"
)

// start turns the node on and remembers that the person wants it on, so it comes back by itself after a restart.
func (m *manager) start() error {
	m.mu.Lock()
	defer m.mu.Unlock()
	if m.node != nil {
		return nil
	}
	if err := os.MkdirAll(m.stateDir, 0700); err != nil {
		return fmt.Errorf("create private state: %w", err)
	}
	if err := m.rememberEnabled(true); err != nil {
		return err
	}
	m.launch()
	return nil
}

// launch starts a node; the caller holds the lock and has made sure there is none.
func (m *manager) launch() {
	m.generation++
	m.since = time.Now()
	m.state = "starting"
	m.stage = "node-authenticating"
	m.stageSince = m.since
	m.url = ""
	m.loginURL = ""
	m.cause = ""
	m.host = ""
	m.listener = false
	m.listenerAddr = ""
	m.stop = make(chan struct{})
	m.node = &tsnet.Server{Dir: m.stateDir, Hostname: "deck", UserLogf: m.captureLoginURL}
	go m.run(m.node, m.stop)
}
