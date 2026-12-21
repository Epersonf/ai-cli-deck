package main

import (
	"sync"
	"tailscale.com/tsnet"
)

type manager struct {
	mu       sync.Mutex
	state    string
	url      string
	loginURL string
	stateDir string
	upstream string
	node     *tsnet.Server
	stop     chan struct{}
}
