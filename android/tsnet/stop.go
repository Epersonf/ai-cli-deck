package main

func (m *manager) stopNode() {
	m.mu.Lock()
	node := m.node
	stop := m.stop
	m.node = nil
	m.stop = nil
	m.url = ""
	m.loginURL = ""
	m.host = ""
	m.state = "disabled"
	m.mu.Unlock()
	if stop != nil {
		close(stop)
	}
	if node != nil {
		_ = node.Close()
	}
}
