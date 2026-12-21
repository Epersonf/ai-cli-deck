package main

import (
	"log"
	"net/http"
	"os"
	_ "tailscale.com/feature/androidbin"
	_ "tailscale.com/feature/androiddns"
)

func main() {
	manager := newManager(os.Getenv("DECK_TAILNET_STATE"), os.Getenv("DECK_TAILNET_UPSTREAM"))
	server := &http.Server{Addr: "127.0.0.1:7843", Handler: manager.handler()}
	log.Fatal(server.ListenAndServe())
}
