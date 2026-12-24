/* Leitura de um topico por vez (trilhas e cadernos).
 *
 * O documento continua inteiro no HTML; este script so escolhe o que mostrar, pelo endereco:
 *   sem ancora ou #p3   lista de topicos (a parte, se houver, fica em foco)
 *   #g2                 so o topico g2, com anterior e proximo
 *   #trilha             o mapa de revisao
 * "Pagina inteira" desliga tudo e volta ao documento corrido.
 * Precisa rodar depois do script da pagina, que monta a barra lateral e a busca. */
(function(){
  "use strict";
  var main=document.getElementById("main"),nav=document.getElementById("nav"),busca=document.getElementById("q");
  var trilha=document.getElementById("trilha"),hero=main&&main.querySelector(".hero");
  if(!main||!nav||!trilha||!hero)return;

  var CHAVE="site.leitura.v1",corpo=document.body,tituloDoc=document.title;
  var partes=[].slice.call(main.querySelectorAll("section.part")).filter(function(s){return s!==trilha});
  var topicos=[].slice.call(main.querySelectorAll("article.topic"));
  function titulo(t){return t.querySelector("h3").textContent.replace(/\s+/g," ").trim()}
  function lerPref(){try{return localStorage.getItem(CHAVE)==="inteira"}catch(e){return false}}
  var inteira=lerPref();

  /* ---------- lista de topicos ---------- */
  var lista=document.createElement("div");
  lista.className="lt-lista";
  partes.forEach(function(p){
    var bloco=document.createElement("section"),ol=document.createElement("ol"),h=document.createElement("h2");
    bloco.dataset.parte=p.id;
    h.textContent=p.querySelector(".ph h2").textContent;
    bloco.appendChild(h);bloco.appendChild(ol);
    p.querySelectorAll("article.topic").forEach(function(t){
      var li=document.createElement("li"),a=document.createElement("a");
      a.href="#"+t.id;a.textContent=titulo(t);a.dataset.t=t.id;
      li.appendChild(a);ol.appendChild(li);
    });
    lista.appendChild(bloco);
  });
  hero.after(lista);
  /* o mapa mental e apoio visual: vem depois da lista, nao antes */
  var mapaMental=hero.querySelector("figure.topic-img");
  if(mapaMental){mapaMental.classList.add("lt-mapa");lista.after(mapaMental)}

  /* ---------- anterior e proximo ---------- */
  topicos.forEach(function(t,i){
    var topo=document.createElement("p"),pe=document.createElement("nav");
    var parte=t.closest("section.part");
    topo.className="lt-onde";
    topo.innerHTML='<a href="#'+parte.id+'"></a><span>tópico '+(i+1)+" de "+topicos.length+"</span>";
    topo.firstChild.textContent=parte.querySelector(".ph h2").textContent;
    t.insertBefore(topo,t.firstChild);
    pe.className="lt-pe";pe.setAttribute("aria-label","Outros tópicos");
    [[topicos[i-1],"Anterior"],[topicos[i+1],"Próximo"]].forEach(function(x,k){
      if(!x[0])return;
      var a=document.createElement("a"),s=document.createElement("small"),b=document.createElement("b");
      a.href="#"+x[0].id;a.className=k?"prox":"ant";
      s.textContent=x[1];b.textContent=titulo(x[0]);
      a.appendChild(s);a.appendChild(b);pe.appendChild(a);
    });
    t.appendChild(pe);
  });

  /* ---------- controles na barra lateral ---------- */
  var tools=document.querySelector(".side .tools");
  function botao(txt,fn){
    var b=document.createElement("button");b.type="button";b.textContent=txt;
    b.addEventListener("click",fn);tools.appendChild(b);return b;
  }
  botao("tópicos",function(){ir("")});
  botao("mapa de revisão",function(){ir("trilha")});
  var bInteira=botao("",function(){
    inteira=!inteira;
    try{if(inteira)localStorage.setItem(CHAVE,"inteira");else localStorage.removeItem(CHAVE)}catch(e){}
    mostrar();
  });
  function ir(h){
    limparBusca();  /* com termo digitado, a vista nova nasceria filtrada e vazia */
    if(location.hash.slice(1)===h)return mostrar();
    if(h)location.hash=h;
    else{history.pushState(null,"",location.pathname);mostrar()}
  }

  /* ---------- escolha da vista ---------- */
  function sincronizarLista(){
    var feitos={},termo=busca&&busca.value.trim();
    nav.querySelectorAll("a[data-k].ok").forEach(function(a){feitos[a.dataset.k]=1});
    lista.querySelectorAll("a[data-t]").forEach(function(a){
      a.classList.toggle("ok",!!feitos[a.dataset.t]);
      a.parentNode.hidden=document.getElementById(a.dataset.t).classList.contains("hide");
    });
    lista.querySelectorAll("section").forEach(function(s){s.hidden=!!termo&&!s.querySelector("li:not([hidden])")});
  }
  function mostrar(){
    var id=decodeURIComponent(location.hash.slice(1)),alvo=id&&document.getElementById(id);
    var t=alvo&&alvo.closest("article.topic"),noMapa=alvo&&alvo.closest("#trilha");
    var vista=inteira?"inteira":t?"topico":noMapa?"mapa":"lista";
    corpo.dataset.leitura=vista;
    bInteira.textContent=inteira?"um tópico por vez":"página inteira";
    document.querySelectorAll(".lt-aqui").forEach(function(e){e.classList.remove("lt-aqui")});
    var parte=t?t.closest("section.part"):null;
    if(t){t.classList.add("lt-aqui");parte.classList.add("lt-aqui")}
    if(parte)parte.classList.toggle("lt-primeiro",parte.querySelector("article.topic")===t);
    /* na barra lateral, so a parte atual abre */
    var atual=null;
    nav.querySelectorAll("a").forEach(function(a){
      if(a.classList.contains("sec"))atual=(a.getAttribute("href")||"").slice(1);
      else a.classList.toggle("lt-fora",!inteira&&atual!==(parte?parte.id:id));
      if(vista==="topico")a.classList.toggle("active",a.dataset.k===t.id);
    });
    document.title=vista==="topico"?titulo(t)+" · "+tituloDoc:tituloDoc;
    sincronizarLista();
    if(vista==="topico"){
      try{localStorage.setItem("site.ultimo-topico.v1",JSON.stringify({url:location.pathname.split("/").slice(-2).join("/")+"#"+t.id,t:titulo(t)}))}catch(e){}
    }
    if(inteira){if(alvo)alvo.scrollIntoView();return}
    if(vista==="lista"&&id){
      var s=lista.querySelector('[data-parte="'+CSS.escape(id)+'"]');
      if(s){s.scrollIntoView({behavior:"instant"});return}
    }
    if(noMapa&&alvo!==trilha){alvo.scrollIntoView({behavior:"instant"});return}
    window.scrollTo({top:0,behavior:"instant"});
  }

  window.addEventListener("hashchange",mostrar);
  window.addEventListener("popstate",mostrar);
  /* Pesquisar leva para a lista filtrada: os outros topicos estao escondidos. */
  if(busca)busca.addEventListener("input",function(){
    if(!inteira&&busca.value.trim()&&corpo.dataset.leitura!=="mapa")corpo.dataset.leitura="lista";
    corpo.classList.toggle("lt-buscando",!!busca.value.trim());
    sincronizarLista();
  });
  if(busca)nav.addEventListener("click",function(e){if(e.target.closest("a"))limparBusca()});
  if(busca)lista.addEventListener("click",function(e){if(e.target.closest("a"))limparBusca()});
  function limparBusca(){
    if(!busca||!busca.value)return;
    busca.value="";busca.dispatchEvent(new Event("input"));
    /* o endereco pode ser o mesmo topico de antes: sem hashchange, a vista precisa voltar aqui */
    setTimeout(mostrar,0);
  }
  if("scrollRestoration" in history)history.scrollRestoration="manual";
  mostrar();
})();
