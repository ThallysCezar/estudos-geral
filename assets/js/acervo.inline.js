/* Acervo: indice dos documentos, filtro e ordem de leitura.
 * A busca (Ctrl+K) fica em busca.js e o backup em dados.js. */

var DOCS=[
 {n:"01",nome:"Java completo",curto:"Java",file:"trilhas/java.html",cor:"var(--cyan)",hex:"#8be9fd",nos:136,top:51,
  desc:"Da plataforma ao runtime em produção: valores e referências, coleções, JDBC, concorrência, virtual threads, coletor de lixo e diagnóstico da JVM.",
  tags:["JMM","Virtual Threads","GC"],
  chaves:"java jvm generics coleções collections list map set stream lambda equals hashcode imutabilidade referência exceção try-with-resources jdbc sql pool concorrência thread synchronized volatile atomic executor java memory model jmm garbage collector gc heap performance bytecode classloader record optional"},
 {n:"02",nome:"Spring completo",curto:"Spring",file:"trilhas/spring.html",cor:"var(--purple)",hex:"#bd93f9",nos:90,top:57,
  desc:"Do container de IoC à produção: ciclo de vida do bean, proxies, transação, MVC, segurança, Testcontainers e observabilidade.",
  tags:["IoC","CGLIB","Testcontainers"],
  chaves:"spring boot ioc injeção dependência bean escopo ciclo de vida configuration component autowired aop proxy cglib transactional transação jpa hibernate repository mvc controller requisição filtro interceptor validação exception handler actuator profile properties teste mockmvc"},
 {n:"03",nome:"Arquitetura completa",curto:"Arquitetura",file:"trilhas/arquitetura.html",cor:"var(--gold)",hex:"#f1fa8c",nos:105,top:55,
  desc:"Como traçar fronteiras e justificar decisões: SOLID, estilos, DDD, consistência, saga, resiliência, contratos e ADR.",
  tags:["SOLID","Circuit Breaker","C4"],
  chaves:"arquitetura solid conway acoplamento coesão hexagonal clean camadas monolito microserviço ddd domínio agregado bounded context evento consistência eventual saga cap escala resiliência disjuntor circuit breaker segurança observabilidade adr decisão documentação c4 trade-off"},
 {n:"04",nome:"Docker e Kubernetes completo",curto:"Docker e Kubernetes",file:"trilhas/docker-kubernetes.html",cor:"var(--lime)",hex:"#50fa7b",nos:74,top:36,
  desc:"Do processo isolado ao cluster: namespaces, cgroups, imagens, PID 1, probes, recursos, rollout e HPA.",
  tags:["cgroups","Probes","HPA"],
  chaves:"docker container namespace cgroup imagem camada layer cache dockerfile entrypoint cmd pid 1 sinal volume rede bridge compose kubernetes k8s pod deployment replicaset service ingress configmap secret probe liveness readiness recurso request limit rollout rollback hpa autoescalonamento kubectl linux terminal"},
 {n:"05",nome:"Nuvem completo",curto:"Nuvem",file:"trilhas/nuvem.html",cor:"var(--orange)",hex:"#ffb86c",nos:51,top:48,
  desc:"O conceito primeiro, com a tradução entre provedores: compute, rede, identidade, armazenamento, infraestrutura como código e custo.",
  tags:["VPC/CIDR","IAM","FinOps"],
  chaves:"nuvem cloud aws azure google gcp oracle vmware compute vm instância serverless lambda função rede vpc subnet balanceador storage bucket s3 blob banco rds identidade iam papel role mensageria fila sqs observabilidade métrica log terraform iac infraestrutura como código nuvem privada custo billing região zona"},
 {n:"06",nome:"Mensageria e RabbitMQ completo",curto:"Mensageria",file:"trilhas/mensageria.html",cor:"var(--pink)",hex:"#ff79c6",nos:87,top:48,
  desc:"Da fila à operação confiável: AMQP, confirms, ack, DLQ, idempotência, outbox, saga e Kafka na prática.",
  tags:["AMQP","DLQ","Outbox"],
  chaves:"mensageria mensagem rabbitmq amqp exchange direct topic fanout headers routing key fila queue binding publisher confirm ack nack manual prefetch qos retry dlq dead letter idempotência outbox saga spring amqp listener quorum queue kafka partição offset ordem entrega duplicada"},
 {n:"07",nome:"Conceitos de Backend completo",curto:"Conceitos de Backend",file:"cadernos/conceitos-backend.html",cor:"var(--gold)",hex:"#f1fa8c",nos:64,top:31,
  desc:"O caderno de dúvidas, fora da sequência: gargalos e escala, race condition, locks pessimista/otimista/distribuído, idempotência, rate limit e disjuntor, índices e JOINs, sessão versus JWT, OAuth2 e PKCE, upload, observabilidade, deploy e rollback.",
  tags:["locks","JWT","índices"],
  chaves:"gargalo escala vertical horizontal race condition condição de corrida lock pessimista otimista distribuído idempotência rate limit disjuntor circuit breaker índice index join sql query n+1 sessão cookie jwt token oauth2 pkce autenticação autorização upload arquivo observabilidade log métrica trace deploy rollback blue green canário cache war room oomkilled exit 137 connection starvation poison pill deadlock livelock starvation threadsanitizer visualvm jconsole redlock shedlock ulid idempotency-key"},
 {n:"08",nome:"Biblioteca completa",curto:"Biblioteca",file:"cadernos/biblioteca.html",cor:"var(--purple)",hex:"#bd93f9",nos:38,top:17,
  desc:"A estante: os cinco livros que formaram o critério, num documento só. Fundamentals of Software Architecture, The Hard Parts, Learning DDD, System Design Interview e Entendendo Algoritmos — com a síntese de cada um, a ordem de leitura e a tabela de onde os autores discordam.",
  tags:["trade-off","quantum","Big-O"],
  chaves:"biblioteca livro livros leitura fundamentals software architecture richards ford hard parts sadalage dehghani learning domain driven design khononov ddd system design interview alex xu entendendo algoritmos bhargava trade-off característica estilo conway adr architecture quantum decomposição granularidade saga contrato core supporting generic bounded context linguagem ubíqua agregado transaction script active record domain model event sourcing framework quatro passos estimativa consistent hashing big-o busca binária ordenação tabela hash grafo dijkstra três passes divergência ordem de leitura"},
  {n:"09",nome:"System Design completo",curto:"System Design",file:"trilhas/system-design.html",cor:"var(--lime)",hex:"#50fa7b",nos:67,top:45,
   desc:"Projetar com número na mão: mapa mental principal interativo, framework de 8 passos, fórmulas de guardanapo, o catálogo prático dos 17 sistemas do mundo real (URL Shortener, WhatsApp, Uber, Netflix, YouTube, Spotify, E-Commerce, Twitter, Drive, Stripe) e o módulo de System Design para IA e LLM Engineering 2026 (Continuous Batching, PagedAttention, Enterprise RAG Híbrido, MCP e Agentes).",
   tags:["8 Passos","17 Sistemas","IA & RAG"],
   chaves:"system design projetar escala escalar leitura escrita 10k rps 1 milhão eventos capacidade estimativa guardanapo lei de little concorrência pool comporta contrato workload gargalo slo p99 zipf distribuição escada degrau gate prova índice covering estrutura de acesso plano de execução réplica lag read your writes monotonic reads cache stampede freshness invalidação cdn borda sharding partition key hot shard cassandra dynamodb clickhouse fila amortecedor buffer pico batching lote agregação hierárquica edge bloom filter falso positivo índice único username existência paginação offset keyset cursor opaco tupla desempate snapshot watermark export assíncrono url pré-assinada multipart quarentena polling long polling sse websocket soap rest graphql grpc falha parcial timeout retry jitter disjuntor backpressure degradação readiness liveness health check 8 passos pacelc jeff dean latencias 17 sistemas url shortener tinyurl kgs base62 whatsapp presence geohash uber quadtree netflix abr hls dash contraction hierarchies google maps inverted index pagerank search flash sale redlock saga idempotency key twitter fanout hybrid notificacoes apns fcm dropbox google drive chunking delta sync rate limiter token bucket sliding window consistent hashing trie typeahead autocomplete gorilla tsdb stripe ledger double entry partida dobrada youtube vitess transcoding dag gop slicing view count hyperloglog spotify audio prefetch ogg aac cache criptografado spotify connect websocket ia 2026 llm inference serving continuous batching pagedattention vllm ttft itl rag hibrido hnsw bm25 reranker cross-encoder mcp model context protocol react loop semantic cache prompt cache"},
  {n:"10",nome:"Linux e terminal completo",curto:"Linux",file:"cadernos/linux.html",cor:"var(--orange)",hex:"#ffb86c",nos:37,top:17,
   desc:"O térreo que os outros nove pressupõem: o shell e a expansão antes do programa, PATH, permissões e o UID que o container não reconhece, processos e sinais, SIGTERM contra SIGKILL, o PID 1 que engole o sinal, os três descritores e os pipes, grep/sed/awk, o disco que não volta, a memória que não acabou, a porta que não responde, systemd e journalctl, e por que top e free mentem dentro do container.",
   tags:["PID 1","2>&1","cgroup"],
   chaves:"linux terminal shell bash prompt expansão curinga aspas path command not found which type alias script set -euo pipefail permissão permissoes rwx octal chmod chown umask uid gid dono grupo container non-root volume permission denied link simbólico hard link inode find xargs processo pid ppid fork exec zumbi ps top sinal signal sigterm sigkill sigint sighup trap grace period pid 1 entrypoint exec form shell form tini init exit code 137 143 oom killer dmesg descritor stdin stdout stderr redirecionamento 2>&1 dev null pipe tee filosofia unix grep sed awk sort uniq cut wc contexto substituição coluna agregação disco cheio df du lsof apagado aberto truncar inode logrotate memória free available cache de página cgroup memory.max porta ss netstat curl dig bind address loopback 0.0.0.0 systemd unit service systemctl enable daemon-reload journalctl namespace cgroups distroless nsenter kubectl debug proc distribuicoes ubuntu debian centos fedora arch rhel alacritty kitty wezterm neovim tmux htop btop rsync homelab lpic rhcsa"},
  {n:"11",nome:"Git completo",curto:"Git",file:"cadernos/git.html",cor:"var(--pink)",hex:"#ff79c6",nos:32,top:16,
   desc:"Unifica os quatro roadmaps de Git que estavam concorrendo no vault. A tese: quase todo problema vem de tratar o Git como histórico linear, quando ele é um grafo de snapshots imutáveis — e quase toda recuperação é possível porque nada é apagado de imediato. Commit e DAG, as três áreas, merge contra rebase e a regra que encerra a discussão, conflito como decisão, cherry-pick com -x, bisect, restore/reset/revert, reflog, rebase interativo com fixup, force-with-lease, segredo vazado na ordem certa, PR, SemVer e arqueologia responsável.",
   tags:["cherry-pick -x","reflog","--force-with-lease"],
   chaves:"git grafo dag commit snapshot imutavel hash objeto blob tree tag working tree index stage area add -p diff staged head refs revision syntax remote fetch pull tracking branch merge fast-forward no-ff conflito ours theirs rebase reaplicar base comum linear cherry-pick transportar release -x patch format-patch am apply stash worktree bisect busca binaria regressao restore reset soft mixed hard revert reflog fsck lost-found recuperar orfao amend fixup squash autosquash rebase interativo reword drop force force-with-lease lease segredo credencial vazamento filter-repo rotacionar reclonar assinatura gpg ssh pull request conventional commits hooks pre-commit ci tag anotada semver versao trunk-based github flow gitflow log show diff range-diff blame pickaxe -S follow gitignore gitattributes fim de linha eol packfile gc prune pro git github gitlab azure devops bitbucket gitkraken sourcetree gitlens gitops iac codeowners branch protection"},
  {n:"12",nome:"Inglês técnico completo",curto:"Inglês",file:"cadernos/ingles.html",cor:"var(--cyan)",hex:"#8be9fd",nos:34,top:16,
   desc:"O que faz os outros renderem: toda fonte primária citada no acervo está em inglês. Calibrado para quem lê com esforço e tem escuta fraca, começa pela entrada — CEFR e o EF SET gratuito, input compreensível e a regra dos 95%, a escada da legenda, a documentação como treino, vocabulário por frequência e repetição espaçada, shadowing e inteligibilidade — e só então a produção: code review sem soar rude, mensagem assíncrona, e o que dizer quando não entendeu na reunião ao vivo.",
   tags:["EF SET","regra dos 95%","shadowing"],
   chaves:"ingles english idioma cefr a1 a2 b1 b2 c1 c2 nivel ef set gratuito certificado toefl ielts duolingo english test certificacao input compreensivel krashen i+1 regra dos 95 por cento extensiva intensiva escuta listening legenda subtitle escada material no seu nivel tres passadas leitura reading documentacao conectivo albeit whereas provided that unless vocabulario frequencia zipf duas mil palavras anki repeticao espacada cartao falsos amigos actually eventually pretend realize pronuncia shadowing inteligibilidade sotaque silaba tonica vogal curta longa ship sheep th aspirado escrita writing code review nit blocking lgtm ptal wdyt suavizador could would mensagem assincrona contexto primeiro standup daily reuniao ao vivo could you repeat that confirmar tomar a vez jump in ganhar tempo entrevista tell me about yourself system design narrar em voz alta think out loud rachel's english funil conceitual cake cambly languagetool"},
  {n:"13",nome:"Oratória e comunicação",curto:"Oratória",file:"cadernos/oratoria.html",cor:"var(--gold)",hex:"#f1fa8c",nos:35,top:15,
   desc:"A camada que faz os outros doze pagarem: eles ensinam a decidir certo, este a fazer a decisão acontecer. Com evidência — renomear a ansiedade como empolgação bate tentar se acalmar, e a exposição gradual reduz o medo de forma mensurável em poucas sessões. Cobre os quatro contextos: defender uma decisão técnica na ordem restrição/opções/escolha/preço, conduzir postmortem sem culpado, a entrevista de System Design como prova oral, palco e conteúdo público, e a conversa difícil com o modelo SBI.",
   tags:["reavaliação","SBI","narrar"],
   chaves:"oratoria comunicacao falar em publico ansiedade nervosismo reavaliacao reappraisal estou empolgado alison wood brooks exposicao gradual evitacao gravacao respiracao estrutura frase unica tese tres apoios slide por ultimo tempo cronometro decisao tecnica adr restricao opcoes escolha preco trade-off nao tecnico risco custo prazo postmortem sem culpado blameless timeline entrevista prova oral narrar em voz alta pensar sem narrar perguntar antes pergunta hostil nao sei conduzir o tempo palco palestra meetup abertura problema uma ideia video comecar pequeno conversa dificil sbi situacao comportamento impacto intencao feedback discordar de quem decide discordar e comprometer-se receber critica reuniao tomar a vez conduzir recapitular decisao dono prazo escrita rfc proposta leitura em diagonal toastmasters pathways clube prep cnv marshall rosenberg linguagem nao verbal storytelling loom"},
  {n:"14",nome:"Inteligência Artificial",curto:"IA",file:"trilhas/ia.html",cor:"var(--purple)",hex:"#bd93f9",nos:65,top:37,
   desc:"Do token ao agente em produção: como o modelo funciona, prompt, RAG com pgvector, ferramentas, MCP, avaliação, segurança e projetos.",
   tags:["6 Grandes Níveis","Didática Visual"],
   chaves:"ia inteligencia artificial ai engineering modelo llm token previsao proximo token janela de contexto alucinacao transformer attention qkv rope rotary position embedding scaled dot product speculative decoding draft model moe mixture of experts embedding pgvector qdrant hnsw ann busca semantica rag semantic chunking hyde query rewriting prompt engineering saida estruturada json schema function calling tool calling sdd spec driven development agentes subagentes react loop multi agente supervisor debate consenso checkpointing langgraph crewai mcp test harness quality gate eval recall mrr llm as a judge prompt injection dual llm caching semantico redis"},
 {n:"15",nome:"Governança e segurança de TI",curto:"Governança",file:"cadernos/governanca-seguranca.html",cor:"var(--cyan)",hex:"#8be9fd",nos:0,top:0,radar:false,
  meta:"Caderno de fundamentos · governança, risco e segurança",
  desc:"Fundamentos de governança de TI, alinhamento com o negócio, risco, controles, IAM, privacidade e LGPD, desenvolvimento seguro, resposta a incidentes e continuidade. Inclui aplicação prática em uma API Java/Spring com RabbitMQ.",
  tags:["governança","risco","segurança"],
  chaves:"governança governanca segurança seguranca ti tecnologia da informação alinhamento estratégico valor negócio risco controles COBIT ITIL ISO IAM identidade acesso autenticação autorização privacidade LGPD dados pessoais desenvolvimento seguro OWASP incidentes continuidade fornecedores auditoria conformidade evidências políticas responsabilidades NIST ANPD"},
 {n:"16",nome:"Finanças e investimentos",curto:"Finanças",file:"cadernos/financas-investimentos.html",cor:"var(--teal)",hex:"#50fa7b",nos:0,top:15,radar:false,
  meta:"Caderno de fundamentos · finanças pessoais e investimentos",
  desc:"Aprenda a investir pela ordem certa: orçamento, objetivo e prazo, reserva, renda fixa, ações, FIIs, ETFs, diversificação, avaliação de riscos, custos e um plano educacional em três fases. Conteúdo geral, sem carteira recomendada ou dados financeiros pessoais.",
  tags:["reserva","renda fixa","diversificação"],
  chaves:"finanças financas investimentos investir orçamento orçamento pessoal renda despesas dívida divida reserva emergência emergencias liquidez d+0 tesouro direto tesouro selic cdb cdi fgc risco retorno prazo objetivo suitability perfil renda fixa prefixado pos-fixado ipca ações acoes fii fundos imobiliários fundos imobiliarios etf diversificação diversificacao exterior câmbio cambio corretora bolsa b3 imposto custos golpes cvm investidor10"},
  {n:"17",nome:"Python para quem vem de Java",curto:"Python",file:"cadernos/python-para-java.html",cor:"var(--orange)",hex:"#ffb86c",nos:0,top:13,radar:false,
   meta:"Caderno de transição · Python, Pydantic e FastAPI para desenvolvedores Java",
   desc:"Não é curso do zero: cada tópico parte do que você já faz no Java e no Spring e mostra o equivalente em Python, a diferença prática e o erro comum. Termina no FastAPI, a base para serviços de IA, agents e LLMs.",
   tags:["ponte para IA","FastAPI","Pydantic"],
   chaves:"python java spring fastapi pydantic type hints mypy dataclass pytest uvicorn poetry venv virtualenv pip async asyncio gil decorators comprehensions duck typing ai engenharia de ia agentes"},
  {n:"18",nome:"Micro Frontends & Native Federation",curto:"MFE",file:"cadernos/micro-frontends.html",cor:"var(--cyan)",hex:"#8be9fd",nos:11,top:11,radar:false,
   meta:"Caderno de fundamentos · Micro Frontends com Native Federation",
   desc:"Quando dividir o frontend e as cinco formas de compor uma página. Native Federation com ESM e import maps, o contrato do federation.config.js, o shell resiliente com manifesto e fallback, login único no shell com Keycloak, comunicação por eventos, design system e isolamento de CSS, performance com Core Web Vitals, testes de contrato e deploy reversível.",
   tags:["MFE","Native Federation","Import Maps"],
   chaves:"micro frontends micro frontend mfe native federation esm import maps module federation webpack vite esbuild exposes remotes shared singleton strictversion customevent broadcastchannel rotas shell host container angular react bff conway"},

 {n:"19",nome:"Laboratório de projetos",curto:"Bancada",file:"lab/projetos.html",cor:"var(--lime)",hex:"#50fa7b",nos:23,top:23,
   meta:"23 missões (13 guias do plano e 10 opcionais) · 18 aquecimentos",radar:false,
   desc:"A bancada: a única peça que não se lê, se constrói. Seis oficinas — Java puro, Spring, Cloud agnóstica, AWS, RabbitMQ e IA — com problema real, arquitetura, etapas, critérios de aceite, falhas para injetar de propósito e evidências no repositório. Cada projeto liga de volta ao documento que explica a teoria dele.",
   tags:["guias de marco","aquecimentos","OrderFlow"],
   chaves:"projeto projetos prática práticas laboratório lab bancada workshop missão missões exercício exercícios aquecimento capstone orderflow outbox inbox relay cofre cli bigdecimal ledger jdbc importador extrato virtual threads api orçamento keyset transferência corrida idempotência sala de incidente actuator toxiproxy presigned s3 localstack eventbridge sqs terraform opentofu efêmera teardown budget storage porta adapter minio ports and adapters runtime portátil segredo secret 12-factor kind kubernetes probes rag ollama pgvector embeddings citação classificador saída estruturada json schema evals guardrails prompt injection topologia exchange binding prefetch ack dlq quorum queue testcontainers game day runbook adr"},
 {n:"20",nome:"Plano de prática",curto:"Plano",file:"lab/plano-de-pratica.html",cor:"var(--lime)",hex:"#50fa7b",nos:12,top:12,
   meta:"1 projeto · 3 fases · 12 marcos · 10 habilidades",radar:false,
   desc:"O caminho principal de prática: o OrderFlow construído em três fases (backend orientado a eventos, IA em produção e plataforma). Cada marco diz qual habilidade treina, o que construir, como provar que ficou pronto e o que ler antes.",
   tags:["12 marcos","OrderFlow","habilidades"],
   chaves:"plano prática roteiro caminho principal marco marcos fase fases orderflow habilidade habilidades vaga vagas portfólio outbox debezium kafka schema registry contrato rag mcp agente golden set evals segurança lgpd observabilidade custo gateway llm multi-tenancy kubernetes terraform rfc adr"},
 {n:"21",nome:"Certificações",curto:"Certificações",file:"lab/certificacoes.html",cor:"var(--lime)",hex:"#50fa7b",nos:12,top:5,
   meta:"5 provas · trilha de 12 semanas · método e diferenciais",radar:false,
   desc:"A ordem das provas de nuvem e IA (AZ-900, AI-200, AI-103, AWS Cloud Practitioner e Solutions Architect), o que cada uma cobra e onde focar. Trilha de 12 semanas para as duas primeiras, método de estudo com simulados e caderno de erros, e as certificações fora de AWS e Azure.",
   tags:["5 provas","12 semanas","simulados"],
   chaves:"certificação certificações prova exame simulado az-900 azure fundamentals ai-200 ai-103 ai-102 foundry aws cloud practitioner clf-c02 solutions architect saa-c03 databricks github copilot gh-300 claude certified architect ckad kubernetes trilha semanas caderno de erros microsoft learn"},
 {n:"22",nome:"Simulados",curto:"Simulados",file:"lab/simulados.html",cor:"var(--lime)",hex:"#50fa7b",nos:0,top:0,radar:false,
   meta:"banco de questões · treino · simulado · caderno de erros",
   desc:"Banco de questões originais no estilo das provas de certificação, escritas a partir dos guias oficiais. Treino por domínio com correção imediata, simulado cronometrado com nota por domínio e caderno de erros.",
   tags:["simulados","questões","caderno de erros"],
   chaves:"simulado simulados questões banco prova certificação az-900 ai-200 ai-103 aws treino caderno erros"},
 {n:"23",nome:"Técnica Pomodoro",curto:"Pomodoro",file:"ferramentas/pomodoro.html",cor:"var(--cyan)",hex:"#8be9fd",nos:0,top:0,radar:false,
  meta:"Ferramenta · timer flutuante e etapas configuráveis",
  desc:"Configure os períodos de foco, as pausas curtas e a pausa prolongada do timer compartilhado nas páginas do site de estudos.",
  tags:["foco","pausas","timer"],
  chaves:"pomodoro técnica timer foco estudo estudos produtividade pausa curta pausa longa ciclo etapas cronômetro contagem regressiva"}
];

