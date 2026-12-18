# Active MCP servers and skills

## Current state

Deck has controls for optional agent tools and configured MCP servers, but no single view that answers “what can this session use right now?” The existing MCP settings dialog lists custom servers for Claude profiles. Agent tools settings expose Deck-level optional skills. Provider CLIs may also have their own configured skills and MCP servers.

Configuration is not the same as active runtime state. A server can be configured but fail to connect; a skill can be installed but not be included for a particular provider or session. The UI should label these states separately.

## Proposed view

Add an Integrations view reachable from the main settings or session controls. It should show:

- **MCP servers:** name, source, owning profile, configured/connecting/ready/failed state, last check time and a concise error when available.
- **Skills:** name, source (Deck, provider or project), enabled/available state, profile or session scope, and whether the current agent can read it.
- **Effective session set:** the MCP servers and skills actually offered to the selected session, including whether each is loaded on demand.
- **Actions:** open configuration, retry status check, enable/disable where supported, and inspect details without exposing secret values.

Provide filters for profile, session, source and state. On mobile, show a compact list first and details on selection. Clearly distinguish Deck-global configuration, provider-profile configuration and project-local additions.

## Status model

Use explicit states rather than a single “active” flag:

| State      | Meaning                                                       |
| ---------- | ------------------------------------------------------------- |
| Configured | Saved in Deck or provider configuration.                      |
| Available  | The runtime can resolve its command, endpoint or skill files. |
| Connecting | A health check or provider startup is in progress.            |
| Ready      | The selected session has confirmed the integration is usable. |
| Failed     | The latest check failed; show a safe, bounded error summary.  |
| Disabled   | Present in configuration but deliberately not offered.        |
| Unknown    | Provider does not report runtime state.                       |

Never infer `Ready` from configuration alone. Some native CLIs do not expose live connection status; show `Unknown` and explain that limitation rather than claim certainty.

## Data and privacy

The backend should aggregate metadata from Deck configuration, provider adapters and the selected session. It should not return MCP header values, environment variables, API keys, authorization codes or full command output. Error details need redaction and size limits. Project-local integrations must be scoped to the session's working directory and clearly identified.

MCP tools already available to an agent and human-facing integration status are separate concerns: the UI can inspect readiness without making secret-bearing configuration available to other agents or profiles.

## Implementation sequence

1. Define a shared, typed status contract for skills and MCP integrations.
2. Add server aggregation using existing MCP configuration and skill discovery, labeling unavailable runtime checks as `Unknown`.
3. Add provider/session status adapters where the CLI exposes reliable lifecycle events.
4. Build the unified settings view with profile and session selectors, safe details, and mobile layout.
5. Add tests for profile isolation, secret redaction, unknown states and configured-versus-ready behavior.

The first profile-level inventory is implemented in Settings. Live provider connection reporting and project-local
integration discovery remain future work; the current view marks MCP connectivity as unknown when it cannot be
observed.
