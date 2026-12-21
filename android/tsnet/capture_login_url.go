package main

import (
	"fmt"
	"strings"
)

func (m *manager) captureLoginURL(format string, args ...any) {
	message := fmt.Sprintf(format, args...)
	for _, field := range strings.Fields(message) {
		if strings.HasPrefix(field, "https://login.tailscale.com/") {
			m.setLoginURL(strings.TrimRight(field, ".,;"))
			return
		}
	}
}