var FIO=[
 {u:"01",b:"Implementado em Java",s:"O pedido nasce como código: modelo, persistência com JDBC e as restrições de concorrência.",file:"trilhas/java.html",cor:"var(--cyan)"},
 {u:"02",b:"Migrado para Spring",s:"O mesmo código vira serviço: injeção de dependência, transações e a anatomia da requisição.",file:"trilhas/spring.html",cor:"var(--purple)"},
 {u:"03",b:"Projetado em Arquitetura",s:"As fronteiras aparecem: estilos, DDD, consistência e as decisões que ficam documentadas.",file:"trilhas/arquitetura.html",cor:"var(--gold)"},
 {u:"04",b:"Empacotado em containers",s:"Vira imagem e Pod: camadas, PID 1, probes, recursos e rollout no cluster.",file:"trilhas/docker-kubernetes.html",cor:"var(--lime)"},
 {u:"05",b:"Implantado numa nuvem",s:"Ganha compute, rede, identidade e conta no fim do mês — em qualquer provedor.",file:"trilhas/nuvem.html",cor:"var(--orange)"},
 {u:"06",b:"Desacoplado com mensageria",s:"A fila entra no meio: confirms, ack, DLQ, idempotência e o preço da entrega duplicada.",file:"trilhas/mensageria.html",cor:"var(--pink)"}
];

