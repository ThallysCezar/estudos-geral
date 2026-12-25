/* Extraido de cadernos/linux.html para tirar o JS do caminho critico de renderizacao.
 * Carregado com <script defer>: roda depois do HTML ser analisado, na mesma
 * ordem em que os blocos apareciam no documento.
 * Gerado por scripts/extrai-js-inline.mjs. Edite o HTML de origem, nao aqui. */

/* ---------- bloco 1 de 2 ---------- */

function W(h,inner){return '<figure class="dg"><svg viewBox="0 0 340 '+h+'" xmlns="http://www.w3.org/2000/svg">'+inner+'</svg></figure>';}
var DG={
 shell:W(156,'<text x="170" y="16" class="bt">o que acontece quando você aperta Enter</text><rect x="6" y="34" width="66" height="30" rx="8" class="b2"/><text x="39" y="53" class="bs">você digita</text><path d="M74,49 L96,49" class="l"/><path d="M96,49 L88,45 L88,53 Z" class="h"/><rect x="98" y="34" width="70" height="30" rx="8" class="b2"/><text x="133" y="49" class="bs">shell separa</text><text x="133" y="60" class="bs">palavras</text><path d="M170,49 L192,49" class="l"/><path d="M192,49 L184,45 L184,53 Z" class="h"/><rect x="194" y="34" width="66" height="30" rx="8" class="b4"/><text x="227" y="49" class="bs">expande</text><text x="227" y="60" class="bs">* $VAR ~</text><path d="M262,49 L284,49" class="l"/><path d="M284,49 L276,45 L276,53 Z" class="h"/><rect x="286" y="34" width="48" height="30" rx="8" class="b1"/><text x="310" y="53" class="bs">executa</text><text x="170" y="84" class="bs">a expansão acontece ANTES do programa existir</text><text x="170" y="100" class="bs">por isso o programa nunca vê o asterisco — vê a lista de arquivos</text><text x="170" y="124" class="bt">e é por isso que aspas mudam tudo</text><text x="170" y="140" class="bs">rm *.txt e rm "*.txt" fazem coisas diferentes</text>'),
 perm:W(164,'<text x="170" y="16" class="bt">-rwxr-xr--  1 thallys devs</text><rect x="16" y="32" width="34" height="26" rx="6" class="b3"/><text x="33" y="49" class="bs">tipo</text><rect x="56" y="32" width="60" height="26" rx="6" class="b1"/><text x="86" y="49" class="bs">rwx dono</text><rect x="122" y="32" width="60" height="26" rx="6" class="b2"/><text x="152" y="49" class="bs">r-x grupo</text><rect x="188" y="32" width="60" height="26" rx="6" class="b5"/><text x="218" y="49" class="bs">r-- outros</text><text x="86" y="74" class="bs">7</text><text x="152" y="74" class="bs">5</text><text x="218" y="74" class="bs">4</text><text x="152" y="92" class="bt">754</text><text x="170" y="116" class="bs">r=4  w=2  x=1 — some e pronto</text><text x="170" y="134" class="bs">em diretório, x significa ATRAVESSAR, não executar</text><text x="170" y="154" class="bt">sem x no diretório, você não entra nem sabendo o caminho</text>'),
 sinal:W(176,'<text x="170" y="16" class="bt">SIGTERM pede · SIGKILL arranca</text><rect x="10" y="34" width="96" height="46" rx="9" class="b1"/><text x="58" y="52" class="bs">SIGTERM (15)</text><text x="58" y="65" class="bs">o processo escuta</text><text x="58" y="76" class="bs">e decide o que fazer</text><rect x="126" y="34" width="96" height="46" rx="9" class="b5"/><text x="174" y="52" class="bs">SIGKILL (9)</text><text x="174" y="65" class="bs">o kernel mata</text><text x="174" y="76" class="bs">ninguém escuta</text><rect x="242" y="34" width="92" height="46" rx="9" class="b2"/><text x="288" y="52" class="bs">SIGINT (2)</text><text x="288" y="65" class="bs">o seu Ctrl+C</text><text x="288" y="76" class="bs">vai para o grupo</text><text x="170" y="104" class="bs">SIGKILL não deixa fechar arquivo, gravar buffer nem devolver conexão</text><text x="170" y="128" class="bt">por isso o grace period existe</text><text x="170" y="144" class="bs">o Kubernetes manda TERM, espera, e só então KILL</text><text x="170" y="164" class="bs">se a sua app ignora TERM, você tem 30 s de espera inútil a cada deploy</text>'),
 pid1:W(172,'<text x="86" y="16" class="bt">✗ shell form</text><text x="254" y="16" class="bt">✓ exec form</text><line x1="170" y1="24" x2="170" y2="146" class="l d"/><rect x="14" y="32" width="144" height="24" rx="6" class="b5"/><text x="86" y="48" class="bs">CMD java -jar app.jar</text><rect x="30" y="64" width="112" height="26" rx="7" class="b5"/><text x="86" y="81" class="bs">PID 1 = /bin/sh</text><rect x="46" y="96" width="96" height="26" rx="7" class="bx"/><text x="94" y="113" class="bs">PID 7 = java</text><path d="M86,90 L86,94" class="l"/><text x="86" y="138" class="bs">o sh não repassa o sinal</text><rect x="182" y="32" width="144" height="24" rx="6" class="b1"/><text x="254" y="48" class="bs">CMD ["java","-jar","app.jar"]</text><rect x="198" y="70" width="112" height="30" rx="7" class="b1"/><text x="254" y="89" class="bs">PID 1 = java</text><text x="254" y="126" class="bs">o sinal chega direto</text><text x="254" y="140" class="bs">shutdown limpo</text><text x="170" y="166" class="bt">a diferença aparece só no deploy — e some no teste local</text>'),
 fd:W(168,'<text x="170" y="16" class="bt">os três descritores</text><rect x="120" y="60" width="100" height="44" rx="10" class="b2"/><text x="170" y="80" class="bs">o programa</text><text x="170" y="95" class="bs">não sabe para onde vai</text><path d="M60,50 L118,66" class="lt"/><path d="M118,66 L110,64 L112,71 Z" class="ht"/><rect x="6" y="36" width="52" height="26" rx="7" class="b1"/><text x="32" y="53" class="bs">0 stdin</text><path d="M222,66 L286,44" class="lt"/><path d="M286,44 L278,45 L280,52 Z" class="ht"/><rect x="288" y="30" width="46" height="26" rx="7" class="b1"/><text x="311" y="47" class="bs">1 out</text><path d="M222,96 L286,116" class="lr"/><path d="M286,116 L278,113 L277,120 Z" class="hr"/><rect x="288" y="102" width="46" height="26" rx="7" class="b5"/><text x="311" y="119" class="bs">2 err</text><text x="170" y="134" class="bs">cmd &gt; log.txt redireciona só o 1 — o erro continua na tela</text><text x="170" y="152" class="bs">2&gt;&amp;1 manda o 2 para onde o 1 JÁ está: a ordem importa</text>'),
 pipe:W(150,'<text x="170" y="16" class="bt">cada programa faz uma coisa e passa adiante</text><rect x="6" y="40" width="62" height="30" rx="8" class="b2"/><text x="37" y="59" class="bs">cat log</text><path d="M70,55 L88,55" class="lt"/><path d="M88,55 L80,51 L80,59 Z" class="ht"/><rect x="90" y="40" width="62" height="30" rx="8" class="b2"/><text x="121" y="59" class="bs">grep ERRO</text><path d="M154,55 L172,55" class="lt"/><path d="M172,55 L164,51 L164,59 Z" class="ht"/><rect x="174" y="40" width="54" height="30" rx="8" class="b2"/><text x="201" y="59" class="bs">sort</text><path d="M230,55 L248,55" class="lt"/><path d="M248,55 L240,51 L240,59 Z" class="ht"/><rect x="250" y="40" width="84" height="30" rx="8" class="b1"/><text x="292" y="55" class="bs">uniq -c</text><text x="292" y="66" class="bs">contagem</text><text x="170" y="92" class="bs">nenhum deles sabe que os outros existem</text><text x="170" y="112" class="bt">o pipe é um cano na memória, não um arquivo</text><text x="170" y="130" class="bs">e roda tudo ao mesmo tempo — não um depois do outro</text>'),
 disco:W(168,'<text x="170" y="16" class="bt">df diz cheio · du não acha nada</text><rect x="14" y="34" width="140" height="62" rx="9" class="b5"/><text x="84" y="54" class="bs">df -h  →  100% usado</text><text x="84" y="70" class="bs">du -sh * →  2 GB só</text><text x="84" y="86" class="bs">onde estão os outros 48?</text><path d="M156,66 L186,66" class="l"/><path d="M186,66 L178,62 L178,70 Z" class="h"/><rect x="188" y="34" width="146" height="62" rx="9" class="b1"/><text x="261" y="52" class="bs">arquivo APAGADO</text><text x="261" y="66" class="bs">com processo ainda segurando</text><text x="261" y="82" class="bs">lsof +L1 mostra</text><text x="170" y="118" class="bs">o inode só some quando o último descritor fecha</text><text x="170" y="136" class="bt">apagar o log não devolve o disco</text><text x="170" y="154" class="bs">é preciso reiniciar o processo — ou truncar em vez de apagar</text>'),
 conta:W(160,'<text x="170" y="16" class="bt">"a memória acabou" quase nunca é verdade</text><rect x="14" y="34" width="312" height="34" rx="8" class="bx"/><rect x="16" y="36" width="110" height="30" rx="7" class="b2"/><text x="71" y="55" class="bs">apps</text><rect x="128" y="36" width="150" height="30" rx="7" class="b1"/><text x="203" y="51" class="bs">cache de página</text><text x="203" y="63" class="bs">devolvível na hora</text><rect x="280" y="36" width="44" height="30" rx="7" class="b3"/><text x="302" y="55" class="bs">livre</text><text x="170" y="88" class="bs">o Linux usa toda RAM ociosa como cache de disco</text><text x="170" y="106" class="bt">olhe available, não free</text><text x="170" y="124" class="bs">free baixo é saúde; available baixo é problema</text><text x="170" y="146" class="bs">e dentro do container, o free mente: ele mostra a máquina inteira</text>'),
 ns:W(180,'<text x="170" y="16" class="bt">o container é o mesmo kernel, com a vista recortada</text><rect x="10" y="30" width="320" height="104" rx="10" class="b3"/><text x="170" y="46" class="bs">kernel do host — um só</text><rect x="26" y="56" width="134" height="66" rx="9" class="b2"/><text x="93" y="74" class="bs">container A</text><text x="93" y="90" class="bs">PID 1, 7, 12</text><text x="93" y="106" class="bs">/ próprio · rede própria</text><rect x="180" y="56" width="134" height="66" rx="9" class="b1"/><text x="247" y="74" class="bs">container B</text><text x="247" y="90" class="bs">PID 1, 5</text><text x="247" y="106" class="bs">/ próprio · rede própria</text><text x="170" y="152" class="bs">namespace = o que você ENXERGA · cgroup = quanto você PODE usar</text><text x="170" y="172" class="bt">top e free leem /proc do host: por isso mentem lá dentro</text>'),
 ciclo:W(150,'<text x="170" y="16" class="bt">o ciclo que fixa</text><rect x="10" y="34" width="66" height="30" rx="8" class="b2"/><text x="43" y="53" class="bs">ler aqui</text><path d="M78,49 L96,49" class="l"/><path d="M96,49 L88,45 L88,53 Z" class="h"/><rect x="98" y="34" width="66" height="30" rx="8" class="b2"/><text x="131" y="53" class="bs">man / --help</text><path d="M166,49 L184,49" class="l"/><path d="M184,49 L176,45 L176,53 Z" class="h"/><rect x="186" y="34" width="66" height="30" rx="8" class="b2"/><text x="219" y="53" class="bs">quebrar</text><path d="M254,49 L272,49" class="l"/><path d="M272,49 L264,45 L264,53 Z" class="h"/><rect x="274" y="34" width="60" height="30" rx="8" class="b1"/><text x="304" y="53" class="bs">consertar</text><path d="M304,66 L304,88 L43,88 L43,66" class="lt d"/><path d="M43,66 L39,74 L47,74 Z" class="ht"/><text x="170" y="104" class="bs">num container descartável, quebrar é de graça</text><text x="170" y="126" class="bt">esta é a única área em que o laboratório não tem risco</text><text x="170" y="142" class="bs">docker run --rm -it debian bash — e destrua à vontade</text>')
};

