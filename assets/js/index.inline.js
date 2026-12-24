/* Tela inicial: os tres passos de hoje e a semana.
 * Depende de indice.js (topicos e marcos) e dados.js (progresso salvo). */

var SEM=[
 {sig:"seg",tema:"Java e Prática",cor:"var(--cyan)",doc:"trilhas/java.html",ini:"19:30",fim:"22:30",slot:"seg",
  opcoes:[
    {f:"trilhas/java.html",nome:"Java",nota:"valores, coleções, concorrência e JVM"},
    {f:"lab/projetos.html",nome:"Laboratório de projetos",nota:"missões e aquecimentos de 20 a 40 minutos"}
  ]},
 {sig:"ter",tema:"Spring e Mensageria",cor:"var(--purple)",doc:"trilhas/spring.html",ini:"19:30",fim:"22:30",slot:"ter",
  opcoes:[
    {f:"trilhas/spring.html",nome:"Spring Boot",nota:"container, proxies, transação e testes"},
    {f:"trilhas/mensageria.html",nome:"Mensageria",nota:"RabbitMQ, Kafka, DLQ e outbox"}
  ]},
 {sig:"qua",tema:"Nuvem e Linux",cor:"var(--orange)",doc:"trilhas/nuvem.html",ini:"19:30",fim:"22:30",slot:"qua",
  opcoes:[
    {f:"trilhas/nuvem.html",nome:"Nuvem",nota:"rede, identidade, custo e infraestrutura como código"},
    {f:"cadernos/linux.html",nome:"Linux e terminal",nota:"processos, sinais, permissões e diagnóstico"}
  ]},
 {sig:"qui",tema:"Docker e Git",cor:"var(--lime)",doc:"trilhas/docker-kubernetes.html",ini:"19:30",fim:"22:30",slot:"qui",
  opcoes:[
    {f:"trilhas/docker-kubernetes.html",nome:"Docker e Kubernetes",nota:"do processo isolado ao cluster"},
    {f:"cadernos/git.html",nome:"Git",nota:"o grafo de commits e como recuperar trabalho"}
  ]},
 {sig:"sex",tema:"Arquitetura e System Design",cor:"var(--gold)",doc:"trilhas/arquitetura.html",ini:"19:30",fim:"21:00",slot:"sex",
  opcoes:[
    {f:"trilhas/arquitetura.html",nome:"Arquitetura",nota:"fronteiras, DDD, consistência e decisões"},
    {f:"trilhas/system-design.html",nome:"System Design",nota:"escolher sob restrição, com números"}
  ]},
 {sig:"sáb",tema:"Comunicação e Dúvidas",cor:"var(--pink)",doc:"cadernos/ingles.html",livre:"60 a 90 min, quando der",slot:"sab",
  opcoes:[
    {f:"cadernos/ingles.html",nome:"Inglês",nota:"leitura, escuta e shadowing"},
    {f:"cadernos/oratoria.html",nome:"Oratória",nota:"defender uma decisão técnica"},
    {f:"cadernos/conceitos-backend.html",nome:"Caderno de dúvidas",nota:"locks, idempotência, JWT e índices"}
  ]},
 {sig:"dom",tema:"Inteligência Artificial",cor:"var(--purple)",doc:"trilhas/ia.html",livre:"projeto próprio e IA",slot:"dom",
  opcoes:[
    {f:"trilhas/ia.html",nome:"Engenharia de IA",nota:"do token ao agente em produção"}
  ]}
];

