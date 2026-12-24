/* Busca (Ctrl+K) da tela inicial e do acervo: documentos e todos os topicos.
 * Os topicos vem de assets/js/indice.js, gerado por scripts/gera-indice.mjs. */
var PALETTE_DATA = [
  {t:"Técnica Pomodoro",sub:"Configurar períodos de foco, pausas e ciclo",cat:"FERRAMENTA",url:"ferramentas/pomodoro.html",cor:"var(--cyan)"},
  {t:"Java completo",sub:"Java 21, JMM, Virtual Threads, HikariCP, GC e simulador de concorrência",cat:"TRILHA",url:"trilhas/java.html",cor:"var(--cyan)"},
  {t:"Spring Boot 3",sub:"Spring Boot 3, arquitetura interna, Testcontainers e observabilidade",cat:"TRILHA",url:"trilhas/spring.html",cor:"var(--purple)"},
  {t:"Mensageria e RabbitMQ",sub:"Topologia AMQP, Dead Letter Queue, Outbox Pattern e resiliência",cat:"TRILHA",url:"trilhas/mensageria.html",cor:"var(--pink)"},
  {t:"Nuvem Multicloud",sub:"VPC CIDR Simulator, AWS/Azure/GCP matrix, IAM Least Privilege e FinOps",cat:"TRILHA",url:"trilhas/nuvem.html",cor:"var(--orange)"},
  {t:"Docker e Kubernetes",sub:"Probe Simulator (Liveness/Readiness), multi-stage builds e cgroups",cat:"TRILHA",url:"trilhas/docker-kubernetes.html",cor:"var(--lime)"},
  {t:"Arquitetura de Software",sub:"Circuit Breaker Simulator, Saga, Outbox, C4 Model e consistência",cat:"TRILHA",url:"trilhas/arquitetura.html",cor:"var(--gold)"},
  {t:"System Design completo",sub:"17 Sistemas reais, Little's Law, sharding, chaves, Bloom filter e SLAs",cat:"TRILHA",url:"trilhas/system-design.html",cor:"var(--lime)"},
  {t:"AI Engineering completo",sub:"Transformers, RoPE, Speculative Decoding, pgvector, agentes e Test Harness",cat:"TRILHA",url:"trilhas/ia.html",cor:"var(--teal)"},
  {t:"Conceitos de Backend completo",sub:"Locks, race conditions, índices, JWT e War Room",cat:"CADERNO",url:"cadernos/conceitos-backend.html",cor:"var(--gold)"},
  {t:"Biblioteca clássica",sub:"5 livros fundamentais de arquitetura e algoritmos",cat:"CADERNO",url:"cadernos/biblioteca.html",cor:"var(--purple)"},
  {t:"Linux e terminal completo",sub:"Processos, sinais, descritores, pipes e systemd",cat:"CADERNO",url:"cadernos/linux.html",cor:"var(--orange)"},
  {t:"Git em profundidade",sub:"Grafo DAG, reflog, rebase, squash e recuperação",cat:"CADERNO",url:"cadernos/git.html",cor:"var(--pink)"},
  {t:"Inglês técnico completo",sub:"Input compreensível, vocabulário e reuniões",cat:"CADERNO",url:"cadernos/ingles.html",cor:"var(--cyan)"},
  {t:"Oratória e comunicação",sub:"Defesa técnica de decisões, postmortems e SBI",cat:"CADERNO",url:"cadernos/oratoria.html",cor:"var(--gold)"},
  {t:"Governança e segurança de TI",sub:"Governança, risco, controles, IAM, privacidade e continuidade",cat:"CADERNO",url:"cadernos/governanca-seguranca.html",cor:"var(--cyan)"},
  {t:"Finanças e investimentos",sub:"Orçamento, reserva, risco, renda fixa e variável, plano por fases, aportes e fontes oficiais",cat:"CADERNO",url:"cadernos/financas-investimentos.html",cor:"var(--teal)"},
  {t:"Python para quem vem de Java",sub:"Ambiente, tipagem, Pydantic, FastAPI, pytest e ponte para IA",cat:"CADERNO",url:"cadernos/python-para-java.html",cor:"var(--orange)"},
  {t:"Micro Frontends & Native Federation",sub:"Composição, Native Federation, shell resiliente, login no shell, eventos, CSS, performance e deploy",cat:"CADERNO",url:"cadernos/micro-frontends.html",cor:"var(--cyan)"},
  {t:"Simulados",sub:"Banco de questões das certificações: treino, simulado cronometrado e caderno de erros",cat:"LAB",url:"lab/simulados.html",cor:"var(--lime)"},
  {t:"Certificações",sub:"A ordem das provas, trilha de 12 semanas (AZ-900 e AI-200), método e diferenciais",cat:"LAB",url:"lab/certificacoes.html",cor:"var(--lime)"},
  {t:"Plano de prática",sub:"Um projeto principal, o OrderFlow, em três fases e doze marcos",cat:"LAB",url:"lab/plano-de-pratica.html",cor:"var(--lime)"},
  {t:"Laboratório de projetos",sub:"Guias dos marcos do plano de prática e missões opcionais",cat:"LAB",url:"lab/projetos.html",cor:"var(--lime)"},
  {t:"Acervo",sub:"Todos os documentos e a ordem de leitura",cat:"PÁGINA",url:"acervo.html",cor:"var(--purple)"},
  {t:"Prompt Studio",sub:"Montar e revisar prompts",cat:"FERRAMENTA",url:"ferramentas/prompt-studio.html",cor:"var(--cyan)"},
  {t:"Formatador de texto",sub:"Refinar tasks, PRs e e-mails",cat:"FERRAMENTA",url:"ferramentas/refinador.html",cor:"var(--cyan)"},
  {t:"Guia de APIs",sub:"Como obter chaves gratuitas",cat:"FERRAMENTA",url:"ferramentas/tutorial-api.html",cor:"var(--cyan)"}
];

