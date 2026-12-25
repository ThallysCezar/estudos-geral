/* Visual Painel das paginas de pratica e das ferramentas (a tela inicial tem o proprio script).
 * Depende de visual.js. */
(function(){
  "use strict";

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

  var arte=q(".hero.pn");
  if(arte)arte.insertAdjacentHTML("beforeend",ESTUDOS_VISUAL.arte(v));
  qa("[data-ic]").forEach(function(i){var x=paginas[i.dataset.ic];if(x)i.outerHTML='<svg class="ic" style="color:'+x[0]+'"'+S+x[1]+"</svg>"});
  if(q(".marco"))cartoes();
})();
