# Golden Rule

- Follow `GOLDEN_RULE.md` (mandatory) in every edit. It applies to new and changed code; it does not require refactoring existing code.

# Graphify

- Em tarefas de arquitetura ou navegação pelo código, consulte primeiro `graphify-out/graph.json` com `graphify query`, `graphify path` ou `graphify explain`.
- Após alterar, mover, adicionar ou remover código ou manifestos de dependências, regenere o grafo a partir da raiz com `graphify extract . --code-only --no-viz && graphify cluster-only . --no-label --no-viz`. Faça isso antes de concluir a tarefa para que o grafo reflita o estado final do código.
- Inclua `graphify-out/graph.json` e `graphify-out/GRAPH_REPORT.md` atualizados junto com as mudanças que os afetam. A extração usa análise estática local e respeita as exclusões de `.graphifyignore`.
