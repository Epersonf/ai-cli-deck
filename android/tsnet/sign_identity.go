package main

import (
	"net/http"
	"strings"
)

var identityHeaders = []string{"X-Deck-Tailnet-Secret", "X-Deck-Node-Id", "X-Deck-Node-Name", "X-Deck-Node-Ip", "X-Deck-Node-Tags"}

// signIdentity drops anything a client sent under the deck's identity headers, then adds the real ones.
// The deck trusts them only with the shared secret, and only on a loopback connection from this helper.
func (m *manager) signIdentity(r *http.Request) {
	for _, header := range identityHeaders {
		r.Header.Del(header)
	}
	if m.secret == "" {
		return
	}
	who, ok := m.identify(r)
	if !ok {
		return
	}
	r.Header.Set("X-Deck-Tailnet-Secret", m.secret)
	r.Header.Set("X-Deck-Node-Id", who.ID)
	r.Header.Set("X-Deck-Node-Name", who.Name)
	r.Header.Set("X-Deck-Node-Ip", who.IP)
	if len(who.Tags) > 0 {
		r.Header.Set("X-Deck-Node-Tags", strings.Join(who.Tags, ","))
	}
}
