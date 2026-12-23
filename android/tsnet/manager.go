package main

import (
	"net/http"
	"sync"
	"time"

	"tailscale.com/tsnet"
)

type manager struct {
	mu         sync.Mutex
	logMu      sync.Mutex
	generation uint64
	restarting bool
	state      string
	stage      string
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
	// secret is shared with the deck server; it signs the node identity the proxy attaches to each request.
	secret string
	// whois resolves the node behind a request; nil uses Tailscale's own whois (tests replace it).
	whois func(*http.Request) (nodeIdentity, bool)
	stop  chan struct{}
	// since is when the state last changed; the watchdog restarts a node stuck without being ready.
	since      time.Time
	stageSince time.Time
	// onStage reports how long a stage lasted when it ends; startup tuning reads it from the log.
	onStage       func(stage string, took time.Duration)
	offlineSince  time.Time
	restarts      int
	listener      bool
	listenerAddr  string
	listenerProbe func() bool
	proxyProbe    func() error
	onlineProbe   func(*tsnet.Server) bool
	closeNode     func(*tsnet.Server)
	launchNode    func()
	restartWait   func(time.Duration)
}
