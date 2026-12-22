package main

import (
	"errors"
	"net"
	"syscall"
)

// steadyListener keeps the control server alive when proot answers accept4 with "function not implemented".
type steadyListener struct{ net.Listener }

// transientError marks an error as one http.Server.Serve should retry with its own backoff.
type transientError struct{ error }

func (transientError) Temporary() bool { return true }
func (e transientError) Unwrap() error { return e.error }

func steady(l net.Listener) net.Listener { return steadyListener{l} }

func (s steadyListener) Accept() (net.Conn, error) {
	conn, err := s.Listener.Accept()
	if errors.Is(err, syscall.ENOSYS) {
		return nil, transientError{err}
	}
	return conn, err
}
