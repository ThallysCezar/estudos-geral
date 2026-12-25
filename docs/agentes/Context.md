# Context.md — o que existe no site e em que ponto estamos

Última atualização: 2026-12-25. Atualize ao fechar um marco (regra em `Agent.md`). Se algo aqui parecer antigo, confira no disco antes de agir.

## Conteúdo novo escolhido pelo Thallys (2026-12-25)

- Ele aprovou seguir a ordem sugerida na revisão do conteúdo: banco de dados, IA, Azure e o resto. Nove tópicos novos: `java#g8` e `#g9` (tabelas e consultas), `spring#e7`, `#e8`, `#e9` e `#h10` (JPA, paginação, Flyway, WireMock e OpenAPI), `docker-kubernetes#f5` e `#j6` (Job/CronJob, Argo CD e Gateway API) e `system-design#j3` (entrevista com erros e correções).
- **IA:** OrderFlow AI usa Java 25, Spring Boot 4.1 e Spring AI 2.1.1. O projeto foi montado e executado com um modelo simulado. O que mudou: propriedades sem `.options`, `base-url` terminando em `/v1`, memória com `SessionAdvisors` (o `ChatMemory` está obsoleto desde a 2.1), `.options()` recebe o builder, artefato `spring-ai-vector-store-advisor`. O servidor MCP 2.1.1 só atende em `/mcp` com `spring.ai.mcp.server.protocol: STREAMABLE` escrito.
- **Nuvem:** 28 tópicos têm um trecho "Na Azure" no fim de "Como usar". Os comandos `az` foram conferidos com `--help` da CLI 2.94 (não executados em uma conta).
- **Selo "opcional"** nos tópicos que podem ficar para depois (Java `j8`; Spring `g8`, `h8`; Mensageria `kf9` a `kf11`; IA, parte do capítulo 2B; 11 dos 17 sistemas de System Design). Os outros seis têm "comece por este".
- Assuntos repetidos (Thallys, 2026-12-25: "Encurtar e apontar para o principal"). O assunto completo fica em um lugar só: idempotência em `mensageria#g1`, outbox em `mensageria#g2`, saga em `mensageria#g3`, fila de mortas em `mensageria#f3`, timeout/retry/circuit breaker em `spring#g2`. Estes ficam curtos, com o que muda ali e o link: `arquitetura#f4` e `#g3`, `nuvem#g2` e `#g3`, `spring#g5`, `system-design#h2`, `conceitos-backend#d2` e `#d3`. Não voltar a explicar tudo neles. `arquitetura#h2` (falha parcial) e `conceitos-backend#d1` (chave em uma API) tratam de outra ideia e continuam completos.

## Tópico modelo de texto: Nuvem a1 (2026-12-25, aprovado: "PODE SEGUIR")

- Ele achou que os tópicos juntam conceitos demais. A releitura deu razão a ele: cada caixa trazia um exemplo e termos próprios, e a recapitulação, o exercício e o cartão cobravam coisas novas.
- `nuvem.html#a1` foi reescrito como modelo: uma ideia central, um só exemplo (OrderFlow) do caso ao cartão, termo novo explicado quando aparece, recapitulação em três frases só com o que foi visto, exercício que continua a história. As caixas, classes e ids não mudaram; saiu o bloco `tr-takeaway`.
- O que saiu (CapEx/OpEx, egress, quotas, jitter, Savings Plans, Nitro, VXLAN) continua em outros tópicos da trilha.
- Aprovado, é o padrão de texto de todas as trilhas. **As oito trilhas e os nove cadernos públicos estão inteiros nesse formato (2026-12-25).** Os textos do mapa clicável do começo (`assets/js/<pagina>.inline.js`, campos `oq`, `ps` e `cf`; em IA, também `sub`, `pq`, `ex` e `alem`) foram reescritos em 2026-12-25: de uma a quatro frases curtas por campo, sem travessão, seta ou número sem fonte. Nesses campos, `<` precisa virar `&lt;` (o painel usa innerHTML), menos em IA, que usa textContent. No mesmo dia, 601 blocos de Java e Spring foram conferidos no compilador com as bibliotecas reais (não executados), e o SQL rodou em um PostgreSQL. Ficaram como estavam: o caderno de finanças, e os laboratórios e etapas do OrderFlow na IA. Nos cadernos sem código (inglês, oratória e boa parte da biblioteca), o título "Como fica no código?" virou "Um exemplo".
- Uma só empresa (OrderFlow) atravessa a trilha; o exercício usa um sistema vizinho (estoque, entregas, pagamentos). Os assuntos se ligam por links `#id`.
- Os subtítulos antigos saíram dos cabeçalhos das caixas 3, 5, 6 e 7. Títulos, ids, `data-exercise-id` e a letra correta não mudaram.
- Spring: o `fallbackMethod` do Resilience4j fica no `@Retry`, que é a camada de fora.
- Em `l1` a `l3` de Nuvem e `z1` a `z3` de Spring não há caixa de caso. Preços e limites de provedores mudam: o texto pede para conferir na documentação.

## Docker e Kubernetes: texto e correções (2026-12-25)

- Só conteúdo: layout, barra lateral, rótulos, ids, gabaritos, `data-k` e títulos dos nós não mudaram.
- **Correções técnicas** em cerca de 270 trechos, exemplos de código e nós do mapa, entre eles: `spring-boot:build-image` precisa de daemon; a imagem do Postgres já declara volume anônimo; `docker system prune --volumes` só apaga os anônimos nas versões atuais; segredo em arquivo no Spring é com `configtree`; liveness reinicia o container no mesmo Pod, e só a terceira falha conta; readiness não olha o banco por padrão; `targetPort` errado não esvazia os endpoints; Guaranteed exige CPU e memória iguais; EBS é por zona e a segunda réplica fica em `ContainerCreating`; rollback é um novo rollout, não é instantâneo; o ingress-nginx foi aposentado em março de 2026; no Helm 4, `--atomic` virou `--rollback-on-failure`.
- **Manifestos** de exemplo que o cluster recusaria (sem `selector` ou labels) foram completados.
- **Exercícios:** os enunciados e explicações de a1, c2, e1, e3, h2, i2 e j5 foram corrigidos. As letras corretas não mudaram.

## Arquitetura: texto e correções (2026-12-25)

