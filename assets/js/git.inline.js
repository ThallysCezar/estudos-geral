/* Extraido de cadernos/git.html para tirar o JS do caminho critico de renderizacao.
 * Carregado com <script defer>: roda depois do HTML ser analisado, na mesma
 * ordem em que os blocos apareciam no documento.
 * Gerado por scripts/extrai-js-inline.mjs. Edite o HTML de origem, nao aqui. */

/* ---------- bloco 1 de 2 ---------- */

function W(h,inner){return '<figure class="dg"><svg viewBox="0 0 340 '+h+'" xmlns="http://www.w3.org/2000/svg">'+inner+'</svg></figure>';}
var DG={
 dag:W(150,'<text x="170" y="16" class="bt">cada commit aponta para o PAI — a seta vai para trás</text><circle cx="40" cy="60" r="13" class="b2"/><text x="40" y="64" class="bs">C1</text><circle cx="110" cy="60" r="13" class="b2"/><text x="110" y="64" class="bs">C2</text><circle cx="180" cy="60" r="13" class="b2"/><text x="180" y="64" class="bs">C3</text><circle cx="250" cy="40" r="13" class="b1"/><text x="250" y="44" class="bs">C4</text><circle cx="250" cy="86" r="13" class="b4"/><text x="250" y="90" class="bs">C5</text><path d="M97,60 L55,60" class="l"/><path d="M55,60 L63,56 L63,64 Z" class="h"/><path d="M167,60 L125,60" class="l"/><path d="M125,60 L133,56 L133,64 Z" class="h"/><path d="M238,44 L194,56" class="lt"/><path d="M194,56 L202,54 L201,61 Z" class="ht"/><path d="M238,82 L194,66" class="l"/><path d="M194,66 L202,68 L200,74 Z" class="h"/><text x="285" y="44" class="bs">main</text><text x="285" y="90" class="bs">feature</text><text x="170" y="116" class="bs">o commit e imutavel: mudar qualquer coisa gera um NOVO hash</text><text x="170" y="138" class="bt">por isso rebase nao "move" commits — ele recria</text>'),
 tres:W(156,'<text x="170" y="16" class="bt">as três áreas</text><rect x="8" y="36" width="96" height="48" rx="9" class="b3"/><text x="56" y="56" class="bs">working tree</text><text x="56" y="70" class="bs">seus arquivos</text><path d="M108,60 L136,60" class="lt"/><path d="M136,60 L128,56 L128,64 Z" class="ht"/><text x="122" y="50" class="bs">add</text><rect x="138" y="36" width="88" height="48" rx="9" class="b6"/><text x="182" y="56" class="bs">index</text><text x="182" y="70" class="bs">o proximo commit</text><path d="M230,60 L258,60" class="lt"/><path d="M258,60 L250,56 L250,64 Z" class="ht"/><text x="245" y="50" class="bs">commit</text><rect x="260" y="36" width="72" height="48" rx="9" class="b1"/><text x="296" y="56" class="bs">repositorio</text><text x="296" y="70" class="bs">.git</text><path d="M296,90 L296,104 L56,104 L56,90" class="lr d"/><path d="M56,90 L52,98 L60,98 Z" class="hr"/><text x="176" y="118" class="bs">restore · reset · checkout — cada um volta de um lugar diferente</text><text x="170" y="142" class="bt">o index existe para você escolher O QUE entra no commit</text>'),
 mr:W(170,'<text x="86" y="16" class="bt">merge</text><text x="254" y="16" class="bt">rebase</text><line x1="170" y1="24" x2="170" y2="144" class="l d"/><circle cx="30" cy="52" r="10" class="b2"/><circle cx="66" cy="52" r="10" class="b2"/><circle cx="102" cy="52" r="10" class="b2"/><circle cx="66" cy="92" r="10" class="b4"/><circle cx="102" cy="92" r="10" class="b4"/><circle cx="138" cy="70" r="11" class="b1"/><path d="M40,52 L56,52 M76,52 L92,52" class="l"/><path d="M60,84 L36,58" class="l"/><path d="M76,92 L92,92" class="l"/><path d="M130,64 L110,54 M130,78 L110,88" class="lt"/><text x="86" y="122" class="bs">o grafo guarda que houve dois caminhos</text><text x="86" y="136" class="bs">historico verdadeiro, leitura mais dificil</text><circle cx="200" cy="70" r="10" class="b2"/><circle cx="236" cy="70" r="10" class="b2"/><circle cx="272" cy="70" r="10" class="b1"/><circle cx="308" cy="70" r="10" class="b1"/><path d="M210,70 L226,70 M246,70 L262,70 M282,70 L298,70" class="l"/><text x="290" y="50" class="bs">recriados</text><text x="254" y="122" class="bs">linha reta — e hashes NOVOS</text><text x="254" y="136" class="bs">leitura facil, historico reescrito</text><text x="170" y="162" class="bt">regra: rebase no que é só seu · merge no que já é de todos</text>'),
 cherry:W(150,'<text x="170" y="16" class="bt">cherry-pick: o commit é COPIADO, não movido</text><circle cx="40" cy="52" r="11" class="b2"/><circle cx="88" cy="52" r="11" class="b2"/><circle cx="136" cy="52" r="11" class="b5"/><text x="136" y="34" class="bs">a correcao</text><circle cx="184" cy="52" r="11" class="b2"/><path d="M51,52 L77,52 M99,52 L125,52 M147,52 L173,52" class="l"/><text x="30" y="76" class="bs">main</text><circle cx="88" cy="106" r="11" class="b1"/><circle cx="136" cy="106" r="11" class="b1"/><circle cx="184" cy="106" r="11" class="b5"/><text x="184" y="130" class="bs">copia — hash NOVO</text><path d="M99,106 L125,106 M147,106 L173,106" class="lt"/><path d="M136,64 L184,94" class="lr d"/><path d="M184,94 L176,92 L178,99 Z" class="hr"/><text x="60" y="130" class="bs">release/1.4</text><text x="170" y="146" class="bs">use -x: ele grava no corpo qual commit foi a origem</text>'),
 reflog:W(160,'<text x="170" y="16" class="bt">o reflog é a rede de segurança</text><rect x="10" y="34" width="140" height="56" rx="9" class="b5"/><text x="80" y="52" class="bs">reset --hard errado</text><text x="80" y="68" class="bs">"perdi 3 commits"</text><text x="80" y="83" class="bs">o branch nao aponta mais</text><path d="M152,62 L182,62" class="lt"/><path d="M182,62 L174,58 L174,66 Z" class="ht"/><rect x="184" y="34" width="148" height="56" rx="9" class="b1"/><text x="258" y="52" class="bs">git reflog</text><text x="258" y="68" class="bs">todo movimento de HEAD</text><text x="258" y="83" class="bs">com o SHA anterior</text><text x="170" y="112" class="bs">os commits continuam no repositorio — so ficaram sem nome</text><text x="170" y="134" class="bt">o coletor so remove depois de ~30 dias</text><text x="170" y="150" class="bs">git branch resgate &lt;sha&gt; e pronto</text>'),
 bisect:W(150,'<text x="170" y="16" class="bt">busca binária: 1000 commits em ~10 testes</text><rect x="10" y="38" width="320" height="18" rx="5" class="b3"/><text x="30" y="51" class="bs">bom</text><text x="310" y="51" class="bs">ruim</text><rect x="10" y="64" width="160" height="18" rx="5" class="b1"/><rect x="172" y="64" width="158" height="18" rx="5" class="b5"/><text x="170" y="77" class="bs">|</text><rect x="92" y="90" width="78" height="18" rx="5" class="b1"/><rect x="172" y="90" width="80" height="18" rx="5" class="b5"/><text x="170" y="126" class="bs">cada teste corta o espaço pela metade</text><text x="170" y="142" class="bt">e com um script, git bisect run faz sozinho</text>'),
 forca:W(164,'<text x="86" y="16" class="bt">--force</text><text x="254" y="16" class="bt">--force-with-lease</text><line x1="170" y1="24" x2="170" y2="132" class="l d"/><rect x="14" y="34" width="140" height="72" rx="9" class="b5"/><text x="84" y="54" class="bs">sobrescreve o remoto</text><text x="84" y="70" class="bs">sem olhar o que tem la</text><text x="84" y="88" class="bs">o commit do colega</text><text x="84" y="100" class="bs">simplesmente some</text><rect x="184" y="34" width="142" height="72" rx="9" class="b1"/><text x="255" y="54" class="bs">so sobrescreve se o remoto</text><text x="255" y="70" class="bs">ainda estiver onde voce viu</text><text x="255" y="88" class="bs">se alguem empurrou,</text><text x="255" y="100" class="bs">o push e RECUSADO</text><text x="170" y="146" class="bt">nunca use --force num branch compartilhado</text><text x="170" y="160" class="bs">e prefira --force-with-lease mesmo no seu</text>'),
 ciclo:W(150,'<text x="170" y="16" class="bt">o ciclo que fixa</text><rect x="10" y="34" width="66" height="30" rx="8" class="b2"/><text x="43" y="53" class="bs">ler aqui</text><path d="M78,49 L96,49" class="l"/><path d="M96,49 L88,45 L88,53 Z" class="h"/><rect x="98" y="34" width="66" height="30" rx="8" class="b2"/><text x="131" y="53" class="bs">repo de teste</text><path d="M166,49 L184,49" class="l"/><path d="M184,49 L176,45 L176,53 Z" class="h"/><rect x="186" y="34" width="66" height="30" rx="8" class="b2"/><text x="219" y="53" class="bs">quebrar</text><path d="M254,49 L272,49" class="l"/><path d="M272,49 L264,45 L264,53 Z" class="h"/><rect x="274" y="34" width="60" height="30" rx="8" class="b1"/><text x="304" y="53" class="bs">recuperar</text><path d="M304,66 L304,88 L43,88 L43,66" class="lt d"/><path d="M43,66 L39,74 L47,74 Z" class="ht"/><text x="170" y="104" class="bs">num repositorio descartavel, destruir e de graca</text><text x="170" y="126" class="bt">e o reflog quase sempre traz de volta</text><text x="170" y="142" class="bs">e essa confianca que te deixa usar o Git de verdade</text>')
};

