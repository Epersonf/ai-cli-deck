package main

import (
	"net"
	"strings"
	"time"
)

func (m *manager) probeListener() bool {
	m.mu.Lock()
	address := m.listenerAddr
	ready := m.listener
	m.mu.Unlock()
	if !ready || address == "" {
		return false
	}
	host, port, err := net.SplitHostPort(address)
	if err != nil {
		return false
	}
	if host == "" || strings.HasPrefix(host, "[::") || host == "0.0.0.0" {
		host = "127.0.0.1"
	}
	conn, err := net.DialTimeout("tcp", net.JoinHostPort(host, port), time.Second)
	if err != nil {
		return false
	}
	_ = conn.Close()
	return true
}
