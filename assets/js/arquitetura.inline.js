/* Extraido de trilhas/arquitetura.html para tirar o JS do caminho critico de renderizacao.
 * Carregado com <script defer>, entao roda depois do HTML ser analisado,
 * na mesma ordem em que os blocos apareciam no documento.
 * Gerado em 2026-10-09. Nao editar: edite o HTML de origem. */

/* ---------- bloco 1 de 4 ---------- */

function W(h,inner){return '<figure class="dg"><svg viewBox="0 0 340 '+h+'" xmlns="http://www.w3.org/2000/svg">'+inner+'</svg></figure>';}
var DG={
 anat:W(150,'<rect x="4" y="14" width="52" height="26" rx="6" class="sf"/><text x="30" y="31" class="bs">usuário</text><path d="M56,27 L70,27" class="ln"/><path d="M70,27 L65,24 L65,30 Z" class="hd"/><rect x="72" y="14" width="46" height="26" rx="6" class="sf"/><text x="95" y="31" class="bs">DNS</text><path d="M118,27 L132,27" class="ln"/><path d="M132,27 L127,24 L127,30 Z" class="hd"/><rect x="134" y="14" width="56" height="26" rx="6" class="sf"/><text x="162" y="31" class="bs">LB/GW</text><path d="M190,27 L204,27" class="ln"/><path d="M204,27 L199,24 L199,30 Z" class="hd"/><rect x="206" y="8" width="128" height="38" rx="7" class="sf"/><text x="270" y="24" class="bt">apps (stateless)</text><text x="270" y="38" class="bs">réplicas atrás do LB</text><path d="M240,46 L120,72 M270,46 L270,72 M300,46 L318,72" class="ln dash"/><rect x="70" y="72" width="90" height="28" rx="6" class="bx"/><text x="115" y="90" class="bs">banco (verdade)</text><rect x="228" y="72" width="80" height="28" rx="6" class="bx"/><text x="268" y="90" class="bs">cache</text><rect x="170" y="72" width="50" height="28" rx="6" class="bx"/><text x="195" y="90" class="bs">fila</text><path d="M195,100 L195,114" class="ln dash"/><rect x="150" y="114" width="90" height="26" rx="6" class="bx"/><text x="195" y="131" class="bs">workers/jobs</text><text x="60" y="130" class="bs">borda → app →</text><text x="60" y="142" class="bs">estado → bastidores</text>'),
 sync:W(110,'<text x="85" y="16" class="bs">SÍNCRONO (espera)</text><rect x="8" y="24" width="60" height="24" rx="6" class="sf"/><text x="38" y="40" class="bs">A</text><path d="M68,36 L120,36" class="ln"/><path d="M120,36 L114,33 L114,39 Z" class="hd"/><rect x="122" y="24" width="60" height="24" rx="6" class="sf"/><text x="152" y="40" class="bs">B</text><path d="M120,44 L70,44" class="ln dash"/><text x="95" y="58" class="bs">A trava até B responder</text><text x="255" y="16" class="bs">ASSÍNCRONO (segue)</text><rect x="200" y="24" width="50" height="24" rx="6" class="sf"/><text x="225" y="40" class="bs">A</text><path d="M250,36 L272,36" class="ln"/><path d="M272,36 L266,33 L266,39 Z" class="hd"/><rect x="274" y="24" width="26" height="24" rx="5" class="bx"/><text x="287" y="40" class="bs">fila</text><path d="M300,36 L316,36" class="ln dash"/><rect x="276" y="66" width="56" height="24" rx="6" class="sf"/><text x="304" y="82" class="bs">B (depois)</text><path d="M287,48 L300,66" class="ln dash"/><text x="230" y="82" class="bs">A não espera;</text><text x="230" y="94" class="bs">B consome no ritmo dele</text>'),
 saga:W(120,'<rect x="6" y="20" width="70" height="26" rx="6" class="sf"/><text x="41" y="37" class="bs">1. reserva</text><path d="M76,33 L92,33" class="ln"/><path d="M92,33 L87,30 L87,36 Z" class="hd"/><rect x="94" y="20" width="70" height="26" rx="6" class="sf"/><text x="129" y="37" class="bs">2. cobra</text><path d="M164,33 L180,33" class="ln"/><path d="M180,33 L175,30 L175,36 Z" class="hd"/><rect x="182" y="20" width="70" height="26" rx="6" class="bx" style="stroke:var(--red)"/><text x="217" y="37" class="bs" style="fill:var(--red)">3. falhou!</text><path d="M217,46 L217,66" class="ln dash" style="stroke:var(--red)"/><rect x="150" y="66" width="120" height="26" rx="6" class="sf" style="stroke:var(--red)"/><text x="210" y="83" class="bs" style="fill:var(--red)">compensa: estorna 2</text><path d="M150,79 L60,79" class="ln dash" style="stroke:var(--red)"/><path d="M60,79 L66,76 L66,82 Z" class="hd" style="fill:var(--red)"/><rect x="6" y="66" width="90" height="26" rx="6" class="sf" style="stroke:var(--red)"/><text x="51" y="83" class="bs" style="fill:var(--red)">desfaz 1</text><text x="170" y="112" class="bs">sem transação global: cada passo tem sua compensação</text>'),
 cb:W(96,'<circle cx="52" cy="46" r="28" class="sf" style="stroke:var(--green)"/><text x="52" y="43" class="bt" style="fill:var(--green)">CLOSED</text><text x="52" y="56" class="bs">passa tudo</text><path d="M82,36 L142,26" class="ln"/><path d="M142,26 L136,24 L137,30 Z" class="hd"/><text x="112" y="20" class="bs">muitas falhas</text><circle cx="172" cy="46" r="28" class="sf" style="stroke:var(--red)"/><text x="172" y="43" class="bt" style="fill:var(--red)">OPEN</text><text x="172" y="56" class="bs">falha rápido</text><path d="M202,36 L262,26" class="ln"/><path d="M262,26 L256,24 L257,30 Z" class="hd"/><text x="232" y="20" class="bs">após espera</text><circle cx="292" cy="46" r="28" class="sf" style="stroke:var(--yellow)"/><text x="292" y="43" class="bt" style="fill:var(--yellow)">HALF</text><text x="292" y="56" class="bs">testa 1</text><path d="M276,70 C200,92 90,88 62,72" class="ln dash" style="stroke:var(--green)"/><path d="M62,72 L69,74 L67,67 Z" class="hd" style="fill:var(--green)"/>'),
 o11y:W(100,'<rect x="10" y="24" width="96" height="50" rx="8" class="sf"/><text x="58" y="44" class="bt">MÉTRICAS</text><text x="58" y="60" class="bs">o que está</text><text x="58" y="70" class="bs">acontecendo</text><rect x="122" y="24" width="96" height="50" rx="8" class="sf"/><text x="170" y="44" class="bt">LOGS</text><text x="170" y="60" class="bs">o que aconteceu</text><text x="170" y="70" class="bs">em detalhe</text><rect x="234" y="24" width="96" height="50" rx="8" class="sf"/><text x="282" y="44" class="bt">TRACES</text><text x="282" y="60" class="bs">por onde a</text><text x="282" y="70" class="bs">requisição passou</text><text x="170" y="92" class="bs">métrica avisa → trace localiza → log explica</text>'),
 slo:W(96,'<rect x="10" y="30" width="240" height="26" rx="6" class="sf" style="stroke:var(--green)"/><text x="130" y="47" class="bs" style="fill:var(--green)">SLO: 99,9% das reqs < 300ms no mês</text><rect x="260" y="30" width="70" height="26" rx="6" class="bx" style="stroke:var(--red)"/><text x="295" y="47" class="bs" style="fill:var(--red)">0,1% budget</text><text x="170" y="76" class="bs">error budget = quanto pode falhar sem quebrar a promessa</text><text x="170" y="88" class="bs">budget acabando? congela feature, prioriza estabilidade</text>'),
 ladder:W(120,'<rect x="8" y="80" width="70" height="26" rx="6" class="sf"/><text x="43" y="97" class="bs">Sênior</text><rect x="94" y="54" width="70" height="26" rx="6" class="sf"/><text x="129" y="71" class="bs">Staff</text><rect x="180" y="28" width="76 " height="26" rx="6" class="sf"/><text x="218" y="45" class="bs">Principal</text><path d="M78,88 L94,70 M164,62 L180,44" class="ln dash"/><text x="43" y="116" class="bs">um time</text><text x="129" y="90" class="bs">vários times</text><text x="218" y="64" class="bs">a organização</text><text x="290" y="45" class="bs">escopo e</text><text x="290" y="57" class="bs">alavancagem</text><text x="290" y="69" class="bs">crescem</text>'),
 tshape:W(110,'<rect x="30" y="20" width="280" height="22" rx="5" class="sf"/><text x="170" y="35" class="bs">largura: sabe avaliar TUDO (rede, dados, infra, front…)</text><rect x="140" y="42" width="60" height="56" rx="5" class="sf" style="stroke:var(--green)"/><text x="170" y="66" class="bs" style="fill:var(--green)">fundo em</text><text x="170" y="78" class="bs" style="fill:var(--green)">1-2 áreas</text><text x="70" y="70" class="bs">o arquiteto é</text><text x="70" y="82" class="bs">em forma de T</text><text x="272" y="70" class="bs">profundo o bastante</text><text x="272" y="82" class="bs">para decidir</text>'),
 c4:W(120,'<rect x="10" y="20" width="76" height="26" rx="6" class="sf"/><text x="48" y="37" class="bs">1. Contexto</text><path d="M86,33 L100,33" class="ln"/><path d="M100,33 L95,30 L95,36 Z" class="hd"/><rect x="102" y="20" width="80" height="26" rx="6" class="sf"/><text x="142" y="37" class="bs">2. Contêiner</text><path d="M182,33 L196,33" class="ln"/><path d="M196,33 L191,30 L191,36 Z" class="hd"/><rect x="198" y="20" width="86" height="26" rx="6" class="sf"/><text x="241" y="37" class="bs">3. Componente</text><path d="M284,33 L298,33" class="ln"/><path d="M298,33 L293,30 L293,36 Z" class="hd"/><rect x="300" y="20" width="34" height="26" rx="6" class="bx"/><text x="317" y="37" class="bs">4.</text><text x="48" y="62" class="bs">sistema e</text><text x="48" y="74" class="bs">vizinhos</text><text x="142" y="62" class="bs">apps, bancos,</text><text x="142" y="74" class="bs">filas</text><text x="241" y="62" class="bs">módulos de</text><text x="241" y="74" class="bs">um contêiner</text><text x="317" y="62" class="bs">código</text><text x="170" y="104" class="bs">zoom progressivo: cada nível para uma audiência</text>'),
 msg:W(104,'<rect x="8" y="20" width="90" height="26" rx="6" class="sf"/><text x="53" y="37" class="bs">mesma ideia</text><path d="M53,46 L53,60" class="ln"/><path d="M53,60 L50,54 L56,54 Z" class="hd"/><rect x="8" y="60" width="90" height="34" rx="6" class="bx"/><text x="53" y="74" class="bs">p/ dev: detalhes</text><text x="53" y="86" class="bs">técnicos, trade-off</text><rect x="122" y="60" width="96" height="34" rx="6" class="bx"/><text x="170" y="74" class="bs">p/ gestor: prazo,</text><text x="170" y="86" class="bs">risco, custo</text><rect x="242" y="60" width="90" height="34" rx="6" class="bx"/><text x="287" y="74" class="bs">p/ negócio:</text><text x="287" y="86" class="bs">impacto no cliente</text><path d="M98,33 L170,60 M98,33 L287,60" class="ln dash"/>'),
 outbox:W(110,'<rect x="8" y="26" width="110" height="52" rx="8" class="sf"/><text x="63" y="44" class="bt">transação local</text><text x="63" y="58" class="bs">1. salva pedido</text><text x="63" y="70" class="bs">2. grava na outbox</text><path d="M118,52 L146,52" class="ln"/><path d="M146,52 L140,49 L140,55 Z" class="hd"/><rect x="148" y="38" width="80" height="28" rx="6" class="bx"/><text x="188" y="56" class="bs">relay lê outbox</text><path d="M228,52 L256,52" class="ln"/><path d="M256,52 L250,49 L250,55 Z" class="hd"/><rect x="258" y="38" width="74" height="28" rx="6" class="sf"/><text x="295" y="56" class="bs">publica na fila</text><text x="170" y="98" class="bs">banco e evento nunca divergem: ou salva os dois, ou nenhum</text>')
};

