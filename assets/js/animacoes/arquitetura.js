/* Cenas das mini animacoes de Arquitetura. O formato esta explicado em assets/js/animacoes.js. */
window.ANIMACOES = {
  b2: {
    h: 230,
    v: [
      ["Carrinho na memória", {
        n: { cli: [60, 115, "Cliente"], s1: [240, 45, "Servidor 1", { s: "carrinho vazio", c: "ci" }], s2: [240, 185, "Servidor 2", { s: "carrinho vazio", c: "ci" }] },
        l: ["cli-s1", "cli-s2"],
        p: [
          { d: "Dois servidores atendem. Cada um guarda o carrinho na própria memória." },
          { d: "O cliente põe uma caneca no carrinho. Desta vez, caiu no servidor 1.", go: ["cli>s1|+ caneca|am"], depois: { s1: { s: "1 caneca", c: "vd" } } },
          { d: "Ele abre o carrinho e cai no servidor 2, que nunca viu essa caneca.", go: ["cli>s2|carrinho?", "s2>cli|vazio|vm"], depois: { cli: { c: "vm" } } },
          { d: "No clique seguinte, volta ao 1, e a caneca reaparece. Ninguém mudou uma linha do código.", go: ["cli>s1|carrinho?", "s1>cli|caneca|vd"], depois: { cli: { c: "ro" } } }
        ]
      }],
      ["Carrinho no Redis", {
        n: { cli: [60, 115, "Cliente"], s1: [225, 45, "Servidor 1", { s: "não guarda nada", c: "ci" }], s2: [225, 185, "Servidor 2", { s: "não guarda nada", c: "ci" }], r: [385, 115, "Redis", { s: "vazio", c: "am", w: 90 }] },
        l: ["cli-s1", "cli-s2", "s1-r", "s2-r"],
        p: [
          { d: "Agora os servidores não guardam nada. O carrinho mora no Redis." },
          { d: "A caneca entra pelo servidor 1 e vai para o Redis.", go: ["cli>s1||am", "s1>r||am"], depois: { r: { s: "1 caneca", c: "vd" } } },
          { d: "O próximo clique cai no 2. Ele lê do mesmo lugar, e a caneca está lá.", go: ["cli>s2||ci", "r>s2||vd", "s2>cli||vd"], depois: { cli: { c: "vd" } } },
          { d: "O servidor 1 pode ser desligado. Nada se perde, e dá para ligar mais dez.", antes: { s1: { s: "desligado", c: "cz", o: 0.4 } }, go: ["cli>s2||ci", "r>s2||vd", "s2>cli||vd"] }
        ]
      }]
    ]
  },
  b4: {
    h: 235,
    n: { loj: [60, 45, "Lojista", { s: "50 mil itens" }], api: [225, 45, "API", { c: "ci" }], f: [385, 45, "Fila", { s: "vazia", c: "am", w: 86 }], w1: [385, 190, "Worker 1", { c: "vd" }], w2: [225, 190, "Worker 2", { c: "vd" }], db: [60, 190, "Banco", { b: 0, w: 100, c: "ro" }] },
    l: ["loj-api", "api-f", "f-w1", "f-w2", "w2-db"],
    p: [
      { d: "Gravar 50 mil produtos leva minutos. A página não pode esperar tudo isso." },
      { d: "A API só anota o trabalho na fila e responde na hora com um número.", go: ["loj>api||am", "api>f||am", "api>loj|nº 88|vd"], depois: { f: { s: "nº 88" }, loj: { s: "tem o nº 88", c: "vd" } } },
      { d: "O worker 1 pega o 88 e grava de mil em mil.", go: ["f>w1|nº 88|am"], depois: { w1: { s: "gravando" }, db: { b: 0.5 } } },
      { d: "Ele cai na metade. Como não confirmou, a fila ainda tem o trabalho.", depois: { w1: { s: "caiu", c: "vm" } } },
      { d: "O worker 2 recebe o mesmo 88, vê o que já foi gravado e continua dali.", go: ["f>w2|nº 88|am", "w2>db||vd"], depois: { w2: { s: "terminou" }, db: { b: 1, c: "vd" }, f: { s: "vazia" } } },
      { d: "O lojista pergunta pelo 88 quando quiser. Nada ficou repetido.", go: ["loj>api|e o 88?", "api>loj|pronto|vd"] }
    ]
  },
  c3: {
    h: 225,
    n: { ctl: [60, 112, "Tela", { s: "controller", c: "ci" }], uc: [220, 60, "CancelarPedido", { s: "centro", c: "am" }], ped: [220, 170, "Pedido", { s: "a regra", c: "am" }], ad: [385, 60, "Adaptador", { s: "usa JPA", c: "ro" }], db: [385, 170, "Banco", { c: "cz" }] },
    l: ["ctl-uc", "uc-ped", "uc-ad", "ad-db"],
    p: [
      { d: "As caixas amarelas são o centro. Elas não sabem que existe tela, JPA ou banco." },
      { d: "A tela chama o caso de uso. Ela conhece o centro.", go: ["ctl>uc||ci"] },
      { d: "Ele precisa do pedido e o pede a uma interface. Quem atende é o adaptador, que fala com o banco.", go: ["uc>ad||am", "ad>db||ro", "db>ad||ro", "ad>uc||am"] },
      { d: "O Pedido decide: já foi pago, então não pode. A regra rodou sem tocar em banco.", go: ["uc>ped|pode?|am", "ped>uc|não|vm"], depois: { ped: { c: "vm" } } },
      { d: "No teste, uma lista em memória entra no lugar do adaptador. O centro não percebe a troca.", antes: { ad: { t: "Lista falsa", s: "em memória", c: "vd" }, db: { o: 0 }, ctl: { t: "Teste", s: "JUnit", c: "vd" }, ped: { c: "am" } }, go: ["ctl>uc||vd", "uc>ad||am", "ad>uc||am", "uc>ped|pode?|am"] }
    ]
  },
  d3: {
    h: 220,
    v: [
      ["Um depois do outro", {
        n: { t: [65, 110, "Tela", { s: "0 ms" }], a: [350, 30, "Perfil", { s: "50 ms", c: "ci" }], b: [350, 83, "Preço", { s: "50 ms", c: "ci" }], c: [350, 137, "Frete", { s: "50 ms", c: "ci" }], d: [350, 190, "Pontos", { s: "50 ms", c: "ci" }] },
        l: ["t-a", "t-b", "t-c", "t-d"],
        p: [
          { d: "A tela precisa de quatro serviços. Cada um responde em 50 ms." },
          { d: "Pede o primeiro e espera.", go: ["t>a", "a>t||vd"], depois: { t: { s: "50 ms" } } },
          { d: "Só então pede o segundo, o terceiro e o quarto.", go: ["t>b", "b>t||vd", "t>c", "c>t||vd", "t>d", "d>t||vd"], depois: { t: { s: "200 ms", c: "la" } } },
          { d: "Os tempos somam. As falhas também: basta um cair para a tela falhar.", go: ["t>c||vm|x"], depois: { c: { s: "fora do ar", c: "vm" }, t: { s: "erro", c: "vm" } } }
        ]
      }],
      ["Todos ao mesmo tempo", {
        n: { t: [65, 110, "Tela", { s: "0 ms" }], a: [350, 30, "Perfil", { s: "50 ms", c: "ci" }], b: [350, 83, "Preço", { s: "50 ms", c: "ci" }], c: [350, 137, "Frete", { s: "50 ms", c: "ci" }], d: [350, 190, "Pontos", { s: "50 ms", c: "ci" }] },
        l: ["t-a", "t-b", "t-c", "t-d"],
        p: [
          { d: "Os mesmos quatro serviços, pedidos juntos." },
          { d: "A tela espera só o mais demorado.", go: ["t>a + t>b + t>c + t>d", "a>t||vd + b>t||vd + c>t||vd + d>t||vd"], depois: { t: { s: "50 ms", c: "vd" } } },
          { d: "O tempo melhorou. A chance de falha, não: ainda são quatro que precisam funcionar.", go: ["t>c||vm|x"], depois: { c: { s: "fora do ar", c: "vm" }, t: { s: "e agora?", c: "la" } } },
          { d: "Para isso, a tela precisa saber viver sem um deles: \"frete a calcular\".", depois: { t: { s: "abriu, sem frete", c: "vd" } } }
        ]
      }]
    ]
  },
  d4: {
    h: 230,
    v: [
      ["A compra avisa cada um", {
        n: { c: [70, 115, "Compra", { s: "conhece 3" }], a: [350, 35, "Estoque", { c: "ci" }], b: [350, 88, "Nota fiscal", { c: "ci" }], d: [350, 141, "E-mail", { c: "ci" }], e: [350, 195, "Pontos", { c: "am", o: 0 }] },
        l: ["c-a", "c-b", "c-d", "c-e"],
        p: [
          { d: "A compra chama cada interessado, pelo nome." },
          { d: "Funciona, um de cada vez.", go: ["c>a", "c>b", "c>d"] },
          { d: "Chega o programa de pontos. Alguém precisa mexer na classe de compra e publicá-la de novo.", antes: { e: { o: 1 }, c: { s: "conhece 4", c: "la" } }, go: ["c>e||am"] },
          { d: "E, se o e-mail cair, a compra fica esperando por ele.", go: ["c>d||vm|x"], depois: { d: { c: "vm", s: "fora do ar" }, c: { s: "parada", c: "vm" } } }
        ]
      }],
      ["A compra publica um evento", {
        n: { c: [55, 115, "Compra", { s: "conhece 0", c: "vd" }], r: [205, 115, "RabbitMQ", { c: "ro" }], a: [370, 35, "Estoque", { c: "ci" }], b: [370, 88, "Nota fiscal", { c: "ci" }], d: [370, 141, "E-mail", { c: "ci", s: "no ar" }], e: [370, 195, "Pontos", { c: "am", o: 0 }] },
        l: ["c-r", "r-a", "r-b", "r-d", "r-e"],
        p: [
          { d: "A compra não sabe quem escuta. Só publica: \"pedido confirmado\"." },
          { d: "O RabbitMQ entrega uma cópia para cada interessado.", go: ["c>r||am", "r>a||am + r>b||am + r>d||am"] },
          { d: "Chegam os pontos. Eles passam a escutar, e a compra não muda uma linha.", antes: { e: { o: 1 } }, go: ["c>r||am", "r>a||am + r>b||am + r>d||am + r>e||am"] },
          { d: "O e-mail caiu? A cópia dele espera. Os outros seguem, e a compra nem fica sabendo.", antes: { d: { c: "vm", s: "fora do ar" } }, go: ["c>r||am", "r>a||am + r>b||am + r>e||am"], depois: { r: { s: "1 na fila" } } }
        ]
      }]
    ]
  },
  e3: {
    h: 225,
    v: [
      ["Por fora", {
        n: { t: [70, 40, "Tela nova", { c: "la" }], p: [70, 180, "Pedido", { s: "cupom: até R$ 500", c: "am" }], db: [340, 110, "Tabela de itens", { L: ["caneca   R$ 90", "caderno  R$ 40", "—"], w: 170, c: "ci" }] },
        l: ["t-db", "p-db"],
        p: [
          { d: "O cupom vale até R$ 500. A regra está na classe Pedido, e o pedido tem R$ 130." },
          { d: "A tela nova grava um item direto na tabela.", go: ["t>db|TV 3.900|vm"], depois: { db: { L: ["caneca   R$ 90", "caderno  R$ 40", "TV    R$ 3.900"], hl: 2, c: "vm" } } },
          { d: "O Pedido nem foi chamado. O cupom continua valendo em uma compra de R$ 4.030.", depois: { p: { s: "ninguém perguntou", c: "cz" } } }
        ]
      }],
      ["Pela raiz", {
        n: { t: [70, 40, "Tela nova", { c: "la" }], p: [70, 180, "Pedido", { s: "cupom: até R$ 500", c: "am" }], db: [340, 110, "Tabela de itens", { L: ["caneca   R$ 90", "caderno  R$ 40", "—"], w: 170, c: "ci" }] },
        l: ["t-p", "p-db"],
        p: [
          { d: "Agora só existe um caminho até os itens: pedir ao Pedido." },
          { d: "A tela pede a TV. Ele soma, vê R$ 4.030 e recusa.", go: ["t>p|TV 3.900|am", "p>t|não pode|vm"], depois: { t: { c: "vm" } } },
          { d: "Uma mochila de R$ 200 cabe. Ele aceita e grava.", antes: { t: { c: "la" } }, go: ["t>p|mochila 200|am", "p>db|gravar|vd"], depois: { db: { L: ["caneca   R$ 90", "caderno  R$ 40", "mochila R$ 200"], hl: 2, c: "vd" } } },
          { d: "Não importa quantas telas existam. Todas passam pela mesma regra." }
        ]
      }]
    ]
  },
  f1: {
    h: 200,
    v: [
      ["Esperando o SMS", {
        n: { cli: [55, 100, "Cliente"], c: [215, 100, "Compra", { s: "0 s" }], db: [375, 45, "Banco", { c: "ci" }], sms: [375, 155, "Operadora", { s: "12 s", c: "la" }] },
        l: ["cli-c", "c-db", "c-sms"],
        p: [
          { d: "A compra grava o pedido e envia um SMS antes de responder." },
          { d: "Gravar leva 50 ms.", go: ["cli>c||am", "c>db", "db>c||vd"], depois: { c: { s: "0,05 s" } } },
          { d: "O SMS leva doze segundos, e a compra fica parada esperando.", go: ["c>sms||la"], depois: { c: { s: "12 s…", c: "vm" } } },
          { d: "O cliente desistiu antes da resposta.", go: ["c>cli||vm|x"], depois: { cli: { s: "foi embora", c: "vm" } } }
        ]
      }],
      ["Deixando um recado", {
        n: { cli: [55, 60, "Cliente"], c: [215, 60, "Compra", { s: "0 s" }], db: [375, 60, "Banco", { c: "ci" }], f: [215, 160, "Fila", { s: "vazia", c: "am" }], sms: [375, 160, "Operadora", { s: "12 s", c: "la" }] },
        l: ["cli-c", "c-db", "c-f", "f-sms"],
        p: [
          { d: "O que a compra precisa saber agora? Só se o pedido foi gravado." },
          { d: "Ela grava e deixa um recado: \"enviar SMS\".", go: ["cli>c||am", "c>db", "db>c||vd", "c>f||am"], depois: { f: { s: "1 recado" }, c: { s: "0,08 s", c: "vd" } } },
          { d: "Responde ao cliente em 80 ms.", go: ["c>cli||vd"], depois: { cli: { s: "comprou", c: "vd" } } },
          { d: "O SMS sai depois, no tempo dele. Ninguém está esperando.", go: ["f>sms||la"], depois: { f: { s: "vazia" }, sms: { s: "enviado", c: "vd" } } }
        ]
      }]
    ]
  },
  f2: {
    h: 215,
    n: { api: [90, 107, "API de clientes", { L: ["nome", "cpf"], c: "ro", w: 140 }], app: [355, 50, "Aplicativo", { s: "lê: cpf", c: "ci" }], par: [355, 165, "Parceiro", { s: "lê: cpf", c: "ci" }] },
    l: ["api-app", "api-par"],
    p: [
      { d: "Duas pontas leem o campo cpf. O time quer que ele se chame documento." },
      { d: "Passo 1: acrescentar. A API passa a mandar os dois campos.", antes: { api: { L: ["nome", "cpf", "documento"], hl: 2 } }, go: ["api>app|os dois|vd + api>par|os dois|vd"] },
      { d: "Quem lia cpf continua funcionando, porque ignora o que não conhece." },
      { d: "Passo 2: cada um muda quando puder. O aplicativo primeiro, o parceiro um mês depois.", antes: { app: { s: "lê: documento", c: "vd" } }, go: ["api>app|os dois|vd"], depois: { par: { s: "lê: documento", c: "vd" } } },
      { d: "Passo 3: só quando ninguém mais lê cpf, ele sai.", antes: { api: { L: ["nome", "documento", ""], hl: null, c: "vd" } }, go: ["api>app|documento|vd + api>par|documento|vd"] }
    ]
  },
  g1: {
    h: 235,
    n: { cad: [75, 117, "Cadastro", { s: "Rua A · versão 1", c: "am" }], ev: [230, 117, "Eventos", { c: "ro" }], com: [365, 35, "Compra", { s: "cópia: Rua A · 1", c: "ci" }], ent: [365, 200, "Entrega", { s: "cópia: Rua A · 1", c: "ci" }] },
    l: ["cad-ev", "ev-com", "ev-ent"],
    p: [
      { d: "O cadastro é o dono do endereço. Compra e entrega guardam só uma cópia." },
      { d: "O cliente muda para a Rua B. A mudança acontece no dono.", antes: { cad: { s: "Rua B · versão 2", c: "vd" } } },
      { d: "Ele avisa, e a compra atualiza a cópia dela.", go: ["cad>ev||am", "ev>com|B · 2|vd"], depois: { com: { s: "cópia: Rua B · 2", c: "vd" } } },
      { d: "Um evento antigo, atrasado, chega à compra. A versão é menor, e ela ignora.", go: ["ev>com|A · 1|vm|x"] },
      { d: "A entrega recebe por último. No fim, todos concordam com o dono.", go: ["ev>ent|B · 2|vd"], depois: { ent: { s: "cópia: Rua B · 2", c: "vd" } } }
    ]
  },
  g3: {
    h: 225,
    v: [
      ["Cobrar no meio", {
        n: { o: [70, 112, "Orquestrador", { s: "anota cada passo" }], a: [350, 35, "Voo", { s: "—", c: "ci" }], b: [350, 112, "Cartão", { s: "—", c: "ci" }], c: [350, 190, "Hotel", { s: "—", c: "ci" }] },
        l: ["o-a", "o-b", "o-c"],
        p: [
          { d: "Ordem: voo, cartão, hotel." },
          { d: "O voo é reservado, e o cartão é cobrado.", go: ["o>a|reservar", "a>o|ok|vd", "o>b|cobrar", "b>o|ok|vd"], depois: { a: { s: "reservado", c: "vd" }, b: { s: "cobrado", c: "vd" } } },
          { d: "O hotel está cheio. Agora é preciso voltar.", go: ["o>c|reservar", "c>o|cheio|vm"], depois: { c: { s: "cheio", c: "vm" } } },
          { d: "Estorna a cobrança e cancela o voo, do último para o primeiro. O cliente viu dinheiro sair e voltar.", go: ["o>b|estornar|la", "o>a|cancelar|la"], depois: { b: { s: "estornado", c: "la" }, a: { s: "cancelado", c: "la" } } }
        ]
      }],
      ["Cobrar depois das reservas", {
        n: { o: [70, 112, "Orquestrador", { s: "anota cada passo" }], a: [350, 35, "Voo", { s: "—", c: "ci" }], c: [350, 112, "Hotel", { s: "—", c: "ci" }], b: [350, 190, "Cartão", { s: "—", c: "ci" }] },
        l: ["o-a", "o-b", "o-c"],
        p: [
          { d: "Ordem: voo, hotel, cartão. Só isso mudou." },
          { d: "O voo é reservado, e o hotel está cheio.", go: ["o>a|reservar", "a>o|ok|vd", "o>c|reservar", "c>o|cheio|vm"], depois: { a: { s: "reservado", c: "vd" }, c: { s: "cheio", c: "vm" } } },
          { d: "Só o voo precisa ser cancelado. O cartão nunca foi tocado.", go: ["o>a|cancelar|la"], depois: { a: { s: "cancelado", c: "la" }, b: { s: "nada a desfazer", c: "vd" } } }
        ]
      }]
    ]
  },
  g4: {
    h: 225,
    n: { cli: [60, 45, "Quem compra"], pri: [220, 45, "Banco", { s: "5 milhões", c: "am" }], ev: [385, 112, "Programa", { s: "soma", c: "ro" }], res: [220, 180, "Resumo", { s: "Sul: 1.200", c: "ci" }], pai: [60, 180, "Painel"] },
    l: ["cli-pri", "pri-ev", "ev-res", "pai-res"],
    p: [
      { d: "Quem compra usa o banco principal. O painel usa uma tabela de resumo, já somada." },
      { d: "Entra uma venda no Sul. Ela é gravada no banco principal.", go: ["cli>pri||am"] },
      { d: "Um evento avisa o programa, que soma 1 no resumo.", go: ["pri>ev||am", "ev>res|+1|vd"], depois: { res: { s: "Sul: 1.201", c: "vd" } } },
      { d: "O painel lê uma linha pronta, em 2 ms. Quem compra nem percebe.", go: ["pai>res", "res>pai||vd"] },
      { d: "Se a soma der errado, dá para apagar o resumo e refazer. A verdade está no banco principal.", go: ["pri>ev||am", "ev>res||vd"] }
    ]
  },
  g5: {
    h: 215,
    v: [
      ["Só com prazo", {
        n: { v: [60, 107, "Visitante"], c: [220, 107, "Cache", { s: "vazio", c: "am" }], db: [380, 107, "Banco", { s: "R$ 1.999", c: "ci" }] },
        l: ["v-c", "c-db"],
        p: [
          { d: "O preço da TV em promoção é R$ 1.999. A cópia no cache vale por um dia." },
          { d: "O primeiro visitante faz o cache buscar no banco.", go: ["v>c", "c>db", "db>c||vd", "c>v||vd"], depois: { c: { s: "R$ 1.999" } } },
          { d: "A promoção acaba, e o preço muda no banco.", antes: { db: { s: "R$ 2.999", c: "vd" } } },
          { d: "O cache não ficou sabendo. Todos continuam vendo o preço antigo, por horas.", go: ["v>c", "c>v||vm"], depois: { c: { c: "vm" }, v: { s: "vê R$ 1.999", c: "vm" } } }
        ]
      }],
      ["Apagando ao mudar", {
        n: { v: [60, 107, "Visitante"], c: [220, 107, "Cache", { s: "R$ 1.999", c: "am" }], db: [380, 107, "Banco", { s: "R$ 1.999", c: "ci" }] },
        l: ["v-c", "c-db"],
        p: [
          { d: "O cache já tem a cópia, e a promoção vai acabar." },
          { d: "O sistema grava o preço novo e, logo depois, apaga a cópia.", antes: { db: { s: "R$ 2.999", c: "vd" } }, go: ["db>c||vm"], depois: { c: { s: "vazio" } } },
          { d: "O próximo visitante não acha a cópia. O cache busca de novo, já com o preço certo.", go: ["v>c", "c>db", "db>c||vd", "c>v||vd"], depois: { c: { s: "R$ 2.999", c: "vd" }, v: { s: "vê R$ 2.999", c: "vd" } } },
          { d: "O prazo continua lá, como segurança, para o dia em que a limpeza falhar." }
        ]
      }]
    ]
  },
  g7: {
    h: 215,
    v: [
      ["Filtro no código", {
        n: { l: [70, 107, "Loja 12", { s: "relatório novo" }], db: [330, 107, "Tabela pedidos", { L: ["loja 12  R$ 90", "loja 40  R$ 75", "loja 12  R$ 30", "loja 88  R$ 60"], w: 170, c: "ci" }] },
        l: ["l-db"],
        p: [
          { d: "Todas as lojas estão na mesma tabela. O código precisa lembrar de filtrar." },
          { d: "O relatório novo esqueceu o WHERE. O banco faz o que foi pedido.", go: ["l>db|soma tudo|la"], depois: { db: { hl: [0, 1, 2, 3], c: "vm" } } },
          { d: "A loja 12 vê as vendas das outras. Nenhum erro apareceu.", go: ["db>l|R$ 255|vm"], depois: { l: { s: "viu R$ 255", c: "vm" } } }
        ]
      }],
      ["Filtro no banco", {
        n: { l: [70, 107, "Loja 12", { s: "relatório novo" }], db: [330, 107, "Tabela pedidos", { L: ["loja 12  R$ 90", "loja 40  R$ 75", "loja 12  R$ 30", "loja 88  R$ 60"], w: 170, c: "ci" }] },
        l: ["l-db"],
        p: [
          { d: "O banco tem uma regra: cada conexão só enxerga as linhas da sua loja." },
          { d: "O sistema avisa quem é, e faz a mesma pergunta, sem o WHERE.", go: ["l>db|sou a 12|am", "l>db|soma tudo|la"], depois: { db: { hl: [0, 2], c: "vd" } } },
          { d: "O banco acrescenta o filtro sozinho. O esquecimento não vaza nada.", go: ["db>l|R$ 120|vd"], depois: { l: { s: "viu R$ 120", c: "vd" } } }
        ]
      }]
    ]
  },
  h4: {
    h: 185,
    v: [
      ["Aceitar todos", {
        n: { q: [60, 92, "Chegam", { s: "150 por s" }], f: [220, 92, "Fila", { q: [2, 20], s: "espera: 1 s", c: "la" }], a: [380, 92, "Sistema", { s: "100 por s", c: "ci" }] },
        l: ["q-f", "f-a"],
        p: [
          { d: "Chegam 150 por segundo, e o sistema atende 100." },
          { d: "Sobram 50 por segundo. A fila cresce sem parar.", go: ["q>f||am + f>a", "q>f||am"], depois: { f: { q: [10, 20], s: "espera: 1 min" } } },
          { d: "Dez minutos depois, quem chega espera cinco minutos. O navegador já desistiu.", go: ["q>f||am + f>a", "q>f||vm"], depois: { f: { q: [20, 20], s: "espera: 5 min", c: "vm" }, q: { s: "desistiram", c: "vm" } } },
          { d: "O sistema trabalha para quem já foi embora, até a memória acabar.", go: ["f>a||cz", "f>a||cz"], depois: { a: { s: "caiu", c: "vm" } } }
        ]
      }],
      ["Recusar cedo", {
        n: { q: [60, 92, "Chegam", { s: "150 por s" }], f: [220, 92, "Fila curta", { q: [2, 10], s: "espera: 1 s", c: "vd" }], a: [380, 92, "Sistema", { s: "100 por s", c: "ci" }] },
        l: ["q-f", "f-a"],
        p: [
          { d: "Agora a fila tem um limite: só cabe o que será atendido logo." },
          { d: "Ela enche. Quem chega a mais recebe \"tente em 5 segundos\", na hora.", go: ["q>f||am + f>a", "f>q|429|la"], depois: { f: { q: [10, 10], s: "espera: 2 s" } } },
          { d: "Cem por segundo são atendidos depressa. Os outros sabem que precisam voltar.", go: ["q>f||am + f>a||vd", "f>q|429|la + f>a||vd"], depois: { a: { s: "100 por s", c: "vd" } } }
        ]
      }]
    ]
  },
  i5: {
    h: 170,
    n: { m: [220, 60, "Falhas que ainda podem acontecer em março", { s: "1.000 de 1.000", b: 1, c: "vd", w: 370 }], d: [90, 135, "Dia 1", { c: "ci", w: 90 }], r: [310, 135, "Pode publicar", { c: "vd", w: 180 }] },
    p: [
      { d: "A meta é 99,9% de 1 milhão de compras. Então, mil podem falhar no mês. Esse é o orçamento." },
      { d: "Dia 5: uma publicação ruim faz 400 compras falharem.", antes: { d: { t: "Dia 5" } }, depois: { m: { b: 0.6, s: "600 de 1.000", c: "am" } } },
      { d: "Dia 12: um parceiro cai, e mais 550 falham.", antes: { d: { t: "Dia 12" } }, depois: { m: { b: 0.05, s: "50 de 1.000", c: "vm" } } },
      { d: "Quase nada sobrou. O combinado entra em ação, sem discussão: só correções até o fim do mês.", depois: { r: { t: "Só correções", c: "vm" } } },
      { d: "Em abril, o orçamento volta cheio.", antes: { d: { t: "1º de abril" }, m: { t: "Falhas que ainda podem acontecer em abril", b: 1, s: "1.000 de 1.000", c: "vd" }, r: { t: "Pode publicar", c: "vd" } } }
    ]
  },
  j3: {
    h: 220,
    n: { cli: [55, 110, "Cliente"], fa: [205, 110, "Fachada", { c: "am" }], v: [375, 45, "Sistema antigo", { s: "frete: 100%", c: "cz" }], n: [375, 175, "Frete novo", { s: "0%", c: "ci", o: 0 }] },
    l: ["cli-fa", "fa-v", "fa-n"],
    p: [
      { d: "Uma fachada entra na frente do sistema antigo. Por enquanto, só repassa tudo.", go: ["cli>fa", "fa>v"] },
      { d: "O frete novo fica pronto. A fachada pergunta aos dois e responde com o antigo.", antes: { n: { o: 1, s: "só comparando" } }, go: ["cli>fa", "fa>v + fa>n", "v>fa||vd + n>fa||la"] },
      { d: "A comparação mostra uma diferença: o antigo tinha uma regra para Manaus, que ninguém lembrava.", depois: { n: { s: "corrigido", c: "vd" } } },
      { d: "Agora 10% das pessoas recebem a resposta do novo.", go: ["cli>fa", "fa>v + fa>n||vd"], depois: { v: { s: "frete: 90%" }, n: { s: "10%" } } },
      { d: "Sem diferenças por uma semana, vai para 100%. O código antigo do frete é apagado.", go: ["cli>fa", "fa>n||vd"], depois: { v: { s: "sem frete", o: 0.45 }, n: { s: "100%" } } }
    ]
  }
};
