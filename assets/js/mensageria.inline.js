/* Extraido de trilhas/mensageria.html para tirar o JS do caminho critico de renderizacao.
 * Carregado com <script defer>: roda depois do HTML ser analisado, na mesma
 * ordem em que os blocos apareciam no documento.
 * Gerado por scripts/extrai-js-inline.mjs. Edite o HTML de origem, nao aqui. */

/* ---------- bloco 1 de 4 ---------- */

function W(h,inner){return '<figure class="dg"><svg viewBox="0 0 340 '+h+'" xmlns="http://www.w3.org/2000/svg">'+inner+'</svg></figure>';}
var DG={
 amqp:W(150,'<rect x="4" y="10" width="62" height="30" rx="7" class="b2"/><text x="35" y="29" class="bs">producer</text><rect x="88" y="10" width="164" height="112" rx="9" class="b3"/><text x="170" y="24" class="bs">broker · vhost</text><rect x="98" y="34" width="64" height="26" rx="6" class="b4"/><text x="130" y="51" class="bs">exchange</text><rect x="98" y="76" width="64" height="26" rx="6" class="b1"/><text x="130" y="93" class="bs">queue A</text><rect x="176" y="76" width="64" height="26" rx="6" class="b1"/><text x="208" y="93" class="bs">queue B</text><path d="M130,60 L130,74" class="l"/><path d="M130,76 L126,68 L134,68 Z" class="h"/><path d="M150,60 L204,74" class="l"/><path d="M208,76 L199,72 L203,66 Z" class="h"/><text x="170" y="70" class="bs">binding</text><rect x="274" y="76" width="62" height="26" rx="6" class="b2"/><text x="305" y="93" class="bs">consumer</text><path d="M66,25 L86,25" class="l"/><path d="M88,25 L80,21 L80,29 Z" class="h"/><path d="M240,89 L272,89" class="lt"/><path d="M274,89 L266,85 L266,93 Z" class="ht"/><text x="170" y="140" class="bs">o producer NUNCA publica numa fila — publica num exchange</text>'),
 exch:W(160,'<text x="52" y="14" class="bs">direct</text><rect x="10" y="20" width="84" height="22" rx="6" class="b4"/><text x="52" y="35" class="bs">chave = \'pago\'</text><rect x="10" y="52" width="38" height="20" rx="5" class="b1"/><text x="29" y="66" class="bs">pago</text><rect x="56" y="52" width="38" height="20" rx="5" class="bx"/><text x="75" y="66" class="bs">novo</text><path d="M40,42 L31,50" class="lt"/><text x="170" y="14" class="bs">topic</text><rect x="128" y="20" width="84" height="22" rx="6" class="b4"/><text x="170" y="35" class="bs">pedido.*.br</text><rect x="128" y="52" width="38" height="20" rx="5" class="b1"/><text x="147" y="66" class="bs">✓</text><rect x="174" y="52" width="38" height="20" rx="5" class="b1"/><text x="193" y="66" class="bs">✓</text><path d="M158,42 L149,50" class="lt"/><path d="M182,42 L191,50" class="lt"/><text x="288" y="14" class="bs">fanout</text><rect x="246" y="20" width="84" height="22" rx="6" class="b4"/><text x="288" y="35" class="bs">ignora a chave</text><rect x="246" y="52" width="24" height="20" rx="5" class="b1"/><rect x="276" y="52" width="24" height="20" rx="5" class="b1"/><rect x="306" y="52" width="24" height="20" rx="5" class="b1"/><path d="M270,42 L260,50" class="lt"/><path d="M288,42 L288,50" class="lt"/><path d="M306,42 L316,50" class="lt"/><text x="170" y="98" class="bt">a diferença é só a REGRA de casamento</text><text x="170" y="116" class="bs">direct: igualdade exata · topic: * = uma palavra, # = várias</text><text x="170" y="132" class="bs">fanout: copia para todas as filas ligadas</text><text x="170" y="150" class="bs">headers: casa por atributo, não por routing key</text>'),
 ack:W(150,'<rect x="6" y="16" width="56" height="26" rx="6" class="b3"/><text x="34" y="33" class="bs">na fila</text><rect x="84" y="16" width="70" height="26" rx="6" class="b4"/><text x="119" y="33" class="bs">unacked</text><rect x="176" y="16" width="70" height="26" rx="6" class="b1"/><text x="211" y="33" class="bs">processando</text><rect x="268" y="16" width="66" height="26" rx="6" class="b1"/><text x="301" y="33" class="bs">ack → some</text><path d="M62,29 L82,29" class="l"/><path d="M84,29 L76,25 L76,33 Z" class="h"/><path d="M154,29 L174,29" class="l"/><path d="M176,29 L168,25 L168,33 Z" class="h"/><path d="M246,29 L266,29" class="lt"/><path d="M268,29 L260,25 L260,33 Z" class="ht"/><path d="M211,42 C211,66 100,70 119,44" class="lr d"/><path d="M119,42 L115,50 L124,49 Z" class="hr"/><text x="170" y="80" class="bs">morreu aqui? volta para a fila (redelivered=true)</text><rect x="60" y="94" width="220" height="34" rx="8" class="b3"/><text x="170" y="110" class="bt">a janela perigosa</text><text x="170" y="123" class="bs">entre o commit no banco e o ack no broker</text><text x="170" y="144" class="bs">é por isso que o consumidor PRECISA ser idempotente</text>'),
 dlq:W(178,'<rect x="8" y="14" width="76" height="26" rx="7" class="b1"/><text x="46" y="31" class="bs">fila principal</text><rect x="132" y="14" width="76" height="26" rx="7" class="b2"/><text x="170" y="31" class="bs">worker</text><path d="M84,27 L130,27" class="l"/><path d="M132,27 L124,23 L124,31 Z" class="h"/><rect x="252" y="14" width="80" height="26" rx="7" class="b3"/><text x="292" y="31" class="bs">falhou?</text><path d="M208,27 L250,27" class="l"/><path d="M252,27 L244,23 L244,31 Z" class="h"/><rect x="196" y="60" width="136" height="26" rx="7" class="b4"/><text x="264" y="77" class="bs">transitória → retry c/ backoff</text><path d="M292,40 L280,58" class="lt"/><path d="M278,60 L286,57 L284,64 Z" class="ht"/><rect x="196" y="98" width="136" height="26" rx="7" class="b5"/><text x="264" y="115" class="bs">permanente → DLQ direto</text><path d="M300,40 L318,96" class="lr"/><path d="M320,98 L318,90 L312,94 Z" class="hr"/><rect x="8" y="60" width="150" height="26" rx="7" class="b3"/><text x="83" y="77" class="bs">fila de espera (TTL + DLX)</text><path d="M196,73 L160,73" class="l d"/><path d="M158,73 L166,69 L166,77 Z" class="h"/><path d="M46,60 L46,42" class="lt"/><path d="M46,40 L42,48 L51,48 Z" class="ht"/><rect x="8" y="120" width="150" height="26" rx="7" class="b5"/><text x="83" y="137" class="bs">parking lot · investigação humana</text><path d="M196,111 L160,131" class="lr"/><path d="M158,133 L166,129 L166,136 Z" class="hr"/><text x="170" y="168" class="bs">retry infinito não é resiliência — é um laço com alarme desligado</text>'),
 outbox:W(168,'<rect x="8" y="16" width="150" height="76" rx="9" class="b3"/><text x="83" y="32" class="bs">UMA transação local</text><rect x="18" y="40" width="130" height="22" rx="6" class="b1"/><text x="83" y="55" class="bs">INSERT pedido</text><rect x="18" y="66" width="130" height="20" rx="6" class="b1"/><text x="83" y="80" class="bs">INSERT outbox(evento)</text><rect x="8" y="104" width="150" height="26" rx="7" class="b2"/><text x="83" y="121" class="bs">relay lê outbox</text><path d="M83,92 L83,102" class="l"/><path d="M83,104 L79,96 L88,96 Z" class="h"/><rect x="192" y="104" width="66" height="26" rx="7" class="b4"/><text x="225" y="121" class="bs">broker</text><path d="M158,117 L190,117" class="lt"/><path d="M192,117 L184,113 L184,121 Z" class="ht"/><rect x="272" y="104" width="60" height="26" rx="7" class="b1"/><text x="302" y="121" class="bs">consumidor</text><path d="M258,117 L270,117" class="lt"/><rect x="192" y="16" width="140" height="70" rx="9" class="b5"/><text x="262" y="34" class="bt">sem outbox</text><text x="262" y="50" class="bs">commit no banco ✓</text><text x="262" y="64" class="bs">publish falhou ✗</text><text x="262" y="78" class="bs">→ o evento nunca existiu</text><text x="170" y="158" class="bs">o relay publica at-least-once → o consumidor tem que ser idempotente</text>'),
 comp:W(140,'<rect x="8" y="46" width="76" height="30" rx="8" class="b4"/><text x="46" y="65" class="bs">fila pedidos</text><rect x="140" y="12" width="76" height="26" rx="7" class="b1"/><text x="178" y="29" class="bs">worker 1</text><rect x="140" y="48" width="76" height="26" rx="7" class="b1"/><text x="178" y="65" class="bs">worker 2</text><rect x="140" y="84" width="76" height="26" rx="7" class="b1"/><text x="178" y="101" class="bs">worker 3</text><path d="M84,58 L138,26" class="lt"/><path d="M140,25 L131,26 L135,32 Z" class="ht"/><path d="M84,61 L138,61" class="lt"/><path d="M140,61 L132,57 L132,65 Z" class="ht"/><path d="M84,64 L138,98" class="lt"/><path d="M140,99 L132,94 L129,101 Z" class="ht"/><text x="272" y="40" class="bs">cada mensagem vai</text><text x="272" y="54" class="bs">para UM worker só</text><text x="272" y="72" class="bs">dobrar workers ≈</text><text x="272" y="86" class="bs">dobrar a vazão</text><text x="170" y="130" class="bs">e é por isso que ordem global some assim que há mais de um consumidor</text>')
};

