package main

import "log"

func (m *manager) logCause(cause string) {
	log.Printf("node cause: %s", cause)
}
