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
 load('js/cbmDiskBuilder.test487.js');const old=window.RicoDiskTest;
 load('js/cbmDiskBuilder.test488.js',s=>s.replace('window.RicoDiskTest={match,classify,exportD81,exportD81Set};','window.RicoDiskTest={match,classify,exportD81,exportD81Set,sidDiskNames};'));const next=window.RicoDiskTest;
 load('js/test471BalancedMix.test487.js');const mix=window.RicoBalancedMix;
 load('js/d81Export.test488.js',s=>s.replace('window.RicoD81={open:open,inspectSID:inspectSID}', 'window.RicoD81={open:open,inspectSID:inspectSID,newCapacity,placeCandidate}'));
 const {inspectSID,newCapacity,placeCandidate}=window.RicoD81;
 let z=await JSZip.loadAsync(read('library/packs/musicians/U/Uctumi.zip')),records=[];
 for(const n of Object.keys(z.files).sort()){if(!n.endsWith('.sid'))continue;const bytes=await z.file(n).async('uint8array');
  if(!inspectSID(bytes).ok||bytes[124]!==0||bytes[125]!==16||bytes[10]!==16||bytes[11]!==0||bytes[12]!==16||bytes[13]!==3)continue;
  const result=await next.classify(bytes);if(result.verified&&result.method===1){assert.deepEqual(result,await old.classify(bytes));records.push({item:{name:n},bytes,result,seconds:185})}
  if(records.length===24)break;
 }assert.equal(records.length,24);
 const a=await getDownload(()=>old.exportD81(records,'UCTUMI')),b=await getDownload(()=>next.exportD81(records,'UCTUMI'));
 assert.match(b.name,/TEST488/);const aFiles=extract(a.bytes),bFiles=extract(b.bytes);assert.equal(aFiles.size,bFiles.size);
 assert.deepEqual(aFiles.get('00player.prg'),prev);assert.deepEqual(bFiles.get('00player.prg'),prg);
 assert.deepEqual([...aFiles.values()],[...bFiles.values()]);
 assert([...bFiles.keys()].filter(n=>n!=='00player.prg'&&n!=='PLAYMAP.DAT').every(n=>n.length<=16&&!n.endsWith('.sid')));
 assert.equal(b.bytes.length,819200); assert.notEqual(sha(a.bytes),sha(b.bytes),'only directory names differ');
 tamper=true;await assert.rejects(next.exportD81(records,'UCTUMI'),/TEST485 hash mismatch/);tamper=false;
 const multi=await getDownload(()=>next.exportD81Set([records.slice(0,12),records.slice(12)],'UCTUMI'));assert.match(multi.name,/TEST488.*\.zip$/);z=await JSZip.loadAsync(multi.bytes);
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
       assert.deepEqual(result,{...h,...before});assert.equal(result.verified,false);assert.equal(result.method,1);
       const at=result.address-h.load+126;
       assert.deepEqual(Buffer.from(bytes.subarray(at,at+3)),Buffer.from([0x8d,0x18,0xd4]));
      }else assert.deepEqual(result,{...h,...before});
      result.identity=sha(bytes)+':'+h.sub;
   }
   all.push({index:i,item:{name},bytes,result,seconds:185});
 }
 assert.equal(all.filter(r=>r.result.ok).length,259);
 assert.equal(all.filter(r=>r.result.fade===8).length,134);
 const plan=mix.pick(all,'D81',100);assert.equal(plan.selected.length,100);assert.equal(plan.fade,100);
 assert(plan.selected.every(r=>r.result.fade===8));assert(mix.fits('D81',100,plan.blocks));
 const bal=newCapacity('D81',false);for(const rec of plan.selected)placeCandidate(bal,rec.result,rec.seconds);
 assert.equal(bal.accepted,100);assert.equal(bal.disks.length,0);
 const single=await getDownload(()=>next.exportD81Set([plan.selected],'G.R.GALLEFOSS'));assert.match(single.name,/TEST488.*\.d81$/);assert.equal(single.bytes.length,819200);
 const f=extract(single.bytes),pmap=f.get('PLAYMAP.DAT');assert.equal(f.size,102);assert.equal(pmap[6],100);assert.deepEqual(f.get('00player.prg'),prg);
 const actual=[...f].filter(([n])=>n!=='00player.prg'&&n!=='PLAYMAP.DAT');assert.equal(actual.length,100);
 assert(actual.every(([n])=>n.length<=16&&!n.endsWith('.sid')));assert(actual.some(([n])=>n.length===16));
 assert.deepEqual(actual.map(([n])=>n),next.sidDiskNames(plan.selected));
 if(process.env.SPOTYSID_FIXTURE_OUT)fs.writeFileSync(process.env.SPOTYSID_FIXTURE_OUT,single.bytes);
 for(let i=0;i<100;i++){
  const r=plan.selected[i],b=Buffer.from(r.bytes),entry=12+i*8;
  assert.equal(pmap[entry+4],8);assert.equal(pmap[entry+5],1);assert.equal(pmap[entry+6],i);assert.equal(pmap.readUInt16LE(entry),r.result.address);
  b[122]=5;b[123]=3;assert.deepEqual(actual[i][1],b);
 }
 // STANDARD retains ALL compatible entries and continues to use multidisk.
 const std=newCapacity('D81',true);
 for(const rec of all.filter(r=>r.result.ok).sort((a,b)=>b.result.fade-a.result.fade||a.index-b.index)){placeCandidate(std,rec.result,rec.seconds);std.lastDisk.records.push(rec);}
 const disks=std.disks.map(d=>d.records);
 assert.deepEqual(disks.map(d=>d.length),[100,100,59]);assert.deepEqual(disks.map(d=>d.filter(r=>r.result.fade===8).length),[100,34,0]);
 const multiAll=await getDownload(()=>next.exportD81Set(disks,'G.R.GALLEFOSS'));assert.match(multiAll.name,/TEST488.*MULTIDISK.zip$/);
 z=await JSZip.loadAsync(multiAll.bytes);assert.equal(Object.keys(z.files).filter(n=>n.endsWith('.d81')).length,3);
 function syntheticAuthor(name,index,fade,verified,blocks=10){const bytes=new Uint8Array(200);for(let i=0;i<name.length;i++)bytes[0x36+i]=name.charCodeAt(i);return {index,bytes,result:{ok:true,blocks,fade,verified,identity:'synthetic'+index}}}
 const sample=[syntheticAuthor('A',0,0,false),syntheticAuthor('A',1,8,false),syntheticAuthor('A',2,8,false),syntheticAuthor('B',3,8,false),syntheticAuthor('B',4,8,true)];
 assert.deepEqual(mix.pick(sample,'D81').selected.map(r=>r.index),[1,4,2,3,0]);
 assert.equal(mix.pick([...sample,sample[0]],'D81').selected.length,5);
 assert.equal(mix.pick(sample,'D64').selected.length,5);
 const large=[...Array.from({length:200},(_,i)=>syntheticAuthor('A',i,8,i%2===0)),...Array.from({length:200},(_,i)=>syntheticAuthor('B',i+200,8,false)),...Array.from({length:200},(_,i)=>syntheticAuthor('C',i+400,0,false))];
 const balancedMany=mix.pick(large,'D81');assert.equal(balancedMany.selected.length,100);assert.equal(balancedMany.fade,100);assert.deepEqual(balancedMany.counts.map(x=>x.count),[50,50]);
 // Exercise both actual export-dialog modes, not just the selection helper.
 class Node {
  constructor(tag){this.tag=tag;this.children=[];this.style={};this.attributes={};this._text='';}
  set textContent(v){this._text=String(v);this.children=[]}get textContent(){return this._text}
  setAttribute(k,v){this.attributes[k]=v}appendChild(n){this.children.push(n);n.parent=this;return n}addEventListener(){}
  remove(){if(this.parent)this.parent.children=this.parent.children.filter(n=>n!==this)}
  click(){if(this.tag==='a')downloads.push({name:this.download,blob:blobs.get(this.href)});else return this.onclick?.()}
 }
 const body=new Node('body');global.document={body,addEventListener(){},createElement:t=>new Node(t)};
 function find(n,p){if(p(n))return n;for(const x of n.children){const hit=find(x,p);if(hit)return hit}}
 const rawByIndex=all.map(r=>r.bytes);
 window.RicoD81.open({name:'G.R.GALLEFOSS',creator:'RICO',items:all.map((r,index)=>({name:r.item.name,index})),read:async i=>rawByIndex[i.index],duration:async()=>185});
 const button=t=>find(body,n=>n.tag==='button'&&n.textContent===t);
 const status=()=>find(body,n=>n.className==='rico-d81-status').textContent;
 button('D81 / 1581').click();
 const stop=Date.now()+10000;
 while(!button('CHECK SIDS')||button('CHECK SIDS').disabled){if(Date.now()>stop)throw Error('scan timeout');await new Promise(r=>setTimeout(r,10))}
 assert.match(status(),/3 D81 - 259 ACCEPTED/);
 button('BALANCED MIX 100').click();assert.match(status(),/100 ACCEPTED/);assert.match(status(),/100 FADE 8S/);assert.match(status(),/0 NO FADE/);
 const fromUI=await getDownload(()=>button('EXPORT D81').click());assert.match(fromUI.name,/TEST488.*\.d81$/);assert.deepEqual(fromUI.bytes,single.bytes);
 button('STANDARD / ALL DISKS').click();assert.match(status(),/3 D81 - 259 ACCEPTED/);assert(button('EXPORT 3 D81 (ZIP)'));
 const zipUI=await getDownload(()=>button('EXPORT 3 D81 (ZIP)').click());assert.match(zipUI.name,/TEST488.*MULTIDISK.zip$/);
 const colliding=['abcdefghijklmnop-tail.sid','abcdefghijklmnop-other.sid','abcdefghijklmn-a.sid','abcdefghijklmnop-third.sid','short.sid','00player.prg.sid','PLAYMAP.DAT.sid',...Array.from({length:90},()=> 'abcdefghijklmnop-duplicate.sid')].map(name=>({item:{name}}));
 const unique=next.sidDiskNames(colliding);assert.equal(new Set(unique).size,unique.length);assert(unique.every(n=>n.length<=16&&!n.endsWith('.sid')));
 assert.equal(unique[0],'abcdefghijklmnop');assert.equal(unique[2],'abcdefghijklmn-a');assert.equal(unique[4],'short');
 assert(unique.every(n=>n!=='00player.prg'&&n!=='playmap.dat'));
 console.log('PASS 16-character names, unique collisions, 100-song balanced D81, 259-song standard multi-D81, original payloads and PLAYMAP');
 console.log('PASS: author balance, 100-SID limit, UCTUMI payload/order/PMAP identical, unchanged LUKHASH and TEST485 player');
})().catch(e=>{console.error(e);process.exitCode=1});
