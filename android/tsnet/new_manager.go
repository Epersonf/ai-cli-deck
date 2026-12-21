package main

func newManager(stateDir string, upstream string) *manager {
	return &manager{state: "disabled", stateDir: stateDir, upstream: upstream}
}
