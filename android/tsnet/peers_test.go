package main

import (
	"io"
	"net"
	"net/http"
	"net/http/httptest"
	"os"
	"path/filepath"
	"strings"
	"testing"
	"time"

	"tailscale.com/tsnet"
)

func TestGuardNeedsTheSecret(t *testing.T) {
	handler := guard("s3cret", http.HandlerFunc(func(w http.ResponseWriter, _ *http.Request) { w.WriteHeader(200) }))
	for header, want := range map[string]int{"": 401, "Bearer wrong": 401, "s3cret": 401, "Bearer s3cret": 200} {
		request := httptest.NewRequest("GET", "/status", nil)
		if header != "" {
			request.Header.Set("Authorization", header)
		}
		response := httptest.NewRecorder()
		handler.ServeHTTP(response, request)
		if response.Code != want {
			t.Errorf("Authorization %q returned %d, want %d", header, response.Code, want)
		}
	}
}

func TestGuardIsOpenWithoutASecret(t *testing.T) {
	handler := guard("", http.HandlerFunc(func(w http.ResponseWriter, _ *http.Request) { w.WriteHeader(200) }))
	response := httptest.NewRecorder()
	handler.ServeHTTP(response, httptest.NewRequest("GET", "/status", nil))
	if response.Code != 200 {
		t.Errorf("returned %d, want 200", response.Code)
	}
}

func TestPipeCarriesBytesBothWays(t *testing.T) {
	upstream, err := net.Listen("tcp", "127.0.0.1:0")
	if err != nil {
		t.Fatal(err)
	}
	defer upstream.Close()
	go func() {
		conn, err := upstream.Accept()
		if err != nil {
			return
		}
		defer conn.Close()
		_, _ = io.Copy(conn, conn) // echo
	}()
	m := newManager("/tmp/tsnet-test", "")
	m.peerUpstream = upstream.Addr().String()
	near, far := net.Pipe()
	go m.pipe(far)
	if _, err := near.Write([]byte("hello deck")); err != nil {
		t.Fatal(err)
	}
	got := make([]byte, len("hello deck"))
	if _, err := io.ReadFull(near, got); err != nil || string(got) != "hello deck" {
		t.Fatalf("echo = %q, %v", got, err)
	}
	near.Close()
}

func TestPipeClosesWhenThePeerPortIsDown(t *testing.T) {
	m := newManager("/tmp/tsnet-test", "")
	m.peerUpstream = "127.0.0.1:1"
	near, far := net.Pipe()
	go m.pipe(far)
	buf := make([]byte, 1)
	if _, err := near.Read(buf); err == nil {
		t.Error("expected the connection to close")
	}
}

func TestRememberEnabledSurvivesRestart(t *testing.T) {
	dir := t.TempDir()
	m := newManager(dir, "http://127.0.0.1:1")
	if m.wanted() {
		t.Fatal("a fresh state must not want the node on")
	}
	if err := m.rememberEnabled(true); err != nil {
		t.Fatal(err)
	}
	if !newManager(dir, "http://127.0.0.1:1").wanted() {
		t.Fatal("the choice to have it on must survive a helper restart")
	}
	if err := m.rememberEnabled(false); err != nil {
		t.Fatal(err)
	}
	if m.wanted() {
		t.Fatal("turning it off must stick")
	}
	if err := m.rememberEnabled(false); err != nil {
		t.Fatal("turning off twice is fine")
	}
}

func TestHelperFailureIsVisibleAndClearsReadiness(t *testing.T) {
	m := newManager(t.TempDir(), "http://127.0.0.1:7842")
	m.setHost("deck.ts.net")
	m.setStatusCause("error", "helper listener stopped: accept failed")
	snapshot := m.snapshot()
	if snapshot.State != "error" || snapshot.Stage != "error" || snapshot.Cause == nil || *snapshot.Cause != "helper listener stopped: accept failed" || snapshot.Host != nil {
		t.Fatalf("failure snapshot = %+v", snapshot)
	}
}

func TestTailnetCauseIsPersistedForExternalHealth(t *testing.T) {
	dir := t.TempDir()
	m := newManager(dir, "http://127.0.0.1:7842")
	m.logCause("listener failed: test cause")
	data, err := os.ReadFile(filepath.Join(dir, "runtime-events.jsonl"))
	if err != nil || !strings.Contains(string(data), `"cause":"listener failed: test cause"`) {
		t.Fatalf("persisted event=%s err=%v", data, err)
	}
}

func TestWatchRestartsAfterHelperNodeIsLost(t *testing.T) {
	dir := t.TempDir()
	m := newManager(dir, "http://127.0.0.1:7842")
	if err := m.rememberEnabled(true); err != nil {
		t.Fatal(err)
	}
	dead := &tsnet.Server{}
	launched := false
	m.closeNode = func(node *tsnet.Server) {
		if node != dead {
			t.Error("restart closed unexpected node")
		}
	}
	m.restartWait = func(delay time.Duration) {
		if delay != 2*time.Second {
			t.Errorf("restart delay = %s, want 2s", delay)
		}
	}
	m.launchNode = func() {
		launched = true
	}
	m.mu.Lock()
	m.node = dead
	m.stop = make(chan struct{})
	m.mu.Unlock()
	m.restart(dead)
	m.mu.Lock()
	if m.node != nil || !launched || m.restarting {
		m.mu.Unlock()
		t.Fatal("restart did not invoke the injected launcher cleanly")
	}
	m.mu.Unlock()
	if !m.wanted() {
		t.Fatal("enabled identity did not survive node restart")
	}
}

