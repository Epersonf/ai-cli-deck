package main

import (
	"fmt"
	"os"
	"tailscale.com/tsnet"
)

func (m *manager) start() error {
	m.mu.Lock()
	defer m.mu.Unlock()
	if m.node != nil {
		return nil
	}
	if err := os.MkdirAll(m.stateDir, 0700); err != nil {
		return fmt.Errorf("create private state: %w", err)
	}
	m.state = "starting"
	m.url = ""
	m.loginURL = ""
	m.host = ""
	m.stop = make(chan struct{})
	m.node = &tsnet.Server{Dir: m.stateDir, Hostname: "deck", UserLogf: m.captureLoginURL}
	go m.run(m.node, m.stop)
	return nil
}
