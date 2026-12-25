/* Extraido de cadernos/conceitos-backend.html para tirar o JS do caminho critico de renderizacao.
 * Carregado com <script defer>: roda depois do HTML ser analisado, na mesma
 * ordem em que os blocos apareciam no documento.
 * Gerado por scripts/extrai-js-inline.mjs. Edite o HTML de origem, nao aqui. */

/* ---------- bloco 1 de 3 ---------- */

function W(h,inner){return '<figure class="dg"><svg viewBox="0 0 340 '+h+'" xmlns="http://www.w3.org/2000/svg">'+inner+'</svg></figure>';}
var DG={
 garg:W(150,'<text x="170" y="16" class="bt">a corrente arrebenta no elo mais fraco</text><rect x="6" y="34" width="58" height="28" rx="7" class="b2"/><text x="35" y="52" class="bs">cliente</text><rect x="76" y="34" width="58" height="28" rx="7" class="b2"/><text x="105" y="52" class="bs">LB</text><rect x="146" y="34" width="58" height="28" rx="7" class="b1"/><text x="175" y="52" class="bs">app ×4</text><rect x="216" y="34" width="58" height="28" rx="7" class="b5"/><text x="245" y="52" class="bs">pool</text><rect x="278" y="34" width="56" height="28" rx="7" class="b5"/><text x="306" y="52" class="bs">banco</text><path d="M64,48 L74,48" class="l"/><path d="M134,48 L144,48" class="l"/><path d="M204,48 L214,48" class="lr"/><path d="M274,48 L276,48" class="lr"/><text x="245" y="76" class="bs">↑ satura aqui</text><text x="170" y="100" class="bs">escalar a app de 4 para 8 não ajuda:</text><text x="170" y="114" class="bs">o banco continua aceitando as mesmas 100 conexões</text><text x="170" y="136" class="bt">meça antes de escalar</text>'),
 race:W(168,'<text x="85" y="16" class="bt">cliente A</text><text x="255" y="16" class="bt">cliente B</text><line x1="85" y1="24" x2="85" y2="140" class="l d"/><line x1="255" y1="24" x2="255" y2="140" class="l d"/><rect x="24" y="32" width="122" height="22" rx="6" class="b2"/><text x="85" y="47" class="bs">lê estoque = 1</text><rect x="194" y="56" width="122" height="22" rx="6" class="b2"/><text x="255" y="71" class="bs">lê estoque = 1</text><rect x="24" y="82" width="122" height="22" rx="6" class="b5"/><text x="85" y="97" class="bs">grava 0 · vendeu</text><rect x="194" y="106" width="122" height="22" rx="6" class="b5"/><text x="255" y="121" class="bs">grava 0 · vendeu</text><text x="170" y="152" class="bs">1 item em estoque · 2 vendas · o banco não reclamou</text><text x="170" y="164" class="bs">a janela é entre LER e GRAVAR</text>'),
 lock:W(164,'<rect x="6" y="26" width="102" height="112" rx="9" class="b3"/><text x="57" y="42" class="bt">pessimista</text><text x="57" y="60" class="bs">trava ao ler</text><text x="57" y="74" class="bs">outro ESPERA</text><text x="57" y="96" class="bs">conflito frequente</text><text x="57" y="110" class="bs">transação curta</text><text x="57" y="128" class="bs">FOR UPDATE</text><rect x="118" y="26" width="102" height="112" rx="9" class="b1"/><text x="169" y="42" class="bt">otimista</text><text x="169" y="60" class="bs">não trava</text><text x="169" y="74" class="bs">confere versão</text><text x="169" y="96" class="bs">conflito raro</text><text x="169" y="110" class="bs">leitura intensa</text><text x="169" y="128" class="bs">WHERE versao=?</text><rect x="230" y="26" width="104" height="112" rx="9" class="b4"/><text x="282" y="42" class="bt">distribuído</text><text x="282" y="60" class="bs">fora do banco</text><text x="282" y="74" class="bs">entre processos</text><text x="282" y="96" class="bs">job único</text><text x="282" y="110" class="bs">SEMPRE com TTL</text><text x="282" y="128" class="bs">SET NX EX</text><text x="170" y="156" class="bs">antes dos três, tente o UPDATE condicional</text>'),
 idx:W(152,'<text x="170" y="16" class="bt">B-tree: poucos saltos em vez de varrer tudo</text><rect x="134" y="28" width="72" height="22" rx="6" class="b4"/><text x="170" y="43" class="bs">50 | 100</text><rect x="34" y="66" width="66" height="22" rx="6" class="b1"/><text x="67" y="81" class="bs">10 | 30</text><rect x="136" y="66" width="66" height="22" rx="6" class="b1"/><text x="169" y="81" class="bs">60 | 80</text><rect x="238" y="66" width="66" height="22" rx="6" class="b1"/><text x="271" y="81" class="bs">120|150</text><path d="M150,50 L80,64" class="lt"/><path d="M170,50 L169,64" class="lt"/><path d="M192,50 L258,64" class="lt"/><rect x="118" y="104" width="102" height="22" rx="6" class="b2"/><text x="169" y="119" class="bs">→ a linha</text><path d="M169,88 L169,102" class="lt"/><text x="60" y="119" class="bs">3 saltos</text><text x="290" y="119" class="bs">≠ 10M linhas</text><text x="170" y="144" class="bs">ordenada → serve para = , intervalo, ORDER BY e prefixo</text>'),
 authz:W(140,'<rect x="8" y="30" width="150" height="80" rx="9" class="b2"/><text x="83" y="48" class="bt">AUTENTICAÇÃO</text><text x="83" y="66" class="bs">quem é você?</text><text x="83" y="84" class="bs">senha · token · biometria</text><text x="83" y="100" class="bs">acontece UMA vez</text><rect x="182" y="30" width="150" height="80" rx="9" class="b1"/><text x="257" y="48" class="bt">AUTORIZAÇÃO</text><text x="257" y="66" class="bs">o que você pode?</text><text x="257" y="84" class="bs">RBAC · ABAC · ACL</text><text x="257" y="100" class="bs">a CADA requisição</text><path d="M158,70 L180,70" class="lt"/><path d="M182,70 L174,66 L174,74 Z" class="ht"/><text x="170" y="130" class="bs">estar logado ≠ poder fazer — e a checagem é no servidor</text>')
};

