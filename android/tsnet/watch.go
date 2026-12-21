package main

import (
	"context"
	"time"

	"tailscale.com/tsnet"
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
		listenerProbe := m.listenerProbe
		if listenerProbe == nil {
			listenerProbe = m.probeListener
		}
		listenerReady := listenerProbe()
		if !listenerReady {
			restart := m.recordHealthFailure("tailnet listener is stopped")
			m.logCause("tailnet listener is stopped")
			if restart {
				go m.restart(node)
			}
			return
		}
		proxyProbe := m.proxyProbe
		if proxyProbe == nil {
			proxyProbe = m.proxyReady
		}
		if err := proxyProbe(); err != nil {
			cause := "Deck proxy is unreachable: " + err.Error()
			restart := m.recordHealthFailure(cause)
			m.logCause(cause)
			if restart {
				go m.restart(node)
			}
		} else {
			m.clearOffline()
		}
	default:
		m.clearOffline()
	}
}

func (m *manager) recordHealthFailure(cause string) bool {
	m.mu.Lock()
	defer m.mu.Unlock()
	m.cause = cause
	if m.offlineSince.IsZero() {
		m.offlineSince = time.Now()
	}
	return time.Since(m.offlineSince) > offlineLimit
}

func (m *manager) clearOffline() {
	m.mu.Lock()
	defer m.mu.Unlock()
	m.offlineSince = time.Time{}
	m.cause = ""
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
	closeNode := m.closeNode
	if closeNode == nil {
		closeNode = func(node *tsnet.Server) { _ = node.Close() }
	}
	closeNode(node)
	m.mu.Lock()
	m.restarts++
	delay := restartDelay(m.restarts)
	m.mu.Unlock()
	wait := m.restartWait
	if wait == nil {
		wait = time.Sleep
	}
	wait(delay)
	m.mu.Lock()
	if m.node == nil && m.generation == generation && m.wanted() {
		launch := m.launchNode
		if launch == nil {
			launch = m.launch
		}
		launch()
	}
	m.restarting = false
	m.mu.Unlock()
}