- Só conteúdo: layout, barra lateral, rótulos, ids, gabaritos, `data-k` e títulos dos nós não mudaram. O Thallys prefere a versão original das páginas, com tudo na lateral.
- **Dez exercícios** tiveram as três alternativas reescritas, quase todos por trazerem opções de outra pergunta (b1 a b4, c1, d2 a d5, e1), mantendo a letra correta.
- **Correções técnicas** em cerca de 150 trechos, entre eles: percentis e médias com contas que fecham; Regra de Três; fila e banco não dividem transação (outbox); quadrante da dívida é do Fowler; `hash % N` não é hash consistente; `IDENTITY` desliga o batching do Hibernate; o servidor não enxerga quais campos do JSON o cliente lê; Problem Details é a RFC 9457; o Linkerd não usa Envoy; números sem fonte saíram.
- **Comandos de terminal** de Docker/Kubernetes e Nuvem terminavam com `\\` em vez de `\`, e não funcionavam ao copiar. Corrigidos; o contrato 15 falha se voltar.
- Falta: Nuvem, no mesmo formato.

## Spring: texto e correções (2026-12-25)

- Mesmo tratamento de Java: abertura curta, rótulos sem número nem emoji, tom direto. Ids, gabaritos (`data-correct`), `data-k` e títulos dos nós não mudaram.
- **Onze exercícios tinham alternativas de outra pergunta** (b5, b6, c1, c2, f6, g1 a g5) ou repetidas (b3). As opções e explicações foram reescritas mantendo a letra correta. Procurar o mesmo problema em Arquitetura, Docker/Kubernetes e Nuvem.
- **Correções técnicas** em cerca de 150 trechos, entre eles: `ContentCachingRequestWrapper` só serve depois do `doFilter`; readiness não reinicia pod nem checa banco por padrão; `@Async` no Boot usa pool de 8 threads com fila sem limite; fallback do Resilience4j vai no `@Retry`; `requestMatchers` depois de `anyRequest()` impede a subida; `graceful` é padrão desde o Boot 3.4; `@MockitoBean` no lugar de `@MockBean`; RFC 9457.
- O simulador de proxy saiu de b6 (starters) e foi para c3 (autoinvocação).
- Selos dos grupos c, e, f, g e z estavam trocados e foram corrigidos.
- Contrato 10: Spring saiu de `docsComPilares` (piso 141).

## Java: leitura por tópico, texto e correções (2026-12-24)

- Saíram os números e emojis dos rótulos e o tom de propaganda. Código, diagramas, ids, gabaritos e `data-k` não mudaram.
- **Correções técnicas** em cerca de 60 trechos, entre eles: `computeIfAbsent` só é atômico no `ConcurrentHashMap`; `interrupt()` não acorda thread em `BLOCKED`; `volatile` não grava na RAM; `normalize()` sozinho não impede path traversal; BCrypt não é memory-hard; o Hibernate atualiza todas as colunas por padrão; RFC 9457 no lugar da 7807; as distâncias do exercício `ex-java-a4` agora combinam com o gabarito.
- **No site todo:** `List<Item>`, `<pid>` e parecidos sumiam da tela por falta de escape (também dentro dos exemplos de código); crases literais viraram `<code>`. O contrato 14 falha se voltar a acontecer. A explicação dos exercícios (`data-rationale`) é texto puro, e o `quiz-engine.js` escapa e converte as crases.
- Contrato 10: Java saiu de `docsComPilares` (piso 195).
- Os comentários dentro dos blocos de código de Java não foram revistos.

## Simplificação: correções e piloto (2026-12-24)

Pedido do Thallys: analisar o site inteiro, porque ele sente que falta algo e que está complexo demais.

**Defeitos corrigidos**
- **Código com `§0§` no lugar de comentários, strings e anotações**, em 714 blocos de 10 documentos. A regra que realça números envolvia o marcador antes de ele ser trocado de volta. Corrigida em `hl()` dos dez `*.inline.js`; o `render-check` agora falha se sobrar marcador.
- **Backup incompleto:** ficavam de fora Java, os tópicos de IA, plano de prática, certificações e simulados. Na tela inicial, restaurar terminava em erro depois de gravar.
- **Painel de progresso** contava os nós do mapa como se fossem tópicos e ignorava "marcar dominado" e o plano de prática.
- **A busca lateral** apagava a seção "mapa" até recarregar a página, em todas as trilhas e cadernos com mapa.
- Janela de escolha do dia mostrava "undefined" e falava de V1/V2; o acervo ainda descrevia versões que não existem mais.

**Estrutura nova**
- `assets/js/dados.js`: única lista de chaves de progresso, com backup e contagem (tela inicial e acervo). O contrato 13 falha se um documento novo usar chave fora dela.
- `assets/js/indice.js`: lista de tópicos e marcos, **gerada**. Criou, renomeou ou removeu tópico ou marco: rode `node scripts/gera-indice.mjs` (contrato 12).
- `assets/js/busca.js`: Ctrl+K único, que acha qualquer tópico.
- Tela inicial em três passos: revisar, ler, construir. A janela de escolha saiu; o histórico de alternância continua e indica de quem é a vez.
- **Revisão espaçada** em `quiz-engine.js` (todos os documentos): o exercício volta em 1, 3, 7, 21 e 60 dias; errou, recomeça. Chave `site.revisao.v1`.

`assets/js/progress-widget.js` ficou sem uso; apagar só com OK do Thallys.

**Leitura de um tópico por vez: Mensageria (no ar) e Java (ver seção acima)**
- (Desfeito, ver o visual novo) `assets/js/leitura.js` e `assets/css/leitura.css`: um tópico por vez, escolhido pela âncora. O HTML continua inteiro; "página inteira" volta ao modo antigo.
- 84 códigos internos no texto, como "(g2)", viraram links com o nome do tópico.

## Tela inicial no visual "Painel" (2026-12-24)

Escolhido pelo Thallys entre três propostas (Painel, Mapa de metrô, Caderno). Uma versão só com texto e links foi recusada: simples não é vazio.

- `assets/css/inicio.css` (novo) tem todo o CSS da página, com a busca e o backup. Cor e ícone de cada documento ficam em `assets/js/visual.js`.
- Cartão principal: "Mão na massa", a próxima etapa do OrderFlow. O Thallys recusou a versão que servia para continuar a leitura. As 42 etapas ficam em `assets/js/orderflow-passos.js`, dividem os 12 marcos do plano e partem de um repositório vazio. O progresso fica em `site.orderflow.passos.v1`; a última etapa de um marco marca o marco em `plano-pratica-v1`, e marco já marcado conta com todas as etapas.
- A alternância de documentos (`site.index.alternancia.v1`) deixou de ser usada na tela inicial.
- Cores do cartão principal ("Noite", escolhida em 2026-12-24): fundo escuro com um toque da cor do assunto; a caixa, um cartão da ilustração e o botão levam a cor. Fundo claro todo colorido e anel no lugar da ilustração foram recusados.
- O título grande é em português simples e os links de ajuda e de revisão usam `assets/js/titulos-simples.js`. Tópico novo em documento da semana precisa de uma linha lá (contrato 2b). Os títulos dentro das trilhas não mudam.
- O Pomodoro só flutua na tela inicial quando está em uso; o botão fica em "Ferramentas".

## Visual "Painel" em todas as páginas (2026-12-24)

Aprovado pelo Thallys depois de ver uma página de cada tipo.

- `assets/css/painel.css` vem por último no `<head>` e cobre o visual antigo. `assets/js/painel.js` monta o topo das páginas de leitura, os anéis, a ilustração e os cartões que abrem e fecham.
- Trilhas e cadernos (2026-12-24, noite): voltaram ao visual original, a página inteira corrida com toda a navegação na barra lateral, a pedido do Thallys. `leitura.*` saiu do projeto e estas páginas não usam mais `painel.*`. `assets/css/estudo.css` cuida só do topo da lateral, das perguntas da abertura e da posição do Pomodoro. Modo teste, revisar erros, voltar ao topo, zerar e nível ficam no menu de três pontos (`.mais`, aberto e fechado em `responsive-drawer.js`).
- A abertura de cada página tem uma frase e as perguntas que os assuntos respondem (`.perguntas`), na cor do quadro correspondente. "Um tópico por vez" e a versão enxuta foram tentados e recusados: mudanças ali só com pedido do Thallys. Os títulos de `titulos-simples.js` continuam em uso na tela inicial (contrato 2b).
- **Desenho das 18 páginas de conteúdo (trilhas e cadernos), aprovado pelo Thallys:** página na largura toda, capítulos que abrem e fecham à esquerda, uma coluna de texto e "Neste assunto" à direita (`aula.css` e `aula.js`). Cores no estilo Dracula, do `:root` da própria página (`paleta.css` é só da tela inicial, a pedido do Thallys). Depois de mudar `aula.css` ou `aula.js`, rodar `node scripts/versiona-aula.mjs`: sem isso o navegador mostra o arquivo antigo por 10 minutos. Cada parte do assunto tem cor pela função (`.f-*` em `aula.css`): roxo para entender, ciano para fazer, vermelho para o que quebra, rosa para o exercício e azul para o cartão de memória. `aula.js` tira os títulos do índice das caixas da página (`PARTES`) e dos `h4` soltos.
- **Pomodoro sem página (2026-12-25).** As configurações são um modal criado por `assets/js/pomodoro.js`, aberto por `.abre-pomo` ou por link para `ferramentas/pomodoro.html`, que agora só encaminha para `index.html#pomodoro`. `pomodoro-settings.js` saiu.
- Prática e ferramentas: o topo (`.hero.pn`) e os textos estão no próprio HTML, com `body.pn-lab` ou `body.pn-ferr`. Os 12 marcos do plano ganharam título simples, com o nome antigo logo abaixo.
- Acervo: lista em grupos. O radar e a linha animada saíram; as descrições longas ficam em "Mais sobre cada caderno".
- O Pomodoro só flutua quando está em uso; o botão fica na barra do topo ou na lateral.
- `baseline.json` foi regravado inteiro.

## Cinco tópicos novos (2026-12-11)

Commitados no `main` (`0374eb9`, `b940847`, `b89a496`). Vindos de uma triagem de posts e do curso interativo designed-to-scale.vercel.app (40 lições; a maior parte já estava coberta). Backup em `Arquivados/2026-12-11-antes-topicos-insta/`.

- `trilhas/arquitetura.html`: `d1b` "MVC, camadas e hexagonal: onde mora a regra de negócio" (depois de d1, chassi de pilares, sem emoji). Sem nó novo na trilha: os marcos da Arquitetura não têm um nó por estilo.
- `trilhas/ia.html`: `t4-rag-depurar` (4.7) "RAG em produção: as oito etapas e como depurar de trás para frente", depois do GraphRAG; nó com `id:` próprio em `assets/js/ia.inline.js`.
- `trilhas/system-design.html`: `h4` (descoberta de serviços) e `h5` (consenso e eleição de líder) no fim da parte "Sobreviver à falha"; dois nós no marco 08 de `assets/js/system-design.inline.js`.
- Verificado: check-links, audit-chassi (tags balanceadas), diff-snapshot (só mudanças, nenhuma perda), contratos 11/11, navegador sem erro. Baseline regravado em cada commit.
- `cadernos/ingles.html`: `i3` "Estudar com IA: a rotina de 30 minutos e os prompts prontos" no fim da parte "Como aprender" (tópico de método, sem fechamento). Feito sem o conteúdo do post de origem, que não abre sem login. Backup em `Arquivados/2026-12-11-antes-ingles-ia/`.
- Corrigido (`b940847`): o exercício `ex-arq-d1` (Camadas) tinha alternativas sobre Bounded Contexts para uma pergunta sobre controller que chama o repository. Gabarito continua B.

## Trilha de Mensageria no chassi da IA (2026-12-06)

Tudo commitado no `main` (último commit: `8555bcc`, deploy verde). Os 45 tópicos de `trilhas/mensageria.html` (c1 a kf13) seguem o mesmo padrão de tópico da trilha de IA (ver seção abaixo), feito em 7 lotes + limpeza final.

