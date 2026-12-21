package main

import (
	"net/http"
	"net/http/httputil"
	"net/url"
	"strings"
)

func (m *manager) proxy() http.Handler {
	upstream, err := url.Parse(m.upstream)
	if err != nil {
		return http.HandlerFunc(func(w http.ResponseWriter, _ *http.Request) {
			http.Error(w, "unavailable", http.StatusBadGateway)
		})
	}
	proxy := httputil.NewSingleHostReverseProxy(upstream)
	return http.HandlerFunc(func(w http.ResponseWriter, r *http.Request) {
		if r.URL.Path == "/mcp" || strings.HasPrefix(r.URL.Path, "/mcp/") || r.URL.Path == "/agent" || strings.HasPrefix(r.URL.Path, "/agent/") {
			http.Error(w, "not found", http.StatusNotFound)
			return
		}
		proxy.ServeHTTP(w, r)
	})
}
