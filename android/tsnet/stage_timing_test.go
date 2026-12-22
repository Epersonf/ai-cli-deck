package main

import (
	"testing"
	"time"

	"tailscale.com/tsnet"
)

func TestStageTimingsAreReportedPerStage(t *testing.T) {
	m := newManager(t.TempDir(), "")
	var seen []string
	m.onStage = func(stage string, _ time.Duration) { seen = append(seen, stage) }
	m.stage, m.stageSince = "node-authenticating", time.Now().Add(-1500*time.Millisecond)
	m.setStage("https-listener-starting", "")
	m.setReady("https://deck.example.ts.net")
	if len(seen) != 2 || seen[0] != "node-authenticating" || seen[1] != "https-listener-starting" {
		t.Fatalf("stages not reported in order: %v", seen)
	}
}

func TestReadyNodeIsVerifiedAtOnceNotAfterTheNextWatchTick(t *testing.T) {
	m := newManager(t.TempDir(), "")
	m.node = &tsnet.Server{}
	m.onlineProbe = func(*tsnet.Server) bool { return true }
	m.listenerProbe = func() bool { return true }
	m.proxyProbe = func() error { return nil }
	m.setReady("https://deck.example.ts.net")
	start := time.Now()
	m.settle()
	for time.Since(start) < 2*time.Second {
		m.mu.Lock()
		stage := m.stage
		m.mu.Unlock()
		if stage == "connected" {
			t.Logf("ready -> connected in %v (watch tick %v)", time.Since(start), watchEvery)
			if watchEvery > 5*time.Second {
				t.Fatalf("watch tick %v leaves failures undetected too long", watchEvery)
			}
			return
		}
		time.Sleep(5 * time.Millisecond)
	}
	t.Fatal("ready node waited for the watch tick before being verified")
}