var T=[
{g:"01",n:"O shell",s:"o que acontece entre o Enter e o programa rodar",c:"var(--purple)",cs:"var(--purple-soft)",items:[
 {t:"Terminal, shell e programa",x:"três coisas que ninguém separa",dg:"shell",oq:"O terminal é a janela. O shell lê o que você digita. O comando é outro programa, que o shell chama.",ps:"Explica muita coisa que parece estranha.",cf:"O shell troca o * pela lista de arquivos antes de chamar o programa. O programa nunca vê o *. Por isso, as aspas mudam o resultado.",ex:"ls *.txt          # o shell vira: ls a.txt b.txt c.txt\nls \"*.txt\"        # o programa recebe o asterisco literal\n\necho $HOME        # expande\necho '$HOME'      # nao expande: aspas simples travam tudo"},
 {t:"PATH e command not found",x:"onde o shell procura",oq:"A lista de pastas em que o shell procura um comando.",ps:"Entender o erro \"command not found\".",cf:"Ele olha as pastas em ordem e usa o primeiro que achar. type -a mostra todos. Se roda a versão antiga, ela está antes na lista.",ex:"echo $PATH | tr ':' '\\n'   # uma por linha, na ordem de busca\ntype -a python             # TODOS os candidatos, na ordem\nwhich -a java\n\n# o ./ existe por seguranca: sem ele, o shell nao\n# procura no diretorio atual — e isso e proposital\n./meu-script.sh"},
 {t:"Aspas e expansão",x:"a fonte de metade dos bugs de script",oq:"Aspas dizem ao shell o que ele pode mudar no texto.",ps:"Um nome com espaço quebra um script sem aspas.",cf:"Aspas duplas trocam só as variáveis. Aspas simples não trocam nada. Use sempre \"$DIR\". Sem cuidado, rm -rf $DIR/ com DIR vazio vira rm -rf /.",ex:"arq=\"meu relatorio.pdf\"\nrm $arq      # vira: rm meu   relatorio.pdf  → dois arquivos\nrm \"$arq\"    # certo\n\n# e a protecao que todo script serio tem na primeira linha:\nset -euo pipefail"},
 {t:"Onde pedir ajuda",x:"man, --help e o resto",oq:"A ajuda que já vem na máquina.",ps:"Achar a opção certa para a sua versão.",cf:"man traz o manual, e --help, o resumo. No man, digite /palavra para procurar, n para a próxima e q para sair. O tldr, se instalado, traz exemplos."}
]},
{g:"02",n:"Tudo é arquivo",s:"permissões, donos e o container que não escreve",c:"var(--cyan)",cs:"var(--arc-soft)",items:[
 {t:"Permissões e o octal",x:"rwx, e por que 754",dg:"perm",oq:"Quem pode ler, escrever e executar cada arquivo.",ps:"É a causa do \"permission denied\".",cf:"Some: ler 4, escrever 2, executar 1. 754 é tudo para o dono, ler e executar para o grupo, só ler para os outros. Em uma pasta, o x é a permissão de entrar. Evite 777.",ex:"chmod 640 config.yml    # dono le/escreve, grupo le, resto nada\nchmod +x script.sh      # adiciona x para todos\nchmod u+x script.sh     # so para o dono\n\nls -l\n# -rw-r--r--  1 thallys devs  1240 config.yml\n#  ^tipo ^dono ^grupo ^outros"},
 {t:"Dono, grupo e o container non-root",x:"o volume que aparece só-leitura",oq:"Cada arquivo tem um dono, que na verdade é um número.",ps:"Explica a pasta que o container não consegue escrever.",cf:"O sistema compara os números, não os nomes. Se o arquivo é do 1000 e o container roda como 1001, ele não escreve. Ajuste o dono em vez de rodar como root.",caso:"Você monta <code class=\"i\">./dados</code> no container, a aplicação tenta gravar e recebe <i>permission denied</i>. No host o <code class=\"i\">ls -l</code> mostra o seu usuário como dono e tudo parece certo. O que está errado é o número: dentro do container o processo é outro UID. A saída limpa é alinhar o UID na build (<code class=\"i\">useradd -u 1000</code>) ou ajustar o dono do diretório montado.",ex:"id                       # seu UID/GID no host\ndocker run --rm -it -u \"$(id -u):$(id -g)\" \\\n  -v \"$PWD/dados:/app/dados\" minha-app\n\n# no Dockerfile, o usuario com UID fixo:\n# RUN useradd -u 1000 -m app\n# USER app"},
 {t:"Links: simbólico e duro",x:"atalho contra segundo nome",oq:"O simbólico é um atalho. O duro é um segundo nome para o mesmo arquivo.",ps:"Saber o que acontece ao apagar um deles.",cf:"Sem o original, o atalho deixa de funcionar. No link duro, o conteúdo só some quando o último nome é apagado.",ex:"ln -s /opt/app/config.yml config.yml   # simbolico\nln  arquivo.txt outro-nome.txt         # duro\n\nls -l config.yml    # mostra -> /opt/app/config.yml\nls -i arquivo.txt outro-nome.txt   # MESMO numero de inode"},
 {t:"Encontrar arquivos",x:"find, e por que ele é diferente",oq:"Procurar arquivos por nome, tamanho, data e muito mais.",ps:"Achar o que passou de 100 MB ou mudou hoje.",cf:"Use aspas no nome: find . -name \"*.log\". Dá para agir sobre o resultado com -exec. Confira a lista antes de apagar.",ex:"find /var/log -name \"*.log\" -size +100M\nfind . -type f -mtime -1            # mudou nas ultimas 24h\nfind . -name \"*.tmp\" -delete\n\n# com espacos no nome, o par seguro:\nfind . -name \"*.log\" -print0 | xargs -0 gzip"}
]},
{g:"03",n:"Processos e sinais",s:"SIGTERM contra SIGKILL — e o PID 1 do seu container",c:"var(--green)",cs:"var(--green-soft)",items:[
 {t:"O que é um processo",x:"PID, PPID e o pai que some",oq:"Um programa rodando, com um número e um pai.",ps:"É o que você acompanha e encerra.",cf:"Se o pai termina antes, outro adota o filho, em geral o processo 1. Zumbi é um que já terminou, mas o pai ainda não anotou. Quem precisa de atenção é o pai.",ex:"ps -ef --forest         # a arvore de processos\nps -o pid,ppid,stat,cmd -p 1234\n\n# STAT: S dormindo · R rodando · Z zumbi · D I/O ininterrompivel\n# D e o estado que nem kill -9 resolve — ele espera o disco"},
 {t:"Sinais",x:"TERM pede, KILL arranca",dg:"sinal",oq:"Um recado para um processo.",ps:"Encerrar sem perder o que ele estava fazendo.",cf:"TERM pede para sair, e ele pode terminar antes. KILL encerra na hora, sem chance de salvar. Comece sempre pelo TERM. Ctrl+C manda o INT.",caso:"O Kubernetes manda SIGTERM, espera o <i>grace period</i> (30 s por padrão) e então manda SIGKILL. Se a sua aplicação não trata TERM, você paga 30 segundos de espera inútil em cada pod, a cada deploy — e mesmo assim morre de forma suja no fim.",ex:"kill 1234        # TERM: o padrao, e o educado\nkill -9 1234     # KILL: ultimo recurso\nkill -l           # lista todos os sinais\n\n# no shell script, capturar para limpar antes de sair:\ntrap 'echo limpando; rm -f \"$tmp\"' EXIT INT TERM"},
 {t:"PID 1 e o entrypoint",x:"onde o sinal se perde",dg:"pid1",oq:"O primeiro processo do container, que recebe os sinais.",ps:"Explica o container que demora a parar.",cf:"Com CMD em forma de texto, quem recebe é o shell, e a sua aplicação pode nem ficar sabendo. Com a lista [\"java\",\"-jar\",\"app.jar\"], ela recebe direto.",map:[["Docker e Kubernetes","O ciclo de vida do pod, o grace period e o preStop no detalhe."],["Spring","Graceful shutdown do Spring Boot e o que ele fecha."]],ex:"# ERRADO — sh vira PID 1 e engole o sinal\nCMD java -jar app.jar\n\n# CERTO — a JVM e o PID 1\nCMD [\"java\",\"-jar\",\"app.jar\"]\n\n# quando precisar mesmo de shell, passe a bola com exec:\n# CMD [\"sh\",\"-c\",\"exec java -jar app.jar\"]"},
 {t:"Primeiro e segundo plano",x:"jobs, nohup e o processo que morreu junto",oq:"Deixar um programa rodando e continuar usando o terminal.",ps:"Entender por que ele para quando você fecha a janela.",cf:"&amp; põe em segundo plano, e nohup faz continuar depois de fechar. Para algo que precisa ficar sempre no ar, crie um serviço.",ex:"comando &          # segundo plano\njobs               # lista os jobs deste shell\nfg %1              # traz para o primeiro plano\nCtrl+Z             # suspende (SIGTSTP)\nbg                 # continua em segundo plano\n\nnohup ./demorado.sh > saida.log 2>&1 &"},
 {t:"Limites e o OOM killer",x:"quem escolhe quem morre",oq:"Quando falta memória, o sistema escolhe um processo e mata.",ps:"Explica o código 137 sem nenhum erro no log.",cf:"137 é 128 mais 9, o sinal KILL. A aplicação não tem tempo de escrever nada. Procure no dmesg da máquina ou no kubectl describe pod.",ex:"dmesg -T | grep -i \"killed process\"\nkubectl describe pod meu-pod | grep -A3 \"Last State\"\n\n# Exit Code 137 = 128 + 9 (SIGKILL)\n# Exit Code 143 = 128 + 15 (SIGTERM)"}
]},
{g:"04",n:"Entrada, saída e pipes",s:"os três descritores e a filosofia que sustenta tudo",c:"var(--orange)",cs:"var(--orange-soft)",items:[
 {t:"Os três descritores",x:"0, 1 e 2",dg:"fd",oq:"Todo programa tem uma entrada (0), uma saída (1) e uma saída de erros (2).",ps:"Separar o resultado das mensagens de erro.",cf:"O sinal &gt; guarda só a saída 1. O erro continua na tela. Para guardar o erro, use 2&gt;.",ex:"cmd > saida.txt        # so o stdout\ncmd 2> erros.txt       # so o stderr\ncmd > tudo.txt 2>&1    # os dois no mesmo lugar\ncmd &> tudo.txt        # atalho do bash para o de cima\ncmd 2>/dev/null        # descarta o erro"},
 {t:"A ordem do 2>&1",x:"o detalhe que inverte o resultado",oq:"Mandar os erros para o mesmo lugar da saída.",ps:"Na ordem errada, o erro não vai para o arquivo.",cf:"Certo: cmd &gt; arquivo 2&gt;&amp;1. Errado: cmd 2&gt;&amp;1 &gt; arquivo. O shell lê da esquerda para a direita, então primeiro diga para onde vai a saída.",ex:"cmd > f 2>&1     # OS DOIS no arquivo\ncmd 2>&1 > f     # erro na TELA, saida no arquivo\n\n# e o caso que aparece em cron:\n0 3 * * * /script.sh >> /var/log/s.log 2>&1"},
 {t:"Pipes",x:"a filosofia Unix em um caractere",dg:"pipe",oq:"A saída de um programa vira a entrada do próximo.",ps:"Juntar comandos pequenos para responder uma pergunta.",cf:"Eles rodam ao mesmo tempo. Só a saída normal passa. Para incluir os erros, use 2&gt;&amp;1 antes do |.",ex:"cat app.log | grep ERRO | sort | uniq -c | sort -rn | head\n\n# o codigo de saida do pipe e o do ULTIMO comando.\n# para pegar a falha de qualquer etapa:\nset -o pipefail"},
 {t:"tee e /dev/null",x:"ver e gravar ao mesmo tempo",oq:"tee mostra na tela e grava no arquivo. /dev/null joga fora.",ps:"Acompanhar e guardar ao mesmo tempo.",cf:"sudo echo x &gt; arquivo falha, porque quem abre o arquivo é o seu shell, sem permissão. Use echo x | sudo tee arquivo.",ex:"./build.sh 2>&1 | tee build.log        # ve e grava\n./build.sh | tee -a build.log          # acrescenta\n\n# o caso do sudo:\necho \"linha\" | sudo tee -a /etc/hosts > /dev/null"}
]},
{g:"05",n:"O trio do texto",s:"grep, sed e awk — e a montagem que resolve",c:"var(--pink)",cs:"var(--pink-soft)",items:[
 {t:"grep",x:"o primeiro passo de toda investigação",oq:"Mostra só as linhas que têm o texto que você procura.",ps:"Achar o erro no meio de um log enorme.",cf:"-i ignora maiúsculas, -v mostra as que não têm, -r procura nas pastas e -C 3 mostra três linhas em volta. Ponha o texto entre aspas.",ex:"grep -i \"erro\" app.log\ngrep -C 3 \"OutOfMemory\" app.log     # com contexto\ngrep -rn \"TODO\" src/                # recursivo, com linha\ngrep -v \"DEBUG\" app.log             # tudo MENOS debug\ngrep -c \"ERRO\" app.log              # so conta"},
 {t:"sed",x:"substituição em fluxo",oq:"Troca textos sem abrir o arquivo.",ps:"Mudar a mesma coisa em muitas linhas.",cf:"s/antigo/novo/g troca todas da linha. Para caminhos, use | no lugar da barra. Com -i, ele muda o arquivo, então use -i.bak para ter uma cópia.",ex:"sed 's/antigo/novo/g' arquivo.txt          # imprime\nsed -i.bak 's/antigo/novo/g' arquivo.txt   # altera, com backup\nsed -n '10,20p' arquivo.txt                # so as linhas 10 a 20\nsed '/^#/d' config.conf                    # remove comentarios\n\nsed 's|/caminho/antigo|/caminho/novo|g' f  # separador alternativo"},
 {t:"awk",x:"colunas e agregação",oq:"Trabalha com as colunas de cada linha.",ps:"Somar e contar direto no terminal.",cf:"$1 é a primeira coluna, e $NF, a última. O bloco END roda no fim e mostra o total. Ele entende vários espaços seguidos, e o cut não.",ex:"awk '{print $1, $NF}' arquivo\nawk -F',' '{soma+=$3} END {print soma}' vendas.csv\nawk '$3 > 100 {print}' dados.txt\nawk '{c[$1]++} END {for(k in c) print c[k], k}' log | sort -rn"},
 {t:"A montagem",x:"sort, uniq, cut, wc, xargs",oq:"Comandos pequenos que se juntam: ordenar, contar, cortar.",ps:"Responder \"qual IP mais acessou\" em uma linha.",cf:"uniq só junta linhas vizinhas, então use sort antes. Depois, sort -rn põe os maiores no começo.",caso:"A pergunta “quais os 10 IPs que mais bateram na API hoje” é uma linha só, e ela resume esta parte inteira: recorta a coluna, ordena, conta repetição, ordena pelo contador, pega os dez primeiros.",ex:"awk '{print $1}' access.log | sort | uniq -c | sort -rn | head -10\n\nwc -l app.log                    # quantas linhas\ncut -d',' -f1,3 dados.csv        # colunas 1 e 3\nls *.log | xargs gzip            # lista vira argumento"}
]},
{g:"06",n:"Disco, memória e rede",s:"os três sintomas que você vai encontrar de madrugada",c:"var(--yellow)",cs:"var(--yellow-soft)",items:[
 {t:"O disco encheu",x:"e o du não acha o culpado",dg:"disco",oq:"df diz quanto está ocupado. du soma os arquivos que ele vê.",ps:"Achar o que encheu o disco.",cf:"Se os dois não batem, alguém apagou um arquivo que um programa ainda usa. O espaço só volta quando ele fecha. lsof +L1 mostra quem é.",caso:"<code class=\"i\">df -h</code> diz 100% em <code class=\"i\">/var</code>. <code class=\"i\">du -sh /var/*</code> soma 2 GB num disco de 50. O <code class=\"i\">lsof +L1</code> mostra o culpado: um log de 46 GB apagado por um script de limpeza, com a aplicação ainda segurando o descritor. A correção é reiniciar o processo — ou, da próxima vez, <b>truncar em vez de apagar</b>.",ex:"df -h                    # por sistema de arquivos\ndf -i                    # INODES: enchem antes do espaco\n                         # em diretorio com milhoes de arquivos pequenos\ndu -sh /var/* | sort -h  # os maiores\nlsof +L1                 # apagados e ainda abertos\n\n# truncar em vez de apagar devolve o espaco na hora:\n: > /var/log/app.log"},
 {t:"A memória que parece ter acabado",x:"free baixo é saúde",dg:"conta",oq:"Pouca memória livre costuma ser normal.",ps:"Não procurar um problema que não existe.",cf:"O Linux usa a sobra para guardar arquivos e devolve quando alguém precisa. Olhe a coluna available, não a free. No container, o free mostra a máquina toda.",ex:"free -h\n#         total  usado  livre  buff/cache  disponivel\n#                              ^devolvivel  ^o que importa\n\n# o limite REAL dentro do container:\ncat /sys/fs/cgroup/memory.max          # cgroup v2\n\n# e a flag que ensinou a JVM a respeitar o cgroup:\njava -XX:MaxRAMPercentage=75 -jar app.jar"},
 {t:"A porta que não responde",x:"ss, curl, dig e lsof",oq:"Quatro perguntas para \"não conecta\".",ps:"Achar a causa sem adivinhar.",cf:"ss -tlnp: alguém está escutando? dig: o nome vira um endereço? curl -v: onde parou? Se escuta em 127.0.0.1, só a própria máquina alcança.",caso:"O serviço sobe, o log diz <i>Started on port 8080</i>, e de fora nada responde. O <code class=\"i\">ss -tlnp</code> revela <code class=\"i\">127.0.0.1:8080</code>: ele está escutando só no loopback. Dentro do container isso significa que nem o mapeamento de porta do Docker alcança.",ex:"ss -tlnp                 # TCP, escutando, numerico, com processo\nss -tnp | grep 8080      # conexoes nessa porta\n\ncurl -v http://localhost:8080/health\ncurl -sS -o /dev/null -w \"%{http_code} %{time_total}s\\n\" URL\n\ndig +short api.exemplo.com\nlsof -i :8080            # quem e o dono da porta"},
 {t:"Quem está segurando",x:"lsof, o canivete",oq:"Mostra quem está usando um arquivo ou uma porta.",ps:"Resolver \"porta em uso\" e disco que não desmonta.",cf:"-i mostra a rede, -p filtra por processo. Use sudo, senão você vê só os seus.",ex:"sudo lsof -i :5432          # quem usa a porta do Postgres\nsudo lsof -p 1234           # tudo que o processo 1234 abriu\nsudo lsof +D /mnt/dados     # quem impede o umount\nsudo lsof +L1               # apagados, ainda ocupando disco"}
]},
{g:"07",n:"systemd e logs",s:"serviço, unit e journalctl",c:"var(--blue)",cs:"var(--blue-soft)",items:[
 {t:"Serviço e unit",x:"a resposta certa para 'precisa subir sozinho'",oq:"Um programa que o Linux inicia e mantém rodando.",ps:"A aplicação volta sozinha se cair ou se a máquina reiniciar.",cf:"Um arquivo diz o que rodar, com qual usuário e quando reiniciar. start liga agora. enable liga junto com a máquina. Você costuma precisar dos dois.",ex:"systemctl status app\nsystemctl start app        # agora\nsystemctl enable app       # no boot\nsystemctl enable --now app # os dois\n\nsystemctl daemon-reload    # depois de EDITAR a unit\nsystemctl restart app      # depois de trocar o BINARIO"},
 {t:"journalctl",x:"as cinco flags que resolvem",oq:"Ver os logs dos serviços.",ps:"Tudo em um lugar só.",cf:"-u escolhe o serviço, -f acompanha, --since \"1 hour ago\" corta por tempo, -p err mostra só erros. Confira se os logs ficam guardados depois de reiniciar.",ex:"journalctl -u app -f                 # ao vivo\njournalctl -u app --since \"1 hour ago\"\njournalctl -u app -p err             # so erro e acima\njournalctl -b -1                     # o boot ANTERIOR\njournalctl --disk-usage\n\n# tornar persistente:\n# /etc/systemd/journald.conf → Storage=persistent"},
 {t:"Onde o log realmente está",x:"journal, /var/log e o stdout do container",oq:"Os três lugares em que um log pode estar.",ps:"Procurar no lugar certo de primeira.",cf:"Serviços: journalctl. Programas antigos: /var/log. Containers: a saída do programa, que o Docker ou o Kubernetes guarda. Não grave log dentro do container.",map:[["Docker e Kubernetes","Por que o log do container vai para stdout e quem o recolhe."],["Conceitos de Backend","Observabilidade: logs, métricas e traces, e o que cada um responde."]]}
]},
{g:"08",n:"Dentro do container",s:"por que as ferramentas mentem lá dentro",c:"var(--red)",cs:"var(--red-soft)",items:[
 {t:"Namespaces e cgroups",x:"o que você vê contra o que você pode",dg:"ns",oq:"Um limita o que o processo vê. O outro, quanto ele gasta.",ps:"É isso que faz um container.",cf:"Ele usa o mesmo sistema da máquina, só que com a visão cortada. Por isso, inicia rápido. E por isso, isola menos que uma máquina virtual.",map:[["Docker e Kubernetes","Namespaces, cgroups e camadas de imagem no detalhe."]]},
 {t:"As ferramentas que mentem",x:"top, free e nproc",oq:"Dentro do container, top e free mostram a máquina inteira.",ps:"Não calcular a memória com o número errado.",cf:"O limite real está em outro lugar, em /sys/fs/cgroup. As versões atuais do Java já leem esse limite. As antigas, não.",ex:"# o que a ferramenta diz (a maquina toda)\nfree -h ; nproc\n\n# o que voce REALMENTE tem (cgroup v2)\ncat /sys/fs/cgroup/memory.max\ncat /sys/fs/cgroup/cpu.max\n\n# a JVM moderna ja respeita, mas confirme:\njava -XX:+PrintFlagsFinal -version | grep MaxHeapSize"},
 {t:"Depurar sem ferramenta",x:"a imagem mínima que não tem shell",oq:"Uma imagem tão enxuta que nem shell tem.",ps:"É mais segura, mas você não consegue entrar nela.",cf:"Use kubectl debug, que põe um container com ferramentas ao lado. Não coloque ferramentas na imagem de produção.",ex:"# entra ao lado do pod, com ferramentas, sem alterar a imagem\nkubectl debug -it meu-pod --image=busybox --target=app\n\n# a partir do host, nos namespaces do processo\nsudo nsenter -t <pid> -n ss -tlnp\n\n# e o basico que quase toda imagem tem, mesmo minima:\ncat /proc/1/cmdline | tr '\\0' ' '"},
 {t:"O sistema de arquivos em camadas",x:"e o dado que some",oq:"O que o container grava some junto com ele.",ps:"Não perder os arquivos dos clientes.",cf:"A imagem não muda, e cada container ganha uma camada temporária por cima. O que precisa ficar vai para um volume ou para fora.",map:[["System Design","Os três fatores que você quebra sem perceber — e o terceiro é sempre este."],["Nuvem","Armazenamento de objetos: onde o arquivo deveria estar."]]}
]},
{g:"09",n:"Como aprender de verdade",s:"a única área em que quebrar é de graça",c:"var(--amber)",cs:"var(--amber-soft)",items:[
 {t:"O ciclo",x:"ler, consultar, quebrar, consertar",dg:"ciclo",oq:"Uma sequência para estudar, sem medo de quebrar.",ps:"Decorar uma lista de comandos não fixa.",cf:"Abra um container com docker run --rm -it debian bash. Quebre algo de propósito, descubra a causa e conserte. Se der errado, feche e abra outro."},
 {t:"Canais e cursos em português",x:"para este assunto",oq:"Fontes em português sobre Linux.",ps:"Conhecer os nomes antes de ler o man, que costuma estar em inglês.",cf:"Diolinux, LINUXtips e Fabio Akita. Em texto, o Guia Foca. Confira as opções no man da sua máquina, porque elas mudam."},
 {t:"Praticar",x:"o laboratório dos sintomas",oq:"Quatro problemas para criar e resolver.",ps:"Investigar se aprende investigando.",cf:"Apague um arquivo em uso e compare df com du. Mande TERM para dois containers. Escute só em 127.0.0.1. Ponha pouca memória e provoque o 137.",ex:"# 1 — o disco que nao volta\ndocker run --rm -it debian bash\n  dd if=/dev/zero of=/tmp/g bs=1M count=500\n  tail -f /tmp/g &        # segura o descritor\n  rm /tmp/g\n  df -h /tmp ; du -sh /tmp   # discordam\n  lsof +L1                   # o culpado\n\n# 2 — o sinal que se perde\ndocker run --name a -d imagem   # CMD shell form\ndocker stop a                   # cronometre: 10 s de espera\n\n# 4 — o 137\ndocker run --rm -m 64m imagem-java\n# morre sem excecao; o rastro esta no dmesg do host",star:true},
 {t:"Do shell ao kernel: syscalls e execução",x:"da tecla à interrupção",oq:"O que acontece quando você aperta Enter.",ps:"Saber em que etapa algo deu errado.",cf:"O shell separa as palavras, troca variáveis e o *, e pede ao sistema para rodar o programa. O sistema confere a permissão, cria o processo e liga as saídas."},
 {t:"Matriz de ferramentas, tmux e homelab",x:"produtividade e infraestrutura",oq:"Ferramentas para o dia a dia no terminal.",ps:"Trabalhar em um servidor sem medo de a conexão cair.",cf:"O tmux mantém tudo aberto quando o SSH cai. O jq lê JSON. O rsync copia só o que mudou. Em casa, uma máquina velha já serve para praticar."}
]}
];


