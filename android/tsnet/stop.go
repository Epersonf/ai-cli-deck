package main

// stopNode is the person turning the node off: it stays off, also after a restart.
func (m *manager) stopNode() {
	m.mu.Lock()
	_ = m.rememberEnabled(false)
	node := m.node
	stop := m.stop
	m.node = nil
	m.generation++
	m.restarts = 0
	m.restarting = false
	m.stop = nil
	m.url = ""
	m.loginURL = ""
	m.host = ""
	m.cause = ""
	m.listener = false
	m.listenerAddr = ""
	m.state = "disabled"
	m.stage = "disabled"
	m.mu.Unlock()
	if stop != nil {
		close(stop)
	}
	if node != nil {
		_ = node.Close()
	}
}
