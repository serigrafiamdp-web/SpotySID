/* TEST455: conservative short fade for new candidates; no-fade fallback, existing verified fade preserved. */
(function(){'use strict';
function decode64(s){const abc="ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/";let a=[],v=0,n=0;for(const c of s.replace(/\s/g,"").replace(/=+$/,"")){const x=abc.indexOf(c);if(x<0)throw Error("bad base64");v=(v<<6)|x;n+=6;if(n>=8){n-=8;a.push(v>>n&255)}}return Uint8Array.from(a)}
function equal(a,b){return a.length===b.length&&a.every((v,i)=>v===b[i])}
function hex(a){return Array.from(a,v=>v.toString(16).padStart(2,"0")).join("")}
function patchPlayer(master,entries){
 if(master.length!==15014||entries.length<1||entries.length>100)throw Error("Player length or count");
 const p=master.slice(),high=new Set(master.subarray(13607,13616));p.fill(0,13507,13607);p.fill(255,13607,13616);let j=0;
 entries.forEach((entry,i)=>{
   if(entry.noFade){if(entry.verified||entry.fadePage10)throw Error('Unsafe no-fade entry');p[13507+i]=255;return;}
   let low,page10;
   if(entry.verified){const idx=entry.masterIndex;if(!Number.isInteger(idx)||idx<0||idx>=100)throw Error("Invalid known SID");low=master[13507+idx];page10=high.has(idx)}
   else{const address=entry.fadeAddress;if(!Number.isInteger(address)||address<0x1000||address>0x11fd)throw Error("Invalid detected fade address");low=address&255;page10=address<0x1100}
   if(page10!==entry.fadePage10)throw Error("Fade page mismatch");
   if(low===255)throw Error('Reserved fade sentinel');p[13507+i]=low;if(page10){if(j===9)throw Error("Page $10 table capacity");p[13607+j++]=i}
 });return p;
}
function buildD81(files){
  const d=new Uint8Array(819200),used=new Set(),off=(t,s)=>{if(t<1||t>80||s<0||s>=40)throw Error("Sector bounds");return ((t-1)*40+s)*256},key=(t,s)=>t*40+s;
  function reserve(t,s){const k=key(t,s);if(used.has(k))throw Error("Duplicate sector");used.add(k);return off(t,s)}
  function nameAt(o,name,n){d.fill(160,o,o+n);for(let i=0;i<Math.min(n,name.length);i++)d[o+i]=name.charCodeAt(i)&127}
  if(!files.length||files.length>102)throw Error("Directory limit");
  const h=reserve(40,0),b1=reserve(40,1),b2=reserve(40,2);d.set([40,3,68,0],h);nameAt(h+4,"SPOTYSID TEST",16);d[h+20]=160;d[h+21]=160;d.set([55,51,160,51,68,160,160],h+22);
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
  rows.forEach((r,i)=>{if(d[r+2]!==(files[i].type||130))throw Error("File type");const f=files[i];let a=d[r+3],b=d[r+4],n=0,bytes=[];const name=Array.from(d.subarray(r+5,r+21)).filter(v=>v!==160).map(v=>String.fromCharCode(v)).join("");if(name!==f.name.slice(0,16))throw Error("Filename");
    while(a){if(a===40)throw Error("File on directory track");const o=take(a,b);a=d[o];b=d[o+1];if(!a&&(b<2||b>255))throw Error("Last sector length");bytes.push(...d.subarray(o+2,a?o+256:o+b+1));n++}
    if(n!==(d[r+30]|d[r+31]<<8)||!equal(Uint8Array.from(bytes),f.data))throw Error("File payload");
  });
  for(let t=1;t<=80;t++){const o=(t<=40?b1:b2)+16+((t-1)%40)*6;let free=0;for(let s=0;s<40;s++){const bit=(d[o+1+(s>>3)]>>(s&7))&1;if(bit===Number(seen.has(off(t,s))))throw Error("BAM mismatch");free+=bit}if(free!==d[o])throw Error("BAM count")}
  return true;
}
const hashes=decode64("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");
if(hashes.length!==3200)throw Error('Invalid TEST92 manifest');
const map=new Map();for(let i=0;i<100;i++)map.set(hex(hashes.subarray(i*32,(i+1)*32)),i);
async function digest(bytes){return hex(new Uint8Array(await crypto.subtle.digest('SHA-256',bytes)))}
async function match(bytes){const i=map.get(await digest(bytes));return i===undefined?-1:i}
function discoverFade(bytes){
 const bad=reason=>({ok:false,reason});
 if(!(bytes instanceof Uint8Array)||bytes.length<129)return bad('NEW SID / HEADER');
 const load=bytes[124]+256*bytes[125],play=bytes[12]*256+bytes[13];
 const code=bytes.subarray(126),end=load+code.length;
 if(end>0x3000)return bad("NEW SID / BANK");
 const hits=[];
 for(let i=0;i+2<code.length;i++)if((code[i]===0x8d&&code[i+1]===0x18&&code[i+2]===0xd4)||(code[i]===0x9d&&code[i+1]===0&&code[i+2]===0xd4))hits.push(load+i);
 if(hits.length!==1||hits[0]<0x1000||hits[0]>0x11fd||(hits[0]&255)===255)return bad("NEW SID / FADE STORE NOT UNIQUE IN $1000-$11FD");
 const one=new Set([0x00,0x08,0x0a,0x18,0x28,0x2a,0x38,0x40,0x48,0x4a,0x58,0x60,0x68,0x6a,0x78,0x88,0x8a,0x98,0x9a,0xa8,0xaa,0xb8,0xba,0xc8,0xca,0xd8,0xe8,0xea,0xf8]);
 const two=new Set([0x01,0x05,0x06,0x09,0x10,0x11,0x15,0x16,0x21,0x24,0x25,0x26,0x29,0x30,0x31,0x35,0x36,0x41,0x45,0x46,0x49,0x50,0x51,0x55,0x56,0x61,0x65,0x66,0x69,0x70,0x71,0x75,0x76,0x81,0x84,0x85,0x86,0x90,0x91,0x94,0x95,0x96,0xa0,0xa1,0xa2,0xa4,0xa5,0xa6,0xa9,0xb0,0xb1,0xb4,0xb5,0xb6,0xc0,0xc1,0xc4,0xc5,0xc6,0xc9,0xd0,0xd1,0xd5,0xd6,0xe0,0xe1,0xe4,0xe5,0xe6,0xe9,0xf0,0xf1,0xf5,0xf6]);
 const three=new Set([0x0d,0x0e,0x19,0x1d,0x1e,0x20,0x2c,0x2d,0x2e,0x39,0x3d,0x3e,0x4c,0x4d,0x4e,0x59,0x5d,0x5e,0x6c,0x6d,0x6e,0x79,0x7d,0x7e,0x8c,0x8d,0x8e,0x99,0x9d,0xac,0xad,0xae,0xb9,0xbc,0xbd,0xbe,0xcc,0xcd,0xce,0xd9,0xdd,0xde,0xec,0xed,0xee,0xf9,0xfd,0xfe]);
 const seen=new Set(),owner=new Map(),todo=[play];let reached=false;
 while(todo.length){
   const pc=todo.pop();if(pc<load||pc>=end)return bad("NEW SID / UNRESOLVED CODE PATH");
   if(seen.has(pc))continue;
   const i=pc-load,op=code[i],len=one.has(op)?1:two.has(op)?2:three.has(op)?3:0;
   if(!len||i+len>code.length)return bad("NEW SID / UNRESOLVED OPCODE");
   for(let k=0;k<len;k++){const a=pc+k;if(owner.has(a)&&owner.get(a)!==pc)return bad("NEW SID / OVERLAPPING CODE");owner.set(a,pc)}
   seen.add(pc);if(pc===hits[0])reached=true;
   const arg=len===3?code[i+1]+256*code[i+2]:0;
   if(pc!==hits[0]&&[0x8c,0x8d,0x8e,0x99,0x9d,0x0e,0x1e,0x2e,0x3e,0x4e,0x5e,0x6e,0x7e,0xce,0xde,0xee,0xfe].includes(op)&&(arg===0xd418||([0x99,0x9d,0x1e,0x3e,0x5e,0x7e,0xde,0xfe].includes(op)&&arg>=0xd319&&arg<=0xd418)))return bad("NEW SID / ALTERNATE VOLUME WRITE");
   if(op===0x60)continue;
   if(op===0x00||op===0x40||op===0x6c)return bad("NEW SID / INDIRECT OR INTERRUPT PATH");
   if(op===0x4c){todo.push(arg);continue}
   if(op===0x20)todo.push(arg);
   if((op&0x1f)===0x10){const d=code[i+1];todo.push(pc+2+(d>=128?d-256:d))}
   todo.push(pc+len);
 }
 if(!reached)return bad("NEW SID / FADE STORE NOT REACHABLE");
 return {ok:true,verified:false,masterIndex:-1,fadeAddress:hits[0],fadePage10:hits[0]<0x1100,noFade:false,shortFade:true};
}
let profileDB=null;

async function getProfiles(){
  if(!profileDB){
    profileDB=fetch(
      'assets/sidplay64mix/test486/fade-profiles.json'
    ).then(async r=>{
      if(!r.ok)throw Error('Profile database unavailable');
      const d=await r.json();
      if(d.version!==1||!d.profiles||
         Object.keys(d.profiles).length!==d.count)
        throw Error('Invalid profile database');
      return d.profiles;
    }).catch(e=>{profileDB=null;throw e});
  }
  return profileDB;
}

// TEST456E: detect a reference-backed engine, never by artist name.
function detectReferenceEngine(bytes){
  if(!(bytes instanceof Uint8Array)||bytes.length<160)return null;
  const w=i=>bytes[i]*256+bytes[i+1];
  const load=bytes[124]+256*bytes[125], end=load+bytes.length-126;
  if(String.fromCharCode(...bytes.subarray(0,4))!=='PSID'||
     w(4)!==2||w(6)!==124||w(8)!==0||bytes[122]||bytes[123]||
     (w(118)&2)||((w(118)>>2)&3)===2||
     w(14)<1||w(14)>256||w(16)<1||w(16)>w(14)||
     load!==0x1000||w(10)!==load||w(12)!==load+3||end>0x3000)return null;
  const sig=[0x8d,0x16,0xd4,0xa9,0,0x8d,0x17,0xd4,0xa9,0,0x09,0x0f,0x8d,0x18,0xd4];
  let site=-1, direct=0,indexed=0;
  for(let i=126;i+2<bytes.length;i++){
    if(bytes[i]===0x8d&&bytes[i+1]===0x18&&bytes[i+2]===0xd4)direct++;
    if(bytes[i]===0x9d&&bytes[i+1]===0&&bytes[i+2]===0xd4)indexed++;
    if(i+26>=bytes.length||!sig.every((v,k)=>bytes[i+k]===v))continue;
    const j=i+12,a=load+j-126, target=a+13;
    if(a<0x1000||a>0x2ffd||target>=end||
       bytes[j+3]!==0x20||bytes[j+4]+256*bytes[j+5]!==target||
       bytes[j+6]!==0xa2||bytes[j+7]!==7||bytes[j+8]!==0x20||
       bytes[j+9]+256*bytes[j+10]!==target||
       bytes[j+11]!==0xa2||bytes[j+12]!==0x0e||bytes[j+13]!==0xde)continue;
    if(site!==-1)return null;
    site=a;
  }
  if(site<0||direct!==1||indexed!==1)return null;
  return site;
}

// TEST457: candidate filter/volume driver family, identified from code, not credits.
function detectFilterVolumeEngine(bytes){
  const w=i=>bytes[i]*256+bytes[i+1],load=bytes[124]+256*bytes[125],play=w(12),end=load+bytes.length-126;
  if(!(bytes instanceof Uint8Array)||bytes.length<160||String.fromCharCode(...bytes.subarray(0,4))!=='PSID'||w(4)!==2||w(6)!==124||w(8)!==0||bytes[122]||bytes[123]||(w(118)&2)||((w(118)>>2)&3)===2||w(14)<1||w(14)>256||w(16)<1||w(16)>w(14)||load!==0x1000||w(10)<load||w(10)>=end||play<load||play>=end||end>0x3000)return null;
  const code=bytes.subarray(126),direct=[];
  for(let i=0;i+2<code.length;i++){
    const op=code[i],a=code[i+1]+256*code[i+2];
    if(a===0xd418&&op===0x8d)direct.push(i);
    else if(a===0xd418&&[0x8c,0x8e,0x99,0x9d,0x0e,0x1e,0x2e,0x3e,0x4e,0x5e,0x6e,0x7e,0xce,0xde,0xee,0xfe].includes(op))return null;
    else if(op===0x9d&&a===0xd400)return null;
  }
  if(direct.length!==1)return null;
  const i=direct[0],site=load+i,eq=(off,arr)=>off>=0&&off+arr.length<=code.length&&arr.every((v,k)=>v===code[off+k]),word=off=>code[off]+256*code[off+1];
  if(i<18||site>0x2ffd||(site&255)>253||!eq(i-18,[0x8d,0x17,0xd4,0x8c,0x16,0xd4,0x8a,0x29,0x07,0x8d,0x15,0xd4,0xad])||code[i-3]!==0x0d)return null;
  const a=word(i-5),b=word(i-2);
  if(a<load||b!==a+1||b>=end||a<=site+2&&b>=site-18)return null;
  const tail=code[i+3]===0x60||(eq(i+3,[0xad])&&eq(i+6,[0x8d])&&code[i+9]===0x60&&word(i+4)===a+6&&word(i+7)===a+3&&a+6<end);
  if(!tail)return null;
  // Require a directly decoded path from PLAY; no assumed indirect edges.
  // Static candidate, not runtime fade or complete memory-safety proof.
  const one=new Set([0x08,0x0a,0x18,0x28,0x2a,0x38,0x48,0x4a,0x58,0x60,0x68,0x6a,0x78,0x88,0x8a,0x98,0x9a,0xa8,0xaa,0xb8,0xba,0xc8,0xca,0xd8,0xe8,0xea,0xf8]);
  const two=new Set([0x01,0x05,0x06,0x09,0x10,0x11,0x15,0x16,0x21,0x24,0x25,0x26,0x29,0x30,0x31,0x35,0x36,0x41,0x45,0x46,0x49,0x50,0x51,0x55,0x56,0x61,0x65,0x66,0x69,0x70,0x71,0x75,0x76,0x81,0x84,0x85,0x86,0x90,0x91,0x94,0x95,0x96,0xa0,0xa1,0xa2,0xa4,0xa5,0xa6,0xa9,0xb0,0xb1,0xb4,0xb5,0xb6,0xc0,0xc1,0xc4,0xc5,0xc6,0xc9,0xd0,0xd1,0xd5,0xd6,0xe0,0xe1,0xe4,0xe5,0xe6,0xe9,0xf0,0xf1,0xf5,0xf6]);
  const three=new Set([0x0d,0x0e,0x19,0x1d,0x1e,0x20,0x2c,0x2d,0x2e,0x39,0x3d,0x3e,0x4c,0x4d,0x4e,0x59,0x5d,0x5e,0x6d,0x6e,0x79,0x7d,0x7e,0x8c,0x8d,0x8e,0x99,0x9d,0xac,0xad,0xae,0xb9,0xbc,0xbd,0xbe,0xcc,0xcd,0xce,0xd9,0xdd,0xde,0xec,0xed,0xee,0xf9,0xfd,0xfe]);
  const seen=new Set(),owner=new Map(),todo=[play];let reached=false;
  while(todo.length){
    const pc=todo.pop();
    if(pc<load||pc>=end||seen.has(pc))continue;
    const j=pc-load,op=code[j],len=one.has(op)?1:two.has(op)?2:three.has(op)?3:0;
    if(!len||j+len>code.length)continue;
    for(let k=0;k<len;k++){
      const q=pc+k;
      if(owner.has(q)&&owner.get(q)!==pc)return null;
      owner.set(q,pc);
    }
    seen.add(pc);
    if(pc===site)reached=true;
    if(op===0x60)continue;
    const arg=len===3?word(j+1):0;
    if(op===0x4c){todo.push(arg);continue;}
    if(op===0x20)todo.push(arg);
    if((op&0x1f)===0x10){const d=code[j+1];todo.push(pc+2+(d>=128?d-256:d));}
    todo.push(pc+len);
  }
  return reached?site:null;
}

// TEST475-PM: exact, experimentally scoped engine candidates; not audio-verified.
const patMoritasHashes=new Set([
  "ad712778121d622d73d60878771588a928a15a2d41c9a581da43f10497e54254",
  "267f8c3842f82ed06b661b6f5aaeeeefaffe8a69dba7b26f8a8e0b060289a3e1",
  "448f23fb0fa4d9f936896e1ba65696a7e22d45bb2cdd78f874f6249d3a1347bd",
  "83d2e0d3ea5d8b85abd30c9feb7d5beafd7ed64aa6ede0e8b84cf38d810d793e",
  "5b2384a5fb8fa18efc528ee5eb21f9016b7bc5dbf9df4a0ab7df268f9c1470a3",
  "31f7ceded996217657cfd47613413a5b05a547d76b6b34799384714273a1520f",
  "bf48c337d9aef3f31f4aaf3b0d35da7ba20817862cf4afb343e6eee3b9d7070b",
  "16499cd024861e07b8a82e2738fe21aae073e243f2e5eb514dee094ef435e02e",
  "6844e9a7e7cad69aab53cbd4d72749772f4bc772d136a9a11ddd7abde0c92dd5",
  "2178070d3ffe0a8703a688375eda6e8c7d7ce0dbc83920af361b3fb0266af1ca",
  "590a0114408e5460907cf2054c840e71ecf82ad4ca9b8ed7c1e24e590ec6b46c",
  "7fcbb0a64747a5189f7be5afa00ab4b22f447ec8a652639600cf8936e71b254a",
  "879db652bf12f9e2909ddb868d29fea77473ae0092a7ac0e4badeba27ce9d9d5",
  "dfe4ef7b52a3953f9099e6c67ac302dd1e77f96980e8cd3677387cb4c4542f93",
  "8c2fa531bd540a76105d21522f6cf927866467913ae3c7dcdaaa2d0051fad314",
  "0372860619884f5d3f80c6b03db642495f6a27f98aad514653550838e6ad49c5",
  "0d85c09765371987d6f1048d126baa222b63d7130ee5b65e9f50a710d982b987",
  "ad34d681e709c3ea3d03741b78e37f937bc7999c6175faea26ae7bc9aac92dbc",
  "86a8f8dbaaa2151d88415a90d9ab04e0a33fc1dcc7c199e77eecb9dd2ee12727",
  "b8953d826021ce8fa9e567975344544cf5b519137400cc5a9e954d04bc0bfe1b",
  "80819a62ff2e6e084b74d8af9defa03b7caeadd5d0bdcb1fb9862cc53cd85bf7",
  "84d925ec0d468d8654ad0418f7bd54e43ebb8c9da36a330954fb9e2a7793e6a5",
  "0d6b996129ce4d13ab78bb174381e32fbaa2a1cc93494862e241bab4f6c26e02",
  "e1d65d6fb3148fff13b85d0aaf557c4d39fe636985b137922fda17b9c1fcd22a",
  "b28f701dccee4bc8ad7d2c75fa14e0cdd80c2ec906639d474f2de6ebc3bea934",
  "967ba34423d64dd6ba1a0275248c176f5197e6c4b294b195aa01c381ae365fec",
  "7aa6a5f9dfe76709cbc4c11dcdc52d82f65f284de535005271a01b2b0220559f",
  "27ffe60ac03f0984607ae3b3186d6d21b4fdde0a932ef078dcf7ee69a0758c5c",
  "887ca5a839b5a1e2e572c72d26cd824ed80f7a62025a5f0be09717bb1ed4c875",
  "25b185bb107e0233c43bc04e76bfbc0d567e46f8feacd63dca949a9d4e0aabbc"
]);
function detectPatMoritasEngine(bytes,hash){
 if(!patMoritasHashes.has(hash)||!(bytes instanceof Uint8Array)||bytes.length<220)return null;
 const w=i=>bytes[i]*256+bytes[i+1],load=bytes[124]+256*bytes[125],end=load+bytes.length-126;
 if(String.fromCharCode(...bytes.slice(0,4))!=='PSID'||w(4)!==2||w(6)!==124||w(8)!==0||load!==0x1000||end>0x3000||w(12)!==0x1003||w(10)<load||w(10)>=end||w(14)<1||w(16)!==1||bytes[122]||bytes[123]||(w(118)&2)||((w(118)>>2)&3)===2)return null;
 const code=bytes.subarray(126),site=0x57;
 // LDA #$0f; ORA #filterMode (self-modifiable operand); STA $d418.
 if(code[site-4]!==0xa9||code[site-3]!==0x0f||code[site-2]!==0x09||(code[site-1]&0x0f)!==0||code[site]!==0x8d||code[site+1]!==0x18||code[site+2]!==0xd4)return null;
 let direct=0;for(let i=0;i+2<code.length;i++)if(code[i]===0x8d&&code[i+1]===0x18&&code[i+2]===0xd4)direct++;
 return direct===1?0x1057:null;
}

async function classify(bytes){
  const profiles=await getProfiles();
  const hash=await digest(bytes);
  const p=profiles[hash];
  const load=bytes[124]+256*bytes[125], end=load+bytes.length-126;
  function validAddress(a){
    return Number.isInteger(a)&&a>=0x1000&&a<=0x2ffd&&a>=load&&a+2<end;
  }
  const patSite=detectPatMoritasEngine(bytes,hash);
  if(patSite!==null&&validAddress(patSite)&&!(p&&p.method===1&&p.fade===8&&validAddress(p.address)))
    return {ok:true,verified:false,address:patSite,fade:8,method:1,source:'PAT MORITAS CANDIDATE',engine:'PM SINGLE STORE'};
  if(p){
    if(p.method===1&&p.fade===8&&validAddress(p.address))
      return {ok:true,verified:p.verified!==false,address:p.address,fade:8,method:1,source:p.source};
    return {ok:true,verified:true,address:0,fade:0,method:0,source:p.source};
  }
  const address=detectReferenceEngine(bytes);
  if(address!==null&&validAddress(address))
    return {ok:true,verified:false,address:address,fade:8,method:1,source:'ENGINE SIGNATURE'};
  const filterSite=detectFilterVolumeEngine(bytes);
  if(filterSite!==null&&validAddress(filterSite))
    return {ok:true,verified:false,address:filterSite,fade:8,method:1,source:'ENGINE SIGNATURE',engine:'FILTER VOLUME'};
  // TEST99 rejects the entire PMAP when method 1 has fade != 8.
  // Keep compatible unknown SIDs, but never advertise unsupported 2s fades.
  return {ok:true,verified:false,address:0,fade:0,method:0,source:'NO SAFE FADE'};
}

function bytesFromHex(s){return Uint8Array.from(s.match(/../g),x=>parseInt(x,16))}
function patchTimers(p,entries){
 if(p.length!==15014||p[13337]!==0x4c||p[13338]!==0x11||p[13339]!==0x08||p[14755]!==0x4c||p[14756]!==0x57||p[14757]!==0x42)throw Error("TEST94 installer guard");
 // Preserve original flags, A and X during staging; native pre-unpack jump is unchanged.
 const boot=bytesFromHex("0848a200bdb7429d00ebe8d0f768284c1108");
 const timer=bytesFromHex("088a48a687a58620694168aa28ad013060088a48ae7b3ead7a3e20694168aa28ad0b3e60488a4a4a4a4a09308d16018a290f09308d170168484a4a4a4a09308d190168290f09308d1a0160");
 const guard=bytesFromHex("bd103bc9fff02d8dc73b8a482907a88a4a4a4aaabdc84139d541f01468aaadc63bc904b00f0a0a186dc63b8dc63b186068aa18603860");
 const overlay=new Uint8Array(0x98);overlay.set(timer);overlay.set(guard,0x4b);
 entries.forEach((e,i)=>{if(e.shortFade&&!e.noFade)overlay[0x83+(i>>3)]|=1<<(i&7)});
 overlay.set(bytesFromHex("0102040810204080"),0x90);
 const installer=bytesFromHex("a200bd30eb9d4541e8e0"+overlay.length.toString(16).padStart(2,"0")+"d0f5a9208dca308d1a3aa9458dcb30a9568d1b3aa9418dcc308d1c3a4c5742");
 if(boot.length!==18||timer.length!==75||installer.length>48)throw Error("Timer overlay layout");
 const out=new Uint8Array(15288);out.set(p);out.set([0xa5,0x42],13338);out.set([0,0xeb],14756);
 if(guard.length>0x38||!equal(p.subarray(13929,13935),bytesFromHex("bd103b8dc73b"))||!equal(p.subarray(13927,13929),bytesFromHex("b0d2"))||!equal(p.subarray(13883,13886),bytesFromHex("4c803b")))throw Error("Fade guard layout");
 out.set(bytesFromHex("209041b0cdea"),13929);
 out.set(boot,15014);out.set(installer,15032);out.set(overlay,15080);
 return out;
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
function sidDiskNames(records,legacyExtension=false){
  const stems=records.map(r=>{
    const item=r.item||{};
    const original=String(item.name||item.file||'sid').split(/[\\/]/).pop().replace(/\.sid$/i,'');
    return original.normalize('NFKD').replace(/[\u0300-\u036f]/g,'').toLowerCase().replace(/[^a-z0-9_-]+/g,'_').replace(/^_+|_+$/g,'')||'sid';
  });
  // Normal D81: native CBM filename allows 16 letters; the PSID
  // header identifies the content. Keep the frozen LUKHASH layout.
  const max=legacyExtension?12:16,ext=legacyExtension?'.sid':'';
  const reserved=new Set(stems.map(s=>s.slice(0,max)+ext)),used=new Set(['00player.prg','playmap.dat']);
  function letters(n){let s='';do{s=String.fromCharCode(97+n%26)+s;n=Math.floor(n/26)-1}while(n>=0);return s}
  return stems.map(stem=>{
    let name=stem.slice(0,max)+ext;
    if(used.has(name)){
      let n=0;
      do{const suffix='-'+letters(n++);name=stem.slice(0,max-suffix.length)+suffix+ext}while(used.has(name)||reserved.has(name));
    }
    used.add(name);return name;
  });
}
function makePlaymap(entries){
  if(entries.length<1||entries.length>100)
    throw Error('PLAYMAP count');

  const b=new Uint8Array(12+entries.length*8);
  const v=new DataView(b.buffer);

  b.set([80,77,65,80,1,8,entries.length,0]);
  v.setUint16(10,entries.length*8,true);

  entries.forEach((e,i)=>{
    const o=12+i*8;

    if(e.method===0){
      if(e.address!==0||e.fade!==0)
        throw Error('Invalid no-fade');
    }else if(e.method!==1||
      e.address<0x1000||e.address>0x2ffd||
      e.fade!==8){
        throw Error('Invalid fade profile');
    }

    v.setUint16(o,e.address,true);
    v.setUint16(o+2,exportSeconds(e.seconds),true);
    b[o+4]=e.fade;
    b[o+5]=e.method;
    b[o+6]=i;
    b[o+7]=0;
  });

  let crc=0xffff;

  for(let i=12;i<b.length;i++){
    crc^=b[i]<<8;
    for(let k=0;k<8;k++){
      crc=((crc<<1)^((crc&0x8000)?0x1021:0))&0xffff;
    }
  }

  v.setUint16(8,crc,true);
  return b;
}

async function loadExportMaster(signal){
  const response=await fetch(
    'assets/sidplay64mix/test485/00player.prg',{signal}
  );

  if(!response.ok)throw Error('TEST485 unavailable');

  const master=new Uint8Array(await response.arrayBuffer());

  if(master.length!==16215||
     await digest(master)!==
     '77aab2ce86b770febf63d2e2e42b8f59911f0d6ab9ddbb832a7684b7ccca5dde')
    throw Error('TEST485 hash mismatch');
  return master;
}

async function makeExportDisk(records,master,signal,special){
  if(special&&!records.every(r=>r.result.player==='LUKHASH479'))throw Error('Unverified LUKHASH selection');
  if(!special&&records.some(r=>r.result.player==='LUKHASH479'))throw Error('LUKHASH player mismatch');
  if(!records.length||records.length>100)throw Error('Disk SID count');
  const entries=[];

  for(const rec of records){
    if(signal&&signal.aborted)throw Error('Cancelled');
    const c=special?await window.RicoLukHash479.classify(rec.bytes):await classify(rec.bytes);
    if(!c.ok||(special&&c.identity!==rec.result.identity))throw Error('SID identity changed');

    if(c.address!==rec.result.address||
       c.fade!==rec.result.fade||
       c.method!==rec.result.method)
      throw Error('Classification changed');

    entries.push({
      address:c.address,fade:c.fade,
      method:c.method,
      seconds:rec.seconds
    });
  }

  const files=[{
    name:'00player.prg',data:master
  }];

  const map={
    name:'PLAYMAP.DAT',
    type:129,
    data:makePlaymap(entries)
  };

  if(false)files.push(map);

  const names=sidDiskNames(records,special);

  records.forEach((r,i)=>{
    files.push({
      name:names[i],
      data:injectLength(r.bytes,r.seconds)
    });
  });

  if(!false)files.push(map);

  const disk=buildD81(files);
  verifyD81(disk,files);

  if(signal&&signal.aborted)throw Error('Cancelled');

  return disk;
}
function exportStem(name){
  return (window.RicoLukHash479.isCollection(name)?'SPOTYSID_TEST475_PM_':'SPOTYSID_TEST488_')+String(name||'playlist').replace(/[^a-z0-9_-]/gi,'_').slice(0,60);
}
function saveExport(blob,name,signal){
  if(signal&&signal.aborted)throw Error('Cancelled');
  const url=URL.createObjectURL(blob),a=document.createElement('a');
  a.href=url;a.download=name;document.body.appendChild(a);a.click();a.remove();
  setTimeout(()=>URL.revokeObjectURL(url),30000);
}
async function exportD81(records,name,signal){
  const special=window.RicoLukHash479.isCollection(name);
  const disk=await makeExportDisk(records,special?await window.RicoLukHash479.load(signal):await loadExportMaster(signal),signal,special);
  saveExport(new Blob([disk],{type:'application/octet-stream'}),exportStem(name)+(special?'_LUKHASH_SPECIAL':'')+'.d81',signal);
  return records.length;
}
async function exportD81Set(disks,name,signal,progress,rejected){
  if(!Array.isArray(disks)||!disks.length)throw Error('No disks');
  if(disks.length===1)return exportD81(disks[0],name,signal);
  if(typeof window.JSZip!=='function')throw Error('ZIP library unavailable');
  const special=window.RicoLukHash479.isCollection(name);
  const master=special?await window.RicoLukHash479.load(signal):await loadExportMaster(signal),zip=new window.JSZip(),stem=exportStem(name)+(special?'_LUKHASH_SPECIAL':'');
  const report=['SpotySID D81 multidisk export',String(name||'playlist')];
  let count=0;
  for(let i=0;i<disks.length;i++){
    if(signal&&signal.aborted)throw Error('Cancelled');
    if(progress)progress(i+1,disks.length);
    const records=disks[i],disk=await makeExportDisk(records,master,signal,special);
    const filename=stem+'_'+String(i+1).padStart(2,'0')+'.d81';
    zip.file(filename,disk);count+=records.length;
    report.push(filename+' : '+records.length+' SIDs');
  }
  report.push('Total exported: '+count,'Skipped: '+(rejected||[]).length);
  for(const r of rejected||[])report.push((r.index+1)+'. '+String(r.item.name||r.item.file||'SID')+' - '+r.result.reason);
  zip.file('export-report.txt',report.join('\n')+'\n');
  const blob=await zip.generateAsync({type:'blob',compression:'STORE'});
  saveExport(blob,stem+'_MULTIDISK.zip',signal);
  return count;
}
window.RicoDiskTest={match,classify,exportD81,exportD81Set};
})();

