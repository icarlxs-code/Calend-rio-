import test from 'node:test';
import assert from 'node:assert/strict';
import {createHash} from 'node:crypto';
import {readFileSync} from 'node:fs';
import {texturasOriginais} from '../js/lembra/original.js';

const asset=(name)=>readFileSync(new URL('../assets/mascot/original/'+name,import.meta.url));
test('o ator conserva o RGBA do GIF aprovado, inclusive as proporções',()=>{
 const png=asset('arte-aprovada.png');
 assert.equal(createHash('sha256').update(png).digest('hex'),
              '5065a04defd66d693d2e1b8e1cad3dbadf480f42dedf88ef1bfe4dfe42da2498');
 assert.deepEqual([png.readUInt32BE(16),png.readUInt32BE(20)],[1343,1171]);
});
test('todas as camadas do ator e do modo de reserva estão no cache offline',()=>{
 const sw=readFileSync(new URL('../sw.js',import.meta.url),'utf8');
 for (const name of [...texturasOriginais,'repouso-com-rosto.webp']){
    assert.ok(asset(name).length>90);
    assert.ok(sw.includes("'" + name + "'"),name);
 }
});
