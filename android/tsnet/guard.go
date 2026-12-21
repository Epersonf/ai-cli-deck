package main

import (
	"crypto/subtle"
	"net/http"
)

// guard lets only the deck server through: every control call carries the secret both processes were started with.
// Without a secret (a dev run) the control API stays open, as it was.
func guard(secret string, next http.Handler) http.Handler {
	if secret == "" {
		return next
	}
	want := []byte("Bearer " + secret)
	return http.HandlerFunc(func(w http.ResponseWriter, r *http.Request) {
		if subtle.ConstantTimeCompare([]byte(r.Header.Get("Authorization")), want) != 1 {
			http.Error(w, "unauthorized", http.StatusUnauthorized)
			return
		}
		next.ServeHTTP(w, r)
	})
}
