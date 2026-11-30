const assert=require('node:assert/strict');
require('../js/test471BalancedMix.pages.js');
let index=0;
function r(name,opts={}){const bytes=new Uint8Array(200);for(let i=0;i<name.length;i++)bytes[0x36+i]=name.charCodeAt(i);const ix=index++;return {index:ix,bytes,result:{ok:true,player:'A',identity:'id'+ix,blocks:10,fade:8,verified:true,...opts}};}
function list(counts){return counts.flatMap(([name,n])=>Array.from({length:n},()=>r(name)));}
let m=RicoBalancedMix.pick(list([['Author A',250],['Author B',120],['Author C',60],['Author D',30]]),'D81');assert.equal(m.selected.length,100);assert.deepEqual(m.counts.map(a=>a.count),[25,25,25,25]);assert.equal(m.authors,4);assert.deepEqual(m.selected.slice(0,4).map(x=>RicoBalancedMix.author(x).name),['Author A','Author B','Author C','Author D']);
m=RicoBalancedMix.pick(list([['A',250],['B',3],['C',100]]),'D81');assert.deepEqual(m.counts.map(x=>x.count),[49,3,48]);
let a=r('One',{fade:0}),b=r('One (FLT)'),c=r('Two'),d=r('Two',{ok:false});m=RicoBalancedMix.pick([a,b,c,d,{...b}], 'D81');assert.equal(m.selected.length,3);assert.equal(m.selected[0],b);assert.equal(m.counts.length,2);
m=RicoBalancedMix.pick([...list([['A',150]]),...Array.from({length:30},()=>r('B',{player:'B'}))],'D81');assert.equal(m.player,'A');assert.equal(m.selected.length,100);assert(m.selected.every(x=>x.result.player==='A'));
m=RicoBalancedMix.pick(list([['A',100],['B',100]]),'D64');assert.equal(m.selected.length,59);assert(RicoBalancedMix.fits('D64',m.selected.length,m.blocks));
m=RicoBalancedMix.pick([r(''),r('Unknown'),r('Author')],'D81');assert.equal(m.authors,1);assert.equal(m.counts.length,2);
m=RicoBalancedMix.pick([], 'D81');assert.equal(m.selected.length,0);
console.log('PASS 7 scenarios');