- `data-exercise-id` (`ex-msg-XX`) mantidos; a correta nunca é a opção mais longa; sem emoji (restam só ✓, ✕ e ✉ de interface). Em `assets/js/mensageria.inline.js` os rótulos "teste", "estudo" e "revisar" também perderam o emoji.
- Corrigidas referências do outbox em d2/d3 (apontavam para h2; o tópico é g2).
- **Teste 10 dos contratos de regressão** conta os rótulos numerados do chassi "pilar". Mensageria saiu de `docsComPilares` (como a IA) e o piso caiu de 270 para 250 (as cinco trilhas restantes somam 251). Ao migrar outra trilha para o chassi da IA, tire-a dessa lista e reajuste o piso, ou o deploy falha.
- Antes de commitar, rode também `node --test scripts/tests/regression-contracts.test.mjs` (o CI roda; os lotes 5 a 7 quebraram o deploy por isso).
- Backups em `Arquivados/2026-12-05-antes-mensageria-lote*` e `2026-12-06-antes-mensageria-*` (não rastreados; não commitar).

## Trilha de IA reescrita em três fases (2026-12-05)

Tudo commitado no `main` (último commit: `dd1ff15`). Motivo: o Thallys pediu para revisar todo o conteúdo de IA, tirar o tom amador e deixar os projetos atraentes para empregadores.

- **Fase 1:** parte 2B "O modelo por dentro" (memória, quantização, KV cache, rodar localmente) e três labs (`lab-2b-quant`, `lab-2b-kv`, `lab-2b-qlora`).
- **Fase 2:** os tópicos das partes 1 a 6 de `trilhas/ia.html` seguem um padrão único, nesta ordem: `.caso` (hipotético, ou "Caso real" só com fonte) → `.direto` "O que é" → `.analogia` → `.duo` "Como funciona por baixo dos panos" + bloco extra → tabela ou `figure.dg` opcional → `.vs` antes/depois → `.duo` "Para que serve" / "Por que é importante" → "Como usar" com Java/Spring AI → `.gotcha` "Armadilhas" → `details.alem` com fontes (opcional) → `.ver` → bloco `projeto` → `.topico-fechamento` (rótulos "Recapitulando", "Teste de fixação", "Flashcard · toque para virar"). Sem emoji, sem versão de modelo nem preço que envelheça, sem número sem fonte.
- Os `data-exercise-id` antigos foram mantidos para preservar o progresso salvo no navegador.
- **Fase 3:** os blocos "Projeto do conceito" e os tópicos de método da parte 7 (escada, carro-chefe, mercado) pedem Java/Spring primeiro; a linha `pj-java` agora diz "Em Python" com a alternativa. Decisão do Thallys: os 13 labs continuam em Python. O bloco de atenção em NumPy (1.7) ficou em Python porque o objetivo é a conta.
- Imagens `ia-hierarquia-funil.svg` (1.4) e `ia-ecossistema-4-pilares.svg` (1.9) saíram da página (tom antigo e emoji); os arquivos continuam em `assets/img/ia`.
- `assets/js/quiz-engine.js`: as mensagens "Correto!" e "Incorreto" não têm mais emoji (vale para todas as trilhas).
- Estado medido: `ia.html` com 84 tópicos, 38 símbolos funcionais restantes (↗, ✕, ✓ em CSS e saídas de código, botões da barra lateral escritos pelo JS); quiz com a correta mais longa em 29% das questões.
- **O deploy roda `diff-snapshot` e falha quando um gabarito muda.** Toda reescrita de questão exige `node scripts/snapshot.mjs --gravar` no mesmo commit. Falha "No artifacts named github-pages" no passo de deploy é instabilidade do GitHub: basta `gh run rerun`.
- Backup do lote 3 em `Arquivados/2026-12-05-antes-fase2-lote3/` (não rastreado; não commitar).

## Plano de prática, tópicos de especialista e revisões (2026-10-30 a 2026-11-15)

Tudo abaixo está commitado no `main` (último commit de conteúdo: `485ef6d`). Motivo do trabalho: o Thallys comparou o acervo com vagas de engenharia e arquitetura de IA e de backend sênior e pediu para fechar as lacunas.

- **Plano de prática (2026-11-15, commit `bb56d86`):** página nova `lab/plano-de-pratica.html` + `assets/js/plano-pratica.inline.js`. É o **caminho principal de prática**: o OrderFlow em 3 fases e 12 marcos (`#m01` a `#m12`), ligados a 10 habilidades. Cada marco tem "O que construir", "Pronto quando" e "Leia antes". Progresso em `localStorage` `plano-pratica-v1`. O `<head>` e o CSS base vêm de `lab/projetos.html`. Registrada em `DOCUMENTOS_ESPERADOS`, `DOCS` (n 20; o Pomodoro passou a 21) e `PALETTE_DATA` do acervo, `PALETTE_DATA` do índice, README, barra `.island` do `index.html` e da bancada. O resto da prática ganhou papel declarado na própria página: aquecimentos, laboratórios de IA, OrderFlow AI guiado e "Projeto do conceito" são apoio; as missões opcionais da bancada e os projetos em escada são opcionais; o carro-chefe vem depois. `#t7-escada` da trilha de IA aponta para o plano. Decisão em aberto: trocar o domínio do projeto para fiscal ou financeiro depois da fase 2.
- **Página de certificações (2026-11-16):** `lab/certificacoes.html` + `assets/js/certificacoes.inline.js`, com o `<head>` e o CSS do plano de prática. Cinco provas na ordem escolhida pelo Thallys (AZ-900, AI-200, AI-103, CLF-C02, SAA-C03), cada uma com o que cobra, onde focar e o critério para marcar; trilha de 12 semanas (`#s01` a `#s12`: AZ-900 nas 4 primeiras, AI-200 nas 8 seguintes); método de estudo; e quatro certificações fora de AWS e Azure (Databricks GenAI Engineer, GitHub Copilot GH-300, Claude Certified Architect, CKAD). Progresso em `localStorage` `certificacoes-v1`. Registrada em `DOCUMENTOS_ESPERADOS`, `DOCS` (n 21; o Pomodoro passou a 22), paletas, README e barra do índice. Pesos, preços e formatos vêm de guias de terceiros consultados em novembro de 2026 e a página avisa disso; os percentuais da SAA-C03 (30/26/24/20%) foram depois confirmados no guia oficial; o acesso à prova da Anthropic não. A seção `#topicos` é a trilha de estudos, com 79 tópicos completos nas cinco provas (2026-11-17), cada um em `<details class="topico">` com: dois botões (simulado ou preparação oficial e o material oficial do tópico), o que é, como funciona, tabela comparativa, exemplo, o que saber, "não confunda", pratique e três questões no estilo da prova com resposta escondida. Ids: AZ-900 `#t01`–`#t18` (domínios `#az-d1`–`#az-d3`); AI-200 `#a2-01`–`#a2-17`; AI-103 `#a3-01`–`#a3-17`; CLF-C02 `#cp-01`–`#cp-15`; SAA-C03 `#sa-01`–`#sa-12` (domínios `#<prova>-d1`…). Cada prova tem `cert-aviso` com o simulado oficial (AZ-900 pelo link da avaliação prática; AI-200 `aka.ms/AI200-PA`; AI-103 `aka.ms/AI103-PA`; AWS pela página de preparação do Skill Builder) e barra de progresso própria (`data-bar`/`data-lab`). Todos os links externos responderam 200 em 2026-11-17. Tabelas `.top-tab` rolam na horizontal abaixo de 620px.
- **Simulados (2026-11-17):** `lab/simulados.html` + `assets/js/simulados.inline.js` (motor) + `assets/js/simulados-dados.js` (banco, `window.SIMULADOS[<prova>]` com `{id, d, q, o, c, e}`; alternativas embaralhadas na hora). Três modos: treino com correção imediata (filtro por domínio), simulado cronometrado (1 min por questão, nota por domínio, revisão das erradas) e caderno de erros (errou, entra; acertou no caderno, sai). Estado em `localStorage` `simulados-v1` (`erros`, `hist`). Banco atual: AZ-900 com 360 questões, 20 por tópico (`assets/js/simulados-az900-a/b/c.js`, objeto `window.SIM_AZ900[tNN]` com `[enunciado, alternativas, correta, explicação]`; `simulados-dados.js` monta `qs` com `t` e `d`). Formatos: cenário com 4 alternativas, "Avalie a afirmação" (Sim/Não) e "Complete a frase". Na página de certificações, cada tópico da AZ-900 tem o teste de 20 questões (`assets/js/quiz-topico.js`, `div.top-quiz[data-prova][data-t]`), que grava erros e o último resultado (`top`) no mesmo `simulados-v1`; o gerador usa `quiz: true` na prova para trocar as 3 questões abertas pelo teste. A página de simulados filtra por domínio ou por tópico (`?t=t05`). A alternativa correta é estritamente a mais longa em 21% das questões de 4 alternativas (reequilibrado em 2026-11-17); manter esse controle nas próximas provas. Os scripts de bancos precisam ser carregados antes de `simulados-dados.js`. Todas as questões são ORIGINAIS, escritas a partir dos guias oficiais; o Thallys pediu "questões anteriores das provas" e isso foi recusado porque questões reais são confidenciais pelo acordo do candidato (dumps). Para acrescentar uma prova, crie a entrada em `simulados-dados.js` com `nome`, `corte`, `oficial`, `dominios` e `qs`. Registrada em `DOCUMENTOS_ESPERADOS`, `DOCS` (n 22; o Pomodoro passou a 23), paletas, README e barra do índice; ligada pela navegação de `lab/certificacoes.html`. AI-200 (2026-11-17): 340 questões, 20 por tópico, em `assets/js/simulados-ai200-a/b/c.js` (`window.SIM_AI200["a2-NN"]`, ids `ai200-a2-NN-MM`; domínios: 01–04, 05–09, 10–13, 14–17), com teste por tópico na página de certificações; correta estritamente a mais longa em 18%. AI-103 (2026-11-17): 340 questões em `assets/js/simulados-ai103-a/b/c.js` (`window.SIM_AI103["a3-NN"]`, ids `ai103-a3-NN-MM`; cinco domínios: 01–05, 06–11, 12–13, 14–15, 16–17), com teste por tópico; correta estritamente a mais longa em 17%. CLF-C02 (2026-11-17): 300 questões em `assets/js/simulados-clf-a/b.js` (`window.SIM_CLF["cp-NN"]`, ids `clf-cp-NN-MM`; domínios: 01–03, 04–07, 08–13, 14–15), quase só cenários de 4 alternativas como na prova da AWS, mais "Verdadeiro/Falso"; correta estritamente a mais longa em 13%. Corrigido em 2026-11-17 um erro de aspas na linha do filtro `?t=` de `simulados.inline.js` que impedia a página de simulados de abrir; ao validar, rode `node --check` em TODOS os `assets/js/*.js`. SAA-C03 (2026-11-17): 240 questões em `assets/js/simulados-saa-a/b.js` (`window.SIM_SAA["sa-NN"]`, ids `saa-sa-NN-MM`; domínios: 01–03, 04–06, 07–09, 10–12; nota de corte 72), só cenários de 4 alternativas; correta estritamente a mais longa em 14%. Banco completo: 1.580 questões nas cinco provas, todas com teste por tópico na página de certificações. O calendário de 12 semanas ficou em `#trilha`. A página é gerada por script que não está no repositório: para editar, altere o HTML direto.
- **Bancada reorganizada em torno do plano (2026-11-15):** `lab/projetos.html` e `assets/js/projetos.inline.js`. São 23 missões: 13 guias (12 de marco e a I02, apoio do extrator) aparecem primeiro, ordenadas pelo marco; 10 opcionais (J01-J03, S02, S03, A01, A02, C01, C02, R01) ficam no `<details id="maisMissoes">`, no domínio financeiro original. Campos novos da missão: `marco` (número ou lista), `apoio`, `hab`, `adapt` ("No plano: ..."), `first` + `firstDone` (primeira sessão de 90 minutos), `extra` ("Para ir além"). Mapa marco -> missão: 1 S01, 2 R03, 3 R02, 4 S04, 5 I01, 6 I04, 7 e 8 I03, 9 I05, 10 I08, 11 S05, 12 C03 e A03. R02 e R03 foram reescritas de RabbitMQ para Kafka (a área `rabbit` passou a se chamar "Spring + Mensageria"); S04, S05 e I08 são novas; I06 e I07 foram fundidas como `extra` de I04 e I01. Cada marco do plano tem a linha "Passo a passo na bancada" com link `projetos.html#project-XX`; as âncoras `project-XX` são `<span hidden>` na página, porque o `check-links` exige o id. Stack das missões atualizada para Java 25 e Spring Boot 4. Verificado executando o script com um DOM simulado (grade, contagens e fichas pelo hash); **não** verificado no navegador. Versões anteriores em `Arquivados/2026-11-15-antes-bancada-piloto/` e `-antes-bancada-reorg/`.
- **Trilha de IA uniformizada (2026-11-15, commit `f8d99cf`):** 30 títulos reescritos no padrão direto (ids iguais), 94 trechos de linguagem inflada limpos e 14 respostas certas encurtadas (a certa era a mais longa em 50% dos exercícios; agora em 31%). Não foram tocados os nomes dos nós da trilha visual nem os rótulos fixos do chassi.
- **Projetos de IA no plano (2026-11-15, commits `da1219d` e `485ef6d`):** seção `#projetos-ia` em `lab/plano-de-pratica.html`: tabela dos cinco formatos de projeto de IA (extração, RAG, agente, IA no desenvolvimento, plataforma), quatro cartões e quatro roteiros completos `article.piloto`: `#extrator` (notas fiscais; a IA lê o PDF e o XML é o gabarito; Python), `#revisor` (pull request; Python), `#assistente` (RAG sobre o acervo, sem indexar `.topico-fechamento`; Python) e `#agente` (eventos do Kafka; Java). Cada roteiro tem cuidados, cinco passos, primeira sessão de 90 minutos **sem IA** com código, sessões seguintes e critério de conclusão. As caixas "projeto concluído" usam a classe `pia-feito` e as chaves `ia-*` no mesmo `localStorage`, fora da contagem dos 12 marcos. Decisão do Thallys: parar de acrescentar tópicos e priorizar prática. Verificado só em parte: leitura do XML e função de pontuação rodadas; código com Pydantic, BeautifulSoup e o Java do agente não foram executados.
- **Tópicos de especialista (2026-11-15, commits `a392d99` e `f6d69dd`):** 18 tópicos no chassi "pilar", cada um com exercício, flashcard, nó na trilha e um bloco `.cs` "Laboratório no OrderFlow" (3 passos, "Pronto quando" e o marco do plano), inserido antes do `topico-fechamento`.
  - Mensageria `kf7` a `kf13`: contratos de eventos (Schema Registry e Avro), CDC com Debezium, Kafka Streams, event sourcing, reprocessamento, SNS/SQS/EventBridge e Kafka 4 (KRaft, novo rebalanceamento, share groups).
  - Java `a6` (Java 25) e `i7` (structured concurrency e scoped values).
  - Spring `b7` (Boot 4 e Framework 7), `g7` (Gateway e Config), `g8` (WebFlux), `h8` (imagem nativa, com comparação com Quarkus), `h9` (Modulith).
  - Arquitetura `f6` (OpenAPI e AsyncAPI), `f7` (testes de contrato), `g7` (multi-tenancy), `j6` (RFC).
