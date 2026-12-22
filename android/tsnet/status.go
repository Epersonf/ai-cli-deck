package main

type status struct {
	State     string  `json:"state"`
	URL       *string `json:"url"`
	LoginURL  *string `json:"loginUrl"`
	Host      *string `json:"host"`
	Cause     *string `json:"cause"`
	Stage     string  `json:"stage"`
	ElapsedMS int64   `json:"elapsedMs"`
}
