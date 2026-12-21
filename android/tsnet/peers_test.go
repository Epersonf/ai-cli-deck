package main

import (
	"io"
	"net"
	"net/http"
	"net/http/httptest"
	"testing"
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