var T=[
{g:"01",n:"Modelo mental",s:"o grafo — e por que ele explica quase tudo",c:"var(--purple)",cs:"var(--purple-soft)",items:[
 {t:"Commit é snapshot, não diferença",x:"e o DAG que ele forma",dg:"dag",oq:"Cada commit é uma foto do projeto inteiro, ligada à foto anterior.",ps:"Entendendo isso, merge e rebase ficam simples.",cf:"A diferença que você vê é calculada na hora. O nome do commit vem do conteúdo, então mudar qualquer coisa cria outro commit.",ex:"git log --oneline --graph --all\n# * a1b2c3 (HEAD -> main) corrige calculo\n# |\\\n# | * d4e5f6 (feature) adiciona relatorio"},
 {t:"Os quatro objetos",x:"blob, tree, commit e tag",oq:"As quatro peças que o Git guarda.",ps:"Entender o que há dentro da pasta .git.",cf:"Blob é o conteúdo de um arquivo. Tree é uma pasta. Commit aponta para a pasta e para o commit anterior. Tag é um nome fixo. Arquivo que não mudou não é guardado de novo.",ex:"git cat-file -t HEAD        # commit\ngit cat-file -p HEAD        # tree, parent, author, mensagem\ngit cat-file -p HEAD^{tree} # o diretorio raiz daquele commit"},
 {t:"Working tree, index e repositório",x:"as três áreas",dg:"tres",oq:"Três lugares: seus arquivos, o que vai entrar no commit e o que já foi guardado.",ps:"Saber de onde cada comando pega e para onde devolve.",cf:"git add leva para o meio. git commit guarda. Veja o git status antes de um git add . para não levar o que não devia.",ex:"git status            # mostra as tres areas de uma vez\ngit add -p arquivo    # escolhe PEDACOS, nao o arquivo inteiro\ngit diff              # working tree x index\ngit diff --staged     # index x ultimo commit"},
 {t:"HEAD, refs e revision syntax",x:"como nomear qualquer commit",oq:"HEAD é onde você está. Um branch é só um nome que aponta para um commit.",ps:"Falar de um commit sem copiar o código dele.",cf:"HEAD~2 é dois commits atrás. HEAD^2 é o segundo pai de um merge. main@{1.week.ago} é onde o main estava há uma semana, na sua máquina.",ex:"git show HEAD~3          # tres commits atras\ngit show HEAD^2          # o segundo pai de um merge\ngit log main..feature    # o que tem em feature e nao em main\ngit log feature...main   # a diferenca simetrica"}
]},
{g:"02",n:"Integrar",s:"merge, rebase e o conflito como decisão",c:"var(--cyan)",cs:"var(--arc-soft)",items:[
 {t:"Remote, fetch, pull e tracking",x:"o que cada um realmente faz",oq:"fetch baixa as novidades. pull baixa e já junta com o seu trabalho.",ps:"Olhar antes de misturar.",cf:"origin/main mostra como o servidor estava na última vez que você baixou. Ele não se atualiza sozinho. Guarde o seu trabalho antes de um pull.",ex:"git fetch --all --prune   # atualiza e remove branches remotos mortos\ngit log HEAD..origin/main # o que chegou e voce ainda nao tem\ngit pull --rebase         # sem merge automatico\ngit config --global pull.rebase true"},
 {t:"Merge",x:"integrar preservando o grafo",dg:"mr",oq:"Juntar dois ramos criando um commit com dois pais.",ps:"Não muda nada do que já existe, por isso é seguro em equipe.",cf:"Se só um lado andou, o Git apenas avança o nome do branch. Com --no-ff, ele cria o commit de junção mesmo assim."},
 {t:"Conflito é decisão",x:"não é 'apagar os marcadores'",oq:"Os dois lados mudaram as mesmas linhas, e o Git não sabe escolher.",ps:"Resolver com calma, sem perder o trabalho de ninguém.",cf:"Leia os dois lados e entenda o que cada um queria. Muitas vezes, a resposta é uma terceira versão. Depois, git add e continue.",ex:"git status                 # lista os arquivos em conflito\ngit diff --name-only --diff-filter=U\ngit checkout --ours  arq   # o lado de quem esta integrando\ngit checkout --theirs arq  # o que esta chegando\ngit merge --abort          # desistir e voltar ao estado anterior"},
 {t:"Rebase",x:"reaplicar sobre nova base",oq:"Refazer os seus commits em cima da versão mais nova.",ps:"Deixar o histórico em linha reta antes de pedir revisão.",cf:"São commits novos, com outro código. Deu conflito, resolva e use --continue, ou desista com --abort. Não faça em um branch que outros já usam.",caso:"A regra prática que resolve a discussão: <b>rebase no que ainda é só seu, merge no que já é de todos</b>. Enquanto o branch não foi compartilhado, reescrever é de graça. Depois que alguém puxou, reescrever é transferir o problema para essa pessoa.",ex:"git fetch origin\ngit rebase origin/main\n# conflito? resolva, depois:\ngit add arquivo && git rebase --continue\n# desistir:\ngit rebase --abort\n\n# ver se a reaplicacao mudou algo alem da base:\ngit range-diff origin/main@{1} origin/main HEAD"}
]},
{g:"03",n:"Cirurgia",s:"o que quase ninguém usa e resolve muito",c:"var(--green)",cs:"var(--green-soft)",items:[
 {t:"Cherry-pick",x:"transportar UM commit",dg:"cherry",oq:"Copiar um commit só para o seu branch.",ps:"Levar uma correção para a versão em produção, sem o resto.",cf:"Use -x para deixar anotado de onde veio. Se você precisa de muitos, provavelmente o certo é um merge.",caso:"Uma correção crítica entrou na <code class=\"i\">main</code>, junto com três funcionalidades novas. O cliente está na <code class=\"i\">release/1.4</code> e precisa só da correção. Merge traria tudo; cherry-pick leva o commit isolado.",ex:"git checkout release/1.4\ngit cherry-pick -x a1b2c3d\n# o corpo da mensagem agora registra a origem\n\n# um intervalo (cuidado com a ordem):\ngit cherry-pick -x a1b2c3d^..f7e8d9c"},
 {t:"Stash e worktree",x:"trocar de contexto sem perder estado",oq:"Dois jeitos de parar o que está fazendo para cuidar de outra coisa.",ps:"Não precisar de um commit pela metade.",cf:"stash guarda as mudanças em uma pilha, bom para interrupções curtas. worktree abre outro branch em outra pasta, bom quando os dois vão durar horas.",ex:"git stash push -u -m \"meio do refactor do checkout\"\ngit stash list\ngit stash pop            # aplica e remove da pilha\n\n# para o hotfix que coexiste:\ngit worktree add ../hotfix hotfix/urgente\n# duas pastas, dois branches, um repositorio so\ngit worktree remove ../hotfix"},
 {t:"Bisect",x:"busca binária no histórico",dg:"bisect",oq:"Achar qual commit criou o erro.",ps:"Em mil commits, bastam uns dez testes.",cf:"Diga um commit bom e um ruim. O Git escolhe um no meio, você testa e responde. Um script pode responder por você. No fim, use git bisect reset.",caso:"O relatório começou a sair com valor errado 'faz umas semanas'. Ninguém sabe quando. São 800 commits no intervalo. Com um teste que reproduz o erro, o bisect entrega o commit culpado em nove execuções.",ex:"git bisect start\ngit bisect bad                 # o atual esta quebrado\ngit bisect good v1.3.0         # aqui funcionava\n# teste, e a cada rodada:  git bisect good|bad\n\n# automatico, com um script que retorna 0 = bom:\ngit bisect run ./testa.sh\ngit bisect reset"},
 {t:"Patch e format-patch",x:"mudança como arquivo",oq:"Transformar commits em arquivos.",ps:"Passar uma mudança para outro repositório sem ligação entre os dois.",cf:"format-patch gera os arquivos. am aplica e mantém o autor. apply só muda o texto, sem criar o commit.",ex:"git format-patch -3            # os 3 ultimos commits viram arquivos\ngit am 0001-corrige.patch      # aplica preservando autoria\n\ngit diff > mudanca.patch       # so o texto\ngit apply --check mudanca.patch  # testa antes de aplicar"}
]},
{g:"04",n:"Desfazer e recuperar",s:"a parte que dá coragem para usar o resto",c:"var(--orange)",cs:"var(--orange-soft)",items:[
 {t:"Restore, reset e revert",x:"três intenções diferentes",oq:"Três comandos para desfazer, cada um com um efeito.",ps:"Escolher o que não perde trabalho.",cf:"restore recupera arquivos. reset volta o branch, e com --hard apaga o que não foi guardado. revert cria um commit que desfaz outro, e é o certo em um branch de equipe.",ex:"git restore arquivo             # descarta a alteracao local\ngit restore --staged arquivo    # tira do index, mantem no disco\n\ngit reset --soft HEAD~1   # desfaz o commit, mantem tudo staged\ngit reset --mixed HEAD~1  # desfaz e tira do index\ngit reset --hard HEAD~1   # desfaz e DESCARTA\n\ngit revert a1b2c3d        # commit novo que desfaz — seguro no compartilhado"},
 {t:"Reflog e fsck",x:"a rede de segurança",dg:"reflog",oq:"O diário de tudo por onde o seu HEAD passou.",ps:"Recuperar um commit que parecia perdido.",cf:"git reflog mostra a lista. Ache o commit e crie um branch nele. Os antigos ficam por um bom tempo, em geral 30 dias. O que nunca virou commit não está lá.",caso:"Você deu <code class=\"i\">reset --hard HEAD~3</code> no branch errado e três commits sumiram. Eles não sumiram: o branch parou de apontar para eles. O reflog tem o SHA anterior, e um <code class=\"i\">git branch resgate &lt;sha&gt;</code> traz tudo de volta.",ex:"git reflog\n# a1b2c3d HEAD@{0}: reset: moving to HEAD~3\n# f7e8d9c HEAD@{1}: commit: o trabalho que 'sumiu'\n\ngit branch resgate f7e8d9c     # salva antes de qualquer coisa\n\n# se o reflog nao tem mais:\ngit fsck --lost-found"},
 {t:"Amend, fixup e rebase interativo",x:"arrumar antes de mostrar",oq:"Arrumar os commits antes de mostrar.",ps:"Entregar uma história clara para quem revisa.",cf:"amend refaz o último. rebase -i junta, muda a ordem e apaga. Com commit --fixup e --autosquash, o Git põe cada correção no lugar.",ex:"git commit --amend --no-edit        # só acrescenta ao ultimo\ngit commit --fixup=a1b2c3d          # marca como correcao daquele\ngit rebase -i --autosquash origin/main\n\n# no editor: pick, squash, fixup, reword, edit, drop"},
 {t:"Force-with-lease",x:"nunca --force num branch compartilhado",dg:"forca",oq:"Um jeito mais seguro de enviar um branch que você refez.",ps:"Não apagar o trabalho de outra pessoa.",cf:"Ele só envia se o servidor ainda estiver como você viu. Se alguém enviou algo antes, é recusado. Use no lugar de --force.",ex:"git fetch origin                    # atualize o lease primeiro\ngit push --force-with-lease origin minha-branch\n\n# e o alias que evita o dedo pesado:\ngit config --global alias.pushf \"push --force-with-lease\""}
]},
{g:"05",n:"Segredos e confiança",s:"o vazamento e a identidade",c:"var(--red)",cs:"var(--red-soft)",items:[
 {t:"Segredo no histórico",x:"apagar o arquivo não basta",oq:"Uma senha que foi parar em um commit.",ps:"Apagar o arquivo não basta, porque ela continua nos commits antigos.",cf:"Primeiro, troque a senha. É isso que resolve. Só depois limpe o histórico com git filter-repo e avise a equipe para clonar de novo.",caso:"Se o repositório é público, considere a credencial comprometida no <b>minuto</b> em que foi publicada: existem varredores automáticos que a encontram em segundos. Limpar o histórico depois é higiene, não contenção.",ex:"# 1. ROTACIONE. sempre primeiro.\n# 2. so entao:\ngit filter-repo --path config/secrets.yml --invert-paths\n# 3. force com lease e avise o time para reclonar\n# 4. previna:\necho \"*.env\" >> .gitignore"},
 {t:"Assinatura e identidade",x:"quem realmente fez aquele commit",oq:"O nome do autor é só um texto. A assinatura prova quem fez.",ps:"Qualquer um pode escrever o seu nome em um commit.",cf:"Com uma chave SSH ou GPG, o GitHub mostra o selo de verificado. Muitos começam assinando só as tags de versão.",ex:"git config --global commit.gpgsign true\ngit config --global gpg.format ssh\ngit config --global user.signingkey ~/.ssh/id_ed25519.pub\n\ngit tag -s v1.4.0 -m \"release 1.4.0\"\ngit log --show-signature -1"}
]},
{g:"06",n:"Colaborar",s:"pull request, versão e o fluxo do time",c:"var(--pink)",cs:"var(--pink-soft)",items:[
 {t:"Pull request como unidade",x:"o tamanho é a variável que importa",oq:"O pedido para juntar a sua mudança.",ps:"Quem revisa só encontra problemas se conseguir ler tudo.",cf:"Um assunto por pedido, e pequeno. Explique o motivo, porque o que mudou já aparece. Não misture arrumação com comportamento novo."},
 {t:"Commits atômicos e higiene de histórico",x:"conventional commits e autosquash",oq:"Um commit para cada mudança que faz sentido sozinha.",ps:"Fica fácil achar um erro e desfazer.",cf:"git add -p escolhe só partes de um arquivo. Assim, a correção e a arrumação vão em commits separados.",ex:"git add -p\ngit commit -m \"feat(checkout): calcula desconto por cupom\"\ngit commit --fixup=<sha>\ngit rebase -i --autosquash origin/main"},
 {t:"Conventional Commits, hooks e CI",x:"o que a máquina verifica",oq:"Mensagens com um começo combinado, como feat: e fix:, e verificações automáticas.",ps:"Gerar a lista de mudanças e pegar erros sem esforço.",cf:"O hook roda na sua máquina, mas pode ser pulado. A CI repete no servidor, e é nela que você confia.",ex:"feat(pedido): aceita pagamento parcelado\nfix(estoque): corrige contagem em compra simultanea\nchore(deps): atualiza spring-boot para 3.3.4\n\n# pre-commit que barra segredo e formata\n# .git/hooks/pre-commit  — ou, melhor, via pre-commit/husky"},
 {t:"Tags, SemVer e release",x:"o que o número comunica",oq:"Um nome fixo para uma versão, com três números.",ps:"Quem usa sabe se é seguro atualizar.",cf:"O primeiro muda quando algo deixa de funcionar como antes. O segundo, quando há novidade. O terceiro, em correções. Tags precisam ser enviadas à parte.",ex:"git tag -a v1.4.0 -m \"suporte a pagamento parcelado\"\ngit push origin v1.4.0        # tags NAO vao no push normal\n\ngit describe --tags           # v1.4.0-12-ga1b2c3d\n#                                tag-commits depois-hash"},
 {t:"Trunk-based, GitHub Flow e GitFlow",x:"escolha pela frequência de entrega",oq:"Três jeitos de a equipe organizar os branches.",ps:"Escolher pela frequência com que vocês publicam.",cf:"Trunk-based junta várias vezes ao dia. GitHub Flow usa um branch curto por mudança. GitFlow serve para quem mantém várias versões ao mesmo tempo."}
]},
{g:"07",n:"Investigar",s:"arqueologia responsável no histórico",c:"var(--blue)",cs:"var(--blue-soft)",items:[
 {t:"Log, show, diff e range-diff",x:"as perguntas que o histórico responde",oq:"Comandos para perguntar ao histórico.",ps:"Saber o que mudou, quando e por quê.",cf:"log lista, show abre um, diff compara. range-diff compara duas versões do mesmo branch, útil depois de um rebase.",ex:"git log --oneline --graph --all\ngit log -S \"nomeDaFuncao\"      # commits que ADICIONARAM ou REMOVERAM o termo\ngit log -p -- caminho/arquivo  # o historico de um arquivo, com diff\ngit range-diff main..@{1} main..HEAD"},
 {t:"Blame e pickaxe",x:"quem mudou, e quando entrou",oq:"Descobrir de onde veio uma linha.",ps:"Achar o motivo dela, e não um culpado.",cf:"blame mostra o último commit de cada linha. log -S procura quando um trecho entrou ou saiu. blame -w -C ignora espaços e segue código que mudou de lugar.",ex:"git blame -w -C -L 40,60 arquivo.java\ngit log -S \"taxaJuros\" --oneline    # quando esse termo entrou\ngit log --follow -- arquivo.java    # atravessa renomeacoes"},
 {t:"Ignore, attributes e fim de linha",x:"o ruído que polui todo diff",oq:"Dois arquivos: um diz o que não guardar, o outro, como tratar os arquivos.",ps:"Evitar um arquivo inteiro marcado como alterado sem motivo.",cf:"O .gitignore não afeta o que já está guardado, então use git rm --cached. No .gitattributes, * text=auto resolve o fim de linha entre Windows e Linux.",ex:"# .gitattributes\n* text=auto\n*.sh text eol=lf\n*.bat text eol=crlf\n*.png binary\n\n# ja versionado por engano:\ngit rm --cached config/local.yml"}
]},
{g:"08",n:"Internos",s:"o que acontece no disco",c:"var(--yellow)",cs:"var(--yellow-soft)",items:[
 {t:"Packfiles e GC",x:"por que o repositório não incha",oq:"O Git junta e comprime o que guardou.",ps:"Anos de histórico ocupam pouco espaço.",cf:"Ele faz isso sozinho. Não rode git gc --prune=now depois de um acidente, porque apaga justamente o que você poderia recuperar.",ex:"git count-objects -vH       # quanto ocupa, solto e empacotado\ngit gc                      # compacta\n\n# encontrar os maiores objetos do historico:\ngit rev-list --objects --all |\n  git cat-file --batch-check='%(objecttype) %(objectname) %(objectsize) %(rest)' |\n  sort -k3 -rn | head"},
 {t:"O commit é imutável",x:"e o que isso implica",oq:"Um commit nunca muda.",ps:"Quase todas as regras do Git vêm daí.",cf:"amend e rebase criam commits novos, e os antigos ficam guardados por um tempo. Por isso, dá para recuperar. E por isso, refazer o que outros já baixaram causa confusão."}
]},
{g:"09",n:"Como aprender de verdade",s:"num repositório descartável, destruir é de graça",c:"var(--amber)",cs:"var(--amber-soft)",items:[
 {t:"O ciclo",x:"quebrar e recuperar",dg:"ciclo",oq:"Uma sequência para perder o medo.",ps:"Quem sabe recuperar usa as ferramentas boas.",cf:"Crie um repositório de teste. Apague um branch, volte com reset --hard e traga tudo de volta pelo reflog. Repita algumas vezes."},
 {t:"Canais e cursos em português",x:"para este assunto",oq:"Fontes em português sobre Git.",ps:"Entender os nomes antes de ler a documentação.",cf:"Rodrigo Branas, Fabio Akita, Willian Justen e Código Fonte TV. O livro Pro Git é gratuito e tem tradução no site oficial."},
 {t:"Praticar",x:"o laboratório dos cinco acidentes",oq:"Cinco acidentes para provocar e resolver.",ps:"Recuperar se aprende fazendo.",cf:"Perca commits com reset. Faça um commit no branch errado. Plante um erro e ache com bisect. Junte commits bagunçados. Ponha uma senha de mentira e siga a ordem para limpar.",ex:"# o laboratorio inteiro cabe em um diretorio\nmkdir lab-git && cd lab-git && git init\nfor i in 1 2 3 4 5; do\n  echo \"linha $i\" >> arquivo.txt\n  git add . && git commit -m \"commit $i\"\ndone\n\ngit reset --hard HEAD~3     # 'perdeu' tres\ngit reflog                  # eles estao aqui\ngit branch resgate <sha>    # de volta",star:true},
 {t:"O ciclo do arquivo ao remoto",x:"as 7 etapas operacionais",oq:"O caminho de uma mudança, do seu arquivo até a equipe.",ps:"Saber em que ponto você está.",cf:"Você edita, escolhe com add, guarda com commit, envia com push e pede revisão. Depois de aprovada, ela entra no main."},
 {t:"Ecossistema, GitOps e governança",x:"ferramentas, CI/CD e regras",oq:"O que existe em volta do Git.",ps:"Usar o repositório para publicar e proteger o projeto.",cf:"GitHub, GitLab e Azure DevOps guardam o código e rodam a CI. O ArgoCD publica o que está no Git. O CODEOWNERS diz quem precisa aprovar cada parte."}
]}
];

