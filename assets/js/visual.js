/* Cor, icone e ilustracao de cada pagina. Usado pela tela inicial (index.inline.js) e pelas outras paginas (painel.js). */
(function(){
  "use strict";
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
    "https://thallyscezar.github.io/docs-md/":["#aab4ff",'<path d="M6 3h8l4 4v14H6zM14 3v4h4M9 12h6M9 16h6"/>'],
    "ferramentas/tutorial-api.html":["#ffd166",'<circle cx="8" cy="15" r="4"/><path d="M11 12l9-9M16 7l3 3"/>'],
    "ferramentas/pomodoro.html":["#ff8a7a",'<circle cx="12" cy="13" r="8"/><path d="M12 9v4l2.5 2M9 2h6"/>'],
    "lab/plano-de-pratica.html":["#b79bff",'<path d="M12 3l8 4v10l-8 4-8-4V7zM4 7l8 4 8-4M12 11v10"/>'],
    "acervo.html":["#b79bff",'<path d="M4 4h4v16H4zM10 4h4v16h-4zM16 5l3.500-1 3.500 15-3.500 1z" transform="translate(-1 0)"/>']
  };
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
  window.ESTUDOS_VISUAL={paginas:VISUAL,arte:arte};
})();
