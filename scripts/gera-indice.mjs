// Gera assets/js/indice.js: a lista de topicos e de marcos que a tela inicial e a busca usam.
//   node scripts/gera-indice.mjs            regrava o arquivo
//   node scripts/gera-indice.mjs --conferir falha se o arquivo estiver desatualizado
// Rode depois de criar, renomear ou remover um topico ou um marco do plano.
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const RAIZ = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const SAIDA = path.join(RAIZ, 'assets/js/indice.js');
const ler = (rel) => fs.readFileSync(path.join(RAIZ, rel), 'utf8');

const ENTIDADES = { amp: '&', lt: '<', gt: '>', quot: '"', nbsp: ' ', '#39': "'" };
const texto = (html) => html
  .replace(/<[^>]+>/g, '')
  .replace(/&(#?\w+);/g, (tudo, nome) => ENTIDADES[nome] ?? tudo)
  .replace(/\s+/g, ' ')
  .trim();

// Documento, nome curto e a chave do localStorage onde ficam os topicos marcados como dominados.
const DOCS = [
  ['trilhas/java.html', 'Java', 'roadmap-java-mestre-CL-v3'],
  ['trilhas/spring.html', 'Spring', 'spring-completo-CL-conteudo-v1'],
  ['trilhas/arquitetura.html', 'Arquitetura', 'arquitetura-completo-CL-conteudo-v1'],
  ['trilhas/docker-kubernetes.html', 'Docker e Kubernetes', 'docker-k8s-completo-CL-conteudo-v1'],
  ['trilhas/nuvem.html', 'Nuvem', 'nuvem-completo-CL-conteudo-v1'],
  ['trilhas/mensageria.html', 'Mensageria', 'mensageria-rabbitmq-completo-CL-conteudo-v1'],
  ['trilhas/system-design.html', 'System Design', 'system-design-completo-CL-conteudo-v1'],
  ['trilhas/ia.html', 'IA', 'ai_eng_v4_marks'],
  ['cadernos/conceitos-backend.html', 'Conceitos de Backend', 'conceitos-backend-completo-CL-conteudo-v1'],
  ['cadernos/biblioteca.html', 'Biblioteca', 'biblioteca-completo-CL-conteudo-v1'],
  ['cadernos/linux.html', 'Linux', 'linux-terminal-completo-CL-conteudo-v1'],
  ['cadernos/git.html', 'Git', 'git-completo-CL-conteudo-v1'],
  ['cadernos/ingles.html', 'Inglês', 'ingles-tecnico-completo-CL-conteudo-v1'],
  ['cadernos/oratoria.html', 'Oratória', 'oratoria-completo-CL-conteudo-v1'],
  ['cadernos/governanca-seguranca.html', 'Governança e segurança', 'governanca-seguranca-CL-conteudo-v1'],
  ['cadernos/financas-investimentos.html', 'Finanças', 'site.financas-investimentos.progress.v1'],
  ['cadernos/python-para-java.html', 'Python', 'python-para-java-CL-conteudo-v1'],
  ['cadernos/micro-frontends.html', 'Micro Frontends', 'micro-frontends-CL-conteudo-v1'],
];

const docs = DOCS.map(([url, nome, chave]) => {
  const topicos = [...ler(url).matchAll(/<article class="topic[^"]*" id="([^"]+)"[\s\S]*?<h3[^>]*>([\s\S]*?)<\/h3>/g)]
    .map((m) => [m[1], texto(m[2])]);
  if (!topicos.length) throw new Error(`Nenhum topico encontrado em ${url}`);
  return { url, nome, chave, topicos };
});

const plano = ler('lab/plano-de-pratica.html');
const marcos = [...plano.matchAll(/<article class="marco" id="([^"]+)"[\s\S]*?<\/article>/g)].map((m) => {
  const bloco = m[0];
  const leia = bloco.match(/<h4>Leia antes<\/h4>\s*<p>([\s\S]*?)<\/p>/)?.[1] ?? '';
  const links = [...leia.matchAll(/<a href="([^"]+)">([\s\S]*?)<\/a>/g)]
    .map((a) => [texto(a[2]), path.posix.normalize(path.posix.join('lab', a[1]))]);
  return { id: m[1], titulo: texto(bloco.match(/<h3>([\s\S]*?)<\/h3>/)[1]), leia: links };
});
if (!marcos.length) throw new Error('Nenhum marco encontrado no plano de pratica');

const linha = (o) => '  ' + JSON.stringify(o);
const conteudo = `/* Gerado por scripts/gera-indice.mjs. Nao edite a mao: rode o script. */
window.ESTUDOS_INDICE = {
 docs: [
${docs.map(linha).join(',\n')}
 ],
 marcos: [
${marcos.map(linha).join(',\n')}
 ]
};
`;

const total = docs.reduce((n, d) => n + d.topicos.length, 0);
if (process.argv.includes('--conferir')) {
  const atual = fs.existsSync(SAIDA) ? fs.readFileSync(SAIDA, 'utf8').replace(/\r\n/g, '\n') : '';
  if (atual !== conteudo) {
    console.error('assets/js/indice.js esta desatualizado. Rode: node scripts/gera-indice.mjs');
    process.exit(1);
  }
  console.log(`indice.js em dia: ${total} topicos e ${marcos.length} marcos.`);
} else {
  fs.writeFileSync(SAIDA, conteudo);
  console.log(`indice.js gravado: ${total} topicos e ${marcos.length} marcos.`);
}
