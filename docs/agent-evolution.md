# Agent evolution

This document records the design and shipped foundation for agent-created Deck plugins. The current runtime supports bounded Lua prompt and response transforms.

## Goals

- Let an agent propose reusable improvements to its prompts, skills, tools and orchestration.
- Run proposals against repeatable examples before they affect future work.
- Keep the user able to inspect, approve, disable and roll back every active change.
- Keep the design portable across desktop, Android and provider CLIs.

## What can evolve

Treat these as increasing levels of power:

1. **Memory and skills:** record verified lessons and reusable procedures.
2. **Declarative plugins:** subscribe to named Deck events and call declared capabilities.
3. **Sandboxed scripts:** add bounded Lua code for data transforms and automation.
4. **Harness policy:** propose changes to prompt assembly, tool selection or turn orchestration.
5. **Deck core:** changes to trusted application code remain ordinary reviewed software changes.

Do not begin with unrestricted code execution on every model response. Start with named hooks such as `beforeTurn`, `afterTool` and `afterTurn`, each with typed input and output. A hook must have a timeout, resource budget and explicit capabilities.

## Plugin lifecycle

Inspired by Bukkit, a Deck plugin should have a manifest and lifecycle methods such as `onEnable`, `onDisable` and event handlers. The Deck should validate the manifest before loading the plugin, register declared handlers during enable, and remove them during disable. Failures should disable that plugin without taking down the chat runtime.

Plugins should declare the events and capabilities they need. Capabilities may include read-only turn context, a restricted memory operation or a named Deck tool. File access, network access, secrets, shell execution and process access must not be implicit.

Lua is a candidate for portable policy scripts because the Deck can provide a narrow host API and run scripts in a constrained runtime. The Lua engine, instruction limit, memory limit and platform packaging still need a prototype on both PC and Android. Provider plugins today are trusted TypeScript modules; they are not a safe execution sandbox for agent-authored code.

## Proposal and adoption loop

Use an evidence-based loop inspired by Harness²:

1. Capture a task outcome, failure or user correction as a candidate lesson.
2. Ask the agent to propose a versioned skill, declarative plugin or script with a reason and expected effect.
3. Run it against saved examples in an isolated test environment; compare behavior with the current version.
4. Show the diff, requested capabilities, test results and known limitations.
5. Require user approval before activation. Keep the previous version available for rollback.
6. Track later outcomes and disable or revise changes that regress.

Task-level experiments should not silently change the live runtime. A proposed improvement is not evidence of improvement; adoption should depend on measured examples and review.

## Runtime boundary

Keep trusted Deck mechanisms separate from evolvable policy. The runtime owns durable records, approvals, credentials, sandbox creation, event ordering, capability checks, timeouts and rollback. Plugins and harness policies decide only what the declared contract allows. This follows Exo's separation of durable runtime infrastructure from harness semantics, while making the Deck's trust boundary stricter for generated code.

The same event and capability contracts should work on PC and Android. Platform adapters may differ in sandbox implementation, but must report unsupported capabilities instead of silently granting broader access.

## Current Lua runtime

Agents can use the Deck MCP tools `plugin_list`, `plugin_install`, `plugin_enable`, `plugin_disable` and `plugin_remove`. Plugins live under the Deck config directory as `.lua` files. The runtime calls `onEnable` and `onDisable` during lifecycle changes, and calls `onPrompt(text)` and `onResponse(text)` for each chat turn.

Lua runs in Fengari with base, table, string and math libraries. The runtime removes `dofile`, `loadfile`, `load`, `require`, `collectgarbage`, `print`, `string.rep` and `string.format`; it does not expose `io`, `os`, filesystem, network or process APIs. Each hook has a 2,000 instruction budget, input is limited to 16 KB and source is limited to 64 KB. A failed response hook leaves the agent output unchanged. Disabled plugins stay installed across restarts.

This is a constrained first version. Hooks transform prompt and response text only; they cannot call Deck tools or subscribe to arbitrary events. Android performance, memory exhaustion beyond the instruction cap, proposal review, test fixtures, versions and rollback still need work.

## Phased implementation

1. Shipped: expose configured MCP servers and Deck skills in the integrations panel.
2. Shipped: agent-managed Lua plugin install, enable, disable and removal with lifecycle hooks.
3. Shipped: bounded prompt and response transforms in a Fengari sandbox.
4. Next: add typed Deck events and capability-scoped operations to plugins.
5. Next: add saved examples, proposal review, versions, approval and rollback.
6. Validate Android resource limits and plugin behavior before adding broader capabilities.

## References

- [Harness²](https://github.com/google-research/harness2) describes task-level Propose–Probe–Compose experiments and a persistent improvement harness, with editable prompts, guardrails, memory, tools, skills, scripts and plugins.
- [Exo harness architecture](https://exoharness.ai/docs/architecture/harnesses) separates durable runtime infrastructure from harness semantics. Its documentation notes that TypeScript harness and tool modules run as trusted code.
- [Exo data model](https://exoharness.ai/docs/architecture/data-model) treats the event log as durable state; the harness builds model context from that state.
