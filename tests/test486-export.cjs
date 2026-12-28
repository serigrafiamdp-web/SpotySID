const assert=require('node:assert/strict'),fs=require('fs'),path=require('path'),vm=require('vm');
const JSZip=require('../offline-assets/jszip.min.js'),roo=path.resolve(__dirname,'..');
const read=p=>fs.readFileSync(path.join(roo,p));
const sha=b=>require('node:crypto').createHash('sha256').update(b).digest('hex');
const prg=read('assets/sidplay64mix/test485/00player.prg'), prev=read('assets/sidplay64mix/test485/00player.prg'), special=read('assets/sidplay64mix/test479/00player.prg');
assert.equal(prg.length,16215);assert.equal(sha(prg),'77aab2ce86b770febf63d2e2e42b8f59911f0d6ab9ddbb832a7684b7ccca5dde');
global.window={JSZip};
let downloads=[],blobs=new Map(),serial=0,tamper=false;
global.fetch=async url=>{
 const data=read(url),buf=tamper&&url.includes('/test485/')?Buffer.from(data):data;
 if(tamper&&url.includes('/test485/'))buf[10]^=1;
 return {ok:true,arrayBuffer:async()=>buf.buffer.slice(buf.byteOffset,buf.byteOffset+buf.byteLength),json:async()=>JSON.parse(buf.toString())};
};
global.URL={createObjectURL:b=>{const id='test:'+serial++;blobs.set(id,b);return id},revokeObjectURL:id=>blobs.delete(id)};
global.document={addEventListener(){},body:{appendChild(){}},createElement(){return {remove(){},click(){downloads.push({name:this.download,blob:blobs.get(this.href)})}}}};
const timeout=global.setTimeout;global.setTimeout=(fn,ms,...args)=>{const t=timeout(fn,ms,...args);if(ms===30000)t.unref();return t};
function load(p,transform=x=>x){vm.runInThisContext(transform(read(p).toString()),{filename:p})}
function extract(d){const out=new Map(),sec=(t,s)=>((t-1)*40+s)*256;let t=40,s=3;
 while(t){let o=sec(t,s);for(let i=0;i<8;i++){let j=o+32*i;if(!d[j+2])continue;const name=Buffer.from(d.subarray(j+5,j+21)).toString('latin1').replace(/\xa0+$/,'');let tt=d[j+3],ss=d[j+4],chunks=[];while(tt){const k=sec(tt,ss);tt=d[k];ss=d[k+1];chunks.push(d.subarray(k+2,tt?k+256:k+ss+1));}out.set(name,Buffer.concat(chunks));}t=d[o];s=d[o+1];}return out;
}
async function getDownload(call){downloads=[];await call();assert.equal(downloads.length,1);return {name:downloads[0].name,bytes:Buffer.from(await downloads[0].blob.arrayBuffer())}}
(async()=>{
 load('js/lukhashSpecial479.js');
 load('js/cbmDiskBuilder.test485.js');const old=window.RicoDiskTest;
 load('js/cbmDiskBuilder.test486.js');const next=window.RicoDiskTest;
 load('js/test471BalancedMix.test486.js');const mix=window.RicoBalancedMix;
 load('js/d81Export.test486.js',s=>s.replace('window.RicoD81={open:open,inspectSID:inspectSID}', 'window.RicoD81={open:open,inspectSID:inspectSID,newCapacity,placeCandidate}'));
 const {inspectSID,newCapacity,placeCandidate}=window.RicoD81;
 let z=await JSZip.loadAsync(read('library/packs/musicians/U/Uctumi.zip')),records=[];
 for(const n of Object.keys(z.files).sort()){if(!n.endsWith('.sid'))continue;const bytes=await z.file(n).async('uint8array');
  if(!inspectSID(bytes).ok||bytes[124]!==0||bytes[125]!==16||bytes[10]!==16||bytes[11]!==0||bytes[12]!==16||bytes[13]!==3)continue;
  const result=await next.classify(bytes);if(result.verified&&result.method===1){assert.deepEqual(result,await old.classify(bytes));records.push({item:{name:n},bytes,result,seconds:185})}
  if(records.length===24)break;
 }assert.equal(records.length,24);
 const a=await getDownload(()=>old.exportD81(records,'UCTUMI')),b=await getDownload(()=>next.exportD81(records,'UCTUMI'));
 assert.match(b.name,/TEST486/);const aFiles=extract(a.bytes),bFiles=extract(b.bytes);assert.deepEqual([...aFiles.keys()],[...bFiles.keys()]);
 assert.deepEqual(aFiles.get('00player.prg'),prev);assert.deepEqual(bFiles.get('00player.prg'),prg);
 for(const [name,bytes] of aFiles)if(name!=='00player.prg')assert.deepEqual(bytes,bFiles.get(name));
 assert.equal(b.bytes.length,819200); assert.equal(sha(a.bytes),sha(b.bytes),'unchanged UCTUMI disk bytes');
 tamper=true;await assert.rejects(next.exportD81(records,'UCTUMI'),/TEST485 hash mismatch/);tamper=false;
 const multi=await getDownload(()=>next.exportD81Set([records.slice(0,12),records.slice(12)],'UCTUMI'));assert.match(multi.name,/TEST486.*\.zip$/);z=await JSZip.loadAsync(multi.bytes);
 const ds=Object.keys(z.files).filter(n=>n.endsWith('.d81'));assert.equal(ds.length,2);for(const n of ds)assert.deepEqual(extract(await z.file(n).async('nodebuffer')).get('00player.prg'),prg);
 // Balanced, regular and special preflight must agree with the disk blocks.
 assert(mix.fits('D81',100,3092));assert(!mix.fits('D81',100,3093));assert(mix.fits('D64',100,597));assert(!mix.fits('D64',100,598));
 assert.equal(newCapacity('D81',false).available,3092);assert.equal(newCapacity('D64',false).available,597);
 const state=newCapacity('D81',true),r={ok:true,blocks:3092,fade:0};placeCandidate(state,r,185);placeCandidate(state,{...r,blocks:1},185);assert.deepEqual(state.disks.map(d=>d.used),[3092,1]);
 const sp=newCapacity('D81',true);sp.special=true;placeCandidate(sp,{...r,blocks:3086},185);placeCandidate(sp,{...r,blocks:1},185);assert.deepEqual(sp.disks.map(d=>d.used),[3086,1]);
 // Full 100-record disk, exact 3,160 data blocks, 64 PRG + 4 PMAP.
 const full=[];for(let i=0;i<100;i++){const bytes=new Uint8Array((i<92?31:30)*254);bytes.set([80,83,73,68,0,2,0,124,0,0,16,0,16,3,0,1,0,1]);bytes[124]=0;bytes[125]=16;bytes[126]=0x60;bytes[129]=0x60;bytes[130]=i;const h=inspectSID(bytes);assert(h.ok);const result=await next.classify(bytes);full.push({item:{name:'test'+i+'.sid'},bytes,result:{...result,blocks:h.blocks},seconds:185,index:i})}
 const max=await getDownload(()=>next.exportD81(full,'CAPACITY TEST'));assert.equal(extract(max.bytes).size,102);assert.deepEqual(extract(max.bytes).get('00player.prg'),prg);
 const balanced=mix.pick(full,'D81');assert.equal(balanced.selected.length,100);assert.equal(balanced.blocks,3092);
 // Special LUKHASH export remains byte-identical and uses the same filename.
 z=await JSZip.loadAsync(read('library/packs/musicians/L/LukHash.zip'));let lr=[];
 for(const n of Object.keys(z.files).sort()){const bytes=await z.file(n).async('uint8array'),result=await window.RicoLukHash479.classify(bytes);if(result.ok)lr.push({item:{name:n},bytes,result,seconds:result.seconds})}
 assert.equal(lr.length,12);const la=await getDownload(()=>old.exportD81(lr,'LUKHASH')),lb=await getDownload(()=>next.exportD81(lr,'LUKHASH'));assert.equal(la.name,lb.name);assert.deepEqual(la.bytes,lb.bytes);assert.deepEqual(extract(lb.bytes).get('00player.prg'),special);
 // Actual connected library collection (override paths in local fixture mirror).
 const packPath=process.env.SPOTYSID_GALLEFOSS_PACK||path.join(roo,'library/packs/musicians/B/Blues_Muz.zip');
 const playlistPath=process.env.SPOTYSID_GALLEFOSS_PLAYLIST||path.join(roo,'community-offline/playlists/e312d7ce-c84c-4e5b-a0c7-063fed51762f.json');
 const playlist=JSON.parse(fs.readFileSync(playlistPath,'utf8')),names=Array.isArray(playlist)?playlist:playlist.tracks.map(t=>t.file);
 assert.equal(names.length,529);
 z=await JSZip.loadAsync(fs.readFileSync(packPath));const all=[];
 for(let i=0;i<names.length;i++){
   const name=names[i],bytes=await z.file(name).async('uint8array'),h=inspectSID(bytes);
   const result=h.ok?{...h,...await next.classify(bytes)}:h;
   if(h.ok){
      const before=await old.classify(bytes);
      if(result.source==='TEST486_GALLEFOSS_CPU'){
       assert.equal(before.fade,0);assert.equal(result.verified,false);assert.equal(result.method,1);
       const at=result.address-h.load+126;
       assert.deepEqual(Buffer.from(bytes.subarray(at,at+3)),Buffer.from([0x8d,0x18,0xd4]));
      }else assert.deepEqual(result,{...h,...before});
      result.identity=sha(bytes)+':'+h.sub;
   }
   all.push({index:i,item:{name},bytes,result,seconds:185});
 }
 assert.equal(all.filter(r=>r.result.ok).length,259);
 assert.equal(all.filter(r=>r.result.fade===8).length,134);
 const plan=mix.orderAll(all,'D81');assert.equal(plan.selected.length,259);assert.equal(plan.fade,134);
 assert(plan.selected.slice(0,134).every(r=>r.result.fade===8));assert(plan.selected.slice(134).every(r=>r.result.fade===0));
 const bal=newCapacity('D81',true);bal.ordered=true;
 for(const rec of plan.selected){placeCandidate(bal,rec.result,rec.seconds);bal.lastDisk.records.push(rec);}
 const disks=bal.disks.map(d=>d.records);assert.deepEqual(disks.map(d=>d.length),[100,100,59]);assert.deepEqual(disks.map(d=>d.filter(r=>r.result.fade===8).length),[100,34,0]);
 const dl=await getDownload(()=>next.exportD81Set(disks,'G.R.GALLEFOSS',undefined,undefined,all.filter(r=>!r.result.ok)));assert.match(dl.name,/TEST486.*MULTIDISK.zip$/);
 z=await JSZip.loadAsync(dl.bytes);
 const diskNames=Object.keys(z.files).filter(n=>n.endsWith('.d81')).sort();assert.equal(diskNames.length,3);
 const exported=new Set();
 for(let di=0;di<diskNames.length;di++){
   const f=extract(await z.file(diskNames[di]).async('nodebuffer')),pmap=f.get('PLAYMAP.DAT');
   assert.deepEqual(f.get('00player.prg'),prg);assert.equal(pmap[6],disks[di].length);
   const actual=[...f].filter(([n])=>n.endsWith('.sid'));assert.equal(actual.length,disks[di].length);
   for(let j=0;j<actual.length;j++){
     const r=disks[di][j],b=Buffer.from(r.bytes),entry=12+j*8;
     assert.equal(pmap.readUInt16LE(entry),r.result.address);assert.equal(pmap[entry+4],r.result.fade);assert.equal(pmap[entry+5],r.result.method);assert.equal(pmap[entry+6],j);
     b[122]=5;b[123]=3;assert.deepEqual(actual[j][1],b);assert(!exported.has(r.result.identity));exported.add(r.result.identity);
   }
 }
 assert.equal(exported.size,259);
 // Balanced priority: sequential packing must not backfill an earlier disk with lower-priority records.
 const ordered=newCapacity('D81',true);ordered.ordered=true;
 for(const blocks of [2500,1000,1]){placeCandidate(ordered,{ok:true,blocks,fade:0},185);ordered.lastDisk.records.push(blocks);}
 assert.deepEqual(ordered.disks.map(d=>d.used),[2500,1001]);
 function syntheticAuthor(name,index,fade,verified){const bytes=new Uint8Array(200);for(let i=0;i<name.length;i++)bytes[0x36+i]=name.charCodeAt(i);return {index,bytes,result:{ok:true,blocks:10,fade,verified,identity:'synthetic'+index}}}
 const samples=[syntheticAuthor('A',0,0,false),syntheticAuthor('A',1,8,false),syntheticAuthor('A',2,8,false),syntheticAuthor('B',3,8,false),syntheticAuthor('B',4,8,true)];
 const sequence=mix.orderAll(samples,'D81').selected;
 assert.deepEqual(sequence.map(r=>r.index),[4,1,3,2,0]);
 assert.equal(mix.orderAll([...samples,samples[0]],'D81').selected.length,6);
 assert.equal(mix.pick(samples,'D64').selected.length,5);
 // Author round-robin within a tier; globally fade before no-fade.
 const ex=[all.find(r=>r.result.ok&&!r.result.fade),...plan.selected.slice(0,2)];assert.equal(mix.orderAll(ex,'D81').selected[0].result.fade,8);
 console.log('PASS actual 529 Gallefoss SIDs, 134 fades, 259 unique exports; three D81 [100,100,59], fade distribution [100,34,0], original payloads and TEST485 unchanged');
 console.log('PASS: UCTUMI SID/PMAP preservation, hash guard, multidisk ZIP, full 100-SID capacity, Balanced Mix and unchanged LUKHASH D81');
})().catch(e=>{console.error(e);process.exitCode=1});
