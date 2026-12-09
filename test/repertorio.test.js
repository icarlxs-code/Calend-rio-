import test from 'node:test';
import assert from 'node:assert/strict';
import { cenas, sequencias, executarSequencia } from '../js/repertorio.js';
import { ROUPAS, roupa } from '../js/roupas.js';
import { comentario, figurinoDoTitulo } from '../js/ocasioes.js';

test('cada novo compromisso resolve figurino, objeto e fala', () => {
  assert.equal(Object.keys(ROUPAS).length,99);
  assert.equal(cenas.length,66);
  assert.equal(new Set([...sequencias.values()].map(p=>p.join())).size,68);
  for(const c of cenas) {
    assert.equal(figurinoDoTitulo(c.termo),c.id);
    assert.equal(comentario(c.termo),c.fala);
    assert.ok(roupa(c.id).ros);
    if (c.objeto) assert.ok(roupa(c.id).mao.r);
  }
});

test('cada sequência preserva braço ocupado e volta à pose inicial', () => {
  for(const id of sequencias.keys()) {
    const fila=[];
    const s=Object.fromEntries('px py lean sq bx fL fR aL aR'.split(' ').map(k=>[k,{t:1}]));
    const rig={s,ac:{mao:{r:true}},at:(t,fn)=>fila.push([t,fn])};
    assert.ok(executarSequencia(rig,id));
    for(const [,fn] of fila.sort((a,b)=>a[0]-b[0])) {
      fn(); assert.equal(s.aR.t,1); assert.ok(Object.values(s).every(c=>Number.isFinite(c.t)));
    }
    assert.ok(Object.values(s).every(c=>c.t===1));
  }
});
