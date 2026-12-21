package main

func (m *manager) setHost(host string) {
	m.mu.Lock()
	defer m.mu.Unlock()
	m.host = host
}
