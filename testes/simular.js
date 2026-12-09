// Testes automáticos do Primeiro Extrato.
// Uso: node testes/simular.js [partidas por combinação, padrão 300]
// Extrai o <script> do index.html, roda no Node sem navegador e simula carreiras
// em todos os níveis e modos, com 3 estratégias de jogo. Sai com código 1 se algo falhar.
const fs = require('fs'), path = require('path'), vm = require('vm');
const html = fs.readFileSync(path.join(__dirname, '..', 'index.html'), 'utf8');
const jogo = html.match(/<script>([\s\S]*)<\/script>/)[1];
const N = +process.argv[2] || 300;

const teste = `
let semente = 12345;
Math.random = () => { semente = (semente * 1664525 + 1013904223) % 4294967296; return semente / 4294967296; };
const falhas = [];
const falha = m => { if (falhas.length < 40) falhas.push(m); };

// 1. Conteúdo
const perfisTeste = PERFIS.map(p => p.id);
for (const [id, c] of Object.entries(CARTAS)) {
  if (!GLOSS[c.termo]) falha('carta ' + id + ' usa termo inexistente ' + c.termo);
  (c.av || []).forEach(t => { if (!GLOSS[t]) falha('carta ' + id + ' usa termo avançado inexistente ' + t); });
  if (![1, 2, 3].includes(c.nv)) falha('carta ' + id + ' sem nível válido');
  c.ops.forEach((o, i) => {
    if (o.p > 0 && !o.ok) falha('carta ' + id + ' opção ' + i + ' tem chance de dar certo e não tem ok()');
    if (o.p < 100 && !o.bad) falha('carta ' + id + ' opção ' + i + ' pode dar errado e não tem bad()');
  });
  perfisTeste.forEach(p => {
    [false, true].forEach(av => {
      novo('t', p, 'celular', 'dificil', av);
      maisDe(c).forEach(t => { if (!GLOSS[t]) falha('carta ' + id + ' usa termo inexistente ' + t); });
      const m = recDe(c);
      if (!m.length || m.some(i => !c.ops[i])) falha('carta ' + id + ' tem gabarito inválido');
    });
  });
}
FIXAS.forEach(id => { if (!CARTAS[id] || CARTAS[id].nv !== 1) falha('carta fixa ' + id + ' precisa existir e ser de nível 1'); });

// 2. Simulação
const ruim = t => /undefined|NaN|Infinity|\\[object/.test(t);
const finito = () => [S.conta, S.reserva, acoes(), cdbV(), S.prev, dividas(), S.bem, S.obj.v, S.selic, pat(), score()].every(Number.isFinite);
const estrategias = {
  gabarito: c => recDe(c)[0],
  acaso: c => Math.floor(Math.random() * c.ops.length),
  pior: c => { const m = recDe(c); const fora = c.ops.map((_, i) => i).filter(i => !m.includes(i)); return fora.length ? fora[Math.floor(Math.random() * fora.length)] : 0; }
};
const tabela = [];
for (const d of DIFS) for (const av of [false, true]) for (const [nome, escolhe] of Object.entries(estrategias)) {
  let vit = 0, der = 0, tempo = 0, meses = 0, notas = 0, cartas = new Set();
  for (let g = 0; g < N; g++) {
    novo('x', PERFIS[g % 3].id, OBJ[g % 4].id, d.id, av);
    for (let i = 0; i < 400 && !S.fim; i++) {
      const c = CARTAS[S.carta]; cartas.add(S.carta);
      if (c.nv > d.nv) falha('carta ' + S.carta + ' de nível ' + c.nv + ' apareceu no ' + d.nome);
      const tela = g < 15;
      if (tela && (ruim(centro()) || ruim(ficha()) || ruim(linha()))) { falha('texto inválido na carta ' + S.carta + ' (' + d.id + ', av ' + av + ')'); break; }
      decidir(escolhe(c));
      if (tela && ruim(centro())) { falha('resultado inválido na carta ' + S.carta); break; }
      S.fase = 'sobra'; S.lazer = S.bem < 45;
      if (av && S.lib.a && Math.random() < .3) S.aloc = Object.keys(EMP).filter(() => Math.random() < .5);
      if (tela && ruim(centro())) { falha('tela de destino inválida'); break; }
      if (podeComprar()) { comprar(); break; }
      S.dest = S.conta < 0 && acoes() > 0 ? 'v' : S.lib.a ? 'm' : S.lib.r ? 'r' : 'c';
      fecharMes();
      if (tela && ruim(centro())) { falha('extrato inválido'); break; }
      if (!finito()) { falha('saldo não finito no mês ' + S.mes + ' (' + d.id + ', av ' + av + ')'); break; }
      proximo();
    }
    if (S.fase === 'fim' || S.fim) { S.fase = 'fim'; if (ruim(fim())) falha('relatório final inválido'); }
    if (S.fim === 'vitoria') vit++; else if (S.fim === 'derrota') der++; else if (S.fim === 'tempo') tempo++; else falha('carreira sem fim em 400 meses');
    meses += S.mes; notas += score();
    const json = JSON.parse(JSON.stringify(S)); if (!valido(json)) falha('save gerado não passa na validação');
  }
  tabela.push({ nivel: d.nome, modo: av ? 'avançado' : 'padrão', estrategia: nome, vitorias: (100 * vit / N).toFixed(1) + '%', derrotas: (100 * der / N).toFixed(1) + '%', prazo: (100 * tempo / N).toFixed(1) + '%', meses: (meses / N).toFixed(1), nota: (notas / N).toFixed(0), cartas: cartas.size });
  if (nome === 'gabarito' && vit < N * .99) falha('quem segue o gabarito venceu só ' + vit + ' de ' + N + ' no ' + d.nome);
}

// 3. Migração de save da versão 3
const v3 = { v: 3, nome: 'Ana', perfil: 'Estágio', renda: 1300, contas: 880, obj: { n: 'Celular novo', v: 1850, v0: 1800 }, mes: 3, conta: 200, reserva: 400, acoes: 0, cdb: null, bem: 60, vermelho: 0, pend: 0, sab: 1, golpe: 0, juros: 0, rend: 3, cob: 0, vistos: ['orcamento'], usadas: ['orc', 'inf', 'tela'], lib: { r: true, a: false }, hist: [{ m: 1, id: 'orc', i: 1, t: 'x', ok: true, sorte: true, s: 50, p: 100 }], fase: 'res', carta: 'tela', res: { i: 0, r: 'y', ok: true, sorte: false, txt: '', d: [] }, fech: null, fim: null, tmp: 0, log: [], mv: [] };
const mig = migrar(JSON.parse(JSON.stringify(v3)));
if (!valido(mig)) falha('migração da versão 3 falhou');
else { S = mig; if (S.hist[0].bom !== false || !S.res.rec.length) falha('migração não calculou o gabarito'); S.fase = 'sobra'; S.dest = 'r'; fecharMes(); proximo(); if (!finito()) falha('save migrado gera saldo inválido'); }
if (valido({ v: 4 })) falha('validação aceitou save vazio');

console.table(tabela);
if (falhas.length) { console.log('FALHAS:'); falhas.forEach(f => console.log(' - ' + f)); process.exitCode = 1; }
else console.log('Tudo certo. ' + Object.keys(CARTAS).length + ' cartas, ' + Object.keys(GLOSS).length + ' termos no glossário.');
`;
vm.runInNewContext(jogo + '\n' + teste, { console, process, N });
