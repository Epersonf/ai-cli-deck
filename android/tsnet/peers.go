package main

import (
	"io"
	"log"
	"net"
	"tailscale.com/tsnet"
	"time"
)

// peerPort is where other decks on the tailnet reach this one for pairing and links (the deck's DEFAULT_PEER_PORT).
const peerPort = ":7850"

// maxPeerConns keeps one noisy tailnet device from holding every socket of the phone.
const maxPeerConns = 64

// forwardPeers hands tailnet connections to the deck's own peer port. The deck still checks the pairing code or the
// pinned key on every one, so this only gives the same reach the local network already has.
func (m *manager) forwardPeers(node *tsnet.Server, stop <-chan struct{}) {
	listener, err := node.Listen("tcp", peerPort)
	if err != nil {
		log.Printf("tailnet peer port: %v", err)
		return
	}
	go func() {
		<-stop
		_ = listener.Close()
	}()
	slots := make(chan struct{}, maxPeerConns)
	for {
		conn, err := listener.Accept()
		if err != nil {
			return
		}
		select {
		case slots <- struct{}{}:
			go func() {
				defer func() { <-slots }()
				m.pipe(conn)
			}()
		default:
			_ = conn.Close()
		}
	}
}

// pipe copies both ways between a tailnet connection and the local peer port until either side ends.
func (m *manager) pipe(in net.Conn) {
	defer in.Close()
	out, err := net.DialTimeout("tcp", m.peerUpstream, 5*time.Second)
	if err != nil {
		return
	}
	defer out.Close()
	done := make(chan struct{}, 2)
	go func() { _, _ = io.Copy(out, in); done <- struct{}{} }()
	go func() { _, _ = io.Copy(in, out); done <- struct{}{} }()
	<-done
}
