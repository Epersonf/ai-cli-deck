package main

import (
	"log"
	"time"
)

// endStage reports the stage that is ending; the caller holds the lock.
func (m *manager) endStage() {
	if m.onStage != nil {
		m.onStage(m.stage, time.Since(m.stageSince))
	}
}

func logStage(stage string, took time.Duration) {
	log.Printf("tsnet stage %s lasted %dms", stage, took.Milliseconds())
}

// settle verifies a node that just became ready right away, so "connected" does not wait for the next watch tick.
func (m *manager) settle() { go m.check() }