/* ---------- render ---------- */
var nav=document.getElementById("nav");
var navMap={};
function navHead(txt){var a=document.createElement("a");a.className="sec";a.style.color="var(--soft)";a.style.marginTop="18px";a.style.fontSize=".68rem";a.textContent=txt;nav.appendChild(a);}
var flat=[];T.forEach(function(g){g.items.forEach(function(it){it._g=g;flat.push(it);});});
flat.forEach(function(it,i){it._i=i;it._id=it.t.toLowerCase().replace(/[^a-z0-9]+/g,'-');});
var KEYT="linux-terminal-completo-CL-trilha-v1";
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
  e=e.replace(/\b(if|then|else|fi|for|do|done|while|case|esac|function|return|export|local|echo|cd|exec|trap|kill|sudo|chmod|chown|grep|sed|awk|sort|uniq|cut|wc|find|xargs|ps|top|df|du|free|lsof|ss|curl|dig|systemctl|journalctl|docker|kubectl)\b/g,'<span class="k">$1</span>');
  e=e.replace(/(\$[A-Za-z_]\w*|\$\{[^}]*\})/g,'<span class="t">$1</span>');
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
var KEYM="linux-terminal-completo-CL-conteudo-v1";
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
  e=e.replace(/(\$[A-Za-z_]\w*|\$\{[^}]*\})/g,function(m){return keep("t",m);});
  e=e.replace(/\b(if|then|else|elif|fi|for|do|done|while|until|case|esac|function|return|export|local|readonly|set|trap|exec|source|echo|printf|cd|kill|sudo|su|chmod|chown|chgrp|umask|ln|ls|cat|less|head|tail|grep|egrep|sed|awk|sort|uniq|cut|tr|wc|find|xargs|tee|ps|top|htop|kill|pkill|nohup|jobs|bg|fg|df|du|free|lsof|ss|netstat|curl|wget|dig|ping|systemctl|journalctl|mount|umount|tar|gzip|docker|kubectl|nsenter)\b/g,'<span class="k">$1</span>');
  e=e.replace(/(?<!§)\b(\d[\d_]*)\b(?!§)/g,'<span class="n">$1</span>');
  e=e.replace(/§(\d+)§/g,function(_,i){return store[+i];});
  el.innerHTML=e;
}
document.querySelectorAll("section.part pre code").forEach(hl);
paint();onScroll();
(function(){
 var RK="linux-terminal-completo-CL-rev-v1";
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
