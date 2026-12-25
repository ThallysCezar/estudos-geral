/* Extraido de cadernos/biblioteca.html para tirar o JS do caminho critico de renderizacao.
 * Carregado com <script defer>: roda depois do HTML ser analisado, na mesma
 * ordem em que os blocos apareciam no documento.
 * Gerado por scripts/extrai-js-inline.mjs. Edite o HTML de origem, nao aqui. */

/* ---------- bloco 1 de 2 ---------- */

function W(h,inner){return '<figure class="dg"><svg viewBox="0 0 340 '+h+'" xmlns="http://www.w3.org/2000/svg">'+inner+'</svg></figure>';}
var DG={
 acop:W(150,'<text x="170" y="16" class="bt">quem depende de mim × de quem eu dependo</text><rect x="126" y="58" width="88" height="34" rx="9" class="b1"/><text x="170" y="79" class="bs">componente</text><rect x="10" y="30" width="58" height="20" rx="5" class="b2"/><rect x="10" y="56" width="58" height="20" rx="5" class="b2"/><rect x="10" y="82" width="58" height="20" rx="5" class="b2"/><path d="M68,40 L124,68" class="lt"/><path d="M68,66 L124,73" class="lt"/><path d="M68,92 L124,82" class="lt"/><text x="39" y="118" class="bs">aferente</text><text x="39" y="130" class="bs">3 dependem</text><rect x="272" y="44" width="58" height="20" rx="5" class="b4"/><rect x="272" y="72" width="58" height="20" rx="5" class="b4"/><path d="M214,70 L270,54" class="lb"/><path d="M214,78 L270,82" class="lb"/><text x="301" y="118" class="bs">eferente</text><text x="301" y="130" class="bs">depende de 2</text><text x="170" y="144" class="bs">aferente alto = perigoso mudar · eferente alto = frágil</text>'),
 quantum:W(160,'<text x="170" y="16" class="bt">um banco compartilhado cola dois serviços</text><rect x="8" y="30" width="150" height="102" rx="10" class="b5"/><text x="83" y="46" class="bs">UM quantum</text><rect x="18" y="56" width="60" height="24" rx="6" class="b2"/><text x="48" y="72" class="bs">pedido</text><rect x="88" y="56" width="60" height="24" rx="6" class="b2"/><text x="118" y="72" class="bs">estoque</text><rect x="38" y="96" width="90" height="24" rx="6" class="b4"/><text x="83" y="112" class="bs">MESMO banco</text><path d="M48,80 L60,94" class="lr"/><path d="M118,80 L106,94" class="lr"/><rect x="182" y="30" width="150" height="102" rx="10" class="b1"/><text x="257" y="46" class="bs">DOIS quanta</text><rect x="192" y="56" width="60" height="24" rx="6" class="b2"/><text x="222" y="72" class="bs">pedido</text><rect x="262" y="56" width="60" height="24" rx="6" class="b2"/><text x="292" y="72" class="bs">estoque</text><rect x="192" y="96" width="60" height="24" rx="6" class="b4"/><text x="222" y="112" class="bs">banco A</text><rect x="262" y="96" width="60" height="24" rx="6" class="b4"/><text x="292" y="112" class="bs">banco B</text><path d="M222,80 L222,94" class="lt"/><path d="M292,80 L292,94" class="lt"/><text x="170" y="152" class="bs">o teste: consigo implantar um sem o outro?</text>'),
 saga:W(150,'<text x="170" y="16" class="bt">três eixos, oito combinações</text><rect x="14" y="32" width="96" height="46" rx="9" class="b2"/><text x="62" y="50" class="bs">comunicação</text><text x="62" y="66" class="bs">sínc. × assínc.</text><rect x="122" y="32" width="96" height="46" rx="9" class="b4"/><text x="170" y="50" class="bs">consistência</text><text x="170" y="66" class="bs">atômica × eventual</text><rect x="230" y="32" width="96" height="46" rx="9" class="b1"/><text x="278" y="50" class="bs">coordenação</text><text x="278" y="66" class="bs">orquestr. × coreog.</text><text x="170" y="100" class="bs">2 × 2 × 2 = 8 padrões, cada um com nome e custo</text><text x="170" y="122" class="bs">mais atômico e síncrono → fácil de raciocinar, menos disponível</text><text x="170" y="138" class="bs">mais eventual e assíncrono → escala melhor, difícil de depurar</text>'),
 subd:W(140,'<text x="170" y="16" class="bt">nem todo subdomínio merece o mesmo esforço</text><rect x="10" y="32" width="100" height="66" rx="10" class="b1"/><text x="60" y="52" class="bt">core</text><text x="60" y="70" class="bs">diferencia</text><text x="60" y="86" class="bs">modele com cuidado</text><rect x="120" y="32" width="100" height="66" rx="10" class="b2"/><text x="170" y="52" class="bt">supporting</text><text x="170" y="70" class="bs">necessário</text><text x="170" y="86" class="bs">CRUD bem feito</text><rect x="230" y="32" width="100" height="66" rx="10" class="b3"/><text x="280" y="52" class="bt">generic</text><text x="280" y="70" class="bs">resolvido</text><text x="280" y="86" class="bs">compre pronto</text><text x="170" y="122" class="bs">DDD tático no genérico é desperdício puro</text>'),
 fw:W(140,'<rect x="8" y="36" width="74" height="40" rx="9" class="b2"/><text x="45" y="54" class="bt">1 escopo</text><text x="45" y="68" class="bs">perguntar</text><rect x="92" y="36" width="74" height="40" rx="9" class="b2"/><text x="129" y="54" class="bt">2 desenho</text><text x="129" y="68" class="bs">alto nível</text><rect x="176" y="36" width="74" height="40" rx="9" class="b1"/><text x="213" y="54" class="bt">3 detalhe</text><text x="213" y="68" class="bs">o crítico</text><rect x="260" y="36" width="72" height="40" rx="9" class="b3"/><text x="296" y="54" class="bt">4 fechar</text><text x="296" y="68" class="bs">gargalos</text><path d="M82,56 L90,56" class="l"/><path d="M166,56 L174,56" class="l"/><path d="M250,56 L258,56" class="l"/><text x="170" y="100" class="bs">o passo 1 é o mais pulado — e o que mais reprova</text><text x="170" y="122" class="bs">sair desenhando sem perguntar quantos e quais garantias</text>'),
 bigo:W(160,'<text x="170" y="16" class="bt">a forma da curva, não o tempo absoluto</text><path d="M30,130 L310,130" class="l"/><path d="M30,130 L30,30" class="l"/><text x="170" y="150" class="bs">tamanho da entrada →</text><path d="M30,126 L310,120" class="lt"/><text x="290" y="112" class="bs">O(1)</text><path d="M30,124 L310,100" class="lt"/><text x="290" y="94" class="bs">O(log n)</text><path d="M30,126 L310,66" class="lb"/><text x="286" y="60" class="bs">O(n)</text><path d="M30,126 C160,120 250,80 310,40" class="lb"/><text x="282" y="36" class="bs">O(n log n)</text><path d="M30,128 C120,126 170,100 200,32" class="lr"/><text x="204" y="28" class="bs">O(n²)</text>')
};
var T=[
{g:"01",n:"Fundamentals of Software Architecture",s:"Mark Richards e Neal Ford — o que arquitetura é, e por que não existe melhor prática",c:"var(--gold)",cs:"var(--gold-s)",items:[
 {t:"Tudo é trade-off",x:"a frase que governa o livro",oq:"Toda escolha ganha uma coisa e perde outra.",ps:"Parar de procurar a arquitetura perfeita.",cf:"Pergunte sempre: o que eu ganho e o que eu pago? Se alguém só fala das vantagens, falta uma parte.",ex:"# a pergunta de revisão\n\"O que esta decisão está nos custando?\"\n# se ninguém souber responder, a decisão não\n# foi tomada — foi adotada"},
 {t:"As quatro dimensões",x:"o que compõe uma arquitetura",oq:"A arquitetura tem quatro partes, e o desenho é só uma.",ps:"Não esquecer as outras três.",cf:"O desenho mostra a organização. Faltam as qualidades que o sistema precisa ter, as decisões já tomadas e os princípios para as próximas."},
 {t:"Características de arquitetura",x:"os -ilities, e por que no máximo três",oq:"O que o sistema precisa ser: rápido, seguro, sempre no ar.",ps:"É isso que orienta a escolha.",cf:"Uma qualidade atrapalha a outra, então escolha três. Uma lista com quinze não ajuda a decidir nada.",ex:"# o exercício que dói e funciona\n# marque APENAS 3 e defenda a exclusão do resto\n[ ] desempenho   [ ] escalabilidade\n[ ] segurança    [ ] testabilidade\n[ ] simplicidade [ ] disponibilidade"},
 {t:"Acoplamento aferente e eferente",x:"quem depende de mim, de quem eu dependo",dg:"acop",oq:"Quem depende de mim e de quem eu dependo.",ps:"Saber quais partes são perigosas de mudar.",cf:"Se muitos dependem de uma parte, uma mudança nela quebra vários. Se ela depende de muitos, quebra com facilidade."},
 {t:"Os estilos, e o que cada um cobra",x:"camadas, pipeline, microkernel, microsserviços",oq:"Os jeitos comuns de organizar um sistema.",ps:"Cada um é bom em algumas coisas e ruim em outras.",cf:"Camadas são simples, mas crescem mal. Microsserviços dão liberdade aos times e muito trabalho para operar. Não copie uma empresa gigante sem ter o problema dela."},
 {t:"Lei de Conway e a manobra inversa",x:"o desenho segue o organograma",oq:"O sistema acaba parecido com a organização dos times.",ps:"Entender por que um desenho bonito não vinga.",cf:"Se três times cuidam de uma parte, ela tende a virar três. Você pode fazer o contrário: organizar os times como quer que o sistema fique."},
 {t:"ADR: registrar a decisão",x:"o porquê que sobrevive à pessoa",oq:"Uma página curta sobre cada decisão.",ps:"Daqui a um ano, alguém vai perguntar o motivo.",cf:"Escreva a situação, as opções, a escolha e as consequências. Não pule as consequências nem as opções descartadas."},
 {t:"Fitness functions",x:"a decisão vira teste",oq:"Um teste que confere uma regra da arquitetura.",ps:"Uma regra só no papel é esquecida.",cf:"Por exemplo: \"o domínio não importa o Spring\". O ArchUnit confere isso a cada commit."}
]},
{g:"02",n:"Software Architecture: The Hard Parts",s:"Ford, Richards, Sadalage e Dehghani — decompor quando não há resposta pronta",c:"var(--red)",cs:"var(--red-soft)",items:[
 {t:"Architecture quantum",x:"a unidade que escala junto",dg:"quantum",oq:"A menor parte que você consegue publicar sozinha.",ps:"Descobrir se os serviços são mesmo separados.",cf:"Se dois usam o mesmo banco, eles ainda são um só: mudar um pode parar o outro.",ex:"# teste do quantum\n# posso implantar A sem implantar B?\n# posso mudar o esquema de A sem quebrar B?\n# se a resposta for não, A e B são UM"},
 {t:"Decompor: componentes antes de serviços",x:"a ordem que evita retrabalho",oq:"Separar bem por dentro antes de separar em serviços.",ps:"Errar ali custa pouco.",cf:"Junte as classes por assunto, como estoque e pagamento. Mudar uma pasta é fácil. Mudar um serviço já no ar, não. Às vezes, parar nesse ponto já basta."},
 {t:"Decompor os dados",x:"a parte genuinamente difícil",oq:"Dividir o banco é a parte mais difícil.",ps:"Reservar tempo para isso.",cf:"Decida de quem é cada tabela. Um JOIN entre dois serviços vira uma chamada ou uma cópia dos dados. Pense nisso antes de separar o código."},
 {t:"Escolher banco pela força dominante",x:"critério, não preferência",oq:"Comparar bancos pelo que o seu caso precisa.",ps:"Decidir com motivos, e não por gosto.",cf:"Liste o que importa: tipo de consulta, volume, custo e o que o time já conhece. O jeito de ler os dados costuma pesar mais."},
 {t:"Granularidade: integradores e desintegradores",x:"o cabo de guerra",oq:"Motivos para dividir um serviço e motivos para juntar.",ps:"Olhar os dois lados antes de decidir o tamanho.",cf:"Dividir ajuda quando uma parte muda ou cresce mais que a outra. Juntar ajuda quando as duas precisam gravar ao mesmo tempo."},
 {t:"Transação distribuída e ownership",x:"quem manda no dado",oq:"Cada dado tem um serviço que manda nele.",ps:"Dois serviços gravando na mesma tabela acabam em confusão.",cf:"Os outros pedem ao dono. Quando uma operação passa por vários donos, já não existe uma transação só, e você precisa combinar os passos."},
 {t:"Os oito padrões de saga",x:"a matriz que organiza tudo",dg:"saga",oq:"Oito jeitos de fazer uma operação passar por vários serviços.",ps:"Dizer qual deles você usa, e não só \"vamos usar saga\".",cf:"Três perguntas definem: espera a resposta ou não? Tudo junto ou aos poucos? Há um coordenador ou cada um reage? Comece pelo mais simples."},
 {t:"Contratos rígidos e flexíveis",x:"o outro cabo de guerra",oq:"Um formato fechado ou um formato que aceita mudanças.",ps:"Cada um serve em um lugar.",cf:"O fechado dá segurança, mas prende os dois lados. O aberto muda fácil, mas o erro só aparece rodando. Use testes de contrato no aberto."}
]},
{g:"03",n:"Learning Domain-Driven Design",s:"Vlad Khononov — modelar o domínio antes de desenhar o castelo",c:"var(--purple)",cs:"var(--purple-soft)",items:[
 {t:"Domínio e subdomínios",x:"nem tudo merece o mesmo esforço",dg:"subd",oq:"As partes do negócio: a que diferencia, a que apoia e a que todo mundo tem.",ps:"Caprichar onde faz diferença.",cf:"Login e envio de e-mail você usa pronto. O esforço vai para o que faz o cliente escolher a sua empresa.",ex:"core      → modele com cuidado, invista\nsupporting→ CRUD bem feito basta\ngeneric   → compre, não construa"},
 {t:"Linguagem ubíqua",x:"uma palavra, um significado",oq:"Usar no código as mesmas palavras do negócio.",ps:"Evitar erros de tradução entre as pessoas e o código.",cf:"Se \"pedido\" quer dizer uma coisa para vendas e outra para o fiscal, são dois modelos, e não um."},
 {t:"Bounded context",x:"a fronteira do significado",oq:"O limite em que cada palavra tem um só sentido.",ps:"Cada parte tem o modelo que serve para ela.",cf:"É uma divisão de ideias, e não de servidores. Não crie um serviço para cada tabela."},
 {t:"Context map",x:"como as fronteiras se relacionam",oq:"Como as partes se relacionam e quem depende de quem.",ps:"Saber quem precisa se adaptar quando algo muda.",cf:"Uma boa proteção é uma camada que traduz o modelo do outro para o seu. Assim, um sistema antigo não contamina o código novo."},
 {t:"A escada dos padrões táticos",x:"proporcional à regra",oq:"Quatro jeitos de escrever a regra, do mais simples ao mais trabalhoso.",ps:"Usar o esforço que a regra merece.",cf:"Para um cadastro, um método que salva já basta. Use objetos com regras quando há regras de verdade. Guarde todos os eventos só se o histórico for necessário."},
 {t:"Agregado, entidade e value object",x:"onde a invariante vive",oq:"Um grupo de objetos que muda junto e protege uma regra.",ps:"A regra fica em um lugar só.",cf:"O pedido cuida dos seus itens. Ele guarda só o id do cliente. Mantenha o grupo pequeno, senão todos disputam o mesmo."},
 {t:"Eventos de domínio",x:"o fato que o negócio reconhece",oq:"Algo importante que aconteceu, como \"pedido pago\".",ps:"Outras partes reagem sem você chamar cada uma.",cf:"O nome fica no passado. O evento de dentro pode ter detalhes. O que vai para fora precisa ser pequeno e mudar pouco."}
]},
{g:"04",n:"System Design Interview",s:"Alex Xu — a conversa estruturada, não a resposta decorada",c:"var(--cyan)",cs:"var(--arc-soft)",items:[
 {t:"O framework de quatro passos",x:"a estrutura que evita o branco",dg:"fw",oq:"Quatro passos para desenhar um sistema em uma entrevista.",ps:"Não travar diante de uma pergunta aberta.",cf:"Pergunte, desenhe por alto, aprofunde uma parte e fale do que pode dar errado. O erro mais comum é desenhar sem perguntar.",ex:"1. escopo    — quantos? quais operações? que garantias?\n2. alto nível— caixas e fluxo principal\n3. detalhe   — o ponto crítico, com números\n4. fechar    — gargalos, falhas, próximo passo"},
 {t:"Estimativa de guardanapo",x:"números antes de escolher",oq:"Contas rápidas antes de escolher.",ps:"Ver se o problema é mesmo grande.",cf:"Quantos pedidos por segundo, no pico? Quanto ocupa cada registro? Por quanto tempo? Muitas vezes, uma máquina basta.",ex:"1 milhão de usuários ativos/dia\n× 10 ações = 10M/dia ≈ 115 req/s\npico 3× ≈ 350 req/s\n# isto cabe em pouquíssimas máquinas"},
 {t:"A escada de escala",x:"a mesma ordem, de novo",oq:"Uma ordem para fazer o sistema aguentar mais gente.",ps:"Saber o próximo passo e o motivo.",cf:"Máquina maior, mais máquinas, cache, cópias para leitura e, por último, dividir os dados. Diga também o que cada passo complica."},
 {t:"Consistent hashing",x:"o truque que evita remapear tudo",oq:"Um jeito de espalhar dados entre máquinas.",ps:"Entrar uma máquina nova muda só uma parte dos dados.",cf:"As máquinas e as chaves ficam em um círculo. Cada chave vai para a próxima máquina. Com a divisão simples, quase tudo mudaria de lugar."},
 {t:"Padrões transferíveis",x:"o que realmente vale decorar",oq:"As mesmas soluções aparecem em vários problemas.",ps:"Reconhecer a ideia em uma pergunta nova.",cf:"Muita leitura: cache e cópias. Muita gravação: fila e divisão. Busca por palavra: índice invertido. Não decore o desenho pronto."},
 {t:"Explicar o porquê",x:"o critério de avaliação real",oq:"Dizer por que você escolheu.",ps:"É isso que a entrevista avalia.",cf:"\"Aceito um atraso de alguns segundos aqui para o sistema continuar no ar\". Uma escolha simples bem explicada vale mais que uma complicada."}
]},
{g:"05",n:"Entendendo Algoritmos",s:"Aditya Bhargava — a base que sustenta as decisões dos outros quatro",c:"var(--green)",cs:"var(--green-soft)",items:[
 {t:"Big-O em dez segundos",x:"como o custo cresce",dg:"bigo",oq:"Como o trabalho cresce quando os dados crescem.",ps:"Achar o código que vai ficar lento.",cf:"Um laço dentro do outro é O(n²): com dez vezes mais itens, cem vezes mais trabalho. Com poucos itens, tanto faz.",ex:"O(1)      acesso a índice, tabela hash\nO(log n)  busca binária\nO(n)      varrer uma vez\nO(n log n) ordenação eficiente\nO(n²)     laço dentro de laço\nO(2^n)    força bruta em subconjuntos"},
 {t:"Busca binária",x:"o poder de cortar pela metade",oq:"Olhar o meio e descartar metade a cada passo.",ps:"Achar um item entre um milhão em cerca de vinte passos.",cf:"A lista precisa estar em ordem. Se não estiver, a resposta vem errada, sem aviso."},
 {t:"Ordenação: seleção, quick e merge",x:"os clássicos e o que o mundo usa",oq:"Os jeitos conhecidos de pôr uma lista em ordem.",ps:"Entender o que o sort() faz por você.",cf:"O mais simples é lento em listas grandes. Quicksort e mergesort dividem a lista. No Java, use o que já vem pronto.",ex:"Collections.sort(lista)      // Timsort, estável\nArrays.sort(int[])           // dual-pivot quicksort\nlista.sort(Comparator.comparing(Pedido::data))"},
 {t:"Tabela hash",x:"O(1) e a letra miúda",oq:"Achar um valor direto pela chave.",ps:"É como o HashMap funciona.",cf:"A chave vira uma posição. Em Java, equals e hashCode precisam combinar. Não mude a chave depois de guardar, ou você não acha mais."},
 {t:"Grafos: BFS e Dijkstra",x:"caminho mais curto",oq:"Pontos ligados entre si, como um mapa de ruas.",ps:"Achar o caminho mais curto.",cf:"BFS acha o caminho com menos paradas. Dijkstra acha o de menor custo. Marque por onde já passou, para não ficar dando voltas."},
 {t:"Guloso e programação dinâmica",x:"quando o ótimo local basta",oq:"Dois jeitos de procurar uma boa solução.",ps:"Saber quando uma resposta boa já basta.",cf:"O guloso pega o melhor passo de cada vez: é rápido, mas pode errar. A programação dinâmica guarda as contas já feitas e acha a melhor."}
]},
{g:"06",n:"Clean Architecture",s:"Robert C. Martin — a regra de negócio no centro e o teste que prova a diferença",c:"var(--cyan)",cs:"var(--arc-soft)",items:[
 {t:"A regra da dependência",x:"tudo aponta para dentro",oq:"A regra de negócio não conhece o banco nem o framework.",ps:"Trocar um deles sem mexer na regra.",cf:"A regra diz do que precisa, por uma interface. O lado de fora implementa. Se o domínio importa o Spring, a separação não existe."},
 {t:"Casos de uso e portas",x:"o domínio sem framework",oq:"Cada ação do usuário é uma classe com nome de negócio.",ps:"A mesma ação serve para a tela, para a fila e para uma tarefa agendada.",cf:"FecharPedido recebe os dados e usa interfaces. O objeto da API não entra ali."},
 {t:"O teste de fogo",x:"e quando não vale a pena",oq:"Testar a regra sem Spring, sem banco e sem rede.",ps:"Provar que ela está mesmo separada.",cf:"O teste roda em milissegundos com objetos falsos. Em um cadastro simples, essa separação não compensa."}
]},
{g:"07",n:"Projetando sistemas de machine learning",s:"Chip Huyen — o modelo é a menor parte do sistema de ML",c:"var(--orange)",cs:"var(--orange-soft, var(--arc-soft))",items:[
 {t:"ML em produção",x:"o modelo é a menor parte",oq:"Um sistema com aprendizado de máquina é bem mais que o modelo.",ps:"Pôr o esforço onde o resultado aparece.",cf:"Os dados, a API e o acompanhamento dão mais trabalho. Olhe o resultado para o negócio, e não só a nota do modelo."},
 {t:"Dados e features",x:"onde se ganha ou perde",oq:"Os dados que ensinam o modelo.",ps:"Um dado ruim estraga qualquer modelo.",cf:"Pergunte de cada informação: eu já saberia disso na hora de prever? Se os dados têm datas, teste com os mais novos."},
 {t:"Deploy e mudança nos dados",x:"o modelo envelhece",oq:"O modelo piora com o tempo, porque o mundo muda.",ps:"Perceber antes do prejuízo.",cf:"Acompanhe o que entra, o que sai e o acerto. Teste a versão nova com poucas pessoas primeiro."}
]},
{g:"08",n:"Engenharia de IA",s:"Chip Huyen — aplicações sobre modelos de fundação, com avaliação no centro",c:"var(--purple)",cs:"var(--arc-soft)",items:[
 {t:"Adaptar, não treinar",x:"o novo stack",oq:"Usar um modelo pronto e adaptar.",ps:"Hoje, quase ninguém precisa treinar do zero.",cf:"Você ajusta as instruções, traz documentos ou dá ferramentas. Uma demonstração que funciona ainda está longe de um produto."},
 {t:"Avaliação",x:"o gargalo",oq:"Medir se as respostas estão boas.",ps:"Mudar algo e saber se melhorou.",cf:"Junte perguntas reais com as respostas esperadas. Outra IA pode ajudar a dar nota, mas confira parte delas."},
 {t:"A escada e a inferência",x:"pela causa do erro",oq:"Escolher o ajuste pela causa do erro.",ps:"Não usar o jeito caro no problema errado.",cf:"Falta informação? Traga documentos. O jeito de responder está errado? Melhore as instruções e, por último, treine."}
]},
{g:"09",n:"Construindo aplicações com agentes de IA",s:"Michael Albada — projetar, orquestrar, medir e proteger agentes",c:"var(--teal, var(--cyan))",cs:"var(--arc-soft)",items:[
 {t:"Projetar agentes",x:"um antes de vários",oq:"Um agente é um modelo que usa ferramentas para cumprir uma tarefa.",ps:"Não criar algo caro e difícil de entender.",cf:"Comece com um só. Cada agente a mais precisa combinar com os outros."},
 {t:"Ferramentas e orquestração",x:"como o trabalho é feito",oq:"As ferramentas do agente e a ordem em que ele trabalha.",ps:"Ele escolhe melhor quando elas são claras.",cf:"Faça ferramentas pequenas, com um bom nome e uma explicação. Em tarefa curta, ele decide a cada passo. Em tarefa longa, planeja antes."},
 {t:"Agentes em produção",x:"medir e proteger",oq:"Acompanhar e limitar um agente em uso.",ps:"Um texto malicioso não pode virar uma ação.",cf:"Registre cada ferramenta usada. Dê só as permissões necessárias. Pagar ou apagar precisa da confirmação de uma pessoa."}
]},
{g:"10",n:"Ler de verdade",s:"como transformar leitura em decisão — e as próximas da fila",c:"var(--java)",cs:"var(--java-soft)",items:[
 {t:"O método dos três passes",x:"não leia do começo ao fim",oq:"Ler um livro técnico em três voltas.",ps:"Lendo do começo ao fim, é fácil parar no meio.",cf:"Primeiro, o índice e as introduções. Depois, só os capítulos que respondem a uma dúvida sua. Por fim, os que você vai usar."},
 {t:"Uma decisão por capítulo",x:"a prova de que leu",oq:"Escrever o que você faria diferente depois de cada capítulo.",ps:"Concordar não é o mesmo que aprender.",cf:"Se nada mudou em cinco capítulos, talvez não seja a hora desse livro. Marcar frases sem escrever nada ajuda pouco."},
 {t:"Cruzar os autores",x:"onde eles discordam",oq:"Comparar o que cada autor diz.",ps:"Onde eles discordam há uma escolha de verdade.",cf:"Um parte do negócio, outro, do tamanho do sistema. Pergunte que problema cada um queria resolver."},
  {t:"As próximas da fila",x:"onde acrescentar",oq:"Os próximos livros da estante.",ps:"Saber o que ler depois.",cf:"Designing Data-Intensive Applications, sobre dados. Release It!, sobre falhas. Effective Java, sobre a linguagem.",ex:"# quando terminar um livro:\n# 1. novo marco na trilha (6-8 nós)\n# 2. nova parte no conteúdo\n# 3. um tópico em \"onde discordam\"\n# NÃO crie um HTML novo por livro",star:true}
]},
{g:"11",n:"Como aprender de verdade",s:"o ciclo permanente, os canais em português e como pesquisar e praticar",c:"var(--gold)",cs:"var(--gold-s)",items:[
 {t:"O ciclo de aprendizado",x:"ler, ver, documentação, laboratório e nota de síntese",oq:"Uma sequência para estudar cada assunto.",ps:"Só ler faz esquecer.",cf:"Leia, veja uma aula, confira na documentação, faça funcionar e escreva com suas palavras.",ex:"# o ciclo de estudo ativo\n1. ler o conceito fundamental\n2. vídeo de demonstração prática\n3. documentação oficial / artigo original\n4. laboratório em código isolado\n5. nota de síntese com trade-offs"},
 {t:"Canais e cursos em português",x:"curadoria técnica com autoridade comprovada",oq:"Pessoas que ensinam arquitetura em português.",ps:"Ver as ideias dos livros aplicadas aqui.",cf:"Wesley Willians (Full Cycle), Rodrigo Branas e Alexandre Aquiles. Prefira quem também fala dos custos e do que deu errado."},
 {t:"Como pesquisar e o que praticar",x:"buscas por trade-offs e projetos com falhas reais",oq:"Como pesquisar e o que construir.",ps:"Aprender também com o que falha.",cf:"Pesquise o nome da ideia junto com \"trade-offs\" ou \"post-mortem\". Construa um sistema pequeno, bem dividido por dentro, e desligue uma parte para ver o que acontece.",ex:"# termos de pesquisa recomendados:\n\"bounded context integration failure modes\"\n\"distributed sagas compensating transactions\"\n\"modular monolith vs microservices post-mortem\""}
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
var KEYT="biblioteca-completo-CL-trilha-v1";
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
var KEYM="biblioteca-completo-CL-conteudo-v1";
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
 var RK="biblioteca-completo-CL-rev-v1";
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


/* ---------- bloco 2 de 2 ---------- */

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
