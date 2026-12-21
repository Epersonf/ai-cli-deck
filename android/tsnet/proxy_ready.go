package main

import (
	"net/http"
	"time"
)

func (m *manager) proxyReady() error {
	client := &http.Client{Timeout: 2 * time.Second}
	response, err := client.Get(m.upstream)
	if err != nil {
		return err
	}
	return response.Body.Close()
}
