package main

import "net/http"

func (m *manager) handler() http.Handler {
	mux := http.NewServeMux()
	mux.HandleFunc("GET /status", m.handleStatus)
	mux.HandleFunc("POST /start", m.handleStart)
	mux.HandleFunc("POST /restart", m.handleRestart)
	mux.HandleFunc("POST /stop", m.handleStop)
	mux.HandleFunc("POST /logout", m.handleLogout)
	mux.HandleFunc("GET /socks", m.handleSocks)
	return mux
}
