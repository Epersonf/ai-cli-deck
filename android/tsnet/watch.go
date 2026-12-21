package main

import (
	"context"
	"tailscale.com/tsnet"
	"time"
)

const (
	watchEvery    = 15 * time.Second
	startingLimit = 90 * time.Second
	errorLimit    = 20 * time.Second
	offlineLimit  = 60 * time.Second
)

// resume brings the node back after a restart of the helper, if the person had it on.
func (m *manager) resume() {
	if m.wanted() {
		_ = m.start()
	}
}

// watch keeps a node the person turned on working: Android freezes or kills background processes and drops
// their connections, and a node left half-started would show "starting" forever.
func (m *manager) watch() {
	for range time.Tick(watchEvery) {
		m.check()
	}
}

func (m *manager) check() {
	m.mu.Lock()
	node, state, since, waitingLogin := m.node, m.state, m.since, m.loginURL != ""
	m.mu.Unlock()
	if node == nil {
		m.resume()
		return
	}
	age := time.Since(since)
	switch {
	case state == "error" && age > errorLimit,
		(state == "starting" || state == "needs-approval") && !waitingLogin && age > startingLimit:
		go m.restart(node)
	case state == "ready" && !m.online(node):
		// Give the node a moment to reconnect by itself before starting over.
		m.mu.Lock()
		if m.offlineSince.IsZero() {
			m.offlineSince = time.Now()
		}
		long := time.Since(m.offlineSince) > offlineLimit
		m.mu.Unlock()
		if long {
			m.setStatusCause("error", "tailnet connection stayed offline")
			go m.restart(node)
		}
	case state == "ready":
		m.mu.Lock()
		listenerReady := m.listener
		m.mu.Unlock()
		if !listenerReady {
			m.setStatusCause("error", "tailnet listener is stopped")
			go m.restart(node)
			return
		}
		if err := m.proxyReady(); err != nil {
			m.mu.Lock()
			if m.offlineSince.IsZero() {
				m.offlineSince = time.Now()
			}
			long := time.Since(m.offlineSince) > offlineLimit
			m.mu.Unlock()
			m.setCause("Deck proxy is unreachable: " + err.Error())
			m.logCause("Deck proxy is unreachable: " + err.Error())
			if long {
				go m.restart(node)
			}
		} else {
			m.mu.Lock()
			m.offlineSince = time.Time{}
			m.cause = ""
			m.mu.Unlock()
		}
	default:
		m.mu.Lock()
		m.offlineSince = time.Time{}
		m.mu.Unlock()
	}
}

func (m *manager) healthCause(listenerReady bool, proxyReady bool) string {
	if !listenerReady {
		return "tailnet listener is stopped"
	}
	if !proxyReady {
		return "Deck proxy is unreachable"
	}
	return ""
}

// online says whether the node is connected to the tailnet right now.
func (m *manager) online(node *tsnet.Server) bool {
	ctx, cancel := context.WithTimeout(context.Background(), 5*time.Second)
	defer cancel()
	client, err := node.LocalClient()
	if err != nil {
		return false
	}
	status, err := client.StatusWithoutPeers(ctx)
	return err == nil && status.BackendState == "Running"
}

// restart replaces `node` by a fresh one, keeping the person's choice to have it on.
func (m *manager) restart(node *tsnet.Server) {
	m.mu.Lock()
	if m.node != node || m.restarting {
		m.mu.Unlock()
		return
	}
	m.restarting = true
	stop := m.stop
	generation := m.generation
	m.node, m.stop, m.offlineSince = nil, nil, time.Time{}
	m.mu.Unlock()
	if stop != nil {
		close(stop)
	}
	_ = node.Close()
	m.mu.Lock()
	m.restarts++
	delay := restartDelay(m.restarts)
	m.mu.Unlock()
	time.Sleep(delay)
	m.mu.Lock()
	if m.node == nil && m.generation == generation && m.wanted() {
		m.launch()
	}
	m.restarting = false
	m.mu.Unlock()
}
