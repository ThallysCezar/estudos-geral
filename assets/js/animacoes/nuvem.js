/* Cenas das mini animacoes de Nuvem. O formato esta explicado em assets/js/animacoes.js. */
window.ANIMACOES = {
  a4: {
    h: 225,
    v: [
      ["As duas na mesma zona", {
        n: { c: [55, 112, "Clientes"], lb: [200, 112, "Balanceador", { c: "am" }], a: [370, 45, "Máquina 1", { s: "zona a", c: "vd" }], b: [370, 180, "Máquina 2", { s: "zona a", c: "vd" }] },
        l: ["c-lb", "lb-a", "lb-b"],
        p: [
          { d: "Duas máquinas, as duas no mesmo datacenter: a zona a.", go: ["c>lb", "lb>a + lb>b"] },
          { d: "Falta energia na zona a. As duas caem juntas.", depois: { a: { s: "sem energia", c: "vm" }, b: { s: "sem energia", c: "vm" } } },
          { d: "O balanceador não tem para quem mandar. Pagar por duas não ajudou.", go: ["c>lb", "lb>a||vm|x + lb>b||vm|x"], depois: { c: { s: "erro", c: "vm" } } }
        ]
      }],
      ["Uma em cada zona", {
        n: { c: [55, 112, "Clientes"], lb: [200, 112, "Balanceador", { c: "am" }], a: [370, 45, "Máquina 1", { s: "zona a", c: "vd" }], b: [370, 180, "Máquina 2", { s: "zona b", c: "vd" }] },
        l: ["c-lb", "lb-a", "lb-b"],
        p: [
          { d: "As mesmas duas máquinas, em datacenters separados.", go: ["c>lb", "lb>a + lb>b"] },
          { d: "Falta energia na zona a. Só a máquina 1 cai.", depois: { a: { s: "sem energia", c: "vm" } } },
          { d: "O balanceador percebe que ela não responde e manda todos para a 2.", go: ["lb>a|ok?|vm|x", "c>lb", "lb>b||vd"] },
          { d: "A energia volta, a máquina 1 responde de novo, e ele volta a dividir.", antes: { a: { s: "zona a", c: "vd" } }, go: ["c>lb", "lb>a + lb>b"] }
        ]
      }]
    ]
  },
  b2: {
    h: 235,
    n: { g: [80, 45, "Processador", { b: 0.35, s: "média: 35%", c: "vd", w: 130 }], r: [80, 185, "Regra", { s: "alvo: 60%", c: "am", w: 130 }], a: [260, 45, "Máquina 1", { c: "ci" }], b: [380, 45, "Máquina 2", { c: "ci" }], c: [260, 185, "Máquina 3", { c: "ci", s: "ligando", o: 0 }], d: [380, 185, "Máquina 4", { c: "ci", s: "ligando", o: 0 }] },
    p: [
      { d: "Duas máquinas dão conta do dia comum. A regra pede para manter a média perto de 60%." },
      { d: "Sexta, 20h: o movimento sobe, e a média vai a 90%.", depois: { g: { b: 0.9, s: "média: 90%", c: "vm" } } },
      { d: "Depois de alguns minutos assim, o provedor pede duas máquinas novas.", depois: { r: { s: "faltam 2" }, c: { o: 0.55 }, d: { o: 0.55 } } },
      { d: "Elas ainda estão ligando. Nesse intervalo, as antigas aguentam sozinhas.", depois: { g: { b: 0.95, s: "média: 95%" } } },
      { d: "Prontas, elas passam a receber pedidos, e a média desce.", depois: { c: { o: 1, s: "pronta", c: "vd" }, d: { o: 1, s: "pronta", c: "vd" }, g: { b: 0.5, s: "média: 50%", c: "vd" }, r: { s: "alvo: 60%" } } },
      { d: "De madrugada o movimento cai, e as duas são desligadas. Você para de pagar por elas.", depois: { c: { o: 0 }, d: { o: 0 }, g: { b: 0.3, s: "média: 30%" } } }
    ]
  },
  b3: {
    h: 200,
    n: { c: [60, 100, "Cliente"], b: [205, 100, "Bucket", { c: "am" }], f: [370, 100, "Função", { s: "nada ligado", c: "cz", w: 124 }] },
    l: ["c-b", "b-f"],
    p: [
      { d: "Ninguém enviou nada ainda. Não há máquina ligada, e não há cobrança." },
      { d: "Chega um comprovante. O provedor precisa criar um ambiente e iniciar o Java.", go: ["c>b|foto|am", "b>f||am"], depois: { f: { s: "iniciando… 3 s", c: "la" } } },
      { d: "Essa espera é a partida a frio. Depois dela, o código roda e grava a miniatura.", go: ["f>b||vd"], depois: { f: { s: "2 s de trabalho", c: "vd" } } },
      { d: "Outro comprovante chega logo depois. O ambiente ainda está quente: sem espera.", go: ["c>b|foto|am", "b>f||am", "f>b||vd"], depois: { f: { s: "2 s de trabalho" } } },
      { d: "Passa um tempo sem nada chegar, e ele é desligado. O próximo pagará a partida a frio de novo.", depois: { f: { s: "nada ligado", c: "cz" } } }
    ]
  },
  c3: {
    h: 220,
    v: [
      ["Liberar por endereço", {
        n: { a: [75, 45, "Máquina 1", { s: "10.0.11.5", c: "ci" }], b: [75, 175, "Máquina nova", { s: "10.0.11.87", c: "am", o: 0 }], g: [250, 110, "Regra", { L: ["10.0.11.5  ok", "10.0.11.6  ok"], c: "ro" }], db: [395, 110, "Banco", { c: "ci", w: 76 }] },
        l: ["a-g", "b-g", "g-db"],
        p: [
          { d: "A regra do banco lista os endereços que podem entrar." },
          { d: "A máquina 1 está na lista. Passa.", go: ["a>g||vd", "g>db||vd"], depois: { g: { hl: 0 } } },
          { d: "A escala automática cria outra máquina, com um endereço que ninguém cadastrou.", antes: { b: { o: 1 }, g: { hl: null } } },
          { d: "Ela não está na lista. Bloqueada, bem na hora em que era mais necessária.", go: ["b>g||vm|x"], depois: { b: { c: "vm" } } }
        ]
      }],
      ["Liberar por grupo", {
        n: { a: [75, 45, "Máquina 1", { s: "grupo: app", c: "ci" }], b: [75, 175, "Máquina nova", { s: "grupo: app", c: "am", o: 0 }], g: [250, 110, "Regra", { L: ["grupo app  ok"], c: "ro" }], db: [395, 110, "Banco", { c: "ci", w: 76 }] },
        l: ["a-g", "b-g", "g-db"],
        p: [
          { d: "Agora a regra não fala de endereços. Ela diz: \"quem é do grupo app pode entrar\"." },
          { d: "A máquina 1 é do grupo. Passa.", go: ["a>g||vd", "g>db||vd"], depois: { g: { hl: 0 } } },
          { d: "A máquina nova já nasce no grupo app.", antes: { b: { o: 1 } } },
          { d: "Ela passa também, e ninguém precisou mexer na regra.", go: ["b>g||vd", "g>db||vd"], depois: { b: { c: "vd" } } }
        ]
      }]
    ]
  },
  c4: {
    h: 225,
    v: [
      ["O teste consulta o banco", {
        n: { lb: [65, 112, "Balanceador", { c: "am" }], a: [235, 35, "Máquina 1", { c: "vd", s: "no ar" }], b: [235, 112, "Máquina 2", { c: "vd", s: "no ar" }], c: [235, 190, "Máquina 3", { c: "vd", s: "no ar" }], db: [390, 112, "Banco", { s: "normal", c: "ci" }] },
        l: ["lb-a", "lb-b", "lb-c", "a-db", "b-db", "c-db"],
        p: [
          { d: "O balanceador testa cada máquina abrindo uma página, e essa página consulta o banco.", go: ["lb>a|ok? + lb>b|ok? + lb>c|ok?", "a>db + b>db + c>db"] },
          { d: "O banco fica lento por um minuto.", antes: { db: { s: "lento", c: "la" } } },
          { d: "As três respondem tarde demais. Para o balanceador, as três pararam.", go: ["lb>a|ok?|vm + lb>b|ok?|vm + lb>c|ok?|vm"], depois: { a: { s: "fora", c: "vm" }, b: { s: "fora", c: "vm" }, c: { s: "fora", c: "vm" } } },
          { d: "Não sobrou ninguém para atender. As máquinas estavam boas.", depois: { lb: { s: "ninguém", c: "vm" } } }
        ]
      }],
      ["O teste olha só a máquina", {
        n: { lb: [65, 112, "Balanceador", { c: "am" }], a: [235, 35, "Máquina 1", { c: "vd", s: "no ar" }], b: [235, 112, "Máquina 2", { c: "vd", s: "no ar" }], c: [235, 190, "Máquina 3", { c: "vd", s: "no ar" }], db: [390, 112, "Banco", { s: "lento", c: "la" }] },
        l: ["lb-a", "lb-b", "lb-c", "a-db", "b-db", "c-db"],
        p: [
          { d: "O teste agora pergunta só: \"você está de pé?\". O banco está lento do mesmo jeito." },
          { d: "As três respondem na hora e continuam no ar. Algumas páginas demoram, e o sistema não cai.", go: ["lb>a|ok? + lb>b|ok? + lb>c|ok?", "a>lb|ok|vd + b>lb|ok|vd + c>lb|ok|vd"] },
          { d: "A máquina 2 trava de verdade. Ela falha três testes seguidos e sai da lista.", go: ["lb>b|ok?|vm|x", "lb>b|ok?|vm|x"], depois: { b: { s: "fora", c: "vm" } } },
          { d: "As outras assumem. O teste tirou só quem precisava sair.", go: ["lb>a||vd + lb>c||vd"] }
        ]
      }]
    ]
  },
  c5: {
    h: 220,
    n: { a: [70, 45, "Ana, em Lisboa", { c: "rs" }], b: [70, 175, "Rui, em Lisboa", { c: "rs" }], cdn: [235, 110, "Ponto em Lisboa", { s: "sem a foto", c: "am" }], sp: [385, 110, "São Paulo", { s: "original", c: "ci" }] },
    l: ["a-cdn", "b-cdn", "cdn-sp"],
    p: [
      { d: "As fotos ficam em São Paulo. A CDN tem um ponto perto de cada cliente." },
      { d: "Ana abre a página. O ponto de Lisboa ainda não tem a foto.", go: ["a>cdn||rs"] },
      { d: "Ele atravessa o oceano uma vez, entrega e guarda uma cópia.", go: ["cdn>sp||la", "sp>cdn||la", "cdn>a||vd"], depois: { cdn: { s: "com a foto", c: "vd" }, a: { s: "250 ms", c: "la" } } },
      { d: "Rui abre a mesma página. A cópia já está perto dele, e São Paulo nem fica sabendo.", go: ["b>cdn||rs", "cdn>b||vd"], depois: { b: { s: "15 ms", c: "vd" } } },
      { d: "Quando o prazo da cópia vence, o ponto pergunta a São Paulo de novo.", antes: { cdn: { s: "prazo venceu", c: "la" } }, go: ["cdn>sp||la", "sp>cdn||la"], depois: { cdn: { s: "com a foto", c: "vd" } } }
    ]
  },
  d3: {
    h: 215,
    v: [
      ["Sem versões", {
        n: { s: [70, 107, "Script", { s: "com defeito", c: "la" }], b: [320, 107, "Bucket, em 3 cópias", { L: ["123.pdf", "124.pdf", "125.pdf"], w: 180, c: "ci" }] },
        l: ["s-b"],
        p: [
          { d: "O provedor guarda várias cópias de cada arquivo. Perder um por defeito de disco é quase impossível." },
          { d: "O script manda apagar o 123. O provedor obedece, em todas as cópias.", go: ["s>b|apagar 123|vm"], depois: { b: { L: ["", "124.pdf", "125.pdf"], c: "vm" } } },
          { d: "A durabilidade protege contra o disco que quebra. Contra um comando seu, não." }
        ]
      }],
      ["Com versões", {
        n: { s: [70, 107, "Script", { s: "com defeito", c: "la" }], b: [320, 107, "Bucket com versões", { L: ["123.pdf", "124.pdf", "125.pdf"], w: 180, c: "ci" }] },
        l: ["s-b"],
        p: [
          { d: "Com o versionamento ligado, apagar não remove. Só acrescenta uma marca." },
          { d: "O mesmo script manda apagar o 123.", go: ["s>b|apagar 123|vm"], depois: { b: { L: ["123.pdf  (apagado)", "124.pdf", "125.pdf"], hl: 0, c: "la" } } },
          { d: "Quem procura o arquivo não o acha, mas ele continua embaixo da marca." },
          { d: "A equipe remove a marca, e o arquivo volta.", antes: { s: { t: "Equipe", s: "corrigindo", c: "vd" } }, go: ["s>b|tirar marca|vd"], depois: { b: { L: ["123.pdf", "124.pdf", "125.pdf"], c: "vd" } } }
        ]
      }]
    ]
  },
  e3: {
    h: 215,
    v: [
      ["20 conexões por máquina", {
        n: { a: [85, 107, "Máquinas", { s: "3 × 20 = 60", c: "ci", w: 130 }], db: [330, 107, "Conexões do banco", { q: [12, 20], s: "60 de 100", c: "vd", w: 170 }] },
        l: ["a-db"],
        p: [
          { d: "Três máquinas abrem até 20 conexões cada. O banco aceita 100. Cada quadrado vale 5." },
          { d: "A promoção começa, e a escala automática leva a 20 máquinas.", antes: { a: { s: "20 × 20 = 400", c: "la" } }, go: ["a>db||la"], depois: { db: { q: [20, 20], s: "100 de 100", c: "la" } } },
          { d: "Faltam 300 lugares. O banco começa a recusar, e o sistema cai por ter mais máquinas.", go: ["a>db|conectar|vm", "db>a|recusado|vm"], depois: { db: { c: "vm" }, a: { c: "vm" } } }
        ]
      }],
      ["4 conexões por máquina", {
        n: { a: [85, 107, "Máquinas", { s: "3 × 4 = 12", c: "ci", w: 130 }], db: [330, 107, "Conexões do banco", { q: [3, 20], s: "12 de 100", c: "vd", w: 170 }] },
        l: ["a-db"],
        p: [
          { d: "A conta começa pelo limite: 100 lugares, até 20 máquinas. Sobra pouco para cada uma." },
          { d: "Com 20 máquinas de 4 conexões, são 80. Cabe, com folga.", antes: { a: { s: "20 × 4 = 80" } }, go: ["a>db||vd"], depois: { db: { q: [16, 20], s: "80 de 100" } } },
          { d: "Quatro bastam porque cada uma fica ocupada por 10 ms e volta logo para a próxima.", go: ["a>db||vd", "db>a||vd", "a>db||vd", "db>a||vd"] }
        ]
      }]
    ]
  },
  f2: {
    h: 220,
    n: { app: [75, 110, "OrderFlow", { s: "sem chave", c: "ci" }], md: [250, 45, "Metadados", { s: "só na máquina", c: "ro" }], b: [250, 175, "Bucket", { c: "am" }], l: [390, 110, "Invasor", { c: "cz" }] },
    l: ["app-md", "app-b", "l-b"],
    p: [
      { d: "Não há chave no código nem na configuração. A máquina tem um papel, que diz o que ela pode fazer." },
      { d: "A aplicação pede uma credencial a um endereço que só existe dentro da máquina.", go: ["app>md|pedir", "md>app|6 h|vd"], depois: { app: { s: "vale 6 h", c: "vd" } } },
      { d: "Com ela, lê o comprovante.", go: ["app>b|ler|vd", "b>app||vd"] },
      { d: "Alguém de fora tenta ler. Não tem papel nem credencial.", go: ["l>b|ler|vm|x"], depois: { l: { s: "negado", c: "vm" } } },
      { d: "Antes de vencer, a credencial é trocada sozinha. Se uma vazar, ela para de valer em poucas horas.", go: ["app>md|renovar", "md>app|nova|vd"] }
    ]
  },
  g1: {
    h: 225,
    v: [
      ["Uma fila para os dois", {
        n: { p: [55, 112, "Pedidos", { s: "1, 2, 3, 4" }], f: [200, 112, "Fila", { c: "am", s: "—" }], n: [375, 45, "Notas", { s: "recebeu: —", c: "ci", w: 116 }], e: [375, 180, "E-mail", { s: "recebeu: —", c: "ci", w: 116 }] },
        l: ["p-f", "f-n", "f-e"],
        p: [
          { d: "O serviço de notas e o de e-mail leem a mesma fila." },
          { d: "Em uma fila, cada mensagem vai para um leitor só.", go: ["p>f|1|am", "f>n|1|am", "p>f|2|am", "f>e|2|am"], depois: { n: { s: "recebeu: 1" }, e: { s: "recebeu: 2" } } },
          { d: "Metade dos pedidos fica sem nota. A outra metade, sem e-mail.", go: ["p>f|3|am", "f>n|3|am", "p>f|4|am", "f>e|4|am"], depois: { n: { s: "recebeu: 1, 3", c: "vm" }, e: { s: "recebeu: 2, 4", c: "vm" } } }
        ]
      }],
      ["Um tópico, duas filas", {
        n: { p: [55, 112, "Pedidos", { s: "1, 2, 3, 4" }], f: [200, 112, "Tópico", { c: "ro" }], n: [375, 45, "Fila de notas", { s: "tem: —", c: "am", w: 116 }], e: [375, 180, "Fila de e-mail", { s: "tem: —", c: "am", w: 116 }] },
        l: ["p-f", "f-n", "f-e"],
        p: [
          { d: "O tópico não guarda: ele copia. Cada serviço tem a própria fila." },
          { d: "O pedido 1 vira duas cópias.", go: ["p>f|1|am", "f>n|1|am + f>e|1|am"], depois: { n: { s: "tem: 1" }, e: { s: "tem: 1" } } },
          { d: "O mesmo vale para os outros. Todo pedido chega aos dois.", go: ["p>f|2 a 4|am", "f>n|2 a 4|am + f>e|2 a 4|am"], depois: { n: { s: "tem: 1, 2, 3, 4", c: "vd" }, e: { s: "tem: 1, 2, 3, 4", c: "vd" } } }
        ]
      }]
    ]
  },
  g3: {
    h: 225,
    n: { f: [80, 60, "Fila de notas", { L: ["pedido 7, sem CPF", "pedido 8", "pedido 9"], c: "am", w: 150 }], s: [355, 60, "Serviço de notas", { s: "lendo", c: "ci" }], d: [355, 180, "Fila de falhas", { s: "vazia", c: "cz" }], e: [80, 180, "Equipe", { c: "ro" }] },
    l: ["f-s", "s-d", "d-e"],
    p: [
      { d: "O pedido 7 está sem CPF. Ele nunca vai dar certo, por mais que se tente." },
      { d: "O serviço lê, dá erro, e a mensagem volta. O SQS conta: uma.", go: ["f>s|7", "s>f|erro|vm"], antes: { f: { hl: 0 } }, depois: { s: { s: "leituras do 7: 1", c: "la" } } },
      { d: "Mais duas vezes. São três, o limite que você escolheu.", go: ["f>s|7", "s>f|erro|vm", "f>s|7", "s>f|erro|vm"], depois: { s: { s: "leituras do 7: 3", c: "vm" } } },
      { d: "O SQS tira a mensagem do caminho e a guarda na fila de falhas. O alarme toca.", go: ["s>d|7|vm", "d>e|alarme|la"], depois: { f: { L: ["pedido 8", "pedido 9", ""], hl: null }, d: { s: "pedido 7", c: "la" }, s: { s: "lendo", c: "ci" } } },
      { d: "Os pedidos 8 e 9 seguem, sem o 7 ocupar a vez deles a toda hora.", go: ["f>s|8|vd", "f>s|9|vd"], depois: { f: { L: ["", "", ""] } } },
      { d: "A equipe corrige o serviço e devolve a mensagem para a fila.", antes: { e: { s: "corrigiu", c: "vd" }, d: { s: "vazia", c: "cz" }, f: { L: ["pedido 7", "", ""] } }, go: ["f>s|7|vd"], depois: { f: { L: ["", "", ""] }, s: { s: "nota emitida", c: "vd" } } }
    ]
  },
  h1: {
    h: 290,
    n: { r: [55, 35, "Compra", { s: "id a1", c: "rs" }], o: [235, 35, "OrderFlow", { b: 0, s: "—", c: "ro", w: 190 }], e: [235, 125, "Estoque", { b: 0, s: "—", c: "ci", w: 190 }], p: [235, 215, "Pagamento", { b: 0, s: "—", c: "ci", w: 190 }], x: [400, 263, "Banco", { s: "—", c: "ci" }] },
    l: ["r-o", "o-e", "e-p", "p-x"],
    p: [
      { d: "Uma compra levou 8 segundos. Ela ganha um número logo na entrada: a1.", go: ["r>o|a1|rs"] },
      { d: "Cada serviço repassa o a1 ao próximo e anota quanto tempo levou.", go: ["o>e|a1|rs", "e>o||vd"], depois: { e: { b: 0.02, s: "0,1 s", c: "vd" } } },
      { d: "O pagamento também usa o a1.", go: ["e>p|a1|rs", "p>x||rs"], depois: { x: { s: "0,1 s", c: "vd" } } },
      { d: "A ferramenta junta tudo o que tem o a1 e desenha as barras.", depois: { p: { b: 0.95, s: "7,6 s", c: "vm" }, o: { b: 1, s: "8 s no total" } } },
      { d: "Está à vista: quase todo o tempo foi no pagamento. Sem o número, seriam quatro logs para comparar na mão." }
    ]
  },
  i3: {
    h: 220,
    v: [
      ["Azul e verde", {
        n: { c: [55, 110, "Clientes"], lb: [200, 110, "Balanceador", { c: "am" }], a: [370, 45, "Versão 1", { s: "100%", c: "ci" }], b: [370, 175, "Versão 2", { s: "0%", c: "vd", o: 0 }] },
        l: ["c-lb", "lb-a", "lb-b"],
        p: [
          { d: "A versão 1 atende todo mundo.", go: ["c>lb", "lb>a"] },
          { d: "A versão 2 sobe ao lado, inteira, e é testada sem nenhum cliente.", antes: { b: { o: 1, s: "em teste" } } },
          { d: "O balanceador muda todos de uma vez.", go: ["c>lb", "lb>b||vd"], depois: { a: { s: "0%, esperando", c: "cz" }, b: { s: "100%" } } },
          { d: "Deu problema? Basta voltar. A versão 1 ainda está ligada.", go: ["c>lb", "lb>a"], depois: { a: { s: "100%", c: "ci" }, b: { s: "0%", c: "vm" } } }
        ]
      }],
      ["Canário", {
        n: { c: [55, 110, "Clientes"], lb: [200, 110, "Balanceador", { c: "am" }], a: [370, 45, "Versão 1", { s: "100%", c: "ci" }], b: [370, 175, "Versão 2", { s: "0%", c: "vd", o: 0 }] },
        l: ["c-lb", "lb-a", "lb-b"],
        p: [
          { d: "A versão 1 atende todo mundo.", go: ["c>lb", "lb>a"] },
          { d: "A versão 2 recebe só 10% dos clientes.", antes: { b: { o: 1 } }, go: ["c>lb", "lb>a + lb>b||vd"], depois: { a: { s: "90%" }, b: { s: "10%" } } },
          { d: "A equipe compara os erros das duas por algum tempo. Um defeito atingiria só esses 10%." },
          { d: "Tudo certo: metade, e depois todos. A versão 1 é desligada.", go: ["c>lb", "lb>b||vd"], depois: { a: { s: "desligada", c: "cz", o: 0.4 }, b: { s: "100%" } } }
        ]
      }]
    ]
  }
};
