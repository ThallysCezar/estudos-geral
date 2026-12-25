// Suíte de testes automatizados de regressão e contratos (Node:test)
// Garante que nenhuma alteração arquitetural ou migração quebre rotas, links,
// estados de localStorage, segurança de backup, dados da paleta ou contratos de tema.
import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { execFileSync } from 'node:child_process';
import { versionar } from '../versiona-aula.mjs';

const RAIZ = path.resolve(new URL('../..', import.meta.url).pathname.replace(/^\/([A-Za-z]:)/, '$1'));

/**
 * Le um documento junto com o JavaScript dos <script src> locais que ele carrega.
 * Desde 2026-10-09 o JS inline foi extraido para assets/js/*.inline.js, para sair
 * do caminho critico de renderizacao. Contratos como PALETTE_DATA, SEM e as
 * protecoes de backup vivem nesses arquivos agora, entao ler so o HTML daria
 * falso negativo.
 */
function lerComScripts(docRelativo) {
  const abs = path.join(RAIZ, docRelativo);
  const html = fs.readFileSync(abs, 'utf8');
  const base = path.posix.dirname(docRelativo.replace(/\\/g, '/'));
  let juntos = html;
  for (const m of html.matchAll(/<script\b[^>]*\ssrc="([^"]+)"/gi)) {
    const src = m[1];
    if (/^(https?:)?\/\//i.test(src)) continue;
    try {
      juntos += '\n' + fs.readFileSync(path.join(RAIZ, path.posix.join(base, src.split('?')[0])), 'utf8');
    } catch { /* ausencia de arquivo e coberta pelo teste de links */ }
  }
  return juntos;
}

const DOCUMENTOS_ESPERADOS = [
  'index.html',
  'acervo.html',
  'trilhas/java.html',
  'trilhas/spring.html',
  'trilhas/arquitetura.html',
  'trilhas/docker-kubernetes.html',
  'trilhas/nuvem.html',
  'trilhas/mensageria.html',
  'trilhas/system-design.html',
  'trilhas/ia.html',
  'cadernos/conceitos-backend.html',
  'cadernos/biblioteca.html',
  'cadernos/linux.html',
  'cadernos/git.html',
  'cadernos/ingles.html',
  'cadernos/oratoria.html',
  'cadernos/governanca-seguranca.html',
  'cadernos/financas-investimentos.html',
  'cadernos/python-para-java.html',
  'cadernos/micro-frontends.html',
  'lab/projetos.html',
  'lab/plano-de-pratica.html',
  'lab/certificacoes.html',
  'lab/simulados.html'
];

test('1. Existência e integridade de todos os 18 documentos fundamentais', () => {
  for (const doc of DOCUMENTOS_ESPERADOS) {
    const abs = path.join(RAIZ, doc);
    assert.ok(fs.existsSync(abs), `Documento obrigatório não encontrado: ${doc}`);
    const stat = fs.statSync(abs);
    assert.ok(stat.size > 5000, `Documento ${doc} parece truncado ou vazio (${stat.size} bytes)`);
  }
});

