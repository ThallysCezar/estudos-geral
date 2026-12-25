/* Extraido de trilhas/docker-kubernetes.html para tirar o JS do caminho critico de renderizacao.
 * Carregado com <script defer>: roda depois do HTML ser analisado, na mesma
 * ordem em que os blocos apareciam no documento.
 * Gerado por scripts/extrai-js-inline.mjs. Edite o HTML de origem, nao aqui. */

/* ---------- bloco 1 de 4 ---------- */

function W(h,inner){return '<figure class="dg"><svg viewBox="0 0 340 '+h+'" xmlns="http://www.w3.org/2000/svg">'+inner+'</svg></figure>';}
var DG={
 cvm:W(114,'<rect x="6" y="16" width="150" height="92" rx="9" class="bx"/><text x="81" y="30" class="bs">Máquinas virtuais</text><rect x="16" y="38" width="60" height="42" rx="5" class="sf"/><text x="46" y="54" class="bs">App A</text><text x="46" y="66" class="bs">SO convidado</text><rect x="86" y="38" width="60" height="42" rx="5" class="sf"/><text x="116" y="54" class="bs">App B</text><text x="116" y="66" class="bs">SO convidado</text><text x="81" y="94" class="bs">hypervisor + SO + hardware</text><rect x="184" y="16" width="150" height="92" rx="9" class="sf"/><text x="259" y="30" class="bs">Containers</text><rect x="192" y="38" width="44" height="30" rx="5" class="bx"/><text x="214" y="56" class="bs">App A</text><rect x="240" y="38" width="44" height="30" rx="5" class="bx"/><text x="262" y="56" class="bs">App B</text><rect x="288" y="38" width="40" height="30" rx="5" class="bx"/><text x="308" y="56" class="bs">App C</text><text x="259" y="82" class="bs">compartilham o kernel do SO</text><text x="259" y="96" class="bs">sem SO convidado = leve e rápido</text>'),
 layers:W(110,'<rect x="88" y="14" width="164" height="18" rx="4" class="bx"/><text x="170" y="27" class="bs">CMD / código da sua app</text><rect x="88" y="34" width="164" height="18" rx="4" class="bx"/><text x="170" y="47" class="bs">COPY dependências</text><rect x="88" y="54" width="164" height="18" rx="4" class="sf"/><text x="170" y="67" class="bs">RUN instala pacotes</text><rect x="88" y="74" width="164" height="18" rx="4" class="sf"/><text x="170" y="87" class="bs">FROM imagem base</text><text x="170" y="106" class="bs">cada instrução vira uma camada cacheável (base embaixo)</text>'),
 k8sarch:W(120,'<rect x="6" y="16" width="150" height="92" rx="9" class="sf"/><text x="81" y="30" class="bs">Control plane</text><rect x="14" y="36" width="66" height="20" rx="4" class="bx"/><text x="47" y="49" class="bs">api-server</text><rect x="86" y="36" width="62" height="20" rx="4" class="bx"/><text x="117" y="49" class="bs">etcd</text><rect x="14" y="60" width="66" height="20" rx="4" class="bx"/><text x="47" y="73" class="bs">scheduler</text><rect x="86" y="60" width="62" height="20" rx="4" class="bx"/><text x="117" y="73" class="bs">controllers</text><text x="81" y="98" class="bs">decide o estado desejado</text><path d="M156,62 L184,62" class="ln"/><path d="M184,62 L178,59 L178,65 Z" class="hd"/><rect x="186" y="16" width="148" height="92" rx="9" class="sf"/><text x="260" y="30" class="bs">Worker nodes</text><rect x="194" y="36" width="64" height="24" rx="5" class="bx"/><text x="226" y="51" class="bs">kubelet</text><rect x="262" y="36" width="64" height="24" rx="5" class="bx"/><text x="294" y="51" class="bs">kube-proxy</text><rect x="210" y="66" width="104" height="30" rx="6" class="bx"/><text x="262" y="80" class="bs">Pods (containers)</text><text x="262" y="92" class="bs">onde sua app roda</text>'),
 svc:W(106,'<rect x="8" y="40" width="66" height="28" rx="7" class="sf"/><text x="41" y="58" class="bs">cliente</text><path d="M74,54 L94,54" class="ln"/><path d="M94,54 L88,51 L88,57 Z" class="hd"/><rect x="96" y="36" width="80" height="36" rx="8" class="sf"/><text x="136" y="52" class="bt">Service</text><text x="136" y="65" class="bs">IP fixo + DNS</text><path d="M176,44 L210,26" class="ln"/><path d="M176,54 L210,54" class="ln"/><path d="M176,64 L210,82" class="ln"/><rect x="212" y="16" width="70" height="22" rx="5" class="bx"/><text x="247" y="31" class="bs">Pod</text><rect x="212" y="43" width="70" height="22" rx="5" class="bx"/><text x="247" y="58" class="bs">Pod</text><rect x="212" y="70" width="70" height="22" rx="5" class="bx"/><text x="247" y="85" class="bs">Pod</text><text x="170" y="101" class="bs">o Service acha os Pods por label e balanceia (Pods vão e voltam)</text>'),
 rollout:W(98,'<text x="55" y="18" class="bs">v1 rodando</text><rect x="12" y="24" width="26" height="20" rx="4" class="sf"/><rect x="42" y="24" width="26" height="20" rx="4" class="sf"/><rect x="72" y="24" width="26" height="20" rx="4" class="sf"/><path d="M104,36 L128,36" class="ln"/><path d="M128,36 L122,33 L122,39 Z" class="hd"/><text x="182" y="18" class="bs">troca 1 a 1</text><rect x="140" y="24" width="26" height="20" rx="4" class="sf"/><rect x="170" y="24" width="26" height="20" rx="4" class="bx" style="stroke:var(--green)"/><rect x="200" y="24" width="26" height="20" rx="4" class="sf"/><path d="M232,36 L256,36" class="ln"/><path d="M256,36 L250,33 L250,39 Z" class="hd"/><text x="298" y="18" class="bs">v2</text><rect x="268" y="24" width="26" height="20" rx="4" class="bx" style="stroke:var(--green)"/><rect x="298" y="24" width="26" height="20" rx="4" class="bx" style="stroke:var(--green)"/><text x="170" y="64" class="bs">substitui um Pod por vez: nunca fica fora do ar</text><text x="170" y="80" class="bs">deu ruim? o rollback volta para a v1</text>')
};

