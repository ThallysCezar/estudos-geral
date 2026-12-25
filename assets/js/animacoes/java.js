/* Cenas das mini animacoes de Java. O formato esta explicado em assets/js/animacoes.js. */
window.ANIMACOES = {
  a1: {
    h: 235,
    n: { f: [70, 117, "Pedido.java", { s: "o que você escreve" , w: 126 }], b: [215, 117, "Pedido.class", { s: "bytecode", c: "am", o: 0, w: 104 }], w: [375, 35, "Windows", { s: "JVM", c: "ci", w: 100 }], m: [375, 117, "Mac", { s: "JVM", c: "ci", w: 100 }], x: [375, 200, "Linux", { s: "JVM", c: "ci", w: 100 }] },
    l: ["f-b", "b-w", "b-m", "b-x"],
    p: [
      { d: "Você escreve um arquivo só. Os três sistemas são diferentes, mas cada um tem a sua JVM." },
      { d: "O javac traduz o código uma vez. O resultado não é de nenhum sistema: é da JVM.", antes: { b: { o: 1 } }, go: ["f>b"] },
      { d: "O mesmo arquivo vai para os três, sem mudar nada.", go: ["b>w||am + b>m||am + b>x||am"] },
      { d: "Cada JVM traduz para o próprio sistema. É ela que muda, e não o seu programa.", depois: { w: { s: "rodando", c: "vd" }, m: { s: "rodando", c: "vd" }, x: { s: "rodando", c: "vd" } } }
    ]
  },
  a3: {
    h: 160,
    n: { c: [70, 80, "Chamadas", { s: "0" }], j: [220, 80, "JVM", { s: "observando", c: "ci", w: 110 }], m: [370, 80, "calcularPreco()", { s: "passo a passo", c: "la", b: 0.1, w: 134 }] },
    l: ["c-j", "j-m"],
    p: [
      { d: "O sistema acabou de subir. A JVM lê e executa uma instrução por vez. A barra mostra a velocidade." },
      { d: "Depois de algumas centenas de chamadas, um tradutor rápido gera a primeira versão.", go: ["c>j", "j>m"], depois: { c: { s: "centenas" }, m: { s: "1ª versão", c: "am", b: 0.5 } } },
      { d: "Ela continua olhando e percebe: o desconto é sempre do mesmo tipo.", go: ["c>j", "c>j"], depois: { c: { s: "milhares" }, j: { s: "sempre igual" } } },
      { d: "Ela aposta que isso não muda e gera uma versão bem mais rápida.", go: ["j>m||vd"], depois: { m: { s: "2ª versão", c: "vd", b: 1 } } },
      { d: "Apareceu outro tipo de desconto. A aposta falhou, e ela volta para a versão lenta.", go: ["c>j||rs"], depois: { j: { s: "tipo novo", c: "rs" }, m: { s: "passo a passo", c: "la", b: 0.1 } } },
      { d: "Depois traduz de novo, já contando com os dois tipos.", go: ["j>m||vd"], depois: { j: { s: "dois tipos", c: "ci" }, m: { s: "versão nova", c: "vd", b: 0.9 } } }
    ]
  },
  b1: {
    h: 215,
    n: { m: [80, 45, "meuPedido", { s: "aponta para o 1" , w: 124 }], p: [80, 170, "p", { s: "—", c: "am", o: 0, w: 124 }], a: [350, 45, "Pedido 1", { s: "NOVO", c: "ci", w: 110 }], b: [350, 170, "Pedido 2", { s: "NOVO", c: "rs", o: 0, w: 110 }] },
    l: ["m-a", "p-a", "p-b"],
    p: [
      { d: "A variável não guarda o pedido. Ela guarda o endereço dele." },
      { d: "Ao chamar pagar(meuPedido), o Java copia o endereço para p. O pedido não é copiado.", antes: { p: { o: 1 } }, go: ["m>p"], depois: { p: { s: "aponta para o 1" } } },
      { d: "p.setStatus(\"PAGO\") segue o endereço e muda o pedido 1.", go: ["p>a|PAGO|vd"], depois: { a: { s: "PAGO", c: "vd" } } },
      { d: "p = new Pedido(2) muda só o que está anotado em p.", antes: { b: { o: 1 } }, go: ["p>b"], depois: { p: { s: "aponta para o 2" } } },
      { d: "O método termina, e p some. meuPedido nunca mudou de endereço: vê o pedido 1, pago.", go: ["m>a||vd"], depois: { p: { o: 0 }, b: { o: 0.35, c: "cz" } } }
    ]
  },
  c4: {
    h: 225,
    v: [
      ["Só com equals", {
        n: { c: [85, 112, "Cupom NATAL10", { s: "usado agora", w: 130 }], a: [345, 35, "Gaveta 3", { s: "NATAL10", c: "ci", w: 120 }], b: [345, 112, "Gaveta 7", { s: "vazia", c: "ci", w: 120 }], d: [345, 190, "Gaveta 9", { s: "vazia", c: "ci", w: 120 }] },
        l: ["c-a", "c-b", "c-d"],
        p: [
          { d: "O cliente já usou o NATAL10. Ele está na gaveta 3." },
          { d: "Ele tenta de novo. É outro objeto, com o mesmo texto. Sem hashCode escrito, o número vem diferente: 7.", go: ["c>b|hash 7"], depois: { c: { s: "hashCode: 7" } } },
          { d: "A gaveta 7 está vazia. O equals nem chega a ser chamado.", go: ["b>c|não achei|la"] },
          { d: "O cupom é aceito pela segunda vez.", go: ["c>b||vm"], depois: { b: { s: "NATAL10", c: "vm" }, c: { c: "vm", s: "aceito de novo" } } }
        ]
      }],
      ["Com equals e hashCode", {
        n: { c: [85, 112, "Cupom NATAL10", { s: "usado agora", w: 130 }], a: [345, 35, "Gaveta 3", { s: "NATAL10", c: "ci", w: 120 }], b: [345, 112, "Gaveta 7", { s: "vazia", c: "ci", w: 120 }], d: [345, 190, "Gaveta 9", { s: "vazia", c: "ci", w: 120 }] },
        l: ["c-a", "c-b", "c-d"],
        p: [
          { d: "Agora o hashCode é calculado a partir do texto. Texto igual dá número igual." },
          { d: "O NATAL10 leva sempre à gaveta 3.", go: ["c>a|hash 3"], depois: { c: { s: "hashCode: 3" } } },
          { d: "Lá, o equals compara os dois e responde: é o mesmo. O cupom é recusado.", go: ["a>c|já existe|vd"], depois: { a: { c: "vd" }, c: { s: "recusado", c: "vd" } } }
        ]
      }]
    ]
  },
  d2: {
    h: 160,
    v: [
      ["ArrayList", {
        n: { c: [75, 80, "Cliente", { s: "está na lista?" }], l: [320, 80, "ArrayList", { s: "comparações: 0", q: [0, 10], c: "ci", w: 180 }] },
        l: ["c-l"],
        p: [
          { d: "A lista tem 20 mil nomes, em fila. Cada quadradinho é um pedaço dela." },
          { d: "Para saber se um nome está ali, ele compara desde o primeiro.", go: ["c>l"], depois: { l: { q: [5, 10], s: "comparações: 10 mil", c: "am" } } },
          { d: "Segue até achar. Se o nome não está, vai até o fim.", depois: { l: { q: [10, 10], s: "comparações: 20 mil", c: "vm" } } },
          { d: "E isso se repete para cada um dos 50 mil clientes. São até 1 bilhão de comparações.", go: ["l>c|não está|la", "c>l||vm"], depois: { l: { s: "até 1 bilhão" } } }
        ]
      }],
      ["HashSet", {
        n: { c: [75, 80, "Cliente", { s: "está na lista?" }], l: [320, 80, "HashSet", { s: "comparações: 0", q: [0, 10], c: "ci", w: 180 }] },
        l: ["c-l"],
        p: [
          { d: "Os mesmos 20 mil nomes, agora guardados em gavetas." },
          { d: "O nome vira um número, e o número diz a gaveta. Ele abre só essa.", go: ["c>l|hash"], depois: { l: { q: [1, 10], s: "1 gaveta aberta", c: "vd" } } },
          { d: "A resposta vem na hora, esteja o nome ali ou não.", go: ["l>c|não está|vd"], depois: { c: { c: "vd", s: "respondido" } } },
          { d: "Para os 50 mil clientes, são cerca de 50 mil buscas curtas, em vez de 1 bilhão.", depois: { l: { s: "50 mil no total" } } }
        ]
      }]
    ]
  },
  d3: {
    h: 235,
    n: { k: [75, 117, "\"caneca\"", { s: "R$ 30", w: 104 }], h: [205, 117, "hashCode", { s: "?", c: "am", w: 100 }], a: [370, 35, "Gaveta 2", { s: "vazia", c: "ci", w: 124 }], b: [370, 117, "Gaveta 5", { s: "vazia", c: "ci", w: 124 }], c: [370, 200, "Gaveta 11", { s: "vazia", c: "ci", w: 124 }] },
    l: ["k-h", "h-a", "h-b", "h-c"],
    p: [
      { d: "Vamos guardar o preço da caneca. O mapa tem 16 gavetas, e três aparecem aqui." },
      { d: "A chave vira um número, e uma conta com ele escolhe a gaveta 5.", go: ["k>h", "h>b"], depois: { h: { s: "gaveta 5" }, b: { s: "caneca", c: "vd" } } },
      { d: "Agora o boné. A conta dele também dá 5. Isso acontece, e não é erro.", antes: { k: { t: "\"boné\"", s: "R$ 40" }, h: { s: "?" } }, go: ["k>h", "h>b"], depois: { h: { s: "gaveta 5" } } },
      { d: "O equals diz que são chaves diferentes. Os dois ficam lado a lado na mesma gaveta.", depois: { b: { s: "caneca, boné", c: "am" } } },
      { d: "Para ler o preço da caneca, a mesma conta leva direto à gaveta 5. As outras nem são abertas.", antes: { k: { t: "\"caneca\"", s: "quanto custa?" } }, go: ["k>h", "h>b", "b>k|R$ 30|vd"], depois: { k: { s: "R$ 30", c: "vd" } } }
    ]
  },
  d5: {
    h: 160,
    n: { l: [55, 80, "Pedidos", { s: "5 na lista", c: "ci", w: 84 }], f: [165, 80, "filter", { s: "acima de 500", c: "am", w: 100 }], m: [275, 80, "map", { s: "nome", c: "ro", w: 74 }], t: [380, 80, "toList", { s: "limite: 2", c: "ci", w: 92 }] },
    l: ["l-f", "f-m", "m-t"],
    p: [
      { d: "Escrever filter e map não faz nada andar. Eles só anotam o que deve ser feito." },
      { d: "O toList liga a esteira. O pedido da Ana, de R$ 800, passa por tudo antes de o segundo começar.", go: ["l>f", "f>m", "m>t||vd"], depois: { t: { s: "Ana" } } },
      { d: "O do Beto, de R$ 90, para no filter. O map nem fica sabendo dele.", go: ["l>f||vm|x"] },
      { d: "O da Carla, de R$ 650, passa. O limite de 2 foi atingido.", go: ["l>f", "f>m", "m>t||vd"], depois: { t: { s: "Ana, Carla", c: "vd" } } },
      { d: "A esteira para. Os dois últimos pedidos nunca foram lidos.", depois: { l: { s: "2 não lidos", c: "cz" } } }
    ]
  },
  g5: {
    h: 225,
    v: [
      ["Ler, subtrair e gravar", {
        n: { a: [70, 45, "Compra A", { s: "—", w: 116 }], b: [70, 180, "Compra B", { s: "—", w: 116 }], d: [345, 112, "Banco", { s: "estoque: 1", c: "ci", w: 124 }] },
        l: ["a-d", "b-d"],
        p: [
          { d: "Resta uma caneca, e duas pessoas clicam em comprar no mesmo instante." },
          { d: "As duas leem o estoque. As duas veem 1.", go: ["d>a|1 + d>b|1"], depois: { a: { s: "1 menos 1 = 0" }, b: { s: "1 menos 1 = 0" } } },
          { d: "As duas gravam zero. O banco aceita, porque cada comando está certo.", go: ["a>d|0|la + b>d|0|la"], depois: { d: { s: "estoque: 0" } } },
          { d: "Duas compras confirmadas, uma caneca.", depois: { a: { s: "confirmada", c: "vm" }, b: { s: "confirmada", c: "vm" } } }
        ]
      }],
      ["Um comando só", {
        n: { a: [70, 45, "Compra A", { s: "—", w: 116 }], b: [70, 180, "Compra B", { s: "—", w: 116 }], d: [345, 112, "Banco", { s: "estoque: 1", c: "ci", w: 124 }] },
        l: ["a-d", "b-d"],
        p: [
          { d: "Agora quem confere é o banco: \"tire 1, se o estoque for maior que zero\"." },
          { d: "As duas chegam juntas. Uma pega a linha, e a outra espera.", go: ["a>d|tirar 1 + b>d|tirar 1"], depois: { a: { s: "alterando", c: "am" }, b: { s: "esperando", c: "la" } } },
          { d: "A primeira confirma. O estoque vai a zero.", go: ["d>a|1 linha|vd"], depois: { a: { s: "confirmada", c: "vd" }, d: { s: "estoque: 0" } } },
          { d: "A segunda confere de novo, já com o valor novo. Zero não é maior que zero.", go: ["d>b|0 linhas|la"], depois: { b: { s: "acabou", c: "cz" } } }
        ]
      }]
    ]
  },
  g7: {
    h: 160,
    v: [
      ["Um por um (N + 1)", {
        n: { a: [80, 80, "OrderFlow", { s: "lista de pedidos" }], d: [345, 80, "Banco", { s: "consultas: 0", c: "ci", w: 140 }] },
        l: ["a-d"],
        p: [
          { d: "A tela mostra pedidos com o nome do cliente. O código parece ter uma consulta só." },
          { d: "Ela traz os pedidos. Os clientes ainda não vieram.", go: ["a>d|pedidos", "d>a|100 pedidos|vd"], depois: { d: { s: "consultas: 1" } } },
          { d: "Ao ler o nome do primeiro cliente, o JPA vai ao banco buscá-lo. E o do segundo, e o do terceiro.", go: ["a>d|cliente 1|la", "a>d|cliente 2|la", "a>d|cliente 3|la"], depois: { d: { s: "consultas: 4", c: "la" } } },
          { d: "Com 100 pedidos, são 101 idas ao banco. No seu computador, com 3 pedidos, ninguém nota.", go: ["a>d||vm", "a>d||vm"], depois: { d: { s: "consultas: 101", c: "vm" } } }
        ]
      }],
      ["Tudo de uma vez", {
        n: { a: [80, 80, "OrderFlow", { s: "lista de pedidos" }], d: [345, 80, "Banco", { s: "consultas: 0", c: "ci", w: 140 }] },
        l: ["a-d"],
        p: [
          { d: "A consulta já pede os clientes junto, com um JOIN FETCH." },
          { d: "Uma ida, uma volta.", go: ["a>d|com clientes", "d>a|tudo|vd"], depois: { d: { s: "consultas: 1", c: "vd" } } },
          { d: "Os nomes já estão na memória. Ler o cliente não vai mais ao banco.", depois: { a: { s: "pronta", c: "vd" } } }
        ]
      }]
    ]
  },
  i1: {
    h: 160,
    v: [
      ["Só escreve no log", {
        n: { s: [80, 80, "Servidor", { s: "quer desligar", w: 116 }], t: [330, 80, "Tarefa", { L: ["sinal: não", "dormindo"], c: "ci", w: 150 }] },
        l: ["s-t"],
        p: [
          { d: "A tarefa repete um trabalho até ver o sinal de parar. Agora, ela está dormindo." },
          { d: "O servidor chama interrupt(). O sinal é marcado.", go: ["s>t|pare"], depois: { t: { L: ["sinal: sim", "acordando"], hl: 0, c: "am" } } },
          { d: "Ela acorda com uma exceção. Nesse momento, o Java apaga o sinal.", depois: { t: { L: ["sinal: não", "no catch"], hl: 0, c: "la" } } },
          { d: "O catch só escreve no log. O laço confere o sinal, não vê nada e continua.", depois: { t: { L: ["sinal: não", "trabalhando"], hl: 1, c: "vm" } } },
          { d: "Trinta segundos depois, ela é derrubada no meio do trabalho.", go: ["s>t||vm"], depois: { t: { L: ["—", "derrubada"], hl: null }, s: { s: "acabou o prazo", c: "vm" } } }
        ]
      }],
      ["Marca de novo", {
        n: { s: [80, 80, "Servidor", { s: "quer desligar", w: 116 }], t: [330, 80, "Tarefa", { L: ["sinal: não", "dormindo"], c: "ci", w: 150 }] },
        l: ["s-t"],
        p: [
          { d: "A mesma tarefa, com uma linha a mais no catch." },
          { d: "O sinal chega, ela acorda, e o Java apaga o sinal, como antes.", go: ["s>t|pare"], depois: { t: { L: ["sinal: não", "no catch"], hl: 0, c: "la" } } },
          { d: "O catch chama interrupt() em si mesmo. O sinal volta.", depois: { t: { L: ["sinal: sim", "no catch"], hl: 0, c: "am" } } },
          { d: "O laço confere, vê o sinal e termina com calma.", go: ["t>s|terminei|vd"], depois: { t: { L: ["sinal: sim", "encerrada"], hl: 1, c: "vd" }, s: { s: "desligou bem", c: "vd" } } }
        ]
      }]
    ]
  },
  i2: {
    h: 225,
    v: [
      ["Sem volatile", {
        n: { a: [75, 45, "Thread A", { s: "quer parar a B", w: 124 }], b: [75, 180, "Thread B", { s: "anotou: ativo", w: 124 }], m: [345, 112, "Memória", { s: "ativo = true", c: "ci", w: 130 }] },
        l: ["a-m", "b-m"],
        p: [
          { d: "A thread B repete o trabalho enquanto ativo for verdadeiro. Ela leu o valor uma vez e o anotou." },
          { d: "A thread A muda o valor para falso.", go: ["a>m|false"], depois: { m: { s: "ativo = false", c: "am" } } },
          { d: "B continua olhando a própria anotação. Não volta à memória, porque nada a obriga.", depois: { b: { s: "ainda: ativo", c: "vm" } } }
        ]
      }],
      ["Com volatile", {
        n: { a: [75, 45, "Thread A", { s: "quer parar a B", w: 124 }], b: [75, 180, "Thread B", { s: "trabalhando", w: 124 }], m: [345, 112, "Memória", { s: "ativo = true", c: "ci", w: 130 }] },
        l: ["a-m", "b-m"],
        p: [
          { d: "O volatile proíbe a anotação. A cada volta, B lê o valor de novo.", go: ["b>m", "m>b|true"] },
          { d: "A muda para falso.", go: ["a>m|false"], depois: { m: { s: "ativo = false", c: "am" } } },
          { d: "Na volta seguinte, B vê o valor novo e para.", go: ["b>m", "m>b|false|vd"], depois: { b: { s: "parou", c: "vd" } } }
        ]
      }]
    ]
  },
  i3: {
    h: 225,
    v: [
      ["visitas++", {
        n: { a: [70, 45, "Thread A", { s: "—", w: 116 }], b: [70, 180, "Thread B", { s: "—", w: 116 }], v: [345, 112, "visitas", { s: "10", c: "ci", w: 110 }] },
        l: ["a-v", "b-v"],
        p: [
          { d: "O visitas++ parece um passo. São três: ler, somar e gravar." },
          { d: "As duas leem ao mesmo tempo: 10.", go: ["v>a|10 + v>b|10"], depois: { a: { s: "10 + 1 = 11" }, b: { s: "10 + 1 = 11" } } },
          { d: "As duas gravam 11.", go: ["a>v|11|la + b>v|11|la"], depois: { v: { s: "11", c: "vm" } } },
          { d: "Foram duas visitas, e o contador subiu uma. É assim que 10 mil viram 6.800." }
        ]
      }],
      ["AtomicLong", {
        n: { a: [70, 45, "Thread A", { s: "—", w: 116 }], b: [70, 180, "Thread B", { s: "—", w: 116 }], v: [345, 112, "visitas", { s: "10", c: "ci", w: 110 }] },
        l: ["a-v", "b-v"],
        p: [
          { d: "Agora a gravação tem uma condição: \"troque, se ainda for o valor que eu li\"." },
          { d: "As duas leem 10.", go: ["v>a|10 + v>b|10"], depois: { a: { s: "se 10, vira 11" }, b: { s: "se 10, vira 11" } } },
          { d: "A chega primeiro. Ainda é 10, e a troca acontece.", go: ["a>v|11|vd"], depois: { v: { s: "11" }, a: { s: "pronto", c: "vd" } } },
          { d: "B tenta. Já não é 10. A troca é recusada, sem estragar nada.", go: ["b>v||vm", "v>b|11|la"], depois: { b: { s: "se 11, vira 12", c: "la" } } },
          { d: "B tenta de novo com o valor atual, e dá certo. Nenhuma visita se perdeu.", go: ["b>v|12|vd"], depois: { v: { s: "12", c: "vd" }, b: { s: "pronto", c: "vd" } } }
        ]
      }]
    ]
  },
  i4: {
    h: 160,
    v: [
      ["Fila sem limite", {
        n: { c: [60, 80, "Compras", { s: "chegando", w: 92 }], f: [215, 80, "Fila", { s: "0 esperando", q: [0, 10], c: "ci", w: 136 }], t: [375, 80, "Threads", { s: "20, máximo 50", c: "vd", w: 118 }] },
        l: ["c-f", "f-t"],
        p: [
          { d: "O mínimo é 20 threads, e o máximo é 50. A fila aceita quantas tarefas vierem." },
          { d: "Chega a promoção. As 20 ficam ocupadas, e o resto vai para a fila.", go: ["c>f", "f>t"], depois: { f: { s: "50 mil esperando", q: [4, 10], c: "am" } } },
          { d: "As outras 30 threads só seriam criadas com a fila cheia. Esta nunca enche.", go: ["c>f", "c>f"], depois: { f: { s: "300 mil", q: [8, 10], c: "la" }, t: { s: "ainda 20" } } },
          { d: "A fila mora na memória. Quem enche é ela, e o sistema cai.", go: ["c>f||vm"], depois: { f: { s: "sem memória", q: [10, 10], c: "vm" }, t: { s: "caiu", c: "vm" } } }
        ]
      }],
      ["Fila com limite", {
        n: { c: [60, 80, "Compras", { s: "chegando", w: 92 }], f: [215, 80, "Fila", { s: "0 de 1.000", q: [0, 10], c: "ci", w: 136 }], t: [375, 80, "Threads", { s: "20, máximo 50", c: "vd", w: 118 }] },
        l: ["c-f", "f-t"],
        p: [
          { d: "O mesmo mínimo e o mesmo máximo, com espaço para mil tarefas na fila." },
          { d: "As 20 ficam ocupadas, e a fila enche.", go: ["c>f", "c>f"], depois: { f: { s: "1.000 de 1.000", q: [10, 10], c: "am" } } },
          { d: "Só agora ele cria mais threads, até 50.", go: ["f>t"], depois: { t: { s: "50 trabalhando", c: "am" } } },
          { d: "Tudo cheio: a próxima é recusada na hora. Você decide o que fazer com ela, e o sistema fica de pé.", go: ["c>f||la|x"], depois: { c: { s: "recusada", c: "la" } } }
        ]
      }]
    ]
  },
  i5: {
    h: 235,
    v: [
      ["Um de cada vez", {
        n: { o: [80, 117, "OrderFlow", { s: "0 ms", w: 110 }], a: [355, 35, "Antifraude", { s: "300 ms", c: "ci", w: 124 }], e: [355, 117, "Estoque", { s: "250 ms", c: "ci", w: 124 }], f: [355, 200, "Frete", { s: "200 ms", c: "ci", w: 124 }] },
        l: ["o-a", "o-e", "o-f"],
        p: [
          { d: "São três perguntas. Nenhuma depende da resposta da outra." },
          { d: "Pergunta ao antifraude e fica esperando.", go: ["o>a", "a>o||vd"], depois: { o: { s: "300 ms" }, a: { c: "vd" } } },
          { d: "Só depois pergunta ao estoque.", go: ["o>e", "e>o||vd"], depois: { o: { s: "550 ms", c: "am" }, e: { c: "vd" } } },
          { d: "E depois ao frete. O cliente esperou a soma das três.", go: ["o>f", "f>o||vd"], depois: { o: { s: "750 ms", c: "vm" }, f: { c: "vd" } } }
        ]
      }],
      ["Ao mesmo tempo", {
        n: { o: [80, 117, "OrderFlow", { s: "0 ms", w: 110 }], a: [355, 35, "Antifraude", { s: "300 ms", c: "ci", w: 124 }], e: [355, 117, "Estoque", { s: "250 ms", c: "ci", w: 124 }], f: [355, 200, "Frete", { s: "200 ms", c: "ci", w: 124 }] },
        l: ["o-a", "o-e", "o-f"],
        p: [
          { d: "As três perguntas saem juntas, cada uma em uma thread.", go: ["o>a + o>e + o>f"] },
          { d: "O frete responde primeiro. Ninguém está parado esperando por ele.", go: ["f>o||vd"], depois: { o: { s: "200 ms" }, f: { c: "vd" } } },
          { d: "Chega o estoque.", go: ["e>o||vd"], depois: { o: { s: "250 ms" }, e: { c: "vd" } } },
          { d: "Chega o antifraude, e a compra segue. O cliente esperou só a mais lenta.", go: ["a>o||vd"], depois: { o: { s: "300 ms", c: "vd" }, a: { c: "vd" } } }
        ]
      }]
    ]
  },
  i6: {
    h: 225,
    v: [
      ["Thread comum", {
        n: { a: [65, 45, "Cliente 1", { s: "—", w: 104 }], b: [65, 180, "Cliente 2", { s: "—", w: 104 }], t: [225, 112, "Thread", { s: "livre", c: "ci", w: 110 }], d: [380, 112, "Banco", { s: "1 segundo", c: "am", w: 96 }] },
        l: ["a-t", "b-t", "t-d"],
        p: [
          { d: "Para simplificar, imagine que o servidor só tem uma thread." },
          { d: "Ela atende o cliente 1 e pergunta ao banco.", go: ["a>t", "t>d"], depois: { t: { s: "esperando", c: "la" }, a: { s: "em andamento" } } },
          { d: "O cliente 2 chega. A thread não faz nada, mas está ocupada.", go: ["b>t||vm|x"], depois: { b: { s: "na espera", c: "vm" } } },
          { d: "Só depois da resposta ela pode atender o segundo.", go: ["d>t||vd", "t>a||vd"], depois: { t: { s: "livre", c: "ci" }, a: { s: "atendido", c: "vd" } } }
        ]
      }],
      ["Virtual thread", {
        n: { a: [65, 45, "Cliente 1", { s: "—", w: 104 }], b: [65, 180, "Cliente 2", { s: "—", w: 104 }], t: [225, 112, "Carrier", { s: "livre", c: "ci", w: 110 }], d: [380, 112, "Banco", { s: "1 segundo", c: "am", w: 96 }] },
        l: ["a-t", "b-t", "t-d"],
        p: [
          { d: "A mesma thread de verdade, agora chamada carrier. Cada cliente tem a própria virtual thread." },
          { d: "Ela atende o cliente 1 e pergunta ao banco.", go: ["a>t", "t>d"], depois: { a: { s: "guardado", c: "cz" } } },
          { d: "Em vez de esperar, o Java guarda onde o cliente 1 parou. A carrier fica livre e atende o 2.", go: ["b>t||vd", "t>d"], depois: { b: { s: "guardado", c: "cz" }, t: { s: "livre", c: "vd" } } },
          { d: "As respostas chegam, e cada um continua de onde estava.", go: ["d>t + t>a||vd", "d>t + t>b||vd"], depois: { a: { s: "atendido", c: "vd" }, b: { s: "atendido", c: "vd" } } }
        ]
      }]
    ]
  },
  j2: {
    h: 160,
    v: [
      ["Objetos de vida curta", {
        n: { p: [60, 80, "Programa", { s: "criando", w: 92 }], e: [215, 80, "Área jovem", { s: "Eden", q: [0, 10], c: "ci", w: 136 }], o: [375, 80, "Área antiga", { s: "Old", q: [0, 10], c: "am", w: 124 }] },
        l: ["p-e", "e-o"],
        p: [
          { d: "Todo objeto nasce na área jovem. A maioria serve para uma requisição e pronto." },
          { d: "Ela enche rápido.", go: ["p>e", "p>e"], depois: { e: { q: [10, 10], c: "la" } } },
          { d: "O GC salva os poucos que ainda estão em uso e esvazia o resto de uma vez.", depois: { e: { q: [1, 10], c: "vd", s: "limpa rápida" } } },
          { d: "Quem sobrevive a várias limpezas vai para a área antiga, que enche devagar.", go: ["e>o"], depois: { e: { q: [0, 10], s: "Eden", c: "ci" }, o: { q: [1, 10] } } }
        ]
      }],
      ["O Map do caso", {
        n: { p: [60, 80, "Carrinhos", { s: "no Map", w: 92 }], e: [215, 80, "Área jovem", { s: "Eden", q: [0, 10], c: "ci", w: 136 }], o: [375, 80, "Área antiga", { s: "Old", q: [1, 10], c: "am", w: 124 }] },
        l: ["p-e", "e-o"],
        p: [
          { d: "Os carrinhos ficam em um Map estático. Para o GC, todos ainda estão em uso." },
          { d: "Eles sobrevivem a todas as limpezas e passam para a área antiga.", go: ["p>e", "e>o"], depois: { o: { q: [6, 10], c: "la" } } },
          { d: "O GC tenta limpar a área antiga, que custa mais. Não encontra nada para jogar fora.", go: ["p>e", "e>o"], depois: { o: { q: [9, 10], s: "pausa longa" } } },
          { d: "No terceiro dia, não cabe mais nada. O GC não falhou: o Map é que nunca solta ninguém.", go: ["e>o||vm|x"], depois: { o: { q: [10, 10], s: "sem memória", c: "vm" } } }
        ]
      }]
    ]
  }
};