var T=[
{g:"01",n:"Gargalos e escala",s:"onde o sistema trava — e o que fazer em cada ponto",c:"var(--purple)",cs:"var(--purple-soft)",items:[
 {t:"Achar o gargalo antes de agir",x:"medir, não adivinhar",dg:"garg",oq:"O gargalo é a parte que enche primeiro e segura todo o resto.",ps:"Não perder tempo melhorando o que já estava bom.",cf:"Veja se a aplicação está trabalhando ou esperando. Se está esperando o banco, criar mais cópias dela só aumenta a espera.",ex:"# a ordem da investigação\n1. p99 subiu ou o throughput caiu?\n2. a app espera (I/O) ou trabalha (CPU)?\n3. se espera: banco? API externa? lock?\n4. só então mexa"},
 {t:"Escalar vertical x horizontal",x:"máquina maior ou mais máquinas",oq:"Vertical é trocar por uma máquina maior. Horizontal é colocar mais máquinas.",ps:"Atender mais gente.",cf:"Comece pela máquina maior, que é mais simples. Para usar várias, a aplicação não pode guardar nada importante na própria memória.",ex:"# vertical: 2 vCPU → 8 vCPU (1 instância)\n# horizontal: 4 × 2 vCPU atrás de um LB\n# horizontal exige: sem estado local"},
 {t:"Cache",x:"não refazer o que é caro",oq:"Guardar uma resposta pronta para não calcular de novo.",ps:"Aliviar o banco quando muita gente lê a mesma coisa.",cf:"Procure no cache. Se não achar, busque no banco e guarde com um prazo. Se o dado é de uma pessoa, ponha o id dela na chave, para outra não receber.",ex:"var v = cache.get(k);\nif (v == null) { v = db.load(k); cache.put(k, v, TTL); }\n// TTL sempre. cache sem expiração envelhece em silêncio"},
 {t:"Processamento assíncrono",x:"tirar do caminho da requisição",oq:"Deixar para depois o que o cliente não precisa esperar.",ps:"Responder logo e aguentar os momentos de pico.",cf:"O pedido vai para uma fila, e a resposta é 202, \"recebi\". O que a pessoa precisa saber na hora, como um erro no formulário, não vai para a fila."},
 {t:"Connection pooling",x:"o gargalo invisível",oq:"Um conjunto de conexões com o banco, já abertas.",ps:"Abrir uma conexão a cada consulta é lento.",cf:"O total de todas as cópias da aplicação não pode passar do limite do banco. Aumentar o conjunto costuma piorar um banco que já está cheio.",ex:"banco aceita 100 · reserva admin 10\noutros serviços 30 → sobram 60\nteto de réplicas 15 → pool = 4 por réplica"},
 {t:"Read replicas",x:"tirar leitura do primário",oq:"Cópias do banco usadas só para ler.",ps:"Tirar do banco principal os relatórios e as listas.",cf:"A cópia fica um pouco atrasada. Para mostrar o que a pessoa acabou de gravar, leia do principal."},
 {t:"Sharding",x:"o último recurso",oq:"Dividir os dados entre vários bancos.",ps:"Quando um banco só já não dá conta.",cf:"A divisão usa uma chave, como o cliente. Se a chave for ruim, é muito difícil mudar. Tente antes índice, cache e cópias de leitura."}
]},
{g:"02",n:"Concorrência e race condition",s:"dois clientes, um produto — o problema clássico",c:"var(--red)",cs:"var(--red-soft)",items:[
 {t:"O que é race condition",x:"o resultado depende do tempo",dg:"race",oq:"Duas execuções ao mesmo tempo, e o resultado depende de quem chega antes.",ps:"É assim que o último produto é vendido duas vezes.",cf:"As duas leem \"tem 1\", as duas decidem vender, e as duas gravam. Com uma pessoa só testando, o erro nunca aparece.",ex:"// AMBOS leem estoque = 1\nif (p.getEstoque() > 0) {      // ambos passam\n  p.setEstoque(p.getEstoque()-1);\n  repo.save(p);                // estoque = 0, vendeu 2\n}"},
 {t:"Update atômico condicional",x:"a solução mais simples e robusta",oq:"Conferir e gravar em um comando só.",ps:"Resolve a maioria dos casos sem usar trava.",cf:"UPDATE com a condição no WHERE: \"tire 1 se ainda tiver\". Se nenhuma linha mudou, alguém chegou antes. Confira esse número no código.",ex:"UPDATE produto SET estoque = estoque - 1\n WHERE id = ? AND estoque > 0;\n-- 1 linha afetada = deu certo\n-- 0 linhas          = acabou o estoque"},
 {t:"Nível de isolamento",x:"o que a transação enxerga",oq:"O quanto uma transação enxerga das outras.",ps:"Escolher quanta proteção você precisa.",cf:"O nível comum, READ COMMITTED, não impede a venda dupla. O mais forte, SERIALIZABLE, impede, mas pode recusar uma transação, e você precisa tentar de novo."},
 {t:"Reserva temporária com TTL",x:"segurar sem travar",oq:"Segurar um item por alguns minutos.",ps:"Dar tempo para o cliente pagar sem travar o banco.",cf:"A reserva é uma linha com hora para vencer. Se a compra não acontece, o item volta. Sem prazo, ele fica preso para sempre."},
 {t:"Operações atômicas no Redis",x:"contador e trava rápidos",oq:"Comandos do Redis que fazem tudo em um passo só.",ps:"Contar e limitar com muita rapidez.",cf:"INCR soma sem risco de outro entrar no meio. Ler com GET e gravar com SET tem esse risco. Para vários passos juntos, use um script Lua.",ex:"SETNX trava:pedido:42 1\nEXPIRE trava:pedido:42 30\n# melhor: SET k v NX EX 30  (uma operação só)"},
 {t:"Filas como serialização",x:"quando a ordem resolve",oq:"Fazer uma operação de cada vez, por meio de uma fila.",ps:"Ninguém disputa, porque há um só trabalhando.",cf:"Serve quando a resposta pode vir depois. Com vários leitores, mande tudo do mesmo produto sempre para o mesmo."},
 {t:"Anomalias de concorrência",x:"deadlock, livelock e starvation",oq:"Três jeitos de o programa parar de andar.",ps:"Reconhecer cada um e saber o que fazer.",cf:"Deadlock: um espera o outro, então pegue as travas sempre na mesma ordem. Livelock: os dois desviam juntos, então espere um tempo aleatório. Starvation: um nunca tem vez, então use uma fila justa."},
 {t:"Ferramentas de concorrência",x:"TSan, JConsole e testes de estresse",oq:"Programas que ajudam a achar problemas entre threads.",ps:"Um teste comum, com um usuário, não pega.",cf:"Um retrato das threads mostra quem está esperando quem. Testes de carga, como k6 e Gatling, fazem muitas chamadas juntas."}
]},
{g:"03",n:"Locks",s:"pessimista, otimista e distribuído — quando cada um",c:"var(--amber)",cs:"var(--amber-soft)",items:[
 {t:"O que é um lock",x:"acesso exclusivo a um recurso",dg:"lock",oq:"Uma trava: só um mexe por vez.",ps:"Proteger uma regra que não cabe em um comando só.",cf:"Quanto mais você trava, mais gente espera. Trave a menor parte possível, pelo menor tempo."},
 {t:"Lock pessimista",x:"assume que vai dar conflito",oq:"Travar a linha já na leitura. Os outros esperam.",ps:"Quando a disputa é frequente e o trabalho é rápido.",cf:"SELECT ... FOR UPDATE segura até o fim da transação. Não chame outro sistema nesse meio tempo, ou todos esperam por ele.",ex:"BEGIN;\nSELECT * FROM produto WHERE id=? FOR UPDATE;\n-- ninguém mais lê essa linha para update\nUPDATE produto SET estoque = estoque-1 WHERE id=?;\nCOMMIT;"},
 {t:"Lock otimista",x:"assume que não vai dar conflito",oq:"Não travar nada. Na hora de gravar, conferir se alguém mudou.",ps:"Quando a disputa é rara.",cf:"A linha tem um número de versão. Se ele mudou, a gravação não acontece, e você tenta de novo ou avisa a pessoa. No JPA, é o @Version.",ex:"UPDATE produto SET estoque=?, versao=versao+1\n WHERE id=? AND versao=?;\n-- 0 linhas = alguém alterou antes → refaça"},
 {t:"Lock distribuído",x:"exclusão entre processos diferentes",oq:"Uma trava fora da aplicação, que vale para todas as cópias.",ps:"Uma tarefa diária não roda em três cópias ao mesmo tempo.",cf:"Costuma ficar no Redis. Ponha um prazo, para ela não ficar presa se o dono cair, e um código do dono, para só ele soltar.",ex:"SET trava:job valor-unico NX EX 30\n# ... trabalho ...\n# libera SÓ se o valor ainda for meu (Lua)\nif redis.call('get',k)==v then redis.call('del',k) end"},
 {t:"Lock x Promise",x:"a confusão que vale desfazer",oq:"Promise fala de quando o valor fica pronto. Trava fala de quem pode mexer.",ps:"São problemas diferentes.",cf:"Código assíncrono também sofre com duas execuções lendo o mesmo valor. Usar async não protege."},
 {t:"Qual escolher",x:"a régua de decisão",oq:"Uma ordem para escolher, da mais simples à mais trabalhosa.",ps:"Não usar mais do que precisa.",cf:"Cabe em um UPDATE? Use. Disputa rara? Versão. Disputa frequente e rápida? Trava na linha. Várias máquinas e nenhuma linha para travar? Trava no Redis."},
 {t:"Ecossistema de locks",x:"bancos, ORMs e Redlock/ShedLock",oq:"As ferramentas prontas para cada caso.",ps:"Não escrever uma trava própria.",cf:"No banco, SKIP LOCKED faz cada um pegar uma tarefa diferente. No Spring, @Version. Para tarefas agendadas em várias cópias, ShedLock."}
]},
{g:"04",n:"Idempotência e defesas",s:"repetir sem estragar, e se proteger de excesso",c:"var(--green)",cs:"var(--green-soft)",items:[
 {t:"Idempotência",x:"repetir dá o mesmo resultado",oq:"Repetir dá o mesmo resultado que fazer uma vez.",ps:"A rede falha e as chamadas se repetem. Sem isso, o cliente paga duas vezes.",cf:"\"Marque como pago\" pode repetir à vontade. \"Tire 10 reais\" não pode."},
 {t:"Idempotency key",x:"como conseguir na prática",oq:"Um código que o cliente manda junto e repete se tentar de novo.",ps:"Reconhecer que é o mesmo pedido.",cf:"Grave o código na mesma transação do pagamento, em uma coluna que não aceita repetido. A segunda tentativa recebe a resposta da primeira.",ex:"POST /pagamentos\nIdempotency-Key: 9f3a-...\n\n@Transactional\nif (!processados.registrarSeNovo(key)) return jaFeito;\ncobrar(...);"},
 {t:"Métodos HTTP idempotentes",x:"o que a especificação já garante",oq:"GET, PUT e DELETE podem ser repetidos. POST, não.",ps:"Saber onde você precisa se proteger.",cf:"PUT diz como deve ficar. POST cria algo novo a cada chamada. Isso só vale se o seu código seguir a regra."},
 {t:"Rate limiting",x:"quantas chamadas por período",oq:"Limitar quantas chamadas cada um pode fazer.",ps:"Um cliente com defeito não derruba o sistema.",cf:"Quem passa recebe 429. Um jeito comum é o balde de fichas, que permite um pico curto. Limite pelo usuário, porque muitas pessoas podem dividir o mesmo IP.",ex:"HTTP/1.1 429 Too Many Requests\nRetry-After: 30\nX-RateLimit-Remaining: 0"},
 {t:"Throttle x rate limit",x:"recusar ou atrasar",oq:"Um recusa o que passou do limite. O outro faz esperar.",ps:"Escolher entre responder logo e não perder o trabalho.",cf:"Recusar é claro e rápido. Fazer esperar guarda o trabalho, mas a fila precisa de um tamanho máximo."},
 {t:"Circuit breaker",x:"parar de bater na porta fechada",oq:"Parar de chamar um serviço que está falhando.",ps:"A falha dele não trava a sua aplicação.",cf:"Depois de várias falhas, a chamada nem sai. De tempos em tempos, uma testa se ele voltou. Defina também um prazo para cada chamada."},
 {t:"Defesas e mensageria",x:"at-least-once, gateways e outbox",oq:"As filas podem entregar a mesma mensagem mais de uma vez.",ps:"Uma repetição não pode virar outra cobrança.",cf:"Quem recebe anota o que já tratou, junto com o efeito. Quem envia grava o aviso com o pedido e manda depois."}
]},
{g:"05",n:"Dados",s:"índices, JOINs e a escolha do banco",c:"var(--blue)",cs:"var(--blue-soft)",items:[
 {t:"Índice: a B-tree em 30 segundos",x:"por que a busca fica rápida",dg:"idx",oq:"Um atalho em ordem, como o índice de um livro.",ps:"Achar uma linha sem ler a tabela toda.",cf:"Ele é uma árvore, e em poucos passos você chega. Também ajuda em intervalos e na ordenação. Não ajuda quando a busca começa por %."},
 {t:"O preço do índice",x:"não existe almoço grátis",oq:"Cada índice ocupa espaço e atrasa a gravação.",ps:"Entender por que não se cria um para cada coluna.",cf:"Crie para as consultas que existem. A ordem das colunas importa: (cliente, data) serve para buscar por cliente, mas quase não ajuda só por data."},
 {t:"EXPLAIN",x:"ver o que o banco vai fazer",oq:"O banco conta como vai fazer a consulta.",ps:"Ver o problema em vez de adivinhar.",cf:"EXPLAIN ANALYZE roda a consulta e mostra o tempo de cada parte. Procure a leitura da tabela toda e as contas muito erradas. Cuidado: um UPDATE também roda de verdade.",ex:"EXPLAIN ANALYZE\nSELECT * FROM pedido WHERE cliente_id = 42;\n-- Seq Scan  → ruim em tabela grande\n-- Index Scan → usou o índice"},
 {t:"Por que JOIN existe",x:"a normalização e o preço dela",oq:"Juntar dados que estão em tabelas separadas.",ps:"Guardar cada informação uma vez só.",cf:"O nome do cliente fica em uma tabela, e o pedido guarda só o id dele. O JOIN junta os dois na consulta."},
 {t:"INNER, LEFT e RIGHT",x:"quem sobra e quem some",oq:"O que fazer com quem não tem par.",ps:"Listar todos os clientes, mesmo os sem pedido.",cf:"INNER mostra só quem tem par. LEFT mostra todos da primeira tabela. Se você filtrar a segunda no WHERE, os sem par somem, então ponha o filtro no ON.",ex:"-- clientes SEM pedido:\nSELECT c.* FROM cliente c\n LEFT JOIN pedido p ON p.cliente_id = c.id\n WHERE p.id IS NULL;"},
 {t:"SQL x NoSQL",x:"escolher pelo acesso, não pelo volume",oq:"Banco com tabelas ou banco com outros formatos.",ps:"Escolher pelo jeito como você vai ler.",cf:"Perguntas variadas e transações pedem tabelas. Buscar sempre pela mesma chave, em volume enorme, pode pedir outro. Na dúvida, comece com tabelas."},
 {t:"ACID x BASE",x:"uma linha cada",oq:"ACID: ou tudo acontece, ou nada. BASE: aceita ficar diferente por um tempo.",ps:"Decidir junto com o negócio quanta demora é aceitável.",cf:"Um saldo que aparece depois de alguns segundos pode ser normal ou grave. Quem usa precisa saber antes."}
]},
{g:"06",n:"Comunicação e arquivos",s:"polling, multiplexação e upload que não derruba a aplicação",c:"var(--cyan)",cs:"var(--arc-soft)",items:[
 {t:"Polling",x:"perguntar de novo até ter resposta",oq:"Perguntar de tempos em tempos se já terminou.",ps:"É o jeito mais simples de acompanhar uma tarefa.",cf:"Muitas perguntas voltam \"ainda não\". Se há muita gente, aumente o intervalo, senão o seu servidor passa o dia respondendo isso."},
 {t:"Long polling, SSE e WebSocket",x:"a escada do tempo real",oq:"Três jeitos de o servidor avisar a tela.",ps:"Mostrar novidades sem a pessoa atualizar.",cf:"Long polling segura a pergunta até ter resposta. SSE manda só do servidor para a tela. WebSocket vai e volta, bom para chat."},
 {t:"Multiplexação",x:"várias conversas no mesmo cano",oq:"Várias conversas na mesma conexão.",ps:"Não abrir uma conexão para cada arquivo.",cf:"O HTTP/2 faz isso: um arquivo lento não segura os outros pedidos da página. Juntar tudo em um arquivo só já não é tão necessário."},
 {t:"MinIO como S3 local",x:"a mesma API, na sua máquina",oq:"Um programa que imita o S3 na sua máquina.",ps:"Testar o envio de arquivos sem usar a nuvem.",cf:"Você roda no Docker e muda só o endereço e a senha. Deixe os dois na configuração, não no código.",ex:"docker run -p 9000:9000 -p 9001:9001 \\\n  -e MINIO_ROOT_USER=admin \\\n  -e MINIO_ROOT_PASSWORD=senha123 \\\n  minio/minio server /data --console-address ':9001'"},
 {t:"Upload multipart",x:"arquivo grande em pedaços",oq:"Enviar um arquivo grande em partes.",ps:"Se uma parte falha, só ela vai de novo.",cf:"Você abre o envio, manda as partes e avisa que terminou. Cancele os que ficaram pela metade, porque eles também são cobrados."},
 {t:"URL pré-assinada",x:"o arquivo não passa pela sua API",oq:"Um link com prazo para enviar direto ao armazenamento.",ps:"O arquivo não passa pela sua aplicação.",cf:"A aplicação confere quem é a pessoa e cria o link. Use um prazo curto, porque quem tiver o link consegue usar."}
]},
{g:"07",n:"Segurança da aplicação",s:"quem é você, o que você pode, e onde guardar isso",c:"var(--pink)",cs:"var(--pink-soft)",items:[
 {t:"Autenticação x autorização",x:"provar quem é × poder o quê",dg:"authz",oq:"Autenticação é quem você é. Autorização é o que você pode fazer.",ps:"Uma não substitui a outra.",cf:"Primeiro a pessoa entra. Depois, a cada ação, o sistema confere se ela pode. Pedir senha e um código do celular são dois fatores."},
 {t:"Os três modelos de autorização",x:"do grosso ao fino",oq:"Três jeitos de dizer quem pode o quê.",ps:"Escolher o mais simples que atende.",cf:"RBAC usa cargos, como gerente. ABAC usa condições, como valor e horário. ACL lista as pessoas de cada item. Comece por cargos."},
 {t:"Broken Access Control",x:"a falha nº 1 do mundo real",oq:"Uma pessoa logada vê o que é de outra.",ps:"É uma das falhas mais comuns na web.",cf:"Basta trocar o número em /pedidos/42. Confira no servidor de quem é o pedido, sempre. Esconder o botão não protege.",ex:"// errado: só checa o login\n@GetMapping(\"/pedidos/{id}\")\nPedido get(@PathVariable Long id){ return repo.findById(id); }\n\n// certo: checa a POSSE\nreturn repo.findByIdAndClienteId(id, usuarioLogado.getId());"},
 {t:"Sessão",x:"o estado fica no servidor",oq:"O servidor lembra quem entrou, e o navegador guarda só um código.",ps:"Tirar o acesso na mesma hora, se precisar.",cf:"O código vai em um cookie protegido. Com várias cópias da aplicação, guarde as sessões em um lugar comum, como o Redis."},
 {t:"JWT",x:"o estado viaja com o cliente",oq:"Um crachá assinado que o cliente leva em cada chamada.",ps:"O servidor confere sem consultar ninguém.",cf:"O difícil é cancelar: ele vale até vencer. Por isso, use prazo curto. Não guarde no localStorage, porque um script malicioso consegue ler.",ex:"header.payload.assinatura\n// o payload é apenas Base64 — NÃO é criptografado\n// qualquer um lê. Nunca coloque segredo ali."},
 {t:"Sessão ou JWT",x:"a tabela de bolso",oq:"Como escolher entre os dois.",ps:"Decidir pela necessidade de cancelar o acesso.",cf:"Um site só seu: sessão. Vários serviços ou outros aplicativos usando a API: JWT. Dá para usar os dois."},
 {t:"JWT legível, mas seguro",x:"decodificar não é falsificar",oq:"Todo mundo pode ler um JWT, mas ninguém consegue alterar.",ps:"Saber o que não colocar dentro.",cf:"Ele é assinado, não escondido. Não ponha CPF. Ao receber, confira a assinatura, o prazo, quem emitiu e para quem é."},
 {t:"OAuth 2.0, PKCE e OIDC",x:"login social sem entregar a senha",oq:"OAuth dá um acesso limitado a um aplicativo. OIDC diz quem é a pessoa.",ps:"\"Entrar com o Google\" sem dar a sua senha ao site.",cf:"O site manda você ao Google, recebe um código e troca por um token. O PKCE impede que outro use esse código. Para login, você precisa do OIDC."},
 {t:"Keycloak: IdP Corporativo",x:"IAM, SSO e tokens centralizados",oq:"Um sistema pronto de login para a empresa toda.",ps:"Um login só, sem guardar senha em cada aplicação.",cf:"O Keycloak emite o token, e cada API confere a assinatura. Não use o espaço master para as suas aplicações."},
 {t:"Multi-tenancy e Federação",x:"Realm-per-tenant vs Organizações e LDAP",oq:"Atender várias empresas no mesmo Keycloak.",ps:"Separar os usuários de cada uma.",cf:"Um espaço (realm) por empresa separa mais, mas pesa quando são muitas. As organizações dividem um espaço só. Ele também lê usuários do LDAP."}
]},
{g:"08",n:"Operar o que você construiu",s:"enxergar, publicar, voltar atrás",c:"var(--orange)",cs:"var(--orange-soft)",items:[
 {t:"Os três pilares",x:"log, métrica, rastreamento",oq:"Métrica, log e rastreamento.",ps:"Cada um responde uma pergunta.",cf:"Está ruim? Métrica. O que aconteceu? Log. Onde demorou? Rastreamento. Não ponha o id do usuário como rótulo da métrica, porque isso multiplica o custo."},
 {t:"Alertar no sintoma",x:"não na causa",oq:"Avisar quando o cliente está sendo prejudicado.",ps:"Avisos demais fazem todos ignorarem.",cf:"Bons avisos: muitos erros, tela lenta, nenhum pedido em horário comercial. Processador alto, sozinho, quase nunca pede ação."},
 {t:"Troubleshooting em 5 passos",x:"o método",oq:"Um método para achar a causa de um problema.",ps:"Parar de mudar coisas ao acaso.",cf:"Reproduza, olhe os sinais, escreva um palpite, teste só ele e anote. Mude uma coisa por vez, senão você não sabe o que resolveu."},
 {t:"O deploy da minha app",x:"repositório no Azure, execução na AWS",oq:"O código fica no Azure DevOps, e a aplicação roda na AWS.",ps:"Saber em qual dos dois lados procurar.",cf:"O Azure compila, testa e envia. A AWS recebe e roda. Se travou, veja primeiro a passagem de um para o outro: a permissão, a versão e a verificação de saúde."},
 {t:"Imagem Docker de 2 GB",x:"o deploy lento que cai em entrevista",oq:"Uma imagem grande demais deixa cada publicação lenta.",ps:"Publicar e criar cópias mais rápido.",cf:"Compile em um estágio e leve só o resultado para a imagem final, com JRE. Separe as bibliotecas do seu código, porque elas mudam pouco."},
 {t:"Rollback",x:"voltar tem que ser um comando",oq:"Voltar para a versão anterior.",ps:"Se voltar é fácil, publicar deixa de dar medo.",cf:"Cada versão tem um nome fixo, nunca latest. Não apague uma coluna junto com a mudança do código, senão a versão antiga não funciona mais."},
 {t:"GMUD",x:"a burocracia que tem razão de ser",oq:"O pedido formal para mudar algo em produção.",ps:"Registrar quem aprovou, quando e como desfazer.",cf:"Escreva o que muda, o risco, o horário, como voltar e como saber se deu certo. Mudanças simples podem ter aprovação prévia."},
 {t:"Git squash",x:"limpar o histórico antes de integrar",oq:"Juntar vários commits em um.",ps:"Um histórico com uma mudança por linha, sem \"ajuste 1\" e \"ajuste 2\".",cf:"Faça isso ao integrar o branch. Não mude o histórico de um branch que outras pessoas já baixaram.",ex:"git rebase -i HEAD~5   # troque pick por squash\n# ou: merge com squash no PR\ngit log --oneline       # confira antes de enviar"},
 {t:"Git hooks",x:"automação nos momentos do git",oq:"Scripts que o Git roda sozinho, por exemplo antes do commit.",ps:"Pegar um erro simples antes de enviar.",cf:"Ferramentas como Husky instalam o mesmo script para todos. Repita a verificação no servidor, porque dá para pular a local."}
]},
{g:"09",n:"War Room & Incidentes",s:"três desastres reais e como desatar os nós sob fogo",c:"var(--rose)",cs:"var(--rose-soft)",items:[
  {t:"OOMKilled fantasma",x:"exit 137 sem OOM no Java",oq:"O container morre com código 137, e o Java não mostra erro.",ps:"Saber que a memória do Java não é só o heap.",cf:"Threads, classes e buffers também contam. O sistema mata quando a soma passa do limite. Deixe uma folga entre o heap e o limite do container.",ex:"# Flags recomendadas:\njava -XX:MaxRAMPercentage=70.0 \\\n     -XX:+UseContainerSupport -Xss512k -jar app.jar"},
  {t:"Asfixia do HikariCP",x:"HTTP lento dentro de @Transactional",oq:"Chamar outro sistema dentro de uma transação.",ps:"Evitar que toda a aplicação pare.",cf:"A conexão com o banco fica presa enquanto o outro não responde. Com poucas chamadas lentas, as conexões acabam. Chame fora da transação.",ex:"// ERRADO: conexão fica presa no HTTP\n@Transactional void pagar() {\n  http.postAntifraude(); db.gravar();\n}\n// CERTO: HTTP fora da transação"},
  {t:"Avalanche do RabbitMQ",x:"unacked messages e loop de requeue",oq:"Uma mensagem com defeito que volta para a fila sem parar.",ps:"Não deixar uma mensagem travar as outras.",cf:"Limite as tentativas, com espera entre elas. No fim, mande para uma fila de erros, onde alguém olha.",ex:"# Spring AMQP:\nspring.rabbitmq.listener.simple.prefetch=20\nspring.rabbitmq.listener.simple.retry.enabled=true\nspring.rabbitmq.listener.simple.retry.max-attempts=3"}
]},
{g:"10",n:"Como aprender de verdade",s:"vídeo dá o mapa, doc dá a precisão, lab fixa",c:"var(--java)",cs:"var(--java-soft)",items:[
 {t:"Ciclo de aprendizado",x:"não pare no vídeo",oq:"Uma sequência para estudar cada assunto.",ps:"Só ler faz esquecer.",cf:"Leia, veja um vídeo curto, confira na documentação, faça funcionar em um projeto pequeno e escreva com suas palavras.",ex:"# quando bater uma dúvida:\n# 1. resolva\n# 2. ache a parte deste documento\n# 3. acrescente o tópico no formato\n# 4. NÃO crie um HTML novo solto"},
 {t:"Canais & cursos PT-BR",x:"onde ver",oq:"Canais em português para este caderno.",ps:"Ver outra explicação do mesmo assunto.",cf:"Full Cycle, Fabrício Veronez, LINUXtips, Rodrigo Branas, Michelli Brito e DevSuperior. Para banco, a documentação do PostgreSQL é muito boa.",ex:"# arquitetura/distribuídos: Full Cycle\n# operação/containers: Veronez, LINUXtips\n# Java/Spring: Branas, Michelli Brito\n# segurança: OWASP (em inglês, vale o esforço)"},
 {t:"Como pesquisar",x:"achar a resposta",oq:"Como achar uma resposta.",ps:"Com o nome certo, a busca fica rápida.",cf:"Cole a mensagem de erro sem os seus nomes. Para banco, veja o EXPLAIN antes. Para segurança, comece pelo OWASP Top 10.",ex:"site:postgresql.org index composite order\n\"SELECT FOR UPDATE\" lock contention\nOWASP broken access control"},
  {t:"Praticar: o laboratório do estoque",x:"o exercício que junta tudo",oq:"Um projeto pequeno: vender o último item do estoque.",ps:"Ele junta quase tudo deste caderno.",cf:"Faça do jeito simples e provoque a venda dupla. Corrija com o UPDATE. Refaça com versão e com trava. Depois, ponha o código contra repetição, o índice, o limite de chamadas e o login.",ex:"# prove a race condition:\nab -n 2 -c 2 -p pedido.json \\\n   http://localhost:8080/comprar\n# estoque 1 → vendeu 2? achou o bug.",star:true}
]}
];