var T=[
{g:"01",n:"A visão do arquiteto",s:"o que muda na cabeça — antes de qualquer tecnologia",c:"var(--arc)",cs:"var(--arc-soft)",items:[
 {t:"O que um arquiteto faz",x:"o papel",oq:"Quem cuida das decisões que saem caro mudar depois: como dividir o sistema, qual banco usar, como as partes conversam.",ps:"Um nome ruim se troca em minutos. Uma divisão errada entre serviços leva meses para desfazer.",cf:"Diante de cada escolha, pergunte quanto custaria voltar atrás. Se for barato, o time decide e segue. Se for caro, estude, compare e escreva o motivo.",ex:"Decisões de arquiteto: dividir ou não em serviços; síncrono ou fila;\nqual banco; contrato entre times; SLO.\nNÃO é decisão de arquiteto: nome de variável, lib de utilitário."},
 {t:"Tudo é trade-off",x:"1ª lei",oq:"Toda escolha ganha uma coisa e perde outra.",ps:"Quem não sabe o que perdeu vai descobrir em produção.",cf:"Para cada opção, escreva o que ela piora. Se não achou nada, ainda não entendeu bem a opção.",ex:"Microservices: +deploy independente, +escala por parte\n                -rede, -consistência, -operação\nMonólito:     +simples, +transação fácil\n                -escala em bloco, -times se atropelam"},
 {t:"O porquê > o como",x:"2ª lei",oq:"O motivo de uma decisão vale mais que o passo a passo.",ps:"As ferramentas mudam, e o motivo ajuda a escolher a próxima.",cf:"Ao estudar algo, responda três perguntas: que problema isso resolve, como se fazia antes e o que fica pior.",ex:"'Por que existe fila?' → desacoplar no tempo, absorver pico.\nSabendo isso, você avalia Kafka, SQS ou RabbitMQ em minutos —\nsão respostas diferentes ao MESMO porquê."},
 {t:"T-shaped: largura × profundidade",x:"o formato",oq:"Saber um pouco de muitos assuntos e muito de um ou dois.",ps:"Você precisa conversar com quem cuida do banco, da tela e da rede.",cf:"De cada assunto, saiba o que ele resolve e onde ele falha. No seu, vá até entender como funciona por dentro.",ex:"Profundo: backend Java + dados (sua base).\nLargo: sabe o que é um CDN, quando usar fila, por que\nCORS existe, o custo de um JOIN — o suficiente p/ decidir.",dg:"tshape"},
 {t:"Pensamento sistêmico",x:"2ª ordem",oq:"Pensar no que acontece depois da mudança, nas partes que ninguém olhou.",ps:"Muitos problemas nascem assim: a nova tentativa que derruba de vez o serviço que já estava lento.",cf:"Pergunte: e se vier dez vezes mais gente? E se o parceiro cair? E se o mesmo pedido chegar duas vezes?",ex:"Mudança: 'adicionar retry nas chamadas'.\n2ª ordem: com 3 retries, o serviço degradado recebe até 4x chamadas\n→ derruba de vez. Por isso retry exige backoff + circuit breaker."},
 {t:"Requisitos não-funcionais",x:"os -ilities",oq:"O quanto o sistema precisa ser rápido, seguro, estável e fácil de mudar.",ps:"Dois sistemas que fazem a mesma coisa podem precisar de desenhos bem diferentes.",cf:"Troque palavras por números. \"Rápido\" vira \"99% das respostas em até 300 ms\". \"Sempre no ar\" vira \"até 43 minutos parado por mês\".",ex:"Mesma funcionalidade, arquiteturas diferentes:\n- e-commerce local (100 users): monólito + Postgres\n- Black Friday nacional: cache, filas, réplicas, autoscaling\nO que mudou? Só os -ilities."},
 {t:"Contexto > dogma",x:"maturidade",oq:"O que serve para uma empresa pode não servir para a sua.",ps:"Copiar o desenho de uma empresa gigante com cinco pessoas no time só traz trabalho.",cf:"Pergunte qual problema eles tinham e se você tem o mesmo. Se não tem, fique com a versão mais simples.",ex:"'Kafka porque a Netflix usa' ✗\n'Fila simples (SQS) porque nosso pico é 10x e\n perder mensagem é inaceitável' ✓ — dor real, ferramenta mínima."},
 {t:"Simplicidade deliberada",x:"Ockham",oq:"A solução mais simples que atende é a certa.",ps:"Cada peça a mais é uma coisa para cuidar e que pode quebrar.",cf:"Comece com um sistema e um banco. Acrescente uma fila, um cache ou outro serviço quando um problema medido pedir.",ex:"Checklist antes de adicionar uma peça:\n1. que dor MEDIDA ela resolve?\n2. o que ela quebra/complica?\n3. dá pra resolver com o que já temos?\nSem resposta pra 1 → não entra."}
]},
{g:"02",n:"O padrão que se repete",s:"a anatomia de (quase) todo sistema — e como se achar em projeto novo",c:"var(--teal)",cs:"var(--teal-soft)",items:[
 {t:"A anatomia universal",x:"o mapa",oq:"Quase todo sistema tem quatro partes: a entrada, a aplicação, os dados e as tarefas de fundo.",ps:"Quem conhece essas partes se orienta em qualquer projeto.",cf:"Ao chegar em um sistema novo, desenhe as quatro e coloque cada peça no lugar. O que não couber é o que você deve perguntar.",ex:"Borda:      Route53 → ALB → API Gateway\nAplicação:  serviços/monólito (réplicas)\nEstado:     Postgres + Redis + SQS + S3\nBastidores: workers, crons, pipelines",dg:"anat"},
 {t:"A borda: por onde tudo entra",x:"camada 1",oq:"O caminho antes da aplicação: o nome do site, o balanceador e o gateway.",ps:"Quando \"o site caiu\", o problema pode estar aqui.",cf:"Saiba responder: quem cuida do certificado? Como o balanceador percebe que uma cópia caiu? Existe limite de requisições?",ex:"Perguntas de chegada:\n- 'cai onde primeiro?' (LB? gateway? CDN?)\n- 'o que barra request inválido?'\n- '503 vem de onde?' (quase sempre: LB sem alvo saudável)"},
 {t:"A aplicação: stateless",x:"camada 2",oq:"A aplicação não guarda nada dela mesma entre uma requisição e outra.",ps:"Qualquer cópia atende qualquer pessoa, e você pode ligar ou desligar cópias.",cf:"A sessão vai para o Redis ou para um token, e os arquivos vão para um armazenamento próprio. Se desligar uma cópia causa problema, há algo guardado nela.",ex:"Teste mental: 'posso derrubar qualquer instância agora?'\nSe a resposta for 'não, aquela tem X na memória' —\nachou o problema de arquitetura."},
 {t:"O estado: cada dado no seu lugar",x:"camada 3",oq:"Cada tipo de dado tem o seu lugar: banco, cache, fila ou arquivos.",ps:"Um arquivo de vídeo dentro do banco deixa tudo lento.",cf:"Precisa de garantia? Banco. É lido o tempo todo e dá para recalcular? Cache. É trabalho para depois? Fila. É arquivo? Armazenamento, com o endereço no banco.",ex:"Cheiros de dado no lugar errado:\n- BLOB gigante no Postgres (vai p/ S3)\n- 'verdade' só no Redis (some no restart)\n- job pesado dentro do request (vai p/ fila)"},
 {t:"Os bastidores: workers & jobs",x:"camada 4",oq:"O que roda sem ninguém pedir: tarefas agendadas e consumidores de fila.",ps:"Se uma delas para, ninguém reclama na hora, e o problema cresce.",cf:"Faça a lista. Para cada uma, saiba o que acontece se rodar duas vezes e quem é avisado se ela falhar.",ex:"Perguntas de chegada:\n- 'que crons existem e onde estão agendados?'\n- 'se este worker morrer 1h, qual o impacto?'\n- 'este job pode rodar em duas instâncias ao mesmo tempo?'"},
 {t:"Roteiro de chegada num projeto",x:"o método",oq:"Uma sequência para entender um sistema que você nunca viu.",ps:"Você se orienta em dias, em vez de meses.",cf:"Desenhe as quatro partes. Siga uma requisição do começo ao fim. Descubra quem é o dono de cada dado. Pergunte a quem opera o que mais quebra.",ex:"Semana 1 em projeto novo:\nDia 1-2: anatomia + rodar local\nDia 3: seguir 1 request no código e nos logs\nDia 4: mapa de dados e integrações\nDia 5: incidentes recentes + dívidas conhecidas"},
 {t:"Seguir uma requisição",x:"a técnica",oq:"Escolher uma ação, como criar um pedido, e acompanhar por onde ela passa.",ps:"Mostra como o sistema funciona de verdade, não como está no desenho.",cf:"Vá pelo código e pelos logs. A cada passo, anote quem chamou, o que foi gravado e o que ficou para depois.",ex:"POST /pedidos\n→ gateway (auth) → PedidoController → PedidoService\n→ INSERT pedido → outbox → fila 'pedido-criado'\n→ worker: e-mail + estoque + faturamento"},
 {t:"Mapa de dependências",x:"quem chama quem",oq:"Um desenho de quem chama quem.",ps:"Mostra o que cai junto quando uma parte cai.",cf:"Marque as chamadas que esperam resposta, porque são elas que espalham a falha. Para cada uma, veja se há tempo limite e o que fazer sem resposta.",ex:"pedido → (sync) pagamento   ← ponto crítico!\npedido → (async) e-mail      ← tolera atraso\npedido → (sync) estoque      ← precisa mesmo ser sync?"}
]},
{g:"03",n:"Domínio & regra de negócio",s:"o que você tem que entender do negócio — e como aprender rápido",c:"var(--green)",cs:"var(--green-soft)",items:[
 {t:"Por que o domínio manda",x:"fundamento",oq:"O sistema se divide pelas áreas do negócio, não pela tecnologia.",ps:"Assim, uma mudança em pagamentos fica só em pagamentos.",cf:"Antes de desenhar, pergunte quais são as áreas, quem decide em cada uma e o que costuma mudar junto.",ex:"Pergunta-teste para uma fronteira:\n'uma mudança típica de negócio toca quantos serviços?'\n1 = fronteira boa. 4 = fronteira errada (foi cortada\npela técnica, não pelo domínio)."},
 {t:"Linguagem ubíqua",x:"vocabulário",oq:"Usar no código as mesmas palavras que as pessoas do negócio usam.",ps:"Evita que cada um entenda uma coisa.",cf:"Se todos dizem \"fatura\", a classe se chama Fatura. Se \"cliente\" quer dizer duas coisas, são duas classes.",ex:"Sinal de problema: a reunião fala 'apólice'\ne o código tem 'contract', 'policy' e 'agreement'\npara a mesma coisa. Padronize ou sofra."},
 {t:"Bounded contexts",x:"fronteiras",oq:"A área em que uma palavra tem um significado só.",ps:"Ajuda a decidir onde dividir o sistema.",cf:"No catálogo, produto tem foto e descrição. No estoque, tem quantidade e lote. São dois modelos, e cada área fica com o seu.",ex:"Cliente no faturamento: CNPJ, condição de pagamento.\nCliente no suporte: histórico de tickets, humor.\nMesma pessoa, modelos diferentes → contextos diferentes."},
 {t:"Invariantes",x:"o que nunca pode",oq:"Regras que não podem ser quebradas nunca, como vender o mesmo assento duas vezes.",ps:"Mostram onde você precisa de mais garantia.",cf:"Pergunte quanto custa quebrar cada uma. Se custa caro, confira e grave na mesma transação. Se custa pouco, dá para corrigir depois.",ex:"'Assento único por passageiro' → invariante forte:\nlock/transação na reserva.\n'Contador de visualizações exato' → relaxa:\neventual está ótimo, ninguém morre."},
 {t:"Eventos de domínio",x:"fatos",oq:"Fatos do negócio que já aconteceram, como PedidoPago.",ps:"Outras áreas reagem sem que o pedido precise conhecê-las.",cf:"Dê nomes no passado. Uma boa forma de descobrir é juntar o time e colocar os fatos em ordem, um por papel.",ex:"Fluxo por eventos:\nPedidoCriado → PagamentoAprovado → EstoqueReservado\n→ PedidoFaturado → PedidoEnviado\nCada seta: quem precisa saber? sync ou async?"},
 {t:"Core, supporting, generic",x:"onde investir",oq:"Três tipos de área: a que faz o cliente escolher você, a de apoio e a comum a toda empresa.",ps:"Mostra onde gastar mais cuidado.",cf:"Capriche na primeira. A de apoio pode ser simples. A comum, como login e envio de e-mail, compre pronta.",ex:"Fintech de crédito:\ncore: motor de análise de risco (construir, caprichar)\nsupporting: gestão de contratos (simples e correto)\ngeneric: login, e-mails, assinatura digital (comprar)"},
 {t:"Como aprender um domínio novo",x:"o método",oq:"Um roteiro para aprender uma área que você não conhece.",ps:"Você vai trocar de assunto muitas vezes na carreira.",cf:"Siga o dinheiro. Acompanhe a vida do item principal. Junte os casos estranhos, como cancelar depois de pagar. Depois, desenhe e peça para alguém da área corrigir.",ex:"Perguntas de ouro para o especialista:\n- 'me conta o caso mais cabeludo do mês'\n- 'o que o sistema anterior fazia de errado?'\n- 'o que dá multa se errarmos?'\nAs exceções ensinam mais que o fluxo feliz."}
]},
{g:"04",n:"Comunicação entre sistemas",s:"contratos, sincronia e as decisões que definem o acoplamento",c:"var(--blue)",cs:"var(--blue-soft)",items:[
 {t:"Síncrono vs assíncrono",x:"a decisão nº 1",oq:"Chamar e esperar a resposta, ou deixar um aviso e seguir.",ps:"Se você espera e o outro cai, você cai junto.",cf:"Precisa da resposta para continuar, como o preço? Espere. É só um aviso, como \"mande o e-mail\"? Use uma fila.",ex:"checkout → (sync) gateway de pagamento (preciso do OK)\ncheckout → (async) e-mail, estoque, analytics\n(podem acontecer segundos depois sem drama)",dg:"sync"},
 {t:"Contratos & versionamento",x:"a promessa",oq:"O combinado entre dois sistemas: campos, tipos e respostas.",ps:"Quebrar o combinado para o trabalho de outro time.",cf:"Acrescentar um campo opcional pode. Tirar ou renomear pede uma versão nova, com as duas funcionando até todos mudarem.",ex:"Seguro:  adicionar 'desconto' opcional\nQuebra:  renomear 'valor' → 'amount'\nProcesso: v2 no ar → consumidores migram → v1 morre\n(com métricas de quem ainda usa v1)"},
 {t:"REST · gRPC · eventos",x:"quando cada",oq:"Três jeitos de sistemas conversarem.",ps:"Cada um combina com uma situação.",cf:"REST para navegador e parceiros, porque todos conhecem. gRPC entre serviços internos com muito tráfego. Eventos quando vários querem saber do mesmo fato.",ex:"app mobile → REST (API pública)\npedidos → estoque: gRPC (interno, rápido)\n'PedidoPago' → tópico (faturamento, e-mail,\nanalytics consomem sem o pedidos saber)"},
 {t:"Filas & pub/sub",x:"desacoplar",oq:"Na fila, cada mensagem vai para um só. No tópico, todos os inscritos recebem.",ps:"Guardam o trabalho quando chega mais do que você dá conta.",cf:"Use fila para dividir trabalho e tópico para avisar. Nos dois, a mensagem pode chegar repetida, e alguém precisa ver quando a fila cresce.",ex:"fila 'gerar-nota': 5 workers dividem o trabalho\ntópico 'pedido-pago': e-mail, estoque e analytics\nrecebem cada um a sua cópia"},
 {t:"Idempotência",x:"obrigatória",oq:"Fazer duas vezes dá o mesmo resultado que fazer uma.",ps:"A rede falha, o sistema tenta de novo e o cliente não pode pagar duas vezes.",cf:"Quem pede manda um código único. Você grava esse código e, se ele chegar de novo, devolve o resultado que já tinha.",ex:"POST /cobrancas\nIdempotency-Key: 7f3a-...\n1ª vez: cobra e guarda o resultado sob a chave\n2ª vez (retry): devolve o MESMO resultado, não cobra"},
 {t:"Outbox & entrega garantida",x:"consistência",oq:"Um jeito de o pedido e o aviso sobre ele sempre andarem juntos.",ps:"Evita um pedido gravado sem que ninguém fique sabendo.",cf:"Grave o aviso em uma tabela, na mesma transação do pedido. Outra tarefa lê essa tabela e envia.",ex:"BEGIN;\n  INSERT INTO pedido ...;\n  INSERT INTO outbox (evento_json) ...;\nCOMMIT;\n-- relay: SELECT da outbox → publica → marca enviado",dg:"outbox"},
 {t:"Acoplamento temporal",x:"conceito",oq:"A só funciona se B estiver no ar naquele instante.",ps:"Três serviços em sequência, cada um com 99,9%, dão cerca de 99,7%.",cf:"Conte quantas esperas existem no caminho mais importante. Troque por fila o que puder e responda \"recebido, estou processando\".",ex:"checkout → pagamento → antifraude → banco emissor\n4 saltos sync: a latência é a SOMA, a falha é o PRODUTO.\nAntifraude pode ser async? Já melhora tudo."},
 {t:"API Gateway & BFF",x:"a porta",oq:"O gateway é a porta única de entrada. O BFF é uma API feita para um tipo de tela.",ps:"O celular faz uma chamada em vez de quatro.",cf:"O gateway cuida de login e limites, sem regra de negócio. O BFF junta as respostas dos serviços e entrega só o que a tela usa.",ex:"mobile → BFF mobile → (pedidos, cliente, promo)\nweb    → BFF web    → (os mesmos, com shape diferente)\ngateway na frente de todos: auth + rate limit"},
 {t:"Anti-corruption layer",x:"proteção",oq:"Uma camada que traduz o sistema dos outros para as suas palavras.",ps:"Os nomes estranhos do sistema antigo não se espalham pelo seu código.",cf:"Só ela conhece o campo CD_CLI_TP2. O resto do seu código vê clienteVip.",ex:"legado: { CD_CLI: 91, TP_SIT: 'A2' }\nACL traduz → Cliente(id=91, situacao=ATIVO)\nSe o legado mudar, só a ACL muda."},
 {t:"OpenAPI e AsyncAPI",x:"contrato antes do código",oq:"Um arquivo que descreve a API ou as mensagens antes de o código existir.",ps:"Os dois times trabalham ao mesmo tempo.",cf:"Do arquivo saem documentação, código e um servidor de mentira para testar. Compare as versões a cada mudança para pegar uma quebra cedo."},
 {t:"Testes de contrato",x:"quebra detectada no CI",oq:"Um teste que confere só o combinado entre dois serviços.",ps:"Você descobre a quebra antes de publicar, sem subir os dois.",cf:"Quem usa a API escreve o que espera. Quem fornece roda isso nos próprios testes. Confira formatos, não valores exatos."}
]},
{g:"05",n:"Dados & consistência",s:"onde mora a verdade — e o preço de distribuí-la",c:"var(--orange)",cs:"var(--orange-soft)",items:[
 {t:"Fonte da verdade",x:"princípio",oq:"Cada dado tem um dono só.",ps:"Se dois lugares mandam no mesmo dado, um dia eles discordam.",cf:"Anote quem pode alterar cada dado. Os outros guardam no máximo uma cópia e sabem que ela pode estar atrasada.",ex:"preço: dono = catálogo. O checkout LÊ (e tolera\n30s de atraso via cache). Se o checkout também\nescrevesse preço → conflito garantido."},
 {t:"Consistência forte vs eventual",x:"o dial",oq:"Todos veem o valor novo na hora, ou depois de um tempinho.",ps:"A garantia imediata custa velocidade, e nem todo dado precisa dela.",cf:"Saldo e estoque precisam. Curtidas e recomendações podem atrasar. Decida para cada dado, não para o sistema inteiro.",ex:"forte:    débito em conta, reserva de assento\neventual: likes, visualizações, catálogo replicado\nhíbrido:  pedido forte no serviço dono; réplica\n          eventual nos outros"},
 {t:"Transações distribuídas",x:"por que evitar",oq:"Uma transação só, cobrindo vários bancos.",ps:"Um participante lento trava todos os outros.",cf:"Evite. Deixe o que precisa mudar junto no mesmo serviço, ou divida em passos que podem ser desfeitos.",ex:"'Preciso de transação entre pedido e estoque'\n→ pergunta certa: a fronteira está certa?\n→ ou: dá pra reservar estoque com compensação\n   se o pagamento falhar? (saga)"},
 {t:"Saga",x:"padrão",oq:"Uma operação longa feita em passos, e cada passo sabe se desfazer.",ps:"Reservar, cobrar e enviar passam por três serviços.",cf:"Se a cobrança falha, você solta a reserva. Com poucos passos, cada serviço reage ao anterior. Com muitos, um coordenador deixa mais claro.",ex:"reservar estoque → cobrar → emitir nota\ncobrar recusado → compensa: libera estoque\n(cada passo idempotente + compensação idempotente)",dg:"saga"},
 {t:"CQRS & read models",x:"leitura ≠ escrita",oq:"Um modelo para gravar e outro para ler.",ps:"Uma tela que junta oito tabelas pode ler uma só, já pronta.",cf:"Quando algo muda, um aviso atualiza a tabela de leitura. Ela fica um pouco atrasada, e a tela precisa aceitar isso.",ex:"escrita: INSERT pedido (3ª forma normal, invariantes)\nprojeção: tabela 'pedidos_dashboard' já com nome do\ncliente, total e status — a tela só faz SELECT *"},
 {t:"Cache: onde e como invalidar",x:"velocidade",oq:"Uma cópia rápida de um dado que custa caro buscar.",ps:"Menos trabalho para o banco e resposta mais rápida.",cf:"Procure no cache. Se não estiver, busque no banco e guarde com prazo. Varie um pouco os prazos, para não vencerem todos juntos.",ex:"produto: TTL 60s (tolera atraso)\npreço em promoção: invalidação ativa no update + TTL curto\nsaldo: NUNCA cacheia (invariante forte)"},
 {t:"Sharding & particionamento",x:"escala",oq:"Dividir os dados entre vários bancos.",ps:"Para quando um banco só não dá conta.",cf:"Antes, tente índice, cache e cópias de leitura. Se precisar mesmo, escolha a divisão pela pergunta mais comum, como \"os pedidos deste cliente\".",ex:"chave por user_id: 'minhas ordens' cai num shard só ✓\nrelatório global: varre todos os shards ✗ (mande\npara o analítico, não pro transacional)"},
 {t:"Dados entre serviços",x:"duplicar ou pedir",oq:"Um serviço precisa de um dado que é de outro.",ps:"Buscar toda vez cria espera. Copiar cria atraso.",cf:"Muda pouco e é muito lido? Guarde uma cópia e atualize por eventos. Muda toda hora ou é raro? Busque. O dono continua sendo um só.",ex:"faturamento guarda cópia de nome/CNPJ do cliente\n(atualizada por evento ClienteAtualizado).\nSe A cair, faturamento segue faturando."},
 {t:"Multi-tenancy",x:"silo, bridge e pool",oq:"Um sistema só atende várias empresas, sem misturar os dados.",ps:"Custa bem menos do que uma instalação para cada.",cf:"A empresa vem do login, nunca do que a pessoa digitou. O banco também filtra por ela. Inclua a empresa na chave do cache."}
]},
{g:"06",n:"Segurança",s:"pensar como quem ataca, projetar como quem defende",c:"var(--red)",cs:"var(--red-soft)",items:[
 {t:"Mentalidade & superfície",x:"fundamento",oq:"Pensar que cada camada pode ser invadida.",ps:"O estrago fica menor quando acontece.",cf:"Feche o que não precisa estar aberto. Dê a cada parte só a permissão de que ela precisa. Pergunte: se invadirem isto, aonde chegam?",ex:"banco NUNCA exposto à internet (só a app alcança)\nadmin atrás de VPN + MFA\ncada serviço com a MENOR permissão que funciona"},
 {t:"AuthN vs AuthZ",x:"a distinção",oq:"Autenticação é saber quem você é. Autorização é saber o que você pode fazer.",ps:"Uma falha muito comum é trocar o número na URL e ver o pedido de outra pessoa.",cf:"Em cada rota, confira se o item é de quem pediu. Esconder o botão na tela não protege nada.",ex:"GET /pedidos/123\n✗ 'está logado? ok, devolve'\n✓ 'está logado E o pedido 123 é dele/do papel dele?'"},
 {t:"OAuth2 · OIDC · SSO",x:"o padrão",oq:"Padrões para entrar com uma conta de outro serviço, como a da empresa.",ps:"Um login só para vários sistemas, sem guardar senha em cada um.",cf:"O serviço de login entrega um token assinado. A sua API confere a assinatura, o prazo, quem emitiu e se é para ela.",ex:"usuário → IdP (login+MFA) → token assinado\n→ app envia Bearer → API valida assinatura\nsem consultar o IdP a cada request"},
 {t:"Zero trust & least privilege",x:"princípios",oq:"Ninguém é confiável só por estar na rede interna.",ps:"Um serviço invadido não abre as portas dos outros.",cf:"Cada chamada mostra quem é, mesmo entre serviços da casa. E cada um pode fazer só o necessário.",ex:"worker de e-mail: pode ler a fila de e-mail. Só.\nSe comprometido: manda spam (ruim), mas NÃO lê\no banco de clientes (catástrofe evitada)."},
 {t:"Segredos",x:"higiene",oq:"Senhas e chaves ficam em um cofre, fora do código.",ps:"O Git guarda o que você apagou.",cf:"A aplicação busca o segredo ao subir. Se um vazar, troque na hora. Apagar o commit não resolve.",ex:"✗ application.yml com senha no repo\n✓ ${DB_PASSWORD} vindo do Secrets Manager,\n  rotacionado, com acesso auditado"},
 {t:"OWASP: os ataques clássicos",x:"conhecer",oq:"Os ataques mais comuns contra sites.",ps:"Todos têm uma defesa conhecida.",cf:"Nunca monte SQL juntando textos. Trate como texto o que o usuário escreveu ao mostrar na tela. Confira o dono de cada item. Atualize as bibliotecas.",ex:"a cada PR o pipeline roda:\n- análise estática (SAST)\n- verificação de dependências (CVEs)\nfalhou → não entra. Segurança como portão, não evento."},
 {t:"Threat modeling",x:"dinâmica",oq:"Uma conversa em volta do desenho: o que pode dar errado aqui?",ps:"Corrigir no papel é bem mais barato.",cf:"Marque onde o dado passa de um lugar confiável para outro. Em cada ponto, pergunte se alguém pode fingir, alterar, ler ou derrubar.",ex:"fronteira: app → S3 de uploads\n- upload de arquivo malicioso? (validar tipo/scan)\n- URL adivinhável? (pre-signed com expiração)\n- quem pode ler? (bucket privado, nunca público)"},
 {t:"Cripto: trânsito & repouso",x:"dados",oq:"Proteger o dado enquanto viaja e enquanto está guardado.",ps:"Um arquivo roubado sem a chave vale muito menos.",cf:"Use HTTPS em tudo. Cifre documentos e dados de saúde, com a chave em outro lugar. Senha não se cifra, se transforma com BCrypt ou Argon2.",ex:"em trânsito: TLS 1.2+ em tudo, sem exceção interna\nem repouso: disco cifrado + campo CPF cifrado (KMS)\nsenha: hash Argon2 — nem o DBA recupera"}
]},
{g:"07",n:"Resiliência",s:"projetar para a falha — porque ela vem",c:"var(--java)",cs:"var(--java-soft)",items:[
 {t:"Falha é normal",x:"mentalidade",oq:"A rede falha, o parceiro cai, o disco enche.",ps:"Um sistema preparado perde um pedaço. Um despreparado cai inteiro.",cf:"Para cada parceiro, decida antes o que o usuário vê quando ele não responder.",ex:"recomendações caiu →\n✗ página de produto dá 500\n✓ página carrega sem o carrossel 'você também pode gostar'\n(o usuário nem percebe)"},
 {t:"Timeout",x:"o mais importante",oq:"Quanto tempo esperar por uma resposta.",ps:"Muitos clientes esperam para sempre, e um parceiro lento prende o seu sistema.",cf:"Defina em toda chamada. Se a página promete 1 segundo, a chamada de dentro precisa de bem menos.",ex:"connectTimeout: 300ms\nreadTimeout: 800ms\n(e um budget total do request: 2s — estourou,\nresponde erro/fallback, não pendura o usuário)"},
 {t:"Retry com backoff + jitter",x:"cuidado",oq:"Tentar de novo, esperando cada vez mais.",ps:"Mil clientes tentando no mesmo instante derrubam quem já estava mal.",cf:"Só quando o erro é passageiro, duas ou três vezes, com um tempo aleatório somado. E só no que pode ser repetido.",ex:"tentativa 1 → falhou\nespera 200ms±rand → 2 → falhou\nespera 800ms±rand → 3 → desiste e usa fallback\n(sem jitter, todos batem juntos de novo)"},
 {t:"Circuit breaker",x:"padrão",oq:"Um disjuntor para chamadas: depois de muitas falhas, ele para de tentar.",ps:"Você não fica esperando quem já caiu.",cf:"Depois de uma pausa, deixa passar uma chamada de teste. Decida o que mostrar enquanto ele está aberto.",ex:"pagamento fora → breaker abre →\ncheckout responde 'pedido aceito, cobraremos em\nseguida' (fila) em vez de erro na cara do cliente",dg:"cb"},
 {t:"Bulkhead",x:"isolamento",oq:"Separar os recursos para cada parceiro, como os compartimentos de um navio.",ps:"Um parceiro lento não ocupa todas as threads.",cf:"Defina um número máximo de chamadas ao mesmo tempo para cada um. Quem passar do limite recebe erro logo.",ex:"pool 'consulta-cep': 10 conexões\npool 'pagamento': 30\ncep lento esgota SEU pool — o checkout segue vivo"},
 {t:"Degradação graciosa",x:"UX da falha",oq:"Uma versão mais simples da tela para quando algo falha.",ps:"A pessoa aceita um recurso a menos, mas não uma tela em branco.",cf:"Se as recomendações caem, mostre os mais vendidos. Se a busca cai, mostre as categorias. Decida isso antes.",ex:"feature flags de degradação prontas:\n'modo_sem_busca', 'checkout_simplificado'\nligadas por alarme ou à mão durante incidente"},
 {t:"Backpressure & load shedding",x:"autodefesa",oq:"Avisar que está cheio e recusar o que passa do limite.",ps:"É melhor atender bem 80% do que mal todo mundo.",cf:"Limite a fila e responda 429, dizendo quando voltar. Dê preferência ao que importa: fechar a compra antes de gerar relatório.",ex:"pico 5x: sistema responde 429 para 'exportar CSV'\ne mantém checkout saudável.\nSem shedding: TUDO fica com 30s de latência."},
 {t:"DR: RTO, RPO & backups",x:"o pior dia",oq:"Dois números para o pior dia: em quanto tempo você volta e quanto dado aceita perder.",ps:"Dizem com que frequência copiar os dados e quanto gastar.",cf:"Combine os números com o negócio. Guarde cópias em outra conta e teste a volta, porque uma cópia nunca testada pode não funcionar.",ex:"RPO 5min = replicação contínua + WAL\nRTO 1h = infra como código + restore ensaiado\n'a última vez que RESTAURAMOS um backup foi quando?'\n— pergunta de arquiteto"}
]},
{g:"08",n:"Observabilidade",s:"ver o sistema por dentro — antes do cliente reclamar",c:"var(--pink)",cs:"var(--pink-soft)",items:[
 {t:"Os três pilares",x:"o mapa",oq:"Três visões do sistema: números, registros e o caminho de cada requisição.",ps:"Cada uma responde a uma pergunta.",cf:"O número avisa que algo está errado. O caminho mostra onde. O registro explica por quê. Siga sempre essa ordem.",ex:"alarme: p99 do checkout subiu →\ntrace: 80% do tempo no serviço de frete →\nlog do frete: timeout na transportadora X\n(3 minutos, sem achismo)",dg:"o11y"},
 {t:"Logs estruturados & correlação",x:"base",oq:"Registros com campos e um código igual para tudo da mesma requisição.",ps:"Você junta a história mesmo passando por vários serviços.",cf:"O código nasce na entrada e segue em cada chamada e em cada mensagem.",ex:"{ ts, level:'ERROR', traceId:'a1b2',\n  svc:'pagamento', msg:'gateway timeout', ms:3012 }\nbusca: traceId=a1b2 → a requisição inteira,\nem todos os serviços, em ordem"},
 {t:"Métricas: RED & USE",x:"o que medir",oq:"O que medir: quantas requisições, quantos erros e quanto demoram.",ps:"Um painel com os três mostra a saúde de cada serviço.",cf:"Não olhe só a média, porque ela esconde os casos ruins. O p99 diz: 99% das pessoas esperam no máximo isso. Para máquinas, meça o uso e a fila.",ex:"checkout: 120 req/s · 0,2% erro · p99 480ms\nfila nota: idade da msg mais velha: 3s (saturação!)\nCPU 60% mas fila crescendo = problema mesmo assim"},
 {t:"Tracing distribuído",x:"o caminho",oq:"Um desenho com cada passo da requisição e o tempo dele.",ps:"Mostra qual dos serviços está lento.",cf:"O OpenTelemetry já faz boa parte sozinho. Cuide para o código seguir também nas mensagens da fila.",ex:"trace do POST /pedidos (total 1,2s):\n gateway 5ms → pedidos 40ms → [pagamento 900ms!]\n → estoque 30ms → fila 2ms\nculpado visível sem abrir um log sequer"},
 {t:"SLI · SLO · error budget",x:"a promessa",oq:"O que você mede, a meta e o quanto pode falhar dentro dela.",ps:"Decide sem discussão se é hora de lançar ou de consertar.",cf:"Com a meta de 99,9%, sobram 43 minutos de falha por mês. Se já gastou, pare de lançar e estabilize.",ex:"SLO: 99,9%/mês → budget: 43min de indisponibilidade\ngastou 40min na 1ª quinzena?\n→ a própria regra segura o deploy arriscado",dg:"slo"},
 {t:"Alertas por sintoma",x:"acordar certo",oq:"Avisar pelo que a pessoa sente: erro, demora, fila parada.",ps:"Aviso demais faz ninguém olhar.",cf:"Processador em 90% com todo mundo bem atendido não acorda ninguém. Cada aviso precisa dizer o que fazer.",ex:"✗ 'CPU > 80%' às 3h (e daí?)\n✓ 'taxa de erro do checkout > 1% por 5min\n   → runbook: verificar gateway de pagamento'"},
 {t:"Postmortem sem culpa",x:"aprender",oq:"Escrever o que aconteceu depois de um problema, sem procurar culpado.",ps:"Quem tem medo esconde o próximo erro.",cf:"Conte a sequência, o que demorou a ser visto e o que muda. Cada ação tem um responsável e uma data.",ex:"incidente: deploy derrubou pagamentos 40min\nações: canary obrigatório p/ serviço crítico,\nalarme de taxa de erro por versão, rollback 1-clique\n(quem apertou o botão NÃO é a causa)"}
]},
{g:"09",n:"Infra & entrega",s:"o caminho até produção — e o custo de rodar",c:"var(--teal)",cs:"var(--teal-soft)",items:[
 {t:"CI/CD como portão",x:"fundação",oq:"Uma sequência automática que testa e publica cada mudança.",ps:"O que não passa nos testes não chega ao cliente.",cf:"Compila, testa, confere a segurança e gera o pacote. O mesmo pacote que passou no teste vai para produção, sem compilar de novo.",ex:"PR → CI (5min): testes + lint + CVEs\nmerge → imagem v1.2.3 → staging (auto)\n→ prod (aprovação/canary)\nartefato imutável: o que testou é o que roda"},
 {t:"Deploy sem downtime",x:"estratégias",oq:"Trocar a versão sem tirar o site do ar.",ps:"Muitos problemas começam em uma mudança recente.",cf:"Você pode trocar as cópias aos poucos, manter dois ambientes ou mandar 1% das pessoas primeiro. O banco precisa funcionar com as duas versões.",ex:"canary 5% por 15min:\np99 e erros iguais? → 50% → 100%\npiorou? → rollback automático\n(banco: adicionar coluna ✓; renomear = 2 passos)"},
 {t:"Feature flags",x:"desacoplar",oq:"Uma chave que liga ou desliga uma parte do sistema.",ps:"Publicar o código em um dia e mostrar em outro.",cf:"Ligue para poucas pessoas, veja se está bem e aumente. Depois, apague a chave, porque as esquecidas complicam o código.",ex:"lançamento: flag 'novo_checkout' 1% → 10% → 100%\nincidente às 18h? desliga a flag em 10s\n(rollback de deploy levaria 15min)"},
 {t:"Containers & orquestração",x:"o que saber",oq:"O container leva a aplicação com tudo de que ela precisa. O Kubernetes mantém as cópias rodando.",ps:"Ajuda a projetar um sistema que aguenta perder uma cópia.",cf:"Entenda três coisas: como ele sabe que você está pronto, quanta memória você pode usar e como terminar o que está fazendo antes de fechar.",ex:"app precisa: responder /health honesto,\naguentar SIGTERM (drenar), subir em segundos,\nnão guardar nada local — o resto é o orquestrador"},
 {t:"Infra como código",x:"IaC",oq:"A infraestrutura escrita em arquivos, como código.",ps:"Dá para revisar, repetir e saber quem mudou o quê.",cf:"Você escreve com o Terraform, alguém revisa e a automação aplica. Ninguém muda produção clicando no painel.",ex:"nova fila: PR no Terraform → review → apply\nauditoria grátis: git log responde 'quem criou\nessa role e quando' em segundos"},
 {t:"Gerenciado vs próprio",x:"decisão",oq:"Alugar um banco pronto ou cuidar do seu.",ps:"O pronto custa mais por mês e bem menos em horas de trabalho.",cf:"Comece pelo pronto. Só mude se o preço ficar alto demais ou se faltar algo de que você precisa mesmo.",ex:"time de 8 devs: RDS, SQS, ECS — foco no produto\nfase 'Kafka próprio pra economizar' termina em\nincidente de 6h num sábado"},
 {t:"Custo como requisito",x:"FinOps",oq:"Pensar no custo ao desenhar o sistema.",ps:"Dobrar a conta sem melhorar nada é um problema de projeto.",cf:"Marque cada recurso com o dono, olhe a conta todo mês e procure os vilões comuns: tráfego de saída, logs guardados para sempre e máquinas paradas.",ex:"decisão: guardar eventos brutos 2 anos?\nS3 com classe fria: centavos por GB ✓\nno Postgres: disco, réplica e backup maiores ✗\ncalcule os dois antes de decidir"}
]},
{g:"10",n:"Decisão & documentação",s:"como se decide e registra — a memória da arquitetura",c:"var(--purple)",cs:"var(--purple-soft)",items:[
 {t:"ADR",x:"a ferramenta nº 1",oq:"Uma página que registra uma decisão e o motivo.",ps:"Daqui a dois anos, ninguém lembra por que foi assim.",cf:"Escreva a situação, as opções, a escolha e o que ela piora. Fica no repositório. Se mudar de ideia, escreva outra.",ex:"ADR-014: fila SQS em vez de Kafka\ncontexto: pico 10x, sem necessidade de replay\nopções: Kafka (replay, +operação), SQS (simples)\ndecisão: SQS · consequência: sem replay — revisar\nse analytics precisar de histórico"},
 {t:"C4 model",x:"diagramas",oq:"Desenhos do sistema em quatro níveis de zoom.",ps:"Um desenho só, com tudo, não serve a ninguém.",cf:"O primeiro mostra o sistema e os vizinhos. O segundo, as aplicações e os bancos. Mantenha esses dois em dia. Escreva um verbo em cada seta.",ex:"reunião com negócio → diagrama de CONTEXTO\nonboarding de dev → CONTÊINERES\ndiscussão de refactor → COMPONENTES do serviço",dg:"c4"},
 {t:"RFC / design doc",x:"decidir junto",oq:"Um texto com a proposta, lido pelos outros antes de construir.",ps:"Os problemas aparecem quando ainda é fácil mudar.",cf:"Diga o problema, a proposta, o que você descartou e os riscos. Dê um prazo para comentários e diga quem decide.",ex:"RFC: 'migrar sessões para Redis'\ncomentários no doc por 1 semana →\nsegurança apontou TTL, infra apontou failover →\nversão final vira o plano (e o ADR)"},
 {t:"Análise de trade-offs",x:"o método",oq:"Comparar as opções com critérios combinados.",ps:"Todos veem por que uma ganhou.",cf:"Escolha de quatro a seis critérios, dê um peso a cada um e pontue com o time. A conversa vale mais que a nota.",ex:"           peso  SQS  Kafka\noperação    3     5    2\nreplay      2     1    5\ncusto       2     4    2\n→ SQS 25 × Kafka 20 (e sabemos o que mudaria isso)"},
 {t:"Fitness functions",x:"guard-rails",oq:"Testes que conferem as regras do desenho.",ps:"O combinado na reunião se perde em poucos meses.",cf:"O ArchUnit falha se, por exemplo, uma classe de regra usar algo do banco. A regra passa a ser cobrada sozinha.",ex:"@ArchTest: 'domínio não importa infraestrutura'\n@ArchTest: 'controllers não acessam repositório direto'\npipeline: p99 do endpoint crítico < 300ms senão falha"},
 {t:"Spike / prova de conceito",x:"reduzir risco",oq:"Um experimento curto para responder uma pergunta.",ps:"Alguns dias de teste evitam meses no caminho errado.",cf:"Escreva antes a pergunta e o que conta como sim. Marque um prazo. Jogue o código fora e guarde a resposta.",ex:"pergunta: 'gRPC reduz p99 vs REST no nosso caso?'\nspike de 2 dias com carga real → mede os dois\n→ decisão com número, código do spike no lixo"},
 {t:"Strangler fig",x:"evoluir legado",oq:"Trocar um sistema antigo aos poucos, uma parte por vez.",ps:"Reescrever tudo de uma vez costuma atrasar e falhar.",cf:"Uma entrada na frente decide se cada rota vai para o velho ou para o novo. Se algo der errado, você volta aquela rota.",ex:"mês 1: /consultas → novo (leitura, baixo risco)\nmês 3: /cadastro → novo\nmês 8: legado atende só 2 rotas → aposenta\n(sempre reversível via proxy)"},
 {t:"RFC",x:"decidir por escrito antes de construir",oq:"Um pedido de comentários sobre uma mudança grande.",ps:"Descobrir cedo quem seria afetado.",cf:"Escreva antes de decidir, não depois. Tenha um dono e uma data. Quando for aceita, registre a decisão."}
]},
{g:"11",n:"Pessoas & influência",s:"a metade do trabalho que não é código — oratória incluída",c:"var(--yellow)",cs:"var(--yellow-soft)",items:[
 {t:"Comunicar é o trabalho",x:"a virada",oq:"Quanto mais você cresce, mais o seu trabalho passa por explicar.",ps:"Uma boa ideia mal explicada não sai do papel.",cf:"Treine como treina código: escreva, mostre a alguém, ouça o que não ficou claro e refaça.",ex:"seu design brilhante rejeitado em reunião\nnão é (só) política: é mensagem errada\npara a audiência errada no formato errado."},
 {t:"Adaptar a mensagem",x:"audiência",oq:"Contar a mesma decisão de jeitos diferentes.",ps:"Cada pessoa quer saber uma coisa.",cf:"Para o time, fale do que se ganha e se perde. Para a gestão, de prazo e risco. Para o negócio, do cliente e do custo. Comece pela conclusão.",ex:"mesma migração:\ndev: 'outbox + saga, expand/contract no schema'\ngestor: '6 semanas, risco médio, sem downtime'\nnegócio: 'zero impacto no cliente; destrava o Pix'",dg:"msg"},
 {t:"Oratória técnica",x:"apresentar",oq:"Uma ordem para apresentar uma proposta.",ps:"Sem ela, a reunião acaba sem decisão.",cf:"O problema, o que ele causa, as opções, a sua recomendação e o que você precisa das pessoas. Uma ideia por slide.",ex:"ruim: 20 slides de arquitetura, 'é isso'\nbom: 'perdemos R$X/mês com timeouts (problema).\n3 opções, recomendo B por custo/risco.\nPreciso de 2 devs por 6 semanas. Aprovamos?'"},
 {t:"Convencer sem autoridade",x:"influência",oq:"Levar outros times a concordar sem mandar neles.",ps:"Quem concorda de verdade faz melhor do que quem só obedece.",cf:"Entenda o que cada um ganha. Traga um teste ou um número. Ceda no que importa pouco.",ex:"time resiste à migração →\nem vez de escalar pro diretor: mostre o custo atual\nEM NÚMEROS, proponha piloto pequeno no serviço\nque mais dói PARA ELES. O piloto convence sozinho."},
 {t:"Facilitar > impor",x:"decisão em grupo",oq:"Conduzir a conversa até o grupo decidir.",ps:"As pessoas cuidam melhor do que ajudaram a escolher.",cf:"Primeiro ouça todos, inclusive quem fala pouco. Depois, uma pessoa decide, com prazo. Quem discordou fica registrado e ajuda a fazer.",ex:"reunião de decisão:\n1. problema e critérios (5min)\n2. opções e trade-offs (20min, todos falam)\n3. decisão pelo dono + objeções REGISTRADAS no ADR\nsem 'vamos pensar mais' eterno"},
 {t:"Mentoria & multiplicação",x:"alavancagem",oq:"Ajudar os outros a decidir bem sem você.",ps:"Sozinho, o seu limite são as suas horas.",cf:"Entregue a decisão inteira, não só a tarefa. Na revisão, pergunte \"o que acontece se isto falhar?\" em vez de dar a resposta.",ex:"em vez de desenhar a solução para o pleno:\n'aqui está o problema, os requisitos e 2 riscos\nque eu vejo. Traz uma proposta quarta?'\n→ ele cresce; você escala"},
 {t:"Conflito técnico saudável",x:"tensão boa",oq:"Discordar da ideia com respeito pela pessoa.",ps:"Time que nunca discorda deixa passar problemas.",cf:"Diga \"essa opção deixa a busca lenta\", não \"você não entendeu\". Antes de criticar, explique a ideia do outro de um jeito que ele aprove.",ex:"discussão travada REST vs eventos →\n'ok: nossos critérios são latência, autonomia dos\ntimes e operação. Vamos pontuar juntos.'\n(a matriz decide, não o ego)"},
 {t:"Escrever bem",x:"a skill secreta",oq:"Textos curtos e claros.",ps:"Chegam a pessoas com quem você nunca vai falar.",cf:"Comece pela conclusão. Use parágrafos curtos e títulos que contem a história. Releia e corte o que sobra.",ex:"antes: 4 parágrafos de contexto até o pedido\ndepois: 'Proponho migrar X para Y até março.\nMotivo: R$Z/mês + 2 incidentes. Detalhes abaixo.'\n(o diretor lê 3 linhas e decide)"}
]},
{g:"12",n:"Carreira: Staff & Principal",s:"o que muda em cada degrau — e como chegar lá",c:"var(--red)",cs:"var(--red-soft)",items:[
 {t:"A escada",x:"o mapa",oq:"Três níveis depois do pleno: Sênior, Staff e Principal.",ps:"O trabalho muda, não só o cargo.",cf:"O Sênior faz bem no próprio time. O Staff resolve problemas que passam por vários times. O Principal ajuda a decidir para onde a empresa vai.",ex:"mesmo problema (lentidão):\nsênior: otimiza o serviço do time\nstaff: descobre que 4 times sofrem igual e cria\na plataforma de cache comum\nprincipal: muda a estratégia de dados da empresa",dg:"ladder"},
 {t:"Escopo & alavancagem",x:"a moeda",oq:"Escolher o trabalho que ajuda mais gente.",ps:"Destravar uma decisão que parava três times vale mais do que uma tarefa sua.",cf:"Uma vez por semana, pergunte: o que está parando mais pessoas e eu posso resolver?",ex:"alta alavancagem:\n- o template de serviço que 10 times usam\n- o ADR que evita 5 debates repetidos\n- a mentoria que cria outro sênior forte"},
 {t:"Glue work",x:"o invisível",oq:"O trabalho de ligar as pessoas: achar o dono, alinhar, escrever o que faltava.",ps:"Sem ele, projetos com vários times param.",cf:"Escolha o que destrava mais e registre o que mudou. Se ninguém fica sabendo, parece que você não fez nada.",ex:"projeto travado 3 semanas: 'pagamentos espera\ndado que cadastro não sabia que devia'\n1 reunião certa + 1 contrato escrito = destravou\n→ isso É o trabalho, não distração dele"},
 {t:"Arquétipos de Staff",x:"os sabores",oq:"Jeitos diferentes de ser Staff: guiar um time, cuidar de uma área, resolver problemas difíceis ou apoiar um diretor.",ps:"Você não precisa fazer todos.",cf:"Veja do que a empresa precisa e do que você gosta. O melhor lugar é onde os dois se encontram.",ex:"empresa em migração de plataforma → precisa de\nArchitect · incidente atrás de incidente → Solver\nescolha o jogo antes de jogar"},
 {t:"Visibilidade & narrativa",x:"realpolitik",oq:"Deixar claro o resultado do seu trabalho.",ps:"Quem decide a promoção não acompanha o seu dia a dia.",cf:"Anote o antes e o depois, com números. Conte ao time o que aprendeu. O seu gestor precisa conseguir explicar isso sem você.",ex:"brag document trimestral:\n- migração X: -40% custo, zero downtime\n- padrão Y adotado por 6 times\n- 2 engenheiros mentorados promovidos"},
 {t:"Dizer não & priorizar",x:"foco",oq:"Recusar o que não é prioridade.",ps:"Quem aceita tudo atrasa todo mundo.",cf:"Tenha um critério que todos conheçam. Ao recusar, ofereça um caminho: um texto que ajuda, outra pessoa, outra data.",ex:"'pode revisar meu design?' ×5 por semana\n→ cria o guia de design review + office hours\nsemanal: escala o sim, protege o foco"},
 {t:"Métricas de impacto",x:"prova",oq:"Como saber se você está indo bem quando não é mais pelo código.",ps:"Linhas escritas não mostram isso.",cf:"A cada três meses, responda: qual decisão eu melhorei, o que os times fazem hoje que não faziam e qual problema foi evitado?",ex:"impacto de Principal (exemplos):\n- estratégia multi-cloud que evitou lock-in de $2M\n- padrão de eventos que reduziu integração de\n  semanas para dias em toda a engenharia"}
]},
{g:"13",n:"Quanto saber de cada tecnologia",s:"a régua de profundidade do arquiteto, camada por camada",c:"var(--blue)",cs:"var(--blue-soft)",items:[
 {t:"A régua de profundidade",x:"o princípio",oq:"Quanto saber de cada tecnologia: o bastante para decidir.",ps:"Ninguém domina tudo.",cf:"Para cada uma, responda: o que resolve, o que perde para as outras, como falha e quanto custa, por alto. Os detalhes ficam com quem opera.",ex:"Kafka, nível arquiteto:\n✓ pra que serve, vs SQS/Rabbit, como perde msg,\n  o que custa operar\n✗ decorar todos os configs do broker (isso é o\n  especialista — e tudo bem)"},
 {t:"Banco relacional",x:"a régua",oq:"O que saber de banco: tabelas, índices, transações, cópias e mudanças sem parar.",ps:"Quase tudo que importa está nele, então vale ir mais fundo.",cf:"Você deve conseguir explicar por que uma consulta está lenta e o que acontece quando o banco principal cai.",ex:"red flags que você deve pegar de longe:\n- SELECT sem índice em tabela de 50M linhas\n- transação aberta com chamada HTTP dentro\n- ddl-auto=update em produção"},
 {t:"NoSQL & cache",x:"a régua",oq:"O que saber de outros bancos e de cache: para que serve cada tipo e como cada um falha.",ps:"Trocar de banco depois é muito caro.",cf:"Comece pela pergunta que o sistema mais faz aos dados. E teste: com o cache vazio, o sistema aguenta?",ex:"decisões típicas:\n- carrinho: Redis com TTL (perder = ok)\n- catálogo lido 1000:1 → réplica + cache agressivo\n- 'MongoDB porque é moderno' ✗ (qual a pergunta?)"},
 {t:"Mensageria & eventos",x:"a régua",oq:"O que saber de filas: tipos, ordem, repetição e mensagens com defeito.",ps:"Cada garantia a mais custa caro.",cf:"Pergunte: posso perder uma mensagem? Pode repetir? A ordem importa? Vou precisar reler as antigas? As respostas escolhem a ferramenta.",ex:"SQS: simples, sem ordem global, sem replay\nKafka: ordem por partição, replay, +operação\nprecisa só desacoplar e absorver pico? SQS ganha\npor simplicidade"},
 {t:"Front-end",x:"a régua",oq:"O que saber da tela: como ela carrega, onde guarda o login e o que pede à API.",ps:"Você não vai escrever o CSS, mas decide a API que a tela usa.",cf:"Saiba explicar por que uma página demora a abrir, onde o token fica protegido e o que a CDN entrega.",ex:"decisões que o arquiteto participa:\n- API pública REST + BFF por app\n- token em cookie httpOnly (não localStorage)\n- assets versionados com cache infinito no CDN"},
 {t:"Cloud & infra",x:"a régua",oq:"O que saber de nuvem: máquinas, rede, permissões, filas, arquivos e preço.",ps:"Quase toda decisão de desenho muda a conta e as permissões.",cf:"Para cada serviço, saiba o que acontece se ele cair, qual permissão mínima usar e quanto custaria com dez vezes mais uso.",ex:"nível arquiteto na AWS:\n✓ desenhar VPC/subnets, escolher ECS vs Lambda,\n  ler a conta, achar o gargalo de IAM\n✗ decorar os 200 serviços (ninguém sabe)"},
 {t:"Rede",x:"a régua",oq:"O que saber de rede: nomes, certificado, HTTP, portas e tempo de viagem.",ps:"Muitos erros estranhos entre serviços são de rede.",cf:"Siga os passos: nome, endereço, conexão, certificado, pedido e resposta. Dentro da mesma região a ida e volta leva cerca de 1 ms. Entre continentes, mais de 100 ms.",ex:"diagnóstico clássico que você deve liderar:\n'A não fala com B' → DNS resolve? porta aberta?\nsecurity group libera? TLS válido? timeout de quê?\n(nessa ordem, 5 minutos)"},
 {t:"Linguagens & frameworks",x:"a régua",oq:"O que saber de linguagens: uma ou duas a fundo, e das outras, o jeito de trabalhar.",ps:"A escolha afeta quem você contrata e quem mantém.",cf:"Veja se há bibliotecas maduras, gente no mercado e boa forma de acompanhar em produção. Tenha poucas linguagens na empresa.",ex:"'posso usar Rust nesse serviço?'\nresposta de arquiteto: 'qual dor resolve que Java\nnão resolve? quem mais mantém? vale abrir uma\n3ª stack na empresa por isso?'"},
 {t:"Tecnologias novas (e IA)",x:"a régua",oq:"Como avaliar uma novidade.",ps:"Nem recusar por hábito, nem adotar por moda.",cf:"Leia, faça um teste curto com um critério, use em algo pequeno e só então espalhe. Em cada passo, você pode parar. Veja também quanto custa sair.",ex:"'vamos usar IA no atendimento?'\nfunil: spike com métricas de qualidade → piloto no\nfluxo de FAQ (baixo risco) → medir deflexão e erro\n→ decisão com número, não com demo"}
]}
,
{g:"14",n:"Como aprender de verdade",s:"o ciclo que fixa, fontes que valem e laboratórios reais",c:"var(--purple)",cs:"var(--purple-soft)",items:[
 {t:"O ciclo de aprendizado",x:"trade-offs e validação",oq:"Uma sequência para estudar arquitetura na prática.",ps:"Um desenho só prova que funciona quando roda.",cf:"Leia o assunto, monte uma versão pequena, derrube uma parte e veja o que acontece. Depois escreva a decisão e o que ela piora.",ex:"# ciclo:\n# 1. definir o problema de negócio\n# 2. levantar 2 a 3 alternativas\n# 3. construir PoC rápida de teste\n# 4. redigir ADR com trade-offs"},
 {t:"Canais e cursos em português",x:"fontes de credibilidade",oq:"Onde ver os mesmos assuntos com outras pessoas.",ps:"Outro exemplo ajuda quando o primeiro não ficou claro.",cf:"Em português: Full Cycle, Rodrigo Branas e Alexandre Aquiles. Em inglês, os artigos de martinfowler.com. Não adote um padrão só porque apareceu em um curso.",ex:"# referências:\n# Full Cycle: microsserviços, mensageria e distribuídos\n# Rodrigo Branas: Clean Architecture e design patterns\n# Alexandre Aquiles: arquitetura corporativa e evolução\n# Martin Fowler: martinfowler.com (em inglês)"},
 {t:"Como pesquisar e o que praticar",x:"diagnóstico e portfólio",oq:"Como procurar e o que construir para treinar.",ps:"Um projeto com decisões explicadas mostra mais do que vários cadastros.",cf:"Procure relatos de problemas reais publicados por empresas. Para treinar, use o OrderFlow: avisos que não se perdem, limite de requisições e um disjuntor, cada um com a decisão escrita.",ex:"# busca de trade-offs:\n\"transactional outbox pattern vs cdc debezium trade-offs\"\n# projetos:\n# 1. Transactional Outbox com CDC\n# 2. Rate Limiter distribuído no Gateway\n# 3. Circuit Breaker com fallback gracioso\n# 4. Capstone OrderFlow com ADRs"}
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
var KEYT="arquitetura-completo-CL-trilha-v1";
var doneT={};try{doneT=JSON.parse(localStorage.getItem(KEYT)||"{}");}catch(e){}
var track=document.getElementById("track"),lg=document.getElementById("lg");
navHead("A trilha · "+T.length+" grupos");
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
navHead("O conteúdo · "+parts.length+" partes");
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
var KEYM="arquitetura-completo-CL-conteudo-v1";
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
 var RK="arquitetura-completo-CL-rev-v1";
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




/* ---------- bloco 2 de 4 ---------- */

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


/* ---------- bloco 3 de 4 ---------- */

// ==================== IMAGE MODAL & ZOOM CONTROLLER ====================
(function(){
  if (window.__imgModalInit) return;
  window.__imgModalInit = true;

  var modal = document.getElementById('imgModal');
  if (!modal) return;

  var backdrop = document.getElementById('imBackdrop');
  var viewport = document.getElementById('imViewport');
  var canvas = document.getElementById('imCanvas');
  var img = document.getElementById('imImg');
  var caption = document.getElementById('imCaption');
  var badge = document.getElementById('imBadge');
  var btnClose = document.getElementById('imClose');
  var btnZoomIn = document.getElementById('imZoomIn');
  var btnZoomOut = document.getElementById('imZoomOut');
  var btnReset = document.getElementById('imZoomReset');

  var scale = 1;
  var panX = 0;
  var panY = 0;
  var isDragging = false;
  var dragStartX = 0;
  var dragStartY = 0;
  var initialPanX = 0;
  var initialPanY = 0;
  var hasMoved = false;

  function updateTransform() {
    canvas.style.transform = 'translate(' + panX + 'px, ' + panY + 'px) scale(' + scale + ')';
    if (btnReset) btnReset.textContent = Math.round(scale * 100) + '%';
  }

  function resetZoom() {
    scale = 1;
    panX = 0;
    panY = 0;
    updateTransform();
  }

  function openModal(src, titleText, badgeText) {
    if (!src) return;
    img.src = src;
    if (caption) caption.textContent = titleText || 'Visualização Ampliada';
    if (badge && badgeText) badge.textContent = badgeText;
    resetZoom();
    modal.classList.add('open');
    modal.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';
  }

  function closeModal() {
    modal.classList.remove('open');
    modal.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = '';
    setTimeout(function(){
      if (!modal.classList.contains('open')) {
        img.src = '';
      }
    }, 250);
  }

  // Intercept click on any .topic-img, .visual-diagram, or zoomable image
  document.addEventListener('click', function(e) {
    var trigger = e.target.closest('.topic-img a, .topic-img img, figure.visual-diagram img, [data-zoomable]');
    if (!trigger) return;

    e.preventDefault();
    e.stopPropagation();

    var targetImg = trigger.tagName.toLowerCase() === 'img' ? trigger : trigger.querySelector('img');
    var fig = trigger.closest('figure');
    var cap = fig ? (fig.querySelector('figcaption em') || fig.querySelector('figcaption')) : null;
    var bd = fig ? fig.querySelector('figcaption span') : null;

    var src = '';
    if (targetImg) {
      src = targetImg.getAttribute('src') || targetImg.src;
    } else if (trigger.tagName.toLowerCase() === 'a') {
      src = trigger.getAttribute('href');
    }

    if (src) {
      var capText = cap ? cap.textContent.trim() : (targetImg ? targetImg.alt : '');
      var bdText = bd ? bd.textContent.trim() : 'MAPA MENTAL';
      openModal(src, capText, bdText);
    }
  }, true);

  if (btnClose) {
    btnClose.addEventListener('click', function(e){
      e.stopPropagation();
      closeModal();
    });
  }

  if (backdrop) {
    backdrop.addEventListener('click', function(e){
      closeModal();
    });
  }

  // Close on Escape or shortcut keys
  document.addEventListener('keydown', function(e){
    if (!modal.classList.contains('open')) return;
    if (e.key === 'Escape') {
      closeModal();
    } else if (e.key === '+' || e.key === '=') {
      scale = Math.min(6, scale * 1.25);
      updateTransform();
    } else if (e.key === '-') {
      scale = Math.max(0.3, scale / 1.25);
      updateTransform();
    } else if (e.key === '0') {
      resetZoom();
    }
  });

  if (btnZoomIn) {
    btnZoomIn.addEventListener('click', function(e){
      e.stopPropagation();
      scale = Math.min(6, scale * 1.25);
      updateTransform();
    });
  }

  if (btnZoomOut) {
    btnZoomOut.addEventListener('click', function(e){
      e.stopPropagation();
      scale = Math.max(0.3, scale / 1.25);
      updateTransform();
    });
  }

  if (btnReset) {
    btnReset.addEventListener('click', function(e){
      e.stopPropagation();
      resetZoom();
    });
  }

  // Double click toggles zoom (100% -> 200% -> 100%)
  if (canvas) {
    canvas.addEventListener('dblclick', function(e){
      e.stopPropagation();
      if (scale <= 1.15) {
        scale = 2;
      } else {
        scale = 1;
        panX = 0;
        panY = 0;
      }
      updateTransform();
    });
  }

  // Mouse wheel zoom
  if (viewport) {
    viewport.addEventListener('wheel', function(e){
      if (!modal.classList.contains('open')) return;
      e.preventDefault();
      var zoomFactor = e.deltaY < 0 ? 1.15 : 0.87;
      var newScale = scale * zoomFactor;
      if (newScale >= 0.3 && newScale <= 6) {
        scale = newScale;
        updateTransform();
      }
    }, { passive: false });

    // Drag / Pan & Click Outside
    viewport.addEventListener('mousedown', function(e){
      if (e.button !== 0) return;
      if (e.target.closest('.im-btn') || e.target.closest('.im-header') || e.target.closest('.im-footer')) return;

      isDragging = true;
      hasMoved = false;
      dragStartX = e.clientX;
      dragStartY = e.clientY;
      initialPanX = panX;
      initialPanY = panY;
      viewport.classList.add('is-dragging');
    });

    window.addEventListener('mousemove', function(e){
      if (!isDragging) return;
      var dx = e.clientX - dragStartX;
      var dy = e.clientY - dragStartY;
      if (Math.hypot(dx, dy) > 5) {
        hasMoved = true;
      }
      panX = initialPanX + dx;
      panY = initialPanY + dy;
      updateTransform();
    });

    window.addEventListener('mouseup', function(e){
      if (isDragging) {
        isDragging = false;
        viewport.classList.remove('is-dragging');
        // If user clicked outside the image without dragging
        if (!hasMoved && (e.target === viewport || e.target === backdrop || e.target === modal)) {
          closeModal();
        }
      }
    });

    // Touch support (mobile pinch / drag)
    var touchStartDist = 0;
    var initialTouchScale = 1;
    viewport.addEventListener('touchstart', function(e){
      if (e.touches.length === 1) {
        isDragging = true;
        hasMoved = false;
        dragStartX = e.touches[0].clientX;
        dragStartY = e.touches[0].clientY;
        initialPanX = panX;
        initialPanY = panY;
      } else if (e.touches.length === 2) {
        isDragging = false;
        touchStartDist = Math.hypot(
          e.touches[0].clientX - e.touches[1].clientX,
          e.touches[0].clientY - e.touches[1].clientY
        );
        initialTouchScale = scale;
      }
    }, { passive: true });

    viewport.addEventListener('touchmove', function(e){
      if (e.touches.length === 1 && isDragging) {
        var dx = e.touches[0].clientX - dragStartX;
        var dy = e.touches[0].clientY - dragStartY;
        if (Math.hypot(dx, dy) > 5) hasMoved = true;
        panX = initialPanX + dx;
        panY = initialPanY + dy;
        updateTransform();
      } else if (e.touches.length === 2 && touchStartDist > 0) {
        var currentDist = Math.hypot(
          e.touches[0].clientX - e.touches[1].clientX,
          e.touches[0].clientY - e.touches[1].clientY
        );
        var factor = currentDist / touchStartDist;
        var newScale = initialTouchScale * factor;
        if (newScale >= 0.4 && newScale <= 6) {
          scale = newScale;
          updateTransform();
        }
      }
    }, { passive: true });

    viewport.addEventListener('touchend', function(e){
      if (isDragging) {
        isDragging = false;
        if (!hasMoved && (e.target === viewport || e.target === backdrop)) {
          closeModal();
        }
      }
      if (e.touches.length < 2) {
        touchStartDist = 0;
      }
    });
  }
})();


/* ---------- bloco 4 de 4 ---------- */

// Circuit Breaker Simulator Controller
(function(){
  var lab=document.getElementById("circuitLab");
  if(!lab)return;
  var nodes=[
    document.getElementById("cn1"),
    document.getElementById("cn2"),
    document.getElementById("cn3"),
    document.getElementById("cn4"),
    document.getElementById("cn5")
  ];
  var hud=document.getElementById("circuitHud");
  var btnOk=document.getElementById("btnCircuitOk");
  var btnFail=document.getElementById("btnCircuitFail");
  var btnTrip=document.getElementById("btnCircuitTrip");
  var btnHalf=document.getElementById("btnCircuitHalfOpen");
  var btnReset=document.getElementById("btnCircuitReset");
  var timer=null;

  var state = "CLOSED"; // CLOSED, OPEN, HALF_OPEN
  var windowCalls = []; // booleans: true = success, false = fail
  var windowSize = 10;

  function updateNodeDisplay(){
    var stateEl = document.querySelector("#cn2 .cn-val");
    if(stateEl){
      if(state === "CLOSED"){
        stateEl.innerHTML = '<span style="color:var(--teal)">CLOSED (Fechado)</span>';
      } else if(state === "OPEN"){
        stateEl.innerHTML = '<span style="color:var(--rose)">OPEN (Aberto - Falha Rápida)</span>';
      } else {
        stateEl.innerHTML = '<span style="color:var(--gold)">HALF-OPEN (Meio Aberto)</span>';
      }
    }

    var winEl = document.querySelector("#cn3 .cn-val");
    if(winEl){
      var fails = windowCalls.filter(function(x){return !x;}).length;
      var rate = windowCalls.length ? Math.round((fails / windowCalls.length) * 100) : 0;
      var icons = windowCalls.map(function(x){return x ? '🟩' : '🟥';}).join('');
      winEl.innerHTML = (icons || '⚪⚪⚪⚪⚪') + '<br><small>Erro: ' + rate + '% (' + fails + '/' + windowCalls.length + ')</small>';
    }
  }

  function clearState(){
    if(timer)clearTimeout(timer);
    nodes.forEach(function(n){
      if(!n)return;
      n.className="cl-node";
    });
    updateNodeDisplay();
  }

  function setHud(lines){
    if(!hud)return;
    hud.innerHTML=lines.map(function(l){
      return '<div class="ch-l '+(l.cls||"ch-info")+'">'+l.txt+'</div>';
    }).join("");
    hud.scrollTop=hud.scrollHeight;
  }

  function runScenario(steps, callback){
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
        timer=setTimeout(next, cur.delay||750);
      } else {
        if(callback) callback();
      }
    }
    next();
  }

  if(btnOk) btnOk.addEventListener("click",function(){
    if(state === "OPEN"){
      runScenario([
        {node:0, logs:[{cls:"ch-info",txt:"[Client Gateway] Requisição GET /pedidos/123 recebida."}], delay:500},
        {node:1, status:"err", logs:[{cls:"ch-err",txt:"⚡ [CircuitBreaker OPEN] Circuito está ABERTO! Chamada downstream BLOQUEADA sem tocar na rede!"}], delay:600},
        {node:4, status:"ok", logs:[{cls:"ch-ok",txt:"🛡️ [Fallback Executado] Retorna dados do cache local Redis ou resposta parcial em 1ms (Sem esgotar threads!)."}], delay:500}
      ]);
      return;
    }

    windowCalls.push(true);
    if(windowCalls.length > windowSize) windowCalls.shift();
    updateNodeDisplay();

    if(state === "HALF_OPEN"){
      var successes = windowCalls.filter(function(x){return x;}).length;
      if(successes >= 3){
        state = "CLOSED";
        windowCalls = [true, true, true];
      }
    }

    runScenario([
      {node:0, logs:[{cls:"ch-info",txt:"[Client Gateway] Requisição GET /pedidos/checkout disparada."}], delay:500},
      {node:1, status:"ok", logs:[{cls:"ch-ok",txt:"[Resilience4j CB] Estado: " + state + ". Requisição autorizada a prosseguir."}], delay:600},
      {node:2, status:"ok", logs:[{cls:"ch-ok",txt:"[Sliding Window] Janela atualizada: Sucesso registrado (200 OK, 38ms)."}], delay:650},
      {node:3, status:"ok", logs:[{cls:"ch-ok",txt:"[Downstream Service] Microsserviço de Pagamentos respondeu com sucesso!"}], delay:500}
    ], updateNodeDisplay);
  });

  if(btnFail) btnFail.addEventListener("click",function(){
    if(state === "OPEN"){
      runScenario([
        {node:0, logs:[{cls:"ch-info",txt:"[Client Gateway] Requisição recebida."}], delay:500},
        {node:1, status:"err", logs:[{cls:"ch-err",txt:"⚡ [Fail-Fast] CB já está OPEN! Call downstream nem é disparada. Economia imediata de socket/thread."}], delay:600},
        {node:4, status:"ok", logs:[{cls:"ch-ok",txt:"🛡️ [Fallback Ativado] Degradação graciosa entregue ao cliente."}], delay:500}
      ]);
      return;
    }

    windowCalls.push(false);
    if(windowCalls.length > windowSize) windowCalls.shift();
    
    var fails = windowCalls.filter(function(x){return !x;}).length;
    var rate = Math.round((fails / windowCalls.length) * 100);

    var willTrip = (rate >= 50 && windowCalls.length >= 5) || (state === "HALF_OPEN");

    runScenario([
      {node:0, logs:[{cls:"ch-warn",txt:"[Client Gateway] Requisição POST /pedidos/pagar disparada."}], delay:500},
      {node:1, status:"warn", logs:[{cls:"ch-info",txt:"[Resilience4j CB] Estado: " + state + ". Enviando chamada ao downstream..."}], delay:600},
      {node:3, status:"err", logs:[{cls:"ch-err",txt:"💥 [Downstream Falhou] GatewayTimeout (504) ou Connection Refused no serviço de pagamentos!"}], delay:700},
      {node:2, status:"err", logs:[{cls:"ch-err",txt:"[Sliding Window] Erro registrado. Taxa de falha calculada: " + rate + "% (limiar tolerado: 50%)."}], delay:750},
      {node:4, status:"ok", logs:[{cls:"ch-warn",txt:"🛡️ [Fallback Executado] Mensagem enviada para Dead Letter Queue / Outbox para processamento assíncrono posterior."}], delay:500}
    ], function(){
      if(willTrip){
        state = "OPEN";
        setHud([{cls:"ch-err",txt:"🚨 [CIRCUITO DISPAROU -> OPEN] Taxa de falha excedeu 50%! O Circuit Breaker abriu! Próximas chamadas falharão instantaneamente sem sobrecarregar o serviço agonizante."}]);
      }
      updateNodeDisplay();
    });
  });

  if(btnTrip) btnTrip.addEventListener("click",function(){
    state = "OPEN";
    windowCalls = [false, false, false, false, false, false];
    updateNodeDisplay();
    runScenario([
      {node:1, status:"err", logs:[{cls:"ch-err",txt:"🚨 [DISPARO FORÇADO] Circuit Breaker alterado para estado OPEN!"}], delay:600},
      {node:2, status:"err", logs:[{cls:"ch-err",txt:"[Sliding Window] Taxa de erro: 100%. Limiar violado!"}], delay:600},
      {node:4, status:"ok", logs:[{cls:"ch-ok",txt:"🛡️ [Proteção Ativa] Todos os novos requests são desviados para o Fallback em <2ms. Protege threads do tomcat contra travamento por timeout!"}], delay:500}
    ]);
  });

  if(btnHalf) btnHalf.addEventListener("click",function(){
    state = "HALF_OPEN";
    windowCalls = [];
    updateNodeDisplay();
    runScenario([
      {node:1, status:"warn", logs:[{cls:"ch-warn",txt:"⏱️ [WaitDurationInOpenState Esgotado] Transição de OPEN -> HALF-OPEN."}], delay:650},
      {node:2, status:"warn", logs:[{cls:"ch-info",txt:"[Trial Probe Mode] Limite de 3 chamadas de teste (permittedNumberOfCallsInHalfOpenState=3)."}], delay:700},
      {node:0, status:"ok", logs:[{cls:"ch-ok",txt:"Envie requisições de sucesso (btn Verde) para restaurar o circuito para CLOSED, ou falha (btn Vermelho) para reabrir imediatamente."}], delay:500}
    ]);
  });

  if(btnReset) btnReset.addEventListener("click",function(){
    state = "CLOSED";
    windowCalls = [true, true, true, true];
    clearState();
    setHud([{cls:"ch-info",txt:"[Circuit Breaker Resetado] Estado: CLOSED. Janela limpa. Pronto para simulação."}]);
  });

  updateNodeDisplay();
})();
