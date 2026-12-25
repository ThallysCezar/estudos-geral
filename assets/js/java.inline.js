/* Extraido de trilhas/java.html para tirar o JS do caminho critico de renderizacao.
 * Carregado com <script defer>: roda depois do HTML ser analisado, na mesma
 * ordem em que os blocos apareciam no documento.
 * Gerado por scripts/extrai-js-inline.mjs. Edite o HTML de origem, nao aqui. */

/* ---------- bloco 1 de 4 ---------- */

function W(h,inner){return '<figure class="dg"><svg viewBox="0 0 340 '+h+'" xmlns="http://www.w3.org/2000/svg">'+inner+'</svg></figure>';}
var DG={
 jvm:W(96,'<rect x="6" y="30" width="62" height="34" rx="7" class="sf"/><text x="37" y="45" class="bt">.java</text><text x="37" y="57" class="bs">código</text><path d="M68,47 L88,47" class="ln"/><path d="M88,47 L82,44 L82,50 Z" class="hd"/><text x="78" y="38" class="bs">javac</text><rect x="90" y="30" width="66" height="34" rx="7" class="sf"/><text x="123" y="45" class="bt">.class</text><text x="123" y="57" class="bs">bytecode</text><path d="M156,47 L176,47" class="ln"/><path d="M176,47 L170,44 L170,50 Z" class="hd"/><rect x="178" y="22" width="70" height="50" rx="8" class="sf"/><text x="213" y="40" class="bt">JVM</text><text x="213" y="53" class="bs">interpreta</text><text x="213" y="64" class="bs">+ JIT</text><path d="M248,47 L268,47" class="ln"/><path d="M268,47 L262,44 L262,50 Z" class="hd"/><rect x="270" y="30" width="64" height="34" rx="7" class="sf"/><text x="302" y="51" class="bt">nativo</text><text x="170" y="88" class="bs">mesmo .class roda em qualquer SO com JVM</text>'),
 mem:W(120,'<rect x="8" y="20" width="96" height="86" rx="9" class="sf"/><text x="56" y="38" class="bt">STACK</text><text x="56" y="54" class="bs">por thread</text><text x="56" y="70" class="bs">locais,</text><text x="56" y="84" class="bs">primitivos</text><text x="56" y="99" class="bs">some no return</text><rect x="120" y="20" width="120" height="86" rx="9" class="sf"/><text x="180" y="38" class="bt">HEAP</text><text x="180" y="56" class="bs">todos os objetos</text><text x="180" y="72" class="bs">compartilhado</text><text x="180" y="88" class="bs">domínio do GC</text><rect x="252" y="20" width="80" height="86" rx="9" class="sf"/><text x="292" y="38" class="bt">METASPACE</text><text x="292" y="58" class="bs">metadados</text><text x="292" y="74" class="bs">de classe</text><path d="M104,64 L118,64" class="ln dash"/><text x="111" y="58" class="bs">ref</text>'),
 hash:W(120,'<rect x="8" y="46" width="86" height="30" rx="7" class="sf"/><text x="51" y="60" class="bt">hashCode()</text><text x="51" y="71" class="bs">+ espalha</text><path d="M94,61 L112,61" class="ln"/><path d="M112,61 L106,58 L106,64 Z" class="hd"/><rect x="114" y="22" width="44" height="18" rx="4" class="bx"/><text x="136" y="35" class="bs">[0]</text><rect x="114" y="44" width="44" height="18" rx="4" class="sf"/><text x="136" y="57" class="bs">[1]</text><rect x="114" y="66" width="44" height="18" rx="4" class="bx"/><text x="136" y="79" class="bs">[2]</text><rect x="114" y="88" width="44" height="18" rx="4" class="bx"/><text x="136" y="101" class="bs">[3]</text><path d="M158,53 L176,53" class="ln"/><path d="M176,53 L170,50 L170,56 Z" class="hd"/><rect x="178" y="40" width="52" height="26" rx="6" class="sf"/><text x="204" y="57" class="bs">par A</text><path d="M230,53 L246,53" class="ln"/><path d="M246,53 L240,50 L240,56 Z" class="hd"/><rect x="248" y="40" width="52" height="26" rx="6" class="sf"/><text x="274" y="57" class="bs">par B</text><text x="236" y="82" class="bs">colisão = lista → vira árvore se ≥8</text>'),
 stream:W(96,'<rect x="6" y="34" width="52" height="30" rx="7" class="sf"/><text x="32" y="53" class="bt">fonte</text><path d="M58,49 L76,49" class="ln"/><path d="M76,49 L70,46 L70,52 Z" class="hd"/><rect x="78" y="34" width="60" height="30" rx="7" class="bx"/><text x="108" y="53" class="bt">filter</text><path d="M138,49 L156,49" class="ln"/><path d="M156,49 L150,46 L150,52 Z" class="hd"/><rect x="158" y="34" width="58" height="30" rx="7" class="bx"/><text x="187" y="53" class="bt">map</text><path d="M216,49 L234,49" class="ln"/><path d="M234,49 L228,46 L228,52 Z" class="hd"/><rect x="236" y="28" width="98" height="42" rx="8" class="sf"/><text x="285" y="46" class="bt">collect()</text><text x="285" y="60" class="bs">TERMINAL: dispara</text><text x="170" y="86" class="bs">preguiçoso: nada roda antes do terminal</text>'),
 vt:W(110,'<rect x="8" y="30" width="86" height="34" rx="8" class="sf"/><text x="51" y="46" class="bt">virtual thread</text><text x="51" y="58" class="bs">no carrier</text><path d="M94,47 L112,47" class="ln"/><path d="M112,47 L106,44 L106,50 Z" class="hd"/><text x="103" y="38" class="bs">I/O</text><rect x="114" y="30" width="90" height="34" rx="8" class="sf"/><text x="159" y="46" class="bt">desmonta</text><text x="159" y="58" class="bs">pilha → heap</text><path d="M204,47 L222,47" class="ln"/><path d="M222,47 L216,44 L216,50 Z" class="hd"/><rect x="224" y="30" width="108" height="34" rx="8" class="sf"/><text x="278" y="46" class="bt">carrier livre</text><text x="278" y="58" class="bs">roda outra VT</text><path d="M278,64 C278,88 51,88 51,66" class="ln dash"/><path d="M51,66 L48,72 L54,72 Z" class="hd"/><text x="165" y="100" class="bs">terminou o I/O → remonta e continua</text>'),
 jmm:W(110,'<rect x="6" y="28" width="94" height="46" rx="8" class="sf"/><text x="53" y="46" class="bt">Thread A</text><text x="53" y="62" class="bs">pronto = true</text><rect x="122" y="34" width="96" height="34" rx="8" class="bx"/><text x="170" y="49" class="bt">memória</text><text x="170" y="61" class="bs">principal</text><rect x="240" y="28" width="94" height="46" rx="8" class="sf"/><text x="287" y="46" class="bt">Thread B</text><text x="287" y="62" class="bs">cache: false</text><path d="M100,50 L120,50" class="ln dash"/><path d="M218,50 L238,50" class="ln dash"/><text x="170" y="94" class="bs">sem volatile/lock: B pode nunca ver a mudança</text>'),
 cas:W(104,'<rect x="8" y="20" width="104" height="26" rx="6" class="sf"/><text x="60" y="37" class="bs">lê valor atual (X)</text><path d="M60,46 L60,58" class="ln"/><path d="M60,58 L57,52 L63,52 Z" class="hd"/><rect x="8" y="58" width="104" height="26" rx="6" class="sf"/><text x="60" y="75" class="bs">CAS(X → Y)</text><path d="M112,66 L146,44" class="ln"/><path d="M112,74 L146,90" class="ln dash"/><rect x="148" y="30" width="100" height="26" rx="6" class="sf"/><text x="198" y="47" class="bs">sucesso ✓</text><rect x="148" y="78" width="100" height="26" rx="6" class="bx"/><text x="198" y="95" class="bs">falhou → repete</text><path d="M248,91 C300,91 300,33 60,20" class="ln dash"/>'),
 gc:W(104,'<rect x="8" y="30" width="150" height="46" rx="9" class="sf"/><text x="83" y="24" class="bs">YOUNG (coleta barata)</text><rect x="16" y="40" width="80" height="26" rx="5" class="bx"/><text x="56" y="57" class="bs">Eden</text><rect x="102" y="40" width="24" height="26" rx="4" class="bx"/><text x="114" y="57" class="bs">S0</text><rect x="130" y="40" width="22" height="26" rx="4" class="bx"/><text x="141" y="57" class="bs">S1</text><path d="M158,53 L180,53" class="ln"/><path d="M180,53 L174,50 L174,56 Z" class="hd"/><text x="169" y="44" class="bs">sobreviveu</text><rect x="182" y="30" width="150" height="46" rx="9" class="sf"/><text x="257" y="24" class="bs">OLD (coleta cara)</text><text x="257" y="57" class="bs">vida longa · full GC</text><text x="170" y="94" class="bs">a maioria dos objetos morre jovem</text>'),
 erase:W(96,'<rect x="8" y="18" width="140" height="24" rx="6" class="sf"/><text x="78" y="34" class="bs">List&lt;String&gt;</text><rect x="8" y="48" width="140" height="24" rx="6" class="sf"/><text x="78" y="64" class="bs">List&lt;Integer&gt;</text><path d="M150,30 L182,42" class="ln"/><path d="M150,60 L182,48" class="ln"/><rect x="186" y="32" width="146" height="26" rx="7" class="sf"/><text x="259" y="49" class="bt">List (crua)</text><text x="170" y="86" class="bs">em runtime o tipo some — daí as limitações</text>'),
 cl:W(90,'<rect x="6" y="30" width="70" height="30" rx="7" class="sf"/><text x="41" y="49" class="bt">loading</text><path d="M76,45 L92,45" class="ln"/><path d="M92,45 L86,42 L86,48 Z" class="hd"/><rect x="94" y="30" width="76" height="30" rx="7" class="sf"/><text x="132" y="45" class="bt">linking</text><text x="132" y="56" class="bs">verifica</text><path d="M170,45 L186,45" class="ln"/><path d="M186,45 L180,42 L180,48 Z" class="hd"/><rect x="188" y="30" width="86" height="30" rx="7" class="sf"/><text x="231" y="45" class="bt">initialization</text><text x="231" y="56" class="bs">static{}</text><text x="170" y="80" class="bs">sob demanda, na 1ª vez que a classe é usada</text>'),
 jit:W(90,'<rect x="6" y="32" width="72" height="30" rx="7" class="sf"/><text x="42" y="51" class="bt">interpreta</text><path d="M78,47 L94,47" class="ln"/><path d="M94,47 L88,44 L88,50 Z" class="hd"/><rect x="96" y="32" width="52" height="30" rx="7" class="sf"/><text x="122" y="51" class="bt">C1</text><path d="M148,47 L164,47" class="ln"/><path d="M164,47 L158,44 L158,50 Z" class="hd"/><rect x="166" y="32" width="52" height="30" rx="7" class="sf"/><text x="192" y="51" class="bt">C2</text><path d="M218,47 L234,47" class="ln"/><path d="M234,47 L228,44 L228,50 Z" class="hd"/><rect x="236" y="32" width="96" height="30" rx="7" class="sf"/><text x="284" y="51" class="bt">nativo otimizado</text><text x="170" y="80" class="bs">quanto mais roda, mais rápido fica (warm-up)</text>'),
 twr:W(84,'<rect x="8" y="24" width="140" height="40" rx="8" class="sf"/><text x="78" y="42" class="bt">try (var r = open())</text><text x="78" y="56" class="bs">usa o recurso</text><path d="M148,44 L176,44" class="ln"/><path d="M176,44 L170,41 L170,47 Z" class="hd"/><rect x="178" y="24" width="154" height="40" rx="8" class="sf"/><text x="255" y="42" class="bt">close() automático</text><text x="255" y="56" class="bs">mesmo com exceção</text><text x="170" y="76" class="bs">sem finally manual, sem vazar recurso</text>'),
 opt:W(80,'<rect x="8" y="26" width="94" height="34" rx="8" class="sf"/><text x="55" y="42" class="bt">Optional&lt;User&gt;</text><text x="55" y="54" class="bs">pode ter ou não</text><path d="M102,36 L128,30" class="ln"/><path d="M102,50 L128,58" class="ln dash"/><rect x="130" y="18" width="90" height="24" rx="6" class="sf"/><text x="175" y="34" class="bs">.map().orElse()</text><rect x="130" y="48" width="90" height="24" rx="6" class="bx"/><text x="175" y="64" class="bs">empty → default</text><text x="272" y="44" class="bs">sem NPE</text>'),
 di:W(112,'<rect x="8" y="20" width="96" height="30" rx="7" class="bx"/><text x="56" y="39" class="bs">new Repo()</text><text x="56" y="62" class="bs" style="fill:var(--red)">acoplado ✗</text><rect x="8" y="72" width="96" height="30" rx="7" class="sf"/><text x="56" y="91" class="bs">inject(Repo)</text><path d="M104,87 L128,87" class="ln"/><path d="M128,87 L122,84 L122,90 Z" class="hd"/><rect x="130" y="52" width="104" height="46" rx="9" class="sf"/><text x="182" y="72" class="bt">CONTAINER</text><text x="182" y="88" class="bs">cria e entrega</text><path d="M234,75 L258,75" class="ln"/><path d="M258,75 L252,72 L252,78 Z" class="hd"/><rect x="260" y="60" width="72" height="30" rx="7" class="sf"/><text x="296" y="79" class="bs">instância</text><text x="180" y="110" class="bs">a classe declara o que precisa; alguém entrega</text>'),
 proxy:W(96,'<rect x="6" y="34" width="66" height="30" rx="7" class="sf"/><text x="39" y="53" class="bs">chamador</text><path d="M72,49 L92,49" class="ln"/><path d="M92,49 L86,46 L86,52 Z" class="hd"/><rect x="94" y="26" width="104" height="46" rx="9" class="sf"/><text x="146" y="44" class="bt">PROXY</text><text x="146" y="59" class="bs">antes / depois</text><path d="M198,49 L218,49" class="ln"/><path d="M218,49 L212,46 L212,52 Z" class="hd"/><rect x="220" y="34" width="112" height="30" rx="7" class="bx"/><text x="276" y="53" class="bs">objeto real</text><text x="170" y="88" class="bs">é assim que @Transactional, log e cache entram</text>'),
 refs:W(104,'<rect x="6" y="24" width="78" height="26" rx="6" class="sf"/><text x="45" y="41" class="bs">strong</text><text x="45" y="62" class="bs">nunca coleta</text><rect x="90" y="24" width="76" height="26" rx="6" class="bx"/><text x="128" y="41" class="bs">soft</text><text x="128" y="62" class="bs">coleta se faltar</text><text x="128" y="74" class="bs">memória</text><rect x="172" y="24" width="76" height="26" rx="6" class="bx"/><text x="210" y="41" class="bs">weak</text><text x="210" y="62" class="bs">coleta no</text><text x="210" y="74" class="bs">próximo GC</text><rect x="254" y="24" width="78" height="26" rx="6" class="bx"/><text x="293" y="41" class="bs">phantom</text><text x="293" y="62" class="bs">só avisa que</text><text x="293" y="74" class="bs">foi coletado</text><text x="170" y="96" class="bs">← mais forte · mais fácil de coletar →</text>'),
 build:W(112,'<rect x="8" y="18" width="120" height="26" rx="6" class="sf"/><text x="68" y="35" class="bs">seu pom/gradle</text><path d="M128,31 L150,31" class="ln"/><path d="M150,31 L144,28 L144,34 Z" class="hd"/><rect x="152" y="18" width="90" height="26" rx="6" class="bx"/><text x="197" y="35" class="bs">lib A v2</text><path d="M197,44 L197,62" class="ln"/><path d="M197,62 L194,56 L200,56 Z" class="hd"/><rect x="140" y="62" width="114" height="24" rx="6" class="bx"/><text x="197" y="78" class="bs">transitiva: lib C v1</text><rect x="262" y="62" width="70" height="24" rx="6" class="sf" style="stroke:var(--red)"/><text x="297" y="78" class="bs" style="fill:var(--red)">conflito!</text><path d="M254,74 L260,74" class="ln"/><text x="170" y="104" class="bs">mvn dependency:tree resolve quem trouxe o quê</text>'),
 fj:W(104,'<rect x="8" y="20" width="94" height="24" rx="6" class="sf"/><text x="55" y="36" class="bs">tarefa grande</text><path d="M55,44 L30,58 M55,44 L80,58" class="ln"/><rect x="4" y="58" width="52" height="22" rx="5" class="bx"/><text x="30" y="73" class="bs">sub 1</text><rect x="60" y="58" width="52" height="22" rx="5" class="bx"/><text x="86" y="73" class="bs">sub 2</text><rect x="140" y="30" width="60" height="22" rx="5" class="sf"/><text x="170" y="45" class="bs">fila W1</text><rect x="140" y="60" width="60" height="22" rx="5" class="bx"/><text x="170" y="75" class="bs">fila W2</text><path d="M200,45 L246,60" class="ln dash"/><path d="M246,60 L239,58 L241,65 Z" class="hd"/><rect x="248" y="48" width="84" height="26" rx="6" class="sf"/><text x="290" y="65" class="bs">rouba trabalho</text><text x="170" y="96" class="bs">work-stealing: quem ficou ocioso pega da fila alheia</text>')
};

