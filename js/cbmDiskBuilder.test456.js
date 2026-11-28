/* TEST456: fixed TEST99 player, external PMAP v1. No executable patching. */
(function(){'use strict';
function equal(a,b){return a.length===b.length&&a.every((v,i)=>v===b[i])}
function hex(a){return Array.from(a,v=>v.toString(16).padStart(2,"0")).join("")}

function buildD81(files){
  const d=new Uint8Array(819200),used=new Set(),off=(t,s)=>{if(t<1||t>80||s<0||s>=40)throw Error("Sector bounds");return ((t-1)*40+s)*256},key=(t,s)=>t*40+s;
  function reserve(t,s){const k=key(t,s);if(used.has(k))throw Error("Duplicate sector");used.add(k);return off(t,s)}
  function nameAt(o,name,n){d.fill(160,o,o+n);for(let i=0;i<Math.min(n,name.length);i++)d[o+i]=name.charCodeAt(i)&127}
  if(!files.length||files.length>102)throw Error("Directory limit");
  const h=reserve(40,0),b1=reserve(40,1),b2=reserve(40,2);d.set([40,3,68,0],h);nameAt(h+4,"SPOTYSID MIX",16);d[h+20]=160;d[h+21]=160;d.set([55,51,160,51,68,160,160],h+22);
  d.set([40,2,68,187,55,51,192,0],b1);d.set([0,255,68,187,55,51,192,0],b2);
  const dirs=[];for(let i=0;i<Math.ceil(files.length/8);i++)dirs.push(reserve(40,3+i));
  dirs.forEach((o,i)=>{d[o]=i+1<dirs.length?40:0;d[o+1]=i+1<dirs.length?4+i:255});
  let t=1,s=0;function alloc(){if(t===40)t=41;if(t>80)throw Error("Disk full");const q=[t,s,reserve(t,s)];if(++s===40){s=0;t++}return q}
  files.forEach((f,i)=>{if(!(f.data instanceof Uint8Array)||!f.data.length)throw Error("Empty file");const count=Math.ceil(f.data.length/254),chain=Array.from({length:count},alloc);
    chain.forEach(([t,s,o],j)=>{const chunk=f.data.subarray(j*254,(j+1)*254);d[o]=j+1<count?chain[j+1][0]:0;d[o+1]=j+1<count?chain[j+1][1]:chunk.length+1;d.set(chunk,o+2)});
    const o=dirs[i>>3]+(i%8)*32;d[o+2]=f.type||130;d[o+3]=chain[0][0];d[o+4]=chain[0][1];nameAt(o+5,f.name,16);d[o+30]=count&255;d[o+31]=count>>8;
  });
  for(let t=1;t<=80;t++){const o=(t<=40?b1:b2)+16+((t-1)%40)*6;let free=0;for(let s=0;s<40;s++){if(!used.has(key(t,s))){d[o+1+(s>>3)]|=1<<(s&7);free++}}d[o]=free}
  return d;
}
function verifyD81(d,files){
  if(d.length!==819200)throw Error("Size");const seen=new Set(),off=(t,s)=>{if(t<1||t>80||s<0||s>=40)throw Error("Invalid chain");return ((t-1)*40+s)*256};
  function take(t,s){const o=off(t,s);if(seen.has(o))throw Error("Chain overlap");seen.add(o);return o}
  const h=take(40,0),b1=take(40,1),b2=take(40,2);let t=d[h],s=d[h+1],rows=[];
  while(t){const o=take(t,s);if(t!==40)throw Error("Directory off track");for(let i=0;i<8;i++){const r=o+i*32;if(d[r+2])rows.push(r)}t=d[o];s=d[o+1]}
  if(rows.length!==files.length)throw Error("Entry count");
  rows.forEach((r,i)=>{const f=files[i];if(d[r+2]!==(f.type||130))throw Error("File type");let a=d[r+3],b=d[r+4],n=0,bytes=[];const name=Array.from(d.subarray(r+5,r+21)).filter(v=>v!==160).map(v=>String.fromCharCode(v)).join("");if(name!==f.name.slice(0,16))throw Error("Filename");
    while(a){if(a===40)throw Error("File on directory track");const o=take(a,b);a=d[o];b=d[o+1];if(!a&&(b<2||b>255))throw Error("Last sector length");bytes.push(...d.subarray(o+2,a?o+256:o+b+1));n++}
    if(n!==(d[r+30]|d[r+31]<<8)||!equal(Uint8Array.from(bytes),f.data))throw Error("File payload");
  });
  for(let t=1;t<=80;t++){const o=(t<=40?b1:b2)+16+((t-1)%40)*6;let free=0;for(let s=0;s<40;s++){const bit=(d[o+1+(s>>3)]>>(s&7))&1;if(bit===Number(seen.has(off(t,s))))throw Error("BAM mismatch");free+=bit}if(free!==d[o])throw Error("BAM count")}
  return true;
}

function exportSeconds(seconds){
 if(seconds===null||seconds===undefined||!Number.isInteger(seconds)||seconds<=0)return 185;
 if(seconds<15||seconds>5999)throw Error("Length outside experimental 00:15–99:59 range");
 return seconds;
}
function injectLength(bytes,seconds){
 if(!(bytes instanceof Uint8Array)||bytes.length<127||bytes[0]!==80||bytes[1]!==83||bytes[2]!==73||bytes[3]!==68||bytes[4]!==0||bytes[5]!==2||bytes[6]!==0||bytes[7]!==124||bytes[122]!==0||bytes[123]!==0)throw Error("Expected original single-chip PSID v2");
 const value=exportSeconds(seconds),out=bytes.slice(),bcd=n=>((Math.floor(n/10)<<4)|(n%10));
 out[122]=bcd(value%60);out[123]=bcd(Math.floor(value/60));return out;
}
function sidDiskNames(records){
  const stems=records.map(r=>{
    const item=r.item||{};
    const original=String(item.name||item.file||'sid').split(/[\\/]/).pop().replace(/\.sid$/i,'');
    return original.normalize('NFKD').replace(/[\u0300-\u036f]/g,'').toLowerCase().replace(/[^a-z0-9_-]+/g,'_').replace(/^_+|_+$/g,'')||'sid';
  });
  const reserved=new Set(stems.map(s=>s.slice(0,12)+'.sid')),used=new Set(['00player.prg']);
  function letters(n){let s='';do{s=String.fromCharCode(97+n%26)+s;n=Math.floor(n/26)-1}while(n>=0);return s}
  return stems.map(stem=>{
    let name=stem.slice(0,12)+'.sid';
    if(used.has(name)){
      let n=0;
      do{const suffix='-'+letters(n++);name=stem.slice(0,12-suffix.length)+suffix+'.sid'}while(used.has(name)||reserved.has(name));
    }
    used.add(name);return name;
  });
}

const PLAYER_SHA='090100aac04a5d2eff76e27597154a5a22c34133bf1892730c18b4734355ee55';
async function digest(bytes){return hex(new Uint8Array(await crypto.subtle.digest('SHA-256',bytes)))}
let profilePromise;
async function profiles(){
 if(!profilePromise)profilePromise=fetch('assets/sidplay64mix/test99/profiles.json').then(r=>{if(!r.ok)throw Error('Profiles unavailable');return r.json()}).then(j=>{if(j.version!==1||!j.profiles||typeof j.profiles!=='object')throw Error('Invalid profiles');return j.profiles}).catch(e=>{profilePromise=null;throw e});
 return profilePromise;
}
async function classify(bytes){
 const hash=await digest(bytes),p=(await profiles())[hash],info=window.RicoD81.inspectSID(bytes);
 if(!info.ok)return info;
 if(p&&Number.isInteger(p.address)&&p.address>=info.load&&p.address+2<info.end&&p.address<=0x2ffd){
   const k=126+p.address-info.load;
   if((bytes[k]===0x8d&&bytes[k+1]===0x18&&bytes[k+2]===0xd4)||(bytes[k]===0x9d&&bytes[k+1]===0&&bytes[k+2]===0xd4))
      return {ok:true,hash,verified:true,fadeAddress:p.address,noFade:false,profileSeconds:p.seconds||null};
 }
 return {ok:true,hash,verified:false,fadeAddress:0,noFade:true,profileSeconds:null};
}
function crc16(a){let c=65535;for(const x of a){c^=x<<8;for(let i=0;i<8;i++)c=((c<<1)^((c&32768)?4129:0))&65535}return c}
function put16(a,i,v){a[i]=v&255;a[i+1]=v>>8}
function buildPlaymap(entries){
 if(entries.length<1||entries.length>100)throw Error('PMAP count');
 const a=new Uint8Array(12+8*entries.length);a.set([80,77,65,80,1,8,entries.length,0]);
 entries.forEach((r,i)=>{const o=12+8*i,ad=r.noFade?0:r.fadeAddress;
 if(!r.noFade&&(!Number.isInteger(ad)||ad<0x1000||ad>0x2ffd))throw Error('PMAP address');
 put16(a,o,ad);put16(a,o+2,exportSeconds(r.seconds));a[o+4]=r.noFade?0:8;a[o+5]=r.noFade?0:1;a[o+6]=i;
 });put16(a,8,crc16(a.subarray(12)));put16(a,10,a.length-12);return a;
}
async function makeDisk(records,master){
 if(master.length!==15978||await digest(master)!==PLAYER_SHA)throw Error('MASTER TEST99 hash mismatch');
 if(records.length<1||records.length>100)throw Error('SID count');
 const entries=[];for(const rec of records){const c=await classify(rec.bytes);if(!c.ok||c.hash!==rec.result.hash||c.fadeAddress!==rec.result.fadeAddress||c.noFade!==rec.result.noFade)throw Error('SID classification changed');
 entries.push({...c,seconds:exportSeconds(rec.seconds)});
 }
 const files=[{name:'00player.prg',data:master,type:130}];const names=sidDiskNames(records);
 records.forEach((r,i)=>files.push({name:names[i],data:injectLength(r.bytes,entries[i].seconds),type:130}));
 files.push({name:'PLAYMAP.DAT',data:buildPlaymap(entries),type:129});
 const d=buildD81(files);verifyD81(d,files);return d;
}
async function exportD81(records,name,signal){
 const response=await fetch('assets/sidplay64mix/test99/00player.prg',{signal});if(!response.ok)throw Error('MASTER TEST99 unavailable');
 const master=new Uint8Array(await response.arrayBuffer()),disk=await makeDisk(records,master);
 if(signal&&signal.aborted)throw Error('Cancelled');
 const url=URL.createObjectURL(new Blob([disk],{type:'application/octet-stream'}));const a=document.createElement('a');a.href=url;a.download='SPOTYSID_TEST456_'+String(name||'playlist').replace(/[^a-z0-9_-]/gi,'_').slice(0,60)+'.d81';document.body.appendChild(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(url),30000);return records.length;
}
window.RicoDiskTest={classify,exportD81,makeDisk,buildPlaymap,buildD81,verifyD81};
})();
