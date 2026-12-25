/* Extraido de trilhas/system-design.html para tirar o JS do caminho critico de renderizacao.
 * Carregado com <script defer>: roda depois do HTML ser analisado, na mesma
 * ordem em que os blocos apareciam no documento.
 * Gerado por scripts/extrai-js-inline.mjs. Edite o HTML de origem, nao aqui. */

/* ---------- bloco 1 de 3 ---------- */

function W(h,inner){return '<figure class="dg"><svg viewBox="0 0 340 '+h+'" xmlns="http://www.w3.org/2000/svg">'+inner+'</svg></figure>';}
var DG={
 contrato:W(158,'<text x="170" y="16" class="bt">"10k RPS" não é requisito — é sintoma</text><rect x="6" y="32" width="96" height="38" rx="8" class="b5"/><text x="54" y="50" class="bs">"o banco não</text><text x="54" y="62" class="bs">aguenta 10k RPS"</text><path d="M104,51 L128,51" class="l"/><path d="M128,51 L120,47 L120,55 Z" class="h"/><rect x="130" y="30" width="100" height="42" rx="8" class="b2"/><text x="180" y="46" class="bs">RPS de quê?</text><text x="180" y="58" class="bs">quantas queries</text><text x="180" y="68" class="bs">por request?</text><path d="M232,51 L256,51" class="l"/><path d="M256,51 L248,47 L248,55 Z" class="h"/><rect x="258" y="32" width="76" height="38" rx="8" class="b1"/><text x="296" y="50" class="bs">30k QPS</text><text x="296" y="62" class="bs">no banco</text><text x="170" y="92" class="bs">1 · contrato: p99 &lt; 100 ms · erro &lt; 0,5% · lê-o-que-escreveu</text><text x="170" y="108" class="bs">2 · workload: 95% leitura · Zipf 80/20 · 3 queries/request</text><text x="170" y="124" class="bs">3 · gargalo: query A = 62% do tempo · pool com fila · CPU 88%</text><text x="170" y="148" class="bt">só agora existe um problema para resolver</text>'),
 little:W(150,'<text x="170" y="16" class="bt">lei de Little: L = λ × W</text><rect x="14" y="34" width="92" height="34" rx="8" class="b2"/><text x="60" y="49" class="bs">λ = chegadas/s</text><text x="60" y="62" class="bs">30.000 queries/s</text><rect x="124" y="34" width="92" height="34" rx="8" class="b2"/><text x="170" y="49" class="bs">W = tempo dentro</text><text x="170" y="62" class="bs">0,008 s</text><rect x="234" y="34" width="92" height="34" rx="8" class="b1"/><text x="280" y="49" class="bs">L = em voo</text><text x="280" y="62" class="bs">240</text><path d="M108,51 L122,51" class="l"/><path d="M218,51 L232,51" class="lt"/><text x="170" y="90" class="bs">240 execuções concorrentes em média — e o pool tem 20</text><text x="170" y="112" class="bt">a conta não diz "pool = 240"</text><text x="170" y="128" class="bs">diz: ou o banco sustenta 240, ou você precisa reduzir W</text><text x="170" y="144" class="bs">reduzir W é quase sempre mais barato que abrir a comporta</text>'),
 escada:W(196,'<text x="170" y="16" class="bt">escada de leitura: cada degrau tem gate e prova</text><rect x="20" y="160" width="300" height="20" rx="5" class="b1"/><text x="170" y="174" class="bs">00 proteger e observar · 01 remover trabalho evitável</text><rect x="34" y="132" width="272" height="20" rx="5" class="b1"/><text x="170" y="146" class="bs">02 consulta e índice · 03 concorrência e transação</text><rect x="48" y="104" width="244" height="20" rx="5" class="b2"/><text x="170" y="118" class="bs">04 vertical ou especialização</text><rect x="62" y="76" width="216" height="20" rx="5" class="b2"/><text x="170" y="90" class="bs">05 cache onde há reuso</text><rect x="76" y="48" width="188" height="20" rx="5" class="b4"/><text x="170" y="62" class="bs">06 réplicas de leitura</text><rect x="90" y="24" width="160" height="20" rx="5" class="b5"/><text x="170" y="38" class="bs">07 particionar — só com evidência</text><text x="170" y="192" class="bs">de baixo para cima: mais barato → mais caro de operar</text>'),
 shard:W(170,'<text x="86" y="16" class="bt">✗ chave ruim</text><text x="254" y="16" class="bt">✓ chave boa</text><line x1="170" y1="24" x2="170" y2="150" class="l d"/><text x="86" y="32" class="bs">partition key = país (90% BR)</text><rect x="10" y="42" width="46" height="72" rx="7" class="b5"/><text x="33" y="74" class="bs">S1</text><text x="33" y="90" class="bs">90%</text><rect x="62" y="82" width="46" height="32" rx="7" class="bx"/><text x="85" y="102" class="bs">S2</text><rect x="114" y="82" width="46" height="32" rx="7" class="bx"/><text x="137" y="102" class="bs">S3</text><text x="86" y="132" class="bs">pagou 3, usa 1</text><text x="254" y="32" class="bs">partition key = hash(user_id)</text><rect x="182" y="56" width="46" height="58" rx="7" class="b1"/><text x="205" y="88" class="bs">~33%</text><rect x="234" y="56" width="46" height="58" rx="7" class="b1"/><text x="257" y="88" class="bs">~33%</text><rect x="286" y="56" width="46" height="58" rx="7" class="b1"/><text x="309" y="88" class="bs">~33%</text><text x="254" y="132" class="bs">capacidade × 3</text><text x="170" y="160" class="bs">a pergunta da entrevista: qual seria a sua partition key, e por quê?</text>'),
 fila:W(160,'<text x="170" y="16" class="bt">a fila achata o pico — ela não cria capacidade</text><path d="M12,74 L44,74 L52,40 L68,40 L76,74 L120,74" class="l"/><text x="66" y="90" class="bs">entrada com pico</text><path d="M126,62 L146,62" class="l"/><path d="M146,62 L138,58 L138,66 Z" class="h"/><rect x="148" y="44" width="56" height="34" rx="8" class="b1"/><text x="176" y="60" class="bs">fila</text><text x="176" y="72" class="bs">▯▯▯▯</text><path d="M206,62 L226,62" class="lt"/><path d="M226,62 L218,58 L218,66 Z" class="ht"/><path d="M230,74 L292,74" class="lt"/><text x="264" y="90" class="bs">saída constante</text><rect x="296" y="50" width="38" height="30" rx="7" class="bx"/><text x="315" y="69" class="bs">banco</text><text x="170" y="116" class="bs">se a MÉDIA de entrada já passa da vazão do banco,</text><text x="170" y="130" class="bs">a fila só cresce — você trocou "cair" por "atrasar para sempre"</text><text x="170" y="152" class="bt">fila resolve pico · carga constante se resolve com capacidade</text>'),
 bloom:W(168,'<text x="170" y="16" class="bt">Bloom: erra só para um lado</text><rect x="8" y="34" width="76" height="34" rx="8" class="b2"/><text x="46" y="50" class="bs">digitou</text><text x="46" y="63" class="bs">"thallys_dev"</text><path d="M86,51 L106,51" class="l"/><path d="M106,51 L98,47 L98,55 Z" class="h"/><rect x="108" y="30" width="88" height="42" rx="8" class="b4"/><text x="152" y="47" class="bs">Bloom filter</text><text x="152" y="60" class="bs">~2 GB · µs</text><path d="M198,42 L242,30" class="lt"/><text x="222" y="24" class="bs">bit 0</text><rect x="244" y="18" width="90" height="28" rx="7" class="b1"/><text x="289" y="30" class="bs">LIVRE ✓</text><text x="289" y="41" class="bs">sem tocar no banco</text><path d="M198,62 L242,78" class="lr"/><text x="220" y="82" class="bs">todos 1</text><rect x="244" y="62" width="90" height="32" rx="7" class="b5"/><text x="289" y="76" class="bs">talvez ocupado</text><text x="289" y="88" class="bs">confere no índice</text><text x="170" y="118" class="bs">nunca diz "ocupado" para um nome livre — o contrário pode acontecer</text><text x="170" y="140" class="bt">é barreira de economia, não de verdade</text><text x="170" y="156" class="bs">quem garante unicidade continua sendo o índice único no INSERT</text>'),
 keyset:W(164,'<text x="86" y="16" class="bt">OFFSET 500000</text><text x="254" y="16" class="bt">keyset</text><line x1="170" y1="24" x2="170" y2="140" class="l d"/><rect x="14" y="34" width="144" height="76" rx="8" class="b5"/><text x="86" y="52" class="bs">o banco lê 500.010 linhas</text><text x="86" y="66" class="bs">e joga 500.000 fora</text><text x="86" y="84" class="bs">custo cresce com a página</text><text x="86" y="98" class="bs">página 1: 8 ms · página 5000: 4 s</text><rect x="182" y="34" width="144" height="76" rx="8" class="b1"/><text x="254" y="52" class="bs">WHERE (dt,id) &lt; (?,?)</text><text x="254" y="66" class="bs">salta direto na árvore</text><text x="254" y="84" class="bs">custo constante</text><text x="254" y="98" class="bs">página 1: 8 ms · página 5000: 8 ms</text><text x="170" y="130" class="bs">o índice precisa ter as MESMAS colunas, na MESMA ordem</text><text x="170" y="152" class="bt">e o cursor precisa desempatar: (data, id), nunca só data</text>'),
 tempo:W(176,'<text x="170" y="16" class="bt">a escada do tempo real</text><rect x="8" y="30" width="76" height="46" rx="8" class="b3"/><text x="46" y="47" class="bs">polling</text><text x="46" y="60" class="bs">pergunta sempre</text><text x="46" y="71" class="bs">quase tudo "não"</text><rect x="92" y="30" width="76" height="46" rx="8" class="b2"/><text x="130" y="47" class="bs">long polling</text><text x="130" y="60" class="bs">segura até ter</text><text x="130" y="71" class="bs">ou estourar</text><rect x="176" y="30" width="76" height="46" rx="8" class="b1"/><text x="214" y="47" class="bs">SSE</text><text x="214" y="60" class="bs">só servidor→cliente</text><text x="214" y="71" class="bs">passa em proxy</text><rect x="260" y="30" width="74" height="46" rx="8" class="b4"/><text x="297" y="47" class="bs">WebSocket</text><text x="297" y="60" class="bs">bidirecional</text><text x="297" y="71" class="bs">conexão com estado</text><path d="M8,92 L334,92" class="l d"/><text x="46" y="108" class="bs">mais simples</text><text x="297" y="108" class="bs">mais capaz</text><text x="170" y="134" class="bs">notificação de progresso e feed: SSE resolve e custa menos</text><text x="170" y="150" class="bs">chat e colaboração: WebSocket, e você herda reconexão e estado</text><text x="170" y="170" class="bt">escolha pelo SENTIDO do tráfego, não pela moda</text>'),
 falha:W(172,'<text x="170" y="16" class="bt">falha parcial: o modo que só existe em rede</text><rect x="12" y="34" width="80" height="34" rx="8" class="b2"/><text x="52" y="50" class="bs">seu serviço</text><text x="52" y="63" class="bs">chamou</text><path d="M94,51 L134,51" class="l d"/><rect x="136" y="34" width="80" height="34" rx="8" class="b5"/><text x="176" y="50" class="bs">sem resposta</text><text x="176" y="63" class="bs">timeout</text><text x="252" y="42" class="bs">não chegou?</text><text x="252" y="56" class="bs">chegou e fez?</text><text x="252" y="70" class="bs">fez e a resposta sumiu?</text><text x="170" y="96" class="bs">os três casos são indistinguíveis do lado de fora</text><rect x="14" y="110" width="96" height="30" rx="7" class="b1"/><text x="62" y="129" class="bs">timeout em tudo</text><rect x="122" y="110" width="96" height="30" rx="7" class="b1"/><text x="170" y="124" class="bs">retry com jitter</text><text x="170" y="136" class="bs">só se idempotente</text><rect x="230" y="110" width="96" height="30" rx="7" class="b1"/><text x="278" y="129" class="bs">disjuntor</text><text x="170" y="164" class="bt">sem timeout, o disjuntor nunca conta falha — só acumula thread presa</text>'),
 ciclo:W(150,'<text x="170" y="16" class="bt">o ciclo que fixa</text><rect x="10" y="34" width="66" height="30" rx="8" class="b2"/><text x="43" y="53" class="bs">ler aqui</text><path d="M78,49 L96,49" class="l"/><path d="M96,49 L88,45 L88,53 Z" class="h"/><rect x="98" y="34" width="66" height="30" rx="8" class="b2"/><text x="131" y="53" class="bs">ver vídeo</text><path d="M166,49 L184,49" class="l"/><path d="M184,49 L176,45 L176,53 Z" class="h"/><rect x="186" y="34" width="66" height="30" rx="8" class="b2"/><text x="219" y="53" class="bs">doc oficial</text><path d="M254,49 L272,49" class="l"/><path d="M272,49 L264,45 L264,53 Z" class="h"/><rect x="274" y="34" width="60" height="30" rx="8" class="b1"/><text x="304" y="53" class="bs">fazer o lab</text><path d="M304,66 L304,88 L43,88 L43,66" class="lt d"/><path d="M43,66 L39,74 L47,74 Z" class="ht"/><text x="170" y="104" class="bs">e a volta: escrever a nota atômica do que quebrou</text><text x="170" y="126" class="bt">vídeo dá o mapa · doc dá a precisão · lab fixa</text><text x="170" y="142" class="bs">nunca pare no vídeo</text>')
};

