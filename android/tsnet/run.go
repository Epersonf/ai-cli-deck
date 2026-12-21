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
			cause := "node startup failed"
			if err != nil {
				cause = err.Error()
			}
			m.setStatusCause("needs-approval", cause)
			if err != nil {
				m.logCause("node startup failed: " + err.Error())
			}
			time.Sleep(2 * time.Second)
			continue
		}
		host := strings.TrimSuffix(strings.ToLower(state.Self.DNSName), ".")
		if !strings.HasSuffix(host, ".ts.net") {
			m.setStatusCause("needs-approval", "node has no MagicDNS name")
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
				m.setStatusCause("https-required", err.Error())
			} else {
				m.setStatusCause("error", "tailnet listener failed: "+err.Error())
				m.logCause("tailnet listener failed: "+err.Error())
			}
			time.Sleep(2 * time.Second)
			continue
		}
		if err := m.proxyReady(); err != nil {
			m.setStatusCause("error", "Deck proxy is unreachable: "+err.Error())
			m.logCause("Deck proxy is unreachable: "+err.Error())
			_ = listener.Close()
			time.Sleep(2 * time.Second)
			continue
		}
		m.setReady("https://"+host)
		if err := http.Serve(listener, m.proxy()); err != nil {
			select {
			case <-stop: // turned off or replaced: not an error
			default:
				m.setStatusCause("error", "tailnet listener stopped: "+err.Error()) // watchdog starts over
			}
		}
		return
	}
}
