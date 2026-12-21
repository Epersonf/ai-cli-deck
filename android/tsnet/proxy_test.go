package main

import (
	"net/http/httptest"
	"testing"
)

func TestProxyBlocksLoopbackOnlyAgentRoutes(t *testing.T) {
	proxy := newManager("/tmp/tsnet-test", "http://127.0.0.1:7842").proxy()
	for _, path := range []string{"/mcp", "/mcp/tools", "/agent", "/agent/run"} {
		response := httptest.NewRecorder()
		proxy.ServeHTTP(response, httptest.NewRequest("GET", path, nil))
		if response.Code != 404 {
			t.Errorf("%s returned %d, want 404", path, response.Code)
		}
	}
}
