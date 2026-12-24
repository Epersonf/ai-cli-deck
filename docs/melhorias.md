# Lista de melhorias

## Abertas

- **Print branco depois de queda do navegador.** `BrowserPages.run` recria a página vazia em silêncio; deveria voltar à última URL ou devolver erro.
- **Excluir qualquer perfil (pedido do dono, 24/12/2026).** Hoje só perfis criados pelo usuário têm "excluir" (`useProfileActions.tsx`, `group.profile`). Os nativos (claude, codex, opencode) precisam poder ser ocultados: lista persistida no servidor, sem apagar chats nem login, e volta por "Novo perfil". Também evitar dois perfis com o mesmo nome.
- Bolinha amarela de status inacabada (clone ai-cli-deck-status).
- Teto de processos do guard-procs.sh (30) virar configuração no Deck.

## Feitas

- Prints brancos do navegador do agente (24/12/2026): as opções ANGLE/SwiftShader faziam o Chromium abortar no print; removidas.