var T=[
{g:"01",n:"Por que mensageria existe",s:"quando a fila resolve — e quando ela só adia o problema",c:"var(--purple)",cs:"var(--purple-soft)",items:[
 {t:"Síncrono versus assíncrono",x:"espere a resposta agora ou aceite processamento posterior",oq:"Síncrono é ligar e esperar a pessoa responder. Assíncrono é deixar um recado e seguir a vida.",ps:"Decidir o que o cliente precisa esperar.",cf:"Consultar o preço precisa de resposta na hora. Enviar o e-mail da compra não precisa. Só ponha na fila o que pode ficar pronto depois, e mostre ao cliente em que pé está.",ex:"POST /orders → 202 Accepted + orderId\norder.created → fila de faturamento"},
 {t:"Comando, evento e mensagem",x:"intenção e fato não são a mesma coisa",oq:"O comando pede que algo seja feito. O evento conta que algo já aconteceu.",ps:"Deixar claro quem é responsável pelo quê.",cf:"EmitirNota vai para um destino só, que pode recusar. PedidoPago vai para quem quiser saber. Use verbo de ordem no comando e passado no evento.",ex:"CapturePayment {orderId}\nPaymentAuthorized {paymentId, orderId, occurredAt}"},
 {t:"Broker e desacoplamento temporal",x:"o intermediário que recebe, roteia e entrega",oq:"O programa que recebe as mensagens, guarda e entrega.",ps:"Quem envia não precisa que quem recebe esteja ligado.",cf:"Se o serviço de e-mail cai, as mensagens esperam. Mas os dois lados ainda dependem do mesmo formato de mensagem.",ex:"publisher → exchange → binding → queue → consumer"},
 {t:"Fila e competing consumers",x:"uma mensagem de trabalho é entregue a um consumidor da fila",dg:"comp",oq:"Várias cópias do mesmo serviço leem uma fila só, e cada mensagem vai para uma delas.",ps:"Terminar mais rápido com mais cópias.",cf:"Cada serviço diferente tem a sua fila. Cópias do mesmo serviço dividem uma. Se cada cópia tiver a própria fila, o trabalho sai repetido.",ex:"billing.q → billing-1 | billing-2 | billing-3"},
 {t:"Garantias de entrega",x:"at-most-once e at-least-once são resultados do protocolo completo",oq:"O que pode acontecer com uma mensagem: sumir ou chegar repetida.",ps:"Preparar o código para o caso certo.",cf:"Com as confirmações ligadas, ela não some, mas pode repetir. Por isso, quem recebe precisa saber lidar com a mesma mensagem duas vezes.",ex:"confirm publisher + durable quorum queue + manual ack + idempotency"},
 {t:"Quando não usar RabbitMQ",x:"a ferramenta tem formato de trabalho e custo",oq:"Casos em que uma chamada direta ou um banco resolve melhor.",ps:"Uma fila é mais uma coisa para cuidar.",cf:"Precisa da resposta agora? Chame direto. Quer consultar depois? Use o banco. Quer reler tudo desde o começo? Veja o Kafka.",ex:"Pergunta: preciso buffer, fanout, retry desacoplado ou independência temporal?"}
]},
{g:"02",n:"O modelo AMQP",s:"connection, channel, vhost: as fronteiras que tudo usa",c:"var(--blue)",cs:"var(--blue-soft)",items:[
 {t:"AMQP 0-9-1 e modelo RabbitMQ",x:"o protocolo usado pelos clientes clássicos do rabbitmq",dg:"amqp",oq:"A linguagem que a sua aplicação e o RabbitMQ usam para conversar.",ps:"Os erros e as garantias aparecem com os nomes dela.",cf:"Ela define a troca, a fila, a ligação entre as duas e a confirmação. O Spring esconde boa parte, mas a mensagem de erro não. O nome completo é AMQP 0-9-1, diferente do AMQP 1.0.",ex:"basic.publish(exchange, routingKey, properties, body)\nbasic.deliver → basic.ack"},
 {t:"Node, cluster, vhost e usuário",x:"fronteiras administrativas do broker",oq:"O nó é uma máquina com RabbitMQ. O vhost é uma divisão dentro dele, com filas e permissões próprias.",ps:"Separar aplicações sem instalar outro.",cf:"Dê um usuário a cada aplicação, com acesso só ao que é dela. Não use o usuário guest em produção.",ex:"docker run -d --name rabbit -p 5672:5672 -p 15672:15672 rabbitmq:management\nrabbitmqctl list_vhosts"},
 {t:"TCP connection",x:"recurso caro e duradouro por aplicação",oq:"A ligação de rede entre a aplicação e o RabbitMQ.",ps:"Abrir uma por mensagem deixa tudo lento.",cf:"Abra uma e mantenha. As duas pontas trocam um sinal de tempos em tempos para saber se a outra ainda está lá. O Spring já cuida disso.",ex:"spring.rabbitmq.addresses=localhost:5672\nspring.rabbitmq.requested-heartbeat=30s"},
 {t:"Channel",x:"sessão lógica multiplexada na connection",oq:"Um caminho dentro da conexão. Uma conexão leva vários.",ps:"Várias threads trabalham sem abrir várias conexões.",cf:"Cada thread usa o seu. A confirmação de uma mensagem precisa voltar pelo mesmo canal em que ela chegou.",ex:"rabbitTemplate.execute(channel -> {\n  channel.confirmSelect();\n  return null;\n});"},
 {t:"Anatomia da mensagem",x:"body mais propriedades que viabilizam operação",oq:"O conteúdo e a etiqueta: identificador, tipo, data e código da operação.",ps:"Achar, conferir e não repetir uma mensagem.",cf:"Ponha sempre um identificador único e o formato do conteúdo. Mande só o necessário, em JSON, e não uma entidade do banco.",ex:"{eventId, type, version, occurredAt, correlationId, data}"},
 {t:"Declaração de topologia",x:"criar recursos de forma idempotente e compatível",oq:"A aplicação diz quais filas e trocas precisa, e o RabbitMQ cria se não existir.",ps:"Um ambiente novo já nasce pronto.",cf:"Se a fila já existe com outra configuração, dá erro. Para mudar, crie uma nova, passe as mensagens e apague a antiga.",ex:"@Bean Queue billing(){ return QueueBuilder.durable(\"billing.q\").build(); }"}
]},
{g:"03",n:"Exchanges, bindings e rotas",s:"o produtor publica intenção; a topologia decide quem recebe",c:"var(--teal)",cs:"var(--teal-soft)",items:[
 {t:"Binding e routing key",x:"a regra que liga uma origem a um destino",oq:"O binding liga a troca à fila. A routing key é a etiqueta da mensagem.",ps:"Quem envia não precisa saber o nome das filas.",cf:"A troca compara a etiqueta com as ligações e entrega em todas as filas que combinam. Pode ser nenhuma.",ex:"orders.x --[order.created]--> billing.q\norders.x --[order.*]--> audit.q"},
 {t:"Direct exchange",x:"correspondência exata da routing key",dg:"exch",oq:"Entrega só quando a etiqueta é exatamente igual.",ps:"Destinos fixos, como \"nota\" ou \"etiqueta\".",cf:"Se duas filas pedem a mesma etiqueta, cada uma recebe uma cópia. Para dividir o trabalho, use uma fila só com vários leitores.",ex:"payments.x: payment.capture → capture.q\npayments.x: payment.refund → refund.q"},
 {t:"Topic exchange",x:"padrões hierárquicos em palavras",oq:"Entrega por um padrão na etiqueta.",ps:"Receber tudo sobre pedidos sem listar cada caso.",cf:"As palavras são separadas por ponto. O * vale por uma palavra, e o #, por várias. pedido.* pega pedido.pago, mas não pedido.item.trocado.",ex:"orders.topic\norder.* → lifecycle.q\norder.# → audit.q\n*.failed → alert.q"},
 {t:"Fanout exchange",x:"uma cópia para cada destino ligado",oq:"Entrega uma cópia para todas as filas ligadas.",ps:"Avisar vários serviços do mesmo fato.",cf:"A etiqueta não importa. Cada serviço precisa ter a própria fila, senão um pega a mensagem do outro.",ex:"order.events → billing.q + email.q + analytics.q"},
 {t:"Headers exchange",x:"roteamento por propriedades do header",oq:"Escolhe o destino por campos do cabeçalho, não pela etiqueta.",ps:"Quando a escolha depende de duas ou três informações.",cf:"Você diz se precisa combinar todas ou só uma. É pouco usado, porque a troca por padrão costuma ser mais clara.",ex:"x-match=all, country=BR, tier=gold → vip-br.q"},
 {t:"Default, alternate e rota ausente",x:"toda publicação precisa de destino observável",oq:"O que acontece quando nenhuma fila quer a mensagem.",ps:"Um nome errado faz a mensagem sumir sem aviso.",cf:"Ligue a opção mandatory para receber de volta o que não teve destino, ou defina uma troca reserva que guarde essas mensagens.",ex:"rabbitTemplate.setMandatory(true);\n// ReturnCallback registra exchange, key e replyText"}
]},
{g:"04",n:"Publicação confiável",s:"escrever no socket não prova que o broker aceitou",c:"var(--green)",cs:"var(--green-soft)",items:[
 {t:"Durabilidade e persistência",x:"topologia e mensagem sobrevivem por condições diferentes",oq:"Dois cuidados: a fila continuar existindo e a mensagem ser gravada em disco.",ps:"Não perder nada quando o RabbitMQ reinicia.",cf:"Um não vale sem o outro. E ainda falta o terceiro: quem envia esperar a confirmação de que a mensagem foi aceita.",ex:"MessageProperties.setDeliveryMode(PERSISTENT);\nQueueBuilder.durable(\"billing.q\").quorum().build();"},
 {t:"Publisher confirms",x:"o broker confirma aceitação de cada publicação",oq:"O RabbitMQ avisa que recebeu e guardou.",ps:"Sem isso, você não sabe se a mensagem chegou.",cf:"Marque como enviada só depois do aviso. Se ele não vier, mande de novo, com o mesmo identificador, porque talvez a primeira tenha chegado.",ex:"spring.rabbitmq.publisher-confirm-type=correlated\nrabbitTemplate.convertAndSend(exchange,key,event,new CorrelationData(eventId));"},
 {t:"Returns e mandatory",x:"aceito pelo exchange não significa roteado",oq:"A mensagem volta para quem enviou quando não há fila para ela.",ps:"Descobrir uma ligação que faltou.",cf:"A confirmação pode vir positiva mesmo assim, porque a troca aceitou. São duas perguntas: foi aceita? Teve destino? Confira as duas.",ex:"spring.rabbitmq.publisher-returns=true\nspring.rabbitmq.template.mandatory=true"},
 {t:"Confirms assíncronos e batching",x:"segurança sem serializar todo throughput",oq:"Enviar várias e receber as confirmações aos poucos.",ps:"Segurança sem parar a cada mensagem.",cf:"Guarde a lista das que esperam resposta e limite o tamanho dela. Se encher, pare de enviar até as confirmações chegarem.",ex:"ConcurrentHashMap<String, Pending> inflight;\n// remove no ConfirmCallback; timeout vai ao outbox"},
 {t:"Schema, envelope e evolução",x:"o contrato precisa sobreviver a deploys independentes",oq:"O formato da mensagem e como ele muda com o tempo.",ps:"Um serviço atualiza hoje, e o outro, só semana que vem.",cf:"Acrescentar um campo opcional não quebra ninguém. Tirar ou renomear quebra. Nesse caso, publique uma versão nova ao lado da antiga.",ex:"{\"eventId\":\"...\",\"type\":\"OrderCreated\",\"version\":2,\"data\":{\"orderId\":\"...\"}}"},
 {t:"Conexões, fluxo e backpressure no produtor",x:"se o broker desacelera, o produtor também precisa se proteger",oq:"O que fazer quando o RabbitMQ não dá conta.",ps:"Quem envia sem parar enche a própria memória.",cf:"Limite quantas ficam esperando confirmação. As que sobram ficam gravadas no banco e saem depois.",ex:"inflight <= 5_000\nconfirm_timeout = 5s\nretry com backoff + jitter"}
]},
{g:"05",n:"Consumo, ack e fluxo",s:"quem decide quando a mensagem sai da fila é o consumidor",c:"var(--amber)",cs:"var(--amber-soft)",items:[
 {t:"Consumer e delivery push",x:"o broker envia mensagens para um consumidor registrado",oq:"O RabbitMQ manda as mensagens para quem se inscreveu.",ps:"Não precisa ficar perguntando se chegou algo.",cf:"A sua aplicação registra um método, e ele é chamado a cada mensagem. Se a conexão cai, é preciso se inscrever de novo, e o Spring faz isso.",ex:"@RabbitListener(queues=\"billing.q\")\nvoid handle(OrderCreated event) { ... }"},
 {t:"Ack manual",x:"remova a mensagem somente depois do efeito necessário",dg:"ack",oq:"Avisar que terminou só depois de terminar.",ps:"Se a aplicação cair no meio, a mensagem volta.",cf:"Grave no banco e só então confirme. Se confirmar antes e cair, o trabalho se perde.",ex:"channel.basicAck(tag, false);\n// somente após salvar idempotentemente"},
 {t:"Nack, reject e requeue",x:"falha precisa de uma decisão explícita",oq:"Dizer que não deu certo: devolver para a fila ou tirar dela.",ps:"Separar o erro que passa do que não passa.",cf:"Se devolver na hora uma mensagem com defeito, ela volta na mesma hora, sem parar. Conte as tentativas e, no limite, mande para a fila de erros.",ex:"channel.basicNack(tag,false,false); // vai para DLX se configurada"},
 {t:"Prefetch",x:"limite de deliveries ainda não confirmadas",oq:"Quantas mensagens cada leitor pega antes de confirmar.",ps:"Um leitor lento não segura o trabalho dos outros.",cf:"Se a tarefa demora, use um número baixo. Se é rápida, um maior evita esperas. Ajuste medindo.",ex:"spring.rabbitmq.listener.simple.prefetch=20\nspring.rabbitmq.listener.simple.concurrency=4"},
 {t:"Concorrência de consumidores",x:"paralelismo dentro de uma fila",oq:"Quantos leitores trabalham ao mesmo tempo na mesma fila.",ps:"Esvaziar a fila mais rápido.",cf:"Aumente até o próximo limite, que costuma ser o banco. Passar disso só muda a espera de lugar.",ex:"concurrency=3\nmax-concurrency=12\nprefetch=10"},
 {t:"Ordenação",x:"fifo tem escopo e quebra com paralelismo/redelivery",oq:"As mensagens saem em ordem, mas podem terminar fora dela.",ps:"Um pedido cancelado pode ser tratado antes de ser criado.",cf:"Com vários leitores, um termina antes do outro. Ponha um número de versão no evento e ignore o que chegar atrasado.",ex:"aggregateId=order-42, sequence=7\nconsumer aplica somente se sequence > lastSequence"}
]},
{g:"06",n:"Retry, DLQ e poison message",s:"classifique a falha antes de repetir",c:"var(--red)",cs:"var(--red-soft)",items:[
 {t:"Taxonomia de falhas",x:"repetir só funciona quando a falha pode mudar",oq:"Dois tipos de erro: o que passa sozinho e o que não passa.",ps:"Tentar de novo só ajuda no primeiro.",cf:"O banco fora do ar passa, então tente depois. Um CPF inválido não passa, então mande direto para a fila de erros.",ex:"TimeoutException → retry\nValidationException → DLQ\nDuplicateEvent → ack sem novo efeito"},
 {t:"Backoff exponencial e jitter",x:"espaçar tentativas para dar tempo de recuperação",oq:"Esperar cada vez mais entre as tentativas.",ps:"Dar tempo para o outro lado se recuperar.",cf:"Espere 1, 2, 4, 8 segundos, com um pouco de acaso, para que nem todos voltem juntos. Defina um máximo de tentativas.",ex:"1s, 2s, 4s, 8s + jitter; máximo 5 tentativas / 60s"},
 {t:"TTL + DLX para retry atrasado",x:"mover a mensagem para uma fila de espera antes de tentar novamente",oq:"Uma fila de espera antes de tentar de novo.",ps:"Esperar sem deixar um leitor parado.",cf:"A mensagem entra ali com um prazo. Quando ele vence, ela volta para a fila principal. Use uma fila para cada tempo de espera.",ex:"orders.q → orders.retry.10s (TTL) → orders.x → orders.q"},
 {t:"Dead Letter Queue",x:"destino analisável para mensagens não processadas",dg:"dlq",oq:"A fila das mensagens que não deram certo.",ps:"Guardar o que falhou para alguém olhar.",cf:"Precisa de um aviso e de um responsável. Descubra a causa, corrija e só então mande de volta.",ex:"orders.q --nack--> orders.dlx --> orders.dlq"},
 {t:"Poison message e parking lot",x:"a mesma mensagem falha repetidamente de forma determinística",oq:"Uma mensagem que falha sempre, não importa quantas vezes tente.",ps:"Ela atrasa todas as outras.",cf:"Depois de algumas tentativas, tire do caminho e guarde junto o motivo e o identificador.",ex:"attempt >= 5 → parking.q\nerrorCode=UNSUPPORTED_CURRENCY"},
 {t:"Timeout, cancelamento e shutdown",x:"processamento tem prazo e precisa sair com segurança",oq:"O prazo de cada tarefa e o jeito certo de desligar.",ps:"Publicar uma versão nova sem perder trabalho.",cf:"Ao desligar, a aplicação para de pegar mensagens e termina as que já pegou. O que não terminar volta para a fila.",ex:"timeout downstream=2s\nshutdown grace=30s\nmanual ack após commit"}
]},
{g:"07",n:"Duplicidade e consistência",s:"at-least-once implica redelivery — desenhe para isso",c:"var(--orange)",cs:"var(--orange-soft)",items:[
 {t:"At-most, at-least e o mito do exactly-once",x:"a garantia precisa incluir broker, banco e efeito externo",oq:"A promessa de \"exatamente uma vez\".",ps:"Não confiar em algo que a fila não garante.",cf:"Você grava no banco e cai antes de confirmar. A mensagem volta, e o trabalho se repetiria. Quem resolve é o seu código, ao reconhecer a repetida.",ex:"eventId 7 → INSERT processed_event UNIQUE\ncrash\nredelivery eventId 7 → conflito → ack"},
 {t:"Idempotência de efeito",x:"repetir a operação produz o mesmo estado observável",oq:"Tratar a mesma mensagem duas vezes dá o mesmo resultado.",ps:"Não cobrar o cliente em dobro.",cf:"Grave o identificador em uma coluna que não aceita repetido, na mesma transação. Só conferir antes não basta, porque duas podem conferir ao mesmo tempo.",ex:"INSERT INTO payment(idempotency_key,status) VALUES (?,?)\nON CONFLICT (idempotency_key) DO NOTHING"},
 {t:"Inbox e deduplicação",x:"registrar recebimento junto do efeito local",oq:"Uma tabela com as mensagens já tratadas.",ps:"Um jeito só de reconhecer as repetidas.",cf:"Grave o identificador junto com o efeito. Se ele já está lá, confirme e siga. Apague os antigos depois de um tempo seguro.",ex:"BEGIN;\nINSERT INTO inbox(consumer,event_id) ...;\nUPDATE orders ...;\nCOMMIT;\nACK;"},
 {t:"Transactional Outbox",x:"estado do negócio e intenção de publicar no mesmo commit",dg:"outbox",oq:"O pedido e o aviso são gravados juntos no banco. O envio vem depois.",ps:"Não existir pedido pago sem aviso.",cf:"Outra tarefa lê os avisos pendentes, envia, espera a confirmação e marca como enviado. Se cair no meio, envia de novo.",ex:"BEGIN; INSERT orders...; INSERT outbox(event_id,payload)...; COMMIT;\nrelay → publish confirm → mark sent"},
 {t:"Saga e coreografia",x:"uma transação de negócio atravessa serviços sem commit global",oq:"Uma compra que passa por vários serviços, em passos.",ps:"Cada um grava no seu banco, sem uma transação para todos.",cf:"Se a cobrança falha, o estoque solta a reserva. Guarde em que passo a compra está, para saber onde parou.",ex:"OrderCreated → PaymentAuthorized → StockReserved\nfalha → PaymentRefundRequested"},
 {t:"Request/reply e correlationId",x:"rpc assíncrono continua tendo acoplamento de resposta",oq:"Mandar uma pergunta pela fila e esperar a resposta por outra.",ps:"Quando o outro lado só conversa por fila.",cf:"O código da pergunta volta na resposta, para saber de quem é. Ponha um prazo. Se você faz isso sempre, uma chamada HTTP é mais simples.",ex:"Object reply = rabbitTemplate.convertSendAndReceive(\"calc.x\",\"price\",request);"}
]},
{g:"08",n:"Spring AMQP e operação",s:"Spring AMQP e o broker em produção",c:"var(--pink)",cs:"var(--pink-soft)",items:[
 {t:"Spring AMQP: declarables e converter",x:"configuração explícita da topologia e do contrato java/json",oq:"As filas, trocas e ligações escritas como @Bean, e a conversão para JSON.",ps:"O desenho das filas fica junto do código.",cf:"O Spring cria o que falta ao conectar. Use o conversor de JSON, porque o formato antigo do Java é inseguro e só serve entre programas Java.",ex:"@Bean Declarables orders(){ return new Declarables(exchange,queue,binding); }\n@Bean MessageConverter json(){ return new JacksonJsonMessageConverter(); }"},
 {t:"RabbitTemplate, confirms e returns",x:"publicar com correlação e observar todos os resultados",oq:"A classe do Spring que envia mensagens.",ps:"Enviar e saber se chegou.",cf:"Mande junto um CorrelationData com o identificador do aviso. É por ele que você sabe qual foi confirmado. Só escrever no log não basta: o que falhou precisa sair de novo.",ex:"rabbitTemplate.setConfirmCallback((data,ack,cause)->...);\nrabbitTemplate.setReturnsCallback(returned->...);"},
 {t:"@RabbitListener e listener container",x:"o container administra consumers, channels e ciclo de vida",oq:"O método que recebe as mensagens.",ps:"Escrever só o tratamento, sem cuidar da conexão.",cf:"Por padrão, ele confirma quando o método termina e devolve quando dá erro. Defina quantos leitores e quantas mensagens cada um pega.",ex:"@RabbitListener(queues=\"billing.q\", ackMode=\"MANUAL\")\nvoid handle(Event e, Channel ch, Message m){ ... }"},
 {t:"Retry, recoverer e transação no Spring",x:"a exceção precisa chegar a uma política previsível",oq:"As novas tentativas dentro do Spring e o que fazer no fim delas.",ps:"Uma mensagem com defeito não volta para sempre.",cf:"Defina quantas e com que espera. No fim, mande para a fila de erros. Se você também usa filas de espera, some as tentativas dos dois.",ex:"RetryInterceptorBuilder.stateless().maxAttempts(3)\n.recoverer(new RepublishMessageRecoverer(template,\"errors.x\",\"billing.failed\"))"},
 {t:"Quorum queues, segurança e HA",x:"replicação não elimina decisões de cliente",oq:"Filas copiadas em várias máquinas e acesso protegido.",ps:"Continuar funcionando quando uma máquina cai.",cf:"Com três cópias, uma pode cair. Só use o tipo quorum para o que importa, porque ele grava mais. Use TLS e um usuário por aplicação.",ex:"QueueBuilder.durable(\"billing.q\").quorum().build();\nconfigure: ^billing\\.\nwrite: ^orders\\.x$\nread: ^billing\\.q$"},
 {t:"Monitoramento, capacidade e troubleshooting",x:"backlog é sintoma; idade e taxas contam a história",oq:"Os números para acompanhar.",ps:"Saber do atraso antes do cliente.",cf:"Olhe há quanto tempo a mensagem mais antiga espera. Muitas prontas: faltam leitores. Muitas sem confirmação: os leitores estão presos.",ex:"rabbitmq-diagnostics status\nrabbitmq-diagnostics memory_breakdown\nrabbitmqctl list_queues name messages_ready messages_unacknowledged consumers"}
]}
,
{g:"09",n:"Padrões de mensageria",s:"os desenhos que se repetem em todo sistema com fila",c:"var(--violet)",cs:"var(--violet-s)",items:[
 {t:"Publish/subscribe",x:"um publica, muitos recebem",oq:"Um envia, e vários recebem, cada um com a sua cópia.",ps:"Acrescentar um serviço sem mexer em quem envia.",cf:"Uma fila para cada serviço. Se dois dividem a mesma, cada mensagem chega só a um deles.",ex:"# uma exchange, N filas\nexchange: pedidos (topic)\n  → fila faturamento   (pedido.pago)\n  → fila notificacao   (pedido.*)\n  → fila analytics     (pedido.#)"},
 {t:"Competing consumers",x:"muitos workers, uma fila",oq:"Várias cópias do serviço dividem o trabalho de uma fila.",ps:"Dar conta de mais mensagens.",cf:"Cada mensagem vai para uma cópia. Deixe baixo o número que cada uma pega por vez, para que nenhuma fique sem trabalho.",ex:"# 4 réplicas do worker, 1 fila\n# cada mensagem vai para UMA réplica\nkubectl scale deploy worker --replicas=4\n# prefetch=1 → distribuição mais justa"},
 {t:"Request/reply",x:"pergunta e resposta pela fila",oq:"Perguntar por uma fila e receber a resposta em outra.",ps:"Quando o trabalho demora e o destino pode estar fora do ar.",cf:"A mensagem diz para onde responder e leva um código. Não transforme o sistema inteiro nisso, porque você volta a ficar esperando.",ex:"props.setReplyTo(\"amq.rabbitmq.reply-to\");\nprops.setCorrelationId(id);\n// consumidor responde para reply-to\n// solicitante casa pelo correlationId"},
 {t:"Transactional Outbox",x:"o padrão que salva a consistência",oq:"Gravar o aviso na mesma transação do pedido, e enviar depois.",ps:"Enviar dentro do @Transactional não funciona: o banco pode desfazer, e o aviso já saiu.",cf:"O aviso entra em uma tabela. Uma tarefa lê, envia e marca. Como ela pode enviar duas vezes, quem recebe precisa reconhecer a repetida.",ex:"@Transactional\nvoid pagar(Pedido p){\n  pedidoRepo.save(p);\n  outboxRepo.save(new Outbox(\"pedido.pago\", json(p)));\n}\n// relay separado lê outbox → publica → marca enviado"},
 {t:"Inbox e deduplicação",x:"o outbox do lado do consumidor",oq:"Quem recebe anota as mensagens que já tratou.",ps:"A repetida não faz efeito de novo.",cf:"O identificador e o efeito entram na mesma transação. Guardar só no cache não serve, porque ele pode ser apagado.",ex:"@Transactional\nvoid consumir(Evento e){\n  if(!inbox.registrarSeNovo(e.id())) return;\n  estoque.baixar(e.itens());\n}"},
 {t:"Saga por coreografia",x:"transação distribuída sem 2PC",oq:"Cada serviço reage ao aviso do anterior, sem um chefe.",ps:"Uma compra em vários serviços, sem travar todos.",cf:"Se um passo falha, os anteriores fazem o contrário, como devolver o dinheiro. Com mais de quatro passos, um coordenador deixa mais claro.",ex:"pedido.criado  → reserva estoque → estoque.reservado\nestoque.reservado → cobra        → pagamento.recusado\npagamento.recusado → COMPENSA: libera estoque\n                    → pedido.cancelado"},
 {t:"Claim check",x:"mensagem magra, payload gordo",oq:"O arquivo fica guardado, e a mensagem leva só o endereço.",ps:"Mensagens grandes deixam a fila lenta.",cf:"Guarde o PDF em um armazenamento e envie o nome dele. Quem recebe busca. Defina quando apagar os antigos.",ex:"// ruim: 4 MB de PDF na mensagem\n// bom:\n{\"notaId\":\"NF-8891\",\n \"url\":\"s3://notas/2026/09/NF-8891.pdf\",\n \"sha256\":\"a3f9...\"}"}
]},
{g:"10",n:"RabbitMQ em produção",s:"o que muda quando não é mais o seu laptop",c:"var(--java)",cs:"var(--java-soft)",items:[
 {t:"Cluster e vhost",x:"um broker, muitos inquilinos",oq:"O cluster é um grupo de máquinas. O vhost é a divisão de cada aplicação.",ps:"Dois times usam o mesmo RabbitMQ sem se atrapalhar.",cf:"As configurações são copiadas para todas as máquinas, mas as mensagens de uma fila comum, não. Dê uma divisão a cada aplicação.",ex:"rabbitmqctl add_vhost orderflow-prod\nrabbitmqctl set_permissions -p orderflow-prod app \\\n  \"^orderflow\\.\" \"^orderflow\\.\" \"^orderflow\\.\""},
 {t:"Quorum queues",x:"a fila replicada padrão hoje",oq:"Uma fila com cópias em várias máquinas.",ps:"Perder uma máquina sem perder mensagens.",cf:"A mensagem só é confirmada quando a maioria gravou. Use três ou cinco cópias. Com duas, perder uma já para tudo.",ex:"channel.queueDeclare(\"pedidos\", true, false, false,\n  Map.of(\"x-queue-type\",\"quorum\"));\n# ou por policy no cluster inteiro"},
 {t:"Streams",x:"quando a fila precisa virar log",oq:"Uma fila que não apaga o que foi lido.",ps:"Reler o passado e ter vários leitores separados.",cf:"Cada leitor guarda onde parou. As mensagens saem por idade ou tamanho. Para dividir tarefas, a fila comum ainda é melhor.",ex:"channel.queueDeclare(\"eventos\", true, false, false,\n  Map.of(\"x-queue-type\",\"stream\",\n         \"x-max-age\",\"7D\"));"},
 {t:"Capacidade e flow control",x:"quando o broker aplica o freio",oq:"O RabbitMQ freia quem envia quando falta memória ou disco.",ps:"Ele se protege em vez de cair.",cf:"Se o envio travou, olhe a fila antes da rede. Em geral, alguém parou de ler e ela cresceu.",ex:"rabbitmqctl status | grep -A3 memory\nrabbitmq-diagnostics check_running\n# alarme: fila crescendo há 15 min + consumers=0"},
 {t:"Lazy, TTL e limites de fila",x:"defesa contra a fila infinita",oq:"Um tamanho e um prazo máximos para a fila.",ps:"Um leitor parado no fim de semana não derruba tudo na segunda.",cf:"Defina também o que fazer ao encher: recusar as novas ou mandar para outra fila. Sem isso, o padrão descarta as mais antigas.",ex:"Map.of(\"x-max-length\", 100000,\n       \"x-message-ttl\", 86400000,\n       \"x-overflow\", \"reject-publish-dlx\",\n       \"x-dead-letter-exchange\", \"dlx\")"},
 {t:"Segurança: TLS, usuários e permissões",x:"quem pode publicar o quê",oq:"Proteger a conexão e limitar o que cada aplicação pode fazer.",ps:"Uma aplicação invadida não lê as filas das outras.",cf:"Um usuário para cada uma, com permissão só para os nomes que começam com o dela. Ligue o TLS.",ex:"rabbitmqctl set_permissions -p prod app-pedidos \\\n  \"^pedidos\\.\" \"^pedidos\\.\" \"^pedidos\\.\"\n# configure | write | read"},
 {t:"Shovel e Federation",x:"ligar brokers",oq:"Dois recursos que levam mensagens de um RabbitMQ para outro.",ps:"Trocar de servidor sem parar.",cf:"O Shovel lê de um lado e publica no outro, bom para migração. O Federation mantém dois ligados o tempo todo.",ex:"# migração sem downtime:\n# 1. shovel do broker antigo → novo\n# 2. aponta consumidores para o novo\n# 3. aponta produtores para o novo\n# 4. remove o shovel"}
]},
{g:"11",n:"Kafka e o outro paradigma",s:"fila x log — dois modelos, dois problemas diferentes",c:"var(--cyan)",cs:"var(--arc-soft)",items:[
 {t:"Fila x log de eventos",x:"a diferença que decide tudo",oq:"Na fila, a mensagem some depois de tratada. No log, ela fica.",ps:"Escolher entre RabbitMQ e Kafka.",cf:"Pergunte: vou precisar reler o passado? Se sim, log. Se é só fazer cada tarefa uma vez, fila.",ex:"# fila:  mensagem processada → some\n# log:   mensagem processada → continua lá\n#        offset avança; dá para voltar"},
 {t:"Tópico, partição e chave",x:"como o Kafka paraleliza",oq:"O tópico é dividido em partes, e a chave diz em qual a mensagem entra.",ps:"Dividir o trabalho sem perder a ordem de cada pedido.",cf:"Todas as mensagens do pedido 42 caem na mesma parte e ficam em ordem. Mudar o número de partes depois muda onde cada chave cai.",ex:"producer.send(new ProducerRecord<>(\n  \"pedidos\", pedido.id(), evento));\n// mesma chave → mesma partição → ordem"},
 {t:"Consumer group e offset",x:"quem leu até onde",oq:"Um grupo divide as partes entre as suas cópias. O offset marca até onde ele leu.",ps:"Cada serviço lê tudo, no seu ritmo.",cf:"Avance a marca só depois de terminar. Cópias a mais do que as partes ficam paradas.",ex:"props.put(\"enable.auto.commit\",\"false\");\n// processa → grava → consumer.commitSync()\nkafka-consumer-groups --describe --group faturamento"},
 {t:"Quando escolher qual",x:"o critério honesto",oq:"Como decidir entre os dois.",ps:"Evitar uma ferramenta maior do que o problema.",cf:"Kafka: muito volume, reler o passado, vários leitores separados. RabbitMQ: tarefas, regras de destino, prazos e fila de erros prontos.",ex:"# RabbitMQ: rotear pedido.pago para 3 destinos\n#           com prioridade, TTL e DLQ\n# Kafka:    guardar 30 dias de cliques e\n#           reprocessar quando o modelo mudar"},
 {t:"Os dois juntos",x:"não é ou um ou outro",oq:"Os dois no mesmo sistema.",ps:"Cada um faz o que faz melhor.",cf:"O RabbitMQ cuida das tarefas da compra, e o Kafka leva os fatos para relatórios. Publique em um lugar só e faça uma ponte para o outro.",ex:"pedido.pago → RabbitMQ → faturamento, notificação\n            ↘ ponte  → Kafka → analytics, data lake"},
 {t:"Retenção, replay e compactação",x:"o log que fica",oq:"Por quanto tempo as mensagens ficam e como reler.",ps:"Corrigir um erro e processar de novo.",cf:"Um grupo novo pode começar do início. Na compactação, só a última mensagem de cada chave fica, boa para guardar a situação atual.",ex:"kafka-consumer-groups.sh --group comissao --reset-offsets --to-datetime 2026-10-01T00:00:00.000 --execute"},
 {t:"acks, idempotência e transações",x:"perda, duplicata e atomicidade",oq:"As garantias de quem envia no Kafka.",ps:"Não perder nem gravar duas vezes.",cf:"Com acks=all, a confirmação vem depois das cópias. O envio idempotente descarta a repetição da rede. A transação do Kafka não inclui o seu banco.",ex:"spring.kafka.producer.acks=all · transaction-id-prefix=faturamento-tx- · isolation-level=read_committed"},
 {t:"Spring Kafka e o tópico de erro",x:"a DLQ do Kafka",oq:"Como o Spring lida com uma mensagem do Kafka que falha.",ps:"Uma ruim não trava as que vêm depois.",cf:"Ele tenta algumas vezes e manda para um tópico de erros. Um JSON inválido vai direto, porque tentar de novo não muda nada.",ex:"new DefaultErrorHandler(new DeadLetterPublishingRecoverer(template), new FixedBackOff(1000L, 3))"},
 {t:"Consumer lag",x:"o consumo acompanha?",oq:"Quantas mensagens faltam ler.",ps:"Saber se o serviço está ficando para trás.",cf:"Se o número só cresce, você lê mais devagar do que chega. Mais cópias ajudam até o número de partes. Depois disso, melhore o tratamento.",ex:"kafka-consumer-groups.sh --describe --group notificacoes (coluna LAG)"},
 {t:"Contratos de eventos",x:"Schema Registry e Avro",oq:"O formato de cada evento, guardado com número de versão.",ps:"Uma mudança que quebraria alguém é barrada antes.",cf:"Um serviço à parte guarda os formatos e recusa os que não combinam. Um campo novo precisa ter valor padrão."},
 {t:"CDC com Debezium",x:"o banco vira fonte de eventos",oq:"Transformar cada mudança do banco em mensagem.",ps:"Avisar outros serviços sem mexer no sistema antigo.",cf:"O Debezium lê o registro interno do banco e publica. Fique de olho: se ele para, o banco guarda esse registro e o disco enche."},
 {t:"Kafka Streams",x:"estado, janela e junção",oq:"Uma biblioteca Java para contar e juntar mensagens que não param de chegar.",ps:"Saber quantas compras o cartão fez nos últimos dez minutos.",cf:"Ela roda dentro da sua aplicação e guarda as contas em disco, com cópia no Kafka. Se cair, continua de onde estava."},
 {t:"Event sourcing",x:"o estado como soma dos eventos",oq:"Guardar tudo o que aconteceu, e não só como está agora.",ps:"Explicar como o saldo chegou àquele valor.",cf:"O valor atual é a soma dos fatos. Um resumo de vez em quando evita somar desde o começo. Use só onde a história importa."},
 {t:"Reprocessamento",x:"reler sem repetir efeitos",oq:"Ler de novo mensagens antigas para corrigir algo.",ps:"Consertar os dados depois de um erro no código.",cf:"Use um grupo novo e grave em outra tabela. Desligue o que envia e-mail ou cobra, para não fazer tudo outra vez."},
 {t:"Kafka 4",x:"KRaft, rebalanceamento e share groups",oq:"A versão do Kafka que dispensa o ZooKeeper.",ps:"Um programa a menos para cuidar.",cf:"Também traz os share groups, em que cada mensagem é confirmada sozinha, como em uma fila. Neles, a ordem não é garantida."}
]},
{g:"12",n:"Brokers gerenciados",s:"o mesmo conceito, cinco vocabulários",c:"var(--gold)",cs:"var(--gold-s)",items:[
 {t:"Fila gerenciada",x:"quando você não quer operar broker",oq:"Uma fila de que a nuvem cuida.",ps:"Usar filas sem manter um servidor.",cf:"Você cria, envia e lê. A mensagem fica escondida enquanto alguém trata e volta se ninguém confirmar. Tem menos regras de destino que o RabbitMQ.",map:[["AWS","SQS (standard e FIFO)"],["Azure","Service Bus Queue / Storage Queue"],["GCP","Pub/Sub subscription"],["Oracle","OCI Queue"],["Aberto","RabbitMQ · ActiveMQ"]]},
 {t:"Tópico gerenciado",x:"difusão sem operar nada",oq:"Um aviso que a nuvem entrega a todos os inscritos.",ps:"Um pedido pago interessa a vários serviços.",cf:"Ponha uma fila atrás do tópico para cada serviço. Assim, se um estiver fora do ar, a mensagem espera por ele.",map:[["AWS","SNS → SQS por consumidor"],["Azure","Service Bus Topic + Subscriptions"],["GCP","Pub/Sub topic + subscriptions"],["Oracle","OCI Notifications"],["Aberto","RabbitMQ fanout/topic exchange"]]},
 {t:"Log de eventos gerenciado",x:"Kafka sem operar Kafka",oq:"Um Kafka de que a nuvem cuida.",ps:"Reler o passado sem manter as máquinas.",cf:"Muitos aceitam o mesmo programa cliente, e você só muda o endereço. Confira os recursos, porque nem todos têm tudo.",map:[["AWS","Kinesis Data Streams · MSK"],["Azure","Event Hubs (endpoint Kafka)"],["GCP","Pub/Sub Lite · Managed Kafka"],["Oracle","OCI Streaming (Kafka API)"],["Aberto","Apache Kafka · Redpanda"]]},
 {t:"RabbitMQ gerenciado",x:"o mesmo broker, sem a operação",oq:"O próprio RabbitMQ, mantido pela nuvem.",ps:"Levar o que você já tem, sem reescrever.",cf:"Muda quase só o endereço. Confira antes a versão e os plugins de que você precisa.",map:[["AWS","Amazon MQ for RabbitMQ"],["Azure","via marketplace / VM"],["GCP","via marketplace / VM"],["Oracle","via marketplace / VM"],["Aberto","CloudAMQP (multi-nuvem)"]]},
 {t:"Roteador de eventos",x:"a camada acima da fila",oq:"Um serviço que recebe eventos e escolhe o destino por regras.",ps:"Ligar sistemas sem escrever um programa no meio.",cf:"A regra olha o conteúdo, como \"valor acima de mil\". Não ponha regra de negócio ali, porque ninguém vai lembrar de testar.",map:[["AWS","EventBridge"],["Azure","Event Grid"],["GCP","Eventarc"],["Oracle","OCI Events"],["Aberto","RabbitMQ topic + headers"]]},
 {t:"SNS, SQS e EventBridge",x:"mensageria gerenciada na AWS",oq:"Três serviços da AWS: SQS é a fila, SNS avisa vários e EventBridge escolhe o destino.",ps:"Trocar mensagens na AWS sem manter servidor.",cf:"O desenho comum é um SNS com uma fila SQS para cada serviço. O tempo escondido da mensagem precisa ser maior que o da tarefa."}
]},
{g:"13",n:"Como aprender de verdade",s:"vídeo dá o mapa, doc dá a precisão, lab fixa",c:"var(--purple)",cs:"var(--purple-soft)",items:[
 {t:"Ciclo de aprendizado",x:"não pare no vídeo",oq:"Uma sequência para estudar cada assunto.",ps:"Parece simples até algo cair no meio.",cf:"Leia, rode o RabbitMQ no Docker e desligue o leitor no meio de uma mensagem. Veja no painel o que acontece e escreva com suas palavras.",ex:"docker run -d --name rabbit -p 5672:5672 \\\n  -p 15672:15672 rabbitmq:4-management\n# painel em http://localhost:15672 (guest/guest)"},
 {t:"Canais & cursos PT-BR",x:"onde ver",oq:"Canais em português sobre o assunto.",ps:"Ver outra pessoa montando ajuda no começo.",cf:"Full Cycle, Fabricio Veronez e LINUXtips. Depois, a documentação em rabbitmq.com, que tem um passo a passo em Java.",ex:"# arquitetura + mensageria: Full Cycle\n# operação e containers: Fabricio Veronez / LINUXtips\n# referência: rabbitmq.com/tutorials (tem Java)\n#            docs.spring.io/spring-amqp"},
 {t:"Como pesquisar",x:"achar a resposta",oq:"Como achar a causa de um problema.",ps:"O painel já responde boa parte.",cf:"Veja quantas mensagens esperam, quantas estão sem confirmação e quantos leitores existem. Depois, procure pelo nome do recurso, como \"dead letter exchange\".",ex:"site:rabbitmq.com \"dead letter\"\nrabbitmqctl list_queues name messages consumers\nrabbitmqctl list_consumers\n# unacked alto = consumidor lento ou travado"},
 {t:"Praticar na sua stack",x:"mini-projetos",oq:"Seis exercícios, cada um maior que o anterior.",ps:"No fim, você tem o OrderFlow trocando mensagens sem perder nenhuma.",cf:"Envie e receba com Java puro. Refaça com Spring. Use três filas. Ligue as confirmações. Crie a fila de erros. Por fim, desligue tudo no meio e confira que nada se repetiu.",ex:"# roteiro de prática:\n# 1. cliente Java puro (amqp-client)\n# 2. Spring AMQP (RabbitTemplate + @RabbitListener)\n# 3. topic exchange + 3 filas\n# 4. confirms + ack manual + prefetch\n# 5. retry/backoff + DLX + parking lot\n# 6. outbox + inbox (mate o worker no meio!)",star:true}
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
var KEYT="mensageria-rabbitmq-completo-CL-trilha-v1";
var doneT={};try{doneT=JSON.parse(localStorage.getItem(KEYT)||"{}");}catch(e){}
var track=document.getElementById("track"),lg=document.getElementById("lg");
navHead("A trilha · 13 grupos");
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
navHead("O conteúdo · 11 partes");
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
var KEYM="mensageria-rabbitmq-completo-CL-conteudo-v1";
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
 var RK="mensageria-rabbitmq-completo-CL-rev-v1";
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

// Outbox Simulator Controller
(function(){
  var lab=document.getElementById("outboxLab");
  if(!lab)return;
  var nodes=[
    document.getElementById("on1"),
    document.getElementById("on2"),
    document.getElementById("on3"),
    document.getElementById("on4"),
    document.getElementById("on5"),
    document.getElementById("on6")
  ];
  var hud=document.getElementById("outboxHud");
  var btn1=document.getElementById("btnOutboxDw1");
  var btn2=document.getElementById("btnOutboxDw2");
  var btn3=document.getElementById("btnOutboxOk");
  var btnReset=document.getElementById("btnOutboxReset");
  var timer=null;

  function clearState(){
    if(timer)clearTimeout(timer);
    nodes.forEach(function(n){
      if(!n)return;
      n.className="ol-node";
    });
  }

  function setHud(lines){
    if(!hud)return;
    hud.innerHTML=lines.map(function(l){
      return '<div class="oh-l '+(l.cls||"oh-info")+'">'+l.txt+'</div>';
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
      {node:0, logs:[{cls:"oh-info",txt:"[Requisicao] POST /pagar: pedido #1042 pago com sucesso."}], delay:700},
      {node:1, status:"ok", logs:[{cls:"oh-ok",txt:"[PostgreSQL] UPDATE pedidos SET status='PAGO' WHERE id=1042 -> COMMIT efetuado!"}], delay:800},
      {node:2, status:"err", logs:[{cls:"oh-err",txt:"[Tabela Outbox] NÃO EXISTE (abordagem dual-write ingênua direta ao broker)."}], delay:600},
      {node:3, status:"err", logs:[{cls:"oh-err",txt:"[Relay] Inexistente."}], delay:500},
      {node:4, status:"err", logs:[{cls:"oh-err",txt:"💥 [Falha de Rede / Crash] Conexão com RabbitMQ caiu ou app sofreu crash antes de rabbitTemplate.convertAndSend()!"}], delay:900},
      {node:5, status:"err", logs:[{cls:"oh-err",txt:"☠️ [INCONSISTÊNCIA FANTASMA] Pedido foi pago e debitado no banco, mas a expedição/faturamento NUNCA recebeu o evento. Cliente pagou e não recebe o produto!"}], delay:500}
    ]);
  });

  if(btn2) btn2.addEventListener("click",function(){
    runScenario([
      {node:0, logs:[{cls:"oh-info",txt:"[Requisicao] POST /pagar tentando publicar no RabbitMQ antes do commit do banco..."}], delay:700},
      {node:4, status:"ok", logs:[{cls:"oh-warn",txt:"[RabbitMQ] Mensagem 'pedido.pago' publicada no exchange e consumida pela Logística!"}], delay:800},
      {node:1, status:"err", logs:[{cls:"oh-err",txt:"💥 [PostgreSQL Rollback] Falha de constraint ou timeout no commit do banco de dados! Transação abortada."}], delay:900},
      {node:2, status:"err", logs:[{cls:"oh-err",txt:"[Tabela Outbox] Não utilizada."}], delay:500},
      {node:3, status:"err", logs:[{cls:"oh-err",txt:"[Relay] Não utilizado."}], delay:500},
      {node:5, status:"err", logs:[{cls:"oh-err",txt:"☠️ [EVENTO FANTASMA] A logística recebeu o evento e despachou mercadoria para um pedido que NUNCA foi efetivado no banco de dados! Prejuízo financeiro direto."}], delay:500}
    ]);
  });

  if(btn3) btn3.addEventListener("click",function(){
    runScenario([
      {node:0, logs:[{cls:"oh-info",txt:"[Requisicao] POST /pagar: abrindo @Transactional atômica no PostgreSQL..."}], delay:700},
      {node:1, status:"ok", logs:[{cls:"oh-ok",txt:"[PostgreSQL] UPDATE pedidos SET status='PAGO' WHERE id=1042."}], delay:750},
      {node:2, status:"ok", logs:[{cls:"oh-ok",txt:"[Tabela Outbox] INSERT INTO outbox (id, event, payload, published) VALUES (...); -> COMMIT atômico: ou gravam os dois juntos, ou nenhum!"}], delay:850},
      {node:3, status:"ok", logs:[{cls:"oh-info",txt:"[Relay Poller / Debezium CDC] Processo desacoplado lê registros com published=false na tabela outbox."}], delay:800},
      {node:4, status:"ok", logs:[{cls:"oh-ok",txt:"[RabbitMQ] Mensagem publicada no exchange 'pedidos.v1'. Broker devolve Publisher Confirm (ACK)."}], delay:800},
      {node:5, status:"ok", logs:[{cls:"oh-ok",txt:"🛡️ [CONSISTÊNCIA GARANTIDA] Relay marca published=true. Mesmo que a rede caia, o evento permanece seguro na outbox e é reenviado. 0 eventos perdidos!"}], delay:500}
    ]);
  });

  if(btnReset) btnReset.addEventListener("click",function(){
    clearState();
    setHud([{cls:"oh-info",txt:"[Simulador Pronto] Selecione um cenário para reproduzir a concorrência e consistência..."}]);
  });
})();


/* ---------- bloco 4 de 4 ---------- */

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