(function(){
  "use strict";
  function q(id){return document.getElementById(id)}
  function esc(s){return String(s).replace(/[&<>"]/g,function(c){return {"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]})}

  var dow=(new Date().getDay()+6)%7,hoje=SEM[dow];
  document.body.style.setProperty("--accent",hoje.cor);
  q("dt").textContent=new Date().toLocaleDateString("pt-BR",{weekday:"long",day:"2-digit",month:"long"});
  q("clk").textContent=hoje.livre||(hoje.ini+" às "+hoje.fim);
  q("h1").innerHTML="Hoje é <em>"+esc(hoje.tema)+"</em>.";

  /* ---------- historico: qual opcao do dia foi aberta por ultimo ---------- */
  var RK="site.index.alternancia.v1";
  function historico(slot){return Estudos.lerJson(RK)[slot]||[]}
  function registrar(slot,f){
    try{
      var r=Estudos.lerJson(RK),a=r[slot]||[];
      a.unshift({f:f,t:Date.now()});r[slot]=a.slice(0,12);
      localStorage.setItem(RK,JSON.stringify(r));
    }catch(e){}
  }
  /* A vez e da opcao parada ha mais tempo. Sem historico, vale a ordem da lista. */
  function daVez(dia){
    var h=historico(dia.slot);
    function idade(o){for(var i=0;i<h.length;i++)if(h[i].f===o.f)return i;return h.length+1}
    return dia.opcoes.slice().sort(function(a,b){return idade(b)-idade(a)})[0];
  }
  function links(dia,vez){
    return dia.opcoes.map(function(o){
      return '<a class="op'+(o===vez?" vez":"")+'" href="'+o.f+'" data-slot="'+dia.slot+'"><b>'+esc(o.nome)+'</b><span>'+esc(o.nota)+'</span></a>';
    }).join("");
  }

  /* ---------- passo 1: revisar ---------- */
  function passoRevisar(){
    var fila=Estudos.revisoes(),n=fila.length;
    if(!n){
      return '<p>Nenhuma revisão para hoje. Cada exercício que você responde volta aqui depois de 1, 3, 7, 21 e 60 dias, para não esquecer.</p>';
    }
    var lista=fila.slice(0,5).map(function(r){
      return '<li><a href="'+esc(r.url)+'">'+esc(r.t)+'</a></li>';
    }).join("");
    return '<p>'+(n===1?"Um exercício voltou":n+" exercícios voltaram")+' para você responder de memória'+(n>5?". Faça cinco e pare.":".")+'</p><ul>'+lista+'</ul>';
  }

  /* ---------- passo 2: ler ---------- */
  function passoLer(){
    var u=Estudos.lerJson("site.ultimo-topico.v1"),h="";
    if(u.url&&/^(trilhas|cadernos)\//.test(u.url)){
      h='<p>Você parou em <a href="'+esc(u.url)+'">'+esc(u.t)+'</a>.</p>';
    }else h='<p>Um tópico por noite basta. Termine pelo exercício do fim da página.</p>';
    return h+'<div class="ops">'+links(hoje,hoje.opcoes.length>1?daVez(hoje):null)+'</div>';
  }

  /* ---------- passo 3: construir ---------- */
  function passoConstruir(){
    var feitos=Estudos.lerJson("plano-pratica-v1"),ms=ESTUDOS_INDICE.marcos,m=null;
    for(var i=0;i<ms.length&&!m;i++)if(!feitos[ms[i].id])m=ms[i];
    if(!m)return '<p>Os '+ms.length+' marcos do plano estão prontos. O próximo passo é o <a href="trilhas/ia.html#t7-ancora">seu projeto próprio</a>.</p>';
    return '<p>Marco '+(+m.id.slice(1))+' de '+ms.length+' do OrderFlow: <a href="lab/plano-de-pratica.html#'+m.id+'">'+esc(m.titulo)+'</a>.</p>'
      +(m.leia.length?'<p class="leia"><span>Este marco usa:</span> '+m.leia.map(function(l){return '<a href="'+esc(l[1])+'">'+esc(l[0])+'</a>'}).join(", ")+'.</p>':"");
  }

  function pintarHoje(){
    q("passoRevisar").innerHTML=passoRevisar();
    q("passoLer").innerHTML=passoLer();
    q("passoConstruir").innerHTML=passoConstruir();
    var p=Estudos.progresso();
    q("progressMount").innerHTML='<b>'+p.topicos+'</b> de '+p.totalTopicos+' tópicos dominados<i></i><b>'+p.marcos+'</b> de '+p.totalMarcos+' marcos construídos<i></i><b>'+p.acertos+'</b> '+(p.acertos===1?"exercício acertado":"exercícios acertados");
  }

  /* ---------- a semana ---------- */
  q("wk").innerHTML=SEM.map(function(x,i){
    return '<div class="day'+(i===dow?" now":"")+'" style="--c:'+x.cor+'"><span class="sig">'+x.sig+'</span>'
      +'<div class="ops">'+links(x,null)+'</div><span class="hora">'+esc(x.livre||(x.ini+" às "+x.fim))+'</span></div>';
  }).join("");

  document.addEventListener("click",function(e){
    var a=e.target.closest("a[data-slot]");
    if(a)registrar(a.dataset.slot,a.getAttribute("href"));
  });

  pintarHoje();
  window.addEventListener("pageshow",function(e){if(e.persisted)pintarHoje()});
  window.addEventListener("storage",pintarHoje);
})();
