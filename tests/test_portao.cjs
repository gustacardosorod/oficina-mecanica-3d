/* Regressão: proteção de clique duplicado no portão e cursor por dispositivo.
 * Testes isolados: não substituem verificação visual no Edge/Chrome. */
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');

const componentes = {};
let mobile = false;
let agora = 1000;
const AFRAME = {
  registerComponent(nome, config) { componentes[nome] = config; },
  registerSystem() {},
  utils: {device: {isMobile: () => mobile}}
};
vm.runInNewContext(fs.readFileSync(path.join(__dirname, '../js/componentes.js'), 'utf8'), {
  AFRAME, performance: {now: () => agora}, console
});
const eventos = [];
const folha = {listener: null,
  addEventListener(nome, f) { if (nome === 'click') this.listener = f; },
  removeEventListener(nome) { this.listener = null; },
  click() { this.listener?.(); }
};
const el = {sceneEl: {emit(n, d) {eventos.push({n,d});}},
  querySelector(q) { assert.equal(q, '.folha-portao'); return folha; },
  attrs: {}, removed: [],
  setAttribute(n, a, b) {this.attrs[n] = b === undefined ? a : b;},
  removeAttribute(n) {this.removed.push(n);}
};
const porta = Object.assign(Object.create(componentes.porta), {el, data: {angulo: 100}});
porta.init();
folha.click();
assert.equal(porta.aberta, true);
agora += 1;
folha.click();
assert.equal(porta.aberta, true, 'Clique duplicado imediato não pode fechar o portão');
assert.equal(eventos.filter(e => e.n === 'porta-abriu').length, 1);
assert.equal(eventos.filter(e => e.n === 'porta-fechou').length, 0);
agora += 400;
folha.click();
assert.equal(porta.aberta, false, 'Clique posterior pode fechar o portão');
porta.remove();
assert.equal(folha.listener, null);

const mira = Object.assign(Object.create(componentes['cursor-adaptativo']), {el});
mobile = false;
mira.init();
assert.deepEqual(el.removed.slice(-2), ['cursor','raycaster']);
const mouse = Object.assign(Object.create(componentes['cursor-mouse-desktop']), {el});
mouse.init();
assert.equal(el.removed.length, 2, 'Cursor mouse deve existir no desktop');
mobile = true;
const elMobile = {...el, removed: [], attrs: {}};
Object.assign(Object.create(componentes['cursor-mouse-desktop']), {el: elMobile}).init();
assert.deepEqual(elMobile.removed, ['cursor','raycaster']);
console.log('OK: regressão do portão e cursor exclusivo por dispositivo');