var ORD=[
 {u:"comece aqui",b:"Java completo",s:"É a base dos outros: sem valores e referências, concorrência e JDBC, o resto vira decoreba.",file:"trilhas/java.html",cor:"var(--cyan)"},
 {u:"depois",b:"Spring completo",s:"Cada mecanismo do Spring resolve um problema que o Java puro deixa na sua mão.",file:"trilhas/spring.html",cor:"var(--purple)"},
 {u:"depois",b:"Mensageria e RabbitMQ",s:"Entra melhor com Spring na cabeça: o listener e as transações são metade do assunto.",file:"trilhas/mensageria.html",cor:"var(--pink)"},
 {u:"depois",b:"Arquitetura completa",s:"Só faz sentido quando você já sentiu o acoplamento doer no código dos anteriores.",file:"trilhas/arquitetura.html",cor:"var(--gold)"},
 {u:"depois",b:"Docker e Kubernetes",s:"Empacotar exige saber o que a aplicação precisa: portas, sinais, memória, saúde.",file:"trilhas/docker-kubernetes.html",cor:"var(--lime)"},
 {u:"por fim",b:"Nuvem completo",s:"É o mapa por cima de tudo. Lido antes, é vocabulário; lido depois, é decisão.",file:"trilhas/nuvem.html",cor:"var(--orange)"},
 {u:"em qualquer ponto",b:"Conceitos de Backend",s:"O caderno de dúvidas não tem lugar na fila: é consulta, sempre que travar.",file:"cadernos/conceitos-backend.html",cor:"var(--gold)"},
 {u:"em paralelo",b:"Biblioteca",s:"A estante acompanha tudo: leia um livro por vez, no seu ritmo. Comece pelo Fundamentals.",file:"cadernos/biblioteca.html",cor:"var(--purple)"},
 {u:"sábado, e 20 min por dia",b:"Inglês técnico",s:"Já tem dia marcado: o sábado. Mas o ganho vem da constância diária — o bloco de sábado é para shadowing e gravação, que pedem tempo seguido.",file:"cadernos/ingles.html",cor:"var(--cyan)"},
 {u:"sábado, uma gravação",b:"Oratória e comunicação",s:"Divide o sábado com o inglês. Não depende de saber mais nada: o material das falas sai das decisões que você já tomou.",file:"cadernos/oratoria.html",cor:"var(--gold)"},
 {u:"em paralelo, desde já",b:"Git completo",s:"Ferramenta de todo dia. O marco 04 — desfazer e recuperar — é o que muda a relação com a ferramenta; faça esse primeiro.",file:"cadernos/git.html",cor:"var(--pink)"},
 {u:"em paralelo, desde já",b:"Linux e terminal",s:"É o térreo: todos os outros pressupõem terminal. Não precisa terminar antes de começar o resto — mas quanto antes entrar, menos coisa fica inexplicada.",file:"cadernos/linux.html",cor:"var(--orange)"},
 {u:"depois das trilhas",b:"System Design completo",s:"Faz sentido quando você já tem os mecanismos na cabeça: aqui eles aparecem sendo escolhidos sob restrição e número.",file:"trilhas/system-design.html",cor:"var(--lime)"},
 {u:"domingo, projeto próprio",b:"Inteligência Artificial",s:"Faz mais sentido depois de Spring e Mensageria, porque os projetos usam os dois.",file:"trilhas/ia.html",cor:"var(--purple)"},
 {u:"do começo ao fim",b:"Laboratório de projetos",s:"A bancada não espera a fila terminar: cada documento lido pede o projeto correspondente na mesma semana, senão vira reconhecimento.",file:"lab/projetos.html",cor:"var(--lime)"}
];