var T=[
{g:"01",n:"Plataforma & execução",s:"o chão: como seu código vira programa",c:"var(--teal)",cs:"var(--teal-soft)",items:[
 {t:"JVM · JDK · JRE",x:"a base",oq:"A JVM é o programa que executa o seu código Java. O JDK é o pacote de quem programa: traz a JVM, o compilador e as ferramentas. A JRE é só a parte necessária para rodar.",ps:"O mesmo programa roda em Windows, Linux e Mac, desde que ali exista uma JVM.",cf:"O javac transforma o seu .java em bytecode. A JVM lê esse bytecode e, quando um trecho roda muito, traduz esse trecho para o código da própria máquina.",ex:"javac App.java   # gera App.class\njava App         # a JVM executa\njavap -c App     # ver o bytecode gerado",dg:"jvm"},
 {t:"Bytecode",x:"o meio-termo",oq:"As instruções que a JVM entende. Ficam nos arquivos .class.",ps:"O mesmo .class funciona em qualquer sistema, sem compilar de novo.",cf:"Cada instrução é um passo pequeno: pega um valor, soma, chama um método. Você pode ver essas instruções com o comando javap -c.",ex:"javap -c MinhaClasse.class\n// 0: aload_0\n// 1: invokevirtual #7"},
 {t:"ClassLoader",x:"carregamento",oq:"A parte da JVM que encontra e carrega as classes.",ps:"Uma classe só ocupa memória quando alguém precisa dela.",cf:"Primeiro lê o arquivo .class, depois confere se ele é válido e, no primeiro uso, roda o bloco static. Antes de procurar, ele pergunta ao carregador pai, e por isso ninguém troca uma classe do próprio Java.",ex:"// erro clássico: classe não achada em runtime\n// ClassNotFoundException  -> não estava no classpath\n// NoClassDefFoundError    -> estava na compilação, sumiu depois",dg:"cl"},
 {t:"JIT",x:"performance",oq:"O compilador que trabalha enquanto o programa roda.",ps:"O programa começa logo e fica mais rápido com o uso.",cf:"A JVM conta quantas vezes cada método roda. Os mais usados viram código de máquina, primeiro numa versão simples e depois numa mais otimizada. Por isso os primeiros segundos são mais lentos.",ex:"// por isso benchmark ingênuo mente:\n// as 1as execuções ainda estão interpretadas (warm-up)\n// use JMH para medir de verdade",dg:"jit"},
 {t:"Memória: stack/heap",x:"onde tudo mora",oq:"Cada thread tem a sua stack, com as variáveis dos métodos em execução. O heap é um só, compartilhado, e guarda os objetos.",ps:"Explica por que duas threads podem mexer no mesmo objeto e por que a memória enche.",cf:"A variável guarda só o endereço do objeto. Ao passar um objeto para um método, você passa uma cópia do endereço, e os dois lados veem o mesmo objeto.",ex:"int x = 10;              // valor na stack\nPedido p = new Pedido(); // ref na stack, objeto no heap",dg:"mem"},
 {t:"Garbage Collector",x:"memória",oq:"O coletor que libera a memória dos objetos que ninguém mais usa.",ps:"Você não precisa devolver memória na mão.",cf:"A maioria dos objetos dura pouco, então ele limpa com frequência a área dos novos e raramente a dos antigos. O G1 é o padrão, e o ZGC faz pausas bem menores.",ex:"// 'memory leak' em Java = referência esquecida\nstatic List<Pedido> cache = new ArrayList<>(); // nunca limpo = vaza",dg:"gc"},
 {t:"Escape analysis",x:"otimização",oq:"Uma verificação do JIT: este objeto é usado fora do método que o criou?",ps:"Criar objetos pequenos sai barato.",cf:"Se o objeto não sai do método, o JIT pode nem criá-lo: usa só os valores dele. É por isso que não vale complicar o código para evitar objetos pequenos.",ex:"// esse Point provavelmente nem é alocado:\ndouble dist(){ var p = new Point(1,2); return p.norm(); }"},
 {t:"invokedynamic",x:"como lambda vira código",oq:"Uma instrução que decide qual código chamar só na primeira vez que ela roda.",ps:"É como o Java implementa as lambdas e a junção de textos com +.",cf:"Na primeira execução, a JVM monta a chamada e guarda o resultado. As próximas vão direto. Por isso uma lambda não vira um arquivo .class a mais, como uma classe anônima vira.",ex:"// javap -c mostra:\n// invokedynamic #2, 0  // apply()Ljava/util/function/Function;\nFunction<Integer,Integer> f = x -> x*2;"},
 {t:"javaagent & instrumentation",x:"bytecode em runtime",oq:"Um programa auxiliar que altera as classes enquanto a JVM as carrega.",ps:"Ferramentas de monitoramento medem a sua aplicação sem você mudar o código.",cf:"Você liga o agente com -javaagent. Ele recebe cada classe antes de ela ser usada e pode acrescentar, por exemplo, a medição de tempo dos métodos.",ex:"java -javaagent:/opt/apm.jar -jar app.jar\n// premain(String args, Instrumentation inst)"},
 {t:"Flags da JVM & container",x:"produção",oq:"As opções que você passa ao comando java, como o limite de memória.",ps:"Em um container, um limite errado faz o sistema encerrar a aplicação.",cf:"A JVM enxerga o limite do container. Prefira MaxRAMPercentage, que acompanha esse limite, e deixe uma folga: threads e classes usam memória fora do heap.",ex:"java -XX:MaxRAMPercentage=75 \\\n     -XX:+UseG1GC \\\n     -Xlog:gc*:file=gc.log -jar app.jar"},
 {t:"jlink · jpackage · Native",x:"distribuição",oq:"Três formas de entregar o programa: o jlink monta um Java só com o necessário, o jpackage gera um instalador e o GraalVM gera um executável nativo.",ps:"Imagens menores e partida mais rápida.",cf:"O executável nativo é compilado inteiro antes de rodar e abre em milissegundos. Em troca, a compilação demora e o uso de reflection precisa ser declarado.",ex:"jlink --add-modules java.base,java.net.http \\\n      --output runtime-min\n# native-image -jar app.jar"},
 {t:"Java 25 (LTS)",x:"do 21 ao 25",oq:"A versão de suporte longo lançada em setembro de 2025.",ps:"É um bom destino para quem está no 17 ou no 21.",cf:"Uma thread virtual já não prende a do sistema dentro de um synchronized, e o ScopedValue virou definitivo. Recursos marcados como preview ainda podem mudar, então não os use em produção."}
]},
{g:"02",n:"Tipos & objetos",s:"como o compilador pensa",c:"var(--purple)",cs:"var(--purple-soft)",items:[
 {t:"equals & hashCode",x:"contrato",oq:"O equals diz se dois objetos têm o mesmo valor. O hashCode dá um número que ajuda as coleções a encontrar o objeto. O == só diz se é o mesmo objeto.",ps:"Sem os dois, um HashMap não encontra a chave que você acabou de guardar.",cf:"A regra: se dois objetos são iguais pelo equals, o hashCode precisa ser o mesmo. Escreva os dois juntos ou use um record, que já traz ambos.",ex:"// bug clássico: mutar campo do hashCode depois de inserir\nSet<P> s = new HashSet<>(); s.add(p);\np.setId(99);           // hash mudou\ns.contains(p);         // false! virou fantasma"},
 {t:"Imutabilidade",x:"design",oq:"Um objeto que não muda depois de criado.",ps:"Pode ser usado por várias threads e servir de chave sem surpresa.",cf:"Campos private e final, nenhum setter, e cópia das listas que entram e saem. Para mudar algo, você cria outro objeto. Um record já resolve boa parte.",ex:"record Cpf(String valor) {\n  Cpf { if (valor.length()!=11) throw new IllegalArgumentException(); }\n}"},
 {t:"Record",x:"dados",oq:"Uma classe feita só para carregar dados.",ps:"Uma linha substitui construtor, métodos de leitura, equals, hashCode e toString.",cf:"Os campos não podem ser trocados depois da criação. Se precisar validar, faça no construtor compacto. Atenção: uma lista dentro do record ainda pode ser alterada.",ex:"record Pedido(Long id, BigDecimal total) {\n  Pedido { Objects.requireNonNull(total); }\n}\nvar p = new Pedido(1L, TEN);\np.total();   // acessor tem o nome do campo"},
 {t:"Sealed classes",x:"hierarquia",oq:"Uma classe ou interface que lista quem pode estendê-la.",ps:"O compilador passa a conhecer todos os casos possíveis.",cf:"Com sealed e permits, um switch cobre todos os tipos sem precisar de default. Quando você cria um caso novo, o código que esqueceu dele deixa de compilar.",ex:"sealed interface Forma permits Circulo, Quadrado {}\nrecord Circulo(double r) implements Forma {}\nrecord Quadrado(double l) implements Forma {}"},
 {t:"Pattern matching",x:"expressividade",oq:"Testar o tipo de um objeto e já receber a variável pronta.",ps:"Troca a sequência de instanceof e conversão por uma linha.",cf:"Funciona no if e no switch. Com um record, você também pega os campos na mesma linha, e o when acrescenta uma condição.",ex:"String d = switch (f) {\n  case Circulo(var r) when r > 10 -> \"círculo grande\";\n  case Circulo(var r) -> \"círculo \" + r;\n  case Quadrado(var l) -> \"quadrado \" + l;\n};"},
 {t:"Generics",x:"tipos",oq:"O tipo que você informa entre sinais, como em List&lt;Pedido&gt;.",ps:"O erro de colocar o objeto errado aparece ao compilar, não em produção.",cf:"O compilador confere cada uso e faz as conversões por você. Dá para limitar o tipo: &lt;T extends Number&gt; só aceita números.",ex:"static <T extends Comparable<T>> T maior(T a, T b){\n  return a.compareTo(b) >= 0 ? a : b;\n}"},
 {t:"Type erasure",x:"pegadinha",oq:"Os tipos entre sinais existem para o compilador e somem no programa pronto.",ps:"Explica por que algumas coisas com generics não compilam.",cf:"Para a JVM, List&lt;String&gt; e List&lt;Integer&gt; são só List. Por isso não dá para escrever new T[] nem ter dois métodos que só mudam no tipo da lista.",ex:"// por isso frameworks usam esse truque:\nnew TypeReference<List<User>>(){}   // a subclasse anônima grava o tipo",dg:"erase"},
 {t:"Wildcards (PECS)",x:"variância",oq:"O ponto de interrogação em List&lt;? extends Number&gt;, que quer dizer \"lista de algum tipo de número\".",ps:"Um método passa a aceitar listas de vários tipos relacionados.",cf:"Use extends quando você só lê da lista e super quando só grava nela. A sigla PECS resume: quem produz usa extends, quem consome usa super.",ex:"static <T> void copiar(List<? extends T> origem, List<? super T> destino){\n  for (T x : origem) destino.add(x);\n}"},
 {t:"Optional",x:"ausência",oq:"Uma caixa que pode ter um valor ou estar vazia.",ps:"Avisa, no próprio tipo, que o resultado pode não existir.",cf:"Quem chama decide o que fazer no caso vazio, com orElse ou orElseThrow. Use como retorno de método, não como campo nem parâmetro.",ex:"repo.findById(id)\n    .map(Pedido::total)\n    .orElse(BigDecimal.ZERO);",dg:"opt"},
 {t:"Enum",x:"tipos fixos",oq:"Um tipo com uma lista fechada de valores, como NOVO, PAGO e ENVIADO.",ps:"Evita erros de digitação que uma String deixaria passar.",cf:"Cada valor é um objeto único e pode ter campos e métodos. O switch confere os casos, e o EnumMap guarda dados por valor com pouco custo.",ex:"enum Status {\n  PAGO(true), PENDENTE(false);\n  private final boolean fechado;\n  Status(boolean f){ this.fechado = f; }\n  boolean fechado(){ return fechado; }\n}"},
 {t:"Annotations",x:"metadados",oq:"Marcas no código, como @Override e @Entity.",ps:"Dizem ao compilador ou ao framework como tratar aquela classe ou método.",cf:"A marca sozinha não faz nada. Alguém precisa ler: o compilador, um gerador de código ou o Spring, quando a aplicação sobe.",ex:"@Retention(RUNTIME) @Target(METHOD)\n@interface Auditar { String valor(); }"},
 {t:"Reflection",x:"runtime",oq:"O código consegue examinar classes e chamar métodos pelo nome, com o programa rodando.",ps:"É assim que o Spring e o Jackson trabalham com classes que nunca viram.",cf:"O framework lista os métodos e campos da sua classe e age sobre eles. É mais lento e o compilador não confere nada, então evite no seu próprio código.",ex:"for (Method m : c.getDeclaredMethods())\n  if (m.isAnnotationPresent(Auditar.class))\n    m.invoke(instancia);"},
 {t:"Métodos de Object",x:"herdado por tudo",oq:"Os métodos que toda classe herda, como equals, hashCode e toString.",ps:"Coleções, logs e testes contam com eles.",cf:"Um toString claro ajuda muito na hora de ler um log. Evite o clone e prefira um record ou um construtor de cópia.",ex:"@Override public String toString(){\n  return \"Pedido[id=%d, total=%s]\".formatted(id, total);\n}"},
 {t:"Sobrecarga vs sobrescrita",x:"dispatch",oq:"Sobrecarga: mesmo nome, parâmetros diferentes. Sobrescrita: a subclasse troca o método da classe mãe.",ps:"Explica por que às vezes roda um método diferente do que você esperava.",cf:"Na sobrecarga, o compilador escolhe pelo tipo da variável. Na sobrescrita, a escolha é feita com o programa rodando, pelo objeto que está ali de verdade.",ex:"void f(Object o){}\nvoid f(String s){}\nObject x = \"txt\";\nf(x);   // chama f(Object) — decidido na compilação!"},
 {t:"Cópia defensiva",x:"proteção",oq:"Copiar uma lista ao receber e ao devolver.",ps:"Impede que alguém de fora mude o interior do seu objeto.",cf:"Se você guarda a mesma lista que recebeu, quem a criou continua podendo mexer nela. List.copyOf resolve nos dois sentidos.",ex:"Pedido(List<Item> itens){\n  this.itens = List.copyOf(itens);   // cópia imutável\n}\nList<Item> itens(){ return itens; }  // já é imutável"},
 {t:"null & Objects",x:"defesa",oq:"Cuidados para um valor ausente aparecer cedo.",ps:"Uma mensagem clara no começo é mais fácil de resolver do que um NullPointerException lá na frente.",cf:"Confira na entrada, com Objects.requireNonNull. E, quando não houver itens, devolva uma lista vazia em vez de null.",ex:"this.nome = Objects.requireNonNull(nome, \"nome é obrigatório\");\nreturn itens == null ? List.of() : itens;"}
]},
{g:"03",n:"Coleções",s:"as estruturas do dia a dia",c:"var(--green)",cs:"var(--green-soft)",items:[
 {t:"List · Set · Map",x:"a base",oq:"List guarda em ordem e aceita repetidos. Set não aceita repetidos. Map liga uma chave a um valor.",ps:"Escolher a certa deixa o código simples e rápido.",cf:"Pergunte o que você mais vai fazer: percorrer em ordem, saber se já existe ou achar pela chave. A resposta indica a coleção.",ex:"List<String> l = new ArrayList<>();\nSet<String> s = new HashSet<>();\nMap<Long,Pedido> m = new HashMap<>();"},
 {t:"ArrayList vs LinkedList",x:"custo",oq:"ArrayList guarda os itens lado a lado. LinkedList liga cada item ao próximo.",ps:"Na dúvida, use ArrayList.",cf:"Pegar o item 500 é imediato no ArrayList, e o LinkedList precisa caminhar até lá. Para fila ou pilha, ArrayDeque é melhor que os dois.",ex:"// fila/pilha: use ArrayDeque, não LinkedList\nDeque<Task> fila = new ArrayDeque<>();"},
 {t:"HashMap por dentro",x:"internals",oq:"Um conjunto de gavetas, e o hashCode da chave diz qual abrir.",ps:"Explica por que ele acha tão rápido e o que o deixa lento.",cf:"Se duas chaves caem na mesma gaveta, ele compara com equals. Quando passa de 75% de ocupação, dobra o número de gavetas. Um hashCode ruim põe tudo na mesma gaveta.",ex:"// se você sabe o tamanho, evite resizes:\nvar m = new HashMap<Long,Pedido>(10_000);",dg:"hash"},
 {t:"TreeMap · ordenação",x:"ordem",oq:"Um Map que mantém as chaves em ordem.",ps:"Responde perguntas de faixa, como \"os pedidos de 10 a 20\".",cf:"Guarda as chaves numa árvore. Cada busca custa um pouco mais que no HashMap, e em troca você percorre tudo já ordenado.",ex:"var t = new TreeMap<LocalDate,Venda>();\nt.subMap(inicio, fim);   // faixa\nt.firstKey();"},
 {t:"Comparable vs Comparator",x:"ordenar",oq:"Comparable é a ordem natural, definida na própria classe. Comparator é uma ordem à parte, criada para um caso.",ps:"Ordenar a mesma lista de jeitos diferentes.",cf:"Comparators se combinam: compare por data, desempate por valor com thenComparing e inverta com reversed.",ex:"lista.sort(Comparator.comparing(Pedido::data)\n        .thenComparing(Pedido::total).reversed());"},
 {t:"Coleções concorrentes",x:"threads",oq:"Coleções feitas para várias threads ao mesmo tempo.",ps:"Um HashMap comum perde dados quando duas threads gravam juntas.",cf:"O ConcurrentHashMap trava só a gaveta que está mudando. Para somar ou criar um valor, use merge ou computeIfAbsent, que fazem tudo em um passo só.",ex:"var contagem = new ConcurrentHashMap<String,Integer>();\ncontagem.merge(chave, 1, Integer::sum);   // atômico"},
 {t:"Iterator & fail-fast",x:"percorrer",oq:"O objeto que percorre uma coleção. Ele reclama se a coleção muda no meio do caminho.",ps:"O erro ConcurrentModificationException mostra o problema cedo.",cf:"Acontece até com uma thread só, quando você remove itens dentro do for. Use removeIf no lugar.",ex:"lista.removeIf(p -> p.cancelado());   // certo\n// for (P p : lista) lista.remove(p);  // CME!"},
 {t:"Coleções imutáveis",x:"segurança",oq:"Listas, conjuntos e mapas que não aceitam alteração.",ps:"Você entrega a lista a outro código sem medo de que ela mude.",cf:"List.of cria uma nova, e List.copyOf copia a que você já tem. Tentar alterar dá erro na hora, e elas não aceitam null.",ex:"static final Set<String> UF = Set.of(\"SP\",\"RJ\",\"MG\");\nvar copia = List.copyOf(originais);   // snapshot imutável"},
 {t:"EnumMap & EnumSet",x:"performance",oq:"Map e Set feitos para chaves que são enum.",ps:"Usam menos memória e são mais rápidos que as versões comuns.",cf:"Como os valores do enum são conhecidos, basta uma posição para cada um. Não há cálculo de hash nem colisão.",ex:"var porStatus = new EnumMap<Status,List<Pedido>>(Status.class);\nvar abertos = EnumSet.of(NOVO, PENDENTE);"},
 {t:"Coleções + referências fracas",x:"cache",oq:"No WeakHashMap, a entrada some quando ninguém mais usa a chave.",ps:"Guarda informação extra sobre um objeto sem impedir que ele seja limpo.",cf:"Se o valor também aponta para a chave, nada é limpo. Para um cache de verdade, com limite e prazo, use o Caffeine.",ex:"Map<Classe,Metadados> cache = new WeakHashMap<>();"}
]},
{g:"04",n:"Funcional & Streams",s:"comportamento como valor",c:"var(--blue)",cs:"var(--blue-soft)",items:[
 {t:"Lambda",x:"sintaxe",oq:"Uma função curta, sem nome, como (a, b) -&gt; a + b.",ps:"Passar um pedaço de código como parâmetro.",cf:"Ela só cabe onde se espera uma interface com um único método. As variáveis de fora que ela usa não podem mudar de valor.",ex:"Runnable r = () -> System.out.println(\"oi\");\nlista.sort((a,b) -> a.idade() - b.idade());"},
 {t:"Interfaces funcionais",x:"contratos",oq:"Interfaces com um método só, que dão tipo às lambdas.",ps:"Dizem o que a função recebe e o que devolve.",cf:"As quatro mais usadas: Function&lt;T, R&gt; transforma, Predicate&lt;T&gt; responde sim ou não, Consumer&lt;T&gt; só usa o valor e Supplier&lt;T&gt; só fornece um.",ex:"Predicate<Pedido> pago = p -> p.status() == PAGO;\nFunction<Pedido,BigDecimal> total = Pedido::total;"},
 {t:"Method reference",x:"atalho",oq:"Um jeito curto de escrever uma lambda que só chama um método, como Pedido::total.",ps:"Deixa a linha mais fácil de ler.",cf:"Serve para método estático, método de um objeto e construtor, como Pedido::new. Se a lambda faz algo a mais, mantenha a lambda.",ex:"lista.forEach(System.out::println);\nlista.stream().map(Pedido::total);"},
 {t:"Stream API",x:"pipeline",oq:"Uma sequência de passos sobre uma coleção: filtrar, transformar, juntar.",ps:"Você descreve o resultado que quer, sem escrever o laço.",cf:"Nada roda até o último passo, como toList ou count. Depois, cada item passa por todos os passos antes do próximo, e o processamento pode parar cedo.",ex:"var receita = pedidos.stream()\n    .filter(Pedido::isPago)\n    .map(Pedido::total)\n    .reduce(BigDecimal.ZERO, BigDecimal::add);",dg:"stream"},
 {t:"Collectors",x:"o poder",oq:"As receitas para juntar o resultado de um stream.",ps:"Agrupar, contar, somar ou montar um mapa em uma linha.",cf:"O groupingBy separa em grupos e aceita outra receita por dentro, por exemplo para somar o total de cada grupo.",ex:"Map<Status,Long> porStatus = pedidos.stream()\n  .collect(groupingBy(Pedido::status, counting()));"},
 {t:"Streams primitivos",x:"performance",oq:"Streams próprios para int, long e double.",ps:"Evitam criar um objeto para cada número.",cf:"O mapToInt leva a eles, e aí sum, average e max já estão prontos.",ex:"int soma = IntStream.rangeClosed(1, 100).sum();\nitens.stream().mapToInt(Item::qtd).sum();"},
 {t:"parallelStream",x:"cuidado",oq:"Um stream que divide o trabalho entre os núcleos do processador.",ps:"Acelera cálculo pesado sobre muitos dados.",cf:"Todos usam o mesmo grupo de threads da aplicação. Com listas pequenas ou chamadas de rede, costuma ficar mais lento e ainda atrapalha o resto. Meça antes.",ex:"// bom: cálculo puro em 1 milhão de itens\n// ruim: chamada HTTP dentro do map"},
 {t:"CompletableFuture",x:"assíncrono",oq:"Um resultado que ainda vai chegar.",ps:"Fazer várias chamadas ao mesmo tempo e juntar as respostas.",cf:"O thenApply transforma o resultado, o thenCombine junta dois e o allOf espera todos. Informe o seu próprio executor e sempre um tempo limite.",ex:"var preco = supplyAsync(() -> buscaPreco(id));\nvar estoque = supplyAsync(() -> buscaEstoque(id));\npreco.thenCombine(estoque, Oferta::new);"},
 {t:"flatMap",x:"achatar",oq:"Transforma cada item em vários e junta tudo em uma lista só.",ps:"Pegar os itens de todos os pedidos sem um laço dentro de outro.",cf:"O map daria um stream de streams, Stream&lt;Stream&lt;Item&gt;&gt;. O flatMap entrega Stream&lt;Item&gt;.",ex:"pedidos.stream()\n  .flatMap(p -> p.itens().stream())\n  .map(Item::sku).distinct().toList();"},
 {t:"Collector customizado",x:"avançado",oq:"A sua própria receita para juntar um stream.",ps:"Para quando as prontas não resolvem.",cf:"Você diz como começar, como somar um item e como juntar duas partes. Antes de criar uma, veja o teeing, que faz duas contas em uma passada.",ex:"var r = pedidos.stream().collect(\n  Collectors.teeing(counting(),\n    summingDouble(Pedido::valor),\n    (qtd, soma) -> new Resumo(qtd, soma)));"},
 {t:"Spliterator",x:"internals",oq:"O objeto que percorre os dados de um stream e sabe dividi-los em dois.",ps:"Explica por que um ArrayList se divide bem em paralelo e um LinkedList não.",cf:"Ele avança de item em item ou corta o que falta ao meio, para outra thread. Você raramente escreve um.",ex:"StreamSupport.stream(meuSpliterator, true)  // paralelo\n  .forEach(System.out::println);"},
 {t:"Streams infinitos",x:"lazy",oq:"Streams que geram itens sem fim, com iterate ou generate.",ps:"Produzir uma sequência aos poucos, sem guardar tudo.",cf:"Funcionam porque cada item só é criado quando alguém pede. Coloque sempre um limit ou takeWhile, ou o programa não termina.",ex:"Stream.iterate(1, n -> n*2)\n      .takeWhile(n -> n < 1000)\n      .toList();"}
]},
{g:"05",n:"Concorrência",s:"várias coisas ao mesmo tempo",c:"var(--red)",cs:"var(--red-soft)",items:[
 {t:"Thread & Runnable",x:"o básico",oq:"A thread é quem executa. O Runnable é a tarefa que ela recebe.",ps:"Fazer duas coisas ao mesmo tempo sem uma travar a outra.",cf:"Uma thread comum corresponde a uma do sistema operacional e reserva cerca de 1 MB. Criar uma por tarefa sai caro, e por isso existem os grupos de threads.",ex:"new Thread(() -> processa()).start();   // raramente é o certo\n// prefira um executor (ou virtual threads)"},
 {t:"ExecutorService",x:"pool",oq:"Um grupo de threads que recebe tarefas.",ps:"Reaproveita as threads e limita quantas trabalham juntas.",cf:"Você envia com submit e recebe um Future com o resultado. Feche no fim, com try-with-resources a partir do Java 19, e limite também a fila de espera.",ex:"try (var ex = Executors.newFixedThreadPool(8)) {\n  Future<Integer> f = ex.submit(() -> calcula());\n  f.get();\n}"},
 {t:"Java Memory Model",x:"visibilidade",oq:"As regras que dizem quando uma thread enxerga o que outra gravou.",ps:"Explica por que um laço pode nunca ver que a variável mudou.",cf:"Sem combinar nada, cada thread pode usar uma cópia antiga do valor. Sair de um synchronized ou gravar em um volatile garante que quem ler depois veja tudo.",ex:"// sem volatile isso pode girar para sempre:\nwhile (!pronto) { }   // B\npronto = true;        // A",dg:"jmm"},
 {t:"volatile",x:"visibilidade",oq:"Um campo que todas as threads enxergam sempre atualizado.",ps:"Avisar outra thread, por exemplo com um sinal de parar.",cf:"Só garante a leitura e a gravação. Um contador++ são três passos, e duas threads ainda podem perder uma soma. Para isso, use AtomicInteger.",ex:"private volatile boolean pronto;   // ok para flag\nprivate volatile int contador;     // NÃO resolve contador++"},
 {t:"synchronized",x:"exclusão",oq:"Um trecho em que só entra uma thread por vez.",ps:"Protege dados que várias threads alteram.",cf:"Quem entra pega a trava do objeto, e os outros esperam. Mantenha o trecho curto e sem chamada de rede. Até o Java 23, ele também prendia as threads virtuais.",ex:"synchronized (this) {\n  saldo += valor;   // agora é atômico e visível\n}"},
 {t:"Lock & ReentrantLock",x:"controle",oq:"Uma trava com mais opções que o synchronized.",ps:"Desistir depois de um tempo em vez de esperar para sempre.",cf:"O tryLock espera até o prazo que você der. A trava não se solta sozinha, então o unlock vai sempre no finally.",ex:"lock.lock();\ntry { saldo += v; } finally { lock.unlock(); }"},
 {t:"Atomic & CAS",x:"otimista",oq:"Números e referências que várias threads alteram sem trava.",ps:"Contadores rápidos e seguros.",cf:"A thread diz: se o valor ainda é 5, troque por 6. Se outra mudou antes, ela tenta de novo. Com muita disputa, o LongAdder é mais rápido.",ex:"var c = new AtomicInteger();\nc.incrementAndGet();          // atômico, sem lock\nref.compareAndSet(velho, novo);",dg:"cas"},
 {t:"Deadlock",x:"armadilha",oq:"Duas threads paradas, cada uma esperando a trava que a outra segura.",ps:"Reconhecer por que a aplicação travou sem erro nenhum.",cf:"Pegue as travas sempre na mesma ordem. Para descobrir, rode jcmd &lt;pid&gt; Thread.print, que mostra quem espera quem.",ex:"// A: lock(x) -> lock(y)\n// B: lock(y) -> lock(x)   <- inverteu = deadlock"},
 {t:"ThreadLocal",x:"contexto",oq:"Uma variável com um valor separado para cada thread.",ps:"Levar o usuário ou o código da requisição sem passar parâmetro.",cf:"As threads do grupo são reaproveitadas. Se você não chamar remove no fim, a próxima requisição recebe o dado da anterior.",ex:"static final ThreadLocal<String> TRACE = new ThreadLocal<>();\ntry { TRACE.set(id); ... } finally { TRACE.remove(); }"},
 {t:"Virtual Threads",x:"Java 21",oq:"Threads muito leves, criadas pela JVM.",ps:"Atender milhares de requisições que passam o tempo esperando rede ou banco.",cf:"Ao esperar, ela solta a thread do sistema para outra usar. Não acelera cálculo. E o banco continua com o mesmo limite de conexões.",ex:"try (var ex = Executors.newVirtualThreadPerTaskExecutor()) {\n  for (int i=0;i<100_000;i++) ex.submit(() -> chamaApi());\n}",dg:"vt"},
 {t:"Structured Concurrency",x:"o futuro",oq:"Várias tarefas paralelas tratadas como uma só.",ps:"Se uma falha, as outras param, e nenhuma fica perdida.",cf:"Você abre um grupo, dispara as tarefas e espera por todas. Ainda é preview no Java 25, então a forma de escrever pode mudar.",ex:"try (var scope = StructuredTaskScope.open()) {\n  var a = scope.fork(() -> buscaUser());\n  var b = scope.fork(() -> buscaPedidos());\n  scope.join();   // lança se uma falhar (API do Java 25)\n  return new Tela(a.get(), b.get());\n}"},
 {t:"ForkJoinPool",x:"dividir",oq:"Um grupo de threads feito para dividir uma tarefa grande em pedaços.",ps:"É ele que roda os streams paralelos.",cf:"Quem termina a própria fila pega trabalho da fila de outro. O grupo comum é da aplicação inteira, então não espere rede dentro dele.",ex:"class Soma extends RecursiveTask<Long> {\n  protected Long compute(){\n    if (pequeno()) return direto();\n    var e = new Soma(esq); e.fork();\n    return new Soma(dir).compute() + e.join();\n  }\n}",dg:"fj"},
 {t:"Latches, barreiras & semáforos",x:"coordenar",oq:"Ferramentas para as threads se esperarem.",ps:"Combinar o momento de seguir sem escrever essa lógica à mão.",cf:"O CountDownLatch espera um número de avisos. O CyclicBarrier reúne todas no mesmo ponto. O Semaphore limita quantas entram ao mesmo tempo.",ex:"var limite = new Semaphore(10);\nlimite.acquire();\ntry { chamaApiExterna(); } finally { limite.release(); }"},
 {t:"ReadWriteLock & StampedLock",x:"leitura x escrita",oq:"Travas que deixam muitos lerem juntos, mas só um gravar.",ps:"Dados muito lidos e pouco alterados.",cf:"Enquanto alguém grava, os leitores esperam. O StampedLock ainda tenta ler sem travar e confere depois se algo mudou. Muitas vezes o ConcurrentHashMap já basta.",ex:"long stamp = lock.tryOptimisticRead();\nvar v = valor;\nif (!lock.validate(stamp)) { /* releia com readLock */ }"},
 {t:"False sharing",x:"hardware",oq:"Duas variáveis sem relação que ficam juntas na memória do processador.",ps:"Explica um código paralelo mais lento que o comum.",cf:"O processador lê blocos de uns 64 bytes. Quando uma thread grava em uma variável, a outra perde o bloco inteiro. O LongAdder já evita isso.",ex:"// contador muito disputado:\nvar c = new LongAdder();   // evita false sharing\nc.increment(); c.sum();"},
 {t:"ScopedValue",x:"contexto moderno",oq:"Um valor que vale só dentro de um trecho e não pode ser trocado.",ps:"Faz o papel do ThreadLocal sem o risco de sobrar para outra requisição.",cf:"Você define com ScopedValue.where e roda o trecho. Ao sair, o valor some. As tarefas de um StructuredTaskScope também o enxergam.",ex:"ScopedValue.where(USUARIO, user)\n           .run(() -> processaPedido());"},
 {t:"Structured concurrency e scoped values",x:"tarefas com escopo",oq:"Juntar os dois recursos: tarefas em grupo e um valor que todas enxergam.",ps:"Consultar três serviços ao mesmo tempo, todos com o mesmo código da requisição no log.",cf:"O valor é definido por fora, e o grupo abre por dentro. Se uma tarefa falha, as outras são canceladas. Não ignore o InterruptedException, porque é ele que avisa do cancelamento."}
]},
{g:"06",n:"I/O & dados",s:"entrada, saída e formatos",c:"var(--orange)",cs:"var(--orange-soft)",items:[
 {t:"Streams de I/O",x:"clássico",oq:"InputStream e OutputStream trabalham com bytes. Reader e Writer trabalham com texto.",ps:"Ler e gravar arquivos ou dados da rede aos poucos.",cf:"Um envolve o outro: o BufferedReader lê blocos maiores do FileReader e entrega linha por linha. Abra sempre com try-with-resources.",ex:"try (var br = new BufferedReader(new FileReader(f))) {\n  br.lines().forEach(System.out::println);\n}"},
 {t:"NIO · Files & Path",x:"moderno",oq:"Path é o caminho do arquivo. Files tem as operações.",ps:"Substitui a classe File antiga, com erros mais claros.",cf:"Files.readString lê o arquivo inteiro. Files.lines lê aos poucos, boa para arquivo grande, mas precisa ser fechada.",ex:"Path p = Path.of(\"dados\",\"pedidos.csv\");\nString txt = Files.readString(p);\ntry (var linhas = Files.lines(p)) { linhas.count(); }"},
 {t:"Buffers & Channels",x:"baixo nível",oq:"O Channel move blocos de dados, e o Buffer é a área de memória onde eles ficam.",ps:"Arquivos grandes e servidores com muitas conexões.",cf:"Depois de encher o buffer, você chama flip para começar a ler dele. No dia a dia, as bibliotecas fazem isso por você.",ex:"try (var ch = FileChannel.open(p)) {\n  var buf = ByteBuffer.allocate(8192);\n  ch.read(buf); buf.flip();\n}"},
 {t:"try-with-resources",x:"segurança",oq:"Um try que fecha sozinho o que você abriu.",ps:"Nenhum arquivo ou conexão fica aberto, nem quando dá erro.",cf:"Serve para tudo que é AutoCloseable. Fecha na ordem contrária à da abertura e, se o fechamento também falhar, mantém o erro original.",ex:"try (var conn = ds.getConnection();\n     var st = conn.prepareStatement(sql)) {\n  st.execute();\n}   // fecha os dois, garantido",dg:"twr"},
 {t:"Serialização",x:"formato",oq:"Transformar um objeto em texto ou bytes, e depois voltar.",ps:"Gravar ou enviar dados a outro sistema.",cf:"Hoje se usa JSON, com o Jackson. Evite a serialização antiga do Java, porque ler um dado de fora com ela pode executar código do atacante.",ex:"var json = mapper.writeValueAsString(pedido);\nvar p = mapper.readValue(json, Pedido.class);"},
 {t:"java.time",x:"datas",oq:"As classes de data e hora do Java.",ps:"Cada situação tem a sua classe, e nenhuma muda depois de criada.",cf:"LocalDate para uma data, como o vencimento. Instant para o momento exato em que algo aconteceu. ZonedDateTime quando o fuso importa.",ex:"var vence = LocalDate.now().plusDays(30);\nvar dur = Duration.between(inicio, fim);"},
 {t:"HttpClient",x:"rede",oq:"O cliente HTTP que já vem no Java.",ps:"Chamar uma API sem instalar biblioteca.",cf:"O send espera a resposta, e o sendAsync devolve um CompletableFuture. Defina sempre o tempo limite, porque por padrão ele espera para sempre.",ex:"var c = HttpClient.newBuilder()\n  .connectTimeout(Duration.ofSeconds(2)).build();\nvar req = HttpRequest.newBuilder(uri)\n  .timeout(Duration.ofSeconds(5)).build();\nc.send(req, BodyHandlers.ofString());"},
 {t:"Charset & encoding",x:"texto",oq:"A tabela que diz como cada letra vira bytes, como o UTF-8.",ps:"Evita o acento que aparece trocado.",cf:"O problema surge quando um lado grava em uma tabela e o outro lê em outra. Desde o Java 18 o padrão é UTF-8, mas informe a tabela ao ler um arquivo antigo.",ex:"Files.readString(p, StandardCharsets.UTF_8);\nnew String(bytes, StandardCharsets.UTF_8);"},
 {t:"Regex & performance",x:"cuidado",oq:"Um padrão para procurar ou conferir texto.",ps:"Validar um CEP ou tirar um número de uma frase.",cf:"Crie o Pattern uma vez só, em uma constante. Cuidado com repetição dentro de repetição, como (a+)+, que pode travar o processador com um texto comprido.",ex:"static final Pattern CPF = Pattern.compile(\"\\\\d{11}\");\nCPF.matcher(txt).matches();"}
]},
{g:"07",n:"Erros & módulos",s:"robustez e organização",c:"var(--yellow)",cs:"var(--yellow-soft)",items:[
 {t:"Checked vs unchecked",x:"exceções",oq:"As checked o compilador obriga a tratar. As unchecked, que herdam de RuntimeException, não.",ps:"Decidir se quem chama consegue mesmo fazer algo com o erro.",cf:"Se não consegue, use unchecked e trate em um lugar só, na entrada. Checked em excesso acaba em catch vazio.",ex:"class SaldoInsuficiente extends RuntimeException {\n  SaldoInsuficiente(String m, Throwable causa){ super(m, causa); }\n}"},
 {t:"Boas práticas de exceção",x:"craft",oq:"Cuidados para um erro contar o que aconteceu.",ps:"Achar a causa pelo log, sem adivinhar.",cf:"Não deixe o catch vazio. Ao trocar uma exceção por outra, passe a original junto. Ponha na mensagem o número do pedido ou do cliente.",ex:"catch (SQLException e) {\n  throw new PedidoException(\"falha ao salvar id=\"+id, e); // causa preservada\n}"},
 {t:"JPMS (módulos)",x:"organização",oq:"Um arquivo module-info.java que diz do que o projeto precisa e o que ele mostra.",ps:"Esconde os pacotes internos de verdade.",cf:"O que não está em exports não é acessível de fora, mesmo sendo public. A maioria das aplicações Spring não usa módulos próprios.",ex:"module com.app {\n  requires java.net.http;\n  exports com.app.api;\n}"},
 {t:"Classpath & jar",x:"build",oq:"O classpath é a lista de lugares onde a JVM procura classes. O jar é um zip com elas.",ps:"Entender erros de classe não encontrada.",cf:"Se a mesma classe está em dois jars, vale a primeira que aparece. O Maven e o Gradle montam essa lista por você.",ex:"java -cp app.jar:libs/* com.app.Main\njar tf app.jar   # ver conteúdo"}
]},
{g:"08",n:"Testes & performance",s:"provar e medir",c:"var(--pink)",cs:"var(--pink-soft)",items:[
 {t:"JUnit 5",x:"testes",oq:"A ferramenta padrão para escrever testes em Java.",ps:"Mudar o código e saber na hora se algo quebrou.",cf:"Cada teste roda em um objeto novo, separado dos outros. O @ParameterizedTest repete o mesmo teste com vários valores.",ex:"@ParameterizedTest @ValueSource(ints={-1,0})\nvoid rejeitaValorInvalido(int v){\n  assertThrows(IllegalArgumentException.class, () -> new Item(v));\n}"},
 {t:"Mockito",x:"dublês",oq:"Cria objetos falsos no lugar das dependências.",ps:"Testar uma regra sem banco nem rede.",cf:"O when diz o que o objeto falso responde. O verify confere se ele foi chamado. Use para o que é externo, não para as suas classes simples.",ex:"when(repo.findById(1L)).thenReturn(Optional.of(pedido));\nvar s = new PedidoService(repo);\nassertEquals(TEN, s.total(1L));"},
 {t:"JMH",x:"benchmark",oq:"A ferramenta do próprio OpenJDK para medir trechos pequenos de código.",ps:"Um cronômetro dentro de um laço costuma dar resposta errada.",cf:"O JMH espera o código aquecer, repete em processos separados e impede que a JVM apague a conta por não usar o resultado.",ex:"@Benchmark\npublic void concat(Blackhole bh){\n  bh.consume(sb.toString());\n}"},
 {t:"Profiling (JFR)",x:"diagnóstico",oq:"O gravador de eventos que já vem na JVM.",ps:"Ver onde o tempo e a memória vão, até em produção.",cf:"Ligue com jcmd, use o sistema por alguns minutos e abra o arquivo .jfr no JDK Mission Control. O custo costuma ser baixo.",ex:"jcmd <pid> JFR.start duration=60s filename=app.jfr\njcmd <pid> Thread.print     # deadlock\njcmd <pid> GC.heap_info"},
 {t:"Heap dump & MAT",x:"vazamento",oq:"Uma foto da memória, com todos os objetos que estão nela.",ps:"Descobrir quem enche a memória.",cf:"Abra a foto no Eclipse MAT. Ele mostra os maiores objetos e quem ainda aponta para eles. O arquivo pode conter dados de clientes, então guarde com cuidado.",ex:"jcmd <pid> GC.heap_dump /tmp/app.hprof\n# abrir no Eclipse MAT -> Dominator Tree"},
 {t:"Testcontainers",x:"integração",oq:"Abre um banco ou uma fila de verdade, em container, só para o teste.",ps:"O teste roda no mesmo banco da produção.",cf:"O container sobe antes e é apagado depois. Use o mesmo para várias classes, porque subir um por classe deixa tudo lento.",ex:"@Container static PostgreSQLContainer<?> db =\n  new PostgreSQLContainer<>(\"postgres:16\");"},
 {t:"AssertJ",x:"legibilidade",oq:"Uma biblioteca para escrever as conferências do teste.",ps:"Quando falha, a mensagem diz o que veio e o que era esperado.",cf:"Depois do assertThat você encadeia: hasSize confere o tamanho, e contains procura um item. Há versões para erros, datas e arquivos.",ex:"assertThat(pedidos)\n  .hasSize(2)\n  .extracting(Pedido::status)\n  .containsExactly(PAGO, PENDENTE);"},
 {t:"Cobertura & mutação",x:"qualidade real",oq:"A cobertura mostra quais linhas os testes executaram. O teste de mutação estraga o código de propósito para ver se algum teste percebe.",ps:"Uma linha executada pode não ter sido conferida.",cf:"O PIT troca, por exemplo, &gt; por &gt;=. Se todos os testes continuam passando, falta conferir aquele limite.",ex:"mvn test jacoco:report\nmvn org.pitest:pitest-maven:mutationCoverage"}
]},
{g:"09",n:"Linguagem: cantos avançados",s:"as pegadinhas que separam quem sabe",c:"var(--java)",cs:"var(--java-soft)",items:[
 {t:"String pool & intern",x:"memória",oq:"A área onde a JVM guarda uma cópia só de cada texto escrito no código.",ps:"Explica por que == às vezes parece funcionar com String.",cf:"Dois textos iguais escritos no código são o mesmo objeto. Um texto que chega do usuário é outro. Compare sempre com equals.",ex:"\"ab\" == \"ab\";               // true  (pool)\nnew String(\"ab\") == \"ab\";   // false (objeto novo)\n// SEMPRE compare com equals"},
 {t:"Concatenação de String",x:"performance",oq:"Uma String não muda, então cada junção cria outra.",ps:"Evita um laço que fica cada vez mais lento.",cf:"Em uma linha só, use + à vontade, porque o Java otimiza. Dentro de um laço, use StringBuilder ou String.join.",ex:"var sb = new StringBuilder();\nfor (var i : itens) sb.append(i).append(';');\nsb.toString();"},
 {t:"Autoboxing & cache",x:"pegadinha",oq:"A conversão automática entre int e Integer.",ps:"Explica dois Integer iguais em que o == responde falso.",cf:"O Java reaproveita os objetos de -128 a 127. Acima disso, cada um é outro objeto. Compare com equals e prefira int quando não precisar de null.",ex:"Integer a=127, b=127;  a==b;  // true  (cache)\nInteger c=128, d=128;  c==d;  // false!\n// use equals ou primitivos"},
 {t:"Ponto flutuante & BigDecimal",x:"dinheiro",oq:"O double guarda valores aproximados. O BigDecimal guarda o valor decimal exato.",ps:"Dinheiro com double perde centavos.",cf:"Crie a partir de texto, new BigDecimal(\"0.10\"). Para comparar valores, use compareTo, porque o equals acha 2.0 diferente de 2.00.",ex:"0.1 + 0.2 == 0.3;                      // false!\nnew BigDecimal(\"2.0\").equals(new BigDecimal(\"2.00\")); // false\nnew BigDecimal(\"2.0\").compareTo(new BigDecimal(\"2.00\")) == 0; // true"},
 {t:"Overflow & Math.*Exact",x:"limites",oq:"Um int vai até cerca de 2,1 bilhões. Depois disso, vira negativo sem avisar.",ps:"Evita um total errado que ninguém percebe.",cf:"Math.addExact e multiplyExact param com erro quando não cabe. Em contas de tempo e contadores, use long.",ex:"Integer.MAX_VALUE + 1;        // -2147483648 (!)\nMath.addExact(Integer.MAX_VALUE, 1);  // lança exceção"},
 {t:"Classes internas & captura",x:"escopo",oq:"Uma classe escrita dentro de outra.",ps:"Entender um vazamento de memória difícil de ver.",cf:"Sem static, ela guarda uma ligação com o objeto de fora e o mantém na memória. Coloque static, a menos que precise mesmo do objeto de fora.",ex:"int x = 10;\nRunnable r = () -> System.out.println(x); // x deve ser efetivamente final\n// x = 20;  // isso quebraria a compilação"},
 {t:"Ordem de inicialização",x:"sutil",oq:"Primeiro os static, uma vez só. Depois os campos do objeto e, por último, o construtor.",ps:"Explica um campo que está nulo quando não deveria.",cf:"O construtor da classe mãe roda antes dos campos da filha. Se ele chamar um método que a filha trocou, esse método encontra os campos ainda vazios.",ex:"class A { A(){ init(); } void init(){} }\nclass B extends A { String s = \"x\";\n  void init(){ s.length(); } }  // NPE: s ainda é null"},
 {t:"varargs & heap pollution",x:"generics",oq:"Um método que aceita quantos argumentos você quiser, como em String...",ps:"Chamar com um, dois ou dez valores.",cf:"O Java junta tudo em um array. Com generics, o array perde o tipo e aparece um aviso. O @SafeVarargs diz que o método só lê os valores.",ex:"@SafeVarargs\nstatic <T> List<T> de(T... itens){ return List.of(itens); }"},
 {t:"Default methods & diamante",x:"interfaces",oq:"Um método com corpo dentro de uma interface.",ps:"Acrescentar um método sem quebrar quem já implementa a interface.",cf:"Se duas interfaces trazem o mesmo método pronto, a classe é obrigada a escolher, com Interface.super.metodo().",ex:"interface A { default String n(){ return \"A\"; } }\ninterface B { default String n(){ return \"B\"; } }\nclass C implements A,B { public String n(){ return A.super.n(); } }"},
 {t:"Cleaner (fim do finalize)",x:"recursos",oq:"Um aviso para agir quando um objeto é recolhido da memória.",ps:"Última proteção para quem esqueceu de fechar um recurso.",cf:"Ninguém sabe quando ele roda, nem se roda. O caminho certo é AutoCloseable com try-with-resources. O antigo finalize vai sair do Java.",ex:"static final Cleaner CLEANER = Cleaner.create();\nCLEANER.register(this, () -> liberaRecursoNativo());"}
]},
{g:"10",n:"Anotações & metaprogramação",s:"como os frameworks fazem o que fazem",c:"var(--purple)",cs:"var(--purple-soft)",items:[
 {t:"Anotações a fundo",x:"metadados",oq:"Os detalhes de uma anotação: até quando ela existe e onde pode ser usada.",ps:"Criar a sua própria sem ela sumir na hora de ler.",cf:"O @Retention precisa ser RUNTIME para o Spring enxergar. O @Target diz se vale em classe, método ou campo. Uma anotação também pode juntar outras.",ex:"@Retention(RUNTIME) @Target({METHOD,TYPE})\n@interface Auditado { String acao(); }"},
 {t:"Annotation Processor",x:"compile-time",oq:"Um programa que roda durante a compilação e cria código a partir das anotações.",ps:"O erro aparece ao compilar, e nada pesa quando o programa roda.",cf:"Ele lê as classes marcadas e escreve novos arquivos .java, que são compilados junto. O MapStruct trabalha assim.",ex:"// MapStruct gera a implementação do mapper:\n@Mapper interface PedidoMapper {\n  PedidoDTO toDto(Pedido p);\n}"},
 {t:"Lombok & MapStruct",x:"geradores",oq:"O Lombok acrescenta métodos na classe. O MapStruct escreve o código que copia dados de um objeto para outro.",ps:"Menos código repetido.",cf:"O código do MapStruct é um arquivo que você pode abrir. O do Lombok não aparece no fonte e precisa de apoio da IDE. Com records, ele faz menos falta.",ex:"@Builder @Getter\nclass Pedido { private final Long id; }\nPedido.builder().id(1L).build();"},
 {t:"Dynamic Proxy",x:"interceptação",oq:"Um objeto que a JVM cria na hora e que fica na frente do seu.",ps:"É assim que o @Transactional abre e fecha a transação sem você escrever nada.",cf:"Toda chamada passa por ele antes de chegar ao seu método. Se um método chama outro da mesma classe, não passa, e a anotação não vale.",ex:"var repo = (Repo) Proxy.newProxyInstance(cl,\n  new Class[]{Repo.class},\n  (p, m, args) -> { log(m); return exec(m,args); });",dg:"proxy"},
 {t:"ByteBuddy & ASM",x:"bytecode",oq:"Bibliotecas que escrevem bytecode.",ps:"Criar classes com o programa rodando.",cf:"O ASM trabalha instrução por instrução, e o ByteBuddy oferece um jeito mais simples. Você usa sem ver: o Mockito cria os objetos falsos com ele.",ex:"new ByteBuddy().subclass(Servico.class)\n  .method(named(\"salvar\")).intercept(...)\n  .make().load(cl);"},
 {t:"MethodHandles & VarHandle",x:"reflection rápida",oq:"Um jeito mais rápido de chamar métodos e acessar campos pelo nome.",ps:"Bibliotecas que fazem isso milhões de vezes.",cf:"O tipo é conferido uma vez, na criação, e a JVM consegue otimizar as chamadas. O VarHandle faz o mesmo com campos, inclusive entre threads.",ex:"var vh = MethodHandles.lookup()\n  .findVarHandle(Contador.class, \"n\", int.class);\nvh.compareAndSet(obj, 0, 1);"},
 {t:"ServiceLoader (SPI)",x:"plugins",oq:"O Java encontra sozinho as classes que implementam uma interface.",ps:"Acrescentar um plugin só colocando o jar no projeto.",cf:"O jar traz um arquivo em META-INF/services com o nome da classe. É assim que o JDBC acha o driver do seu banco.",ex:"ServiceLoader.load(PagamentoProvider.class)\n  .forEach(p -> registrar(p));"}
]},
{g:"11",n:"Injeção de dependência & design",s:"como montar código que se sustenta",c:"var(--teal)",cs:"var(--teal-soft)",items:[
 {t:"Inversão de Controle (IoC)",x:"princípio",oq:"A sua classe deixa de criar o que precisa e passa a receber.",ps:"Trocar uma peça sem mexer em quem a usa.",cf:"Você declara do que precisa, e o Spring cria os objetos na ordem certa e entrega prontos.",ex:"// sem IoC: você monta a cadeia inteira\nnew Service(new Repo(new DataSource(...)))\n// com IoC: você declara e recebe",dg:"di"},
 {t:"Injeção de dependência",x:"a prática",oq:"Entregar a uma classe os objetos de que ela depende.",ps:"No teste, você entrega um objeto falso.",cf:"Prefira o construtor: fica claro do que a classe precisa, e os campos podem ser final. Com @Autowired no campo, a dependência fica escondida.",ex:"class PedidoService {\n  private final PedidoRepo repo;\n  PedidoService(PedidoRepo repo){ this.repo = repo; }  // ✓\n}\nnew PedidoService(mockRepo);   // teste sem framework"},
 {t:"Container & ciclo de vida",x:"como funciona",oq:"O container é a parte do Spring que cria, liga e encerra os objetos.",ps:"Saber em que momento o seu objeto está pronto.",cf:"Ele cria, entrega as dependências, roda o @PostConstruct e só então libera o uso. Se duas classes precisam uma da outra no construtor, a aplicação não sobe.",ex:"@PostConstruct void aquecer(){ cache.load(); }\n@PreDestroy void fechar(){ pool.close(); }"},
 {t:"Escopos",x:"tempo de vida",oq:"Quanto tempo um objeto do Spring vive e com quem é dividido.",ps:"Evita que o dado de um usuário apareça para outro.",cf:"O padrão é um objeto só para a aplicação inteira. Por isso, não guarde nele dados da requisição. Existem também os que duram uma requisição ou uma sessão.",ex:"@Scope(\"prototype\")   // nova instância a cada injeção\nclass Rascunho { }"},
 {t:"Service Locator (antipadrão)",x:"contraste",oq:"A classe busca o que precisa em um lugar central, em vez de receber.",ps:"Reconhecer quando a dependência ficou escondida.",cf:"Olhando o construtor, ninguém sabe do que a classe precisa, e o teste tem de preparar esse lugar central. Receber pelo construtor resolve.",ex:"// ruim: dependência invisível\nvar repo = Locator.get(Repo.class);\n// bom: dependência no construtor"},
 {t:"SOLID",x:"princípios",oq:"Cinco princípios para organizar classes.",ps:"Ajudam a mudar uma regra sem quebrar as outras.",cf:"O mais útil para começar: cada classe com um motivo só para mudar. O último, depender de uma interface em vez da classe concreta, é a base da injeção de dependência.",ex:"interface Notificador { void enviar(Msg m); }\nclass Email implements Notificador {}\n// o serviço depende de Notificador, não de Email"},
 {t:"Builder",x:"padrão",oq:"Monta um objeto passo a passo, com o nome de cada campo.",ps:"Evita um construtor com oito parâmetros na ordem certa.",cf:"Vale quando há muitos campos opcionais. Com três ou quatro obrigatórios, um record é mais simples.",ex:"Pedido.builder()\n  .cliente(c).item(i1).item(i2)\n  .desconto(TEN).build();"},
 {t:"Strategy",x:"padrão",oq:"Cada jeito de calcular vira uma classe com a mesma interface.",ps:"Acrescentar um frete novo sem mexer nos que já existem.",cf:"O código escolhe qual usar e chama do mesmo jeito. Para casos pequenos, uma lambda em um Map&lt;Tipo, Function&gt; já basta.",ex:"interface Frete { BigDecimal calc(Pedido p); }\nMap<Tipo,Frete> estrategias;\nestrategias.get(p.tipo()).calc(p);"},
 {t:"Factory",x:"padrão",oq:"Um lugar só decide qual objeto criar.",ps:"Quem usa não precisa conhecer as classes concretas.",cf:"Muitas vezes é um método com nome claro, como List.of. Se há só uma opção, um new direto é mais simples.",ex:"static Pagamento de(Tipo t){\n  return switch(t){ case PIX -> new Pix(); case CARTAO -> new Cartao(); };\n}"},
 {t:"Decorator & Proxy",x:"padrão",oq:"Um objeto que envolve outro e tem a mesma interface.",ps:"Acrescentar log, cache ou transação sem mexer na classe original.",cf:"Ele faz a parte dele e chama o de dentro. O Decorator acrescenta algo, e o Proxy controla o acesso. É o que o Spring faz com o @Transactional.",ex:"new BufferedReader(new FileReader(f));   // decorator\n// @Transactional -> proxy gerado"},
 {t:"Observer & eventos",x:"padrão",oq:"Um objeto avisa que algo aconteceu, e outros reagem.",ps:"Quem fecha a compra não precisa conhecer quem manda o e-mail.",cf:"No Spring, publique um evento e escute com @EventListener. Para só reagir depois de gravado no banco, use @TransactionalEventListener.",ex:"publisher.publishEvent(new PedidoPago(id));\n@EventListener void aoPagar(PedidoPago e){ enviaNota(e); }"},
 {t:"Singleton (com enum)",x:"padrão",oq:"Uma classe com um único objeto na aplicação inteira.",ps:"Compartilhar algo que só pode existir uma vez.",cf:"No Spring, isso já é o padrão, sem código. Fora dele, um enum de um valor é o jeito mais seguro. Evite guardar dados que mudam ali.",ex:"enum Config {\n  INSTANCE;\n  private final Props p = carrega();\n  Props props(){ return p; }\n}"},
 {t:"Composição > herança",x:"design",oq:"Usar outro objeto por dentro, em vez de estender a classe dele.",ps:"Uma mudança na classe mãe não quebra a sua.",cf:"Pergunte se é mesmo um tipo daquilo. Um Livro é um Produto, então herdar faz sentido. Uma Pilha não é uma Lista, só usa uma por dentro.",ex:"// em vez de: class ServicoLogado extends Servico\nclass ServicoLogado implements Servico {\n  private final Servico alvo;   // compõe e delega\n}"}
]},
{g:"12",n:"Build & ecossistema",s:"como o projeto é montado e distribuído",c:"var(--yellow)",cs:"var(--yellow-soft)",items:[
 {t:"Maven",x:"build",oq:"A ferramenta que compila, testa e empacota o projeto.",ps:"Qualquer pessoa gera o mesmo resultado com o mesmo comando.",cf:"O pom.xml diz o que o projeto usa. Um comando roda todos os passos anteriores: mvn package compila, testa e depois empacota.",ex:"mvn clean package        # gera o jar\nmvn dependency:tree      # ver dependências\nmvn -DskipTests package"},
 {t:"Gradle",x:"build",oq:"Uma ferramenta como o Maven, com a configuração escrita em código.",ps:"Projetos grandes, em que recompilar tudo demora.",cf:"Ele guarda o resultado de cada tarefa e só refaz o que mudou. Em troca, a configuração livre pode ficar difícil de entender.",ex:"dependencies {\n  implementation(\"org.springframework.boot:spring-boot-starter-web\")\n  testImplementation(\"org.junit.jupiter:junit-jupiter\")\n}"},
 {t:"Dependências transitivas",x:"o problema real",oq:"As bibliotecas que vêm junto com as que você pediu.",ps:"Resolver um NoSuchMethodError, que quase sempre é versão errada.",cf:"Se duas pedem versões diferentes, o Maven fica com a mais próxima do seu projeto, não com a mais nova. O mvn dependency:tree mostra quem trouxe cada uma.",ex:"mvn dependency:tree -Dincludes=com.fasterxml.jackson\n# gradle: ./gradlew dependencies",dg:"build"},
 {t:"Scopes & BOM",x:"controle",oq:"O scope diz quando a biblioteca é usada, por exemplo só nos testes. O BOM é uma lista de versões que combinam.",ps:"Não levar o JUnit para produção nem escolher versões no chute.",cf:"Com o BOM do Spring Boot, você declara a biblioteca sem versão, e ele escolhe a testada.",ex:"<dependency>\n  <groupId>org.postgresql</groupId>\n  <artifactId>postgresql</artifactId>\n  <scope>runtime</scope>\n</dependency>"},
 {t:"Fat jar & empacotamento",x:"distribuição",oq:"Um jar que leva junto todas as bibliotecas.",ps:"Copiar um arquivo só e rodar com java -jar.",cf:"O Spring Boot guarda as bibliotecas em uma pasta dentro do jar e as abre na partida. É o jeito padrão de pôr a aplicação em um container.",ex:"java -jar app.jar\n# camadas para cache de imagem Docker:\njava -Djarmode=layertools -jar app.jar extract"},
 {t:"Versionamento semântico",x:"contrato",oq:"Três números com significado, como 2.4.1.",ps:"Saber o risco antes de atualizar.",cf:"O último corrige, o do meio acrescenta e o primeiro pode quebrar o que você usa. É uma promessa de quem publica, então rode os testes mesmo assim. SNAPSHOT ainda muda e não vai para produção.",ex:"2.4.1 -> 2.4.2  (patch: seguro)\n2.4.1 -> 3.0.0  (major: pode quebrar)"},
 {t:"Repositórios & reprodutibilidade",x:"confiança",oq:"O lugar de onde vêm as bibliotecas, como o Maven Central.",ps:"Gerar daqui a um ano o mesmo programa de hoje.",cf:"Escreva a versão exata. Empresas costumam ter um repositório próprio, que guarda cópias e barra bibliotecas com falha conhecida.",ex:"mvn versions:display-dependency-updates\nmvn dependency-check:check   # CVEs conhecidas"}
]},
{g:"13",n:"Persistência, logs & segurança",s:"o que toda aplicação real precisa",c:"var(--pink)",cs:"var(--pink-soft)",items:[
 {t:"JDBC & PreparedStatement",x:"a base",oq:"O jeito básico de o Java falar com o banco.",ps:"O JPA e o Spring Data usam o JDBC por baixo.",cf:"No PreparedStatement, o comando vai com ? e os valores vão separados. Assim, um texto digitado pelo usuário nunca vira comando. Não monte SQL juntando textos.",ex:"var ps = c.prepareStatement(\"select * from p where id=?\");\nps.setLong(1, id);          // ✓ seguro\n// \"... id=\" + id           // ✗ SQL injection"},
 {t:"Pool de conexões",x:"recurso escasso",oq:"Um conjunto de conexões abertas que a aplicação reaproveita.",ps:"Abrir uma conexão a cada consulta é lento e sobrecarrega o banco.",cf:"Quem precisa pega uma, usa e devolve. Se todas estão ocupadas, espera. Aumentar demais só passa a fila para o banco.",ex:"spring.datasource.hikari.maximum-pool-size=20\nspring.datasource.hikari.connection-timeout=3000"},
 {t:"Transações & isolamento",x:"consistência",oq:"Um grupo de alterações que entra inteiro ou não entra. O isolamento diz o quanto uma transação vê da outra.",ps:"Dinheiro não sai de uma conta sem entrar na outra.",cf:"No nível mais comum, READ COMMITTED, você só vê o que já foi confirmado, mas o valor pode mudar entre duas leituras. Níveis mais fortes evitam isso e custam mais.",ex:"@Transactional(isolation = REPEATABLE_READ,\n               readOnly = true)"},
 {t:"ORM & persistence context",x:"JPA",oq:"O ORM liga objetos a tabelas. Durante a transação, ele lembra dos objetos que carregou.",ps:"Explica um UPDATE que acontece sem você chamar save.",cf:"No fim da transação, ele compara o objeto com a cópia que tirou no começo e grava a diferença. Depois disso, buscar uma lista ligada ao objeto dá LazyInitializationException.",ex:"@Transactional void pagar(Long id){\n  var p = repo.findById(id).orElseThrow();\n  p.setStatus(PAGO);   // sem save(): dirty checking persiste\n}"},
 {t:"N+1 queries",x:"o vilão",oq:"Uma consulta para a lista e mais uma para cada item dela.",ps:"É uma causa muito comum de tela lenta.",cf:"Com 100 pedidos, são 101 idas ao banco. Peça tudo de uma vez, com JOIN FETCH, ou busque só as colunas da tela. Ligue o log de SQL para contar.",ex:"@EntityGraph(attributePaths = \"itens\")\nList<Pedido> findByStatus(Status s);"},
 {t:"Migrations (Flyway)",x:"schema",oq:"Arquivos numerados com cada mudança do banco.",ps:"Todos os ambientes ficam com as mesmas tabelas.",cf:"O Flyway roda os que faltam, em ordem, e anota os que já rodaram. Não edite um arquivo que já rodou, crie outro. Em produção, não use ddl-auto=update.",ex:"V1__cria_pedido.sql\nV2__adiciona_indice_status.sql"},
 {t:"SLF4J & Logback",x:"logs",oq:"O SLF4J é o que você chama no código. O Logback é quem grava.",ps:"Trocar quem grava sem mexer no código.",cf:"Escreva log.info(\"Pedido {}\", id). O texto só é montado se aquele nível estiver ligado. Passe a exceção como último parâmetro, para o log mostrar onde foi.",ex:"log.debug(\"pedido {} status {}\", id, status);  // ✓\n// log.debug(\"pedido \" + id);                  // ✗ concatena sempre"},
 {t:"Logs estruturados & MDC",x:"observabilidade",oq:"Cada linha do log vira um registro com campos, e o MDC acrescenta os que se repetem.",ps:"Achar todas as linhas de uma requisição com uma busca.",cf:"No começo da requisição você guarda o código dela no MDC, e ele aparece em cada linha. Limpe no fim, porque a thread será usada por outra pessoa.",ex:"MDC.put(\"traceId\", id);\ntry { processa(); } finally { MDC.clear(); }"},
 {t:"Hash de senha & cripto",x:"segurança",oq:"A senha vira um código que não dá para desfazer.",ps:"Se o banco vazar, as senhas não aparecem.",cf:"Use BCrypt ou Argon2, que são lentos de propósito e misturam um valor diferente em cada senha. MD5 e SHA são rápidos demais para isso. O que precisa voltar ao original se protege com criptografia.",ex:"var enc = new BCryptPasswordEncoder();\nvar hash = enc.encode(senha);\nenc.matches(digitada, hash);"},
 {t:"Desserialização insegura",x:"vulnerabilidade",oq:"Transformar dados de fora em objetos sem controlar quais classes podem ser criadas.",ps:"Um atacante pode usar isso para rodar código no seu servidor.",cf:"Não use a serialização antiga do Java com dados de fora. No JSON, converta para um record seu, com os campos que você espera, e valide.",ex:"// evite: ObjectInputStream.readObject() em dado externo\n// prefira JSON com tipo fixo:\nmapper.readValue(json, PedidoDTO.class);"},
 {t:"Segredos & configuração",x:"produção",oq:"Senhas e chaves ficam fora do código.",ps:"O que entra no Git fica no histórico, mesmo depois de apagado.",cf:"A aplicação lê o segredo de uma variável de ambiente ou de um cofre ao subir. Se um vazou, troque o segredo primeiro e limpe o histórico depois.",ex:"spring.datasource.password=${DB_PASSWORD}\n# valor vem do ambiente/cofre, nunca do arquivo"}
]}
,
{g:"14",n:"Como aprender de verdade",s:"o ciclo que fixa, fontes que valem e laboratórios reais",c:"var(--purple)",cs:"var(--purple-soft)",items:[
 {t:"O ciclo de aprendizado",x:"IDE e evidências",oq:"Uma sequência curta para estudar cada assunto deste site.",ps:"Você lembra melhor daquilo que usou.",cf:"Leia o assunto, rode o exemplo na IDE, quebre de propósito e veja o erro. Depois escreva com suas palavras o que aconteceu e volte alguns dias depois.",ex:"# ciclo:\n# 1. ler o conceito\n# 2. abrir a classe no debugger da IDE\n# 3. forçar exceção e inspecionar stacktrace\n# 4. sintetizar em nota atômica"},
 {t:"Canais e cursos em português",x:"fontes de credibilidade",oq:"Canais e sites para ver o mesmo assunto explicado de outro jeito.",ps:"Um vídeo ajuda quando a leitura não bastou.",cf:"Em português: RinaldoDev, DevDojo, Loiane Groner e Michelli Brito. Para confirmar um detalhe, dev.java e openjdk.org. Veja a data, porque muito material ainda é de Java 8.",ex:"# referências:\n# RinaldoDev: concorrência e Java moderno\n# DevDojo: fundamentos e estruturas de dados\n# Loiane Groner: algoritmos e Java corporativo\n# docs: dev.java, openjdk.org/jeps, baeldung.com"},
 {t:"Como pesquisar e o que praticar",x:"diagnóstico e portfólio",oq:"Como procurar a resposta de um problema e o que construir para treinar.",ps:"Ganhar autonomia quando algo quebra.",cf:"Procure pelo nome exato do erro e pela versão do Java. Para treinar, faça um projeto pequeno que use banco, arquivos e várias tarefas ao mesmo tempo, como o OrderFlow.",ex:"# busca cirúrgica:\n\"Virtual threads pinning synchronized OpenJDK 21\"\n# projetos:\n# 1. Servidor HTTP com NIO e Virtual Threads\n# 2. Mini pool JDBC com timeouts\n# 3. Motor thread-safe em memória\n# 4. Capstone OrderFlow completo"}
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
var KEYT="trilha-java-CL-v1";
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
var KEYM="roadmap-java-mestre-CL-v3";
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
 var RK="trilha-java-CL-rev-v1";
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

  /* o fio condutor genérico: o caminho sai da geometria das setas que já existem */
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

// Java Concurrency Simulator Controller
(function(){
  var lab=document.getElementById("concurrLab");
  if(!lab)return;
  var nodes=[
    document.getElementById("jn1"),
    document.getElementById("jn2"),
    document.getElementById("jn3"),
    document.getElementById("jn4"),
    document.getElementById("jn5")
  ];
  var hud=document.getElementById("concurrHud");
  var btn1=document.getElementById("btnJmmVolatile");
  var btn2=document.getElementById("btnJmmCas");
  var btn3=document.getElementById("btnJmmLoom");
  var btnReset=document.getElementById("btnJmmReset");
  var timer=null;

  function clearState(){
    if(timer)clearTimeout(timer);
    nodes.forEach(function(n){
      if(!n)return;
      n.className="cl-node";
    });
  }

  function setHud(lines){
    if(!hud)return;
    hud.innerHTML=lines.map(function(l){
      return '<div class="ch-l '+(l.cls||"ch-info")+'">'+l.txt+'</div>';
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
      {node:0, logs:[{cls:"ch-info",txt:"[Thread 1] Executa flag = true; sem volatile. Dado gravado no cache L1 local do Core 0."}], delay:700},
      {node:1, status:"warn", logs:[{cls:"ch-warn",txt:"[Core 1 / Thread 2] Executa while (!flag). Lê seu próprio cache L1 local onde flag ainda é false!"}], delay:800},
      {node:2, status:"err", logs:[{cls:"ch-err",txt:"⚠️ [Visibilidade Quebrada] Sem Memory Barrier (Happens-Before), o compilador JIT e a CPU reordenam leituras e não sincronizam os caches."}], delay:850},
      {node:3, status:"ok", logs:[{cls:"ch-ok",txt:"[Solução: volatile] Gera instrução de CPU 'lock addl' (StoreLoad barrier), forçando flush para a RAM e invalidando o cache L1 dos outros cores!"}], delay:850},
      {node:4, status:"ok", logs:[{cls:"ch-ok",txt:"✅ [Happens-Before Atendido] Thread 2 imediatamente enxerga flag == true e encerra o loop com segurança!"}], delay:500}
    ]);
  });

  if(btn2) btn2.addEventListener("click",function(){
    runScenario([
      {node:0, logs:[{cls:"ch-info",txt:"[100 Threads Concorrentes] Disparam incremento contador++ simultaneamente."}], delay:700},
      {node:1, status:"err", logs:[{cls:"ch-err",txt:"[Race Condition] count++ são 3 operações de máquina (READ, ADD, WRITE). Múltiplas threads leem o mesmo valor 42."}], delay:800},
      {node:2, status:"err", logs:[{cls:"ch-err",txt:"💥 [Lost Updates] Duas threads gravam 43 ao mesmo tempo. 1 incremento é silenciosamente perdido!"}], delay:800},
      {node:3, status:"ok", logs:[{cls:"ch-ok",txt:"[Solução: AtomicInteger] Usa Compare-And-Swap (instrução nativa 'lock cmpxchg' da CPU x86)."}], delay:850},
      {node:4, status:"ok", logs:[{cls:"ch-ok",txt:"✅ [Lock-Free Atomic] Se houver conflito, o CAS repete em loop em nanossegundos sem suspender thread no SO. Contagem final = 100 exata!"}], delay:500}
    ]);
  });

  if(btn3) btn3.addEventListener("click",function(){
    runScenario([
      {node:0, logs:[{cls:"ch-info",txt:"[Carga: 10.000 Conexões] Cada requisição faz consulta JDBC bloqueante que leva 1.5 segundo."}], delay:700},
      {node:1, status:"err", logs:[{cls:"ch-err",txt:"⚠️ [Platform Threads Legadas] 1 thread do SO = 1MB de stack nativo. 10.000 threads = 10GB RAM! SO entra em colapso com OutOfMemoryError."}], delay:850},
      {node:2, status:"ok", logs:[{cls:"ch-ok",txt:"[Java 21 Virtual Threads / Loom] Cria 10.000 virtual threads leves no heap (apenas ~1KB cada continuação)."}], delay:800},
      {node:3, status:"ok", logs:[{cls:"ch-ok",txt:"[Unmount em Blocking I/O] Ao bloquear no socket JDBC, a Virtual Thread é desmontada do Carrier Thread do SO. O Carrier Thread atende outra task!"}], delay:850},
      {node:4, status:"ok", logs:[{cls:"ch-ok",txt:"✅ [Throughput Máximo] 10.000 requisições simultâneas atendidas consumindo menos de 30MB de memória sem reatividade complexa!"}], delay:500}
    ]);
  });

  if(btnReset) btnReset.addEventListener("click",function(){
    clearState();
    setHud([{cls:"ch-info",txt:"[JVM Runtime] Escolha um cenário para disparar a análise de memória e threads..."}]);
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
