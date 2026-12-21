package main

func (m *manager) setLoginURL(url string) {
	m.mu.Lock()
	defer m.mu.Unlock()
	m.loginURL = url
	m.state = "needs-approval"
}
