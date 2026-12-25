/* Visual Painel das paginas de estudo, de pratica e das ferramentas (a tela inicial tem o proprio script).
 * Trilhas e cadernos sao paginas de leitura: so o nome, a lista em partes que abrem e o texto, sem cartao principal.
 * Os titulos em destaque viram os simples
 * (titulos-simples.js); o texto dos topicos nao muda. Depende de visual.js e roda depois do leitura.js. */
(function(){
  "use strict";

  /* Nome curto das paginas em que o da barra lateral e longo ou tecnico. */
  var NOME={"trilhas/java.html":"Java","trilhas/spring.html":"Spring","trilhas/nuvem.html":"Nuvem","trilhas/ia.html":"Inteligência Artificial","cadernos/conceitos-backend.html":"Dúvidas de backend"};

  var S=' viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">';
  var url=location.pathname.split("/").slice(-2).join("/"),paginas=ESTUDOS_VISUAL.paginas;
  var v=paginas[url]||paginas[url.split("/").pop()]||paginas["lab/plano-de-pratica.html"];
  function q(s,r){return (r||document).querySelector(s)}
  function qa(s,r){return [].slice.call((r||document).querySelectorAll(s))}
  function el(tag,cls,html){var e=document.createElement(tag);if(cls)e.className=cls;if(html!=null)e.innerHTML=html;return e}
  function anel(p,dentro){
    var c=2*Math.PI*27;
    return '<span class="anel"><svg viewBox="0 0 62 62" aria-hidden="true"><circle cx="31" cy="31" r="27" fill="none" stroke="#363642" stroke-width="6"/>'
      +(p?'<circle cx="31" cy="31" r="27" fill="none" stroke="currentColor" stroke-width="6" stroke-linecap="round" transform="rotate(-90 31 31)" stroke-dasharray="'+c*p+" "+c+'"/>':"")+"</svg>"+dentro+"</span>";
  }
  document.documentElement.style.setProperty("--c",v[0]);

  /* Nome de bloco sem emoji, sem numero e sem caixa alta: "3. COMO USAR / COMO APLICAR?" vira "Como usar". */
  function rotulo(e){
    var t=e.textContent.replace(/^[^\wÀ-ú"“(@<.]+/,"").replace(/\s+/g," ").replace(/^\d\. /,"").replace(/[:.\s]+$/,"");
    if(/^(cenário|caso) (hipot|corpor)/i.test(t))t="Caso hipotético";
    else if(/^onde "?quebra/i.test(t))t="Onde quebra";
    else if(/^(teste|desafio prático) de fixação/i.test(t))t="Teste de fixação";
    else if(/^flashcard/i.test(t))t="Cartão de revisão: toque para virar";
    else if(/^como usar \/ como aplicar\?$/i.test(t))t="Como usar";
    else if(/^direto$/i.test(t))t="Em resumo";
    else if(/^por ?que importa\?$/i.test(t))t="Por que importa";
    else t=t.replace(/^(O que é|Para que serve|Como funciona por baixo dos panos)\?$/i,"$1").replace(/^Síntese de Fixação: /i,"");
    if(t.length>6&&t===t.toUpperCase())t=t.toLowerCase();
    t=t.charAt(0).toUpperCase()+t.slice(1);
    if(t&&t!==e.textContent)e.textContent=t;
  }

  /* ---------- trilhas e cadernos ---------- */
  function estudo(){
    var T=(window.ESTUDOS_TITULOS||{})[url]||{},hero=q("main .hero"),nome=NOME[url]||q(".side .brand b").textContent.trim();
    qa(".mh-title").forEach(function(b){b.textContent=nome});
    q(".side .brand b").innerHTML="";
    var marca=q(".side .brand b").appendChild(el("a"));marca.href=location.pathname;marca.textContent=nome;
    q(".side").insertBefore(el("a","voltar","Voltar ao início"),q(".side").firstChild).href="../index.html";

    hero.classList.add("simples");
    q("h1",hero).textContent=nome;
    q("h1",hero).insertAdjacentHTML("afterbegin",'<svg class="ic"'+S+v[1]+"</svg>");
    q("h1",hero).after(el("p","resumo","<span></span><a></a>"));
    var aviso=q(".callout",hero);
    if(aviso)hero.after(aviso);
    var mapa=q(".lt-mapa");
    if(mapa){var caixa=el("details","lt-mapa-caixa","<summary>Ver o mapa mental</summary>");mapa.before(caixa);caixa.appendChild(mapa)}

    qa(".lt-lista a[data-t]").forEach(function(a){a.textContent=T[a.dataset.t]||a.textContent});
    qa("article.topic").forEach(function(t){
      var cab=el("header","topo-topico"),th=q(".th",t),h=q("h3",t),onde=q(".lt-onde",t);
      t.insertBefore(cab,t.firstChild);
      if(onde)cab.appendChild(onde);
      cab.appendChild(th||h);
      if(T[t.id]){cab.appendChild(el("p","tecnico")).textContent="Nome técnico: "+h.textContent.trim();h.textContent=T[t.id]}
      qa(".pilar-icon,.pilar-mini,.cs-dots,.cs-badge",t).forEach(function(e){e.remove()});
      qa(".caso>b:first-child,.direto>b:first-child,.ver>b:first-child,.gotcha>b:first-child,.duo h4,.pilar-box h4,.pilar-header:not(.code-studio-header),.cs-title,.te-badge,.tf-tag,.tr-title,.vs .lab",t).forEach(rotulo);
      qa(".tr-takeaway-item",t).forEach(function(e){
        var w=document.createTreeWalker(e,NodeFilter.SHOW_TEXT),n;
        while(n=w.nextNode()){var x=n.data.replace(/^\s*[\u2600-\u27bf\ufe0f\ud83c-\ud83e\udc00-\udfff]+\s*/,"");if(x!==n.data){n.data=x;break}if(n.data.trim())break}
      });
      var fim=q(".topico-fechamento",t);
      if(fim){var praticar=el("details","praticar","<summary>Praticar este tópico</summary>");t.insertBefore(praticar,q(".done",t));praticar.appendChild(fim)}
      qa(".lt-pe a",t).forEach(function(a){var k=T[a.hash.slice(1)];if(k)q("b",a).textContent=k});
    });
    /* a barra lateral usa o mesmo titulo simples */
    qa("#nav a[data-k]").forEach(function(a){if(T[a.dataset.k])a.textContent=T[a.dataset.k]});
    qa(".side .tools button").forEach(function(b){b.addEventListener("click",function(){setTimeout(limpar,0)})});
    /* sem os emojis dos botoes antigos; o texto e reescrito pela pagina a cada clique */
    function limpar(){qa(".side .tools button").forEach(function(b){var t=b.textContent.replace(/^[^\wÀ-ú]+/,"");if(t!==b.textContent)b.textContent=t})}
    limpar();
    q(".side .tools").appendChild(el("button","abre-pomo","pomodoro")).type="button";
    var opcoes=el("details","opcoes","<summary>Mais opções</summary>");
    q(".side .tools").before(opcoes);opcoes.appendChild(q(".side .tools"));

    qa(".lt-lista section").forEach(function(s){
      var h=q("h2",s),b=el("button",null,"<span></span><small></small>");
      b.type="button";b.firstChild.textContent=h.textContent;h.textContent="";h.appendChild(b);
      b.addEventListener("click",function(){abrir(s,!s.classList.contains("aberta"))});
    });
    function abrir(s,sim){s.classList.toggle("aberta",sim);q("h2 button",s).setAttribute("aria-expanded",sim)}
    function pintar(){
      var todos=qa(".lt-lista a[data-t]"),n=todos.filter(function(a){return a.classList.contains("ok")}).length;
      var prox=todos.filter(function(a){return !a.classList.contains("ok")})[0]||todos[0],ir=q(".resumo a");
      q(".resumo span").textContent=n?n+" de "+todos.length+" tópicos concluídos":todos.length+" tópicos";
      ir.href=prox.getAttribute("href");
      ir.textContent=!n?"Começar pelo primeiro":n===todos.length?"Reler desde o começo":"Ir para o próximo";
      var foco=location.hash.slice(1);
      qa(".lt-lista section").forEach(function(s){
        var t=qa("a[data-t]",s).length,f=qa("a.ok",s).length;
        q("h2 small",s).textContent=f===t?"concluída":f?f+" de "+t:t+(t>1?" tópicos":" tópico");
        abrir(s,s.contains(prox)||s.dataset.parte===foco);
      });
    }
    pintar();
    window.addEventListener("hashchange",pintar);
    window.addEventListener("popstate",pintar);
  }

  /* ---------- pratica: cada cartao grande abre e fecha ---------- */
  function cartoes(){
    var marcos=qa(".marco");
    /* no plano, os marcos seguem a contagem de uma fase para a outra; nas certificacoes, cada lista comeca do 1 */
    function inicio(g){return q(".fases a[data-fase]")?0:marcos.indexOf(q(".marco",g))}
    function feito(m){var i=q("input[data-k]",m);return !!i&&i.checked}
    function abrir(m,s){m.classList.toggle("aberto",s);var b=q(".abre",m);b.textContent=s?"Fechar":"Ver detalhes";b.setAttribute("aria-expanded",s)}
    marcos.forEach(function(m){
      var topo=q(".marco-top",m);
      topo.insertBefore(el("span","anel"),topo.firstChild);
      topo.appendChild(el("button","abre")).type="button";
      topo.addEventListener("click",function(e){if(!e.target.closest("a"))abrir(m,!m.classList.contains("aberto"))});
    });
    function pintar(){
      qa(".marcos").forEach(function(g){qa(".marco",g).forEach(function(m){q(".marco-top>.anel",m).outerHTML=anel(feito(m)?1:0,"<b>"+(marcos.indexOf(m)-inicio(g)+1)+"</b>")})});
      var p=marcos.filter(function(m){return !feito(m)})[0]||marcos[0],ir=q(".pn .ir[data-marco]");
      if(ir){ir.href="#"+p.id;ir.textContent="Ir para o marco "+(marcos.indexOf(p)+1)}
      qa(".fases a[data-fase]").forEach(function(a){
        var ms=qa("#"+a.dataset.fase+" .marco"),n=ms.filter(feito).length,ic=q("svg.ic",a).outerHTML;
        a.firstElementChild.outerHTML=anel(n/ms.length,ic);
        q("small",a).textContent=n+" de "+ms.length+" marcos prontos";
      });
      return p;
    }
    var p=pintar();
    marcos.forEach(function(m){abrir(m,m===p)});
    /* os cartoes fechados encurtam a pagina: o destino do endereco precisa ser alcancado de novo */
    function doEndereco(){var d=document.getElementById(location.hash.slice(1)),m=d&&d.closest(".marco");if(m)abrir(m,true);if(d&&d.tagName==="DETAILS")d.open=true;if(d)d.scrollIntoView()}
    doEndereco();window.addEventListener("hashchange",doEndereco);
    document.addEventListener("change",function(e){if(e.target.matches(".marco input[data-k]"))pintar()});
  }

  if(q(".lt-lista"))estudo();
  else{
    var arte=q(".hero.pn");
    if(arte)arte.insertAdjacentHTML("beforeend",ESTUDOS_VISUAL.arte(v));
    qa("[data-ic]").forEach(function(i){var x=paginas[i.dataset.ic];if(x)i.outerHTML='<svg class="ic" style="color:'+x[0]+'"'+S+x[1]+"</svg>"});
    if(q(".marco"))cartoes();
  }
})();
