package main

import (
	"time"

	"tailscale.com/tsnet"
)

func newManager(stateDir string, upstream string) *manager {
	m := &manager{state: "disabled", stateDir: stateDir, upstream: upstream, peerUpstream: "127.0.0.1:7850"}
	m.listenerProbe = m.probeListener
	m.proxyProbe = m.proxyReady
	m.closeNode = func(node *tsnet.Server) { _ = node.Close() }
	m.launchNode = m.launch
	m.restartWait = time.Sleep
	return m
}
