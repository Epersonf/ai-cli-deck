package main

import (
	"context"
	"net/http"
	"time"
)

// nodeIdentity is who Tailscale says is on the other end of a tailnet connection.
type nodeIdentity struct {
	ID   string
	Name string
	IP   string
	// Tags are the tailnet policy's tags on the node, as Tailscale reports them (never what the client says).
	Tags []string
}

// identify asks Tailscale itself (whois on the real connection) which node this request came from.
func (m *manager) identify(r *http.Request) (nodeIdentity, bool) {
	if m.whois != nil {
		return m.whois(r)
	}
	m.mu.Lock()
	node := m.node
	m.mu.Unlock()
	if node == nil {
		return nodeIdentity{}, false
	}
	client, err := node.LocalClient()
	if err != nil {
		return nodeIdentity{}, false
	}
	ctx, cancel := context.WithTimeout(r.Context(), 3*time.Second)
	defer cancel()
	who, err := client.WhoIs(ctx, r.RemoteAddr)
	if err != nil || who == nil || who.Node == nil || who.Node.StableID == "" {
		return nodeIdentity{}, false
	}
	identity := nodeIdentity{ID: string(who.Node.StableID), Name: who.Node.ComputedName, Tags: who.Node.Tags}
	if len(who.Node.Addresses) > 0 {
		identity.IP = who.Node.Addresses[0].Addr().String()
	}
	return identity, true
}
