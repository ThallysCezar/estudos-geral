/* Cenas das mini animacoes de Spring. O formato esta explicado em assets/js/animacoes.js. */
window.ANIMACOES = {
  a1: {
    h: 225,
    n: { sp: [80, 112, "Spring", { s: "lendo as classes", c: "vd", w: 134 }], st: [250, 40, "StonePagamentos", { c: "ci", o: 0 }], co: [250, 180, "CompraService", { s: "precisa de um pagamento", c: "am", o: 0, w: 176 }], cl: [400, 112, "Tela", { c: "ro", o: 0 }] },
    l: ["sp-st", "sp-co", "cl-co"],
    p: [
      { d: "O sistema começa a subir. O Spring procura as classes marcadas e lê o que cada construtor pede." },
      { d: "StonePagamentos não pede nada. É criado primeiro.", antes: { sp: { s: "criando" } }, go: [], depois: { st: { o: 1 } } },
      { d: "CompraService pede um pagamento. O Spring o cria já com o StonePagamentos nas mãos.", depois: { co: { o: 1, s: "tem o Stone", c: "vd" } } },
      { d: "Quem precisar do CompraService recebe esse mesmo objeto, já pronto.", antes: { cl: { o: 1 } }, go: ["cl>co||ro", "co>cl||vd"] },
      { d: "Para trocar a Stone por outra, muda uma classe só. Os 32 lugares que a usavam nem percebem.", antes: { st: { t: "OutroPagamento", c: "rs" }, co: { s: "tem o novo" } } }
    ]
  },
  a4: {
    h: 225,
    v: [
      ["Guardado em um campo", {
        n: { a: [60, 45, "Ana", { c: "rs" }], b: [60, 180, "Beto", { c: "ci" }], s: [270, 112, "ContaService", { L: ["campo cliente = —"], c: "am", w: 190 }] },
        l: ["a-s", "b-s"],
        p: [
          { d: "O Spring cria um ContaService só. Todas as pessoas usam o mesmo objeto." },
          { d: "Ana entra. O campo guarda \"Ana\", e a página dela começa a ser montada.", go: ["a>s|Ana|rs"], depois: { s: { L: ["campo cliente = Ana"], hl: 0 } } },
          { d: "Antes de ela ficar pronta, Beto entra. O mesmo campo agora diz \"Beto\".", go: ["b>s|Beto"], depois: { s: { L: ["campo cliente = Beto"] } } },
          { d: "A página da Ana lê o campo e mostra a conta do Beto.", go: ["s>a|Beto|vm"], depois: { a: { s: "vê o Beto", c: "vm" } } }
        ]
      }],
      ["Passado no método", {
        n: { a: [60, 45, "Ana", { c: "rs" }], b: [60, 180, "Beto", { c: "ci" }], s: [270, 112, "ContaService", { L: ["thread 1: —", "thread 2: —"], c: "am", w: 190 }] },
        l: ["a-s", "b-s"],
        p: [
          { d: "O objeto continua sendo um só. O que muda é onde o cliente fica: em uma variável do método." },
          { d: "Cada chamada roda em uma thread, com as próprias variáveis.", go: ["a>s|Ana|rs + b>s|Beto"], depois: { s: { L: ["thread 1: Ana", "thread 2: Beto"] } } },
          { d: "Ninguém escreve no espaço do outro. Cada um recebe a sua conta.", go: ["s>a|Ana|vd + s>b|Beto|vd"], depois: { a: { s: "vê a Ana", c: "vd" }, b: { s: "vê o Beto", c: "vd" } } }
        ]
      }]
    ]
  },
  b4: {
    h: 230,
    n: { q: [70, 115, "Quem pede", { s: "server.port?" }], a: [310, 30, "Linha de comando", { s: "nada", c: "ci", w: 180 }], b: [310, 87, "Variáveis", { s: "9000", c: "ci", w: 180 }], c: [310, 144, "Arquivo do perfil", { s: "8081", c: "ci", w: 180 }], d: [310, 200, "Arquivo comum", { s: "8080", c: "ci", w: 180 }] },
    l: ["q-a", "q-b", "q-c", "q-d"],
    p: [
      { d: "O mesmo valor está em três lugares. O Spring olha de cima para baixo e fica com o primeiro que achar." },
      { d: "Linha de comando: ninguém informou.", go: ["q>a|tem?"], depois: { a: { c: "cz" } } },
      { d: "Variáveis do servidor: achou 9000. Para por aqui.", go: ["q>b|tem?", "b>q|9000|vd"], depois: { b: { c: "vd" }, q: { s: "usa 9000", c: "vd" } } },
      { d: "Os arquivos nem são lidos. Por isso, mudar o arquivo não muda nada enquanto a variável existir.", depois: { c: { c: "cz", o: 0.5 }, d: { c: "cz", o: 0.5 } } }
    ]
  },
  c3: {
    h: 215,
    v: [
      ["Chamada de dentro", {
        n: { c: [55, 107, "Controller"], p: [205, 107, "Proxy", { s: "abre transação", c: "am" }], o: [370, 107, "Objeto original", { L: ["importar()", "gravar()"], c: "ci", w: 134 }] },
        l: ["c-p", "p-o"],
        p: [
          { d: "O Spring põe um proxy na frente do seu objeto. É ele quem abre a transação." },
          { d: "O controller chama importar. A chamada passa pelo proxy.", go: ["c>p", "p>o"], depois: { o: { hl: 0 } } },
          { d: "importar chama this.gravar. O this é o próprio objeto, e não o proxy.", depois: { o: { hl: 1, c: "vm" } } },
          { d: "O proxy nem ficou sabendo. O gravar rodou sem a transação própria que você pediu.", depois: { p: { s: "não foi chamado", c: "cz" } } }
        ]
      }],
      ["Em outra classe", {
        n: { c: [55, 45, "Controller"], i: [205, 45, "Importador", { s: "importar()", c: "ci" }], p: [205, 170, "Proxy", { s: "abre transação", c: "am" }], o: [370, 170, "Gravador", { s: "gravar()", c: "ci" }] },
        l: ["c-i", "i-p", "p-o"],
        p: [
          { d: "O gravar foi para outra classe. O Spring entrega ao Importador o proxy dela." },
          { d: "O controller chama importar.", go: ["c>i"] },
          { d: "importar chama gravar. Agora a chamada sai do objeto e passa pelo proxy.", go: ["i>p", "p>o||vd"], depois: { p: { s: "transação aberta", c: "vd" }, o: { c: "vd" } } },
          { d: "Cada pedido tem a sua transação. Se um falhar, só ele é desfeito.", go: ["i>p", "p>o||vm|x", "i>p", "p>o||vd"] }
        ]
      }]
    ]
  },
  c4: {
    h: 220,
    v: [
      ["Tudo na transação", {
        n: { r: [70, 110, "Compras", { s: "chegando" }], po: [235, 110, "Pool de conexões", { q: [0, 10], s: "0 de 10 em uso", c: "vd" }], nv: [385, 45, "Nuvem", { s: "4 segundos", c: "la" }], db: [385, 175, "Banco", { s: "tranquilo", c: "ci" }] },
        l: ["r-po", "po-nv", "po-db"],
        p: [
          { d: "O método inteiro tem @Transactional: grava, gera o PDF e envia para a nuvem." },
          { d: "Ao entrar, ele pega uma conexão. Gravar leva 5 ms.", go: ["r>po||am", "po>db||vd"], depois: { po: { q: [1, 10], s: "1 de 10 em uso" } } },
          { d: "O envio leva 4 segundos, e a conexão fica presa esperando, sem fazer nada.", go: ["po>nv||la"], depois: { po: { s: "1 parada", c: "la" } } },
          { d: "Com dez compras assim, o pool acaba. A 11ª espera, e o banco está tranquilo.", go: ["r>po||am", "r>po||am"], depois: { po: { q: [10, 10], s: "10 paradas", c: "vm" }, r: { s: "esperando", c: "vm" } } }
        ]
      }],
      ["Só a gravação", {
        n: { r: [70, 110, "Compras", { s: "chegando" }], po: [235, 175, "Pool de conexões", { q: [0, 10], s: "0 de 10 em uso", c: "vd" }], nv: [385, 45, "Nuvem", { s: "4 segundos", c: "la" }], db: [395, 175, "Banco", { c: "ci" }] },
        l: ["r-po", "r-nv", "po-db"],
        p: [
          { d: "Agora só a gravação está no @Transactional. O PDF e o envio ficam fora." },
          { d: "A conexão é usada por 5 ms.", go: ["r>po||am", "po>db||vd"], depois: { po: { q: [1, 10], s: "1 de 10 em uso" } } },
          { d: "E volta para o pool antes do envio.", go: ["r>nv||la"], antes: { po: { q: [0, 10], s: "0 de 10 em uso" } } },
          { d: "A nuvem continua lenta, e ninguém fica sem conexão por causa dela.", go: ["r>po||am + r>nv||la", "po>db||vd"] }
        ]
      }]
    ]
  },
  c5: {
    h: 225,
    v: [
      ["Mesma transação", {
        n: { c: [80, 45, "comprar()", { s: "grava o pedido" }], s: [80, 180, "somar()", { s: "soma pontos", c: "ci" }], t: [320, 112, "Transação 1", { L: ["pedido: gravado", "pontos: —"], s: "aberta", c: "am", w: 170 }] },
        l: ["c-t", "s-t", "c-s"],
        p: [
          { d: "comprar abre a transação 1 e grava o pedido.", go: ["c>t||am"] },
          { d: "Chama somar, que entra na mesma transação. É o padrão.", go: ["c>s", "s>t"] },
          { d: "somar falha. O proxy dele marca a transação: \"só pode ser desfeita\".", go: ["s>t|falhei|vm"], depois: { t: { s: "marcada para desfazer", c: "vm" }, s: { c: "vm", s: "erro" } } },
          { d: "comprar usa try/catch e segue. No fim, pede para confirmar.", go: ["c>t|confirmar|vd"] },
          { d: "A marca está lá. O pedido é desfeito junto, com um erro que parece vir do nada.", depois: { t: { s: "desfeita", L: ["pedido: sumiu", "pontos: —"] }, c: { s: "erro no fim", c: "vm" } } }
        ]
      }],
      ["REQUIRES_NEW", {
        n: { c: [80, 45, "comprar()", { s: "grava o pedido" }], s: [80, 180, "somar()", { s: "soma pontos", c: "ci" }], t: [320, 45, "Transação 1", { L: ["pedido: gravado"], s: "aberta", c: "am", w: 170 }], u: [320, 180, "Transação 2", { L: ["pontos: —"], s: "aberta", c: "am", w: 170, o: 0 }] },
        l: ["c-t", "s-u", "c-s"],
        p: [
          { d: "comprar abre a transação 1 e grava o pedido.", go: ["c>t||am"] },
          { d: "somar pede uma transação só dele. A primeira fica em pausa.", go: ["c>s"], depois: { t: { s: "em pausa", c: "cz" }, u: { o: 1 } } },
          { d: "somar falha, e só a segunda é desfeita.", go: ["s>u|falhei|vm"], depois: { u: { s: "desfeita", c: "vm" }, s: { s: "erro", c: "vm" } } },
          { d: "comprar segura o erro com try/catch, e a primeira volta de onde parou.", depois: { t: { s: "aberta", c: "am" } } },
          { d: "Ela confirma. O pedido fica, sem os pontos, como você queria.", go: ["c>t|confirmar|vd"], depois: { t: { s: "confirmada", c: "vd" }, c: { s: "compra feita", c: "vd" } } }
        ]
      }]
    ]
  },
  d2: {
    h: 225,
    n: { n: [60, 45, "Navegador", { s: "/pedidos/42" }], d: [225, 45, "Dispatcher", { s: "recebe tudo", c: "vd" }], c: [380, 45, "Controller", { s: "buscar(id)", c: "ci" }], j: [225, 180, "Jackson", { s: "faz o JSON", c: "am" }], e: [380, 180, "Trata erros", { s: "advice", c: "vm" }] },
    l: ["n-d", "d-c", "d-j", "c-e"],
    p: [
      { d: "Toda requisição passa por uma peça central, o DispatcherServlet." },
      { d: "Ele procura qual método atende /pedidos/42, transforma o texto 42 em número e o chama.", go: ["n>d|GET|ci", "d>c|42|am"] },
      { d: "O método devolve um objeto Java. O navegador não entende objetos.", go: ["c>d||vd"] },
      { d: "O Jackson transforma o objeto em JSON, e a resposta sai.", go: ["d>j|Pedido|vd", "j>d|{ }|am", "d>n|200|vd"], depois: { n: { s: "200", c: "vd" } } },
      { d: "E se o pedido não existir? A exceção vai para quem trata erros, e não para o cliente.", antes: { n: { s: "/pedidos/99", c: "ro" } }, go: ["n>d|GET|ci", "d>c|99|am", "c>e|erro|vm"] },
      { d: "Ela vira um 404 com uma frase clara, sem nomes de classes nem de tabelas.", go: ["e>d|404|la", "d>n|404|la"], depois: { n: { s: "não encontrado", c: "la" } } }
    ]
  },
  d5: {
    h: 215,
    n: { p: [50, 45, "Pessoa"], f: [210, 45, "Filtros", { s: "segurança", c: "am" }], d: [385, 45, "Interceptor", { c: "ro" }], c: [385, 170, "Controller", { c: "ci" }] },
    l: ["p-f", "f-d", "d-c"],
    p: [
      { d: "São três camadas, de fora para dentro. O Spring Security mora na primeira." },
      { d: "Senha certa: a requisição passa por todas.", go: ["p>f||vd", "f>d||vd", "d>c||vd"], depois: { c: { c: "vd" } } },
      { d: "Senha errada: ela para no filtro e volta com 401.", antes: { c: { c: "ci" } }, go: ["p>f||vm", "f>p||vm"], depois: { p: { s: "401", c: "vm" } } },
      { d: "O interceptor nunca a viu. Um registro de tentativas de acesso escrito ali perde justamente as recusadas.", depois: { d: { c: "cz", s: "não viu" } } },
      { d: "Escrito como filtro, antes da segurança, ele vê todas.", antes: { f: { s: "registro, segurança", c: "vd" } } }
    ]
  },
  e5: {
    h: 220,
    v: [
      ["Ler e depois marcar", {
        n: { a: [80, 45, "Servidor 1", { s: "—" }], b: [80, 175, "Servidor 2", { s: "—" }], d: [335, 110, "Cupom BLACK50", { s: "usado: não", c: "ci", w: 160 }] },
        l: ["a-d", "b-d"],
        p: [
          { d: "O cupom vale uma vez. Dois servidores o recebem no mesmo segundo." },
          { d: "Os dois leem ao mesmo tempo: \"não usado\".", go: ["a>d|usado? + b>d|usado?", "d>a|não|vd + d>b|não|vd"], depois: { a: { s: "pode usar" }, b: { s: "pode usar" } } },
          { d: "Os dois marcam como usado. O banco aceita, porque nenhum comando está errado.", go: ["a>d|marcar|am + b>d|marcar|am"], depois: { d: { s: "usado: sim" } } },
          { d: "O desconto saiu duas vezes.", depois: { a: { s: "deu desconto", c: "vm" }, b: { s: "deu desconto", c: "vm" } } }
        ]
      }],
      ["Um UPDATE com condição", {
        n: { a: [80, 45, "Servidor 1", { s: "—" }], b: [80, 175, "Servidor 2", { s: "—" }], d: [335, 110, "Cupom BLACK50", { s: "usado: não", c: "ci", w: 160 }] },
        l: ["a-d", "b-d"],
        p: [
          { d: "Agora é um comando só: \"marque como usado, se ainda não estiver\"." },
          { d: "Os dois enviam juntos. O banco deixa um pegar a linha, e o outro espera.", go: ["a>d|marcar|am + b>d|marcar|am"], depois: { d: { s: "usado: sim", c: "vd" }, b: { s: "esperando", c: "la" } } },
          { d: "O primeiro mudou uma linha. Ganhou.", go: ["d>a|1 linha|vd"], depois: { a: { s: "deu desconto", c: "vd" } } },
          { d: "O segundo confere de novo: já está usado. Zero linhas, sem desconto.", go: ["d>b|0 linhas|vm"], depois: { b: { s: "cupom já usado", c: "cz" } } }
        ]
      }]
    ]
  },
  e6: {
    h: 220,
    n: { c: [75, 110, "Seu código", { s: "—" }], m: [235, 45, "Memória do JPA", { s: "vazia", c: "am" }], d: [385, 110, "Banco", { s: "caneca: R$ 50", c: "ci" }] },
    l: ["c-m", "m-d", "c-d"],
    p: [
      { d: "Durante a transação, o JPA guarda na memória cada objeto que leu." },
      { d: "Você busca a caneca. Ela vem do banco e fica guardada.", go: ["c>m||ro", "m>d||ro", "d>m||vd", "m>c||vd"], depois: { m: { s: "caneca: R$ 50" }, c: { s: "vê R$ 50" } } },
      { d: "Um comando aumenta todos os preços. Ele vai direto ao banco, sem passar pela memória.", go: ["c>d|+10%|la"], depois: { d: { s: "caneca: R$ 55", c: "vd" } } },
      { d: "Você busca de novo. O JPA já tem essa caneca e devolve a antiga.", go: ["c>m||ro", "m>c||vm"], depois: { c: { s: "vê R$ 50", c: "vm" }, m: { c: "vm" } } },
      { d: "A solução: limpar a memória depois do comando. A próxima busca vai ao banco.", antes: { m: { s: "vazia", c: "am" } }, go: ["c>m||ro", "m>d||ro", "d>m||vd", "m>c||vd"], depois: { m: { s: "caneca: R$ 55" }, c: { s: "vê R$ 55", c: "vd" } } }
    ]
  },
  e7: {
    h: 215,
    v: [
      ["Só na lista", {
        n: { p: [80, 45, "Pedido", { s: "itens: caneca", c: "am" }], i: [80, 170, "Item: caneca", { s: "pedido: vazio", c: "vm" }], d: [330, 107, "Tabela item", { L: ["produto  pedido_id", "—"], c: "ci", w: 180 }] },
        l: ["p-i", "i-d"],
        p: [
          { d: "O item foi posto na lista do pedido. Mas ninguém preencheu o campo pedido, que fica no item." },
          { d: "O JPA grava o pedido, que ganha o número 88.", depois: { p: { s: "número 88" } } },
          { d: "Para preencher pedido_id, ele lê o campo do item. Está vazio.", go: ["i>d|vazio|vm"], depois: { d: { L: ["produto  pedido_id", "caneca   ???"], hl: 1, c: "vm" } } },
          { d: "O banco recusa. A lista serve para você ler, e não para o JPA gravar a ligação." }
        ]
      }],
      ["Os dois lados", {
        n: { p: [80, 45, "Pedido", { s: "itens: caneca", c: "am" }], i: [80, 170, "Item: caneca", { s: "pedido: este aqui", c: "vd" }], d: [330, 107, "Tabela item", { L: ["produto  pedido_id", "—"], c: "ci", w: 180 }] },
        l: ["p-i", "i-d"],
        p: [
          { d: "O método adicionar põe o item na lista e também preenche o pedido no item.", go: ["p>i||vd"] },
          { d: "O JPA grava o pedido: número 88.", depois: { p: { s: "número 88" } } },
          { d: "Lê o campo do item, acha o pedido e grava 88.", go: ["i>d|88|vd"], depois: { d: { L: ["produto  pedido_id", "caneca   88"], hl: 1, c: "vd" } } }
        ]
      }]
    ]
  },
  e9: {
    h: 220,
    v: [
      ["Renomear de uma vez", {
        n: { a: [80, 45, "Versão antiga", { s: "lê: nome", c: "ci" }], b: [80, 175, "Versão nova", { s: "lê: nome_completo", c: "ro", o: 0 }], d: [345, 110, "Tabela cliente", { L: ["nome"], c: "am", w: 150 }] },
        l: ["a-d", "b-d"],
        p: [
          { d: "A versão antiga lê a coluna nome.", go: ["a>d|nome", "d>a||vd"] },
          { d: "A nova sobe, e o Flyway renomeia a coluna.", antes: { b: { o: 1 } }, go: ["b>d|renomear|am"], depois: { d: { L: ["nome_completo"], hl: 0 } } },
          { d: "A antiga ainda atende metade dos clientes e procura uma coluna que não existe mais.", go: ["a>d|nome|vm|x"], depois: { a: { s: "erro", c: "vm" } } }
        ]
      }],
      ["Em três publicações", {
        n: { a: [80, 45, "Versão antiga", { s: "lê: nome", c: "ci" }], b: [80, 175, "Versão nova", { s: "grava nas duas", c: "ro", o: 0 }], d: [345, 110, "Tabela cliente", { L: ["nome", ""], c: "am", w: 150 }] },
        l: ["a-d", "b-d"],
        p: [
          { d: "O nome antigo não vai sumir agora. Primeiro, só se acrescenta." },
          { d: "Publicação 1: a coluna nova é criada, e a versão nova grava nas duas.", antes: { b: { o: 1 } }, go: ["b>d|criar|am"], depois: { d: { L: ["nome", "nome_completo"], hl: 1 } } },
          { d: "As duas versões convivem. Nenhuma quebra.", go: ["a>d|nome|vd + b>d|as duas|vd"] },
          { d: "Publicação 2: os dados antigos já foram copiados, e todos leem só a nova.", antes: { a: { o: 0 }, b: { s: "lê: nome_completo", c: "vd" } }, go: ["b>d|a nova|vd"] },
          { d: "Publicação 3: ninguém mais usa nome. Agora ela pode ser apagada.", go: ["b>d|apagar nome|la"], depois: { d: { L: ["nome_completo", ""], hl: 0, c: "vd" } } }
        ]
      }]
    ]
  },
  f1: {
    h: 220,
    v: [
      ["Regra geral primeiro", {
        n: { p: [70, 110, "Alguém", { s: "pede /admin" }], r: [320, 110, "Regras, na ordem", { L: ["1. /**      livre", "2. /admin/** ADMIN"], c: "am", w: 200 }] },
        l: ["p-r"],
        p: [
          { d: "O Spring Security lê as regras de cima para baixo e para na primeira que combina." },
          { d: "/admin combina com /**, que quer dizer \"qualquer endereço\".", go: ["p>r|/admin|la"], depois: { r: { hl: 0, c: "vm" } } },
          { d: "Entrou sem senha. A regra 2 está certa, e nunca é lida.", go: ["r>p|pode entrar|vm"], depois: { p: { s: "entrou", c: "vm" } } }
        ]
      }],
      ["Regra específica primeiro", {
        n: { p: [70, 110, "Alguém", { s: "pede /admin" }], r: [320, 110, "Regras, na ordem", { L: ["1. /admin/** ADMIN", "2. /**      livre"], c: "am", w: 200 }] },
        l: ["p-r"],
        p: [
          { d: "As mesmas duas regras, na ordem contrária." },
          { d: "/admin combina com a primeira: exige ADMIN.", go: ["p>r|/admin|la"], depois: { r: { hl: 0 } } },
          { d: "Sem login, a pessoa para aqui.", go: ["r>p|401|vm"], depois: { p: { s: "faça login", c: "la" }, r: { c: "vd" } } },
          { d: "A página inicial não combina com a 1. Passa para a 2: livre.", antes: { p: { s: "pede /", c: "ro" }, r: { hl: null } }, go: ["p>r|/|ci"], depois: { r: { hl: 1 }, p: { s: "entrou", c: "vd" } } }
        ]
      }]
    ]
  },
  f5: {
    h: 220,
    n: { k: [80, 40, "Keycloak", { s: "chave privada", c: "am" }], c: [80, 175, "Cliente", { s: "papel: cliente" }], a: [345, 108, "API", { s: "sem a chave", c: "ci", w: 140 }] },
    l: ["k-c", "c-a", "k-a"],
    p: [
      { d: "O Keycloak assina os tokens com uma chave que só ele tem. A chave pública, que confere, pode ser vista por todos.", go: ["k>a|chave pública|vd"], depois: { a: { s: "tem a pública" } } },
      { d: "O cliente faz login e recebe um token assinado.", go: ["k>c|token|am"], depois: { c: { s: "tem o token" } } },
      { d: "A API confere a assinatura sozinha, sem ligar para o Keycloak.", go: ["c>a|token|am", "a>c|200|vd"], depois: { a: { s: "assinatura ok", c: "vd" } } },
      { d: "Alguém abre o token, troca \"cliente\" por \"admin\" e envia.", antes: { c: { s: "papel: admin", c: "vm" }, a: { s: "conferindo", c: "ci" } }, go: ["c>a|token|vm"] },
      { d: "O texto mudou, e a assinatura não combina mais. Para refazê-la, seria preciso a chave privada.", go: ["a>c|401|vm"], depois: { a: { s: "não combina", c: "vm" } } }
    ]
  },
  g6: {
    h: 220,
    v: [
      ["Cada um por si", {
        n: { a: [80, 40, "Servidor 1", { s: "8h", c: "ci" }], b: [80, 110, "Servidor 2", { s: "8h", c: "ci" }], c: [80, 180, "Servidor 3", { s: "8h", c: "ci" }], l: [350, 110, "Lojista", { s: "e-mails: 0", c: "rs" }] },
        l: ["a-l", "b-l", "c-l"],
        p: [
          { d: "O mesmo programa roda em vários servidores. Cada um tem o seu relógio e o seu @Scheduled." },
          { d: "Às 8h, todos acordam e enviam.", go: ["a>l|resumo|am + b>l|resumo|am + c>l|resumo|am"], depois: { l: { s: "e-mails: 3", c: "vm" } } },
          { d: "Nenhum deles sabe que existem os outros." }
        ]
      }],
      ["Com uma marca no banco", {
        n: { a: [65, 40, "Servidor 1", { s: "8h", c: "ci" }], b: [65, 110, "Servidor 2", { s: "8h", c: "ci" }], c: [65, 180, "Servidor 3", { s: "8h", c: "ci" }], k: [250, 180, "Banco", { s: "marca: livre", c: "am" }], l: [375, 40, "Lojista", { s: "e-mails: 0", c: "rs" }] },
        l: ["a-k", "b-k", "c-k", "b-l"],
        p: [
          { d: "O ShedLock usa uma linha no banco como marca: \"estou fazendo\"." },
          { d: "Às 8h, os três tentam marcar. O banco deixa um só.", go: ["a>k||am + b>k||am + c>k||am"], depois: { k: { s: "marca: servidor 2", c: "vd" }, b: { s: "conseguiu", c: "vd" }, a: { s: "desiste", c: "cz" }, c: { s: "desiste", c: "cz" } } },
          { d: "Só o que conseguiu envia.", go: ["b>l|resumo|vd"], depois: { l: { s: "e-mails: 1", c: "vd" } } }
        ]
      }]
    ]
  },
  h6: {
    h: 220,
    v: [
      ["Parar na hora", {
        n: { k: [70, 45, "Kubernetes", { c: "ro" }], c: [70, 175, "Clientes"], s: [335, 110, "Servidor antigo", { q: [8, 10], s: "8 compras no meio", c: "ci", w: 170 }] },
        l: ["k-s", "c-s"],
        p: [
          { d: "Vai entrar uma versão nova. O servidor antigo está no meio de oito compras." },
          { d: "Ele recebe a ordem de parar e para.", go: ["k>s|pare|vm"], depois: { s: { s: "desligado", c: "vm", q: [0, 10] } } },
          { d: "As oito se perdem no caminho: cartão cobrado, pedido não gravado.", go: ["s>c|erro|vm"], depois: { c: { s: "e meu pedido?", c: "vm" } } }
        ]
      }],
      ["Terminar antes de sair", {
        n: { k: [70, 45, "Kubernetes", { c: "ro" }], c: [70, 175, "Clientes"], s: [335, 110, "Servidor antigo", { q: [8, 10], s: "8 compras no meio", c: "ci", w: 170 }] },
        l: ["k-s", "c-s"],
        p: [
          { d: "A mesma troca, com o desligamento gracioso ligado." },
          { d: "Primeiro, ele sai da lista. Clientes novos vão para outro servidor.", go: ["k>s|vai parar|la"], depois: { s: { s: "não aceita novas", c: "la" } } },
          { d: "Ele termina as compras que já tinha.", go: ["s>c|pronto|vd", "s>c|pronto|vd"], depois: { s: { q: [3, 10], s: "terminando" } } },
          { d: "Com tudo entregue, fecha as conexões e sai. Ninguém percebeu a troca.", go: ["s>c|pronto|vd"], depois: { s: { q: [0, 10], s: "saiu, sem perdas", c: "vd" }, c: { s: "tudo certo", c: "vd" } } }
        ]
      }]
    ]
  }
};
