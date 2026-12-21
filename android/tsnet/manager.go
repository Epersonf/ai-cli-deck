package main

import (
	"sync"
	"time"

	"tailscale.com/tsnet"
)

type manager struct {
	mu         sync.Mutex
	generation uint64
	restarting bool
	state      string
	url        string
	loginURL   string
	cause      string
	// host is the MagicDNS name once the node is up (empty before): it is how other decks reach the peer port.
	host string
	// peerUpstream is the local deck's peer port that tailnet connections to :7850 are handed to.
	peerUpstream string
	stateDir     string
	upstream     string
	node         *tsnet.Server
	stop         chan struct{}
	// since is when the state last changed; the watchdog restarts a node stuck without being ready.
	since         time.Time
	offlineSince  time.Time
	restarts      int
	listener      bool
	listenerAddr  string
	listenerProbe func() bool
	proxyProbe    func() error
	closeNode     func(*tsnet.Server)
	launchNode    func()
	restartWait   func(time.Duration)
}