- **Trilha de IA, parte 6 (2026-11-15, commit `510a0d7`):** `t6-gateway` (6.7 gateway de LLM), `t6-golden` (6.8 golden set e regressão), `t6-governanca` (6.9 governança e LGPD), `t6-nuvem` (6.10 Azure e Bedrock), no chassi "direto", com "Projeto do conceito". Limpeza de 21 trechos com linguagem exagerada ou número sem fonte. Os percentuais do gráfico `#vagas` foram mantidos (são do levantamento do Thallys).
- **Mini animações (2026-12-25, pedido do Thallys):** 90 cenas em System Design, Arquitetura, Nuvem, Spring, Java e IA, só onde ver acontecendo ajuda. Na página, `<figure class="anim" data-anim="ID">` com título e o que observar, no fim de "Como funciona". A cena fica em `assets/js/animacoes/<trilha>.js`, e o motor e a explicação do formato, em `assets/js/animacoes.js`. Elas começam paradas, têm Assistir, Voltar e Avançar, e respeitam "reduzir movimento". O contrato 17 confere que cada figura tem a sua cena. Depois de mudar um desses arquivos, rode `node scripts/versiona-aula.mjs`.
- **Imagens (2026-12-25, pedido do Thallys):** 63 `<figure class="fg">` nas mesmas seis trilhas, onde mostram algo que a animação não mostra. São HTML e SVG, sem arquivo de imagem, com o estilo em `assets/css/animacoes.css`. Tipos: `fg-tela` (saída de terminal com linhas numeradas), `fg-barras`, `fg-tempo` (linha do tempo), `fg-partes` (texto com partes coloridas), `fg-lado` (comparação) e `fg-svg`. "Saída real" na legenda quer dizer que o comando foi executado (PostgreSQL 16, Spring Boot 4.1, Java 21, Terraform 1.17). O resto é exemplo, e a legenda diz isso. Os preços do S3 em `nuvem.html#d2` são de dezembro de 2026.
- **Laboratórios 1 a 6 de IA reescritos (2026-12-25).** O Lab 5 usa `MCPServer`, nome novo do `FastMCP` na versão 2 da biblioteca `mcp`, e o Lab 8 usa `debug_mode`, porque o Agno tirou `show_tool_calls`.
- **Não verificado em documentação oficial nesta rodada** (os tópicos avisam para conferir): atributos de `@Retryable` e a propriedade de versionamento de API do Framework 7; forma do `StructuredTaskScope` (preview); sintaxe do LiteLLM; propriedades do Azure no Spring AI; aposentadoria da AI-102 e a AI-103 (fonte: blogs de preparação).
- **Micro Frontends (2026-10-31):** `cadernos/micro-frontends.html` reconstruído no chassi padrão e ampliado de 4 para 10 tópicos (`mfe-01` a `mfe-10` + `mfe-aprender`), 5 partes; chaves `micro-frontends-CL-*`. Card em "Cadernos complementares" do `index.html`, cuja grade passou de 3 para 2 colunas.
- **Revisões de conteúdo (2026-10-30 e 31):** Keycloak (`conceitos-backend` `g4`/`g5`) e conteúdo de IA gerado pelo agente Atuador do Orquestra corrigidos (transporte do MCP, nomes de parâmetros de raciocínio, exageros, 67 emojis decorativos). Removidos 1.242 prefixos duplicados ("Correto.", "Exato.") dos `data-rationale` em todos os documentos: o motor de quiz já escreve o veredito, então **um rationale nunca começa com Correto, Exato ou Incorreto**.
- **Estado de verificação (2026-11-15):** contratos 11/11, links sem quebra, tags balanceadas, `diff-snapshot` sem perdas. Resposta certa mais longa: IA 50%, demais trilhas editadas entre 26% e 36% (limite 60%).
- **Não verificado:** renderização no navegador dos tópicos novos e das caixas de laboratório; caixas de marcar e versão de celular do plano de prática. O servidor local não pôde ser iniciado e `file://` só abriu a página do plano.
- **Backups:** `Arquivados/2026-10-30-antes-revisao-ia-atuador/`, `2026-10-31-antes-rationale-prefixos/`, `2026-10-31-antes-mfe-expansao/`, `2026-11-15-antes-kafka-contratos/`, `2026-11-15-antes-topicos-especialista/`, `2026-11-15-antes-ia-gateway/`, `2026-11-15-antes-plano-pratica/`, `2026-11-15-antes-labs-kafka4/`.