function q(id){return document.getElementById(id)}
function esc(t){return t.replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;")}
function sn(t){return t.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g,"")}
function snMap(t){var o="";for(var i=0;i<t.length;i++){var c=sn(t[i]);o+=c.length?c[0]:" "}return o}
function marcar(txt,termo){
  if(!termo)return esc(txt);
  var base=snMap(txt),out="",i=0,pos;
  while((pos=base.indexOf(termo,i))>-1){
    out+=esc(txt.slice(i,pos))+"<mark>"+esc(txt.slice(pos,pos+termo.length))+"</mark>";
    i=pos+termo.length;
  }
  return out+esc(txt.slice(i));
}
var reduz=window.matchMedia("(prefers-reduced-motion:reduce)").matches;

/* radar dos seis */
var AX=DOCS.slice(0,6);
/* a bancada entra no índice e na busca, mas não tem "nós de trilha": fica fora da soma */
var totalNos=DOCS.reduce(function(a,d){return d.radar===false?a:a+d.nos},0);
var maxNos=Math.max.apply(null,AX.map(function(d){return d.nos}));
var CX=170,CY=152,RMAX=98,RMIN=26;
function pt(i,r){var a=(-90+i*(360/AX.length))*Math.PI/180;return[CX+Math.cos(a)*r,CY+Math.sin(a)*r]}
function poly(r){return AX.map(function(_,i){return pt(i,r).map(function(v){return v.toFixed(1)}).join(",")}).join(" ")}
function blob(ps){
  var d="M"+ps[0][0].toFixed(1)+","+ps[0][1].toFixed(1);
  for(var i=0;i<ps.length;i++){
    var p0=ps[(i-1+ps.length)%ps.length],p1=ps[i],p2=ps[(i+1)%ps.length],p3=ps[(i+2)%ps.length];
    d+="C"+(p1[0]+(p2[0]-p0[0])/6).toFixed(1)+","+(p1[1]+(p2[1]-p0[1])/6).toFixed(1)
      +" "+(p2[0]-(p3[0]-p1[0])/6).toFixed(1)+","+(p2[1]-(p3[1]-p1[1])/6).toFixed(1)
      +" "+p2[0].toFixed(1)+","+p2[1].toFixed(1);
  }
  return d+"Z";
}
var pontos=AX.map(function(d,i){return pt(i,RMIN+(RMAX-RMIN)*(d.nos/maxNos))});
var svg="";
[1,.72,.44].forEach(function(k){svg+='<polygon class="grid" points="'+poly(RMAX*k)+'"></polygon>'});
AX.forEach(function(_,i){var p=pt(i,RMAX);svg+='<line class="spoke" x1="'+CX+'" y1="'+CY+'" x2="'+p[0].toFixed(1)+'" y2="'+p[1].toFixed(1)+'"></line>'});
svg+='<text class="ghost" id="ghost" x="'+CX+'" y="'+(CY-8)+'">0</text>';
svg+='<path class="blob" id="blob" d="'+blob(pontos)+'"></path>';
pontos.forEach(function(p,i){svg+='<circle class="dot" data-i="'+i+'" cx="'+p[0].toFixed(1)+'" cy="'+p[1].toFixed(1)+'" r="4.5"></circle>'});
AX.forEach(function(d,i){
  var p=pt(i,RMAX+34),an=p[0]>CX+8?"start":p[0]<CX-8?"end":"middle";
  var dx=an==="start"?4:an==="end"?-4:0;
  svg+='<a class="lb" data-i="'+i+'" href="'+d.file+'">'
    +'<text class="lb-n" text-anchor="'+an+'" x="'+(p[0]+dx).toFixed(1)+'" y="'+p[1].toFixed(1)+'">'+d.curto+'</text>'
    +'<text class="lb-v" text-anchor="'+an+'" x="'+(p[0]+dx).toFixed(1)+'" y="'+(p[1]+18).toFixed(1)+'">'+d.nos+'</text></a>';
});
q("rad").innerHTML=svg;
q("radMax").textContent=totalNos+" nós no total · o radar mostra os 6 da sequência";


