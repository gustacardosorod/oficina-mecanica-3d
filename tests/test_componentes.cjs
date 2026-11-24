/* Testes comportamentais executados no Node com A-Frame isolado (mock).
 * Não comprovam renderização WebGL, hardware XR nem avaliação humana. */
const fs = require('node:fs');
const vm = require('node:vm');
const assert = require('node:assert/strict');
const path = require('node:path');

const componentes = {};
const mockAFRAME = { registerComponent: (nome, obj) => { componentes[nome] = obj; } };
const elementos = {};
class V3 {
  constructor(x=0,y=0,z=0){this.x=x;this.y=y;this.z=z;}
  clone(){return new V3(this.x,this.y,this.z);}
}
const scene = {
  eventos: [],
  vr: false,
  is: function(nome){ return nome === 'vr-mode' && this.vr; },
  emit: function(nome, detail){this.eventos.push({nome,detail});}
};
function criarEl(id, x=0,y=0,z=0) {
  const lis={};
  const el={
    id, sceneEl: scene, attrs: {}, listeners: lis,
    object3D: { position: new V3(x,y,z), getWorldPosition(v){v.x=x;v.y=y;v.z=z;} },
    addEventListener(name, f){lis[name]=f;}, removeEventListener(name){delete lis[name];},
    setAttribute(name, value, extra){this.attrs[name] = extra === undefined ? value : extra;},
    click(){if(lis.click) lis.click();}
  };
  elementos[id]=el; return el;
}
const rig = criarEl('rig',0,0,5.6);
const camera = criarEl('camera-usuario',0,1.6,5.6);
camera.object3D.getWorldPosition = v => { v.x=rig.object3D.position.x; v.y=1.6; v.z=rig.object3D.position.z; };
const contexto={
  AFRAME:mockAFRAME,
  document:{getElementById:n=>elementos[n]||null},
  THREE:{Vector3:V3,MathUtils:{clamp:(n,a,b)=>Math.max(a,Math.min(b,n))}},
  performance:{now:()=>1000}, console
};
for (const arquivo of ['interacoes-avancadas.js','desempenho.js']) {
  vm.runInNewContext(fs.readFileSync(path.join(__dirname,'../js',arquivo),'utf8'), contexto, {filename:arquivo});
}
function montar(nome,el,data){ const obj=Object.assign(Object.create(componentes[nome]),{el,data}); obj.init?.(); return obj; }

const fichaEl=criarEl('extintor',1,0,3);
const ficha=montar('ficha-interativa',fichaEl,{titulo:'Extintor',descricao:'Segurança'});
fichaEl.click();
assert.equal(scene.eventos.at(-2).nome, 'ficha-aberta');
assert.equal(scene.eventos.at(-2).detail.titulo, 'Extintor');
ficha.remove();
assert.equal(fichaEl.listeners.click,undefined);

const ferramenta=criarEl('ferramenta',-6,1.1,-4);
const manip=montar('manipulavel',ferramenta,{x:-5.1,y:1.7,z:-3.7});
ferramenta.click();
assert.equal(manip.movido,true);
assert.equal(ferramenta.attrs.animation__manipulacao.to,'-5.1 1.7 -3.7');
ferramenta.click();
assert.equal(manip.movido,false);
assert.equal(ferramenta.attrs.animation__manipulacao.to,'-6 1.1 -4');

const estacao=criarEl('estacao-manutencao',-2,0,-5);
const tp=montar('teleporte-estacao',estacao,{x:-2.2,z:-5.4,titulo:'Manutenção'});
estacao.click();
assert.equal(rig.object3D.position.x,-2.2);
assert.equal(rig.object3D.position.z,-5.4);
assert.equal(scene.eventos.at(-2).nome,'estacao-visitada');
// Testa a proteção dos limites no desktop.
tp.data={x:99,z:-99,titulo:'Inválida'}; tp.ativar();
assert.equal(rig.object3D.position.x,11.1);
assert.equal(rig.object3D.position.z,-10.3);
// Testa o ramo VR: mantém deslocamento físico da cabeça em relação ao rig.
scene.vr=true;
rig.object3D.position.x=1;rig.object3D.position.z=1;
camera.object3D.getWorldPosition = v => {v.x=1.4;v.y=1.6;v.z=0.8;};
tp.data={x:2,z:3,titulo:'VR'}; tp.ativar();
assert.ok(Math.abs(rig.object3D.position.x-1.6)<1e-9);
assert.ok(Math.abs(rig.object3D.position.z-3.2)<1e-9);

// Testa relatório do monitor usando renderer.info simulado.
const comp=montar('monitor-desempenho',{...criarEl('cena'),renderer:{info:{render:{calls:42,triangles:2300},memory:{geometries:85,textures:2}}},emit:scene.emit.bind(scene),addEventListener(){},removeEventListener(){}},{});
comp.tick(1000,1000); const metrics=comp.resumo();
assert.equal(metrics.amostras,1); assert.equal(metrics.ultimaLeitura.drawCalls,42);
assert.equal(metrics.ultimaLeitura.triangulos,2300);
console.log('OK: fichas, manipulação reversível, limites, teletransporte VR e monitor de desempenho (mocks)');
