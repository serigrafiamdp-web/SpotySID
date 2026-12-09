/* TEST477 experimental extended-memory profile. Exact original SHA-256 only; no artist-name gating. */
(function(root){'use strict';
const profiles={
  "e58cec93aed0cd8f3390bb83be6898c17955c22aeb11b9930a9aa8a2230f5f77": {
    "title": "Alpha",
    "seconds": 184
  },
  "a8c6e8168114cb0059cf78dee66d83ff3cdf19d6f42dedeaefc2cabe4fd31bb0": {
    "title": "Another World",
    "seconds": 182
  },
  "ef214c5def534e04e9d41e6c53db578f50a0a3a32f4f78986a059b6e5fa286d1": {
    "title": "Bootloader",
    "seconds": 140
  },
  "75ae4e9e1488bbba01d5a17ee846624743ddd344f979104cb313d93e5832e58d": {
    "title": "Code Veronica",
    "seconds": 245
  },
  "860b9e060fb51fc2287e3f9d6aa9637245d92a09568b74156f10968e0e7dabff": {
    "title": "Cyberiad Theory",
    "seconds": 278
  },
  "042493726c4bebf0cae7e6942365157cc48e825d0c1db4b73ac1d600c5fe1ac8": {
    "title": "Falling Down",
    "seconds": 226
  },
  "4bd781811c8dc8876e15b72240704feb1dab8f4604d4afe2a54312670b3638b4": {
    "title": "Hongdae",
    "seconds": 215
  },
  "f6e08922e951d93a026a5e80be5fc9a19d05e20784adea6a82f2d8513a1df7f3": {
    "title": "Neon Thrills",
    "seconds": 260
  },
  "d08ccda520f129d449f07002325d83fe036024edd2a3ca46b389057e387bc4cb": {
    "title": "Other Side",
    "seconds": 199
  },
  "acb29e43c42290ff56a4ad2d410bc0832c4e8d5bab2563c4edb6a1fc02a14fbb": {
    "title": "Perpetual Motion",
    "seconds": 194
  },
  "b1ec8908ce56bebf7a8192fc2a73e9015297cb3a5ea64414e58c851152b90e98": {
    "title": "Proxima",
    "seconds": 256
  },
  "145fdbfb442a1aa99cbb13cc0bfb91f18a65c8ecadf2704481803b0b0107d797": {
    "title": "Raster Bar",
    "seconds": 144
  }
};
const MASTER='5db27194ecb507412865003d6ba529574a755b23100d029b0497863b5b6db3de',BASE=0x76,MAX=12;
const off=a=>BASE+a-0xc000;
async function hash(bytes){return Array.from(new Uint8Array(await crypto.subtle.digest('SHA-256',bytes)),v=>v.toString(16).padStart(2,'0')).join('');}
function valid(bytes){if(!(bytes instanceof Uint8Array)||bytes.length<0x199)return false;const w=i=>bytes[i]*256+bytes[i+1];return String.fromCharCode(...bytes.slice(0,4))==='PSID'&&w(4)===2&&w(6)===124&&w(8)===0&&w(10)===0x1000&&w(12)===0x1003&&w(14)===1&&w(16)===1&&!bytes.slice(18,22).some(x=>x)&&!bytes[122]&&!bytes[123]&&!(w(118)&2)&&((w(118)>>2)&3)!==2&&bytes[124]===0&&bytes[125]===16&&0x1000+bytes.length-126<=0x3700&&bytes[402]===0x8d&&bytes[403]===0x18&&bytes[404]===0xd4;}
async function classify(bytes){if(!valid(bytes))return null;const id=await hash(bytes),p=profiles[id];if(!p)return null;return {ok:true,load:0x1000,init:0x1000,play:0x1003,sub:0,blocks:Math.ceil(bytes.length/254)+Math.ceil((bytes.length-124)/254),identity:id+':0',player:'E',verified:true,fade:8,method:1,address:0x1114,source:'TEST476B EXTENDED PROFILE',title:p.title,seconds:p.seconds};}
function screen(s){return Uint8Array.from(s.toUpperCase().replace(/[^\x20-\x7e]/g,'?').padEnd(40).slice(0,40),c=>c>='A'&&c<='Z'?c.charCodeAt(0)-64:c.charCodeAt(0));}
function guard(signal){if(signal?.aborted)throw Error('Cancelled');}
async function build(records,helpers,signal){if(!records.length||records.length>MAX)throw Error('Extended player count');const r=await fetch('assets/sidplay64mix/test477/00player.prg',{signal});if(!r.ok)throw Error('TEST477 player unavailable');const player=new Uint8Array(await r.arrayBuffer());if(player.length!==2422||await hash(player)!==MASTER)throw Error('TEST477 player hash mismatch');player[off(0xc559)]=records.length;
 const files=[{name:'00PLAYER.PRG',data:player}],originals=[];
 for(let i=0;i<records.length;i++){guard(signal);const rec=records[i],p=await classify(rec.bytes);if(!p||p.identity!==rec.result.identity)throw Error('Extended profile changed');const seconds=Number.isInteger(rec.seconds)&&rec.seconds>=15&&rec.seconds<=5999?rec.seconds:p.seconds,limit=seconds-8,num=String(i+1).padStart(2,'0');
 player[off(0xc55a)+i]=limit&255;player[off(0xc566)+i]=limit>>8;
 player.set(screen(num+' '+p.title.slice(0,26).padEnd(26)+' '+String(Math.floor(seconds/60)).padStart(2,'0')+':'+String(seconds%60).padStart(2,'0')),off(0xc58a)+40*i);
 files.push({name:'T'+num,data:rec.bytes.slice(124)});originals.push({name:'S'+num+'.SID',data:rec.bytes});}
 files.push(...originals);const disk=helpers.buildD81(files);helpers.verifyD81(disk,files);guard(signal);return disk;
}
root.RicoExtended477={classify,build,MAX};
})(typeof window!=='undefined'?window:globalThis);
