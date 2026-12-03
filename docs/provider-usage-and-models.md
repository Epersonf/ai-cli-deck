# Modelos, uso e créditos por provider

Este documento descreve as informações que o Deck consegue obter de cada integração. Catálogos de modelos e limites são consultados no provider em tempo de execução; nomes de modelos não são mantidos em uma lista fixa no código.

## Regras comuns

- O seletor usa os modelos e modos anunciados pelo provider. Um único valor é mostrado como informação, sem abrir um menu sem escolha.
- Escolher um modelo numa conversa salva o modelo e o effort naquela conversa e como padrão do perfil. O padrão do perfil fica em `models.json`; novas conversas o reutilizam depois de reiniciar o Deck.
- Se um provider não anunciar esforço baixo, o Deck mantém o esforço nativo dele. Quando anuncia `low`, conversas novas começam em `low`; escolher outro effort salva a escolha no perfil.
- O painel de uso separa limites de assinatura, saldo monetário, contexto, cache e custo da conversa. Uma métrica ausente significa que a integração não a recebeu do provider; o Deck não estima saldo nem porcentagem.

## OpenAI Codex

O catálogo vem do Codex. O painel lê `account/rateLimits/read` pelo app-server e inclui os buckets de quota e os detalhes numéricos de crédito que a resposta da conta fornecer. A consulta não envia um prompt de modelo. Créditos de uso e limites de assinatura são itens distintos; nem todos os tipos de conta retornam saldo monetário.

O servidor oficial descreve `rateLimitsByLimitId`, percentuais usados, horário de reset e campos de crédito opcionais na [documentação do Codex app-server](https://learn.chatgpt.com/docs/app-server). A documentação também explica que créditos de uso não aumentam automaticamente os limites de assinatura.

## Claude Code

O catálogo vem do próprio Claude Code. Quando disponível, o Deck consulta os limites da conta que alimentam `/usage`. A integração não consulta um saldo de créditos monetários da API Anthropic; a API de uso/custos administrativos não equivale a um saldo restante de créditos e depende de credenciais administrativas.

O seletor de permissões mostra os cinco modos familiares do desktop: **Automático** (Claude decide quando pedir), **Manual** (pergunta antes das ações), **Aceitar edições**, **Plano** e **Permitir tudo**. “Permitir tudo” exige uma confirmação explícita sempre que for ativado. Os modos internos `dontAsk` e `auto` não aparecem como opções separadas.

## DeepSeek via Claude Code

Os modelos continuam dinâmicos via endpoint compatível com Anthropic. O Deck consulta `GET https://api.deepseek.com/user/balance` com a chave já salva no perfil e mostra o saldo total nas moedas retornadas. Essa consulta não gera uma chamada de inferência. A estrutura segue a [API oficial de saldo da DeepSeek](https://api-docs.deepseek.com/api/get-user-balance/).

## Antigravity

O Deck usa o ACP oficial do CLI. O ACP informa uso de contexto e, quando enviado, custo e tokens da conversa. O plano do Antigravity tem quotas e pode usar créditos de AI em overage, mas o ACP conectado não fornece ao Deck uma leitura de quota da conta nem o saldo de AI credits. Por isso o painel mostra contexto/custo recebidos e não tenta deduzir saldo. A distinção entre quota base e overage está na [documentação de planos do Antigravity](https://antigravity.google/docs/plans?app=cli).

## Grok Build

O ACP e a resposta do prompt fornecem tokens, contexto e custo da conversa. O painel mostra esses dados após o provider reportá-los. A integração do Grok Build não oferece atualmente ao Deck um endpoint de conta para ler a quota do plano ou o saldo de créditos. A conta API da xAI e o uso do Grok Build são produtos de cobrança diferentes; dados da API de uma equipe não seriam um saldo correto para uma sessão Grok Build.

## OpenCode

O Deck usa `opencode acp`. O catálogo é lido das opções de configuração da sessão ACP, com os modelos ativados para as credenciais e o projeto OpenCode; o Deck não mantém nomes de modelos numa lista fixa. Esforço e agente também são aplicados pelas opções ACP anunciadas pela sessão. A conversa informa tokens, contexto e custo quando OpenCode fornece `usage` e `usage_update`; o ACP não fornece uma leitura de créditos/saldo da conta.

O ACP oficial documenta autenticação via `opencode acp --login`, opções dinâmicas por sessão, retomada de conversas, comandos de compactação e métricas de uso: [documentação ACP do OpenCode](https://opencode.ai/docs/cli/acp/). O CLI é instalado com `npm install -g @opencode/cli` e usa as credenciais OpenCode desta máquina; a chave opcional `OPENCODE_API_KEY` é armazenada no profile.

## Outros profiles e endpoints compatíveis

Profiles customizados usam o catálogo, limites e métricas que a integração consegue consultar. Saldo monetário só aparece quando há um endpoint oficial de leitura de saldo implementado para aquele provider. Uma API key compatível com Anthropic/OpenAI, por si só, não garante acesso a saldo nem a relatórios administrativos.
