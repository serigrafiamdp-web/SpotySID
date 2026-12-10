/* TEST479 LUKHASH SPECIAL: exact user-approved native binary and 12 SID identities. */
(function(){'use strict';
const profiles=Object.freeze({
  "e58cec93aed0cd8f3390bb83be6898c17955c22aeb11b9930a9aa8a2230f5f77": {
    "file": "Alpha.sid",
    "seconds": 184
  },
  "a8c6e8168114cb0059cf78dee66d83ff3cdf19d6f42dedeaefc2cabe4fd31bb0": {
    "file": "Another_World.sid",
    "seconds": 182
  },
  "ef214c5def534e04e9d41e6c53db578f50a0a3a32f4f78986a059b6e5fa286d1": {
    "file": "Bootloader.sid",
    "seconds": 140
  },
  "75ae4e9e1488bbba01d5a17ee846624743ddd344f979104cb313d93e5832e58d": {
    "file": "Code_Veronica.sid",
    "seconds": 245
  },
  "860b9e060fb51fc2287e3f9d6aa9637245d92a09568b74156f10968e0e7dabff": {
    "file": "Cyberiad_Theory.sid",
    "seconds": 278
  },
  "042493726c4bebf0cae7e6942365157cc48e825d0c1db4b73ac1d600c5fe1ac8": {
    "file": "Falling_Down.sid",
    "seconds": 226
  },
  "4bd781811c8dc8876e15b72240704feb1dab8f4604d4afe2a54312670b3638b4": {
    "file": "Hongdae.sid",
    "seconds": 215
  },
  "f6e08922e951d93a026a5e80be5fc9a19d05e20784adea6a82f2d8513a1df7f3": {
    "file": "Neon_Thrills.sid",
    "seconds": 260
  },
  "d08ccda520f129d449f07002325d83fe036024edd2a3ca46b389057e387bc4cb": {
    "file": "Other_Side.sid",
    "seconds": 199
  },
  "acb29e43c42290ff56a4ad2d410bc0832c4e8d5bab2563c4edb6a1fc02a14fbb": {
    "file": "Perpetual_Motion.sid",
    "seconds": 194
  },
  "b1ec8908ce56bebf7a8192fc2a73e9015297cb3a5ea64414e58c851152b90e98": {
    "file": "Proxima.sid",
    "seconds": 256
  },
  "145fdbfb442a1aa99cbb13cc0bfb91f18a65c8ecadf2704481803b0b0107d797": {
    "file": "Raster_Bar.sid",
    "seconds": 144
  }
});
const SHA='ee2aaeb1ddf4abf2479099e763e9c499d36481d1904c31bf1b0abc74d1366b1d';
function isCollection(name){return String(name||'').trim().toUpperCase()==='LUKHASH';}
async function digest(bytes){return Array.from(new Uint8Array(await crypto.subtle.digest('SHA-256',bytes)),v=>v.toString(16).padStart(2,'0')).join('');}
async function classify(bytes){
 if(!(bytes instanceof Uint8Array)||bytes.length<127)return {ok:false,reason:'INVALID SID'};
 if(String.fromCharCode(...bytes.subarray(0,4))==='RSID')return {ok:false,reason:'RSID / NON PSID'};
 const hash=await digest(bytes),p=profiles[hash];
 if(!p)return {ok:false,reason:'NOT IN VERIFIED LUKHASH PROFILE'};
 return {ok:true,verified:true,source:'LUKHASH SPECIAL TEST479',player:'LUKHASH479',identity:hash+':0',load:0x1000,init:0x1000,play:0x1003,sub:0,blocks:Math.ceil(bytes.length/254),address:0x1114,fade:8,method:1,seconds:p.seconds};
}
async function load(signal){
 const r=await fetch('assets/sidplay64mix/test479/00player.prg',{signal});
 if(!r.ok)throw Error('LUKHASH TEST479 unavailable');
 const p=new Uint8Array(await r.arrayBuffer());
 if(p.length!==17863||await digest(p)!==SHA)throw Error('LUKHASH TEST479 hash mismatch');
 return p;
}
window.RicoLukHash479={isCollection,classify,load};
})();
