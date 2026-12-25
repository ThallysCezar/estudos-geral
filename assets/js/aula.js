/* Pagina de estudo na largura toda da tela (visual em assets/css/aula.css).
 * Agrupa a barra lateral em capitulos que abrem e fecham, da um titulo simples a cada parte do assunto,
 * monta o indice "Neste assunto" na direita e poe nome e botao de copiar nos codigos.
 * Roda depois do script da pagina, que cria os links da barra lateral e cuida do progresso. */
document.addEventListener("DOMContentLoaded",function(){
  "use strict";
  var nav=document.getElementById("nav"),side=document.querySelector(".side"),main=document.querySelector("main"),raiz=document.documentElement;
  function q(s,r){return (r||document).querySelector(s)}
  function qa(s,r){return [].slice.call((r||document).querySelectorAll(s))}
  function el(tag,cls,txt){var e=document.createElement(tag);if(cls)e.className=cls;if(txt!=null)e.textContent=txt;return e}
  if(!nav||!side||!main)return;

  /* ---------- topo da barra lateral ---------- */
  var voltar=el("a","al-voltar");voltar.href="../index.html";
  voltar.innerHTML='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M3 11.5 12 4l9 7.5M5.5 9.8V20h13V9.8M10 20v-5.5h4V20"/></svg>Voltar ao início';
  side.insertBefore(voltar,q(".brand",side));
  q(".brand b",side).textContent=q(".brand b",side).textContent.replace(/ completo$/i,"");
  var pct=el("span","al-pct"),barra=el("div","al-barra"),cheia=el("i");
  q(".meter p",side).appendChild(pct);barra.appendChild(cheia);q(".meter",side).appendChild(barra);

  var dobra=el("button","al-dobra"),CHAVE="site.lateral-fechada.v1";
  dobra.type="button";dobra.innerHTML='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M15 5l-7 7 7 7"/></svg>';
  function dobrar(f){raiz.classList.toggle("al-fechada",f);dobra.setAttribute("aria-label",f?"Mostrar os capítulos":"Esconder os capítulos");dobra.title=dobra.getAttribute("aria-label")}
  try{dobrar(localStorage.getItem(CHAVE)==="1")}catch(e){dobrar(false)}
  dobra.addEventListener("click",function(){var f=!raiz.classList.contains("al-fechada");dobrar(f);try{if(f)localStorage.setItem(CHAVE,"1");else localStorage.removeItem(CHAVE)}catch(e){}});
  document.body.appendChild(dobra);

  /* ---------- capitulos ---------- */
  var caps=[],atual=null;
  qa("a",nav).forEach(function(a){
    var alvo=(a.getAttribute("href")||"").slice(1),sec=alvo&&document.getElementById(alvo);
    if(a.classList.contains("top")){if(atual)atual.itens.appendChild(a);return}
    a.classList.add("al-fora");
    if(alvo==="trilha"){var m=el("a","al-mapa","Mapa de revisão");m.href="#trilha";nav.insertBefore(m,nav.firstChild);return}
    if(!sec||!sec.classList.contains("part"))return;
    var d=el("details","cap"),s=el("summary"),itens=el("div","itens");
    s.appendChild(el("span","n",q(".ph .num",sec).textContent.trim()));
    s.appendChild(el("span","",q(".ph h2",sec).textContent));
    s.appendChild(el("small"));
    d.appendChild(s);d.appendChild(itens);nav.appendChild(d);
    atual={d:d,sec:sec,itens:itens,conta:q("small",s)};caps.push(atual);
  });
  function contar(){
    caps.forEach(function(c){c.conta.textContent=qa("a.ok",c.itens).length+"/"+qa("a.top",c.itens).length});
    pct.textContent=q("#rpct").textContent;cheia.style.width=pct.textContent;
  }
  contar();
  new MutationObserver(contar).observe(q("#rpct").parentNode.parentNode.querySelector("#rdone"),{childList:true,characterData:true,subtree:true});
  q("#q").addEventListener("input",function(){
    var v=this.value.trim();
    caps.forEach(function(c){var tem=!!q("a.top:not(.hide)",c.itens);c.d.hidden=!!v&&!tem;c.d.open=v?tem:c.d.classList.contains("aqui")});
  });

  /* ---------- partes de cada assunto ---------- */
  /* seletor, titulo e funcao da parte: a funcao da a cor (ver .f-* em aula.css) */
  var PARTES=[[".caso>b:first-child","Um caso para começar","caso"],[".p-oque>.pilar-header","O que é?","entender"],[".p-serve>h4","Para que serve?","entender"],[".p-importa>h4","Por que importa?","entender"],
    [".p-usar>.pilar-header","Como usar?","fazer"],[".p-funciona>.pilar-header","Como funciona por dentro?","fazer"],[".p-exemplo>.pilar-header","Como fica no código?","fazer"],
    [".gotcha>b:first-child","Onde quebra em produção?","quebra"],[".topico-revisao>.tr-header","Recapitulando","caso"],[".topico-exercicio>.te-header","Exercício: escolha uma alternativa","exercicio"],[".topico-flashcard>.tf-card","Teste a memória: toque no cartão para virar","memoria"]];
  var assuntos=qa("article.topic").map(function(t){
    var l=[];
    PARTES.forEach(function(p){
      var x=q(p[0],t);if(!x)return;
      var h=el("h4","al-t f-"+p[2],p[1]);h.dataset.f=p[2];h.id=t.id+"-"+(PARTES.indexOf(p)+1);
      /* revisao, exercicio e cartao mantem o cabecalho original, que o script do exercicio atualiza */
      if(/tr-header|te-header|tf-card/.test(p[0]))x.parentNode.insertBefore(h,x);else x.replaceWith(h);
      l.push(h);
    });
    l.sort(function(a,b){return a.compareDocumentPosition(b)&4?-1:1});
    return {t:t,partes:l,palavras:t.textContent.split(/\s+/).length,nome:q("h3",t).textContent.trim()};
  });

  /* o titulo do bloco ja diz que e um caso: sai o "Cenário hipotético:" repetido no comeco do texto */
  qa("article.topic .caso>p>b:first-child").forEach(function(b){
    var t=b.nextSibling;
    if(!/^cenário hipotético:?$/i.test(b.textContent.trim())||!t||t.nodeType!==3)return;
    b.remove();t.data=t.data.replace(/^[\s:]*(\S)/,function(_,c){return c.toUpperCase()});
  });

  /* de que capitulo e o assunto: o numero sai do lado do titulo e vira uma linha acima dele */
  caps.forEach(function(c){
    var n=q(".ph .num",c.sec),ts=qa("article.topic",c.sec);
    var cap=parseInt(n.textContent,10);
    n.textContent="Capítulo "+cap;
    ts.forEach(function(t,i){
      var marcas=qa(".badge",t).map(function(b){return b.textContent.trim()});
      var h=q("h3",t),link=q('a[data-k="'+t.id+'"]',nav),feito=q(".done",t);
      /* o numero fica em atributo: outros scripts leem o texto do titulo */
      h.dataset.n=cap+"."+(i+1);if(link)link.dataset.n=h.dataset.n;
      if(feito){var fim=el("div","al-fim");feito.replaceWith(fim);fim.appendChild(feito)}
      h.parentNode.insertBefore(el("span","al-qual",["Assunto "+(i+1)+" de "+ts.length].concat(marcas).join(" · ")),h);
    });
  });

  assuntos.forEach(function(a,i){
    var fim=q(".al-fim",a.t),p=assuntos[i+1];
    if(!fim||!p)return;
    var l=el("a","","Próximo: "+q("h3",p.t).dataset.n+" "+p.nome);l.href="#"+p.t.id;fim.appendChild(l);
  });

  /* ---------- codigo ---------- */
  var LING={java:"Java",yaml:"YAML",hcl:"Terraform",bash:"Terminal",sql:"SQL",xml:"XML",properties:"Properties",dockerfile:"Dockerfile",json:"JSON",python:"Python"};
  qa("article.topic pre").forEach(function(pre){
    var c=q("code",pre),m=c&&/language-(\w+)/.exec(c.className),caixa=el("div","al-cod"),topo=el("div"),b=el("button","","Copiar");
    b.type="button";topo.appendChild(el("span","",m&&LING[m[1]]||"Código"));topo.appendChild(b);
    pre.parentNode.insertBefore(caixa,pre);caixa.appendChild(topo);caixa.appendChild(pre);
    b.addEventListener("click",function(){
      navigator.clipboard.writeText(pre.textContent).then(function(){b.textContent="Copiado"},function(){b.textContent="Não deu para copiar"});
      setTimeout(function(){b.textContent="Copiar"},1600);
    });
  });

  /* ---------- indice da direita ---------- */
  var ind=el("aside","al-indice"),caixa=el("div","al-caixa"),topo=el("div","al-topo"),rot=el("b"),tempo=el("span"),lido=el("div","al-lido"),lidoI=el("i"),nome=el("p","al-assunto"),ol=el("ol"),mostrado=null;
  ind.setAttribute("aria-label","Partes do assunto");
  topo.appendChild(rot);topo.appendChild(tempo);lido.appendChild(lidoI);
  [topo,lido,nome,ol].forEach(function(e){caixa.appendChild(e)});ind.appendChild(caixa);main.after(ind);

  function pintar(){
    var y=innerHeight*.3,s=null;
    assuntos.forEach(function(a){if(a.t.offsetParent&&a.t.getBoundingClientRect().top<=y)s=a});
    var lendo=!!s;
    if(!s)s=assuntos.filter(function(a){var k=q('a[data-k="'+a.t.id+'"]',nav);return k&&!k.classList.contains("ok")})[0]||assuntos[0];
    if(mostrado!==s){
      mostrado=s;nome.textContent=(q("h3",s.t).dataset.n||"")+" "+s.nome;ol.textContent="";
      s.partes.forEach(function(h){var li=el("li"),a=el("a","f-"+h.dataset.f,h.textContent.split(":")[0]);a.href="#"+h.id;li.appendChild(a);ol.appendChild(li)});
    }
    rot.textContent=lendo?"Neste assunto":"Próximo assunto";
    var i=-1;
    if(lendo)s.partes.forEach(function(h,k){if(h.getBoundingClientRect().top<=y)i=k});
    qa("a",ol).forEach(function(a,k){a.classList.toggle("lido",k<i);a.classList.toggle("aqui",k===i);if(k===i)a.setAttribute("aria-current","true");else a.removeAttribute("aria-current")});
    var r=s.t.getBoundingClientRect(),f=lendo?Math.min(1,Math.max(0,(y-r.top)/r.height)):0,min=Math.ceil(s.palavras*(1-f)/200);
    lidoI.style.width=f*100+"%";
    tempo.textContent=f>=1?"Fim":(lendo?"faltam ":"")+min+" min";
    caps.forEach(function(c){
      var aqui=lendo&&c.sec.contains(s.t);
      if(aqui&&!c.d.classList.contains("aqui")&&!q("#q").value){caps.forEach(function(o){if(o!==c)o.d.open=false});c.d.open=true}
      c.d.classList.toggle("aqui",aqui);
    });
    /* o assunto aberto fica sempre visivel na barra lateral */
    var k=lendo&&q('a[data-k="'+s.t.id+'"]',nav);
    if(k&&k!==pintar.ultimo&&!nav.matches(":hover")){
      pintar.ultimo=k;
      nav.scrollTop+=k.getBoundingClientRect().top-nav.getBoundingClientRect().top-nav.clientHeight/2;
    }
  }
  var espera=false;
  function pedir(){if(espera)return;espera=true;requestAnimationFrame(function(){espera=false;pintar()})}
  addEventListener("scroll",pedir,{passive:true});addEventListener("resize",pedir);
  pintar();
  /* as mudancas acima alteram a altura da pagina: o endereco precisa ser alcancado de novo */
  var d=location.hash&&document.getElementById(decodeURIComponent(location.hash.slice(1)));
  if(d)d.scrollIntoView();
});