var bl=q("blob"),L=bl.getTotalLength();
if(!reduz){
  bl.style.strokeDasharray=L;bl.style.strokeDashoffset=L;bl.style.fillOpacity=0;
  requestAnimationFrame(function(){
    bl.style.transition="stroke-dashoffset 1.5s var(--ease),fill-opacity 1.1s .5s var(--ease)";
    bl.style.strokeDashoffset=0;bl.style.fillOpacity=1;
  });
  [].slice.call(q("rad").querySelectorAll(".dot")).forEach(function(c,i){
    setTimeout(function(){c.style.transition="opacity .4s var(--ease)";c.style.opacity=1},450+i*110);
  });
  [].slice.call(q("rad").querySelectorAll(".lb")).forEach(function(a,i){
    setTimeout(function(){a.classList.add("in")},600+i*110);
  });
  var g=q("ghost"),t0=null;
  requestAnimationFrame(function passo(t){
    if(!t0)t0=t;
    var k=Math.min(1,(t-t0)/1400),e=1-Math.pow(1-k,3);
    g.textContent=Math.round(totalNos*e);
    if(k<1)requestAnimationFrame(passo);
  });
}else{
  q("ghost").textContent=totalNos;
  [].slice.call(q("rad").querySelectorAll(".dot")).forEach(function(c){c.style.opacity=1});
  [].slice.call(q("rad").querySelectorAll(".lb")).forEach(function(a){a.classList.add("in")});
}
[].slice.call(q("rad").querySelectorAll(".lb")).forEach(function(a,i){
  var dot=q("rad").querySelector('.dot[data-i="'+i+'"]');
  a.addEventListener("mouseenter",function(){dot.setAttribute("r","7")});
  a.addEventListener("mouseleave",function(){dot.setAttribute("r","4.5")});
});

