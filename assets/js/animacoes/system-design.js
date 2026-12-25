/* Cenas das mini animacoes de System Design. O formato esta explicado em assets/js/animacoes.js. */
window.ANIMACOES = {
  a2: {
    h: 200,
    v: [
      ["Mais lugares", {
        n: { ped: [60, 100, "Consultas", { s: "30 mil/s" }], fila: [205, 100, "Esperando", { q: [0, 20], c: "vm" }], db: [360, 100, "Banco", { q: [4, 20], s: "8 ms cada", c: "ci" }] },
        l: ["ped-fila", "fila-db"],
        p: [
          { d: "O banco atende 20 consultas ao mesmo tempo. Cada uma fica 8 ms lá dentro." },
          { d: "Chegam 30 mil por segundo. 30.000 × 0,008 = 240 precisariam estar lá dentro juntas.", go: ["ped>fila|", "fila>db|"], depois: { db: { q: [20, 20], c: "la" }, fila: { q: [8, 20] } } },
          { d: "Os 20 lugares enchem. As outras esperam, e a espera só cresce.", go: ["ped>fila||vm", "ped>fila||vm"], depois: { fila: { q: [20, 20] }, db: { c: "vm" } } },
          { d: "Abrir 240 lugares não resolve: o banco tem 8 processadores. As consultas passariam a esperar lá dentro.", depois: { db: { s: "8 processadores" } } }
        ]
      }],
      ["Sair mais rápido", {
        n: { ped: [60, 100, "Consultas", { s: "10 mil/s", c: "vd" }], fila: [205, 100, "Esperando", { q: [0, 20], c: "vm" }], db: [360, 100, "Banco", { q: [4, 20], s: "1 ms cada", c: "ci" }] },
        l: ["ped-fila", "fila-db"],
        p: [
          { d: "Três consultas viram uma só, com índice. Agora são 10 mil por segundo, de 1 ms cada." },
          { d: "10.000 × 0,001 = 10 lá dentro ao mesmo tempo.", go: ["ped>fila||vd", "fila>db||vd"], depois: { db: { q: [10, 20], c: "vd" } } },
          { d: "Sobram 10 lugares para o pico, e ninguém espera. O banco é o mesmo.", go: ["ped>fila||vd + fila>db||vd"], depois: { db: { s: "com folga" } } }
        ]
      }]
    ]
  },
  b2: {
    h: 215,
    v: [
      ["Dois índices separados", {
        n: { q: [62, 107, "Busca", { s: "50 últimos" }], i: [335, 107, "Índice por cliente", { L: ["cliente 7 · 12/01", "cliente 7 · 03/09", "cliente 7 · 28/02", "cliente 7 · 10/11", "… 200 mil, sem ordem"], c: "vm", w: 190 }] },
        l: ["q-i"],
        p: [
          { d: "O índice por cliente acha os pedidos do cliente 7. Só que eles estão fora de ordem de data." },
          { d: "Para saber quais são os 50 mais recentes, o banco precisa ler todos.", go: ["q>i|cliente 7"], depois: { i: { hl: [0, 1, 2, 3, 4] } } },
          { d: "Depois, ainda ordena 200 mil linhas, e joga fora quase todas. Dois segundos.", depois: { q: { s: "2 segundos", c: "vm" } } }
        ]
      }],
      ["Índice (cliente, data)", {
        n: { q: [62, 107, "Busca", { s: "50 últimos" }], i: [335, 107, "Índice cliente + data", { L: ["cliente 6 · 30/11", "cliente 7 · 28/11", "cliente 7 · 27/11", "cliente 7 · 25/11", "… até completar 50"], c: "vd", w: 190 }] },
        l: ["q-i"],
        p: [
          { d: "Aqui os pedidos de cada cliente já ficam juntos e em ordem de data." },
          { d: "O banco desce direto ao mais recente do cliente 7.", go: ["q>i|cliente 7|vd"], depois: { i: { hl: 1 } } },
          { d: "Lê para o lado, até ter 50, e para. Os outros 199.950 não são tocados.", depois: { i: { hl: [1, 2, 3, 4] }, q: { s: "poucos ms", c: "vd" } } }
        ]
      }]
    ]
  },
  b3: {
    h: 230,
    n: { cli: [65, 115, "Cliente", { s: "faz um pedido" }], pri: [345, 50, "Banco principal", { s: "991 pedidos", c: "ro" }], rep: [345, 180, "Réplica", { s: "991 pedidos", c: "ci" }] },
    l: ["cli-pri", "cli-rep", "pri-rep"],
    p: [
      { d: "O principal recebe as gravações. A réplica copia tudo, com um pequeno atraso, e atende as leituras." },
      { d: "O cliente grava o pedido 992. Ele vai para o principal.", go: ["cli>pri|pedido 992|am"], depois: { pri: { s: "992 pedidos" } } },
      { d: "Ele abre \"meus pedidos\" antes de a cópia chegar. A réplica ainda não sabe do 992.", go: ["cli>rep|meus pedidos?", "rep>cli|991|vm"], depois: { cli: { s: "cadê o 992?", c: "vm" } } },
      { d: "Um instante depois, a cópia chega. Por isso o pedido \"aparece\".", go: ["pri>rep|992|am"], depois: { rep: { s: "992 pedidos" }, cli: { s: "agora apareceu", c: "ro" } } },
      { d: "A correção: por cinco segundos depois de gravar, as leituras desse cliente vão ao principal.", go: ["cli>pri|meus pedidos?|vd", "pri>cli|992|vd"], depois: { cli: { s: "sempre vê o seu", c: "vd" } } }
    ]
  },
  c2: {
    h: 235,
    v: [
      ["Dividir por mês", {
        n: { app: [70, 117, "OrderFlow", { s: "Black Friday" }], a: [345, 32, "Setembro", { b: 0.05, w: 130 }], b: [345, 89, "Outubro", { b: 0.05, w: 130 }], c: [345, 146, "Novembro", { b: 0.3, w: 130 }], d: [345, 203, "Dezembro", { b: 0, w: 130 }] },
        l: ["app-a", "app-b", "app-c", "app-d"],
        p: [
          { d: "Cada banco guarda os pedidos de um mês. A barra mostra quanto cada um trabalha." },
          { d: "Hoje é novembro. Todo pedido novo é de novembro.", go: ["app>c|pedido", "app>c|pedido"], depois: { c: { b: 0.7, c: "la" } } },
          { d: "Um banco recebe tudo, e os outros ficam parados. Foi dividido em dez e trabalha como um.", go: ["app>c|pedido|vm", "app>c|pedido|vm"], depois: { c: { b: 1, c: "vm" } } }
        ]
      }],
      ["Dividir por cliente", {
        n: { app: [70, 117, "OrderFlow", { s: "Black Friday" }], a: [345, 32, "Shard 1", { b: 0.1, w: 130, c: "vd" }], b: [345, 89, "Shard 2", { b: 0.1, w: 130, c: "vd" }], c: [345, 146, "Shard 3", { b: 0.1, w: 130, c: "vd" }], d: [345, 203, "Shard 4", { b: 0.1, w: 130, c: "vd" }] },
        l: ["app-a", "app-b", "app-c", "app-d"],
        p: [
          { d: "Agora uma conta sobre o número do cliente escolhe o banco." },
          { d: "Clientes diferentes caem em bancos diferentes, e todos trabalham.", go: ["app>c|cliente 7|vd + app>a|cliente 8|vd + app>d|cliente 9|vd + app>b|cliente 12|vd"], depois: { a: { b: 0.4 }, b: { b: 0.42 }, c: { b: 0.38 }, d: { b: 0.4 } } },
          { d: "\"Pedidos do cliente 7\" consulta um banco só.", go: ["app>c|do cliente 7?", "c>app|3 pedidos|vd"] },
          { d: "O preço: \"todos os pedidos de hoje\" precisa perguntar a todos.", go: ["app>a|de hoje?|la + app>b|de hoje?|la + app>c|de hoje?|la + app>d|de hoje?|la"] }
        ]
      }]
    ]
  },
  c3: {
    h: 170,
    v: [
      ["Um por vez", {
        n: { loja: [55, 85, "Cliques", { s: "50 mil/s" }], f: [205, 85, "Fila", { q: [2, 20], s: "2 mil", c: "la" }], db: [370, 85, "Banco", { s: "grava 5 mil/s", c: "ci" }] },
        l: ["loja-f", "f-db"],
        p: [
          { d: "Entram 50 mil cliques por segundo. O banco grava 5 mil, um comando para cada clique." },
          { d: "Para cada clique que sai da fila, entram dez.", go: ["loja>f|10|am + f>db|1"], depois: { f: { q: [10, 20], s: "crescendo" } } },
          { d: "A fila só adia o problema. Depois de duas horas, são mais de 300 milhões esperando.", go: ["loja>f|10|vm + f>db|1", "loja>f|10|vm + f>db|1"], depois: { f: { q: [20, 20], s: "300 milhões", c: "vm" } } }
        ]
      }],
      ["Em lotes de mil", {
        n: { loja: [55, 85, "Cliques", { s: "50 mil/s" }], f: [205, 85, "Fila", { q: [10, 20], s: "esperando", c: "la" }], db: [370, 85, "Banco", { s: "50 comandos/s", c: "vd" }] },
        l: ["loja-f", "f-db"],
        p: [
          { d: "O programa junta mil cliques e grava todos em um comando só." },
          { d: "A viagem até o banco é paga uma vez, e não mil.", go: ["loja>f|mil|am + f>db|mil|vd"], depois: { f: { q: [4, 20], s: "diminuindo", c: "vd" } } },
          { d: "Saem tantos quantos entram. A fila fica quase vazia.", go: ["loja>f|mil|am + f>db|mil|vd"], depois: { f: { q: [1, 20], s: "quase vazia" } } }
        ]
      }]
    ]
  },
  d1: {
    h: 232,
    n: { p: [65, 30, "Cadastro", { s: "ana" }], bits: [275, 112, "Filtro: 10 posições", { L: ["0 0 0 0 0 0 0 0 0 0"], w: 200, c: "am" }], db: [375, 205, "Banco", { c: "ci" }], r: [82, 200, "Resposta", { s: "?", c: "cz" }] },
    l: ["p-bits", "bits-r", "bits-db"],
    p: [
      { d: "O filtro é uma lista de zeros e uns. Ele não guarda nome nenhum. No começo, tudo é zero." },
      { d: "Ana se cadastra. Três contas sobre \"ana\" indicam as posições 2, 5 e 8. Elas viram 1.", antes: { bits: { hl: null } }, go: ["p>bits|ana|am"], depois: { bits: { L: ["0 1 0 0 1 0 0 1 0 0"], hl: 0 } } },
      { d: "Alguém digita \"bia\". As contas indicam 2, 4 e 9. A posição 4 está em 0: \"bia\" nunca foi cadastrada. Nem foi preciso ir ao banco.", antes: { p: { s: "bia" }, bits: { hl: null } }, go: ["p>bits|bia?", "bits>r|livre|vd"], depois: { r: { s: "livre, com certeza", c: "vd" } } },
      { d: "Alguém digita \"leo\". As contas indicam 2, 5 e 8, todas em 1. Pode ser coincidência, por causa da Ana.", antes: { p: { s: "leo" }, r: { s: "?", c: "cz" } }, go: ["p>bits|leo?"], depois: { bits: { hl: 0 }, r: { s: "talvez exista", c: "la" } } },
      { d: "Só nesse caso o banco é consultado, e ele decide.", go: ["bits>db|leo?|la", "db>bits|não existe|vd", "bits>r|livre|vd"], depois: { r: { s: "livre", c: "vd" } } }
    ]
  },
  d2: {
    h: 220,
    n: { a: [65, 50, "Pessoa 1", { s: "quer: ana" }], b: [65, 170, "Pessoa 2", { s: "quer: ana" }], db: [340, 110, "Banco", { L: ["apelido UNIQUE", "bruno", "carla", "·"], w: 150, c: "ci" }] },
    l: ["a-db", "b-db"],
    p: [
      { d: "Duas pessoas querem o apelido \"ana\" no mesmo segundo." },
      { d: "As duas perguntam, e as duas ouvem \"livre\". Naquele instante, é verdade.", go: ["a>db|ana? + b>db|ana?", "db>a|livre|vd + db>b|livre|vd"] },
      { d: "As duas mandam gravar juntas. O banco aceita uma, e a outra espera.", go: ["a>db|gravar ana|am + b>db|gravar ana|am"], depois: { db: { L: ["apelido UNIQUE", "bruno", "carla", "ana"], hl: 3 }, a: { s: "conta criada", c: "vd" }, b: { s: "esperando…", c: "la" } } },
      { d: "A regra UNIQUE recusa a segunda. A pergunta de antes era só uma gentileza da tela: quem decide é o banco.", go: ["db>b|repetido|vm"], depois: { b: { s: "que tal ana.s?", c: "ro" } } }
    ]
  },
  e1: {
    h: 215,
    v: [
      ["OFFSET", {
        n: { t: [78, 107, "Tela", { s: "página 5.000" }], i: [345, 107, "Pedidos do cliente", { L: ["1ª linha", "2ª linha", "… 249.948 linhas", "249.950ª linha", "as 50 da página"], w: 180, c: "la" }] },
        l: ["t-i"],
        p: [
          { d: "A página 5.000 é pedida assim: \"pule 249.950 linhas e me dê 50\"." },
          { d: "O banco não sabe pular. Ele lê desde a primeira.", go: ["t>i|pule 249.950|la"], depois: { i: { hl: 0 } } },
          { d: "Lê e joga fora, uma por uma.", depois: { i: { hl: [0, 1, 2, 3], c: "vm" } } },
          { d: "Só então chega às 50 que você queria. Quatro segundos.", go: ["i>t|50 linhas|vm"], depois: { i: { hl: 4 }, t: { s: "4 segundos", c: "vm" } } }
        ]
      }],
      ["Por posição", {
        n: { t: [78, 107, "Tela", { s: "parou no 991" }], i: [345, 107, "Índice, em ordem", { L: ["… pedido 993", "pedido 992", "pedido 991", "pedido 990", "pedido 989 …"], w: 180, c: "vd" }] },
        l: ["t-i"],
        p: [
          { d: "A tela guarda o último pedido que mostrou: o 991." },
          { d: "E pede: \"50 depois do 991\". O índice leva direto a esse ponto.", go: ["t>i|após o 991|vd"], depois: { i: { hl: 2 } } },
          { d: "O banco lê as próximas 50 e para. O trabalho é o mesmo em qualquer página.", go: ["i>t|50 linhas|vd"], depois: { i: { hl: [3, 4] }, t: { s: "poucos ms", c: "vd" } } }
        ]
      }]
    ]
  },
  f1: {
    h: 230,
    n: { nav: [82, 115, "Navegador", { q: [0, 10], s: "vídeo em 10 partes" }], api: [350, 45, "API", { s: "só assina", c: "ro" }], arm: [350, 180, "Armazenamento", { q: [0, 10], c: "vd" }] },
    l: ["nav-api", "nav-arm", "api-arm"],
    p: [
      { d: "O vídeo não vai passar pela API. Ela só vai dizer onde ele pode ser entregue." },
      { d: "O navegador pede permissão, e a API devolve endereços assinados, que valem por alguns minutos.", go: ["nav>api|quero enviar", "api>nav|endereços|ro"] },
      { d: "As partes vão direto para o armazenamento, várias ao mesmo tempo.", go: ["nav>arm|1 a 3|am", "nav>arm|4 a 6|am"], depois: { arm: { q: [6, 10] } } },
      { d: "A rede cai na parte 7. As seis que chegaram continuam lá.", go: ["nav>arm|7|vm|x"], depois: { nav: { c: "vm" } } },
      { d: "A rede volta. Só o que falta é enviado.", antes: { nav: { c: "ro" } }, go: ["nav>arm|7 a 10|am"], depois: { arm: { q: [10, 10] } } },
      { d: "O navegador avisa, e a API manda juntar as partes. Ela nunca tocou no vídeo.", go: ["nav>api|terminei", "api>arm|juntar|ro"], depois: { arm: { c: "ci" } } }
    ]
  },
  h2: {
    h: 215,
    v: [
      ["Todos esperam 1 segundo", {
        n: { a: [60, 35, "Loja 1"], b: [60, 107, "Loja 2"], c: [60, 179, "Loja 3"], f: [350, 107, "Frete", { b: 0.3, s: "no ar", c: "vd", w: 130 }] },
        l: ["a-f", "b-f", "c-f"],
        p: [
          { d: "Muitas lojas usam o mesmo serviço de frete. A barra mostra quanto ele está ocupado." },
          { d: "Ele cai, e todas as chamadas falham no mesmo segundo.", antes: { f: { s: "caiu", c: "vm", b: 0 } }, go: ["a>f|frete?|vm|x + b>f|frete?|vm|x + c>f|frete?|vm|x"] },
          { d: "Todas esperam exatamente um segundo. O frete acabou de voltar.", antes: { f: { s: "voltou", c: "vd", b: 0.1 } } },
          { d: "E todas voltam juntas. Ele não aguenta e cai de novo.", go: ["a>f|frete?|la + b>f|frete?|la + c>f|frete?|la"], depois: { f: { s: "caiu de novo", c: "vm", b: 1 } } }
        ]
      }],
      ["Espera sorteada", {
        n: { a: [60, 35, "Loja 1", { s: "0,3 s" }], b: [60, 107, "Loja 2", { s: "1,1 s" }], c: [60, 179, "Loja 3", { s: "1,8 s" }], f: [350, 107, "Frete", { b: 0.1, s: "voltou", c: "vd", w: 130 }] },
        l: ["a-f", "b-f", "c-f"],
        p: [
          { d: "Agora cada loja sorteia quanto vai esperar." },
          { d: "A primeira volta depois de 0,3 segundo, sozinha.", go: ["a>f|frete?|vd", "f>a|R$ 25|vd"], depois: { f: { b: 0.35 } } },
          { d: "A segunda vem depois. A terceira, mais tarde ainda.", go: ["b>f|frete?|vd", "f>b|R$ 25|vd + c>f|frete?|vd", "f>c|R$ 25|vd"], depois: { f: { s: "no ar", b: 0.4 } } },
          { d: "São as mesmas chamadas, espalhadas no tempo. O frete se recupera.", depois: { f: { b: 0.3 } } }
        ]
      }]
    ]
  },
  h5: {
    h: 235,
    n: { a: [60, 60, "1", { s: "líder", c: "am", w: 74 }], b: [60, 175, "2", { s: "segue", w: 74 }], c: [240, 40, "3", { s: "segue", w: 74 }], d: [380, 117, "4", { s: "segue", w: 74 }], e: [240, 195, "5", { s: "segue", w: 74 }] },
    l: ["a-b", "c-d", "d-e", "c-e", "a-c", "b-e"],
    p: [
      { d: "Cinco máquinas, uma líder. Ela manda um sinal de vida às outras o tempo todo.", go: ["a>b||am + a>c||am"] },
      { d: "A rede se parte: 1 e 2 de um lado, 3, 4 e 5 do outro. O sinal não atravessa mais.", antes: { a: { x: 45 }, b: { x: 45 }, c: { x: 265 }, d: { x: 395 }, e: { x: 265 } }, go: ["a>c||vm|x"] },
      { d: "O lado de três pede votos. São 3 de 5, a maioria. A máquina 4 vira líder.", go: ["d>c|voto? + d>e|voto?", "c>d|sim|vd + e>d|sim|vd"], depois: { d: { s: "líder", c: "vd" } } },
      { d: "O lado de dois só tem 2 votos. Não chega à maioria. A antiga líder para de mandar.", go: ["a>b|voto?", "b>a|sim|la"], depois: { a: { s: "parada", c: "cz" }, b: { s: "parada", c: "cz" } } },
      { d: "Nunca há duas maiorias em um grupo de cinco. Por isso, nunca há duas líderes gravando.", antes: { a: { x: 60, s: "segue", c: "ro" }, b: { x: 60, s: "segue", c: "ro" }, c: { x: 240 }, d: { x: 380 }, e: { x: 240 } }, go: ["d>c||vd + d>e||vd"] }
    ]
  },
  k2: {
    h: 250,
    n: { ana: [60, 40, "Ana", { c: "rs" }], s3: [60, 215, "Servidor 3", { c: "ro" }], m: [220, 100, "Mapa", { L: ["Ana → 3", "Bruno → 41"], c: "am" }], s41: [380, 215, "Servidor 41", { c: "ro" }], bru: [380, 40, "Bruno", { c: "rs", s: "ligado" }] },
    l: ["ana-s3", "s3-m", "s3-s41", "s41-bru"],
    p: [
      { d: "Cada celular mantém uma ligação aberta com um servidor. Um mapa anota quem está em qual." },
      { d: "Ana escreve \"oi\". O servidor 3 recebe e grava.", go: ["ana>s3|oi|rs"], depois: { s3: { c: "vd" } } },
      { d: "Ele pergunta ao mapa onde está o Bruno.", go: ["s3>m|Bruno?", "m>s3|no 41|am"], depois: { m: { hl: 1 } } },
      { d: "Entrega ao servidor 41, que já tem a ligação com o celular dele.", go: ["s3>s41|oi|rs", "s41>bru|oi|rs"], depois: { bru: { s: "leu: oi", c: "vd" } } },
      { d: "E se o Bruno ficar sem internet? O mapa não o tem mais. A mensagem fica gravada, esperando.", antes: { bru: { s: "sem internet", c: "cz" }, m: { L: ["Ana → 3", "—"], hl: null } }, go: ["ana>s3|tudo bem?|rs", "s3>m|Bruno?"], depois: { s3: { c: "la" } } },
      { d: "Ao voltar, o celular diz qual foi a última que recebeu, e o servidor manda dali em diante.", antes: { bru: { s: "voltou", c: "rs" }, m: { L: ["Ana → 3", "Bruno → 41"], hl: 1 } }, go: ["bru>s41|última: oi", "s41>s3|depois de oi?", "s3>s41|tudo bem?|rs", "s41>bru|tudo bem?|rs"], depois: { bru: { s: "em dia", c: "vd" }, s3: { c: "vd" } } }
    ]
  },
  k8: {
    h: 230,
    v: [
      ["Uma amiga publica", {
        n: { a: [65, 115, "Amiga", { s: "300 seguidores", c: "rs" }], c1: [340, 40, "Caixa da Ana", { s: "500 prontos" }], c2: [340, 115, "Caixa do Léo", { s: "500 prontos" }], c3: [340, 190, "Caixa da Bia", { s: "500 prontos" }] },
        l: ["a-c1", "a-c2", "a-c3"],
        p: [
          { d: "Cada pessoa tem uma caixa com os números das publicações que vai ver." },
          { d: "A amiga publica. O número da foto é copiado para a caixa de cada seguidor. São 300 cópias: rápido.", go: ["a>c1|foto|rs + a>c2|foto|rs + a>c3|foto|rs"], depois: { c1: { s: "501 prontos", c: "vd" }, c2: { s: "501 prontos", c: "vd" }, c3: { s: "501 prontos", c: "vd" } } },
          { d: "Quando a Ana abrir o aplicativo, a lista já está pronta. O trabalho foi feito antes." }
        ]
      }],
      ["Um famoso publica", {
        n: { f: [82, 50, "Famoso", { s: "75 milhões", c: "am" }], k: [82, 180, "Cache de famosos", { s: "vazio", c: "la" }], cx: [350, 180, "Caixa da Ana", { s: "500 prontos" }], ana: [350, 50, "Ana", { s: "abre o aplicativo", c: "rs" }] },
        l: ["f-k", "k-ana", "cx-ana"],
        p: [
          { d: "Copiar para 75 milhões de caixas levaria muito tempo, e a maioria nem vai abrir hoje." },
          { d: "Então a publicação do famoso fica em um lugar só.", go: ["f>k|foto|am"], depois: { k: { s: "1 foto" } } },
          { d: "Quando a Ana abre, o sistema pega a caixa dela e busca os famosos que ela segue.", go: ["cx>ana|500|ro + k>ana|foto|am"] },
          { d: "Junta por data e mostra. Quem tem poucos seguidores é copiado antes. Quem tem muitos é buscado na hora.", depois: { ana: { s: "tudo junto", c: "vd" } } }
        ]
      }]
    ]
  },
  k11: {
    h: 190,
    n: { c: [48, 95, "Cliente"], b: [215, 95, "Balde de fichas", { q: [10, 10], s: "10 fichas", c: "am", w: 130 }], api: [392, 95, "API", { s: "atende", c: "vd" }] },
    l: ["c-b", "b-api"],
    p: [
      { d: "Cada chamada gasta uma ficha. O balde guarda no máximo 10 e recebe uma nova por segundo." },
      { d: "O cliente faz 8 de uma vez. Há fichas: todas passam.", go: ["c>b|8", "b>api|8|vd"], depois: { b: { q: [2, 10], s: "2 fichas" } } },
      { d: "Faz mais 5. Duas passam. As outras três recebem 429: \"espere um pouco\".", go: ["c>b|5|la", "b>api|2|vd + b>c|429|vm"], depois: { b: { q: [0, 10], s: "vazio", c: "vm" }, c: { c: "vm" } } },
      { d: "Três segundos depois, entraram três fichas. Ele pode voltar, no ritmo certo.", depois: { b: { q: [3, 10], s: "3 fichas", c: "am" }, c: { c: "ro" } } }
    ]
  },
  k12: {
    h: 220,
    v: [
      ["Resto da divisão", {
        n: { s1: [70, 40, "Servidor 1", { L: ["3  6  9  12"], c: "vd", w: 120 }], s2: [220, 40, "Servidor 2", { L: ["1  4  7  10"], c: "vd", w: 120 }], s3: [370, 40, "Servidor 3", { L: ["2  5  8  11"], c: "vd", w: 120 }], s4: [220, 175, "Servidor 4", { L: ["(novo)"], c: "am", w: 120, o: 0 }] },
        p: [
          { d: "Doze chaves em três servidores. O número da chave dividido por 3 dá um resto, e o resto escolhe o servidor." },
          { d: "Entra o quarto. A conta agora é por 4, e o resto de quase todas muda.", antes: { s4: { o: 1 } } },
          { d: "Nove das doze chaves mudaram de lugar. No lugar novo, elas ainda não existem.", depois: { s1: { L: ["—  —  —  12"], c: "vm" }, s2: { L: ["1  —  —  —"], c: "vm" }, s3: { L: ["2  —  —  —"], c: "vm" }, s4: { L: ["—  —  —"], c: "vm" } } },
          { d: "O cache \"esqueceu\" nove de doze, e o banco recebe essas buscas de uma vez." }
        ]
      }],
      ["Círculo", {
        n: { s1: [70, 40, "Servidor 1", { L: ["1  2  3  4"], c: "vd", w: 120 }], s2: [220, 40, "Servidor 2", { L: ["5  6  7  8"], c: "vd", w: 120 }], s3: [370, 40, "Servidor 3", { L: ["9 10 11 12"], c: "vd", w: 120 }], s4: [295, 175, "Servidor 4", { L: ["(novo)"], c: "am", w: 120, o: 0 }] },
        l: ["s3-s4"],
        p: [
          { d: "Aqui, cada servidor cuida de um trecho de um círculo de chaves." },
          { d: "O quarto entra no meio do trecho do servidor 3.", antes: { s4: { o: 1 } } },
          { d: "Ele assume só uma parte daquele trecho.", go: ["s3>s4|9 e 10|am"], depois: { s3: { L: ["11 12"] }, s4: { L: ["9 10"], c: "vd" } } },
          { d: "Duas chaves mudaram. As outras dez continuam no cache, e o banco quase não percebe." }
        ]
      }]
    ]
  }
};