## Caderno de finanças e investimentos (2026-10-18)

- Criada `cadernos/financas-investimentos.html` como material educacional geral: orçamento/objetivos, reserva, liquidez, renda fixa, Tesouro/CDB/CDI/FGC, ações, FIIs, ETFs, diversificação, avaliação, plataformas, custos, tributação geral e prevenção a golpes. Não registra dados pessoais nem recomenda ativos.
- A sugestão recebida foi contextualizada: 6 meses é referência ajustável (CVM apresenta estimativa de 6–12); D+0 depende das condições do produto; FGC cobre créditos elegíveis e não Tesouro; 100% CDI não significa retorno líquido; divisão 25/25/25/25 e quantidade fixa de ativos não são regras universais.
- Fontes listadas: CVM/Portal do Investidor, FGC e B3; Investidor10 foi descrito como ferramenta privada, com permissões e termos a conferir. Integrada à Home, Acervo, paletas, progresso e README. Backup pré-catálogo: `Arquivados/2026-10-18-antes-nota-financas/`. Sem commit/publicação.
- Imagem enviada pelo usuário incorporada no início do caderno em `assets/img/financas/mapa-mental-financas-investimentos.png`, no padrão `figure.topic-img`, com alt/legenda e visualizador compartilhado `img-modal`; asset local, sem dependência remota. Check-links agora verifica 328 alvos e contratos seguem 11/11.
- Adicionada uma etapa navegável de plano em três fases, com percentuais do material marcados como cenário didático, fórmulas parametrizadas, simulação fictícia e automação segura. Removidos dados pessoais do anexo (aporte, despesas, perfil/trabalho) e nomes/taxas promocionais de bancos; incluídos limites sobre a meta de reserva, volatilidade de IPCA+ e rendimentos de FIIs. A contagem do caderno passa a 15 e a do widget global a 502. Tributação resumida com ressalvas e fonte da Receita Federal.
- Contratos (11/11) e links locais passaram; auditoria específica do chassi ainda reporta lacunas por tópico, e a renderização visual não foi feita. Ver HANDOFF antes de declarar conformidade completa.

- **Certificados e cursos de IA (2026-10-21):** bloco recolhido "Para ir além" no tópico `#t7-canais` de `trilhas/ia.html`, com o resumo da análise de vagas de AI Engineer feita pelo Thallys (RAG/evals/agentes 80–90%, Azure 45%, AWS/MLOps 40%, GCP 35%, MCP 30%), 9 credenciais gratuitas e a ordem sugerida. Sem dado pessoal, sem preço fixo; itens não confirmados ficaram de fora. A versão completa (com LinkedIn e opções descartadas) é do Thallys e não vai para o site.

- **Biblioteca: 6º livro e conexões com as trilhas (2026-11-03):** `cadernos/biblioteca.html` ganhou a parte 06 *Clean Architecture* (tópicos `h1` a `h3`, `id="p8"` para não deslocar os ids antigos; fonte: `clean-architecture-na-pratica.md` do vault); "Ler de verdade" e "Como aprender" viraram 07 e 08. Caixa nova `.estante` (CSS em `<style id="estante-css">` em cada arquivo): "Na estante" nos tópicos de trilha que tratam do mesmo assunto de um livro, e "Onde isso aparece nas trilhas" no caminho de volta. Piloto: Arquitetura a2 ↔ bib a1, System Design j1 ↔ bib d1, Java d3 ↔ bib e2, e os tópicos h1–h3 apontando para Arquitetura d1, d2, d5, e3, j1. Escalado em 2026-11-03: 17 caixas "Na estante" (Arquitetura a2, c4, j1, d1, d2, d3, d5, e2, e3, g3; System Design j1, b2, c2, k11, k12; Mensageria g3; Java d3) e 11 caminhos de volta na biblioteca (a1, a3, a4, b1, b3, c2, c3, d1, d2, e1, e2), além de h1–h3.

- **Caderno Python para quem vem de Java (2026-10-21):** `cadernos/python-para-java.html` + `assets/js/python-para-java.inline.js` (chassi clonado do caderno de governança; chaves `python-para-java-CL-*`). 12 tópicos em 5 partes (ambiente e módulos; tipagem, coleções, funções/decorators, exceções/with; dataclass e Pydantic; FastAPI e async; pytest e Docker) + "Como aprender". Cada tópico tem a caixa "a ponte com o Java" e um "Projeto do conceito" que alimenta o Projeto 1 da trilha de IA. Card no acervo; a barra "Python" de `#vagas` na trilha de IA aponta para ele. Totalmente integrado ao ecossistema: registrado em `regression-contracts.test.mjs` (DOCUMENTOS_ESPERADOS), `DOCS` e `PALETTE_DATA` de `acervo.inline.js`, `PALETTE_DATA` de `index.inline.js`, `README.md` e `audit-quiz-lengths.mjs`.

- **Projetos na trilha de IA (2026-10-21):** Partes 07 e 08 padronizadas e harmonizadas: Parte 07 com id="p7" e tópicos `#t7-ciclo` (ciclo do zero ao deploy), `#t7-escada` (os quatro projetos em escada: 1 chat com ferramentas, 2 RAG, 3 agente com MCP, 4 carro-chefe) e `#t7-ancora` (o carro-chefe); Parte 08 com id="p8" e tópicos `#t8-ciclo` (o ciclo de aprendizado), `#t8-canais` (canais e cursos em português) e `#t8-pratica` (como pesquisar e o que praticar). Todos os 6 tópicos equipados com chassi pedagógico completo (casos, analogias, armadilhas, fontes, exercícios +50 XP com quizzes equilibrados e flashcards). Os 36 tópicos dos Níveis 1 a 6 terminam com a caixa `.projeto` ("Projeto do conceito": o que construir, qual projeto alimenta, "Pronto quando" mensurável, linha "Em Java"), antes do `topico-fechamento`; CSS em `<style id="projeto-css">`. Python é a linguagem principal. Marco novo na trilha "Nível 7: Projetos" com ids explícitos (`n-proj-*`), para não deslocar o progresso. O domingo do `index` abre direto a trilha de IA (o Thallys não quis opção separada de projetos). Laboratório (`lab/projetos.html`) não é pré-requisito.

- **Vagas de AI Engineer e barra do topo (2026-10-21):** seção `#vagas` ("O que as vagas pedem") no topo de `trilhas/ia.html`, antes da trilha: barras das 15 skills mais pedidas (amostra de 20 vagas, out/2026), cada uma ligada ao tópico que a ensina; em laranja, o que o site não cobre (Python/FastAPI, 95%: maior lacuna do site). Tabela por faixa, conclusões, roteiro para quem vem de Java e limitações ficam recolhidos. O bloco de certificados em `#t7-canais` aponta para `#vagas` em vez de repetir números. Saíram do topo da trilha de IA o link quebrado "Ver Versão V1" (apontava para a própria página) e o link do `docs-md` (continua no `index.html` e no `acervo.html`). Barra `.island` do `index.html` e do `acervo.html`: bloco `<style id="island-fix">` iguala altura e fonte dos itens, impede quebra de texto e passa para duas linhas quando não cabe (antes vazava; a barra precisa de ~1.175px e o bloco tem 1.120px).

## Revisão didática transversal (2026-10-17)

- Pedido: revisar as demais áreas com o mesmo cuidado didático aplicado à IA, sem redesenhar os documentos. Mantidos estrutura, ordem e chassi; alterados explicações, cenários, resumos e exercícios nos sete arquivos de `trilhas/` (Arquitetura, Docker/Kubernetes, Java, Mensageria, Nuvem, Spring e System Design) e sete `cadernos/` (Biblioteca, Conceitos de Backend, Git, Governança e Segurança, Inglês, Linux e Oratória). A trilha de IA não foi modificada nesta passada.
- Corrigidos números e resultados hipotéticos que pareciam medições reais, regras universais sem contexto e garantias excessivas. Exemplos relevantes: custo de memória e capacidade de Virtual Threads; streaming de arquivos; segurança de uso do load factor; entrega/ack/idempotência em mensageria; limites de cache e semântica de contêiner; responsabilidade compartilhada; locking S3 do Terraform; progresso do Git reflog; e regra dos 95% no estudo de inglês.
- Exercícios e resumos dos tópicos foram alinhados onde a explicação principal mudou. Cenários inventados agora estão identificados como hipotéticos/ilustrativos; preservados exemplos numéricos quando eram definições, configurações ou entradas explicitamente exemplificativas.
- Backups anteriores à revisão: `Arquivados/2026-10-17-revisao-didatica-outras-areas/` (14 HTML). Não regravar baseline; `diff-snapshot` compara com alterações preexistentes e reporta mudanças históricas também. Verificações executadas após a edição final devem ser registradas no handoff desta revisão.
- Revisão de conteúdo dirigida, não certificação linha a linha de todas as afirmações. Inspeção visual não realizada: navegador local bloqueou URL `file://` por política. Nenhum commit ou publicação.