test('2. Visual próprio e meta viewport responsivo em todos os documentos', () => {
  for (const doc of DOCUMENTOS_ESPERADOS) {
    const abs = path.join(RAIZ, doc);
    const html = fs.readFileSync(abs, 'utf8');
    assert.match(html, /<meta\s+name=["']viewport["']/i, `${doc} está sem meta viewport responsivo`);
    // Tela inicial: inicio.css; trilhas e cadernos: estudo.css; prática e ferramentas: painel.css
    assert.match(html, /<link rel="stylesheet" href="(\.\.\/)?assets\/css\/(painel|estudo|inicio)\.css">/, `${doc} não carrega o CSS do seu visual`);
  }
});

test('2b. Títulos simples e etapas do OrderFlow acompanham os tópicos e os marcos', () => {
  const window = {};
  for (const arquivo of ['assets/js/indice.js', 'assets/js/titulos-simples.js', 'assets/js/orderflow-passos.js']) {
    new Function('window', fs.readFileSync(path.join(RAIZ, arquivo), 'utf8'))(window);
  }
  const { docs, marcos } = window.ESTUDOS_INDICE;
  const esperados = {};
  for (const d of docs) if (d.topicos.length) esperados[d.url] = d.topicos.map((t) => t[0]);
  assert.deepEqual(Object.keys(window.ESTUDOS_TITULOS).sort(), Object.keys(esperados).sort());
  for (const [url, ids] of Object.entries(esperados)) {
    assert.deepEqual(Object.keys(window.ESTUDOS_TITULOS[url]).sort(), [...ids].sort(), `Títulos simples desatualizados: ${url}`);
  }
  assert.deepEqual(window.ORDERFLOW_PASSOS.map((m) => m.marco), marcos.map((m) => m.id));
  const topicos = new Set(docs.flatMap((d) => d.topicos.map((t) => `${d.url}#${t[0]}`)));
  const passos = window.ORDERFLOW_PASSOS.flatMap((m) => m.passos);
  assert.equal(new Set(passos.map((p) => p.id)).size, passos.length, 'Etapa do OrderFlow com id repetido');
  for (const p of passos) for (const u of p.leia) assert.ok(topicos.has(u), `Etapa ${p.id} aponta para um tópico que não existe: ${u}`);
});

test('3. Ausência da armadilha de realce de sintaxe em cascata (corrupção de tags ou vazamento como texto)', () => {
  for (const doc of DOCUMENTOS_ESPERADOS) {
    const abs = path.join(RAIZ, doc);
    const htmlSemScript = fs.readFileSync(abs, 'utf8')
      .replace(/<script[\s\S]*?<\/script>/gi, '')
      .replace(/<style[\s\S]*?<\/style>/gi, '');
    // Detecta se uma tag foi inserida dentro de outra (<span ... <span) ou se class="s"> vazou fora de tag (<span class=)
    const corrupcaoCascata = /<span[^>]*<span[^>]*class="s">/i.test(htmlSemScript);
    const vazamentoComoTexto = />\s*class="s">/i.test(htmlSemScript);
    assert.ok(!corrupcaoCascata, `Regressão detectada em ${doc}: aninhamento corrompido de tags de realce`);
    assert.ok(!vazamentoComoTexto, `Regressão detectada em ${doc}: vazamento de fragmento class="s"> visível no texto`);
  }
});

test('4. Contrato da Paleta de Comandos (Ctrl+K) em index.html', () => {
  const indexHtml = lerComScripts('index.html');
  const match = indexHtml.match(/var\s+PALETTE_DATA\s*=\s*(\[[\s\S]*?\]);/);
  assert.ok(match, 'Array PALETTE_DATA não encontrado em index.html');

  // Eval seguro do array com Function
  const palette = new Function(`return ${match[1]}`)();
  assert.ok(Array.isArray(palette), 'PALETTE_DATA deve ser um array');
  assert.ok(palette.length >= 25, `PALETTE_DATA tem poucos itens (${palette.length})`);

  for (const item of palette) {
    assert.ok(item.t, 'Item da paleta sem título (t)');
    assert.ok(item.url, `Item ${item.t} sem URL`);
    const [relFile, anchor] = item.url.split('#');
    const targetPath = path.join(RAIZ, relFile);
    assert.ok(fs.existsSync(targetPath), `URL da paleta aponta para arquivo inexistente: ${relFile}`);

    if (anchor) {
      const targetHtml = fs.readFileSync(targetPath, 'utf8');
      const hasId = targetHtml.includes(`id="${anchor}"`) || targetHtml.includes(`name="${anchor}"`);
      // Exceção posicional para ia.html se id gerado dinamicamente
      const isDynamicIa = relFile.includes('ia.html') && /^t_\d+$/.test(anchor);
      assert.ok(hasId || isDynamicIa, `Âncora #${anchor} não existe no arquivo ${relFile}`);
    }
  }
});

test('5. Contrato do Cronograma Semanal (SEM) em index.html', () => {
  const indexHtml = lerComScripts('index.html');
  const match = indexHtml.match(/var\s+SEM\s*=\s*(\[[\s\S]*?\]);/);
  assert.ok(match, 'Array SEM não encontrado em index.html');

  const sem = new Function(`return ${match[1]}`)();
  assert.equal(sem.length, 7, 'SEM deve ter exatamente 7 dias');

  const diasEsperados = ['seg', 'ter', 'qua', 'qui', 'sex', 'sáb', 'dom'];
  sem.forEach((dia, idx) => {
    assert.equal(dia.sig, diasEsperados[idx], `Dia ${idx} deve ter sigla ${diasEsperados[idx]}`);
    assert.ok(dia.tema, `Dia ${dia.sig} sem tema`);
    assert.ok(dia.cor, `Dia ${dia.sig} sem cor definida`);
    assert.ok(dia.opcoes?.length, `Dia ${dia.sig} sem documentos`);
    for (const o of dia.opcoes) {
      assert.ok(o.nome && fs.existsSync(path.join(RAIZ, o.f)), `Opcao de ${dia.sig} sem nome ou sem arquivo: ${o.f}`);
    }
    if (dia.doc) {
      assert.ok(fs.existsSync(path.join(RAIZ, dia.doc)), `Documento principal de ${dia.sig} não existe: ${dia.doc}`);
    }
  });

  assert.ok(sem[1].opcoes.length > 1, 'Terça-feira alterna Spring e Mensageria');
  assert.ok(sem[5].opcoes.length > 1, 'Sábado alterna Inglês, Oratória e dúvidas');
});

test('6. Contrato de Segurança de Backup e Restauração', () => {
  const indexHtml = lerComScripts('index.html');
  // Deve conter proteção contra vazamento de credenciais na exportação
  assert.match(indexHtml, /api_key|token|secret|credential|password/i, 'index.html não contém filtro de credenciais na exportação');
  // Deve conter proteção contra Prototype Pollution na importação
  assert.match(indexHtml, /__proto__|constructor|prototype/, 'index.html não contém proteção contra Prototype Pollution');
});

test('7. Integridade de links e âncoras locais em todos os documentos (check-links)', () => {
  const cacheIds = new Map();
  function getIds(abs) {
    if (!cacheIds.has(abs)) {
      const s = new Set();
      try {
        const t = fs.readFileSync(abs, 'utf8');
        for (const m of t.matchAll(/\sid\s*=\s*"([^"]+)"/g)) s.add(m[1]);
        for (const m of t.matchAll(/\sname\s*=\s*"([^"]+)"/g)) s.add(m[1]);
        if (/"t_"\s*\+/.test(t)) for (let i = 0; i < 60; i++) s.add('t_' + i);
      } catch {}
      cacheIds.set(abs, s);
    }
    return cacheIds.get(abs);
  }

  const semCodigo = (t) => t.replace(/<pre[\s\S]*?<\/pre>/gi, '').replace(/<code[\s\S]*?<\/code>/gi, '');
  const semScript = (t) => t.replace(/<script[\s\S]*?<\/script>/gi, '').replace(/<style[\s\S]*?<\/style>/gi, '');
  const EXTERNO = /^(https?:|\/\/|mailto:|tel:|data:|javascript:|#$)/i;

  let falhas = 0;
  for (const doc of DOCUMENTOS_ESPERADOS) {
    const abs = path.join(RAIZ, doc);
    const texto = fs.readFileSync(abs, 'utf8');
    const alvos = [];
    for (const m of semCodigo(semScript(texto)).matchAll(/\s(?:href|src)\s*=\s*"([^"]+)"/g)) {
      alvos.push(m[1]);
    }

    for (const alvo of alvos) {
      if (EXTERNO.test(alvo)) continue;
      const [comVersao, ancora] = alvo.split('#');
      const parteArq = comVersao.split('?')[0]; // ?v=... não faz parte do arquivo
      let alvoAbs = parteArq ? path.resolve(path.dirname(abs), parteArq) : abs;

      if (!fs.existsSync(alvoAbs)) {
        assert.fail(`Link quebrado em ${doc}: ${alvo} -> arquivo ${alvoAbs} não existe`);
        falhas++;
      }
      if (ancora) {
        const idsAlvo = getIds(alvoAbs);
        if (idsAlvo && !idsAlvo.has(ancora)) {
          // Checa se ia.html dinâmico
          const isDyn = alvoAbs.includes('ia.html') && /^t_\d+$/.test(ancora);
          if (!isDyn) {
            assert.fail(`Âncora quebrada em ${doc}: #${ancora} não existe em ${alvoAbs}`);
            falhas++;
          }
        }
      }
    }
  }
  assert.equal(falhas, 0, 'Não deve haver nenhum link ou âncora quebrada');
});

test('8. Balanço de tags de bloco estruturais por tópico (article, section, div, details, figure)', () => {
  const BLOCOS = ['article', 'section', 'div', 'details', 'figure'];

  for (const doc of DOCUMENTOS_ESPERADOS) {
    const abs = path.join(RAIZ, doc);
    const texto = fs.readFileSync(abs, 'utf8');
    const artigos = texto
      .split('<article class="topic"')
      .slice(1)
      .map((a) => a.split('</article>')[0]);

    artigos.forEach((corpo, i) => {
      const topicoHtml = '<article class="topic"' + corpo + '</article>';
      for (const tag of BLOCOS) {
        const abertas = (topicoHtml.match(new RegExp('<' + tag + '(?=[\\s>/])', 'gi')) || []).length;
        const fechadas = (topicoHtml.match(new RegExp('</' + tag + '\\s*>', 'gi')) || []).length;
        assert.equal(
          abertas,
          fechadas,
          `Desbalanço da tag <${tag}> em ${doc} (tópico #${i + 1}): ${abertas} abertas vs ${fechadas} fechadas`
        );
      }
    });
  }
});

test('9. Existência dos elementos de interação fundamentais em index.html', () => {
  const indexHtml = lerComScripts('index.html');
  const idsObrigatorios = [
    'btnPalette',
    'btnBackup',
    'paletteScrim',
    'paletteInput',
    'paletteResults',
    'backupModal',
    'btnExportarJson',
    'btnRestaurarJson',
    'progressMount',
    'passoRevisar',
    'passoFazer',
    'ajuda',
    'wk'
  ];

  for (const id of idsObrigatorios) {
    const regex = new RegExp(`id=["']${id}["']`);
    assert.ok(regex.test(indexHtml), `Elemento DOM com ID '${id}' obrigatório não encontrado em index.html`);
  }
});

test('10. Contrato de correspondência e ordem dos pilares no chassi (Como usar = 3 e Por que importa = 4)', () => {
  // A convenção canônica do site e do Spec.md exige rigorosamente:
  // 1. O que é?
  // 2. Para que serve?
  // 3. Como usar / Como aplicar?
  // 4. Por que importa? / Porque importa?
  // 5. Como funciona por baixo dos panos?
  //
  // Validação feita pelo TEXTO DO RÓTULO (não pela classe CSS, que pode ser reutilizada
  // estilisticamente em listas e sub-blocos internos como no duo de On-Behalf-Of).
  const docsComPilares = [
    'trilhas/arquitetura.html',
    'trilhas/docker-kubernetes.html',
    'trilhas/nuvem.html'
  ];

  let totalUsar = 0;
  let totalImporta = 0;
  let totalOque = 0;
  let totalServe = 0;
  let totalFunciona = 0;

  for (const doc of docsComPilares) {
    const abs = path.join(RAIZ, doc);
    const html = fs.readFileSync(abs, 'utf8');

    const regex = /(?:<div\s+class=["']pilar-header["'][^>]*>|<h[45][^>]*>|<b>)[^<\r\n]*?(?:<[^>]+>[^<\r\n]*?)*?(\d+)\s*\.\s*([^<\r\n]+)/gi;
    let m;
    while ((m = regex.exec(html)) !== null) {
      const num = parseInt(m[1], 10);
      const texto = m[2].trim();

      if (/^Como\s*usar/i.test(texto)) {
        assert.equal(num, 3, `Em ${doc}, pilar 'Como usar' deve ser estritamente 3, mas encontrado ${num} ("${texto}")`);
        totalUsar++;
      } else if (/^Por\s*qu?e\s*(?:importa|é\s*importante)/i.test(texto)) {
        assert.equal(num, 4, `Em ${doc}, pilar 'Por que importa' deve ser estritamente 4, mas encontrado ${num} ("${texto}")`);
        totalImporta++;
      } else if (/^O\s*que\s*[eé]/i.test(texto)) {
        assert.equal(num, 1, `Em ${doc}, pilar 'O que é' deve ser estritamente 1, mas encontrado ${num} ("${texto}")`);
        totalOque++;
      } else if (/^Para\s*que\s*serve/i.test(texto)) {
        assert.equal(num, 2, `Em ${doc}, pilar 'Para que serve' deve ser estritamente 2, mas encontrado ${num} ("${texto}")`);
        totalServe++;
      } else if (/^Como\s*funciona/i.test(texto)) {
        assert.equal(num, 5, `Em ${doc}, pilar 'Como funciona' deve ser estritamente 5, mas encontrado ${num} ("${texto}")`);
        totalFunciona++;
      }
    }
  }

  // Garante que todos os 5 pilares foram amplamente inspecionados
  // Piso 141: mensageria e IA migraram para o chassi didatico; Java e Spring perderam os numeros nos rotulos.
  assert.ok(totalUsar >= 141, `Esperado validar ao menos 141 blocos 'Como usar', mas encontrados ${totalUsar}`);
  assert.ok(totalImporta >= 141, `Esperado validar ao menos 141 blocos 'Por que importa', mas encontrados ${totalImporta}`);
  assert.ok(totalOque >= 141, `Esperado validar ao menos 141 blocos 'O que é', mas encontrados ${totalOque}`);
  assert.ok(totalServe >= 141, `Esperado validar ao menos 141 blocos 'Para que serve', mas encontrados ${totalServe}`);
  assert.ok(totalFunciona >= 141, `Esperado validar ao menos 141 blocos 'Como funciona', mas encontrados ${totalFunciona}`);
});

test('11. Inventário de documentos consistente entre Acervo, busca global e README', () => {
  const extrairArray = (texto, nome, origem) => {
    const match = texto.match(new RegExp(`var\\s+${nome}\\s*=\\s*(\\[[\\s\\S]*?\\]);`));
    assert.ok(match, `Array ${nome} não encontrado em ${origem}`);
    return new Function(`return ${match[1]}`)();
  };

  const documentos = DOCUMENTOS_ESPERADOS.filter((doc) =>
    doc.startsWith('trilhas/') || doc.startsWith('cadernos/') || doc.startsWith('lab/') || doc.startsWith('ferramentas/')
  );
  const acervo = lerComScripts('acervo.html');
  const index = lerComScripts('index.html');
  const docsAcervo = extrairArray(acervo, 'DOCS', 'acervo.html');
  const paletaAcervo = extrairArray(acervo, 'PALETTE_DATA', 'acervo.html');
  const paletaHome = extrairArray(index, 'PALETTE_DATA', 'index.html');

  const arquivosAcervo = docsAcervo.map((item) => item.file);
  assert.equal(new Set(arquivosAcervo).size, arquivosAcervo.length, 'DOCS do Acervo não deve repetir documentos');
  for (const doc of documentos) {
    assert.ok(arquivosAcervo.includes(doc), `${doc} está fora do índice pesquisável do Acervo`);
    assert.ok(paletaAcervo.some((item) => item.url.split('#')[0] === doc), `${doc} está fora da busca Ctrl+K do Acervo`);
    assert.ok(paletaHome.some((item) => item.url.split('#')[0] === doc), `${doc} está fora da busca Ctrl+K da Home`);
    assert.ok(fs.readFileSync(path.join(RAIZ, 'README.md'), 'utf8').includes(`(${doc})`), `${doc} está fora do inventário do README`);
  }
  assert.equal(arquivosAcervo.length, documentos.length, 'Acervo contém documentos fora do inventário oficial');
});

test('12. Índice de tópicos e marcos em dia com as páginas', () => {
  execFileSync(process.execPath, [path.join(RAIZ, 'scripts/gera-indice.mjs'), '--conferir'], { stdio: 'pipe' });
});

test('13. O backup leva todas as chaves de progresso e nenhuma chave de API', () => {
  const janela = {};
  new Function('window', 'document', fs.readFileSync(path.join(RAIZ, 'assets/js/dados.js'), 'utf8'))(
    janela, { getElementById: () => null }
  );
  const eh = janela.Estudos.ehProgresso;

  // Toda chave declarada nos scripts das paginas (KEY="...", KEYT="...", RK="...") precisa entrar.
  const dir = path.join(RAIZ, 'assets/js');
  const chaves = new Set();
  for (const f of fs.readdirSync(dir).filter((n) => n.endsWith('.js'))) {
    const js = fs.readFileSync(path.join(dir, f), 'utf8');
    for (const m of js.matchAll(/\b(?:KEY[A-Z]?|RK|CHAVE|REV_KEY|SETTINGS_KEY|SESSION_KEY)\s*=\s*["']([^"']+)["']/g)) chaves.add(m[1]);
  }
  assert.ok(chaves.size > 35, `Poucas chaves encontradas (${chaves.size}); o padrao da busca mudou?`);
  for (const k of chaves) assert.ok(eh(k), `A chave ${k} ficaria fora do backup`);
  for (const k of ['pratica.ex.ex-1', 'ml.streak', 'quiz_xp', 'site.ultimo-topico.v1']) assert.ok(eh(k), k);

  for (const k of ['gemini_api_key', 'refinador_groq_api_key', '__proto__', 'constructor', 'qualquer-outra']) {
    assert.ok(!eh(k), `${k} nao pode entrar no backup`);
  }
});

test('14. Texto entre < e > não vira etiqueta HTML', () => {
  // Um `List<Item>` sem escape some da tela, inclusive dentro de exemplos de código.
  const conhecidas = new Set(('a abbr article aside b blockquote body br button caption circle code col colgroup '
    + 'dd defs desc details dialog div dl dt ellipse em figcaption figure footer form g h1 h2 h3 h4 h5 h6 head header hr '
    + 'html i iframe img input kbd label legend li line lineargradient link main mark marker meta nav noscript ol '
    + 'optgroup option p path pattern picture polygon polyline pre q radialgradient rect s samp script section '
    + 'select small source span stop strong style sub summary sup svg symbol table tbody td template text textarea '
    + 'tfoot th thead time title tr tspan u ul use var video').split(' '));
  const erros = [];
  for (const dir of ['trilhas', 'cadernos', 'lab', 'ferramentas']) {
    for (const nome of fs.readdirSync(path.join(RAIZ, dir)).filter((n) => n.endsWith('.html'))) {
      const html = fs.readFileSync(path.join(RAIZ, dir, nome), 'utf8')
        .replace(/<!--[\s\S]*?-->/g, '')
        .replace(/<(script|style)\b[\s\S]*?<\/\1>/gi, '')
        .replace(/="[^"]*"/g, '=""');
      for (const m of html.matchAll(/<\/?([a-zA-Z][\w-]*)|<\?/g)) {
        if (!m[1] || !conhecidas.has(m[1].toLowerCase())) erros.push(`${dir}/${nome}: ${html.slice(m.index, m.index + 40)}`);
      }
    }
  }
  assert.deepEqual(erros, []);
});

test('15. Comando de terminal continua na linha seguinte com uma barra só', () => {
  // `\\` no fim da linha é uma barra literal: o comando copiado para ali.
  const erros = [];
  for (const dir of ['trilhas', 'cadernos', 'lab', 'ferramentas']) {
    for (const nome of fs.readdirSync(path.join(RAIZ, dir)).filter((n) => n.endsWith('.html'))) {
      fs.readFileSync(path.join(RAIZ, dir, nome), 'utf8').split(/\r?\n/)
        .forEach((l, i) => { if (/\\\\\s*$/.test(l)) erros.push(`${dir}/${nome}:${i + 1}`); });
    }
  }
  assert.deepEqual(erros, []);
});

test('16. aula.css e aula.js mudaram: a versão no endereço muda junto', () => {
  // Corrigir com: node scripts/versiona-aula.mjs
  const erros = [];
  for (const dir of ['trilhas', 'cadernos']) {
    for (const nome of fs.readdirSync(path.join(RAIZ, dir)).filter((n) => n.endsWith('.html'))) {
      const html = fs.readFileSync(path.join(RAIZ, dir, nome), 'utf8');
      if (versionar(html) !== html) erros.push(`${dir}/${nome}`);
    }
  }
  assert.deepEqual(erros, []);
});

test('17. Cada animação da página tem a sua cena, e cada cena só cita caixas que existem', async () => {
  const vm = await import('node:vm');
  const erros = [];
  for (const nome of fs.readdirSync(path.join(RAIZ, 'assets/js/animacoes'))) {
    const pagina = nome.replace('.js', '.html');
    const html = fs.readFileSync(path.join(RAIZ, 'trilhas', pagina), 'utf8');
    const janela = {};
    vm.runInNewContext(fs.readFileSync(path.join(RAIZ, 'assets/js/animacoes', nome), 'utf8'), { window: janela });
    const naPagina = [...html.matchAll(/data-anim="([^"]+)"/g)].map((m) => m[1]).sort();
    assert.deepEqual(naPagina, Object.keys(janela.ANIMACOES).sort(), pagina);
    for (const [id, cena] of Object.entries(janela.ANIMACOES)) {
      for (const c of cena.v ? cena.v.map((v) => ({ ...cena, ...v[1] })) : [cena]) {
        const existe = (k) => { if (!c.n[k]) erros.push(`${pagina} ${id}: caixa "${k}"`); };
        (c.l || []).forEach((l) => l.split('-').forEach(existe));
        for (const p of c.p) {
          if (!p.d) erros.push(`${pagina} ${id}: passo sem legenda`);
          [p.antes, p.depois].forEach((e) => Object.keys(e || {}).forEach(existe));
          (p.go || []).forEach((g) => g.split(' + ').forEach((m) => m.trim().split('|')[0].split('>').forEach(existe)));
        }
      }
    }
  }
  assert.deepEqual(erros, []);
});