var T=[
{g:"01",n:"Por que containers",s:"o problema que Docker resolve",c:"var(--teal)",cs:"var(--teal-soft)",items:[
 {t:"Container vs VM",x:"a diferença",oq:"Um container leva a aplicação com tudo de que ela precisa e usa o sistema da máquina onde roda. Uma máquina virtual leva um sistema operacional inteiro.",ps:"Rodar várias aplicações na mesma máquina, cada uma no seu canto.",cf:"Sem outro sistema para ligar, o container abre em segundos e ocupa menos espaço. Em troca, a separação é menor que a de uma máquina virtual.",ex:"# VM: liga um SO completo (GBs, minutos)\n# Container: processo isolado (MBs, segundos)\ndocker run hello-world",dg:"cvm"},
 {t:"Imagem vs container",x:"molde e instância",oq:"A imagem é o pacote pronto, que não muda. O container é esse pacote em funcionamento.",ps:"Você monta uma vez e liga quantas cópias quiser.",cf:"Cada container pode gravar arquivos por cima da imagem, mas eles somem quando ele é apagado. O que precisa ficar vai para um volume.",ex:"docker pull nginx        # baixa a imagem\ndocker run nginx          # cria um container\ndocker run nginx          # outro container, mesma imagem"},
 {t:"Namespaces & cgroups",x:"o isolamento por baixo",oq:"Dois recursos do Linux: um limita o que o programa enxerga, e o outro, quanto ele pode gastar.",ps:"Entender que o container é um programa comum da máquina, só que cercado.",cf:"Os namespaces escondem os outros programas, a rede e os arquivos. Os cgroups limitam memória e processador. No Windows e no Mac, o Docker usa uma máquina virtual Linux por baixo.",ex:"# um container é um processo do host, isolado:\nps aux | grep nginx     # aparece no host também"},
 {t:"Container runtime",x:"quem roda de fato",oq:"O programa que de fato liga os containers.",ps:"Entender por que o Kubernetes roda suas imagens sem ter o Docker.",cf:"O Docker recebe o seu comando e passa o trabalho ao containerd. O Kubernetes costuma falar com o containerd direto. A imagem é a mesma nos dois.",ex:"# docker é a camada amigável;\n# containerd/runc executam o container\ndocker info | grep -i runtime"}
]},
{g:"02",n:"Docker: o básico",s:"rodar, ver e gerenciar containers",c:"var(--blue)",cs:"var(--blue-soft)",items:[
 {t:"docker run",x:"o comando central",oq:"Cria e liga um container.",ps:"Ter um banco ou uma fila na sua máquina sem instalar nada.",cf:"Se a imagem não está aí, ele baixa. As opções mais usadas: -d deixa rodando ao fundo, -p abre uma porta, -e passa uma configuração e -v guarda os dados.",ex:"docker run -d --name web -p 8080:80 nginx\n# -d: ao fundo | --name: nome | -p host:container"},
 {t:"Portas (-p)",x:"acessar de fora",oq:"Liga uma porta da sua máquina a uma porta do container.",ps:"Abrir no navegador o que roda lá dentro.",cf:"Em -p 8080:80, o primeiro número é o da sua máquina e o segundo, o do container. Sem isso, só outros containers da mesma rede chegam nele.",ex:"docker run -p 8080:8080 minha-api\n# abre http://localhost:8080"},
 {t:"ps, logs, exec",x:"inspecionar",oq:"Três comandos para ver o que está acontecendo.",ps:"Achar o problema sem parar nada.",cf:"O docker ps mostra o que está ligado, e com -a também o que parou. O docker logs mostra o que ele escreveu. O docker exec -it abre um terminal lá dentro.",ex:"docker ps -a\ndocker logs -f web\ndocker exec -it web sh   # shell dentro do container"},
 {t:"stop, rm & prune",x:"limpar",oq:"Desligar, apagar e fazer faxina.",ps:"Containers e imagens antigas enchem o disco.",cf:"O stop desliga, e o rm apaga. O docker system prune remove o que não está em uso, então leia a lista antes de confirmar.",ex:"docker stop web && docker rm web\ndocker system prune -a   # cuidado: containers parados e imagens sem uso"},
 {t:"CLI & daemon",x:"como o Docker é feito",oq:"O comando docker só envia pedidos. Quem trabalha é um serviço que fica ligado, o daemon.",ps:"Entender o erro \"cannot connect to the Docker daemon\".",cf:"Esse erro quer dizer que o serviço está desligado ou que você não tem permissão. E é por isso que fechar o terminal não desliga os containers.",ex:"# se der 'cannot connect to the Docker daemon':\n# o serviço dockerd não está rodando\nsystemctl status docker"}
]},
{g:"03",n:"Imagens & Dockerfile",s:"empacotar sua própria aplicação",c:"var(--purple)",cs:"var(--purple-soft)",items:[
 {t:"Imagem em camadas",x:"como é construída",oq:"A imagem é feita de camadas, uma sobre a outra.",ps:"Explica por que uma montagem demora 5 segundos e outra, 5 minutos.",cf:"Cada RUN ou COPY cria uma camada. Se uma muda, todas as de cima são refeitas. Por isso, o que muda pouco vai primeiro.",ex:"# RUN, COPY e ADD = uma camada cada\n# camadas iguais são cacheadas e compartilhadas",dg:"layers"},
 {t:"Dockerfile",x:"a receita",oq:"Um arquivo de texto com os passos para montar a imagem.",ps:"Qualquer pessoa monta a mesma imagem.",cf:"O FROM diz de onde partir, o COPY traz arquivos, o RUN executa algo durante a montagem, e o ENTRYPOINT diz o que ligar no fim.",ex:"FROM eclipse-temurin:21-jre\nWORKDIR /app\nCOPY target/app.jar app.jar\nEXPOSE 8080\nCMD [\"java\", \"-jar\", \"app.jar\"]"},
 {t:"build & tag",x:"gerar a imagem",oq:"Monta a imagem e dá um nome e uma versão a ela.",ps:"Saber qual versão está rodando.",cf:"Em docker build -t loja:1.4 ., o ponto no fim é a pasta enviada para a montagem. Dê sempre um número, em vez de deixar latest.",ex:"docker build -t minha-api:1.0 .\ndocker images | grep minha-api"},
 {t:"Cache de camadas",x:"build rápido",oq:"O Docker guarda as camadas que não mudaram.",ps:"Montar em segundos quando só o código mudou.",cf:"Copie primeiro o pom.xml e baixe as bibliotecas. Só depois copie o código. Assim, mudar uma linha não baixa tudo de novo.",ex:"COPY pom.xml .\nRUN mvn dependency:go-offline   # cacheia libs\nCOPY src ./src                   # muda toda hora\nRUN mvn package"},
 {t:".dockerignore",x:"contexto enxuto",oq:"A lista do que não entra na montagem.",ps:"Imagem menor e nenhuma senha dentro dela por acidente.",cf:"Coloque ali .git, target, node_modules e .env.",ex:"# .dockerignore\n.git\ntarget\n.env\n*.md"},
 {t:"Multi-stage build",x:"imagem final magra",oq:"Uma etapa compila, e a outra leva só o resultado.",ps:"A imagem final não carrega o Maven nem o código-fonte.",cf:"O Dockerfile tem dois FROM. O segundo parte de uma imagem só com o Java para rodar e copia o jar com COPY --from.",ex:"FROM maven:3-eclipse-temurin-21 AS build\nWORKDIR /app\nCOPY . .\nRUN mvn -q package\n\nFROM eclipse-temurin:21-jre\nCOPY --from=build /app/target/app.jar app.jar\nCMD [\"java\",\"-jar\",\"app.jar\"]"},
 {t:"ENTRYPOINT vs CMD",x:"o que executa",oq:"O ENTRYPOINT é o programa. O CMD são as opções dele.",ps:"Trocar as opções ao ligar, sem mexer na imagem.",cf:"Escreva em forma de lista, [\"java\", \"-jar\", \"app.jar\"]. Assim, o programa recebe o aviso de desligar e termina direito.",ex:"ENTRYPOINT [\"java\",\"-jar\",\"app.jar\"]\nCMD [\"--spring.profiles.active=prod\"]"},
 {t:"Imagem enxuta & segura",x:"produção",oq:"Uma imagem com pouca coisa dentro e sem usuário administrador.",ps:"Baixa mais rápido e tem menos o que atacar.",cf:"Parta de uma imagem pequena, fixe a versão e use USER para não rodar como root. Passe um verificador de falhas conhecidas.",ex:"FROM eclipse-temurin:21-jre-alpine\nRUN adduser -D app\nUSER app\n# docker scout / trivy para escanear CVEs"}
]},
{g:"04",n:"Dados & rede",s:"persistir dados e ligar containers",c:"var(--green)",cs:"var(--green-soft)",items:[
 {t:"Volumes vs bind mount",x:"guardar dados",oq:"Dois jeitos de guardar arquivos fora do container.",ps:"Os dados continuam depois que ele é apagado.",cf:"O volume é cuidado pelo Docker e serve para bancos. O bind mount usa uma pasta sua, bom para editar o código e ver a mudança.",ex:"docker run -v dados:/var/lib/postgresql/data postgres  # volume\ndocker run -v $(pwd):/app node    # bind mount (dev)"},
 {t:"Persistência de dados",x:"não perder nada",oq:"O que o container grava dentro dele se perde quando ele é recriado.",ps:"Evita perder o banco ao trocar de versão.",cf:"Descubra em que pasta o programa grava e coloque um volume nela. Volume não é cópia de segurança, então faça uma também.",ex:"docker volume create pg\ndocker run -d -v pg:/var/lib/postgresql/data postgres\n# recriar o container não apaga o banco"},
 {t:"Redes do Docker",x:"containers se falando",oq:"Uma rede só dos containers.",ps:"A API acha o banco pelo nome.",cf:"Crie uma rede e ligue os dois nela. A API usa db:5432, sem saber o endereço. Na rede padrão, os nomes não funcionam.",ex:"docker network create app-net\ndocker run -d --name db --network app-net postgres\ndocker run --network app-net minha-api  # conecta em 'db'"},
 {t:"Variáveis de ambiente",x:"configurar",oq:"Configurações passadas na hora de ligar.",ps:"A mesma imagem serve para teste e produção.",cf:"O Spring lê SPRING_DATASOURCE_URL como se fosse spring.datasource.url. Assim, só o valor muda de um ambiente para outro.",ex:"docker run -e SPRING_PROFILES_ACTIVE=prod \\\n           -e SPRING_DATASOURCE_URL=jdbc:postgresql://db/app \\\n           minha-api"},
 {t:"Segredos no Docker",x:"o que NÃO fazer",oq:"Senhas não entram na imagem.",ps:"Quem baixa a imagem consegue ler tudo o que há nela.",cf:"Nem apagar em um passo seguinte resolve, porque a camada antiga continua lá. Passe a senha ao ligar e deixe o arquivo .env fora do Git.",ex:"docker run --env-file .env minha-api   # .env fora do Git\n# nunca: ENV DB_PASSWORD=123 no Dockerfile"}
]},
{g:"05",n:"Docker Compose",s:"vários containers como um só arquivo",c:"var(--orange)",cs:"var(--orange-soft)",items:[
 {t:"O que o Compose resolve",x:"orquestração local",oq:"Um arquivo que descreve vários containers juntos.",ps:"Ligar a API, o banco e a fila com um comando.",cf:"O docker compose up cria tudo, com uma rede só deles. Funciona em uma máquina, ótimo para desenvolver e testar.",ex:"docker compose up -d   # sobe app + banco + rede + volumes\ndocker compose down    # derruba tudo"},
 {t:"docker-compose.yml",x:"o arquivo",oq:"O arquivo que o Compose lê.",ps:"Quem baixa o projeto liga o mesmo ambiente.",cf:"Cada serviço tem a imagem, as portas, as configurações e os volumes. O nome do serviço é o endereço dele na rede.",ex:"services:\n  api:\n    build: .\n    ports: [\"8080:8080\"]\n    environment:\n      SPRING_DATASOURCE_URL: jdbc:postgresql://db/app\n    depends_on: [db]\n  db:\n    image: postgres:16\n    volumes: [\"pg:/var/lib/postgresql/data\"]\nvolumes:\n  pg:"},
 {t:"depends_on & ordem",x:"subir na ordem",oq:"Diz qual serviço liga primeiro.",ps:"O banco começa antes da API.",cf:"Começar não é estar pronto. Ponha um healthcheck no banco e use condition: service_healthy. Mesmo assim, a API deve tentar de novo.",ex:"depends_on:\n  db:\n    condition: service_healthy"},
 {t:"Compose no dev",x:"o uso mais comum",oq:"O ambiente do projeto inteiro na sua máquina.",ps:"Uma pessoa nova começa a trabalhar no mesmo dia.",cf:"O docker compose logs -f mostra as mensagens de todos. Com profiles, você liga algumas ferramentas só quando precisa.",ex:"docker compose logs -f api\ndocker compose up --build   # rebuild ao mudar Dockerfile"}
]},
{g:"06",n:"Registry & imagem em produção",s:"publicar e endurecer a imagem",c:"var(--pink)",cs:"var(--pink-soft)",items:[
 {t:"Registry",x:"onde a imagem mora",oq:"O lugar de onde as imagens são baixadas, como o Docker Hub.",ps:"O servidor recebe a mesma imagem que você testou.",cf:"Você envia com push, e o servidor baixa com pull. Empresas usam um privado, com login.",ex:"docker login myorg.azurecr.io\ndocker tag minha-api:1.0 myorg.azurecr.io/minha-api:1.0\ndocker push myorg.azurecr.io/minha-api:1.0"},
 {t:"Tags & versionamento",x:"evite latest",oq:"O nome da versão, depois dos dois pontos.",ps:"Saber o que está no ar e conseguir voltar.",cf:"O latest muda de conteúdo sem avisar. Use o número da versão ou o código do commit.",ex:"docker build -t minha-api:1.4.2 .\n# ou a SHA do commit:\ndocker build -t minha-api:$(git rev-parse --short HEAD) ."},
 {t:"Healthcheck",x:"a imagem se reporta",oq:"Um comando que confere se a aplicação responde.",ps:"Ligada não quer dizer funcionando.",cf:"O Docker roda o comando de tempos em tempos e marca saudável ou não. O Kubernetes não usa isso, porque tem as próprias verificações.",ex:"HEALTHCHECK --interval=30s CMD \\\n  curl -f http://localhost:8080/actuator/health || exit 1"},
 {t:"Imagem do seu Spring Boot",x:"juntando tudo",oq:"A sua API Java pronta para rodar em qualquer lugar.",ps:"É essa imagem que o Kubernetes vai ligar.",cf:"Uma etapa compila com o Maven, e a outra leva o jar para uma imagem só com o Java. O comando spring-boot:build-image faz isso sem Dockerfile.",ex:"# alternativa sem Dockerfile:\nmvn spring-boot:build-image -Dimage.name=minha-api:1.0\ndocker push myorg.azurecr.io/minha-api:1.0"}
]},
{g:"07",n:"Por que Kubernetes",s:"o salto do Compose para o cluster",c:"var(--red)",cs:"var(--red-soft)",items:[
 {t:"O que o Compose não resolve",x:"o limite",oq:"O Compose cuida de uma máquina só.",ps:"Saber a hora de procurar outra ferramenta.",cf:"Se ela cair, tudo cai junto. Ele também não divide as cópias entre máquinas. Para um sistema pequeno, uma máquina com Compose pode bastar.",ex:"# Compose: 1 host, você cuida na mão\n# Kubernetes: N hosts, o cluster cuida sozinho"},
 {t:"Orquestração",x:"o que o K8s faz",oq:"O Kubernetes cuida de containers em várias máquinas.",ps:"Se uma cópia ou uma máquina cai, ele liga outra.",cf:"Você pede três cópias. Ele escolhe onde cada uma roda e confere o tempo todo se continuam três.",ex:"# você diz 'quero 3 réplicas'\n# um Pod morre -> o K8s sobe outro sozinho"},
 {t:"Estado desejado (declarativo)",x:"o modelo mental",oq:"Você diz o que quer, não como fazer.",ps:"O mesmo arquivo dá o mesmo resultado, e fica guardado no Git.",cf:"O Kubernetes compara o que existe com o que você pediu e corrige a diferença. Aplicar o arquivo duas vezes não duplica nada.",ex:"kubectl apply -f deployment.yaml   # declara o desejado\n# o cluster reconcilia sozinho, sempre"},
 {t:"kubectl & manifests",x:"como você fala",oq:"O kubectl é o comando para falar com o cluster. Os manifests são os arquivos YAML com os pedidos.",ps:"Criar, ver e investigar o que roda lá.",cf:"O apply envia o arquivo, o get lista, o describe conta os detalhes e o logs mostra as mensagens.",ex:"kubectl apply -f app.yaml\nkubectl get pods\nkubectl describe pod meu-pod"},
 {t:"Cluster local (kind/minikube)",x:"praticar de graça",oq:"Um Kubernetes na sua máquina.",ps:"Treinar sem pagar nuvem.",cf:"O kind usa containers do Docker. O minikube pode usar também uma máquina virtual. O kubectl funciona igual nos dois.",ex:"kind create cluster\nkubectl get nodes\nkubectl config current-context"}
]},
{g:"08",n:"Arquitetura do cluster",s:"quem é quem dentro do Kubernetes",c:"var(--teal)",cs:"var(--teal-soft)",items:[
 {t:"Control plane & nodes",x:"o mapa",oq:"Uma parte decide, e a outra executa.",ps:"Saber onde procurar quando algo falha.",cf:"O control plane recebe os pedidos e escolhe onde rodar. Os nodes são as máquinas que ligam os containers.",ex:"kubectl get nodes\nkubectl get pods -n kube-system",dg:"k8sarch"},
 {t:"api-server",x:"a porta de entrada",oq:"A porta por onde passam todos os pedidos.",ps:"Conferir quem é você e se pode fazer aquilo.",cf:"O kubectl e as outras partes do cluster só conversam por ele. É o único que grava no banco interno.",ex:"# todo comando kubectl vira uma chamada ao api-server\nkubectl get pods -v=6   # mostra as chamadas HTTP"},
 {t:"etcd",x:"a memória",oq:"O banco interno, com tudo o que você pediu.",ps:"Se ele se perde, o cluster esquece o que deveria rodar.",cf:"Só o api-server fala com ele. Em nuvem, o provedor cuida disso. Se o cluster é seu, faça cópias.",ex:"# backup do etcd = backup do cluster\n# nunca se fala com o etcd direto na prática"},
 {t:"scheduler",x:"onde cada Pod roda",oq:"Escolhe em qual máquina cada Pod vai rodar.",ps:"Não colocar tudo na mesma máquina.",cf:"Ele olha quanta memória e processador o Pod pediu e quem tem espaço. Se ninguém tem, o Pod fica em Pending.",ex:"# Pod 'Pending' geralmente = scheduler não achou node\nkubectl describe pod x   # ver o motivo em Events"},
 {t:"controller-manager",x:"quem reconcilia",oq:"Confere o tempo todo se a realidade bate com o pedido.",ps:"É por isso que um Pod apagado volta.",cf:"Cada tipo de objeto tem um responsável. O dos Deployments vê que faltam cópias e manda criar.",ex:"# você deleta um Pod de um Deployment...\nkubectl delete pod meu-pod\n# ...e o controller cria outro, com outro nome"},
 {t:"kubelet & kube-proxy",x:"o agente do node",oq:"O kubelet liga os containers em cada máquina. O kube-proxy cuida do caminho da rede.",ps:"São eles que fazem a decisão virar algo rodando.",cf:"O kubelet recebe a lista de Pods da máquina dele, liga cada um e avisa como estão.",ex:"kubectl get nodes -o wide\n# kubelet reporta a saúde de cada node ao api-server"}
]},
{g:"09",n:"Objetos de carga",s:"Pod, Deployment e amigos",c:"var(--blue)",cs:"var(--blue-soft)",items:[
 {t:"Pod",x:"a menor unidade",oq:"A menor peça do Kubernetes: um ou mais containers que andam juntos.",ps:"É onde a sua aplicação roda.",cf:"Quando um Pod morre, outro nasce com endereço novo. Por isso, você quase nunca cria um direto. Use um Deployment.",ex:"apiVersion: v1\nkind: Pod\nmetadata:\n  name: api\nspec:\n  containers:\n  - name: api\n    image: minha-api:1.0\n    ports:\n    - containerPort: 8080"},
 {t:"Labels & selectors",x:"a cola do K8s",oq:"Etiquetas nos objetos, como app=api.",ps:"É assim que um objeto acha o outro.",cf:"O Service manda as requisições para todo Pod com a etiqueta que ele procura. Uma letra errada, e ele não acha nenhum.",ex:"metadata:\n  labels:\n    app: api\n---\n# no Service:\nselector:\n  app: api"},
 {t:"ReplicaSet",x:"mantém N cópias",oq:"Mantém um número certo de cópias iguais.",ps:"Se uma cai, outra entra no lugar.",cf:"Você não cria um diretamente. O Deployment faz isso, um para cada versão.",ex:"# você define replicas: 3\n# o ReplicaSet mantém 3 Pods vivos sempre"},
 {t:"Deployment",x:"o que você usa de verdade",oq:"O objeto que você usa no dia a dia para rodar uma API.",ps:"Ter cópias, trocar de versão e voltar atrás.",cf:"Você muda a imagem no arquivo, e ele troca os Pods aos poucos. As versões anteriores ficam guardadas.",ex:"apiVersion: apps/v1\nkind: Deployment\nmetadata:\n  name: api\nspec:\n  replicas: 3\n  selector:\n    matchLabels:\n      app: api\n  template:\n    metadata:\n      labels:\n        app: api\n    spec:\n      containers:\n      - name: api\n        image: minha-api:1.0"},
 {t:"Namespace",x:"dividir o cluster",oq:"Divisões dentro do mesmo cluster.",ps:"Separar times ou ambientes sem misturar os nomes.",cf:"Dois objetos podem ter o mesmo nome em divisões diferentes. Sozinho, isso não bloqueia a rede entre elas.",ex:"kubectl create namespace staging\nkubectl apply -f app.yaml -n staging\nkubectl get pods -n staging"},
 {t:"kubectl apply/get/describe",x:"o loop de trabalho",oq:"A sequência que você mais repete.",ps:"Enviar, conferir e entender.",cf:"O apply envia, o get mostra a situação e o describe conta o que houve. As mensagens no fim do describe explicam a maioria dos problemas.",ex:"kubectl apply -f deployment.yaml\nkubectl get deploy,pods -l app=api\nkubectl describe deploy api"}
]},
{g:"10",n:"Rede & exposição",s:"como o tráfego chega nos Pods",c:"var(--purple)",cs:"var(--purple-soft)",items:[
 {t:"Service (ClusterIP)",x:"endereço estável",oq:"Um endereço fixo para um grupo de Pods.",ps:"Os Pods trocam de endereço, e o Service não.",cf:"Ele divide as requisições entre os Pods que estão prontos. O tipo padrão, ClusterIP, só funciona dentro do cluster.",ex:"apiVersion: v1\nkind: Service\nmetadata:\n  name: api\nspec:\n  selector:\n    app: api\n  ports:\n  - port: 80\n    targetPort: 8080",dg:"svc"},
 {t:"NodePort & LoadBalancer",x:"expor para fora",oq:"Dois jeitos de receber acesso de fora.",ps:"Deixar o mundo chegar até a sua API.",cf:"O NodePort abre uma porta alta em cada máquina. O LoadBalancer pede um balanceador à nuvem, que é pago. Para vários sites, prefira um Ingress ou a Gateway API.",ex:"spec:\n  type: LoadBalancer   # nuvem provisiona IP externo\n  selector:\n    app: api\n  ports:\n  - port: 80\n    targetPort: 8080"},
 {t:"DNS interno",x:"achar pelo nome",oq:"Cada Service ganha um nome na rede interna.",ps:"A API chama http://estoque sem saber o endereço.",cf:"Dentro da mesma divisão, basta o nome. De outra, use estoque.nome-da-divisao.",ex:"# de dentro de um Pod:\ncurl http://api            # mesmo namespace\ncurl http://api.staging    # outro namespace"},
 {t:"Ingress",x:"porta HTTP única",oq:"Regras que mandam cada endereço do site para um serviço.",ps:"Um ponto de entrada só, com HTTPS, para vários serviços.",cf:"/api vai para um, /admin vai para outro. O Ingress é só a regra. Quem executa é o controller.",ex:"apiVersion: networking.k8s.io/v1\nkind: Ingress\nmetadata:\n  name: web\nspec:\n  rules:\n  - host: api.exemplo.com\n    http:\n      paths:\n      - path: /\n        pathType: Prefix\n        backend:\n          service:\n            name: api\n            port:\n              number: 80"},
 {t:"Ingress Controller",x:"quem faz o Ingress valer",oq:"O programa que lê as regras do Ingress e encaminha as requisições.",ps:"Sem ele, a regra existe, mas nada acontece.",cf:"Você instala um, como o Traefik. O ingress-nginx, o mais usado por anos, foi aposentado em março de 2026. Em projeto novo, use outro ou a Gateway API.",ex:"# instala o controller uma vez no cluster\nhelm repo add traefik https://traefik.github.io/charts\nhelm install traefik traefik/traefik\nkubectl get ingressclass"}
]},
{g:"11",n:"Config, probes & recursos",s:"configurar e manter Pods saudáveis",c:"var(--green)",cs:"var(--green-soft)",items:[
 {t:"ConfigMap",x:"configuração",oq:"Configurações guardadas fora da imagem.",ps:"A mesma imagem serve para todos os ambientes.",cf:"Entram como variáveis ou como arquivo. Se você muda uma variável, os Pods só percebem ao reiniciar, com kubectl rollout restart.",ex:"apiVersion: v1\nkind: ConfigMap\nmetadata:\n  name: api-config\ndata:\n  SPRING_PROFILES_ACTIVE: prod"},
 {t:"Secret",x:"dados sensíveis",oq:"Como o ConfigMap, mas para senhas.",ps:"Tirar a senha do arquivo da aplicação.",cf:"O valor fica em base64, que qualquer um desfaz. Limite quem pode ler, e, se puder, guarde o original em um cofre da nuvem.",ex:"kubectl create secret generic db \\\n  --from-literal=password='s3nh@'\n# no Pod:\nenv:\n- name: DB_PASSWORD\n  valueFrom:\n    secretKeyRef:\n      name: db\n      key: password"},
 {t:"Probes: liveness/readiness",x:"saúde do Pod",oq:"Perguntas que o Kubernetes faz ao Pod: está pronto? Está travado?",ps:"Ninguém é atendido por uma cópia que ainda está abrindo.",cf:"Se a readiness falha, ele para de receber. Se a liveness falha, ele é reiniciado. Para quem demora a abrir, há a startup.",ex:"readinessProbe:\n  httpGet:\n    path: /actuator/health/readiness\n    port: 8080\nlivenessProbe:\n  httpGet:\n    path: /actuator/health/liveness\n    port: 8080"},
 {t:"Requests & limits",x:"CPU e memória",oq:"O request é o quanto o Pod reserva. O limit é o máximo que pode usar.",ps:"Uma aplicação não toma a máquina toda.",cf:"Se passa da memória, é encerrada. Se passa do processador, fica lenta. Sem request, o Kubernetes não sabe onde ela cabe.",ex:"resources:\n  requests:\n    cpu: \"250m\"\n    memory: \"512Mi\"\n  limits:\n    cpu: \"1\"\n    memory: \"1Gi\""},
 {t:"OOMKilled & QoS",x:"quando aperta",oq:"O Pod foi encerrado porque passou da memória.",ps:"Explica uma API que reinicia sem erro no log.",cf:"O describe mostra OOMKilled. Veja se o heap da JVM cabe no limite, com folga para threads e classes. Pods sem request são os primeiros a cair quando falta memória.",ex:"kubectl describe pod api | grep -i oom\n# Java: -XX:MaxRAMPercentage=75 deixa 25% para o que não é heap"}
]},
{g:"12",n:"Storage & estado",s:"dados que precisam durar",c:"var(--orange)",cs:"var(--orange-soft)",items:[
 {t:"Volumes no Pod",x:"disco do Pod",oq:"Uma pasta ligada ao Pod.",ps:"Dividir arquivos entre os containers dele.",cf:"O emptyDir dura enquanto o Pod existe. Para guardar além disso, peça um disco de verdade.",ex:"volumes:\n- name: tmp\n  emptyDir: {}\n# montado em containers via volumeMounts"},
 {t:"PersistentVolume (PV)",x:"disco de verdade",oq:"Um disco de verdade, registrado no cluster.",ps:"Os dados continuam quando o Pod é trocado.",cf:"O Pod não usa o disco direto. Ele faz um pedido, o PVC, e o Kubernetes liga os dois.",ex:"# geralmente provisionado dinamicamente\nkubectl get pv"},
 {t:"PVC & StorageClass",x:"pedir disco",oq:"O PVC é o pedido de disco. A StorageClass diz que tipo de disco criar.",ps:"Você pede 10 GB, e a nuvem cria sozinha.",cf:"O Pod usa o PVC como pasta. Veja o que acontece com o disco quando você apaga o PVC, porque em muitos casos ele vai junto.",ex:"apiVersion: v1\nkind: PersistentVolumeClaim\nmetadata:\n  name: dados\nspec:\n  accessModes: [ReadWriteOnce]\n  resources:\n    requests:\n      storage: 10Gi"},
 {t:"StatefulSet",x:"Pods com identidade",oq:"Como o Deployment, mas cada cópia tem nome e disco próprios.",ps:"Bancos e filas, em que as cópias não são iguais.",cf:"Os Pods se chamam banco-0, banco-1, e voltam com o mesmo nome e o mesmo disco.",ex:"apiVersion: apps/v1\nkind: StatefulSet\nmetadata:\n  name: pg\nspec:\n  serviceName: pg\n  replicas: 3\n  # cada Pod: pg-0, pg-1, pg-2 com PVC próprio"},
 {t:"Stateless vs stateful",x:"a decisão",oq:"Saber se a aplicação guarda dados nela mesma.",ps:"Escolher entre Deployment e StatefulSet.",cf:"A sua API não deve guardar nada, e aí o Deployment basta. Para o banco, um serviço pronto da nuvem costuma dar menos trabalho.",ex:"# API: Deployment (escala à vontade)\n# Banco: serviço gerenciado, ou StatefulSet com cuidado"}
]},
{g:"13",n:"Escala, rollout & produção",s:"atualizar sem downtime e operar",c:"var(--pink)",cs:"var(--pink-soft)",items:[
 {t:"Rolling update",x:"deploy sem queda",oq:"Trocar a versão aos poucos.",ps:"Publicar sem tirar o site do ar.",cf:"Um Pod novo abre, passa na verificação e só então um antigo sai. Sem a readiness, ele troca rápido demais, e as pessoas veem erro.",ex:"kubectl set image deploy/api api=minha-api:1.1\nkubectl rollout status deploy/api",dg:"rollout"},
 {t:"Rollback",x:"desfazer rápido",oq:"Voltar para a versão anterior.",ps:"Desfazer uma publicação ruim em pouco tempo.",cf:"O comando é kubectl rollout undo. Ele troca só a aplicação. O que mudou no banco continua mudado.",ex:"kubectl rollout history deploy/api\nkubectl rollout undo deploy/api"},
 {t:"HPA (autoscaling)",x:"escalar sozinho",oq:"Aumenta e diminui as cópias sozinho.",ps:"Aguentar a promoção sem pagar por isso o mês inteiro.",cf:"Você diz o mínimo, o máximo e a meta de uso. Precisa do request definido e do metrics-server instalado.",ex:"kubectl autoscale deploy api \\\n  --cpu-percent=70 --min=2 --max=10\nkubectl get hpa"},
 {t:"Observabilidade",x:"enxergar o cluster",oq:"Formas de ver o que está acontecendo no cluster.",ps:"Achar a causa sem adivinhar.",cf:"Use kubectl logs --previous para ler o que o container disse antes de cair. Para acompanhar sempre, leve logs e números para fora, com Prometheus e Grafana.",ex:"kubectl logs -f deploy/api\nkubectl logs meu-pod --previous   # do container que morreu\nkubectl top pods"},
 {t:"Troubleshooting: Pod não sobe",x:"onde olhar",oq:"O que olhar quando o Pod não abre.",ps:"Cada situação aponta para uma causa.",cf:"Comece pelo describe. Pending: não há espaço. ImagePullBackOff: imagem errada ou sem permissão. CrashLoopBackOff: a aplicação cai ao abrir, então leia o log. OOMKilled: faltou memória.",ex:"kubectl describe pod x        # comece pelos Events\nkubectl logs x --previous     # por que crashou\nkubectl get events --sort-by=.lastTimestamp"},
 {t:"RBAC & ServiceAccount",x:"quem pode o quê",oq:"Quem pode fazer o quê no cluster.",ps:"Uma aplicação invadida não controla o resto.",cf:"A Role lista as permissões, e o RoleBinding entrega a alguém. O Pod se identifica com uma ServiceAccount. Dê só o necessário.",ex:"# dar só leitura de pods num namespace\nkubectl create role leitor \\\n  --verb=get,list --resource=pods\nkubectl create rolebinding r \\\n  --role=leitor --serviceaccount=app:default"},
 {t:"Helm",x:"empacotar o deploy",oq:"Um pacote com os arquivos YAML e os valores que mudam.",ps:"Não copiar os mesmos arquivos para cada ambiente.",cf:"O helm upgrade --install aplica o pacote com os valores daquele ambiente. Serve também para instalar ferramentas prontas.",ex:"helm install api ./meu-chart -f values-prod.yaml\nhelm upgrade api ./meu-chart --set replicas=5\nhelm rollback api 1"},
 {t:"Deployar o Spring no K8s",x:"o projeto final",oq:"Tudo junto: a sua API rodando no Kubernetes.",ps:"Ver como as peças se ligam.",cf:"Monte a imagem, envie, crie o Deployment e o Service, passe as configurações, ponha as verificações e os limites. Comece no kind. Só depois vá para a nuvem.",ex:"kubectl apply -f k8s/   # deployment, service, ingress, config\nkubectl rollout status deploy/api\nkubectl get ingress",star:true}
]},
{g:"14",n:"Como aprender de verdade",s:"vídeo dá o mapa, doc dá a precisão, lab fixa",c:"var(--purple)",cs:"var(--purple-soft)",items:[
 {t:"Ciclo de aprendizado",x:"não pare no vídeo",oq:"Uma sequência para estudar cada assunto.",ps:"Só assistir não basta para lembrar.",cf:"Leia, rode no cluster da sua máquina, quebre algo de propósito e use o describe para achar. Depois, escreva o que aprendeu.",ex:"# loop:\n# 1. leia o no  2. video (mapa)\n# 3. doc oficial (precisao)\n# 4. kubectl apply no kind/minikube\n# 5. nota atomica  6. modo teste"},
 {t:"Canais & cursos PT-BR",x:"onde ver",oq:"Canais em português sobre o assunto.",ps:"Ouvir de outro jeito ajuda quando algo não ficou claro.",cf:"LINUXtips, Fabricio Veronez e Full Cycle. Para confirmar um detalhe, docs.docker.com e kubernetes.io, que tem partes em português.",ex:"# Docker/K8s do zero: LINUXtips (Descomplicando)\n# DevOps/K8s no YouTube: Fabricio Veronez\n# arquitetura + containers: Full Cycle\n# referencia: docker.com/docs e kubernetes.io/docs"},
 {t:"Como pesquisar",x:"achar a resposta",oq:"Como achar a resposta de um problema.",ps:"O nome exato economiza muito tempo.",cf:"Leia primeiro o fim do describe. Procure pela palavra que aparece ali, como ImagePullBackOff. Para saber os campos de um arquivo, use kubectl explain.",ex:"kubectl explain deployment.spec.template.spec.containers\nkubectl describe pod x   # Events explicam a causa\n# query: \"CrashLoopBackOff\" kubernetes causas"},
 {t:"Praticar na sua stack",x:"mini-projetos",oq:"Projetos que crescem aos poucos.",ps:"Cada etapa usa a anterior.",cf:"Ponha a sua API em um container. Ligue com o banco no Compose. Leve para o kind. Acrescente configurações, verificações e cópias automáticas.",ex:"# roadmap de pratica:\n# 1. Dockerfile multi-stage da API\n# 2. docker compose (api + banco)\n# 3. kind + Deployment + Service\n# 4. Ingress + Config + probes\n# 5. HPA + rollout/rollback\n# 6. AKS (Azure)"}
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
var KEYT="docker-k8s-completo-CL-trilha-v1";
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
var KEYM="docker-k8s-completo-CL-conteudo-v1";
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
 var RK="docker-k8s-completo-CL-rev-v1";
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

// K8s Probe Simulator Controller
(function(){
  var lab=document.getElementById("probeLab");
  if(!lab)return;
  var nodes=[
    document.getElementById("kn1"),
    document.getElementById("kn2"),
    document.getElementById("kn3"),
    document.getElementById("kn4"),
    document.getElementById("kn5")
  ];
  var hud=document.getElementById("probeHud");
  var btn1=document.getElementById("btnProbeOk");
  var btn2=document.getElementById("btnProbeErr");
  var btn3=document.getElementById("btnProbeStartup");
  var btnReset=document.getElementById("btnProbeReset");
  var timer=null;

  function clearState(){
    if(timer)clearTimeout(timer);
    nodes.forEach(function(n){
      if(!n)return;
      n.className="pl-node";
    });
  }

  function setHud(lines){
    if(!hud)return;
    hud.innerHTML=lines.map(function(l){
      return '<div class="ph-l '+(l.cls||"ph-info")+'">'+l.txt+'</div>';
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
      {node:0, logs:[{cls:"ph-warn",txt:"[Cluster Event] PostgreSQL sofre spike de CPU ou failover de 30s."}], delay:700},
      {node:1, status:"warn", logs:[{cls:"ph-info",txt:"[Kubelet Probe] GET /actuator/health/readiness -> status DOWN (503 Service Unavailable)."}], delay:750},
      {node:2, status:"warn", logs:[{cls:"ph-warn",txt:"[Readiness Reprovado] Com o banco incluído no grupo readiness, o failureThreshold foi atingido (2/2). A liveness continua passando (200 OK)."}], delay:800},
      {node:3, status:"ok", logs:[{cls:"ph-ok",txt:"[K8s Endpoint Controller] Remove o IP do Pod dos Endpoints do Service. Novas requisições deixam de ir para ele."}], delay:850},
      {node:4, status:"ok", logs:[{cls:"ph-ok",txt:"🛡️ [SEM RESTART] O container continua vivo. Quando o banco volta, a readiness passa e o Pod recebe tráfego de novo, sem reiniciar."}], delay:500}
    ]);
  });

  if(btn2) btn2.addEventListener("click",function(){
    runScenario([
      {node:0, logs:[{cls:"ph-warn",txt:"[Cluster Event] PostgreSQL fica lento ou indisponível temporariamente por 40s."}], delay:700},
      {node:1, status:"err", logs:[{cls:"ph-err",txt:"[ERRO DE ARQUITETURA] Desenvolvedor colocou a verificação do banco dentro da LivenessProbe."}], delay:750},
      {node:2, status:"err", logs:[{cls:"ph-err",txt:"[Liveness Reprovado] GET /health falha porque o banco não respondeu em 1s."}], delay:800},
      {node:3, status:"err", logs:[{cls:"ph-err",txt:"☠️ [Kubelet] Entende que a aplicação travou: encerra o container (SIGTERM, depois SIGKILL) e o reinicia no mesmo Pod."}], delay:900},
      {node:4, status:"err", logs:[{cls:"ph-err",txt:"💥 [CASCATA / CRASHLOOPBACKOFF] Os 20 Pods reiniciam e tentam reconectar juntos, sobrecarregam o banco e entram em CrashLoopBackOff."}], delay:500}
    ]);
  });

  if(btn3) btn3.addEventListener("click",function(){
    runScenario([
      {node:0, logs:[{cls:"ph-info",txt:"[Novo Deployment] Pod da aplicação Spring Boot é agendado no node."}], delay:700},
      {node:1, status:"warn", logs:[{cls:"ph-warn",txt:"[JVM Inicializando] Spring Boot leva 40 segundos carregando beans, Flyway e conexões."}], delay:750},
      {node:2, status:"err", logs:[{cls:"ph-err",txt:"⚠️ [Sem StartupProbe] LivenessProbe configurada com initialDelaySeconds=10s já começa a disparar."}], delay:850},
      {node:3, status:"err", logs:[{cls:"ph-err",txt:"[Morte Prematura] Com o período padrão de 10s, a terceira falha seguida chega por volta dos 30s, e o kubelet reinicia o container antes de ele terminar de subir."}], delay:850},
      {node:4, status:"ok", logs:[{cls:"ph-ok",txt:"✅ [Fix com StartupProbe] Configure startupProbe com failureThreshold=30 e periodSeconds=5 (concede até 150s para subir sem morrer)."}], delay:500}
    ]);
  });

  if(btnReset) btnReset.addEventListener("click",function(){
    clearState();
    setHud([{cls:"ph-info",txt:"[Kubelet Observando] Escolha um cenário para testar a resiliência das probes..."}]);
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

/* ---------- Laboratório Interativo: K8s Probes ---------- */
(function(){
  var lab = document.getElementById("probeLab");
  if(!lab) return;

  var btnOk = document.getElementById("btnProbeOk");
  var btnErr = document.getElementById("btnProbeErr");
  var btnStartup = document.getElementById("btnProbeStartup");
  var btnReset = document.getElementById("btnProbeReset");
  var hud = document.getElementById("probeHud");
  var nodes = [
    document.getElementById("kn1"),
    document.getElementById("kn2"),
    document.getElementById("kn3"),
    document.getElementById("kn4"),
    document.getElementById("kn5")
  ];
  var timer = null;

  function clearState(){
    if(timer) clearTimeout(timer);
    nodes.forEach(function(n){
      if(!n) return;
      n.className = "pl-node";
    });
  }

  function setHud(lines){
    if(!hud) return;
    hud.innerHTML = lines.map(function(l){
      return '<div class="ph-l ' + (l.cls || "ph-info") + '">' + l.txt + '</div>';
    }).join("");
    hud.scrollTop = hud.scrollHeight;
  }

  function runScenario(steps, callback){
    clearState();
    var idx = 0;
    function next(){
      if(idx > 0 && steps[idx - 1]){
        var prev = steps[idx - 1];
        if(nodes[prev.node]){
          nodes[prev.node].classList.remove("active");
          nodes[prev.node].classList.add(prev.status || "ok");
        }
      }
      if(idx < steps.length){
        var cur = steps[idx];
        if(nodes[cur.node]){
          nodes[cur.node].classList.add("active");
        }
        setHud(cur.logs);
        idx++;
        timer = setTimeout(next, cur.delay || 600);
      } else {
        if(callback) callback();
      }
    }
    next();
  }

  if(btnOk) btnOk.addEventListener("click", function(){
    runScenario([
      { node: 0, logs: [{ cls: 'ph-warn', txt: '[Cluster Event] PostgreSQL sofre spike de CPU ou failover de 30s.' }], delay: 500 },
      { node: 1, status: 'warn', logs: [{ cls: 'ph-info', txt: '[Kubelet Probe] GET /actuator/health/readiness -> status DOWN (503 Service Unavailable).' }], delay: 550 },
      { node: 2, status: 'warn', logs: [{ cls: 'ph-warn', txt: '[Readiness Reprovado] Com o banco incluído no grupo readiness, o failureThreshold foi atingido (2/2). A liveness continua passando (200 OK).' }], delay: 600 },
      { node: 3, status: 'ok', logs: [{ cls: 'ph-ok', txt: '[K8s Endpoint Controller] Remove o IP do Pod dos Endpoints do Service. Novas requisições deixam de ir para ele.' }], delay: 600 },
      { node: 4, status: 'ok', logs: [{ cls: 'ph-ok', txt: '🛡️ [SEM RESTART] O container continua vivo. Quando o banco volta, a readiness passa e o Pod recebe tráfego de novo, sem reiniciar.' }], delay: 500 }
    ]);
  });

  if(btnErr) btnErr.addEventListener("click", function(){
    runScenario([
      { node: 0, logs: [{ cls: 'ph-warn', txt: '[Cluster Event] PostgreSQL fica lento ou indisponível temporariamente por 40s.' }], delay: 500 },
      { node: 1, status: 'err', logs: [{ cls: 'ph-err', txt: '[ERRO DE ARQUITETURA] Desenvolvedor colocou a verificação do banco dentro da LivenessProbe.' }], delay: 550 },
      { node: 2, status: 'err', logs: [{ cls: 'ph-err', txt: '[Liveness Reprovado] GET /health falha porque o banco não respondeu em 1s.' }], delay: 600 },
      { node: 3, status: 'err', logs: [{ cls: 'ph-err', txt: '☠️ [Kubelet] Entende que a aplicação travou: encerra o container (SIGTERM, depois SIGKILL) e o reinicia no mesmo Pod.' }], delay: 600 },
      { node: 4, status: 'err', logs: [{ cls: 'ph-err', txt: '💥 [CASCATA / CRASHLOOPBACKOFF] Os 20 Pods reiniciam e tentam reconectar juntos, sobrecarregam o banco e entram em CrashLoopBackOff.' }], delay: 500 }
    ]);
  });

  if(btnStartup) btnStartup.addEventListener("click", function(){
    runScenario([
      { node: 0, logs: [{ cls: 'ph-info', txt: '[Novo Deployment] Pod da aplicação Spring Boot é agendado no node.' }], delay: 500 },
      { node: 1, status: 'warn', logs: [{ cls: 'ph-warn', txt: '[JVM Inicializando] Spring Boot leva 40 segundos carregando beans, Flyway e conexões.' }], delay: 550 },
      { node: 2, status: 'err', logs: [{ cls: 'ph-err', txt: '⚠️ [Sem StartupProbe] LivenessProbe configurada com initialDelaySeconds=10s já começa a disparar.' }], delay: 600 },
      { node: 3, status: 'err', logs: [{ cls: 'ph-err', txt: '[Morte Prematura] Com o período padrão de 10s, a terceira falha seguida chega por volta dos 30s, e o kubelet reinicia o container antes de ele terminar de subir.' }], delay: 600 },
      { node: 4, status: 'ok', logs: [{ cls: 'ph-ok', txt: '✅ [Fix com StartupProbe] Configure startupProbe com failureThreshold=30 e periodSeconds=5 (concede até 150s para subir sem morrer).' }], delay: 500 }
    ]);
  });

  if(btnReset) btnReset.addEventListener("click", function(){
    clearState();
    setHud([{ cls: 'ph-info', txt: '[Kubelet Observando] Escolha um cenário para testar a resiliência das probes...' }]);
  });
})();