### Segunda passada — cenários, complexidade e garantias

- A pedido do Thallys, a revisão foi ampliada nos mesmos 14 documentos (as sete trilhas e sete cadernos), sem reestruturar páginas. Antes desta passada, cópias do estado revisado ficaram em `Arquivados/2026-10-17-revisao-didatica-segunda-passada/` (14 HTML).
- Em 311 blocos, o rótulo sem comprovação “INCIDENTE REAL DE PRODUÇÃO” passou a “CENÁRIO HIPOTÉTICO DE PRODUÇÃO”. Cabeçalhos genéricos “Falhas Reais” também foram corrigidos para “Falhas comuns” ou “Riscos comuns”; exemplos e números permanecem como premissas de ensino, não evidência empírica.
- Corrigidos outros excessos localizados: O(1) atribuído à paginação keyset; custos de threads/heap e streaming; pinning de Virtual Threads (diferença entre JDK 21–23 e 24+, com fonte JEP 444/491); `maxUnavailable` tratado como garantia de zero downtime; disponibilidade garantida em Kubernetes gerenciado; assinatura Git como prova de identidade; e tarifação de rede apresentada como igual entre provedores.
- `Spec.md` passou a exigir que cenário real tenha fonte, que números hipotéticos sejam tratados como premissas e que complexidade venha acompanhada de condições.
- Fontes primárias conferidas: JEP 444 e JEP 491 do OpenJDK; documentação do Kubernetes sobre Deployment/rolling update; documentação Java de `Files.lines`; PostgreSQL `LIMIT/OFFSET`; documentação do Git sobre commit/assinatura; e orientação de preços de rede da AWS. Esta é uma revisão dirigida, não uma auditoria formal linha a linha.
- Verificações finais a registrar no HANDOFF: manter sem quebras links, contratos, tags, quiz e diff-snapshot; baseline não deve ser regravado. Inspeção visual continua bloqueada para `file://`; sem commit/publicação.
- Passe complementar autorizada pelo Thallys: corrigidas também afirmações remanescentes de maior impacto em Java, Nuvem e Mensageria. Exemplos numéricos de benchmark foram explicitados como hipotéticos ou dependentes de medição; DBaaS/PITR, escolha NoSQL, prefetch, throughput persistente e quorum deixaram de prometer números ou garantias universais. Backup anterior deste passe: `Arquivados/2026-10-17-revisao-didatica-passe-final/` (5 documentos). Links locais e contratos seguem válidos; quizzes dessas três páginas permanecem abaixo do teto heurístico; `git diff --check` sem erros. Nenhum redesign, commit ou baseline regravado.

## IA aplicada ao desenvolvimento (2026-10-17)

- O pedido foi melhorar didática preservando estrutura: a trilha `trilhas/ia.html` mantém seções, ordem, chassi, navegação e visual; a intervenção revisa explicações e exemplos já existentes.
- Corrigidos modelos mentais que tratavam delimitadores de prompt como barreira contra injection, prompt como contrato de correção, spec como fonte infalível e agente como executor autônomo. Tool calling: o backend valida, autoriza, executa e limita cada ferramenta.
- A bancada tem a missão `I04` (agente Spring com consulta read-only, isolamento por tenant, limites, aprovação humana e testes locais); total de projetos foi atualizado de 18 para 19 na bancada e Home. Aquecimentos continuam 18.
- A missão verifica suporte a tool calling do modelo/provider escolhido; quando não houver suporte local, a integração é testada com modelo falso. Nenhum segredo ou dado real nos exercícios.
- Referências técnicas oficiais consultadas: Spring AI Tool Calling e documentação de Prompt Engineering da OpenAI. Sem mudança na estrutura da trilha e sem baseline regravado.
- Revisão didática adicional: removidos resultados de negócio e métricas apresentados sem evidência como fatos; cenários agora são identificados como hipotéticos e pedem validação. Corrigidas explicações absolutas sobre memorização de LLM, pré-treino/SFT/RLHF/DPO, gargalo PCIe, model tiering, avaliação de RAG e quality gates. Painel de nós e corpo foram alinhados nos conceitos tocados; a trilha segue preservando estrutura e ordem.
- Verificação desta passada: `check-links` (302 alvos, sem quebras), contratos 11/11, auditor de quiz da IA 18/36 (50%, abaixo do teto de 60%), `audit-chassi` sem tags desbalanceadas e `git diff --check` limpo. `diff-snapshot` aponta alterações acumuladas desde 2026-10-13 e nenhum tópico removido; baseline não regravado. Inspeção visual não executada.

## Novos tópicos (2026-10-17)

Pedido do Thallys: acrescentar assuntos que faltavam e responder duas perguntas de entrevista.

- `trilhas/ia.html`: 2.3 ampliado para temperatura, top-k e top-p; novos 4.3 "Tokens, sentenças e chunks" (RAG e streaming viraram 4.4 e 4.5), 5.6 "Frameworks de agentes: Agno, LangChain, LangGraph e Spring AI" e 6.6 "Como avaliar um agente: resultado, trajetória e Ragas". Primeira vez que a IA recebe `details.alem` (CSS `alem-css` e listener de impressão trazidos do System Design). Fatos de Agno e Ragas conferidos na documentação oficial em 2026-10-17.
- `trilhas/mensageria.html`: parte nova "Kafka na prática" (`#pkafka`, tópicos `kf1` a `kf6`: partição e chave, consumer group e rebalance, retenção e replay, acks/idempotência/transações, Spring Kafka com DLT, consumer lag), antes de "Como aprender" (que virou a parte 12). Decisão: **mais foco em Kafka, mantendo o RabbitMQ**; reescrever a trilha com Kafka como principal foi descartado. 4 nós novos no marco do Kafka.
- **As duas perguntas de entrevista ficam no caderno de dúvidas** (`cadernos/conceitos-backend.html`), no formato completo pedido pelo Thallys: conceito por trás, como funciona, como resolver passo a passo e um bloco "Como responder numa entrevista" (`.cs`): `g2b` "JWT é legível por qualquer um: por que ele é seguro" e `h2b` "A imagem Docker de 2 GB e o deploy lento". A primeira versão do Docker (`b6`, enxuta, na trilha) foi retirada; o tópico `b4` da trilha de Docker ganhou um link para o caderno. Regra derivada: **pergunta de entrevista ou dúvida do Thallys vai para o caderno de dúvidas, explicada do conceito à resposta**, e as trilhas só apontam para lá.
- Tópicos novos sem emoji; no `.caso` da IA e da Mensageria, `<b>` vira rótulo de linha própria (CSS), então negrito no meio do texto usa `<strong>`. O motor do quiz já escreve "Correto!"/"Incorreto" antes da explicação: `data-rationale` não deve começar com essas palavras.
- Backup: `Arquivados/2026-10-17-antes-novos-topicos/`. Verificado: audit-chassi, diff-snapshot sem perda, check-links, contratos 11/11, quiz-vies abaixo de 60% nos quatro documentos, console limpo, 375px sem overflow. Baseline não regravado (mudanças são só acréscimos). Nada commitado.

## Pomodoro compartilhado (2026-10-12)

Widget opcional em todas as páginas HTML ativas, criado por `assets/js/pomodoro.js`; `assets/css/pomodoro.css` fornece o estilo comum. Sem configuração, o widget mostra apenas “Técnica Pomodoro”; salvar etapas em `ferramentas/pomodoro.html` habilita o timer. Sugestões: quatro focos de 25 min, pausas de 5 min e pausa longa de 15 min após o quarto foco. Preferências e sessão usam `site.pomodoro.config.v1` e `site.pomodoro.session.v1`. A sessão usa `endsAt`, avança as etapas automaticamente e mantém a contagem ao navegar entre páginas no mesmo perfil/origem. Sinais sintetizados com Web Audio marcam início, fim e começo automático da etapa seguinte; a configuração oferece “Testar som” e informa quando o navegador bloqueia áudio. A posição do widget sobe quando a página também exibe os botões “Início” e “voltar ao topo”. `localStorage` não sincroniza entre notebooks.

## Performance: corrigida (2026-10-09)

**A causa era o JS inline bloquear a renderização, e a correção é tirá-lo do caminho crítico.** Medido com instrumentação por bloco: num documento típico, um único bloco de ~84 KB responde por ~83% do tempo até interativo.

A correção: mover os blocos `<script>` inline para `assets/js/<doc>.inline.js` e referenciar com `<script defer>`. A ordem de execução é preservada (defer mantém a ordem entre si), e os `<script src>` existentes recebem `defer` quando ainda não tiverem.

Piloto em `trilhas/arquitetura.html`: mediana de 4 execuções caiu de **664 ms para 93 ms**. Tópicos, grupos, nós, diagramas e globais conferidos; progresso salvo e painel funcional. Backup em `Arquivados/2026-10-09-antes-defer/`.

**Escalado para 17 documentos** em 2026-10-09, com `node scripts/extrai-js-inline.mjs --gravar`. Medido contra o backup em `Arquivados/2026-10-09-antes-defer/`, mediana por documento:

| documento | antes | depois |
|---|---|---|
| java | 763 ms | **99 ms** |
| arquitetura | 664 ms | **93 ms** |
| system-design | 1252 ms | **71 ms** |
| cadernos/linux | 463 ms | **52 ms** |
| conceitos-backend | 402 ms | **74 ms** |
| nuvem | 1420 ms | **109 ms** |
| docker-kubernetes | 919 ms | **87 ms** |
| spring | 779 ms | **87 ms** |
| mensageria | 662 ms | **73 ms** |
| biblioteca / inglês / oratória | 238 / 221 / 145 ms | **51 / 47 / 41 ms** |
| index / acervo | 55 / 64 ms | **25 / 36 ms** |

Conteúdo conferido igual em todos (tópicos, grupos da trilha, nós, diagramas, fechamentos), progresso salvando com a chave certa e painel da trilha abrindo em 8 documentos testados, console limpo.

`cadernos/git.html` entrou depois, uma vez corrigido o escape (ver abaixo): 48 ms, 16 tópicos.

**Um documento ficou de fora, de propósito:** `trilhas/ia.html` foi **convertido e revertido** — já era rápido (94 ms) e a requisição extra o deixou 2x mais lento (201 ms). A transformação só compensa onde há JS caro bloqueando. Não reconverta sem medir.

`ferramentas/prompt-studio.html` ficou dentro do ruído (35 → 33 ms); mantido por simplicidade. `lab/tutorial-api.html` e `ferramentas/tutorial-api.html` não têm JS inline.

Script da transformação: `scripts/extrai-js-inline.mjs`. É idempotente (pula o que já converteu) e recusa documento com `<script>` desbalanceado.

### As ferramentas tiveram que aprender a seguir o `<script src>`

Tirar o JS do HTML quebrou três verificadores, todos com a mesma causa — liam só o HTML:
- `lib-html.mjs`: `ids`, `marcadores`, `marcos`, `localStorage` e `alvos` agora usam `textoComScripts()`. Sem isso o `diff-snapshot` acusava perda de 8 ids, 3 chaves e 46 alvos de link que apenas tinham mudado de arquivo.
- `check-links.mjs`: passou a seguir os `<script src>` locais. A cobertura foi de 242 alvos para **259** — e isso revelou **4 links quebrados reais** em `assets/js/microlearning-data.js`, nunca verificado antes: `java.html#b1` e `java.html#e1` (falta o prefixo `trilhas/`), `trilhas/ia.html#a3` e `#b2` (âncoras inexistentes). Não corrigidos.
- `scripts/tests/regression-contracts.test.mjs` (do Gemini): ganhou `lerComScripts()`. Sem isso, 3 dos 9 contratos falhavam porque `PALETTE_DATA`, `SEM` e a proteção de backup saíram do `index.html`.

Duas coisas que **não** funcionaram, para não repetir:
- **Fatiar o bloco grande em vários `<script>` inline**: ganho pequeno (23%) e o DOM perdeu 1.422 nós. Descartado.
- **`content-visibility`**: sem efeito nenhum (841 → 839 ms).

### Abandono do Angular e consolidação do site estático (2026-10-09)

O Angular foi abandonado definitivamente:
1. O site estático com scripts diferidos (`assets/js/*.inline.js`) atinge tempo até conteúdo entre 25 ms e 109 ms (contra ~190–850 ms no Angular).
2. O código-fonte do Angular foi resgatado e preservado em `Arquivados/2026-10-09-site-angular-src.zip`.
3. Os 3 simuladores interativos do Angular (Circuit Breaker, Kubernetes Probes e VPC Network) foram convertidos e embutidos diretamente nos tópicos de Arquitetura, Docker/Kubernetes e Nuvem.
4. A pasta `site-angular` (273 MB) e o script `scripts/sync-angular.mjs` foram removidos.
5. O workflow `.github/workflows/deploy.yml` foi reescrito para executar o harness de testes estáticos e publicar diretamente no GitHub Pages via GitHub Actions. O site estático é a única fonte da verdade.

## Dois defeitos de produção corrigidos (2026-10-09)

- **`cadernos/git.html` mostrava 6 de 16 tópicos e a trilha não carregava**, no site estático em produção. Causa: `<script>` literal não escapado dentro de um texto de pergunta (`'git bisect run <script>'`), que o parser tratava como abertura de tag e engolia o resto do documento. Trocado por `&lt;script&gt;`. Agora 16 tópicos, 9 grupos, 32 nós, `window.T` vivo. Dez tópicos estavam invisíveis.
- **4 links quebrados no MicroLearning da home** (`assets/js/microlearning-data.js`), invisíveis até o `check-links` passar a seguir os `.js`. Os dois de Java apontavam para caminho **e** âncora errados: `java.html#b1` (que em `trilhas/java.html` é "Referências, null e passagem por valor") virou `trilhas/java.html#i2` (Java Memory Model), e `java.html#e1` virou `trilhas/java.html#i6` (Virtual threads). Os de IA: `#b2` → `#t4-rag`, `#a3` → `#t1-transformer-math`, que é onde o KV Cache é de fato explicado. Conferido pelo título de cada âncora, não pelo nome.

### Por que era isso, e o que não era

Diagnóstico original: **88% do tempo era JavaScript inline na thread principal** — não peso de HTML (parsear 955 KB custa ~104 ms), não rede (TTFB de 4 ms), não falta de framework.

Decidido em 2026-10-09: corrigir as causas medidas primeiro; Angular fica para depois, com prerender obrigatório (SPA puro piora o gargalo medido) e exigindo reescrever a regra "sem framework e sem build" do `Spec.md`.

Falta ainda: o travamento no hover do `index.html`, que é outra causa — a aura escrevia `marginLeft`/`marginTop` a cada frame num elemento de tela inteira com `filter:blur(12px)`. Há correção na árvore (wrapper com `translate3d`), **não commitada e não escrita por mim**. Não consegui cronometrar os frames: a aba perde `requestAnimationFrame` fora de foco.

## Feito em 2026-10-09 — rede de testes (Fase 0)

`scripts/lib-html.mjs` (leitura compartilhada), `scripts/snapshot.mjs` e `scripts/diff-snapshot.mjs`, mais o golden master `scripts/baseline.json`. Detalhe de uso no `Spec.md`, "Definição de pronto".

A rede foi **testada contra regressão real**, não só escrita: num espelho descartável, injetei seis defeitos típicos de migração (chave de `localStorage` renomeada, peça do chassi perdida, tópico apagado, gabarito trocado, texto alterado, tag desbalanceada). As seis são detectadas. A primeira versão deixava passar a troca de gabarito, porque eu guardava `data-correct` como conjunto único do documento; agora é guardado **por exercício**. Em `system-design` o `data-correct` é `true`/`false`, não letra.

## Feito em 2026-10-08

- **`scripts/` versionado.** `check-links.mjs` (arquivos e âncoras, incluindo os `url:` dos arrays de dados) e `audit-chassi.mjs` (peças do chassi por tópico, emoji, tags balanceadas). Node puro, sem dependência. Uso na "Definição de pronto" do `Spec.md`.
- **22 links quebrados corrigidos.** `acervo.html` tinha 16 entradas de `PALETTE_DATA` com caminho da estrutura antiga (`java.html` em vez de `trilhas/java.html`) e 3 apontando para `ia_v4.html`, arquivo que não existe mais. `index.html` tinha as mesmas 6 âncoras de IA erradas. As âncoras reais de `trilhas/ia.html` são `t3-sdd`, `t4-rag`, `t4-structured`, `t5-mcp`, `t5-react`, `t6-harness` — o que parece id (`ex-ai-…`) é `data-exercise-id` do motor de quiz, não âncora.
- **System Design reordenado.** As partes 8 Passos, 17 Sistemas e IA foram para antes de "Como aprender de verdade", no corpo e no array `T` da trilha. Numeração 01–12 refeita. Ids das `section` preservados (`p9` segue sendo "Como aprender", mesmo aparecendo por último) para não quebrar os atalhos `.jump` nem o progresso salvo.
- **Dois fechamentos estavam no tópico errado.** O `.topico-fechamento` do caso 01 (URL Shortener) estava dentro de "Model Serving", e o do caso 02 (WhatsApp) dentro de "Protocolo MCP" — os casos 01 e 02 ficavam sem fechamento e os tópicos de IA exibiam título de outro assunto. Devolvidos aos seus tópicos.
- **Parte de IA virou ponte.** A teoria de MCP, loop ReAct e guardrails saiu e virou `.ver` com link para `trilhas/ia.html`; ficou o que é System Design (custo por passo, contexto reenviado, agente como trabalho de longa duração). Ano removido do título da parte, do `<title>` e do nome do marco.
- **Piloto do chassi: `01 · Encurtador de URL`.** Único tópico do site com as seis peças (`caso`, `analogia`, `dg`, `gotcha`, `fechamento`, `alem`). Ganhou analogia, "como surgiu" + `.repl`, `.conta`, diagrama SVG, blocos explícitos de "Para que serve" e "Por que é importante", `details.alem` com a conta da colisão e cinco armadilhas. Título em frase normal.
- **`details.alem` nasceu aqui.** Não existia em nenhum documento, embora o `Spec.md` o descrevesse. CSS em `<style id="alem-css">` e listener de `beforeprint`. Detalhe no `Spec.md`, seção 3.
- **`.prova` nunca existiu.** O `Spec.md` falava dele como se existisse; quem entrega a prova de domínio é o `.topico-fechamento`. `Spec.md` corrigido.

## O site

