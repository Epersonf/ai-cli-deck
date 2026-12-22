package main

import (
	"errors"
	"net"
	"syscall"
	"testing"
)

type flakyListener struct {
	net.Listener
	errs []error
}

func (f *flakyListener) Accept() (net.Conn, error) {
	if len(f.errs) > 0 {
		err := f.errs[0]
		f.errs = f.errs[1:]
		return nil, &net.OpError{Op: "accept", Err: err}
	}
	return nil, net.ErrClosed
}

func TestProotAcceptFailureIsRetriedInsteadOfEndingTheControlServer(t *testing.T) {
	l := steady(&flakyListener{errs: []error{syscall.ENOSYS}})
	_, err := l.Accept()
	var temp interface{ Temporary() bool }
	if !errors.As(err, &temp) || !temp.Temporary() {
		t.Fatalf("ENOSYS from accept must be temporary so http.Serve retries, got %v", err)
	}
}

func TestClosedListenerStillEndsServe(t *testing.T) {
	_, err := steady(&flakyListener{}).Accept()
	var temp interface{ Temporary() bool }
	if errors.As(err, &temp) && temp.Temporary() {
		t.Fatalf("a closed listener must not be retried: %v", err)
	}
}