func TestRestartDelayIsCapped(t *testing.T) {
	if got := restartDelay(1); got != 2*time.Second {
		t.Fatalf("first retry delay = %s", got)
	}
	if got := restartDelay(20); got != 32*time.Second {
		t.Fatalf("capped retry delay = %s", got)
	}
}

func TestStopInvalidatesPendingRestart(t *testing.T) {
	m := newManager(t.TempDir(), "http://127.0.0.1:1")
	m.mu.Lock()
	m.generation = 8
	m.restarting = true
	m.mu.Unlock()
	m.stopNode()
	m.mu.Lock()
	defer m.mu.Unlock()
	if m.generation != 9 || m.restarting {
		t.Fatalf("stop state generation=%d restarting=%v", m.generation, m.restarting)
	}
}

func TestListenerProbeDetectsClosedListener(t *testing.T) {
	listener, err := net.Listen("tcp", "127.0.0.1:0")
	if err != nil {
		t.Fatal(err)
	}
	m := newManager(t.TempDir(), "")
	m.setListener(true)
	m.setListenerAddress(listener.Addr().String())
	if !m.probeListener() {
		t.Fatal("live listener failed health probe")
	}
	if err := listener.Close(); err != nil {
		t.Fatal(err)
	}
	if m.probeListener() {
		t.Fatal("closed listener passed health probe")
	}
}

func TestNewManagerSetsHealthProbes(t *testing.T) {
	m := newManager(t.TempDir(), "http://127.0.0.1:1")
	if m.listenerProbe == nil || m.proxyProbe == nil {
		t.Fatal("manager health probes must be initialized")
	}
}

func TestProxyOutageDoesNotRestartHealthyTailnetNode(t *testing.T) {
	m := newManager(t.TempDir(), "")
	m.mu.Lock()
	m.offlineSince = time.Now().Add(-offlineLimit - time.Second)
	first := m.offlineSince
	m.mu.Unlock()
	m.recordHealthObservation("Deck proxy probe failed; node kept running: refused")
	if m.offlineSince.IsZero() {
		t.Fatal("proxy probe failure started outage timer")
	}
	m.recordHealthObservation("Deck proxy probe failed; node kept running: timeout")
	if m.offlineSince.IsZero() {
		t.Fatal("repeated proxy failure started outage timer")
	}
	m.mu.Lock()
	defer m.mu.Unlock()
	if !m.offlineSince.Equal(first) {
		t.Fatal("repeated proxy failures reset outage start")
	}
}

func TestOfflineTailnetKeepsHealthyHelperForNativeReconnect(t *testing.T) {
	node := &tsnet.Server{}
	m := newManager(t.TempDir(), "")
	m.node = node
	m.state = "ready"
	m.since = time.Now().Add(-2 * time.Minute)
	m.offlineSince = time.Now().Add(-offlineLimit - time.Second)
	m.onlineProbe = func(*tsnet.Server) bool { return false }
	m.check()
	if m.node != node || m.restarts != 0 || m.stage != "tailnet-reconnecting" {
		t.Fatalf("offline node should stay alive for tsnet reconnect: node=%v restarts=%d stage=%s", m.node == node, m.restarts, m.stage)
	}
}

func TestLongOfflineTailnetRebuildsNodeByItself(t *testing.T) {
	node := &tsnet.Server{}
	m := newManager(t.TempDir(), "")
	if err := m.rememberEnabled(true); err != nil {
		t.Fatal(err)
	}
	m.node = node
	m.state = "ready"
	m.since = time.Now().Add(-10 * time.Minute)
	m.offlineSince = time.Now().Add(-offlineRestartLimit - time.Second)
	m.onlineProbe = func(*tsnet.Server) bool { return false }
	done := make(chan struct{})
	m.closeNode = func(*tsnet.Server) {}
	m.restartWait = func(time.Duration) {}
	m.launchNode = func() { close(done) }
	m.check()
	select {
	case <-done:
	case <-time.After(2 * time.Second):
		t.Fatal("node stayed offline past the limit without being rebuilt")
	}
}

func TestNetstackListenerIsTrustedWhileItsServeLoopRuns(t *testing.T) {
	m := newManager(t.TempDir(), "")
	m.setListenerAddress(":443") // tsnet listeners live in the node's own network stack: the OS cannot dial them
	if m.probeListener() {
		t.Fatal("listener that is not serving passed the probe")
	}
	m.setListener(true)
	if !m.probeListener() {
		t.Fatal("serving tsnet listener failed a probe that the OS could never pass")
	}
}
