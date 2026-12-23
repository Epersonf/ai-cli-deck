# Golden Rule

- Follow `GOLDEN_RULE.md` (mandatory) in every edit. It applies to new and changed code; it does not require refactoring existing code.

# Graphify

- Em tarefas de arquitetura ou navegação pelo código, consulte primeiro `graphify-out/graph.json` com `graphify query`, `graphify path` ou `graphify explain`.
- Após alterar, mover, adicionar ou remover código ou manifestos de dependências, regenere o grafo a partir da raiz com `graphify extract . --code-only --no-viz && graphify cluster-only . --no-label --no-viz`. Faça isso antes de concluir a tarefa para que o grafo reflita o estado final do código.
- Inclua `graphify-out/graph.json` e `graphify-out/GRAPH_REPORT.md` atualizados junto com as mudanças que os afetam. A extração usa análise estática local e respeita as exclusões de `.graphifyignore`.

# Phone limits

- Android kills an app's child processes (the deck server and every chat with it) above 32 processes; the deck alone uses about 25. Never start parallel test runners, Gradle or other fan-out commands directly: use `npm run test:phone` for tests and prefix other heavy commands with `scripts/guard-procs.sh`, which stops them before the limit. The crash journal (`/api/external/crashes`) records `processes` at the last heartbeat before every restart.
