package main

func newManager(stateDir string, upstream string) *manager {
	return &manager{state: "disabled", stateDir: stateDir, upstream: upstream, peerUpstream: "127.0.0.1:7850"}
}
