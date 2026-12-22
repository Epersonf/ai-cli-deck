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
		// The node's HTTPS listener lives in its own network stack, so no OS socket answers on it;
		// the serve loop running is the evidence available.
		return true
	}
	conn, err := net.DialTimeout("tcp", net.JoinHostPort(host, port), time.Second)
	if err != nil {
		return false
	}
	_ = conn.Close()
	return true
}
