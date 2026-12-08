import {readFile} from 'node:fs/promises';
import assert from 'node:assert/strict';
import test from 'node:test';
import {poseBracoVivo} from '../js/lembra/bracos-gpu.js';
import {pos} from '../js/lembra/bracos-pose.js';
test('ator usa o aceno aprovado e a palma de repouso em 3D',()=>{
 const B={mao:[0,0,0,1]};
 assert.deepEqual(poseBracoVivo({aceno:.95},B,0,'l'),pos(.95));
 assert.equal(poseBracoVivo({},B,0,'r').roll,1.85);
});
test('pegar objetos e tocar a bochecha mantêm o caminho de contato do Rig',()=>{
 for(const estado of [{objeto:true},{toque:true}])assert.equal(poseBracoVivo(estado,{},0,'r'),null);
 assert.equal(poseBracoVivo({}, {pega:'chuva'},0,'r'),null);
});
test('as seis partes da malha existem, sem truncar dados ou índices',async()=>{
 const f=(n)=>readFile(new URL('../assets/mascot/original/'+n,import.meta.url));
 const r=JSON.parse(await f('rig.json'));
 const a=await Promise.all(Array.from({length:6},(_,i)=>f('mao-v1-'+i+'.mesh')));
 assert.equal(a.reduce((n,b)=>n+b.length,0),r.vertices*14*4+r.indices*2);
});