var T=[
{g:"01",n:"O método",s:"antes de desenhar caixa, transformar a frase vaga em número",c:"var(--purple)",cs:"var(--purple-soft)",items:[
 {t:"A pergunta vaga não é requisito",x:"'10k RPS' é sintoma, não diagnóstico",dg:"contrato",oq:"\"Aguentar 10 mil por segundo\" ainda não diz nada.",ps:"Evita desenhar um sistema para o problema errado.",cf:"Ler um item pela chave 10 mil vezes por segundo é fácil. Gerar 10 mil relatórios, não. Pergunte: o que é cada pedido, quanto pode demorar e o que acontece se falhar?",caso:"O entrevistador diz: 'o banco não aguenta 10 mil requisições por segundo'. A primeira resposta certa não é 'coloco cache' — é: RPS de quê? Requisições HTTP, operações lógicas ou statements SQL? Se cada request dispara três consultas, 10k HTTP já são 30k QPS no banco. O número mudou por três antes de você desenhar qualquer caixa.",ex:"# a frase vira hipótese testável\ncontrato : p99 < 100 ms · erro < 0,5% · lê o que escreveu\nworkload : 95% leitura · pico 10k · 3 queries/req · Zipf 80/20\ngargalo  : query A = 62% do tempo · pool com fila · DB CPU 88%"},
 {t:"As perguntas de carga",x:"seis que mudam tudo",oq:"As perguntas sobre o movimento.",ps:"Trocar \"muito acesso\" por números.",cf:"Quantas leituras e quantas gravações? É a média ou o pico? Quantas consultas cada tela faz? Todos pedem a mesma coisa ou cada um pede uma?"},
 {t:"As perguntas de produto",x:"o que o negócio aceita perder",oq:"O que o negócio aceita.",ps:"Mostra onde você pode simplificar.",cf:"O dado pode estar 30 segundos atrasado? Se algo cair, é melhor mostrar o antigo ou um erro? Quem responde é o negócio, não o time técnico."},
 {t:"Os erros que eliminam",x:"o que faz anotar 'não recomendo'",oq:"Os erros que mais pesam em uma entrevista.",ps:"São fáceis de evitar quando você conhece.",cf:"Propor antes de perguntar. Dizer só o nome da ferramenta. Não saber o que ela piora. Prometer o que ela não garante. E pensar em silêncio: fale o seu raciocínio."}
]}
,
{g:"02",n:"A conta antes da caixa",s:"estimativa de guardanapo: ordens de grandeza, não previsão",c:"var(--cyan)",cs:"var(--arc-soft)",items:[
 {t:"Lei de Little",x:"L = λ × W",dg:"little",oq:"Uma conta: quantos chegam por segundo vezes quanto tempo cada um fica.",ps:"Diz quantos estão lá dentro ao mesmo tempo.",cf:"Se chegam 200 por segundo e cada um leva meio segundo, há 100 ao mesmo tempo. Compare com o que você tem, como o número de conexões.",caso:"10k RPS × 3 queries sequenciais de 8 ms = 30.000 QPS e W = 0,008 s. L = 240 execuções concorrentes no banco. O pool tem 20. A conta não diz 'aumente para 240': diz que ou o banco sustenta 240 execuções simultâneas (quase nunca sustenta), ou você precisa reduzir W — menos queries, consulta mais barata, transação mais curta.",ex:"L = λ × W\n30.000 × 0,008 = 240 em voo\n\n# teto ingênuo de um pool\nteto ≈ pool ÷ W\n20 ÷ 0,010 = 2.000 ciclos/s por instância"},
 {t:"A conta do cache",x:"o que sobra para o banco",oq:"O que ainda chega ao banco depois do cache.",ps:"Mostra o alívio de verdade.",cf:"De 9.500 leituras, com 80% no cache, sobram 1.900. Some todas as gravações, porque o cache não alivia nenhuma.",ex:"leituras/s = RPS × %leitura\nno banco   = leituras × (1 − hit) + escritas\n\n10.000 × 0,95 = 9.500 leituras\n9.500 × 0,20  = 1.900 misses\n+ 500 escritas = 2.400 ops/s no banco"},
 {t:"Os números de latência",x:"as ordens de grandeza que decidem",oq:"Quanto demora cada tipo de acesso.",ps:"Descobrir no papel que um desenho não vai dar.",cf:"A memória é muito mais rápida que o disco, e o disco, que a rede. Ir e voltar entre continentes passa de 100 ms. Some o caminho inteiro e compare com o prazo."},
 {t:"O limite do modelo",x:"estimativa não é promessa",oq:"A conta no papel é só uma estimativa.",ps:"Ela mostra o que é absurdo, não o que está garantido.",cf:"Ela usa médias e não enxerga filas nem picos. Diga \"a conta sugere\", nunca \"o sistema aguenta\". Quem confirma é o teste de carga."}
]}
,
{g:"03",n:"Escalar leitura",s:"a escada — cada degrau com gate de entrada e prova de saída",c:"var(--green)",cs:"var(--green-soft)",items:[
 {t:"A escada, não o checklist",x:"do mais barato ao mais caro de operar",dg:"escada",oq:"Do mais simples ao mais caro, uma ordem para melhorar.",ps:"Não começar pela solução mais complicada.",cf:"Primeiro meça. Depois tire o trabalho à toa, crie o índice, ajuste as conexões, use uma máquina maior, cache, cópias e só no fim divida os dados. Pare assim que resolver.",caso:"Com 10k RPS, a resposta que impressiona não é 'coloco Redis'. É: primeiro ponho timeout e limite de concorrência para parar de aceitar trabalho ilimitado enquanto investigo; depois olho queries por request — se são três e dá para ser uma, acabei de dividir a carga por três sem infraestrutura nova."},
 {t:"Índice é estrutura de acesso",x:"desenhado para a consulta, não para a coluna",oq:"Um atalho para o banco achar as linhas.",ps:"Troca uma leitura da tabela toda por poucas linhas.",cf:"Monte pela consulta: primeiro as colunas de igualdade, depois a de ordem ou de intervalo. Veja o plano antes de criar, porque cada índice deixa a gravação mais lenta.",ex:"-- consulta real\nSELECT id, total FROM pedido\n WHERE cliente_id = ? AND criado_em > ?\n ORDER BY criado_em DESC LIMIT 50;\n\n-- o índice que ela pede\nCREATE INDEX ix ON pedido (cliente_id, criado_em DESC)\n  INCLUDE (total);"},
 {t:"Réplica compra escala com lag",x:"e o lag é visível para o usuário",oq:"Uma cópia do banco só para leitura.",ps:"Tirar peso do banco principal.",cf:"Ela fica um pouco atrasada. Quem acabou de gravar deve ler do principal, senão não encontra o que fez.",map:[["Conceitos de Backend","O mecanismo da replicação e do pool está detalhado lá — aqui interessa quando pagar por ele."],["Arquitetura","Consistência forte ou eventual: o que o negócio aceita."]]},
 {t:"Cache é contrato de freshness",x:"hit rate não é a métrica difícil",oq:"Guardar na memória o que custa caro calcular.",ps:"Resposta rápida e banco mais livre.",cf:"Combine quanto o dado pode atrasar e quando apagar. Se algo muito pedido vence, deixe só um buscar de novo, enquanto os outros esperam."},
 {t:"CDN não é só para arquivo",x:"resposta pública também cacheia",oq:"Cópias da resposta perto de quem acessa.",ps:"O pedido nem chega ao seu servidor.",cf:"Serve para imagens e também para respostas iguais para todos. Nunca guarde ali algo de uma pessoa, porque outra pode receber."},
 {t:"Proteção faz parte da escala",x:"recusar cedo é escalar",oq:"Recusar o que passa do limite.",ps:"Aceitar tudo derruba o sistema para todos.",cf:"Limite quantos ao mesmo tempo, separe o relatório pesado do resto e responda \"tente daqui a pouco\" quando encher."}
]}
,
{g:"04",n:"Escalar escrita",s:"por que é mais difícil — e as quatro alavancas",c:"var(--orange)",cs:"var(--orange-soft)",items:[
 {t:"Escrita não tem réplica",x:"a assimetria que muda tudo",oq:"Gravar é mais difícil de aumentar que ler.",ps:"Uma cópia de leitura não ajuda aqui.",cf:"Cada gravação vai a um lugar só, precisa ficar segura no disco e ainda atualiza os índices. Mais cópias só dão mais trabalho."},
 {t:"Sharding e partition key",x:"a chave é tudo",dg:"shard",oq:"Dividir os dados entre vários bancos.",ps:"Aumentar de verdade a capacidade de gravar.",cf:"A divisão precisa ser equilibrada. Por cliente, costuma ser. Por país, um banco fica cheio e os outros, vazios. Deixe para o fim, porque voltar atrás é difícil.",caso:"A pergunta que o entrevistador sempre faz é literalmente esta: 'qual seria a sua partition key, e por quê?'. Para analytics de eventos, <code class=\"i\">hash(user_id)</code> ou <code class=\"i\">hash(session_id)</code> distribuem; <code class=\"i\">timestamp</code> é a pior escolha possível — todo mundo escreve no shard de agora."},
 {t:"A fila é amortecedor",x:"absorve pico, não cria capacidade",dg:"fila",oq:"A fila guarda o que chega a mais e entrega aos poucos.",ps:"Passar por um pico sem cair.",cf:"Só funciona se, na média, você trata mais do que recebe. Se não, ela cresce para sempre, e o cliente espera cada vez mais.",map:[["Mensageria","Confirms, ack, prefetch, DLQ e outbox estão detalhados lá — aqui a fila aparece só como alavanca de escala."]]},
 {t:"Batching",x:"troca latência por vazão",oq:"Gravar várias linhas de uma vez.",ps:"Muito mais linhas com quase o mesmo esforço.",cf:"Junte até mil linhas ou até meio segundo, o que vier antes. Sem o limite de tempo, as últimas ficam esperando.",ex:"// 1.000 inserts isolados: overhead × 1.000\n// 1 batch de 1.000: overhead × 1\n\njdbc.batchUpdate(SQL, lote);  // flush por tamanho OU por tempo\n// sem o \"ou por tempo\", trafego baixo trava o dado no buffer"},
 {t:"Agregação na borda",x:"não mandar tudo para o centro",oq:"Somar perto de onde acontece e enviar só o total.",ps:"Muito menos dados para o banco.",cf:"Para contar visualizações, basta mandar o número a cada minuto. Se um dia você precisar de cada uma, já terá perdido.",caso:"1 milhão de eventos/s na entrada, soma local por segundo em cada borda, e o banco central recebe cerca de 100 escritas/s. É a diferença entre um cluster caríssimo e um banco comum."},
 {t:"A montagem do 1M/s",x:"as quatro alavancas juntas",oq:"Juntar tudo para gravar um milhão por segundo.",ps:"Nenhuma ideia sozinha chega lá.",cf:"O Kafka recebe e divide. Os leitores juntam em lotes de mil. O banco, dividido, grava. Se der, some antes de enviar."}
]}
,
{g:"05",n:"Existência em escala",s:"responder 'esse nome está livre?' para dois bilhões",c:"var(--pink)",cs:"var(--pink-soft)",items:[
 {t:"O ingênuo já é quase rápido",x:"o índice muda a ordem de grandeza",oq:"Achar um nome entre 2 bilhões com um índice.",ps:"Tabela grande não quer dizer consulta lenta.",cf:"O índice é uma árvore com poucos andares. O banco desce uns cinco e chega. Sem ele, leria a tabela toda."},
 {t:"Bloom filter",x:"erra só para um lado",dg:"bloom",oq:"Um filtro que responde \"com certeza não\" ou \"talvez\".",ps:"Evitar muitas idas ao banco com pouca memória.",cf:"Se ele diz que não existe, não existe. Se diz talvez, você confere no banco. Quem garante que o nome é único continua sendo o banco."},
 {t:"A verdade acontece no INSERT",x:"a checagem é só UX",oq:"A garantia está na hora de gravar, não na hora de conferir.",ps:"Duas pessoas podem ver \"disponível\" ao mesmo tempo.",cf:"Uma coluna que não aceita repetido deixa passar a primeira e recusa a segunda. A sua tela mostra: \"alguém acabou de escolher este\".",ex:"CREATE UNIQUE INDEX ix_users_username ON users (username);\n\nINSERT INTO users (username) VALUES (?);\n-- dois simultaneos: um passa, o outro leva violacao\n-- traduza a violacao em \"acabou de ser pego\", nao em 500"},
 {t:"Nomes quentes e sharding",x:"as duas camadas restantes",oq:"O cache para os nomes mais procurados e a divisão dos dados para o volume.",ps:"Cada um resolve uma parte.",cf:"Quando alguém registra um nome, apague a resposta guardada. Senão, ele continua aparecendo como livre."}
]}
,
{g:"06",n:"Listar em escala",s:"paginar um milhão sem o custo crescer com a página",c:"var(--yellow)",cs:"var(--yellow-soft)",items:[
 {t:"OFFSET paga pelo que joga fora",x:"o custo cresce com a profundidade",dg:"keyset",oq:"Para ir à página 5.000, o banco lê todas as anteriores e joga fora.",ps:"Explica por que as últimas páginas são lentas.",cf:"LIMIT 10 OFFSET 500000 lê 500.010 linhas para mostrar 10. Teste sempre com uma página lá do fim."},
 {t:"Keyset: a fronteira vira consulta",x:"custo constante em qualquer página",oq:"Continuar a partir do último item visto.",ps:"Todas as páginas levam o mesmo tempo.",cf:"Em vez de \"pule 500 mil\", diga \"depois deste\". Ordene por data e id, porque duas datas podem ser iguais. O índice precisa da mesma ordem.",ex:"SELECT id, criado_em, total FROM pedido\n WHERE cliente_id = ?\n   AND (criado_em, id) < (?, ?)\n ORDER BY criado_em DESC, id DESC\n LIMIT 51;"},
 {t:"O cursor é contrato",x:"opaco, versionado, com erro nomeado",oq:"O código que a API devolve para pedir a próxima página.",ps:"Mudar por dentro sem quebrar quem usa.",cf:"Quem chama só devolve o que recebeu, sem montar nada. Ponha uma versão dentro dele e responda com um erro claro se vier errado."},
 {t:"Enquanto você pagina, o mundo muda",x:"snapshot, watermark e export",oq:"O que acontece se entrarem itens enquanto a pessoa navega.",ps:"Item repetido ou que some da lista.",cf:"Com número de página, isso acontece. Continuando do último visto, não. Para levar tudo, gere um arquivo em segundo plano."}
]}
,
{g:"07",n:"Arquivos e tempo real",s:"tirar bytes da sua aplicação e escolher o canal certo",c:"var(--blue)",cs:"var(--blue-soft)",items:[
 {t:"O arquivo não passa pela sua API",x:"URL pré-assinada",oq:"O navegador envia o arquivo direto para o armazenamento.",ps:"A sua API não carrega o vídeo na memória.",cf:"Ela só cria um link com prazo curto, tamanho e tipo definidos. Depois do envio, confere se o arquivo chegou.",map:[["Conceitos de Backend","MinIO, multipart e o passo a passo do upload estão detalhados lá."],["Nuvem","Armazenamento de objetos sem depender de um provedor."]]},
 {t:"Multipart e a decisão por tamanho",x:"pedaço a pedaço, com retomada",oq:"Enviar um arquivo grande em partes.",ps:"Se a internet cair, só uma parte vai de novo.",cf:"As partes sobem juntas, e o armazenamento monta no fim. Apague os envios abandonados, porque eles também são cobrados."},
 {t:"Quarentena e evento do storage",x:"o que acontece depois do upload",oq:"O arquivo passa por uma verificação antes de aparecer.",ps:"Ninguém recebe um arquivo perigoso.",cf:"Ele entra em uma área separada, e um aviso chama quem verifica. Só depois vai para a área pública. O aviso pode vir repetido."},
 {t:"A escada do tempo real",x:"escolha pelo sentido do tráfego",dg:"tempo",oq:"Quatro jeitos de a tela receber novidades.",ps:"Escolher o mais simples que resolve.",cf:"Perguntar de tempos em tempos basta em muitos casos. Se só o servidor fala, use SSE. Se os dois falam, como em um chat, use WebSocket."},
 {t:"SOAP, REST, GraphQL e gRPC",x:"escolher pelo problema",oq:"Quatro estilos de API.",ps:"Escolher pelo uso, não pelo gosto.",cf:"REST para o público. gRPC entre serviços internos. GraphQL quando cada tela precisa de campos diferentes. SOAP aparece em bancos e sistemas antigos.",map:[["Arquitetura","REST, gRPC e GraphQL pelo problema, e contratos com versionamento."]]}
]}
,
{g:"08",n:"Sobreviver à falha",s:"em rede, a única certeza é que uma parte vai cair",c:"var(--red)",cs:"var(--red-soft)",items:[
 {t:"Falha parcial",x:"os três casos indistinguíveis",dg:"falha",oq:"Sem resposta, você não sabe o que houve.",ps:"É a dúvida que mais causa cobrança em dobro.",cf:"O pedido pode não ter chegado, ou ter sido feito e a resposta se perdeu. Por isso, repetir precisa ser seguro.",map:[["Arquitetura","Falha parcial, degradação graciosa e recuperação."],["Conceitos de Backend","Idempotency key: como tornar qualquer operação segura para repetir."]]},
 {t:"Timeout, retry e jitter",x:"e por que retry ingênuo piora",oq:"Um prazo para cada chamada e novas tentativas com espera.",ps:"Passar por uma falha rápida sem piorar as coisas.",cf:"Some um tempo aleatório, para que todos não voltem juntos. Tente em um lugar só: três níveis com três tentativas viram 27 chamadas.",ex:"espera = base × 2^tentativa × (0,5 + random()/2)\n// 100ms → ~200ms → ~400ms  (com jitter, espalhado)\n// teto de tentativas SEMPRE\n// e so repita operacao idempotente"},
 {t:"Disjuntor",x:"parar de bater na porta fechada",oq:"Parar de chamar quem não responde.",ps:"Um parceiro fora do ar não prende o seu sistema.",cf:"Depois de muitas falhas, a resposta é imediata. Em seguida, uma chamada testa se ele voltou. Sem prazo na chamada, isso não funciona."},
 {t:"Backpressure e degradação",x:"recusar cedo, responder pior",oq:"Recusar cedo ou responder com menos.",ps:"Atender bem a maioria.",cf:"Mostre o dado antigo, esconda as recomendações, desligue o relatório. Não deixe uma fila crescer sem limite."},
 {t:"Balanceador e health check",x:"quem sai da rotação e quando",oq:"O balanceador só manda gente para quem está pronto.",ps:"Uma cópia com problema sai sem ninguém notar.",cf:"São duas perguntas: pode receber agora? Precisa reiniciar? Não ponha o banco na segunda, ou todas reiniciam juntas quando ele falhar.",map:[["Docker e Kubernetes","Probes, rollout e graceful shutdown no detalhe."]]},
 {t:"Descoberta de serviços",x:"nome, não IP",oq:"Achar um serviço pelo nome.",ps:"As cópias mudam de endereço o tempo todo.",cf:"No Kubernetes, isso já vem pronto. Cuidado com quem guarda o endereço por muito tempo, porque ele continua chamando quem já saiu.",map:[["Docker e Kubernetes","Service, DNS do cluster e probes."]]},
 {t:"Consenso e eleição de líder",x:"a maioria decide",oq:"Várias máquinas concordam sobre quem manda.",ps:"Não haver dois chefes ao mesmo tempo.",cf:"Vale o que a maioria aceitar. Com três, uma pode cair. Com cinco, duas. Você raramente escreve isso, usa pronto, como o etcd.",ex:"maioria = N/2 + 1 (arredondado para baixo)\n3 nós → tolera 1 · 4 nós → tolera 1 · 5 nós → tolera 2\n// job único em Spring: ShedLock com lockAtMostFor + idempotência",map:[["Mensageria","KRaft e réplicas de partição no Kafka."]]}
]}
,
{
    g: "09",
    n: "8 Passos & Contas",
    s: "o framework das entrevistas e a matemática das restrições",
    c: "var(--teal)",
    cs: "var(--teal-soft)",
    items: [
      {
        t: "Os 8 passos da entrevista",
        x: "o roteiro metódico completo",
        oq: "Uma ordem para conduzir a conversa.",
        ps: "Não se perder nem desenhar cedo demais.",
        cf: "Pergunte, faça as contas, desenhe por alto, cuide dos dados e da API, fale do que pode falhar e de como acompanhar. Use os primeiros minutos só com perguntas."
      },
      {
        t: "Teorema PACELC",
        x: "latência vs consistência no dia a dia",
        oq: "Uma escolha: responder rápido ou garantir o dado mais novo.",
        ps: "Ela aparece todo dia, não só quando a rede falha.",
        cf: "Esperar todas as cópias garante o valor, mas demora. Responder com uma só é rápido e pode vir antigo. Muitos bancos deixam escolher a cada consulta."
      },
      {
        t: "Latências de Jeff Dean",
        x: "as ordens de grandeza da física",
        oq: "Os tempos que vale guardar na cabeça.",
        ps: "Conferir um desenho em segundos.",
        cf: "Memória: 100 nanossegundos. Disco SSD: cerca de 100 microssegundos. Rede no mesmo prédio: meio milissegundo. Entre continentes: mais de 100 milissegundos."
      },
      {
        t: "Fórmulas de guardanapo",
        x: "o truque dos 100k segundos",
        oq: "Atalhos para fazer a conta de cabeça.",
        ps: "Chegar a um número sem calculadora.",
        cf: "Um dia tem quase 100 mil segundos. Então, 100 milhões por dia são cerca de 1.000 por segundo. No pico, conte duas ou três vezes isso."
      }
    ]
  }
,
{
    g: "10",
    n: "17 Sistemas do Mundo Real",
    s: "arquitetura, fluxo e trade-offs dos casos canônicos",
    c: "var(--violet)",
    cs: "var(--violet-s)",
    items: [
      {
        t: "URL Shortener & KGS",
        x: "Base62 e pré-geração de chaves",
        oq: "Encurtador de links.",
        ps: "Um endereço longo vira um código curto e único.",
        cf: "Com 7 letras e números, há 3,5 trilhões de combinações. Gere os códigos antes, para não haver repetido. Use o redirecionamento 302 se quiser contar os cliques."
      },
      {
        t: "WhatsApp & Presence",
        x: "WebSockets e Heartbeat no Redis",
        oq: "Aplicativo de mensagens, como o WhatsApp.",
        ps: "Entregar na hora para quem está ligado.",
        cf: "Cada aparelho mantém uma conexão aberta. O sistema guarda em qual servidor cada um está. Quem está desligado recebe depois. \"Online\" é só um sinal que vence se não for renovado."
      },
      {
        t: "Uber & Geohash",
        x: "telemetria e matching geoespacial",
        oq: "Aplicativo de corrida, como o Uber.",
        ps: "Achar um motorista perto em instantes.",
        cf: "O mapa é dividido em quadrados, e você procura no seu e nos vizinhos. O motorista fica reservado por alguns segundos, para não receber dois chamados."
      },
      {
        t: "Netflix & ABR Video",
        x: "chunking e CDN descentralizada",
        oq: "Vídeo sob demanda, como a Netflix.",
        ps: "Assistir sem travar, até com internet ruim.",
        cf: "Cada filme é cortado em pedaços de poucos segundos, em várias qualidades. O aplicativo escolhe a qualidade de cada pedaço. Eles vêm de um servidor perto de você."
      },
      {
        t: "Google Maps & Contraction",
        x: "map tiles e grafos rodoviários",
        oq: "Mapa com rotas, como o Google Maps.",
        ps: "Calcular um caminho longo em instantes.",
        cf: "O mapa vem em quadradinhos prontos. Para a rota, os atalhos pelas estradas principais já estão calculados, e o trânsito ajusta os tempos."
      },
      {
        t: "Search & Inverted Index",
        x: "URL frontier e busca invertida",
        oq: "Um buscador de páginas.",
        ps: "Achar uma palavra entre bilhões de textos.",
        cf: "Em vez de ler tudo, ele guarda, para cada palavra, a lista de páginas em que ela aparece. Ao visitar os sites, espera entre um pedido e outro para não derrubá-los."
      },
      {
        t: "Flash Sale & Redlock",
        x: "estoque atômico e padrão Saga",
        oq: "Venda de ingressos com muita gente ao mesmo tempo.",
        ps: "Não vender o mesmo lugar duas vezes.",
        cf: "Uma fila na entrada controla quantos passam. O estoque diminui em um passo só. A reserva tem prazo e volta se a pessoa não pagar."
      },
      {
        t: "Twitter & Hybrid Fanout",
        x: "push para comuns, pull para celebridades",
        oq: "A lista de postagens, como a do X.",
        ps: "Abrir a tela rápido para milhões de pessoas.",
        cf: "Quando alguém comum posta, a postagem já vai para a lista de cada seguidor. Quem tem milhões de seguidores fica de fora, e a postagem entra na hora da leitura."
      },
      {
        t: "Notificações & Multi-Canal",
        x: "prioridade e deduplicação",
        oq: "Envio de avisos por celular, SMS e e-mail.",
        ps: "O código de acesso não pode esperar atrás de uma promoção.",
        cf: "Filas separadas por urgência. Cada aviso tem um identificador, para não sair duas vezes. Respeite o que a pessoa escolheu receber."
      },
      {
        t: "Drive & Block Deduplication",
        x: "chunks de 4MB e delta-sync",
        oq: "Guardar e sincronizar arquivos, como o Google Drive.",
        ps: "Mudar uma linha não envia o arquivo todo.",
        cf: "O arquivo é cortado em blocos, e só os que mudaram sobem. Blocos iguais são guardados uma vez. Os nomes e as permissões ficam em um banco."
      },
      {
        t: "Rate Limiter Distribuído",
        x: "Token Bucket e Sliding Window",
        oq: "Limitar quantos pedidos cada pessoa faz.",
        ps: "Um só não atrapalha todos.",
        cf: "Imagine um balde de fichas que se enche aos poucos. Cada pedido gasta uma. Acabou, a resposta é 429, dizendo quando voltar."
      },
      {
        t: "Cache Distribuído & Anticatástrofe",
        x: "consistent hashing e stampede",
        oq: "Um cache dividido em várias máquinas.",
        ps: "Aguentar mais dados e a queda de uma delas.",
        cf: "As chaves são espalhadas de um jeito que perder uma máquina muda só uma parte. Varie os prazos, para que tudo não vença junto."
      },
      {
        t: "Autocomplete & Trie Top-K",
        x: "árvore de prefixos com Top-5 pré-salvo",
        oq: "As sugestões que aparecem enquanto você digita.",
        ps: "Responder antes da próxima letra.",
        cf: "Para cada começo de palavra, as cinco melhores sugestões já estão prontas. Elas são recalculadas de tempos em tempos, não a cada letra."
      },
      {
        t: "Métricas & Gorilla TSDB",
        x: "compressão delta-of-delta e rollup",
        oq: "Guardar números de milhares de serviços a cada segundo.",
        ps: "Ver o que aconteceu sem gastar uma fortuna.",
        cf: "Números próximos ocupam pouco espaço quando se guarda só a diferença. Os recentes ficam detalhados, e os antigos viram médias."
      },
      {
        t: "Stripe & Double-Entry Ledger",
        x: "partida dobrada e idempotência",
        oq: "Um sistema de pagamento, como o Stripe.",
        ps: "Nenhum centavo some ou aparece.",
        cf: "Todo dinheiro que sai de um lugar entra em outro, em duas linhas que somam zero. As linhas nunca são alteradas. Um código por operação evita cobrar duas vezes."
      },
      {
        t: "YouTube & Transcoding DAG",
        x: "upload resumível, GOP slicing e Vitess",
        oq: "Site em que as pessoas enviam vídeos, como o YouTube.",
        ps: "Receber muito vídeo e deixar pronto logo.",
        cf: "O envio pode continuar de onde parou. O vídeo é cortado em trechos, e muitas máquinas convertem ao mesmo tempo. As visualizações são somadas em lotes."
      },
      {
        t: "Spotify & Audio Prefetch",
        x: "start sub-200ms e Spotify Connect",
        oq: "Música pela internet, como o Spotify.",
        ps: "A música começa assim que você toca.",
        cf: "O aplicativo baixa antes o começo das próximas. O que você já ouviu fica no aparelho. Um serviço à parte sabe qual aparelho está tocando."
      }
    ]
  }
,
{
    g: "11",
    n: "System Design para IA",
    s: "model serving, RAG híbrido, MCP e agentes em escala",
    c: "var(--cyan)",
    cs: "var(--arc-soft)",
    items: [
      {
        t: "Inference Serving & PagedAttention",
        x: "continuous batching e gestão de VRAM",
        oq: "Servir um modelo de linguagem para muita gente.",
        ps: "A placa de vídeo é cara e precisa trabalhar cheia.",
        cf: "Primeiro o modelo lê a pergunta, depois escreve palavra por palavra. Novas perguntas entram no meio, sem esperar as outras acabarem. A memória é dividida em pedaços."
      },
      {
        t: "Enterprise RAG & Hybrid Search",
        x: "BM25 + Dense Vectors + Reranking",
        oq: "O modelo responde com base nos documentos da empresa.",
        ps: "Reduz respostas inventadas e mostra a fonte.",
        cf: "Você busca por palavra exata e por significado, junta os resultados e escolhe os melhores trechos. Eles vão na pergunta. O modelo ainda pode errar."
      },
      {
        t: "Protocolo MCP (Model Context Protocol)",
        x: "o padrão aberto de conexão com IA",
        oq: "Um padrão para ligar modelos de IA a ferramentas e dados.",
        ps: "Escrever a ligação uma vez e usar em vários aplicativos.",
        cf: "O seu servidor diz o que oferece. O aplicativo mostra ao modelo e controla o que ele pode usar. Confira as permissões também no servidor."
      },
      {
        t: "Semantic Cache & AI Agents",
        x: "ReAct loop e economia radical de tokens",
        oq: "Reaproveitar respostas e controlar um agente de IA.",
        ps: "Gastar menos e responder mais rápido.",
        cf: "Se a pergunta é quase igual a outra, use a resposta guardada, com cuidado, porque parecida não é igual. Limite quantos passos o agente pode dar."
      }
    ]
  }
,
{g:"12",n:"Como aprender de verdade",s:"vídeo dá o mapa, doc dá a precisão, lab fixa",c:"var(--amber)",cs:"var(--amber-soft)",items:[
 {t:"O ciclo",x:"e a volta que quase ninguém faz",dg:"ciclo",oq:"Uma sequência para estudar cada assunto.",ps:"Reconhecer um desenho não é saber explicar.",cf:"Leia, feche a página e desenhe de memória. Monte uma parte pequena, veja o que quebra e escreva o motivo."},
 {t:"Canais e cursos em português",x:"para este assunto",oq:"Canais sobre sistemas grandes.",ps:"Ver outra pessoa pensando em voz alta ajuda.",cf:"Em português: Rodrigo Branas, Fabio Akita, Full Cycle e Código Fonte TV. Em inglês, com desenhos: ByteByteGo. Confira os números na documentação."},
 {t:"Como pesquisar",x:"o nome exato, na fonte certa",oq:"Como procurar a resposta.",ps:"O nome certo leva à página certa.",cf:"No banco, rode EXPLAIN ANALYZE antes de tudo. Depois procure pelo nome do problema, como \"keyset pagination\", e não por \"API lenta\".",ex:"site:postgresql.org index-only scan covering\n\"keyset pagination\" tuple comparison postgres\n\"hot partition\" dynamodb partition key design\ncache stampede thundering herd mitigation"},
 {t:"Praticar: os quatro casos",x:"o laboratório que fecha o documento",oq:"Quatro experiências para fazer na sua máquina.",ps:"Ver o tempo mudar convence mais do que ler.",cf:"Compare a página do fim com os dois jeitos de paginar. Encha o conjunto de conexões. Ponha o filtro antes do índice. Grave linha por linha e depois em lotes.",ex:"# a curva que prova a paginacao\nfor p in 1 10 100 1000 5000; do\n  psql -c \"EXPLAIN ANALYZE SELECT * FROM pedido\n           ORDER BY criado_em DESC, id DESC\n           LIMIT 10 OFFSET $((p*10));\"\ndone\n# offset: o tempo cresce. keyset: o tempo nao muda.",star:true}
]}
];


