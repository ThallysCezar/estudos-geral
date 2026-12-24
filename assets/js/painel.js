/* Visual Painel das paginas de estudo, de pratica e das ferramentas (a tela inicial tem o proprio script).
 * Nas trilhas e nos cadernos, monta o cartao principal e troca os titulos em destaque pelos simples
 * (titulos-simples.js); o texto dos topicos nao muda. Depende de visual.js e roda depois do leitura.js. */
(function(){
  "use strict";

  /* Titulo e frase do cartao principal de cada trilha e caderno; o terceiro item, quando existe, e o nome curto. */
  var TEXTO={
    "trilhas/java.html":["Entenda o Java que você usa todos os dias","Do código que roda na JVM até concorrência e banco de dados, um tópico de cada vez.","Java"],
    "trilhas/spring.html":["Crie APIs e entenda o que o Spring faz por você","Como o Spring liga as peças, cuida dos dados, protege a API e se comporta em produção.","Spring"],
    "trilhas/arquitetura.html":["Aprenda a escolher como um sistema é construído","Como comparar opções, dividir responsabilidades e explicar a sua decisão ao time."],
    "trilhas/docker-kubernetes.html":["Empacote a aplicação e coloque para rodar","Do primeiro container até a sua aplicação Spring em um cluster Kubernetes."],
    "trilhas/nuvem.html":["Entenda a nuvem sem decorar um provedor","O que cada serviço faz, quanto custa e como se chama na AWS, no Azure e no Google.","Nuvem"],
    "trilhas/mensageria.html":["Faça sistemas conversarem sem travar um ao outro","Aprenda a mandar mensagens entre sistemas sem perder nenhuma, com RabbitMQ e Kafka."],
    "trilhas/system-design.html":["Desenhe sistemas que aguentam muita gente","Como fazer as contas, escolher cada peça e justificar o desenho."],
    "trilhas/ia.html":["Use IA no seu trabalho sabendo onde ela falha","Como os modelos funcionam, como ligar a IA aos seus dados e como testar o resultado.","Inteligência Artificial"],
    "cadernos/git.html":["Mude o código sem medo de perder nada","Como o Git guarda cada versão, como desfazer um erro e como trabalhar em equipe."],
    "cadernos/linux.html":["Resolva problemas pelo terminal","Os comandos e conceitos que você usa quando algo para de funcionar no servidor."],
    "cadernos/ingles.html":["Leia, ouça e fale inglês no trabalho","Um caminho que começa por entender e chega às reuniões e revisões de código."],
    "cadernos/oratoria.html":["Explique suas ideias e seja ouvido","Como preparar uma fala, contar uma decisão técnica e responder perguntas difíceis."],
    "cadernos/conceitos-backend.html":["Tire suas dúvidas de backend","As perguntas que mais aparecem no dia a dia, para consultar quando precisar.","Dúvidas de backend"],
    "cadernos/biblioteca.html":["O que os melhores livros ensinam a decidir","O principal de cada livro de arquitetura, algoritmos e IA, e onde os autores discordam."],
    "cadernos/financas-investimentos.html":["Comece a investir com calma","Como organizar o dinheiro, montar a reserva e entender cada investimento antes de comprar."],
    "cadernos/governanca-seguranca.html":["Saiba quem decide e como proteger um sistema","Riscos, acessos, dados pessoais e o que fazer quando algo dá errado."],
    "cadernos/micro-frontends.html":["Divida uma tela grande entre vários times","Quando vale a pena, como juntar as partes e como publicar cada uma sozinha."],
    "cadernos/python-para-java.html":["Aprenda Python a partir do que você sabe de Java","Cada tópico mostra o jeito do Java, o do Python e o erro mais comum na troca."]
  };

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
    var T=(window.ESTUDOS_TITULOS||{})[url]||{},hero=q("main .hero"),h1=q("h1",hero),nome=TEXTO[url][2]||q(".side .brand b").textContent.trim();
    qa(".side .brand b,.mh-title").forEach(function(b){b.textContent=nome});
    q(".side").insertBefore(el("a","voltar","Voltar ao início"),q(".side").firstChild).href="../index.html";

    hero.classList.add("pn");
    h1.textContent=TEXTO[url][0];
    hero.insertBefore(el("p","tema"),hero.firstChild).textContent=(url.indexOf("cadernos")?"Trilha: ":"Caderno: ")+nome;
    var frase=el("p","frase");frase.textContent=TEXTO[url][1];h1.after(frase);
    hero.appendChild(el("div","acoes",'<a class="ir"></a><a class="outra" href="#trilha">Revisar de memória</a>'));
    hero.insertAdjacentHTML("beforeend",ESTUDOS_VISUAL.arte(v));
    var aviso=q(".callout",hero);
    if(aviso)hero.after(aviso);

    qa(".lt-lista a[data-t]").forEach(function(a){
      var tecnico=a.textContent,s=el("span");
      s.textContent=T[a.dataset.t]||tecnico;
      if(T[a.dataset.t])s.appendChild(el("small")).textContent=tecnico;
      a.textContent="";a.appendChild(s);
    });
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
      qa(".lt-pe a",t).forEach(function(a){var k=T[a.hash.slice(1)];if(k)q("b",a).textContent=k});
    });
    /* a barra lateral usa o mesmo titulo simples */
    qa("#nav a[data-k]").forEach(function(a){if(T[a.dataset.k])a.textContent=T[a.dataset.k]});
    qa(".side .tools button").forEach(function(b){b.addEventListener("click",function(){setTimeout(limpar,0)})});
    /* sem os emojis dos botoes antigos; o texto e reescrito pela pagina a cada clique */
    function limpar(){qa(".side .tools button").forEach(function(b){var t=b.textContent.replace(/^[^\wÀ-ú]+/,"");if(t!==b.textContent)b.textContent=t})}
    limpar();
    q(".side .tools").appendChild(el("button","abre-pomo","pomodoro")).type="button";

    var titulos=qa(".lt-lista h2").map(function(h){return h.textContent});
    function pintar(){
      var todos=qa(".lt-lista a[data-t]"),feitos=todos.filter(function(a){return a.classList.contains("ok")}),ir=q(".pn .ir");
      var prox=todos.filter(function(a){return !a.classList.contains("ok")})[0]||todos[0];
      ir.href=prox.getAttribute("href");
      ir.textContent=!feitos.length?"Começar pelo primeiro tópico":feitos.length===todos.length?"Reler desde o começo":"Ir para o próximo tópico";
      qa(".lt-lista section").forEach(function(s,i){
        var n=qa("a[data-t]",s).length,f=qa("a.ok",s).length,h=q("h2",s),x=el("span");
        x.textContent=titulos[i];
        x.appendChild(el("small")).textContent=f?f+" de "+n+" dominados":n+(n>1?" tópicos":" tópico");
        h.innerHTML=anel(n?f/n:0,"<b>"+(i+1)+"</b>");h.appendChild(x);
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

  document.addEventListener("click",function(e){
    if(!e.target.closest(".abre-pomo"))return;
    var t=document.getElementById("pomodoroToggle");
    if(!t)return;
    if(t.getAttribute("aria-expanded")!=="true")t.click();
    t.focus();
  });

  if(q(".lt-lista"))estudo();
  else{
    var arte=q(".hero.pn");
    if(arte)arte.insertAdjacentHTML("beforeend",ESTUDOS_VISUAL.arte(v));
    qa("[data-ic]").forEach(function(i){var x=paginas[i.dataset.ic];if(x)i.outerHTML='<svg class="ic" style="color:'+x[0]+'"'+S+x[1]+"</svg>"});
    if(q(".marco"))cartoes();
  }
})();
