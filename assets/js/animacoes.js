/* Mini animacoes dos assuntos.
 *
 * Na pagina:  <figure class="anim" data-anim="a2"><figcaption>Titulo<span>O que observar.</span></figcaption></figure>
 * Na cena (assets/js/animacoes/<trilha>.js):
 *   ANIMACOES["a2"] = {
 *     h: 200,                                   altura do desenho; a largura e sempre 440
 *     n: { api: [80, 60, "API", {s:"texto embaixo", c:"ci", w:100}] },   caixas: centro x, centro y, nome
 *     l: ["api-db"],                            linhas entre as caixas
 *     p: [{ d:"legenda do passo", antes:{...}, go:["api>db|consulta|am"], depois:{ db:{s:"cheio", c:"vm"} } }]
 *   }
 * Uma caixa pode ter: s (texto), c (cor), q:[cheias, total] (quadradinhos), b (barra, de 0 a 1),
 *   L (linhas de lista) com hl (linhas em destaque), o (opacidade), x e y (ela anda ate la).
 * go: cada item e uma etapa; " + " junta mensagens que andam ao mesmo tempo. O final "|x" faz a mensagem se perder.
 * v: [["Sem indice", {cena}], ["Com indice", {cena}]] cria botoes para comparar.
 */
(function () {
  "use strict";
  var CENAS = window.ANIMACOES || {}, NS = "http://www.w3.org/2000/svg", LARG = 440;
  var COR = { ro: "#bd93f9", ci: "#8be9fd", vd: "#50fa7b", am: "#f1fa8c", la: "#ffb86c", rs: "#ff79c6", vm: "#ff7b7b", cz: "#8f9ac2" };
  var parado = matchMedia("(prefers-reduced-motion: reduce)");

  function el(nome, at, pai) {
    var e = document.createElementNS(NS, nome);
    for (var k in at) e.setAttribute(k, at[k]);
    if (pai) pai.appendChild(e);
    return e;
  }
  function botao(texto, classe, pai) {
    var b = document.createElement("button");
    b.type = "button"; b.textContent = texto; if (classe) b.className = classe;
    pai.appendChild(b); return b;
  }
  function junta(a, b) { var r = {}; [a, b].forEach(function (o) { for (var k in o) r[k] = o[k]; }); return r; }

  /* Estado das caixas em cada passo: o inicial mais tudo o que mudou ate ali. */
  function estados(cena) {
    var atual = {}, lista = [];
    for (var id in cena.n) atual[id] = junta({ x: cena.n[id][0], y: cena.n[id][1], t: cena.n[id][2] }, cena.n[id][3]);
    function aplica(m) { var novo = {}; for (var i in atual) novo[i] = junta(atual[i], m && m[i]); atual = novo; return novo; }
    cena.p.forEach(function (p) { lista.push([aplica(p.antes), aplica(p.depois)]); });
    return lista;
  }

  function altura(n) {
    return 15 + (n.t ? 17 : 0) + (n.s != null ? 16 : 0) + (n.b != null ? 14 : 0) + (n.q ? 2 + 13 * Math.ceil(n.q[1] / 10) : 0) + (n.L ? n.L.length * 18 : 0);
  }
  function tamanho(id, todos) {
    var w = 0, h = 0;
    todos.forEach(function (par) {
      par.forEach(function (e) {
        var n = e[id], alt = altura(n);
        var larg = Math.max((n.t || "").length * 8.1, String(n.s == null ? "" : n.s).length * 7.1, n.q ? Math.min(n.q[1], 10) * 10 : 0);
        (n.L || []).forEach(function (l) { larg = Math.max(larg, l.length * 7.3); });
        w = Math.max(w, n.w || larg + 22); h = Math.max(h, alt);
      });
    });
    return [Math.max(w, 44), Math.max(h, 36)];
  }

  function monta(fig, cena) {
    var est = estados(cena), nos = {}, tam = {}, passo = 0, vez = 0, tocando = false, relogio;
    var svg = el("svg", { viewBox: "0 0 " + LARG + " " + cena.h, "class": "an-tela", role: "img", "aria-label": fig.querySelector("figcaption").firstChild.textContent.trim() });
    var camadaLinhas = el("g", {}, svg), camadaNos = el("g", {}, svg), camadaMsgs = el("g", {}, svg);
    var linhas = (cena.l || []).map(function (l) { var p = l.split("-"); return [p[0], p[1], el("line", { "class": "li" }, camadaLinhas)]; });
    for (var id in cena.n) { tam[id] = tamanho(id, est); nos[id] = el("g", { "class": "no" }, camadaNos); }

    /* Nenhuma caixa passa da borda do desenho. */
    est.forEach(function (par) { par.forEach(function (e) {
      for (var i in e) e[i].x = Math.max(tam[i][0] / 2 + 2, Math.min(LARG - tam[i][0] / 2 - 2, e[i].x));
    }); });

    function pinta(estado) {
      for (var id in nos) desenha(nos[id], estado[id], tam[id]);
      linhas.forEach(function (l) {
        var a = estado[l[0]], b = estado[l[1]], i = borda(a, b, tam[l[0]], [0, 0]), f = borda(b, a, tam[l[1]], [0, 0]);
        l[2].setAttribute("x1", i[0]); l[2].setAttribute("y1", i[1]); l[2].setAttribute("x2", f[0]); l[2].setAttribute("y2", f[1]);
        l[2].style.opacity = Math.min(a.o == null ? 1 : a.o, b.o == null ? 1 : b.o);
      });
    }

    /* As pecas de uma caixa so sao refeitas quando a forma muda; barra e quadradinhos mudam com transicao. */
    function desenha(g, n, t) {
      var w = t[0], h = t[1], y = -altura(n) / 2 + 7.5;
      g.style.setProperty("--c", COR[n.c] || COR.ro);
      g.style.transform = "translate(" + n.x + "px," + n.y + "px)";
      g.style.opacity = n.o == null ? 1 : n.o;
      var forma = [!!n.t, n.s != null, n.b != null, n.q && n.q[1], n.L && n.L.length].join();
      if (g._forma !== forma) {
        g._forma = forma; g.textContent = ""; g._p = {};
        el("rect", { "class": "cx", x: -w / 2, y: -h / 2, width: w, height: h, rx: 11 }, g);
        if (n.t) { g._p.t = el("text", { y: y + 13 }, g); y += 17; }
        if (n.s != null) { g._p.s = el("text", { "class": "su", y: y + 12 }, g); y += 16; }
        if (n.b != null) {
          el("rect", { "class": "fu", x: -w / 2 + 10, y: y + 4, width: w - 20, height: 7, rx: 3.5 }, g);
          g._p.b = el("rect", { "class": "ba", x: -w / 2 + 10, y: y + 4, width: 0, height: 7, rx: 3.5 }, g); y += 14;
        }
        if (n.q) {
          g._p.q = [];
          for (var i = 0; i < n.q[1]; i++) {
            var porLinha = Math.min(n.q[1], 10);
            g._p.q.push(el("rect", { "class": "qd", x: -porLinha * 5 + (i % 10) * 10 + 1, y: y + 4 + 13 * Math.floor(i / 10), width: 8, height: 9, rx: 2.5 }, g));
          }
          y += 2 + 13 * Math.ceil(n.q[1] / 10);
        }
        if (n.L) g._p.L = n.L.map(function (_, i) {
          return [el("rect", { "class": "hl", x: -w / 2 + 4, y: y + i * 18, width: w - 8, height: 18, rx: 5 }, g), el("text", { "class": "ln", y: y + 13 + i * 18 }, g)];
        });
      }
      var p = g._p;
      if (p.t) p.t.textContent = n.t;
      if (p.s) p.s.textContent = n.s;
      if (p.b) p.b.style.width = Math.max(0, Math.min(1, n.b)) * (w - 20) + "px";
      if (p.q) p.q.forEach(function (r, i) { r.setAttribute("class", i < n.q[0] ? "qd on" : "qd"); });
      if (p.L) p.L.forEach(function (l, i) {
        var on = [].concat(n.hl == null ? [] : n.hl).indexOf(i) >= 0;
        l[0].style.display = on ? "" : "none"; l[1].setAttribute("class", on ? "ln on" : "ln"); l[1].textContent = n.L[i];
      });
    }

    /* Uma mensagem sai da borda de uma caixa e para na borda da outra. */
    function borda(de, para, t, folga) {
      var dx = para.x - de.x, dy = para.y - de.y;
      var k = Math.min(dx ? (t[0] / 2 + folga[0]) / Math.abs(dx) : 9, dy ? (t[1] / 2 + folga[1]) / Math.abs(dy) : 9, 0.5);
      return [de.x + dx * k, de.y + dy * k];
    }
    function anda(texto, estado, minha) {
      return new Promise(function (fim) {
        var p = texto.trim().split("|"), rota = p[0].split(">"), a = rota[0], b = rota[1], rot = p[1] || "";
        var larg = rot ? rot.length * 7.3 + 16 : 14, alt = rot ? 21 : 14;
        var de = borda(estado[a], estado[b], tam[a], [larg / 2, alt / 2]), ate = borda(estado[b], estado[a], tam[b], [0, 0]);
        var g = el("g", { "class": "pa" }, camadaMsgs); g.style.setProperty("--c", COR[p[2]] || COR.ci);
        el("rect", { x: -larg / 2, y: -alt / 2, width: larg, height: alt, rx: alt / 2 }, g);
        if (rot) el("text", { y: 4.3 }, g).textContent = rot;
        var perde = p[3] === "x", dist = Math.hypot(ate[0] - de[0], ate[1] - de[1]), dura = Math.max(650, Math.min(1300, dist * 7)), t0;
        requestAnimationFrame(function quadro(t) {
          if (minha !== vez) { g.remove(); return fim(); }
          t0 = t0 || t;
          var k = Math.min(1, (t - t0) / dura), s = k < .5 ? 2 * k * k : 1 - Math.pow(-2 * k + 2, 2) / 2;
          if (perde) s *= .55;
          g.setAttribute("transform", "translate(" + (de[0] + (ate[0] - de[0]) * s) + " " + (de[1] + (ate[1] - de[1]) * s) + ")");
          g.style.opacity = perde ? (k < .6 ? 1 : 1 - (k - .6) / .4) : (k > .9 ? 1 - (k - .9) * 8 : 1);
          if (k < 1) requestAnimationFrame(quadro); else { g.remove(); fim(); }
        });
      });
    }

    var fala = document.createElement("div"), ctl = document.createElement("div");
    fala.className = "an-fala"; fala.setAttribute("aria-live", "polite"); ctl.className = "an-ctl";
    cena.p.forEach(function (p) { var s = document.createElement("span"); s.textContent = p.d; fala.appendChild(s); });
    var play = botao("Assistir", "an-play", ctl), volta = botao("Voltar", "", ctl), segue = botao("Avançar", "", ctl), conta = document.createElement("output");
    ctl.appendChild(conta);

    function rotulos() {
      play.textContent = tocando ? "Pausar" : passo === cena.p.length - 1 ? "Rever" : "Assistir";
      volta.disabled = passo === 0; segue.disabled = passo === cena.p.length - 1;
      conta.textContent = (passo + 1) + " de " + cena.p.length;
      [].forEach.call(fala.children, function (s, i) { s.className = i === passo ? "on" : ""; });
    }
    /* Mostra um passo: muda o que vem antes, anda com as mensagens e muda o que vem depois. */
    function mostra(i) {
      var minha = ++vez, p = cena.p[i], fila = Promise.resolve();
      passo = i; clearTimeout(relogio); rotulos(); pinta(est[i][0]);
      if (!parado.matches) (p.go || []).forEach(function (etapa) {
        fila = fila.then(function () {
          if (minha === vez) return Promise.all(etapa.split(" + ").map(function (m) { return anda(m, est[i][0], minha); }));
        });
      });
      fila.then(function () {
        if (minha !== vez) return;
        pinta(est[i][1]);
        if (!tocando) return;
        if (i === cena.p.length - 1) { tocando = false; return rotulos(); }
        relogio = setTimeout(function () { mostra(i + 1); }, Math.max(1700, p.d.length * 42));
      });
    }
    function para() { tocando = false; clearTimeout(relogio); }
    play.onclick = function () {
      if (tocando) { para(); return rotulos(); }
      tocando = true; mostra(passo === cena.p.length - 1 ? 0 : passo);
    };
    volta.onclick = function () { para(); mostra(passo - 1); };
    segue.onclick = function () { para(); mostra(passo + 1); };
    rotulos(); pinta(est[0][cena.p.length > 1 ? 0 : 1]);

    var caixa = document.createElement("div");
    caixa.appendChild(svg); caixa.appendChild(fala); if (cena.p.length > 1) caixa.appendChild(ctl);
    caixa._para = function () { para(); vez++; };
    return caixa;
  }

  function liga(fig) {
    var cena = CENAS[fig.dataset.anim], atual;
    if (!cena || fig.dataset.pronta) return;
    fig.dataset.pronta = "1";
    if (!cena.v) return fig.appendChild(monta(fig, cena));
    var abas = document.createElement("div"); abas.className = "an-abas"; fig.appendChild(abas);
    var botoes = cena.v.map(function (v, i) { var b = botao(v[0], "", abas); b.onclick = function () { escolhe(i); }; return b; });
    function escolhe(i) {
      botoes.forEach(function (b, j) { b.setAttribute("aria-pressed", i === j); });
      if (atual) { atual._para(); atual.remove(); }
      atual = monta(fig, junta(junta(cena, { v: null }), cena.v[i][1])); fig.appendChild(atual);
    }
    escolhe(0);
  }
  [].forEach.call(document.querySelectorAll("figure.anim[data-anim]"), liga);
})();