/* ---------- render ---------- */
/* ================== NAVEGAÇÃO (trilha + conteúdo) ================== */
var nav=document.getElementById("nav");
var navMap={};
function navHead(txt){var a=document.createElement("a");a.className="sec";a.style.color="var(--soft)";a.style.marginTop="18px";a.style.fontSize=".68rem";a.textContent=txt;nav.appendChild(a);}
/* ================== TRILHA ================== */
var flat=[];T.forEach(function(g){g.items.forEach(function(it){it._g=g;flat.push(it);});});
flat.forEach(function(it,i){it._i=i;it._id=it.t.toLowerCase().replace(/[^a-z0-9]+/g,'-');});
var KEYT="conceitos-backend-completo-CL-trilha-v1";
var doneT={};try{doneT=JSON.parse(localStorage.getItem(KEYT)||"{}");}catch(e){}
var track=document.getElementById("track"),lg=document.getElementById("lg");
navHead("A trilha · 10 grupos");
T.forEach(function(g,gi){
  var sec=document.createElement("section");
  sec.className="grp "+(gi%2===0?"l":"r");sec.id="g"+g.g;
  sec.style.setProperty("--gc",g.c);sec.style.setProperty("--gs",g.cs);
  var ms=document.createElement("div");ms.className="milestone";
  ms.innerHTML='<span class="n">'+g.g+'</span><h2>'+g.n+'</h2><small>'+g.s+'</small>';
  var box=document.createElement("div");box.className="cluster";
  g.items.forEach(function(it){
    var b=document.createElement("button");b.className="node";b.type="button";b.dataset.i=it._i;
    b.innerHTML='<b>'+it.t+'</b><span>'+it.x+'</span>';
    b.addEventListener("click",function(){open(it._i);});
    box.appendChild(b);
  });
  sec.appendChild(box);sec.appendChild(ms);track.appendChild(sec);
  var s=document.createElement("span");s.innerHTML='<b style="background:'+g.c+'"></b>'+g.n;lg.appendChild(s);
  var a=document.createElement("a");a.className="sec";a.href="#g"+g.g;a.innerHTML="<b>"+g.g+"</b>"+g.n;nav.appendChild(a);
  navMap["g"+g.g]=a;
});
var fim=document.createElement("div");fim.className="trail-end";
fim.innerHTML='<span>fim da trilha ↓ agora o conteúdo</span>';
track.appendChild(fim);
/* ---------- painel ---------- */
var panel=document.getElementById("panel"),scrim=document.getElementById("scrim"),cur=-1;
function open(i){
  cur=i;var it=flat[i];
  panel.style.setProperty("--pc",it._g.c);
  document.getElementById("pTag").textContent=it._g.g+" · "+it._g.n;
  document.getElementById("pTitle").textContent=it.t;
  document.getElementById("pSub").textContent=it.x;
  var h='';
  h+='<div class="blk"><h4>O que é</h4><p>'+it.oq+'</p></div>';
  h+='<div class="blk"><h4>Para que serve</h4><p>'+it.ps+'</p></div>';
  h+='<div class="blk"><h4>Como funciona</h4><p>'+it.cf+'</p></div>';
  if(it.map)h+='<div class="blk"><h4>Nos cinco provedores</h4><table class="vmap"><tbody>'+it.map.map(function(r){return '<tr><td class="vp">'+r[0]+'</td><td>'+r[1]+'</td></tr>';}).join('')+'</tbody></table></div>';
  if(it.dg&&DG[it.dg])h+='<div class="blk"><h4>Visual</h4>'+DG[it.dg]+'</div>';
  if(it.ex)h+='<div class="blk"><h4>Exemplo</h4><pre><code>'+hlCode(it.ex)+'</code></pre></div>';
  document.getElementById("pBody").innerHTML=h;
  document.getElementById("pBody").scrollTop=0;
  syncMark();
  panel.classList.add("on");scrim.classList.add("on");
  document.getElementById("pX").focus();
}
function hlCode(code){
  var e=code.replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;");
  e=e.replace(/(\/\/[^\n]*|#[^\n]*)/g,'<span class="c">$1</span>');
  e=e.replace(/"([^"\n]*)"/g,'<span class="s">"$1"</span>');
  e=e.replace(/\b(class|interface|record|enum|new|return|static|final|void|try|catch|finally|throw|throws|if|else|for|while|switch|case|public|private|protected|var|sealed|permits|implements|extends|synchronized|volatile|import|module|requires|exports)\b/g,'<span class="k">$1</span>');
  e=e.replace(/\b(int|long|double|boolean|String|List|Map|Set|Optional|BigDecimal|LocalDate|Duration|Path|ByteBuffer|Thread|Future)\b/g,'<span class="t">$1</span>');
  e=e.replace(/(@\w+)/g,'<span class="d">$1</span>');
  return e;
}
function closeP(){panel.classList.remove("on");scrim.classList.remove("on");}
document.getElementById("pX").addEventListener("click",closeP);
scrim.addEventListener("click",closeP);
document.addEventListener("keydown",function(e){
  if(e.key==="Escape")closeP();
  if(!panel.classList.contains("on"))return;
  if(e.key==="ArrowRight")go(1);if(e.key==="ArrowLeft")go(-1);
});
function go(d){var n=cur+d;if(n>=0&&n<flat.length)open(n);}
document.getElementById("pNext").addEventListener("click",function(){go(1);});
document.getElementById("pPrev").addEventListener("click",function(){go(-1);});
var mark=document.getElementById("pMark");
function syncMark(){
  var on=!!doneT[flat[cur]._id];
  mark.classList.toggle("is",on);
  mark.textContent=on?"✓ estudado":"marcar estudado";
}
mark.addEventListener("click",function(){
  var id=flat[cur]._id;
  if(doneT[id])delete doneT[id];else doneT[id]=1;
  localStorage.setItem(KEYT,JSON.stringify(doneT));
  syncMark();paint();
});
/* ================== CONTEÚDO (tópicos profundos) ================== */
var parts=[].slice.call(document.querySelectorAll("section.part"));
var entries=[];
navHead("O conteúdo · 10 partes");
parts.forEach(function(sec){
  var num=sec.querySelector(".ph .num").textContent.trim();
  var h2=sec.querySelector(".ph h2").textContent;
  var a=document.createElement("a");a.className="sec";a.href="#"+sec.id;a.innerHTML="<b>"+num+"</b>"+h2;
  nav.appendChild(a);entries.push({a:a,el:sec,sec:true});
  sec.querySelectorAll("article.topic").forEach(function(t){
    var title=t.querySelector("h3").textContent.replace(/\s+/g," ").trim();
    var la=document.createElement("a");la.className="top";la.href="#"+t.id;la.dataset.k=t.id;la.textContent=title;
    nav.appendChild(la);entries.push({a:la,el:t,sec:false});
  });
});
var KEYM="conceitos-backend-completo-CL-conteudo-v1";
var doneM={};try{doneM=JSON.parse(localStorage.getItem(KEYM)||"{}");}catch(e){}
var botoes=[].slice.call(document.querySelectorAll(".done"));
botoes.forEach(function(b){
  b.addEventListener("click",function(){
    var k=b.dataset.k;
    if(doneM[k])delete doneM[k];else doneM[k]=1;
    localStorage.setItem(KEYM,JSON.stringify(doneM));paint();
  });
});
/* ================== PROGRESSO COMBINADO ================== */
function paint(){
  var n=0;
  document.querySelectorAll(".node").forEach(function(b){
    var it=flat[+b.dataset.i];var on=!!doneT[it._id];
    b.classList.toggle("done",on);if(on)n++;
  });
  var m=0;
  botoes.forEach(function(b){
    var k=b.dataset.k,on=!!doneM[k];
    b.classList.toggle("is",on);
    b.textContent=on?"✓ dominado":"marcar dominado";
    var la=nav.querySelector('a[data-k="'+k+'"]');
    if(la)la.classList.toggle("ok",on);
    if(on)m++;
  });
  var tot=flat.length+botoes.length,fez=n+m;
  var pct=tot?Math.round(fez/tot*100):0;
  document.getElementById("rdone").textContent=fez+" de "+tot;
  document.getElementById("rsub").textContent=n+" nós · "+m+" tópicos";
  document.getElementById("rpct").textContent=pct+"%";
  document.getElementById("ring").style.setProperty("--deg",(pct*3.6)+"deg");
}
document.getElementById("reset").addEventListener("click",function(){
  if(!confirm("Zerar TODO o progresso (trilha e conteúdo)?"))return;
  doneT={};doneM={};
  localStorage.setItem(KEYT,"{}");localStorage.setItem(KEYM,"{}");
  paint();if(cur>=0)syncMark();
});
/* ================== SCROLLSPY ================== */
function onScroll(){
  var y=window.scrollY+140,c=null,i;
  for(i=0;i<entries.length;i++){ if(!entries[i].sec&&entries[i].el.offsetParent&&entries[i].el.offsetTop<=y) c=entries[i]; }
  entries.forEach(function(e){ if(!e.sec) e.a.classList.toggle("active",e===c); });
  var h=document.body.scrollHeight-window.innerHeight;
  document.getElementById("tp").style.width=(h>0?window.scrollY/h*100:0)+"%";
  document.getElementById("up").classList.toggle("on",window.scrollY>700);
}
var scrollTicking=false;
function onScrollThrottled(){
  if(!scrollTicking){
    window.requestAnimationFrame(function(){
      onScroll();
      scrollTicking=false;
    });
    scrollTicking=true;
  }
}
document.addEventListener("scroll",onScrollThrottled,{passive:true});
document.getElementById("up").addEventListener("click",function(){window.scrollTo({top:0,behavior:"smooth"});});
document.getElementById("top").addEventListener("click",function(){window.scrollTo({top:0,behavior:"smooth"});});
/* ================== BUSCA (nós + tópicos) ================== */
var q=document.getElementById("q");
q.addEventListener("input",function(){
  var v=q.value.trim().toLowerCase(),vis=0;
  document.querySelectorAll(".node").forEach(function(b){
    var it=flat[+b.dataset.i];
    var txt=(it.t+" "+it.x+" "+it.oq+" "+it.ps+" "+it.cf).toLowerCase();
    var hit=v&&txt.indexOf(v)>-1;
    b.classList.toggle("hit",!!hit);
    b.classList.toggle("dim",!!v&&!hit);
    if(hit)vis++;
  });
  document.querySelectorAll(".grp").forEach(function(g){
    if(!v){g.classList.remove("hide");return;}
    g.classList.toggle("hide",!g.querySelector(".node.hit"));
  });
  document.querySelectorAll("article.topic").forEach(function(t){
    var hit=!v||t.textContent.toLowerCase().indexOf(v)>-1;
    t.classList.toggle("hide",!hit);
    var la=nav.querySelector('a[data-k="'+t.id+'"]');
    if(la)la.classList.toggle("hide",!hit);
    if(hit&&v)vis++;
  });
  parts.forEach(function(sec){
    var algum=!v||sec.querySelector("article.topic:not(.hide), .node.hit");
    sec.style.display=algum?"":"none";
    var sa=nav.querySelector('a.sec[href="#'+sec.id+'"]');
    if(sa)sa.classList.toggle("hide",!algum);
  });
  document.getElementById("nores").classList.toggle("on",!!v&&vis===0);
});
/* ================== REALCE DOS BLOCOS DE CÓDIGO ================== */
function hl(el){
  var e=el.textContent.replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;");
  var store=[];
  function keep(cls,txt){store.push('<span class="'+cls+'">'+txt+'</span>');return "§"+(store.length-1)+"§";}
  e=e.replace(/(\/\/[^\n]*|\/\*[\s\S]*?\*\/|--[^\n]*|#[^\n]*)/g,function(m){return keep("c",m);});
  e=e.replace(/("(?:[^"\\\n]|\\.)*"|'(?:[^'\\\n]|\\.)*')/g,function(m){return keep("s",m);});
  e=e.replace(/(@[A-Za-z_]\w*)/g,function(m){return keep("a",m);});
  e=e.replace(/\b(abstract|assert|boolean|break|byte|case|catch|char|class|const|continue|default|do|double|else|enum|extends|final|finally|float|for|if|implements|import|instanceof|int|interface|long|native|new|package|private|protected|public|record|return|sealed|permits|short|static|super|switch|synchronized|this|throw|throws|transient|try|var|void|volatile|while|when|yield|true|false|null|SELECT|FROM|WHERE|AND|OR|INSERT|INTO|VALUES|UPDATE|SET|JOIN|ON|ORDER|BY|LIMIT|BEGIN|COMMIT|ROLLBACK|CREATE|INDEX|EXPLAIN|ANALYZE|FOR)\b/g,'<span class="k">$1</span>');
  e=e.replace(/\b([A-Z][A-Za-z0-9_]*)\b/g,'<span class="t">$1</span>');
  e=e.replace(/(?<!§)\b(\d[\d_]*)\b(?!§)/g,'<span class="n">$1</span>');
  e=e.replace(/§(\d+)§/g,function(_,i){return store[+i];});
  el.innerHTML=e;
}
document.querySelectorAll("section.part pre code").forEach(hl);
paint();onScroll();
/* ================== MODO TESTE (retrieval practice) ================== */
(function(){
 var RK="conceitos-backend-completo-CL-rev-v1";
 var rev={};try{rev=JSON.parse(localStorage.getItem(RK)||"{}");}catch(e){}
 var test=false,revealed=false;
 var P=document.getElementById("panel"),B=document.getElementById("pBody");
 var mB=document.getElementById("mode"),rB=document.getElementById("review");
 var ok=document.getElementById("gOk"),no=document.getElementById("gNo");
 var _open=open;
 open=function(i){_open(i);after(flat[i]);};
 function after(it){
  revealed=false;P.classList.toggle("test",test);P.classList.remove("revealed");
  if(test){
   var g=document.createElement("div");g.className="gate";
   g.innerHTML='<div class="gate-in"><span class="ghint">tente explicar antes de ver</span><h5></h5><em></em><button class="reveal-btn" type="button">revelar resposta &#9656;</button></div>';
   g.querySelector("h5").textContent=it.t;g.querySelector("em").textContent=it.x||"";
   g.querySelector(".reveal-btn").addEventListener("click",reveal);
   B.insertBefore(g,B.firstChild);
  }
  grade();
 }
 function reveal(){revealed=true;P.classList.add("revealed");grade();B.scrollTop=0;}
 function grade(){var s=test&&revealed;ok.hidden=!s;no.hidden=!s;}
 function cid(){return(cur>=0)?flat[cur]._id:null;}
 function save(){localStorage.setItem(RK,JSON.stringify(rev));pr();}
 ok.addEventListener("click",function(){var id=cid();if(id){delete rev[id];save();}go(1);});
 no.addEventListener("click",function(){var id=cid();if(id){rev[id]=1;save();}go(1);});
 mB.addEventListener("click",function(){
  test=!test;mB.textContent=test?"Modo teste ligado":"Modo teste";mB.classList.toggle("on",test);
  if(P.classList.contains("on")&&cur>=0)open(cur);
 });
 rB.addEventListener("click",function(){
  var k=Object.keys(rev);if(!k.length)return;
  if(!test){test=true;mB.textContent="Modo teste ligado";mB.classList.add("on");}
  for(var i=0;i<flat.length;i++){if(rev[flat[i]._id]){open(i);break;}}
 });
 function pr(){
  var n=Object.keys(rev).length;rB.hidden=n===0;rB.textContent="Revisar erros ("+n+")";
  document.querySelectorAll(".node").forEach(function(b){b.classList.toggle("torev",!!rev[flat[+b.dataset.i]._id]);});
 }
 pr();
})();




/* ---------- bloco 2 de 3 ---------- */

(function(){
  if(window.matchMedia&&matchMedia("(prefers-reduced-motion:reduce)").matches)return;
  if(!("IntersectionObserver" in window))return;
  document.documentElement.classList.add("dganim");
  var io=new IntersectionObserver(function(es){es.forEach(function(e){
    if(e.isIntersecting){e.target.classList.add("in");dispara(e.target);io.unobserve(e.target)}
  })},{threshold:.18,rootMargin:"0px 0px -6% 0px"});
  function pt(p,l){var o=p.getPointAtLength(l);return [o.x,o.y]}
  function segs(f){
    var arr=[].slice.call(f.querySelectorAll("svg path.l,svg path.lt,svg path.lb,svg path.lr,svg path.ln"));
    return arr.map(function(p){
      try{
        var t=p.getTotalLength(); if(!t||t<12)return null;
        var b=p.getBBox(); var a=pt(p,0),z=pt(p,t);
        return {p:p,t:t,x:b.x,y:(a[1]+z[1])/2,a:a,z:z};
      }catch(_){return null}
    }).filter(Boolean);
  }
  function faixas(ss){
    var out=[];
    ss.slice().sort(function(a,b){return a.y-b.y}).forEach(function(s){
      for(var i=0;i<out.length;i++){ if(Math.abs(out[i].y-s.y)<34){out[i].itens.push(s);return} }
      out.push({y:s.y,itens:[s]});
    });
    return out.filter(function(g){return g.itens.length>=2})
              .sort(function(a,b){return b.itens.length-a.itens.length}).slice(0,3);
  }
  function traco(itens){
    itens.sort(function(a,b){return a.x-b.x});
    var d="",n=0;
    itens.forEach(function(s){
      var N=Math.max(2,Math.min(14,Math.round(s.t/14)));
      for(var i=0;i<=N;i++){ var q=pt(s.p,s.t*i/N); d+=(n++?"L":"M")+q[0].toFixed(1)+","+q[1].toFixed(1)+" "}
    });
    return n>1?d:null;
  }
  function fio(f){
    if(f.querySelector(".pulse"))return;
    var svg=f.querySelector("svg"); if(!svg)return;
    var ss=segs(f); if(ss.length<2)return;
    var ciclo=ss.some(function(s){return s.a[0]-s.z[0]>80});
    var gs=faixas(ss); if(!gs.length)return;
    var NS="http://www.w3.org/2000/svg";
    gs.forEach(function(g,gi){
      var d=traco(g.itens); if(!d)return;
      var cor=getComputedStyle(g.itens[0].p).stroke;
      if(!cor||cor==="none")cor="currentColor";
      var wrap=document.createElementNS(NS,"g");
      wrap.setAttribute("class","pulse gen");
      wrap.style.setProperty("--pd",(1.15+gi*0.18).toFixed(2)+"s");
      var c=document.createElementNS(NS,"circle");
      c.setAttribute("r","4.2"); c.setAttribute("fill",cor);
      var mo=document.createElementNS(NS,"animateMotion");
      mo.setAttribute("path",d);
      mo.setAttribute("calcMode","linear");
      mo.setAttribute("begin","indefinite");
      var dur = ciclo ? "5.2s" : (2.8 + gi * 0.35).toFixed(2) + "s";
      mo.setAttribute("dur", dur);
      mo.setAttribute("repeatCount", "indefinite");
      var fade = document.createElementNS(NS, "animate");
      fade.setAttribute("attributeName", "opacity");
      fade.setAttribute("begin", "indefinite");
      fade.setAttribute("dur", dur);
      fade.setAttribute("repeatCount", "indefinite");
      fade.setAttribute("values", "0;1;1;0");
      fade.setAttribute("keyTimes", "0;0.12;0.88;1");
      c.appendChild(fade); wrap.__fade = fade;
      c.appendChild(mo); wrap.appendChild(c); svg.appendChild(wrap);
      wrap.__mo=mo;
    });
    f.__fios=[].slice.call(svg.querySelectorAll(".pulse.gen"));
  }
  function dispara(f){
    (f.__fios||[]).forEach(function(w){
      try{ w.__mo&&w.__mo.beginElement(); w.__fade&&w.__fade.beginElement(); w.classList.add("go") }catch(_){}
    });
  }
  function px(n){try{return n.getBBox().x}catch(_){return 0}}
  function prep(f){
    if(f.getAttribute("data-dg"))return;
    f.setAttribute("data-dg","1");
    var ns=[].slice.call(f.querySelectorAll("svg *")).filter(function(n){return n.getBBox});
    ns.forEach(function(n){
      if(n.getTotalLength&&n.tagName!=="text"){try{n.setAttribute("pathLength",100)}catch(_){}}
    });
    ns.map(function(n){return [n,px(n)]})
      .sort(function(a,b){return a[1]-b[1]})
      .forEach(function(p,i){p[0].style.setProperty("--d",(i*0.035).toFixed(3)+"s")});
    try{fio(f)}catch(_){}
    io.observe(f);
  }
  function scan(r){[].slice.call((r||document).querySelectorAll("figure.dg")).forEach(prep)}
  scan(document);
  /* o painel da trilha injeta diagramas depois do carregamento */
  new MutationObserver(function(ms){
    for(var i=0;i<ms.length;i++){
      var a=ms[i].addedNodes;
      for(var j=0;j<a.length;j++){
        var n=a[j];
        if(n.nodeType===1){ if(n.matches&&n.matches("figure.dg")) prep(n); else scan(n); }
      }
    }
  }).observe(document.body,{childList:true,subtree:true});
})();


/* ---------- bloco 3 de 3 ---------- */

// War Room Interactive Simulator
(function(){
  var lab=document.getElementById("warLab");
  if(!lab)return;
  var nodes=[
    document.getElementById("wn1"),
    document.getElementById("wn2"),
    document.getElementById("wn3"),
    document.getElementById("wn4"),
    document.getElementById("wn5")
  ];
  var hud=document.getElementById("warHud");
  var btn1=document.getElementById("btnWarInc1");
  var btn2=document.getElementById("btnWarInc2");
  var btn3=document.getElementById("btnWarInc3");
  var btnReset=document.getElementById("btnWarReset");
  var timer=null;

  function clearState(){
    if(timer)clearTimeout(timer);
    nodes.forEach(function(n){
      if(!n)return;
      n.className="wl-node";
    });
  }

  function setHud(lines){
    if(!hud)return;
    hud.innerHTML=lines.map(function(l){
      return '<div class="wh-l '+(l.cls||"wh-info")+'">'+l.txt+'</div>';
    }).join("");
    hud.scrollTop=hud.scrollHeight;
  }

  function runScenario(steps){
    clearState();
    var idx=0;
    function next(){
      if(idx>0 && steps[idx-1]){
        var prev=steps[idx-1];
        if(nodes[prev.node]){
          nodes[prev.node].classList.remove("active");
          nodes[prev.node].classList.add(prev.status||"ok");
        }
      }
      if(idx<steps.length){
        var cur=steps[idx];
        if(nodes[cur.node]){
          nodes[cur.node].classList.add("active");
        }
        setHud(cur.logs);
        idx++;
        timer=setTimeout(next, cur.delay||800);
      }
    }
    next();
  }

  if(btn1) btn1.addEventListener("click",function(){
    runScenario([
      {node:0, logs:[{cls:"wh-info",txt:"[K8s Pod] orders-api alocado com spec.resources.limits.memory: 1Gi (1024MB)"}], delay:700},
      {node:1, logs:[{cls:"wh-info",txt:"[JVM Launch] Flags: -Xmx768m. Heap sob controle com 420MB em uso (GC G1 normal)."}], delay:750},
      {node:2, status:"warn", logs:[{cls:"wh-warn",txt:"[Off-Heap Leak] WebClient/Netty sob carga aloca 310MB em Direct ByteBuffers + 190MB Metaspace + 85MB Thread Stacks."}], delay:850},
      {node:3, status:"err", logs:[{cls:"wh-err",txt:"☠️ [OOM-KILLER] Memória RSS do processo atinge 1035MB > 1024MB. Linux Kernel envia SIGKILL (9). Pod morre com Exit Code 137 sem Heap Dump!"}], delay:900},
      {node:4, status:"ok", logs:[{cls:"wh-ok",txt:"✅ [Fix War Room] Limitar -XX:MaxDirectMemorySize=256m no Dockerfile e conceder teto de segurança no container (Limit: 1.4Gi) para suportar Off-Heap."}], delay:500}
    ]);
  });

  if(btn2) btn2.addEventListener("click",function(){
    runScenario([
      {node:0, logs:[{cls:"wh-info",txt:"[HTTP Request] POST /checkout aciona método orquestrador anotado com @Transactional."}], delay:700},
      {node:1, logs:[{cls:"wh-info",txt:"[HikariCP] Spring obtém conexão JDBC ativa do pool (1/10 ocupada) antes de qualquer persistência."}], delay:750},
      {node:2, status:"warn", logs:[{cls:"wh-warn",txt:"[I/O Bloqueante] Código chama WebClient para gateway externo de pagamento dentro da transação. Gateway sofre spike e responde em 4.5s."}], delay:850},
      {node:3, status:"err", logs:[{cls:"wh-err",txt:"💥 [Pool Starvation] 10 requisições concorrentes seguram as 10 conexões do pool em espera de rede ociosa. Novas requisições tomam ConnectionTimeoutException!"}], delay:900},
      {node:4, status:"ok", logs:[{cls:"wh-ok",txt:"✅ [Fix War Room] Nunca faça chamadas de rede dentro de @Transactional! Chame o gateway em método sem transação; abra a transação apenas no save() do banco."}], delay:500}
    ]);
  });

  if(btn3) btn3.addEventListener("click",function(){
    runScenario([
      {node:0, logs:[{cls:"wh-info",txt:"[Producer] Serviço publica mensagem na fila 'pedidos.v1' com campo numérico contendo string corrupta."}], delay:700},
      {node:1, logs:[{cls:"wh-info",txt:"[Rabbit Consumer] @RabbitListener consome a mensagem e entrega ao MessageConverter (Jackson ObjectMapper)."}], delay:750},
      {node:2, status:"err", logs:[{cls:"wh-err",txt:"[Deserialization Failure] Jackson lança InvalidFormatException. Falha não recuperada na borda do listener."}], delay:800},
      {node:3, status:"err", logs:[{cls:"wh-err",txt:"⚠️ [Poison Pill Loop] Spring AMQP padrão faz reject com requeue=true. Mensagem volta ao topo da fila instantaneamente: 9.000 requeues/segundo e 100% de CPU!"}], delay:900},
      {node:4, status:"ok", logs:[{cls:"wh-ok",txt:"✅ [Fix War Room] Configurar defaultRequeueRejected=false e plugar DeadLetterExchangeRecoverer para desviar erros fatais para 'pedidos.dlq' com alerta."}], delay:500}
    ]);
  });

  if(btnReset) btnReset.addEventListener("click",function(){
    clearState();
    setHud([{cls:"wh-info",txt:"[War Room Aberta] Selecione um incidente para iniciar a telemetria em tempo real..."}]);
  });
})();
