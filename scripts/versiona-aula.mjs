// Põe em cada página que usa o desenho novo a versão atual de aula.css, aula.js e das animações (?v=...).
// Sem isso o navegador guarda o arquivo antigo por 10 minutos e a mudança não aparece.
// Uso: node scripts/versiona-aula.mjs   (rodar sempre que um deles mudar)
import fs from 'node:fs';
import path from 'node:path';
import { createHash } from 'node:crypto';

const RAIZ = path.resolve(import.meta.dirname, '..');
// CRLF e LF contam igual: a versão não pode mudar entre Windows e o deploy.
const versao = (arq) => createHash('sha256').update(fs.readFileSync(path.join(RAIZ, arq), 'utf8').replace(/\r\n/g, '\n')).digest('hex').slice(0, 8);

export function versionar(html) {
  return html.replace(/(\.\.\/)(assets\/(?:css\/(?:aula|animacoes)\.css|js\/(?:aula|animacoes|animacoes\/[\w-]+)\.js))(?:\?v=\w+)?"/g, (_, sobe, arq) => `${sobe}${arq}?v=${versao(arq)}"`);
}

if (process.argv[1] && path.resolve(process.argv[1]) === import.meta.filename) {
  for (const dir of ['trilhas', 'cadernos']) {
    for (const nome of fs.readdirSync(path.join(RAIZ, dir)).filter((n) => n.endsWith('.html'))) {
      const arq = path.join(RAIZ, dir, nome);
      const antes = fs.readFileSync(arq, 'utf8');
      const depois = versionar(antes);
      if (depois !== antes) { fs.writeFileSync(arq, depois); console.log(`${dir}/${nome} atualizado`); }
    }
  }
}
