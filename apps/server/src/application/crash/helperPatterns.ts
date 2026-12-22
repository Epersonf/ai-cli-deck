/** Lines of the Tailscale helper log that come before a server restart, by the short name written to the journal. */
export const HELPER_PATTERNS: ReadonlyArray<{ kind: string; match: RegExp }> = [
  { kind: 'accept4-enosys', match: /accept4: function not implemented/ },
  { kind: 'proxy-refused', match: /proxy error: dial tcp .*connection refused/ },
  { kind: 'fetch-failed', match: /fetch failed/ },
];