Site de estudo de backend (Java/Spring, arquitetura, infraestrutura, IA e soft skills), publicado em `thallyscezar.github.io/estudos`. Cada documento tem duas metades: a **trilha visual** (nós clicáveis, modo teste, fila de revisão) e o **conteúdo** em tópicos, cada um com fechamento de fixação.

Documentos:
- `trilhas/`: java, spring, arquitetura, docker-kubernetes, nuvem, mensageria, system-design, ia.
- `cadernos/`: conceitos-backend (o caderno de dúvidas), biblioteca, linux, git, ingles, oratoria.
- `cadernos/governanca-seguranca.html`: fundamentos, governança, risco, controles, IAM, privacidade/LGPD, desenvolvimento seguro, incidentes e continuidade; sidebar no padrão System Design e mapa mental principal em `assets/img/governanca_ti_mapa_mental.png` com visualizador compartilhado. Em 2026-10-12, a trilha em grade foi substituída por marcos conectados no chassi vertical de System Design; largura, ritmo do cabeçalho e espaçamento das partes também foram alinhados. Verificação dos links locais passou.
- `cadernos/`: também financas-investimentos, python-para-java e micro-frontends.
- `lab/plano-de-pratica.html`: o caminho principal de prática (OrderFlow em 12 marcos).
- `lab/projetos.html`: a bancada (projetos com falhas injetadas e aquecimentos).
- `ferramentas/`: prompt-studio, refinador, tutorial-api.

A semana (array `SEM` do `index.html`): seg Java, ter Spring **ou** Mensageria, qua Nuvem, qui Docker/K8s (19:30-22:30), sex Arquitetura (19:30-21:00), sáb Inglês **ou** Oratória (livre, 60-90 min), dom descanso (sem pauta, sem link). Inglês e Oratória não aparecem em "Outros": o sábado já é deles.

Terça e sábado abrem um modal de escolha (feito em 2026-09-14): mostra o que foi aberto da última vez naquele dia, sugere o outro e pede confirmação se repetir. Registro em `localStorage` `site.index.alternancia.v1`.

## Pastas e colaboração

- `site-estudos/` é a aplicação publicada e a fonte de trabalho. `site-estudos-claude/` é cópia de teste; só editar se pedido.
- As instruções desta pasta valem para o site em uso. Outros agentes também podem editar; releia arquivos antes de mexer.
- A cópia de teste tem estrutura e recursos diferentes; não importar arquivos sem comparação.

Há contagens fixas em texto no acervo e páginas. Preferir rótulos/listas estáveis para que a entrada de novos documentos não desatualize a interface.

## Organização e verificações (2026-10-12)

- Organização da documentação: arquivos internos de agentes agrupados em `docs/agentes/` (`Agent.md`, `Spec.md`, `Context.md`, `HANDOFF.md`), planos em `docs/planos/` (`PLANO-MELHORIAS.md`, `TAREFAS-GEMINI.md`) e relatórios em `docs/historico/`; `SECURITY.md` em `.github/`; `package-lock.json` removido da raiz.
- A raiz de `site-estudos/` agora mantém estritamente os 6 arquivos essenciais (`index.html`, `acervo.html`, `README.md`, `LICENSE`, `.gitignore`, `.nojekyll`).
- Higienização e deduplicação de `assets/img/`: 19 arquivos soltos na raiz de `assets/img/` foram organizados em suas subpastas temáticas (15 cópias duplicadas excluídas, economizando ~6.5 MB; SVGs de IA movidos para `ia/`; mapa de Governança para `governanca/`). Todos os caminhos `<img src>` atualizados sem quebra de links (275 alvos verificados).
- O índice do Acervo e as duas paletas Ctrl+K agora incluem Governança e Segurança; antes ela aparecia como card, mas não era encontrada na busca. O contrato 11 compara os documentos oficiais com Acervo, paletas e README.
- Estado de verificação: contratos 11/11, links locais sem quebras e tags balanceadas. `diff-snapshot` aponta 305 gabaritos alterados e 473 tópicos com texto alterado contra o baseline de 2026-10-10; o plano M03 registra a reformulação dos 459 quizzes, mas o baseline não deve ser regravado sem revisão semântica.
- Auditoria de quizzes: 459 questões com três opções e uma correta; posições atuais A=150, B=161, C=148. Em comparação com `HEAD`, os 459 conjuntos de opções diferem; só 3 textos corretos são idênticos literalmente. A distribuição está balanceada, mas isso não prova correção semântica de cada questão.
- `render-check.mjs` não completou localmente: Edge headless encerrou com código `-1073741819` (access violation) em todos os 14 arquivos. É falha do navegador/ambiente, não evidência de defeito nos documentos; repetir em ambiente headless confiável.
- `audit-chassi.mjs --resumo` encontrou 487 tópicos em 16 documentos. O caderno de Governança não tem as peças que o auditor mede; revisar se deve seguir o chassi comum ou receber uma exceção explícita antes de editar em lote.
- A performance tem medições históricas de 2026-10-09 após diferir scripts. Não fazer novas otimizações sem medir o estado atual e comparar a mesma página em condições equivalentes.

## Auditoria de conteúdo pendente

O auditor atual quantifica lacunas por peça em `audit-chassi.mjs --resumo`; os achados de 2026-10-08 sobre consistência didática ainda são históricos. O `Spec.md` é a referência do padrão.

## Armadilhas registradas

- **Realce de código em cascata** gerou `class="s">` aparecendo no texto em 11 documentos. Passada única sempre.
- **Script de ajuste de tom** (caixa alta → minúscula, exclamação): não rode nos documentos "Direto". Ele rebaixa siglas (RAG, MCP), a notação MAIOR.MENOR.CORREÇÃO do SemVer e títulos de livro. Só com lista de siglas protegidas.
- **Seletor `.project .core` × `.project.core`**: o descendente nunca casava e deixou os cards do laboratório sem padding, com o canto cortando o marcador. Três diagnósticos por chute erraram antes de medir com `getComputedStyle`. Em defeito visual, meça antes de adivinhar.
- **Pacote vindo de fora**: o do designer trazia `index.html` e `acervo.html` anteriores ao System Design e teria apagado um documento. Compare a lista de documentos antes de aceitar.
- **Diagramas invisíveis**: sem a trava `.dganim`, um navegador sem `IntersectionObserver` deixa o diagrama escondido para sempre, sem erro no console; sem o reset de impressão, sai em branco no papel.
- **Número de documentos em texto** ("os oito documentos") envelhece a cada documento novo e já gerou cinco contagens erradas. Escreva "os documentos do acervo".
- `trilhas/ia.html` usa outro chassi e id de nó posicional; alguns verificadores contam zero tópicos nele. Não reprocessar por isso.
- Há cópias duplicadas de imagens e CSS (`img/` e `assets/img/`, `css/` e `assets/css/`, `js/`). Confira qual caminho os HTML usam antes de apagar qualquer uma.
- **Heredoc do Git Bash come barra invertida.** `cat > arquivo <<'EOF'` com JavaScript dentro corrompeu `\\s` em `new RegExp` duas vezes, gerando verificador que passava calado. Escreva arquivo de código com a ferramenta de escrita, não pelo shell; e valide com `node --check`.
- **`trilhas/ia.html` não tem âncora `ex-ai-…`**: isso é `data-exercise-id` do motor de quiz. As âncoras são `t4-rag`, `t5-mcp` e afins, sem prefixo.
- **Reordenar parte é trabalho em dois lugares**: a `section.part` no corpo e o objeto no array `T` da trilha, que usa formatos diferentes no mesmo arquivo (uma linha nos marcos antigos, identado nos novos) — grep de uma linha só não acha todos.
- **Chrome não reduz a janela** quando está maximizada: `resize_window` responde sucesso e `innerWidth` continua o mesmo. Para testar 375px de verdade, carregue a página num iframe de 375px e meça lá dentro (as media queries avaliam pela viewport do iframe).
- **Quebras de linha misturadas (CRLF e LF)** nos `.inline.js` e em alguns HTML: busca por texto com `\n` fixo falha. Em script de edição, case com `\r?\n` e reaproveite a quebra do trecho vizinho.
- **Contagens `nos`/`top` do acervo** não seguem uma regra única (algumas excluem a parte "Como aprender"). Ao inserir tópicos, some a diferença ao valor atual em vez de recontar.
- **Documento novo falha o contrato 11** até entrar em `DOCS` e `PALETTE_DATA` do acervo, `PALETTE_DATA` do índice e README, além de `DOCUMENTOS_ESPERADOS`.
- **Geradores de tópico** usados em 2026-11-15 ficaram no diretório temporário da sessão e não estão no repositório. Para tópico novo, copie a estrutura de um tópico vizinho da mesma trilha: o chassi "pilar" (Java, Spring, Arquitetura) e o chassi "direto" da IA e da Mensageria são diferentes.
- Bugs já corrigidos na cópia de teste: selos de seção, LaTeX cru, tags sobrando e caixa "Para ir além" no celular.

## Manutenção deste arquivo

Ao fechar um marco: atualize estado e data; reconcilie este arquivo com `HANDOFF.md`; remova pendências obsoletas. Mantenha abaixo de ~150 linhas.

- **`privado/plano.html` (2026-10-19):** página cifrada com senha (AES-GCM, decifrada no navegador). É gerada fora deste repositório; não edite à mão e não a inclua no inventário de documentos. A entrada é um clique triplo no título de `cadernos/financas-investimentos.html` (código no fim de `assets/js/financas-investimentos.inline.js`).