/* ---------- render ---------- */


/* ---------- render ---------- */
/* ================== NAVEGAÇÃO (trilha + conteúdo) ================== */
var nav=document.getElementById("nav");
var navMap={};
function navHead(txt){var a=document.createElement("a");a.className="sec";a.style.color="var(--soft)";a.style.marginTop="18px";a.style.fontSize=".68rem";a.textContent=txt;nav.appendChild(a);}
/* ================== TRILHA ================== */
var flat=[];T.forEach(function(g){g.items.forEach(function(it){it._g=g;flat.push(it);});});
flat.forEach(function(it,i){it._i=i;it._id=it.t.toLowerCase().replace(/[^a-z0-9]+/g,'-');});
var KEYT="system-design-completo-CL-trilha-v1";
var doneT={};try{doneT=JSON.parse(localStorage.getItem(KEYT)||"{}");}catch(e){}
var track=document.getElementById("track"),lg=document.getElementById("lg");
navHead("A trilha · 12 marcos");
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
  if(it.caso)h+='<div class="blk"><h4>No caso concreto</h4><p>'+it.caso+'</p></div>';
  if(it.map)h+='<div class="blk"><h4>Onde a teoria mora</h4><table class="vmap"><tbody>'+it.map.map(function(r){return '<tr><td class="vp">'+r[0]+'</td><td>'+r[1]+'</td></tr>';}).join('')+'</tbody></table></div>';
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
  e=e.replace(/(\/\/[^\n]*|#[^\n]*|--[^\n]*)/g,'<span class="c">$1</span>');
  e=e.replace(/"([^"\n]*)"/g,'<span class="s">"$1"</span>');
  e=e.replace(/\b(class|interface|record|enum|new|return|static|final|void|try|catch|finally|throw|throws|if|else|for|while|switch|case|public|private|protected|var|implements|extends|import|SELECT|FROM|WHERE|AND|OR|ORDER|BY|LIMIT|INSERT|INTO|VALUES|UPDATE|SET|CREATE|INDEX|UNIQUE|EXPLAIN|ANALYZE)\b/g,'<span class="k">$1</span>');
  e=e.replace(/\b(int|long|double|boolean|String|List|Map|Set|Optional|BigDecimal|LocalDate|Duration|Instant|Page|Slice)\b/g,'<span class="t">$1</span>');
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
navHead("O conteúdo · 12 partes");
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
var KEYM="system-design-completo-CL-conteudo-v1";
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
    var txt=(it.t+" "+it.x+" "+it.oq+" "+it.ps+" "+it.cf+" "+(it.caso||"")).toLowerCase();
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
  e=e.replace(/\b(abstract|assert|boolean|break|byte|case|catch|char|class|const|continue|default|do|double|else|enum|extends|final|finally|float|for|if|implements|import|instanceof|int|interface|long|native|new|package|private|protected|public|record|return|sealed|permits|short|static|super|switch|synchronized|this|throw|throws|transient|try|var|void|volatile|while|when|yield|true|false|null|SELECT|FROM|WHERE|AND|OR|INSERT|INTO|VALUES|UPDATE|SET|JOIN|ON|ORDER|BY|LIMIT|OFFSET|BEGIN|COMMIT|ROLLBACK|CREATE|INDEX|UNIQUE|EXPLAIN|ANALYZE|FOR|DESC|ASC|WITH|AS|GROUP|HAVING|PARTITION)\b/g,'<span class="k">$1</span>');
  e=e.replace(/\b([A-Z][A-Za-z0-9_]*)\b/g,'<span class="t">$1</span>');
  e=e.replace(/(?<!§)\b(\d[\d_]*)\b(?!§)/g,'<span class="n">$1</span>');
  e=e.replace(/§(\d+)§/g,function(_,i){return store[+i];});
  el.innerHTML=e;
}
document.querySelectorAll("section.part pre code").forEach(hl);
paint();onScroll();
/* ================== MODO TESTE (retrieval practice) ================== */
(function(){
 var RK="system-design-completo-CL-rev-v1";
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

/* "Para ir alem" recolhido nao sai no papel. Abre todos antes de imprimir e
   devolve ao estado anterior depois, para nao mudar o que a pessoa via. */
(function(){
  var abertos=null;
  function antes(){
    var ds=document.querySelectorAll("details.alem");
    abertos=[];
    for(var i=0;i<ds.length;i++){abertos.push(ds[i].open);ds[i].open=true;}
  }
  function depois(){
    if(!abertos)return;
    var ds=document.querySelectorAll("details.alem");
    for(var i=0;i<ds.length;i++)ds[i].open=abertos[i];
    abertos=null;
  }
  window.addEventListener("beforeprint",antes);
  window.addEventListener("afterprint",depois);
  if(window.matchMedia){
    var mq=matchMedia("print");
    if(mq.addEventListener)mq.addEventListener("change",function(e){e.matches?antes():depois();});
  }
})();
