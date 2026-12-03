# Economia de tokens com RTK

O ajuste global **Economia de tokens** usa os hooks oficiais do [RTK](https://github.com/rtk-ai/rtk) para reescrever comandos e reduzir a saída enviada ao modelo. O binário fica junto ao servidor em `apps/server/vendor/rtk/` e é copiado para a pasta persistente do app quando a opção é ativada. Não é instalado no PATH do sistema.

## Providers compatíveis

O RTK atual tem hooks para Claude Code, Codex, Antigravity e OpenCode. Isso também cobre DeepSeek e endpoints personalizados que executam por Claude Code. O Deck aplica a configuração global e aos homes privados de cada profile. O Grok Build e outros agents sem hook no RTK upstream não são interceptados.

Ao desligar a opção, o Deck pede ao RTK para remover seus hooks dos mesmos diretórios. A preferência global é salva em `DECK_STATE_DIR/token-saving.json` e restaurada ao iniciar o servidor.

## Obter o código e compilar

O repositório do RTK fica separado do código do servidor em `dependencies/rtk`. Com o checkout do Deck:

```bash
git submodule update --init -- dependencies/rtk
bash scripts/build-rtk-bundle.sh
```

Se estiver trabalhando de um arquivo fonte sem submódulos, clone o RTK nesse diretório separado antes de compilar:

```bash
mkdir -p dependencies
git clone https://github.com/rtk-ai/rtk.git dependencies/rtk
bash scripts/build-rtk-bundle.sh
```

É necessário Rust e Cargo atuais (RTK pede Rust 1.91 ou posterior). O script compila do código clonado com `--no-default-features`, que mantém os hooks e filtros Apache-2.0 sem incluir o componente opcional BUSL-1.1, e coloca o executável na pasta de bundle correspondente à plataforma.

Para gerar o binário incluído no APK, use Linux ARM64 ou instale no host x64 o alvo Rust e o linker GNU cruzado `aarch64-linux-gnu-gcc`. O Ubuntu ARM64 dentro do proot executa um binário Linux GNU ARM64; um binário Android/Bionic não serve nesse ambiente. O script de build do APK compila esse alvo antes de montar `deck-src.bin`, que é empacotado dentro do APK e extraído na instalação.

O build do APK requer que o clone do RTK esteja disponível em `dependencies/rtk`. A pasta `apps/server/vendor/rtk/linux-arm64/rtk` é o executável integrado; não copie o repositório inteiro para o pacote instalado.

## Ferramentas opcionais nos chats

As chaves **Caveman** e **Graphify** ficam ao lado da opção RTK em Settings e também são globais e persistentes. Caveman injeta o skill upstream nos novos chats para respostas concisas. O próprio skill tem custo de tokens de entrada; use o toggle para medir se a redução de saída compensa no seu uso.

Graphify instala o pacote Python do submódulo `dependencies/graphify` em um ambiente virtual dentro do diretório de estado do servidor e acrescenta o CLI ao PATH dos agents. O toggle torna o CLI e uma instrução curta disponíveis nos novos chats; ele não indexa pastas automaticamente. Peça ao agent `graphify . --no-viz` quando um grafo ajudar. A primeira instalação precisa de Python 3.11.5+ e acesso ao PyPI; no APK o servidor instala `python3-venv` no Ubuntu proot.

Desligar Caveman ou Graphify remove sua instrução dos novos chats; o ambiente Python do Graphify fica no diretório de estado para o próximo uso. Os projetos upstream estão fixados como submódulos: [Caveman](https://github.com/JuliusBrussee/caveman) (MIT) e [Graphify](https://github.com/Graphify-Labs/graphify) (Apache-2.0). O APK inclui apenas o skill necessário do Caveman e o pacote Python do Graphify, além do binário RTK.

## Manutenção

O RTK está fixado como submódulo para registrar a revisão usada pelo Deck. Para atualizar, avance o submódulo, compile novamente os alvos distribuídos e inclua os binários atualizados no bundle do servidor. Confira os requisitos de compilação e licenças do upstream antes de trocar a edição ou habilitar features adicionais.
