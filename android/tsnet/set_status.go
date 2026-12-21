package main

func (m *manager) setStatus(state string, url string) {
	m.mu.Lock()
	defer m.mu.Unlock()
	m.state = state
	m.url = url
}
