const assert=require('node:assert/strict');const fs=require('node:fs');const path=require('node:path');
function run(source,assert){
 const nodes=new Map(),handlers=[],windows=[];
 function node(id){if(!nodes.has(id)){const classes=new Set();nodes.set(id,{id,visible:false,hidden:true,tagName:'DIV',nodeType:1,style:{setProperty(){}},classList:{toggle(k,v){if(v)classes.add(k);else classes.delete(k)},contains:k=>classes.has(k),add:k=>classes.add(k),remove:k=>classes.delete(k)},getClientRects(){return this.visible?[{}]:[]},getBoundingClientRect(){return {height:33}},addEventListener(){},closest(){return null},querySelector(){return null},querySelectorAll(){return []},click(){this.clicks=(this.clicks||0)+1},scrollIntoView(){},contains(){return false},isConnected:true});}return nodes.get(id)}
 const body=node('body');body.visible=true;
 const doc={body,activeElement:body,getElementById:node,querySelectorAll(){return windows.filter(n=>n.visible)},addEventListener(t,f){if(t==='keydown')handlers.push(f)}};
 const win={getComputedStyle(){return {visibility:'visible'}},addEventListener(){},innerHeight:900,innerWidth:1440};
 new Function('document','window','MutationObserver','localStorage',source)(doc,win,class{observe(){}},{getItem(){return null}});
 let count=0;const check=(v,m)=>{assert(v,m);count++};
 function key(k,target=doc.activeElement){let stop=false;const e={key:k,target,preventDefault(){this.defaultPrevented=true},stopImmediatePropagation(){stop=true}};for(const h of handlers){h(e);if(stop)break}return e;}
 const keys=node('ricoKeysPanel');keys.visible=true;doc.activeElement=keys;
 const map={p:'ricoPlaylistToggle',c:'oscilloscopeColorButton',m:'chooseSid',i:'ricoInvertColorsButton',f:'oscilloscopeModeButton',d:'ricoToolbarTileArtworkButton',n:'nextSid',w:'ricoPetsciiButton'};
 for(const [k,id] of Object.entries(map)){const b=node(id),before=b.clicks||0;key(k);check(b.clicks===before+1,'KEYS '+k)}
 check(!key('Escape').defaultPrevented,'KEYS ESC reserved for panel');
 keys.visible=false;doc.activeElement=body;
 for(const id of ['ricoHelpDialog','ricoDonateDialog','aboutDialog','aboutSIDDialog']){const n=node(id);windows.push(n);n.visible=true;let before=node('nextSid').clicks||0;key('n');check(node('nextSid').clicks===before+1,id+' shortcut');check(key('Escape').defaultPrevented,id+' ESC');n.visible=false;}
 for(const id of ['ricoRemixEditor','ricoImportSidWindow','ricoTileArtworkOverlay','confirm']){const n=node(id);if(id==='confirm')windows.push(n);n.visible=true;let before=node('nextSid').clicks;key('n');check(node('nextSid').clicks===before,id+' guard');n.visible=false;}
 for(const id of ['ricoD81Panel','ricoKaraokeConfigOverlay']){const n=node(id);n.visible=true;let before=node('nextSid').clicks;key('n');check(node('nextSid').clicks===before+1,id+' nonmodal');n.visible=false;}
 const input=node('input');input.tagName='INPUT';doc.activeElement=input;let before=node('nextSid').clicks;key('n');check(node('nextSid').clicks===before,'text guard');doc.activeElement=body;
 const playlist=node('ricoLivePlaylist');playlist.visible=true;const rows=[node('song1'),node('song2')];node('ricoLivePlaylistItems').querySelectorAll=()=>rows;keys.visible=true;doc.activeElement=keys;
 check(key('ArrowDown').defaultPrevented&&rows[0].classList.contains('rico-keyboard-current'),'KEYS arrow select');
 check(key('ArrowDown').defaultPrevented&&rows[1].classList.contains('rico-keyboard-current'),'KEYS arrow next');
 check(key('Enter').defaultPrevented&&rows[1].clicks===1,'KEYS enter play');
 doc.activeElement=node('ricoKeysClose');check(!key('Enter').defaultPrevented,'native close Enter');
 return count;
}
console.log('TEST477K PASS: '+run(fs.readFileSync(path.join(__dirname,'../js/dialogKeyboard.test230.js'),'utf8'),assert)+' checks');
