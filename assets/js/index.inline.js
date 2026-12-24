/* Tela inicial: a etapa do projeto para fazer hoje, a revisao, o progresso das trilhas e a semana.
 * Depende de indice.js, titulos-simples.js, orderflow-passos.js e dados.js (progresso salvo). */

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

  var dow=(new Date().getDay()+6)%7,hoje=SEM[dow],DOCS=ESTUDOS_INDICE.docs;
  function docDe(url){return DOCS.filter(function(d){return d.url===url})[0]}

  /* Cor e icone (tracos em 24x24) de cada documento. */
  var VISUAL={
    "trilhas/java.html":["#ff9a6b",'<path d="M5 9h11v6a4 4 0 0 1-4 4H9a4 4 0 0 1-4-4zM16 10h2a2.5 2.5 0 0 1 0 5h-2M9 3v3M12.5 3v3"/>'],
    "trilhas/spring.html":["#6fdc8c",'<path d="M5 19C4 9 10 5 20 4c0 10-4 16-12 14M5 21c1-5 4-8 9-10"/>'],
    "trilhas/arquitetura.html":["#ffd166",'<path d="M4 20V9l8-5 8 5v11zM9 20v-6h6v6"/>'],
    "trilhas/docker-kubernetes.html":["#5bb8ff",'<path d="M3 13h18c-1 5-4 7-9 7s-8-2-9-7zM6 9h3v4H6zM10.5 9h3v4h-3zM10.5 5h3v4h-3zM15 9h3v4h-3z"/>'],
    "trilhas/nuvem.html":["#6fe3e1",'<path d="M7 18a4 4 0 0 1-.5-8A6 6 0 0 1 18 11a3.5 3.5 0 0 1 0 7z"/>'],
    "trilhas/mensageria.html":["#b79bff",'<path d="M3 6h18v12H3zM3 7l9 6 9-6"/>'],
    "trilhas/system-design.html":["#ff8fb8",'<path d="M9 3h6v5H9zM3 16h6v5H3zM15 16h6v5h-6zM12 8v4M6 16v-4h12v4"/>'],
    "trilhas/ia.html":["#aab4ff",'<path d="M7 7h10v10H7zM10 3v4M14 3v4M10 17v4M14 17v4M3 10h4M3 14h4M17 10h4M17 14h4"/>'],
    "cadernos/git.html":["#ff8a7a",'<path d="M7 6v12M7 14c8 0 10-2 10-6"/><circle cx="7" cy="4" r="2"/><circle cx="7" cy="20" r="2"/><circle cx="17" cy="6" r="2"/>'],
    "cadernos/linux.html":["#ffd166",'<path d="M3 5h18v14H3zM7 9l3 3-3 3M12 15h5"/>'],
    "cadernos/ingles.html":["#6fe3e1",'<path d="M4 5h16v11H11l-5 4v-4H4zM8 9h8M8 12h5"/>'],
    "cadernos/oratoria.html":["#ff8fb8",'<path d="M9 4h6v9H9zM6 11a6 6 0 0 0 12 0M12 17v4M8 21h8"/>'],
    "cadernos/conceitos-backend.html":["#ffd166",'<path d="M9 9a3 3 0 1 1 4 3c-1 .5-1 1.5-1 2.5M12 18v.1"/><circle cx="12" cy="12" r="9"/>'],
    "lab/projetos.html":["#c9c9d4",'<path d="M14 6a4 4 0 0 0 5 5l-9 9-4-4 9-9z"/>'],
    "lab/certificacoes.html":["#ffd166",'<circle cx="12" cy="9" r="5.5"/><path d="M8.5 13.5L7 21l5-2.5 5 2.5-1.5-7.5"/>'],
    "lab/simulados.html":["#6fdc8c",'<path d="M5 4h14v16H5zM8.5 12l2.5 2.5 4.5-5"/>'],
    "cadernos/python-para-java.html":["#5bb8ff",'<path d="M8 7l-5 5 5 5M16 7l5 5-5 5M13.5 5l-3 14"/>'],
    "cadernos/biblioteca.html":["#ff9a6b",'<path d="M12 6c-2-1.5-5-2-8-2v14c3 0 6 .5 8 2 2-1.5 5-2 8-2V4c-3 0-6 .5-8 2zM12 6v14"/>'],
    "cadernos/micro-frontends.html":["#ff8fb8",'<path d="M4 4h7v7H4zM13 4h7v7h-7zM4 13h7v7H4zM13 13h7v7h-7z"/>'],
    "cadernos/governanca-seguranca.html":["#6fdc8c",'<path d="M12 3l8 3v6c0 5-3.5 8-8 9-4.5-1-8-4-8-9V6zM9 12l2 2 4-4"/>'],
    "cadernos/financas-investimentos.html":["#ffd166",'<path d="M4 4v16h16M7 15l4-4 3 3 6-7"/>'],
    "pomodoro":["#ff8a7a",'<circle cx="12" cy="13" r="8"/><path d="M12 9v4l2.5 2M9 2h6"/>'],
    "ferramentas/prompt-studio.html":["#b79bff",'<path d="M4 20l1-4L16 5l3 3L8 19zM14 7l3 3"/>'],
    "ferramentas/refinador.html":["#6fe3e1",'<path d="M4 6h16M4 10h10M4 14h16M4 18h10"/>'],
    "https://thallyscezar.github.io/docs-md/":["#aab4ff",'<path d="M6 3h8l4 4v14H6zM14 3v4h4M9 12h6M9 16h6"/>']
  };
  /* Cor e icone de cada fase do OrderFlow: sistema de pedidos, IA e nuvem. */
  var OBRA=[
    ["#b79bff",'<path d="M12 3l8 4v10l-8 4-8-4V7zM4 7l8 4 8-4M12 11v10"/>'],
    ["#6fe3e1",'<path d="M4 5h16v11H11l-5 4v-4H4zM8 9h8M8 12h5"/>'],
    ["#5bb8ff",'<path d="M7 18a4 4 0 0 1-.5-8A6 6 0 0 1 18 11a3.5 3.5 0 0 1 0 7z"/>']
  ];
  function visual(url){return VISUAL[url]||["#b79bff",'<path d="M5 4h14v16H5zM9 8h6M9 12h6"/>']}
  function icone(url){
    var v=visual(url);
    return '<svg class="ic" viewBox="0 0 24 24" fill="none" stroke="'+v[0]+'" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">'+v[1]+'</svg>';
  }
  /* Tres cartas com o icone do assunto entrando numa caixa. As cores vem do CSS. */
  function arte(v){
    var ic=v[1];
    function carta(x,y,r,n){
      return '<g class="carta c'+n+'" transform="translate('+x+' '+y+') rotate('+r+')"><rect width="104" height="76" rx="11"/>'
        +'<g transform="translate(27 13) scale(2.08)" fill="none" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">'+ic+'</g></g>';
    }
    return '<div class="arte"><svg viewBox="40 0 316 300" aria-hidden="true">'+carta(92,18,-14,1)+carta(214,52,10,2)+carta(120,104,-4,3)
      +'<path class="caixa" d="M60 180h276a8 8 0 0 1 8 9l-20 111H72L52 189a8 8 0 0 1 8-9z"/>'
      +'<path class="aba" d="M140 180h116l-12 26a8 8 0 0 1-7 4h-78a8 8 0 0 1-7-4z"/></svg></div>';
  }

  /* Titulo em portugues simples do topico; sem ele, vale o titulo da trilha. */
  function simples(url,id,titulo){var t=(window.ESTUDOS_TITULOS||{})[url];return t&&t[id]||titulo}

  /* ---------- progresso de um documento ---------- */
  function andamento(d){
    var f=Estudos.lerJson(d.chave),n=0,prox=-1;
    d.topicos.forEach(function(t,i){if(f[t[0]])n++;else if(prox<0)prox=i});
    return {feitos:n,total:d.topicos.length,proximo:prox,marcado:f};
  }

  /* ---------- mao na massa: a proxima etapa do OrderFlow ---------- */
  var PK="site.orderflow.passos.v1",MK="plano-pratica-v1",desfazer=null;
  function gravar(k,v){try{localStorage.setItem(k,JSON.stringify(v))}catch(e){}}
  /* A primeira etapa por fazer. Marco marcado no plano de pratica conta com todas as etapas. */
  function etapaAtual(){
    var passos=Estudos.lerJson(PK),marcos=Estudos.lerJson(MK),atual=null,feitas=0,total=0;
    ORDERFLOW_PASSOS.forEach(function(m){
      total+=m.passos.length;
      if(marcos[m.marco]){feitas+=m.passos.length;return}
      var falta=m.passos.filter(function(p){return !passos[p.id]});
      feitas+=m.passos.length-falta.length;
      if(!atual)atual={marco:m,passo:falta[0]||m.passos[m.passos.length-1]};
    });
    return {atual:atual,feitas:feitas,total:total};
  }
  function concluir(e){
    var passos=Estudos.lerJson(PK),marcos=Estudos.lerJson(MK),m=e.marco;
    desfazer={passo:e.passo.id,marco:m.marco};
    passos[e.passo.id]=true;gravar(PK,passos);
    if(m.passos.every(function(p){return passos[p.id]})){marcos[m.marco]=true;gravar(MK,marcos)}
  }
  function voltar(){
    var passos=Estudos.lerJson(PK),marcos=Estudos.lerJson(MK);
    delete passos[desfazer.passo];gravar(PK,passos);
    if(marcos[desfazer.marco]){delete marcos[desfazer.marco];gravar(MK,marcos)}
    desfazer=null;
  }
  function barra(atual){
    var feitos=Estudos.lerJson(MK);
    return '<div class="marcos" aria-hidden="true">'+ORDERFLOW_PASSOS.map(function(m){return '<i class="'+(feitos[m.marco]?"ok":m===atual?"agora":"")+'"></i>'}).join("")+'</div>';
  }
  function passoFazer(){
    var e=etapaAtual(),a=e.atual,n=a?+a.marco.marco.slice(1):12,v=OBRA[n<5?0:n<10?1:2],volta=desfazer?'<button type="button" class="outra" id="desfazer">Desfazer</button>':"";
    q("passoFazer").parentNode.style.setProperty("--c",v[0]);
    q("dt").textContent="Mão na massa: projeto OrderFlow";
    if(!a){
      q("h1").textContent="O OrderFlow está pronto";q("h1").className="";
      q("passoFazer").innerHTML='<p class="onde">Você fez as '+e.total+' etapas. Agora use o que aprendeu em um problema seu.</p>'+barra(null)+arte(v)
        +'<div class="acoes"><a class="ir" href="trilhas/ia.html#t7-ancora">Começar o meu projeto</a>'+volta+'</div>';
      q("ajuda").innerHTML='<li><a href="lab/plano-de-pratica.html">'+icone("lab/projetos.html")+'Rever o plano de prática</a></li>';
      return;
    }
    var p=a.passo,t=p.titulo;
    q("h1").textContent=t;
    q("h1").className=t.length>58?"longo":t.length>30?"medio":"";
    q("passoFazer").innerHTML='<p class="onde">Etapa '+(e.feitas+1)+' de '+e.total+(e.feitas?".":". O OrderFlow é o sistema de pedidos de uma loja. Você constrói do zero, um pedaço por vez.")+'</p>'+barra(a.marco)
      +'<ol class="tarefas">'+p.fazer.map(function(x){return '<li>'+esc(x)+'</li>'}).join("")+'</ol>'
      +'<p class="pronto"><b>Fica pronto quando</b> '+esc(p.pronto.charAt(0).toLowerCase()+p.pronto.slice(1))+'</p>'+arte(v)
      +'<div class="acoes"><button type="button" class="ir" id="concluir">Terminei esta etapa</button>'+volta+'</div>';
    q("ajuda").innerHTML=p.leia.map(function(u){
      var x=u.split("#"),d=docDe(x[0]),top=d&&d.topicos.filter(function(y){return y[0]===x[1]})[0];
      return '<li><a href="'+esc(u)+'">'+icone(x[0])+'<span>'+esc(simples(x[0],x[1],top?top[1]:u))+'</span></a></li>';
    }).join("")+'<li><a href="lab/plano-de-pratica.html#'+a.marco.marco+'">'+icone("lab/projetos.html")+'<span>Ver o plano completo</span></a></li>';
  }
  q("passoFazer").addEventListener("click",function(ev){
    var b=ev.target.closest("button");
    if(!b)return;
    if(b.id==="concluir")concluir(etapaAtual().atual);else voltar();
    pintarHoje();
    q("h1").focus();
  });

  /* ---------- revisar ---------- */
  function passoRevisar(){
    var fila=Estudos.revisoes(),n=fila.length;
    if(!n)return '<p class="nota">Nada para hoje. Cada exercício que você responde volta aqui em 1, 3, 7, 21 e 60 dias.</p>';
    return '<p class="nota">'+(n===1?"1 exercício":n+" exercícios")+', 10 min'+(n>3?". Comece por estes:":"")+'</p><ul>'
      +fila.slice(0,3).map(function(r){
        var u=String(r.url).split("#");
        return '<li><a href="'+esc(r.url)+'">'+esc(simples(u[0].split("?")[0],u[1],r.t))+'</a></li>';
      }).join("")+'</ul>';
  }

  /* ---------- trilhas ---------- */
  function anel(d,a){
    var r=27,c=2*Math.PI*r,cor=visual(d.url)[0];
    return '<svg width="62" height="62" viewBox="0 0 62 62" aria-hidden="true"><g fill="none" stroke-width="6" transform="rotate(-90 31 31)"><circle cx="31" cy="31" r="'+r+'" stroke="#363642"/>'
      +(a.feitos?'<circle cx="31" cy="31" r="'+r+'" stroke="'+cor+'" stroke-linecap="round" stroke-dasharray="'+(c*a.feitos/a.total).toFixed(1)+' '+c.toFixed(1)+'"/>':"")+'</g></svg>';
  }
  function trilhas(){
    return DOCS.filter(function(d){return d.url.indexOf("trilhas/")===0}).map(function(d){
      var a=andamento(d);
      return '<a class="trilha" href="'+d.url+'"><span class="anel">'+anel(d,a)+icone(d.url)+'</span><span><strong>'+esc(d.nome)+'</strong><span class="nota">'+a.feitos+' de '+a.total+'</span></span></a>';
    }).join("");
  }

  function pintarHoje(){
    passoFazer();
    q("passoRevisar").innerHTML=passoRevisar();
    q("trilhas").innerHTML=trilhas();
    var p=Estudos.progresso();
    q("progressMount").textContent=p.topicos+" de "+p.totalTopicos+" tópicos dominados, contando os cadernos"+(p.acertos?". "+(p.acertos===1?"1 exercício acertado":p.acertos+" exercícios acertados"):"");
  }

  /* ---------- a semana ---------- */
  q("clk").textContent="Hoje: "+(hoje.livre||(hoje.ini+" às "+hoje.fim));
  q("wk").innerHTML=SEM.map(function(x,i){
    return '<div class="day'+(i===dow?" now":"")+'"'+(i===dow?' aria-current="date"':"")+' title="'+esc(x.livre||(x.ini+" às "+x.fim))+'"><b>'+x.sig.charAt(0).toUpperCase()+x.sig.slice(1)+'</b>'
      +'<span class="icones">'+x.opcoes.map(function(o){return icone(o.f)}).join("")+'</span><div>'
      +x.opcoes.map(function(o){return '<a href="'+esc(o.f)+'">'+esc(o.nome)+'</a>'}).join("")+'</div></div>';
  }).join("");

  document.querySelectorAll(".atalhos a,.atalhos button").forEach(function(el){
    el.insertAdjacentHTML("afterbegin",icone(el.getAttribute("href")||"pomodoro"));
  });
  q("btnPomodoro").addEventListener("click",function(){
    var t=q("pomodoroToggle");
    if(!t)return;
    if(t.getAttribute("aria-expanded")!=="true")t.click();
    t.focus();
  });

  pintarHoje();
  window.addEventListener("pageshow",function(e){if(e.persisted)pintarHoje()});
  window.addEventListener("storage",pintarHoje);
})();
