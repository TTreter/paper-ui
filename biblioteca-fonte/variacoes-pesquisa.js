// Lê a pesquisa e devolve cada variação numerada: { k: '1A01', n: 'nome do item', v: ['variação 1', ...] }. A referência de uma variação é "1A01.1".
const fs = require('fs'), path = require('path'), Q = path.join(__dirname, '../pesquisa/');
const F = eval(fs.readFileSync(path.join(__dirname, 'cob.js'), 'utf8').match(/const F=(\[\[.*?\]\]);/s)[1]), R = [];
const fora = (s, sep) => { const o = []; let n = 0, a = ''; for (const c of s) { if (c === '(') n++; if (c === ')') n--; if (c === sep && !n) { o.push(a); a = ''; } else a += c; } o.push(a); return o; };
const parte = b => {
  const l = b.split('\n').map(x => x.trim()).filter(Boolean);
  const itens = l.filter(x => /^- /.test(x)); if (itens.length > 1) return itens.map(x => x.slice(2));
  const t = l.join(' ').replace(/^- /, ''), pontos = t.split(/\. (?=[*A-ZÁÉÍÓÚÂÊÔ])/);
  const e = pontos.length > 1 && (t.match(/: |†/g) || []).length ? pontos : fora(t, ';').length > 1 ? fora(t, ';') : fora(t, ','); return e;
};
for (const [pre, f] of F) for (const x of fs.readFileSync(Q + f + '.md', 'utf8').split(/^#{2,3} (?=[A-Z]?\d+\. )/m).slice(1)) {
  const m = x.match(/^[A-Z]?(\d+)\. (.+)/), i = x.search(/\*{0,2}Varia[çc]/); if (i < 0) continue;
  const r = x.slice(i).replace(/^\*{0,2}Varia\S*?[:*]+\*{0,2}:?/, '').replace(/^\S*\*\*:?/, ''), fim = r.search(/\n- \*\*|\n\*\*|\n#|\n\n(?!\s*- )/);
  R.push({ k: pre + m[1].padStart(2, '0'), n: m[2], v: parte(fim < 0 ? r : r.slice(0, fim)).map(s => s.replace(/[*†]/g, '').replace(/\s+/g, ' ').replace(/^\s*[:.]?\s*|\s*[.,;]*\s*$/g, '')).filter(Boolean) });
}
module.exports = R;
if (require.main === module) { console.log(R.length, 'itens,', R.reduce((n, r) => n + r.v.length, 0), 'variações'); const q = process.argv[2]; if (q) R.filter(r => new RegExp(q).test(r.k)).forEach(r => console.log(r.k, r.v.map((v, i) => `${i + 1}) ${v}`).join(' | '))); }