(function(){
  "use strict";
  var modal=document.getElementById("paletteScrim"),inp=document.getElementById("paletteInput"),
      res=document.getElementById("paletteResults"),botao=document.getElementById("btnPalette");
  if(!modal||!inp||!res)return;
  var LIMITE=40,sel=0,volta=null;

  function limpo(s){return s.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g,"")}
  function esc(s){return String(s).replace(/[&<>"]/g,function(c){return {"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]})}

  var itens=PALETTE_DATA.map(function(p){return {t:p.t,sub:p.sub,cat:p.cat,url:p.url,cor:p.cor,doc:true}});
  ((window.ESTUDOS_INDICE||{}).docs||[]).forEach(function(d){
    d.topicos.forEach(function(t){itens.push({t:t[1],sub:d.nome,cat:"TÓPICO",url:d.url+"#"+t[0],cor:"var(--purple)"})});
  });
  itens.forEach(function(i){i.bt=limpo(i.t);i.bs=limpo(i.sub+" "+i.cat)});

  /* Todas as palavras digitadas precisam aparecer. Titulo vale mais que descricao. */
  function buscar(txt){
    var ps=limpo(txt).split(/\s+/).filter(Boolean);
    if(!ps.length)return itens.filter(function(i){return i.doc});
    return itens.map(function(i){
      var n=0;
      for(var k=0;k<ps.length;k++){
        var a=i.bt.indexOf(ps[k]);
        if(a>-1)n+=(a===0||/\W/.test(i.bt[a-1]))?3:2;
        else if(i.bs.indexOf(ps[k])>-1)n+=1;
        else return null;
      }
      return {i:i,n:n};
    }).filter(Boolean).sort(function(a,b){return b.n-a.n}).map(function(x){return x.i});
  }

  function pintar(){
    var r=buscar(inp.value);
    sel=0;
    if(!r.length){res.innerHTML='<div class="palette-empty">Nada com "'+esc(inp.value)+'". Tente uma palavra só.</div>';return}
    res.innerHTML=r.slice(0,LIMITE).map(function(i,n){
      return '<a href="'+esc(i.url)+'" class="palette-item'+(n?"":" active")+'">'
        +'<span class="p-tag" style="color:'+i.cor+'">'+esc(i.cat)+'</span>'
        +'<div class="p-text"><span class="p-title">'+esc(i.t)+'</span><span class="p-sub">'+esc(i.sub)+'</span></div></a>';
    }).join("")+(r.length>LIMITE?'<div class="palette-empty">Mais '+(r.length-LIMITE)+' resultados. Escreva mais uma palavra para filtrar.</div>':"");
  }
  function mostrar(on){
    if(on)volta=document.activeElement;
    modal.hidden=!on;modal.classList.toggle("open",on);
    document.documentElement.style.overflow=on?"hidden":"";
    if(on){inp.value="";pintar();inp.focus()}
    else if(volta&&volta.focus)volta.focus();
  }

  inp.addEventListener("input",pintar);
  inp.addEventListener("keydown",function(e){
    var els=res.querySelectorAll(".palette-item");
    if(!els.length)return;
    if(e.key==="ArrowDown"||e.key==="ArrowUp"){
      e.preventDefault();
      els[sel].classList.remove("active");
      sel=(sel+(e.key==="ArrowDown"?1:-1)+els.length)%els.length;
      els[sel].classList.add("active");els[sel].scrollIntoView({block:"nearest"});
    }else if(e.key==="Enter"){e.preventDefault();location.href=els[sel].href}
  });
  if(botao)botao.addEventListener("click",function(){mostrar(true)});
  modal.addEventListener("click",function(e){if(e.target===modal)mostrar(false)});
  document.addEventListener("keydown",function(e){
    if((e.ctrlKey||e.metaKey)&&e.key.toLowerCase()==="k"){e.preventDefault();mostrar(modal.hidden)}
    else if(e.key==="Escape"&&!modal.hidden)mostrar(false);
  });
})();
