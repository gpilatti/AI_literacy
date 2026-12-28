// Testes sem dependências: node tests/codigo.test.js
// Lê as funções diretamente do index.html, para testar o código que vai para o site.
const assert = require('assert');
const fs = require('fs');
const path = require('path');
const html = fs.readFileSync(path.join(__dirname, '..', 'index.html'), 'utf8');
const bloco = (ini, fim) => html.slice(html.indexOf(ini), html.indexOf(fim));
const api = new Function(
  bloco('const ALPH=', 'function newId') + bloco('const mon=s=>', '/* fim do modelo */') +
  'return {encodeCode,decodeCode,train,predict,mon,D1,D2,D3,D3T,D3R,BOSS,BOSST}')();
const { encodeCode, decodeCode, train, predict, mon } = api;

// 1. Códigos já distribuídos a crianças: têm de dar sempre o mesmo resultado.
const fixos = [
  ['5SL2-8YA25', 123456, 13, [3, 2, 1, 0, 0, 0, 0]],
  ['2222-22225', 0, 0, [0, 0, 0, 0, 0, 0, 0]],
  ['ZZZZ-ZZZZR', 1048575, 63, [3, 3, 3, 3, 3, 3, 3]],
];
for (const [code, id, a, p] of fixos) {
  assert.strictEqual(encodeCode(id, a, p), code, 'encode ' + code);
  const d = decodeCode(code.toLowerCase());
  assert.deepStrictEqual([d.id, d.a, d.p], [id, a, p], 'decode ' + code);
}
// 2. Ida e volta com valores aleatórios; e um código com o controlo errado é recusado.
for (let n = 0; n < 2000; n++) {
  const id = Math.floor(Math.random() * 1048576), a = Math.floor(Math.random() * 64);
  const p = Array.from({ length: 7 }, () => Math.floor(Math.random() * 4));
  const d = decodeCode(encodeCode(id, a, p));
  assert.deepStrictEqual([d.id, d.a, d.p], [id, a, p]);
}
assert.strictEqual(decodeCode('5SL2-8YA26'), null);

// 3. Paragem 2: os conjuntos de monstros ensinam o que o desenho pedagógico diz.
const M = l => l.map(mon);
const ok = (md, l) => M(l).every(m => predict(md, m) === m.food);
const d1 = train(M(api.D1));
assert.strictEqual(d1.k, 3, 'desafio 1: a regra são os dentes');
assert.deepStrictEqual(d1.acc, [4, 4, 4, 6]);
assert.ok(ok(d1, api.D2), 'desafio 2: o Pip acerta nos monstros novos');
const d3 = train(M(api.D3));
assert.strictEqual(d3.k, 0, 'desafio 3: com 4 exemplos o Pip escolhe a cor');
assert.strictEqual(predict(d3, mon(api.D3T)), 'P', 'desafio 3: e erra o monstro de teste');
const util = M(api.D3R).map(r => predict(train(M(api.D3).concat([r])), mon(api.D3T)) === 'F');
assert.deepStrictEqual(util, [false, true, false, true], 'desafio 3: dois exemplos de reserva ajudam, dois não');
assert.strictEqual(train(M(api.BOSS)).k, 2, 'chefe: com todos os exemplos, a regra são as antenas');
assert.ok(ok(train(M(api.BOSS)), api.BOSST), 'chefe: e vence os três monstros');
for (const k of [0, 1, 3]) for (const pv of [0, 1])
  assert.ok(!ok({ k, pv }, api.BOSST), 'chefe: nenhuma outra regra vence os três monstros');

// 4. Paragem 3: o álbum enviesado faz a cor ganhar e deixar gatos cinzentos à porta; exemplos diferentes corrigem.
const p34 = new Function(bloco('const ani=s=>', '/* fim do modelo 4 */') +
  'return {ani,A3,T3,R3,BOSS3,BOSST3,nextW,gen,fmt}')();
const A = l => l.map(p34.ani), ok3 = (md, l) => A(l).filter(m => predict(md, m) === m.food).length;
const a3 = train(A(p34.A3));
assert.deepStrictEqual([a3.k, a3.acc], [0, [8, 8, 5, 6]], 'paragem 3: cor e orelhas empatam, ganha a cor');
assert.strictEqual(ok3(a3, p34.T3), 3, 'paragem 3: a portinhola acerta 3 em 6');
assert.deepStrictEqual(A(p34.R3).map(r => ok3(train(A(p34.A3).concat([r])), p34.T3)), [3, 3, 6, 6, 3, 6], 'paragem 3: só os exemplos diferentes ajudam');
assert.strictEqual(ok3(train(A(p34.BOSS3.slice(0, 4))), p34.BOSST3), 2, 'chefe 3: o álbum enviesado perde');
assert.strictEqual(ok3(train(A(p34.BOSS3)), p34.BOSST3), 6, 'chefe 3: o álbum completo vence');

// 5. Paragem 4: a palavra mais frequente, e as frases que o Pip escreve.
assert.deepStrictEqual(['tem', 'na', 'dragão', 'o'].map(p34.nextW), ['quatro', 'lua', 'vive', 'dragão']);
const frases = [['o', 'cão'], ['o', 'peixe'], ['a', 'galinha'], ['o', 'gato'], ['o', 'dragão']].map(([a, b]) => p34.fmt(p34.gen(a, b)));
assert.deepStrictEqual(frases, ['O cão tem quatro patas.', 'O peixe vive na lua.', 'A galinha tem quatro patas.', 'O gato tem quatro patas.', 'O dragão vive na lua.']);

console.log('Todos os testes passaram.');
