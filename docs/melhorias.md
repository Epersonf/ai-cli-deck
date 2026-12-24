# Lista de melhorias

## Abertas

- **Excluir qualquer perfil (pedido do dono, 24/12/2026).** Hoje só perfis criados pelo usuário têm "excluir" (`useProfileActions.tsx`, `group.profile`). Os nativos (claude, codex, opencode) precisam poder ser ocultados: lista persistida no servidor, sem apagar chats nem login, e volta por "Novo perfil".
- Bolinha amarela de status inacabada (clone ai-cli-deck-status).
- Teto de processos do guard-procs.sh (30) virar configuração no Deck.

## Feitas

- Prints brancos do navegador do agente (24/12/2026): as opções ANGLE/SwiftShader faziam o Chromium abortar no print; removidas.
- Página perdida por queda do navegador volta à última URL ou devolve erro (24/12/2026).
- Perfil novo com nome repetido ganha número (24/12/2026).