/* ---------- render ---------- */
var nav=document.getElementById("nav");
var navMap={};
function navHead(txt){var a=document.createElement("a");a.className="sec";a.style.color="var(--soft)";a.style.marginTop="18px";a.style.fontSize=".68rem";a.textContent=txt;nav.appendChild(a);}
var flat=[];T.forEach(function(g){g.items.forEach(function(it){it._g=g;flat.push(it);});});
flat.forEach(function(it,i){it._i=i;it._id=it.t.toLowerCase().replace(/[^a-z0-9]+/g,'-');});
var KEYT="git-completo-CL-trilha-v1";
var doneT={};try{doneT=JSON.parse(localStorage.getItem(KEYT)||"{}");}catch(e){}
var track=document.getElementById("track"),lg=document.getElementById("lg");
navHead("A trilha · 9 marcos");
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
  e=e.replace(/(#[^\n]*)/g,'<span class="c">$1</span>');
  e=e.replace(/"([^"\n]*)"/g,'<span class="s">"$1"</span>');
  e=e.replace(/\b(git|checkout|switch|restore|reset|revert|rebase|merge|cherry|pick|stash|worktree|bisect|reflog|fsck|commit|push|pull|fetch|branch|tag|log|show|diff|blame|add|status|clone|remote|init)\b/g,'<span class="k">$1</span>');
  e=e.replace(/(--[a-z-]+)/g,'<span class="t">$1</span>');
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
var parts=[].slice.call(document.querySelectorAll("section.part"));
var entries=[];
navHead("O conteúdo · 9 partes");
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
var KEYM="git-completo-CL-conteudo-v1";
var doneM={};try{doneM=JSON.parse(localStorage.getItem(KEYM)||"{}");}catch(e){}
var botoes=[].slice.call(document.querySelectorAll(".done"));
botoes.forEach(function(b){
  b.addEventListener("click",function(){
    var k=b.dataset.k;
    if(doneM[k])delete doneM[k];else doneM[k]=1;
    localStorage.setItem(KEYM,JSON.stringify(doneM));paint();
  });
});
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
function hl(el){
  var e=el.textContent.replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;");
  var store=[];
  function keep(cls,txt){store.push('<span class="'+cls+'">'+txt+'</span>');return "§"+(store.length-1)+"§";}
  e=e.replace(/(#[^\n]*)/g,function(m){return keep("c",m);});
  e=e.replace(/("(?:[^"\\\n]|\\.)*"|'(?:[^'\\\n]|\\.)*')/g,function(m){return keep("s",m);});
  e=e.replace(/(--?[a-zA-Z][a-zA-Z0-9-]*)/g,function(m){return keep("t",m);});
  e=e.replace(/\b(git|add|commit|push|pull|fetch|clone|init|remote|branch|checkout|switch|restore|reset|revert|merge|rebase|tag|log|show|diff|status|stash|worktree|bisect|reflog|fsck|blame|apply|format|patch|gc|config|submodule|cherry)\b/g,'<span class="k">$1</span>');
  e=e.replace(/\b([0-9a-f]{7,40})\b/g,'<span class="n">$1</span>');
  e=e.replace(/§(\d+)§/g,function(_,i){return store[+i];});
  el.innerHTML=e;
}
document.querySelectorAll("section.part pre code").forEach(hl);
paint();onScroll();
(function(){
 var RK="git-completo-CL-rev-v1";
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
