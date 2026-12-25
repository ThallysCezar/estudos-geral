/* Extraido de cadernos/micro-frontends.html para tirar o JS do caminho critico de renderizacao.
 * Carregado com <script defer>: roda depois do HTML ser analisado, na mesma
 * ordem em que os blocos apareciam no documento.
 * Gerado por scripts/extrai-js-inline.mjs. Edite o HTML de origem, nao aqui. */

/* ---------- bloco 1 de 2 ---------- */

function W(h,inner){return '<figure class="dg"><svg viewBox="0 0 340 '+h+'" xmlns="http://www.w3.org/2000/svg">'+inner+'</svg></figure>';}
var DG={
 "decomp":W(120,"<text x=\"170\" y=\"16\" class=\"bt\">um shell, vários times</text><rect x=\"8\" y=\"34\" width=\"92\" height=\"28\" rx=\"8\" class=\"b2\"/><text x=\"54\" y=\"52\" class=\"bs\">catálogo</text><rect x=\"124\" y=\"34\" width=\"92\" height=\"28\" rx=\"8\" class=\"b1\"/><text x=\"170\" y=\"52\" class=\"bs\">shell</text><rect x=\"240\" y=\"34\" width=\"92\" height=\"28\" rx=\"8\" class=\"b2\"/><text x=\"286\" y=\"52\" class=\"bs\">checkout</text><text x=\"170\" y=\"96\" class=\"bs\">cada remote tem seu deploy</text>"),
 "imap":W(120,"<text x=\"170\" y=\"16\" class=\"bt\">o navegador resolve o nome</text><rect x=\"8\" y=\"34\" width=\"92\" height=\"28\" rx=\"8\" class=\"b2\"/><text x=\"54\" y=\"52\" class=\"bs\">import 'react'</text><path d=\"M102,48 L120,48\" class=\"l\"/><path d=\"M120,48 L113,44 L113,52 Z\" class=\"h\"/><rect x=\"122\" y=\"34\" width=\"96\" height=\"28\" rx=\"8\" class=\"b1\"/><text x=\"170\" y=\"52\" class=\"bs\">import map</text><path d=\"M220,48 L238,48\" class=\"l\"/><path d=\"M238,48 L231,44 L231,52 Z\" class=\"h\"/><rect x=\"240\" y=\"34\" width=\"92\" height=\"28\" rx=\"8\" class=\"b2\"/><text x=\"286\" y=\"52\" class=\"bs\">URL do módulo</text><text x=\"170\" y=\"96\" class=\"bs\">sem runtime do empacotador</text>"),
 "config":W(120,"<text x=\"170\" y=\"16\" class=\"bt\">o contrato do remote</text><rect x=\"8\" y=\"34\" width=\"92\" height=\"28\" rx=\"8\" class=\"b2\"/><text x=\"54\" y=\"52\" class=\"bs\">exposes</text><path d=\"M102,48 L120,48\" class=\"l\"/><path d=\"M120,48 L113,44 L113,52 Z\" class=\"h\"/><rect x=\"122\" y=\"34\" width=\"96\" height=\"28\" rx=\"8\" class=\"b1\"/><text x=\"170\" y=\"52\" class=\"bs\">shared</text><path d=\"M220,48 L238,48\" class=\"l\"/><path d=\"M238,48 L231,44 L231,52 Z\" class=\"h\"/><rect x=\"240\" y=\"34\" width=\"92\" height=\"28\" rx=\"8\" class=\"b2\"/><text x=\"286\" y=\"52\" class=\"bs\">singleton</text><text x=\"170\" y=\"96\" class=\"bs\">uma instância por biblioteca de estado</text>"),
 "eventos":W(120,"<text x=\"170\" y=\"16\" class=\"bt\">avisar, não chamar</text><rect x=\"8\" y=\"34\" width=\"92\" height=\"28\" rx=\"8\" class=\"b2\"/><text x=\"54\" y=\"52\" class=\"bs\">carrinho</text><path d=\"M102,48 L120,48\" class=\"l\"/><path d=\"M120,48 L113,44 L113,52 Z\" class=\"h\"/><rect x=\"122\" y=\"34\" width=\"96\" height=\"28\" rx=\"8\" class=\"b1\"/><text x=\"170\" y=\"52\" class=\"bs\">CustomEvent</text><path d=\"M220,48 L238,48\" class=\"l\"/><path d=\"M238,48 L231,44 L231,52 Z\" class=\"h\"/><rect x=\"240\" y=\"34\" width=\"92\" height=\"28\" rx=\"8\" class=\"b2\"/><text x=\"286\" y=\"52\" class=\"bs\">cabeçalho</text><text x=\"170\" y=\"96\" class=\"bs\">entre abas: BroadcastChannel</text>"),
 "ciclo":W(120,"<text x=\"170\" y=\"16\" class=\"bt\">o ciclo que fixa</text><rect x=\"8\" y=\"34\" width=\"92\" height=\"28\" rx=\"8\" class=\"b2\"/><text x=\"54\" y=\"52\" class=\"bs\">ler</text><path d=\"M102,48 L120,48\" class=\"l\"/><path d=\"M120,48 L113,44 L113,52 Z\" class=\"h\"/><rect x=\"122\" y=\"34\" width=\"96\" height=\"28\" rx=\"8\" class=\"b1\"/><text x=\"170\" y=\"52\" class=\"bs\">doc oficial</text><path d=\"M220,48 L238,48\" class=\"l\"/><path d=\"M238,48 L231,44 L231,52 Z\" class=\"h\"/><rect x=\"240\" y=\"34\" width=\"92\" height=\"28\" rx=\"8\" class=\"b2\"/><text x=\"286\" y=\"52\" class=\"bs\">montar o lab</text><text x=\"170\" y=\"96\" class=\"bs\">shell + 2 remotes + evento</text>"),
 "compor":W(120,"<text x=\"170\" y=\"16\" class=\"bt\">quando a página é montada</text><rect x=\"8\" y=\"34\" width=\"92\" height=\"28\" rx=\"8\" class=\"b2\"/><text x=\"54\" y=\"52\" class=\"bs\">build</text><path d=\"M102,48 L120,48\" class=\"l\"/><path d=\"M120,48 L113,44 L113,52 Z\" class=\"h\"/><rect x=\"122\" y=\"34\" width=\"96\" height=\"28\" rx=\"8\" class=\"b1\"/><text x=\"170\" y=\"52\" class=\"bs\">servidor/borda</text><path d=\"M220,48 L238,48\" class=\"l\"/><path d=\"M238,48 L231,44 L231,52 Z\" class=\"h\"/><rect x=\"240\" y=\"34\" width=\"92\" height=\"28\" rx=\"8\" class=\"b2\"/><text x=\"286\" y=\"52\" class=\"bs\">navegador</text><text x=\"170\" y=\"96\" class=\"bs\">só servidor, borda e navegador dão deploy independente</text>"),
 "shell":W(120,"<text x=\"170\" y=\"16\" class=\"bt\">o shell aguenta falhas</text><rect x=\"8\" y=\"34\" width=\"92\" height=\"28\" rx=\"8\" class=\"b2\"/><text x=\"54\" y=\"52\" class=\"bs\">manifesto</text><path d=\"M102,48 L120,48\" class=\"l\"/><path d=\"M120,48 L113,44 L113,52 Z\" class=\"h\"/><rect x=\"122\" y=\"34\" width=\"96\" height=\"28\" rx=\"8\" class=\"b1\"/><text x=\"170\" y=\"52\" class=\"bs\">rota pede</text><path d=\"M220,48 L238,48\" class=\"l\"/><path d=\"M238,48 L231,44 L231,52 Z\" class=\"h\"/><rect x=\"240\" y=\"34\" width=\"92\" height=\"28\" rx=\"8\" class=\"b2\"/><text x=\"286\" y=\"52\" class=\"bs\">fallback</text><text x=\"170\" y=\"96\" class=\"bs\">um remote fora do ar vira um aviso local</text>"),
 "auth":W(120,"<text x=\"170\" y=\"16\" class=\"bt\">login uma vez só</text><rect x=\"8\" y=\"34\" width=\"92\" height=\"28\" rx=\"8\" class=\"b2\"/><text x=\"54\" y=\"52\" class=\"bs\">shell</text><path d=\"M102,48 L120,48\" class=\"l\"/><path d=\"M120,48 L113,44 L113,52 Z\" class=\"h\"/><rect x=\"122\" y=\"34\" width=\"96\" height=\"28\" rx=\"8\" class=\"b1\"/><text x=\"170\" y=\"52\" class=\"bs\">@loja/auth</text><path d=\"M220,48 L238,48\" class=\"l\"/><path d=\"M238,48 L231,44 L231,52 Z\" class=\"h\"/><rect x=\"240\" y=\"34\" width=\"92\" height=\"28\" rx=\"8\" class=\"b2\"/><text x=\"286\" y=\"52\" class=\"bs\">remotes</text><text x=\"170\" y=\"96\" class=\"bs\">cada API Spring valida o JWT</text>"),
 "ds":W(120,"<text x=\"170\" y=\"16\" class=\"bt\">igual por fora, separado por dentro</text><rect x=\"8\" y=\"34\" width=\"92\" height=\"28\" rx=\"8\" class=\"b2\"/><text x=\"54\" y=\"52\" class=\"bs\">tokens :root</text><path d=\"M102,48 L120,48\" class=\"l\"/><path d=\"M120,48 L113,44 L113,52 Z\" class=\"h\"/><rect x=\"122\" y=\"34\" width=\"96\" height=\"28\" rx=\"8\" class=\"b1\"/><text x=\"170\" y=\"52\" class=\"bs\">design system</text><path d=\"M220,48 L238,48\" class=\"l\"/><path d=\"M238,48 L231,44 L231,52 Z\" class=\"h\"/><rect x=\"240\" y=\"34\" width=\"92\" height=\"28\" rx=\"8\" class=\"b2\"/><text x=\"286\" y=\"52\" class=\"bs\">CSS escopado</text><text x=\"170\" y=\"96\" class=\"bs\">@layer fixa a ordem</text>"),
 "perf":W(120,"<text x=\"170\" y=\"16\" class=\"bt\">medir e cortar</text><rect x=\"8\" y=\"34\" width=\"92\" height=\"28\" rx=\"8\" class=\"b2\"/><text x=\"54\" y=\"52\" class=\"bs\">LCP INP CLS</text><path d=\"M102,48 L120,48\" class=\"l\"/><path d=\"M120,48 L113,44 L113,52 Z\" class=\"h\"/><rect x=\"122\" y=\"34\" width=\"96\" height=\"28\" rx=\"8\" class=\"b1\"/><text x=\"170\" y=\"52\" class=\"bs\">preload</text><path d=\"M220,48 L238,48\" class=\"l\"/><path d=\"M238,48 L231,44 L231,52 Z\" class=\"h\"/><rect x=\"240\" y=\"34\" width=\"92\" height=\"28\" rx=\"8\" class=\"b2\"/><text x=\"286\" y=\"52\" class=\"bs\">orçamento CI</text><text x=\"170\" y=\"96\" class=\"bs\">compartilhe o que é grande</text>"),
 "deploy":W(120,"<text x=\"170\" y=\"16\" class=\"bt\">publicar não é promover</text><rect x=\"8\" y=\"34\" width=\"92\" height=\"28\" rx=\"8\" class=\"b2\"/><text x=\"54\" y=\"52\" class=\"bs\">pasta v43</text><path d=\"M102,48 L120,48\" class=\"l\"/><path d=\"M120,48 L113,44 L113,52 Z\" class=\"h\"/><rect x=\"122\" y=\"34\" width=\"96\" height=\"28\" rx=\"8\" class=\"b1\"/><text x=\"170\" y=\"52\" class=\"bs\">fumaça</text><path d=\"M220,48 L238,48\" class=\"l\"/><path d=\"M238,48 L231,44 L231,52 Z\" class=\"h\"/><rect x=\"240\" y=\"34\" width=\"92\" height=\"28\" rx=\"8\" class=\"b2\"/><text x=\"286\" y=\"52\" class=\"bs\">manifesto</text><text x=\"170\" y=\"96\" class=\"bs\">rollback = apontar para v42</text>")
};

