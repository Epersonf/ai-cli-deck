package main

import (
	"net/http"
	"net/http/httptest"
	"testing"
)

func newTestProxy(t *testing.T, seen *http.Header) (*manager, http.Handler) {
	t.Helper()
	upstream := httptest.NewServer(http.HandlerFunc(func(_ http.ResponseWriter, r *http.Request) { *seen = r.Header.Clone() }))
	t.Cleanup(upstream.Close)
	m := newManager("/tmp/tsnet-test", upstream.URL)
	m.secret = "shared"
	m.whois = func(*http.Request) (nodeIdentity, bool) {
		return nodeIdentity{ID: "nREAL", Name: "vm", IP: "100.64.0.7"}, true
	}
	return m, m.proxy()
}

func TestProxySignsTheRealNodeAndDropsForgedHeaders(t *testing.T) {
	var seen http.Header
	_, proxy := newTestProxy(t, &seen)
	request := httptest.NewRequest("GET", "/api/chats", nil)
	request.Header.Set("X-Deck-Node-Id", "nFORGED")
	request.Header.Set("X-Deck-Tailnet-Secret", "guess")
	proxy.ServeHTTP(httptest.NewRecorder(), request)
	if seen.Get("X-Deck-Node-Id") != "nREAL" || seen.Get("X-Deck-Tailnet-Secret") != "shared" {
		t.Fatalf("identity not signed from whois: %v", seen)
	}
}

func TestProxySendsNoIdentityWhenWhoisFails(t *testing.T) {
	var seen http.Header
	m, proxy := newTestProxy(t, &seen)
	m.whois = func(*http.Request) (nodeIdentity, bool) { return nodeIdentity{}, false }
	request := httptest.NewRequest("GET", "/api/chats", nil)
	request.Header.Set("X-Deck-Node-Id", "nFORGED")
	proxy.ServeHTTP(httptest.NewRecorder(), request)
	if seen.Get("X-Deck-Node-Id") != "" || seen.Get("X-Deck-Tailnet-Secret") != "" {
		t.Fatalf("forged identity reached the deck: %v", seen)
	}
}

func TestProxyRefusesFunnelRequests(t *testing.T) {
	var seen http.Header
	_, proxy := newTestProxy(t, &seen)
	request := httptest.NewRequest("GET", "/api/chats", nil)
	request.Header.Set("Tailscale-Funnel-Request", "?1")
	response := httptest.NewRecorder()
	proxy.ServeHTTP(response, request)
	if response.Code != 403 {
		t.Fatalf("funnel request returned %d, want 403", response.Code)
	}
}

func TestProxySignsTheTagsTailscaleReports(t *testing.T) {
	var seen http.Header
	m, proxy := newTestProxy(t, &seen)
	m.whois = func(*http.Request) (nodeIdentity, bool) {
		return nodeIdentity{ID: "nREAL", Name: "vm", IP: "100.64.0.7", Tags: []string{"tag:ai-client", "tag:other"}}, true
	}
	request := httptest.NewRequest("GET", "/api/chats", nil)
	request.Header.Set("X-Deck-Node-Tags", "tag:admin")
	proxy.ServeHTTP(httptest.NewRecorder(), request)
	if seen.Get("X-Deck-Node-Tags") != "tag:ai-client,tag:other" {
		t.Fatalf("tags not signed from whois: %v", seen)
	}
}

func TestProxyDropsForgedTagsWhenTheNodeHasNone(t *testing.T) {
	var seen http.Header
	_, proxy := newTestProxy(t, &seen)
	request := httptest.NewRequest("GET", "/api/chats", nil)
	request.Header.Set("X-Deck-Node-Tags", "tag:admin")
	proxy.ServeHTTP(httptest.NewRecorder(), request)
	if seen.Get("X-Deck-Node-Tags") != "" {
		t.Fatalf("forged tags reached the deck: %v", seen)
	}
}
