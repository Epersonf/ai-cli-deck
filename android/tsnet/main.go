package main

import (
	"log"
	"net/http"
	"os"
	_ "tailscale.com/feature/androidbin"
	_ "tailscale.com/feature/androiddns"
	"tailscale.com/net/netns"
)

func main() {
	// Android gives an app no default-route interface to bind to, so tsnet's bound sockets never connect and the
	// login URL never appears. This node has no VPN device or policy routing: plain sockets are what it needs.
	netns.SetEnabled(false)
	manager := newManager(os.Getenv("DECK_TAILNET_STATE"), os.Getenv("DECK_TAILNET_UPSTREAM"))
	if peer := os.Getenv("DECK_TAILNET_PEER_UPSTREAM"); peer != "" {
		manager.peerUpstream = peer
	}
	manager.resume()
	go manager.watch()
	handler := guard(os.Getenv("DECK_TAILNET_SECRET"), manager.handler())
	server := &http.Server{Addr: "127.0.0.1:7843", Handler: handler}
	log.Fatal(server.ListenAndServe())
}
