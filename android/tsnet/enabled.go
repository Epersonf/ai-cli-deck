package main

import (
	"os"
	"path/filepath"
)

// enabledFile marks, inside the node's private state, that the person turned the node on.
func (m *manager) enabledFile() string { return filepath.Join(m.stateDir, "enabled") }

func (m *manager) rememberEnabled(on bool) error {
	if on {
		return os.WriteFile(m.enabledFile(), []byte("1"), 0600)
	}
	if err := os.Remove(m.enabledFile()); err != nil && !os.IsNotExist(err) {
		return err
	}
	return nil
}

func (m *manager) wanted() bool {
	_, err := os.Stat(m.enabledFile())
	return err == nil
}
