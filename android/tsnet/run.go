package main

import (
	"context"
	"net/http"
	"strings"
	"tailscale.com/tsnet"
	"time"
)

func (m *manager) run(node *tsnet.Server, stop <-chan struct{}) {
	ctx, cancel := context.WithCancel(context.Background())
	defer cancel()
	go func() { <-stop; cancel() }()
	peersStarted := false
	for {
		select {
		case <-stop:
			return
		default:
		}
		state, err := node.Up(ctx)
		select {
		case <-stop: // turned off or replaced while waiting: leave the new node's state alone
			return
		default:
		}
		if err != nil || state == nil || state.Self == nil {
			m.setStatus("needs-approval", "")
			time.Sleep(2 * time.Second)
			continue
		}
		host := strings.TrimSuffix(strings.ToLower(state.Self.DNSName), ".")
		if !strings.HasSuffix(host, ".ts.net") {
			m.setStatus("needs-approval", "")
			time.Sleep(2 * time.Second)
			continue
		}
		m.setHost(host)
		if !peersStarted {
			// Pairing and links need no HTTPS certificate, so they work even while the secure Deck link waits for one.
			peersStarted = true
			go m.forwardPeers(node, stop)
		}
		listener, err := node.ListenTLS("tcp", ":443")
		if err != nil {
			// HTTPS certificates are off for the whole tailnet: the person has to turn them on, then this retries.
			if strings.Contains(err.Error(), "enable HTTPS") {
				m.setStatus("https-required", "")
			} else {
				m.setStatus("error", "")
			}
			time.Sleep(2 * time.Second)
			continue
		}
		m.setStatus("ready", "https://"+host)
		if err := http.Serve(listener, m.proxy()); err != nil {
			select {
			case <-stop: // turned off or replaced: not an error
			default:
				m.setStatus("error", "") // the watchdog starts over
			}
		}
		return
	}
}