var T=[
{g:"01",n:"Quando dividir o frontend",s:"Micro frontends resolvem um problema de organização entre times, não de desempen",c:"var(--cyan)",cs:"var(--purple-soft)",items:[
 {t:"Micro frontends e a Lei de Conway",x:"decomposição vertical",dg:"decomp",oq:"Dividir a interface em partes verticais, cada uma de um time, integradas no navegador por um shell.",ps:"Deixar vários times entregarem a interface sem disputar o mesmo repositório e o mesmo deploy.",cf:"O shell cuida do layout, da autenticação e das rotas principais e carrega os remotes em tempo de execução. Erro comum: adotar com um time só."},
 {t:"Estratégias de composição",x:"build, servidor, iframe, runtime",dg:"compor",oq:"As formas de juntar as partes dos times numa página: no build, no servidor, na borda, por iframe ou em runtime no navegador.",ps:"Escolher a integração pelo que a tela precisa: SEO, isolamento ou interação rica.",cf:"Quanto mais tarde a integração, mais independente o deploy. Erro comum: chamar pacote npm de micro frontend."}
]},
{g:"02",n:"Native Federation",s:"Como o navegador carrega e compartilha módulos de vários times sem o runtime do ",c:"var(--purple)",cs:"var(--purple-soft)",items:[
 {t:"Native Federation por baixo dos panos",x:"ESM e import maps",dg:"imap",oq:"Federação de módulos usando ESM e import maps do navegador, sem depender do runtime do Webpack.",ps:"Usar empacotadores modernos (esbuild, Vite) numa arquitetura de micro frontends.",cf:"O build gera módulos ESM e metadados; o import map liga nomes de pacotes a URLs; import() carrega sob demanda. Erro comum: esquecer o CORS no servidor do remote."},
 {t:"O contrato do federation.config.js",x:"exposes, shared, singleton",dg:"config",oq:"Arquivo que declara o que o remote expõe e como as dependências são compartilhadas.",ps:"Evitar duas instâncias de React ou Angular na mesma página e versões incompatíveis.",cf:"singleton garante uma instância; strictVersion confere a faixa SemVer; skip tira pacotes do compartilhamento. Erro comum: React sem singleton (Invalid hook call)."},
 {t:"O shell resiliente",x:"manifesto e fallback",dg:"shell",oq:"Shell que lê os remotes de um manifesto em runtime, carrega cada um na sua rota e trata a falha.",ps:"Trocar a versão de um remote sem rebuild do shell e impedir que um remote fora do ar derrube tudo.",cf:"initFederation lê o manifesto; loadRemoteModule baixa na rota; o catch mostra um fallback. Erro comum: manifesto com cache longo."}
]},
{g:"03",n:"Comunicação e sessão",s:"Avisar por evento e fazer login uma vez só, no shell.",c:"var(--pink)",cs:"var(--pink-soft)",items:[
 {t:"Comunicação desacoplada",x:"CustomEvent e BroadcastChannel",dg:"eventos",oq:"Micro frontends trocam avisos por eventos do navegador, sem chamar o código interno uns dos outros.",ps:"Manter os times independentes mesmo quando as telas precisam conversar.",cf:"CustomEvent no mesmo documento, BroadcastChannel entre abas, History API para rotas. Erro comum: payload de evento sem versão."},
 {t:"Autenticação e estado compartilhado",x:"login uma vez, no shell",dg:"auth",oq:"O shell faz o login OIDC e entrega aos remotes só um contrato pequeno com o token e o usuário.",ps:"Um login só, um logout que vale para tudo e um único lugar que renova o token.",cf:"Biblioteca singleton com o token em memória; cada API Spring valida o JWT. Erro comum: token no localStorage."}
]},
{g:"04",n:"Qualidade e operação",s:"Visual consistente, página rápida e deploy que dá para desfazer.",c:"var(--teal)",cs:"var(--teal-soft)",items:[
 {t:"Design system e isolamento de CSS",x:"tokens, pacote, escopo",dg:"ds",oq:"Tokens globais definidos pelo shell, componentes num pacote versionado e CSS escopado em cada remote.",ps:"Manter a cara de um produto só sem que o estilo de um time quebre a tela de outro.",cf:"Custom properties em :root, encapsulamento do framework ou prefixo, @layer para a ordem. Erro comum: CSS global no remote."},
 {t:"Performance",x:"Web Vitals e orçamento",dg:"perf",oq:"O custo de dividir (mais requisições, cascata, duplicação) e como medir e cortar.",ps:"Manter o ganho organizacional sem deixar a página mais lenta para o usuário.",cf:"Medir LCP, INP e CLS; modulepreload; shared para o que é grande; orçamento no CI. Erro comum: framework duplicado."},
 {t:"Testes, versionamento e deploy",x:"contrato e rollback",dg:"deploy",oq:"Teste de contrato no CI de cada time, publicação em pasta imutável e promoção pelo manifesto.",ps:"Publicar sozinho várias vezes por dia sem quebrar o vizinho e voltar atrás em segundos.",cf:"Unitários e contrato no remote, fumaça no shell, troca da URL no manifesto. Erro comum: deploy que sobrescreve a pasta."}
]},
{g:"05",n:"Como aprender de verdade",s:"Monte um shell e dois remotes, quebre de propósito e conserte.",c:"var(--amber)",cs:"var(--amber-soft)",items:[
 {t:"O ciclo, as fontes e como praticar",x:"shell + 2 remotes",dg:"ciclo",oq:"Ler o tópico, conferir na documentação e montar um shell com dois remotes.",ps:"Reconhecer na tela os erros reais (CORS, React duplicado) antes de encontrá-los em produção.",cf:"Pesquise pelo sintoma e confira a versão da documentação. Mini-projeto: shell, catálogo e carrinho com evento e login pelo Keycloak."}
]}
];

/* ---------- render ---------- */
var nav=document.getElementById("nav");
var navMap={};
function navHead(txt){var a=document.createElement("a");a.className="sec";a.style.color="var(--soft)";a.style.marginTop="18px";a.style.fontSize=".68rem";a.textContent=txt;nav.appendChild(a);}
var flat=[];T.forEach(function(g){g.items.forEach(function(it){it._g=g;flat.push(it);});});
flat.forEach(function(it,i){it._i=i;it._id=it.t.toLowerCase().replace(/[^a-z0-9]+/g,'-');});
var KEYT="micro-frontends-CL-trilha-v1";
var doneT={};try{doneT=JSON.parse(localStorage.getItem(KEYT)||"{}");}catch(e){}
var track=document.getElementById("track"),lg=document.getElementById("lg");
navHead("A trilha · 5 marcos");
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
navHead("O conteúdo · 5 partes");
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
var KEYM="micro-frontends-CL-conteudo-v1";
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
 var RK="micro-frontends-CL-rev-v1";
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