/* índice */
q("idx").innerHTML=DOCS.map(function(d){
  return '<a class="row" data-k="'+sn(d.nome+" "+d.chaves+" "+d.desc)+'" href="'+d.file+'" style="--c:'+d.cor+'">'
    +'<span class="num">'+d.n+'</span>'
    +'<span><h3>'+d.nome+'</h3><div class="meta">'+(d.meta||d.nos+' nós de trilha · '+d.top+' tópicos em profundidade')+'</div>'
    +'<p class="desc" data-txt="'+esc(d.desc).replace(/"/g,"&quot;")+'">'+esc(d.desc)+'</p></span>'
    +'<span class="tags">'+d.tags.map(function(t){return '<em>'+t+'</em>'}).join("")+'</span>'
    +'<span class="go">↗</span></a>';
}).join("");

/* fio, nós e ordem */
q("nodes").innerHTML=FIO.map(function(f,i){return '<i style="--c:'+f.cor+';--d:'+i+'s"></i>'}).join("");
q("fio").innerHTML=FIO.map(function(f){
  return '<a class="st" href="'+f.file+'" style="--c:'+f.cor+'"><u>'+f.u+'</u><b>'+f.b+'</b><span>'+f.s+'</span></a>';
}).join("");
q("ord").innerHTML=ORD.map(function(o){
  return '<a href="'+o.file+'" style="--c:'+o.cor+'"><u>'+o.u+'</u><b>'+o.b+'</b><span>'+o.s+'</span></a>';
}).join("");

/* entrada ao rolar */
if(!reduz&&"IntersectionObserver" in window){
  var alvos=[].slice.call(document.querySelectorAll("h2.sec,.findbar,.idx,.fio,.ord,.obs"));
  alvos.forEach(function(el){el.classList.add("rise")});
  var io=new IntersectionObserver(function(es){
    es.forEach(function(e){if(e.isIntersecting){e.target.classList.add("in");io.unobserve(e.target)}});
  },{rootMargin:"0px 0px -12% 0px",threshold:.08});
  alvos.forEach(function(el){io.observe(el)});
}

/* busca */
var rows=[].slice.call(document.querySelectorAll(".row"));
q("find").addEventListener("input",function(){
  var t=sn(this.value.trim()),n=0;
  rows.forEach(function(r){
    var hit=!t||r.getAttribute("data-k").indexOf(t)>-1;
    r.classList.toggle("off",!hit);
    r.classList.toggle("hit",!!t&&hit);
    if(hit){n++;var p=r.querySelector(".desc");if(p)p.innerHTML=marcar(p.getAttribute("data-txt"),t)}
  });
  q("findn").textContent=t?(n===1?"1 documento":n+" documentos"):"";
  q("none").classList.toggle("on",!!t&&n===0);
});
