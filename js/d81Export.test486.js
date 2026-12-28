/* TEST451: experimental D81 export with exact TEST92 hash-matched SID corpus.
 * D64 and generic SID support remain pending. */
(function(){
'use strict';
function inspectSID(bytes){
  function bad(reason){return {ok:false,reason:reason};}
  if(!(bytes instanceof Uint8Array)||bytes.length<127)return bad('INVALID SID');
  function word(i){return bytes[i]*256+bytes[i+1];}
  if(String.fromCharCode.apply(null,bytes.subarray(0,4))!=='PSID')return bad('RSID / NON PSID');
  if(word(4)!==2||word(6)!==124||word(8)!==0)return bad('HEADER / LOAD FORMAT');
  if(bytes[122]||bytes[123]||(word(118)&2))return bad('MULTI SID / PSID SPECIFIC');
  if(((word(118)>>2)&3)===2)return bad('NTSC ONLY');
  if(word(14)<1||word(14)>256||word(16)<1||word(16)>word(14))return bad('SUBTUNE HEADER');
  var load=bytes[124]+256*bytes[125],init=word(10),play=word(12),end=load+bytes.length-126;
  if(!play||!init)return bad('PLAY / INIT ZERO');
  if(init<load||init>=end||play<load||play>=end)return bad('VECTORS OUTSIDE PAYLOAD');
  if(load<0x1000||end>0x3000||(load&255)===255)return bad('OUTSIDE CURRENT SAFE BANK');
  return {ok:true,load:load,init:init,play:play,sub:word(16)-1,blocks:Math.ceil(bytes.length/254)};
}
function resizeRect(r,edge,dx,dy,vw,vh){
  var margin=4,minW=Math.min(340,Math.max(1,vw-2*margin)),minH=Math.min(240,Math.max(1,vh-2*margin));
  var l=r.left,t=r.top,rr=r.left+r.width,b=r.top+r.height;
  if(edge.indexOf('w')>=0)l=Math.max(margin,Math.min(rr-minW,l+dx));
  if(edge.indexOf('e')>=0)rr=Math.min(vw-margin,Math.max(l+minW,rr+dx));
  if(edge.indexOf('n')>=0)t=Math.max(margin,Math.min(b-minH,t+dy));
  if(edge.indexOf('s')>=0)b=Math.min(vh-margin,Math.max(t+minH,b+dy));
  return {left:l,top:t,width:rr-l,height:b-t};
}
function newCapacity(format,multi){
  return {available:multi?0:(format==='D64'?664-67:3160-68),used:0,accepted:0,rejected:0,overflow:0,known:0,selected:[],high:0,multi:!!multi,disks:[],lastDisk:null};
}
function placeCandidate(state,result,seconds){
  if(!result.ok){
    state.rejected++;
    return 'SKIP - '+result.reason;
  }

  if(state.multi){
    const limit=3160-(state.special?74:68);
    if(result.blocks>limit){state.overflow++;return 'SKIP - DISK / PLAYER LIMIT';}
    const fitsDisk=d=>d&&d.records.length<100&&d.used+result.blocks<=limit;
    const last=state.disks[state.disks.length-1];
    let disk=state.ordered?(fitsDisk(last)?last:null):state.disks.find(fitsDisk);
    if(!disk){disk={records:[],used:0,number:state.disks.length+1};state.disks.push(disk);state.available+=limit;}
    disk.used+=result.blocks;state.lastDisk=disk;
  }else if(state.accepted>=100||state.used+result.blocks>state.available){
    state.overflow++;
    return 'SKIP - DISK / PLAYER LIMIT';
  }

  state.accepted++;
  state.used+=result.blocks;

  if(Number.isInteger(seconds)&&seconds>0)
    state.known++;

  const fade=result.fade===8?'FADE 8S':
    result.fade===2?'FADE 2S':'NO FADE';

  return (result.verified?'PROFILE / ':result.source==='TEST486_GALLEFOSS_CPU'?'CPU PROFILE / ':result.source==='PAT MORITAS CANDIDATE'?'PM CANDIDATE / ':result.source==='ENGINE SIGNATURE'?'ENGINE / ':'NEW / ')+
    fade+' - '+
    (Number.isInteger(seconds)&&seconds>0?
      Math.floor(seconds/60)+':'+
      ('0'+seconds%60).slice(-2)+' DB':
      '03:05 DEFAULT');
}
var generation=0,panel=null,controller=null;
function el(tag,text,cls){var n=document.createElement(tag);if(text!==undefined)n.textContent=text;if(cls)n.className=cls;return n;}
function close(){generation++;if(controller)controller.abort();controller=null;if(panel)panel.remove();panel=null;}
document.addEventListener('keydown',function(e){if(panel&&panel.contains(document.activeElement)&&(e.key==='Escape'||e.key==='Esc')){e.preventDefault();e.stopImmediatePropagation();close();}},true);
function open(config){
  close();var token=generation;controller=new AbortController();var signal=controller.signal;
  var p=el('aside',undefined,'rico-d81-panel');panel=p;p.id='ricoD81Panel';
  p.setAttribute('role','dialog');p.setAttribute('aria-modal','false');p.setAttribute('aria-label','Your selected playlist on a real C64');
  var header=el('div',undefined,'rico-d81-header');header.appendChild(el('strong','YOUR SELECTED PLAYLIST ON A REAL C64'));
  var x=el('button','X');x.type='button';x.setAttribute('aria-label','Close CREATE C64 DISK');x.onclick=close;header.appendChild(x);p.appendChild(header);
  var body=el('div',undefined,'rico-d81-body');p.appendChild(body);
  var intro=el('div',undefined,'rico-d81-intro');
  intro.appendChild(el('div','EXPORT A C64 DISK WITH SIDPLAY64 SID MIX MOD BY RICO','rico-d81-headline'));
  var playlist=el('div',undefined,'rico-d81-playlist');
  var playlistName=el('span',config.name||'PLAYLIST','rico-d81-title');
  playlistName.title=config.name||'PLAYLIST';
  playlist.appendChild(playlistName);
  var curator=el('span','Playlist by '+(config.creator||'Unknown curator'),'rico-d81-curator');
  curator.title=curator.textContent;
  playlist.appendChild(curator);
  playlist.appendChild(el('span','('+config.items.length+' SIDS)','rico-d81-total'));
  intro.appendChild(playlist);
  body.appendChild(intro);
  var format=null,results=[],state=null,scanning=false,started=false,exporting=false;
  var lukhash=window.RicoLukHash479.isCollection(config.name);
  function specialMode(){return lukhash&&format==='D81';}
  var step=el('div','CHOOSE A DISK FORMAT!','rico-d81-step');body.appendChild(step);
  var formatBar=el('div',undefined,'rico-d81-format');formatBar.setAttribute('role','group');formatBar.setAttribute('aria-label','Disk format');
  var formatButtons={};
  ['D64','D81'].forEach(function(kind){
    var button=el('button',kind+(kind==='D64'?' / 1541':' / 1581'));
    button.type='button';button.setAttribute('aria-pressed',String(kind===format));
    button.onclick=function(){
      if(kind===format||scanning||exporting)return;
      format=kind;updateFormat();
      if(!started){scan.onclick();return;}
      replayResults();
    };
    formatButtons[kind]=button;formatBar.appendChild(button);
  });
  body.appendChild(formatBar);
  var estimates=el('div',undefined,'rico-d81-estimates rico-d81-note');
  estimates.textContent='D81: up to 100 SID per disk · automatic multidisk ZIP · D64 preflight only';
  estimates.title='Actual SID count depends on compatibility and file sizes.';
  body.appendChild(estimates);
  var mixMode=false;
  var mixBar=el('div',undefined,'rico-d81-format');
  mixBar.setAttribute('role','group');mixBar.setAttribute('aria-label','Selection mode');
  var standard=el('button','STANDARD / ALL DISKS'),balanced=el('button','BALANCED MIX / ALL DISKS');
  standard.type=balanced.type='button';
  standard.onclick=function(){if(scanning||exporting)return;mixMode=false;replayResults();updateFormat();};
  balanced.onclick=function(){if(scanning||exporting)return;mixMode=true;replayResults();updateFormat();};
  mixBar.appendChild(standard);mixBar.appendChild(balanced);body.appendChild(mixBar);
  var mixInfo=el('div','', 'rico-d81-note');body.appendChild(mixInfo);
  body.appendChild(el('div',lukhash?'LUKHASH · SPECIAL TEST479 / D81':'TEST486 · MULTIDISK / FADE PRIORITY'));
  var status=el('div','SELECT D64 OR D81 · '+config.items.length+' SID','rico-d81-status');status.setAttribute('role','status');body.appendChild(status);
  var list=el('div',undefined,'rico-d81-list');body.appendChild(list);
  list.appendChild(el('div','CHOOSE A FORMAT TO CHECK YOUR PLAYLIST','rico-d81-empty'));
  body.appendChild(el('div',lukhash?'LUKHASH SPECIAL: native TEST479, 12 verified PSIDs, 8s fade, Krill and individual times. Dreams RSID excluded. D64 export pending.':'TEST485 player + TEST486 fade profiles / PLAYMAP.DAT. SPACE/DELETE directory reload disabled. ENTER and FIRE play the selected SID; joystick UP/DOWN on both ports; 8s fade for profiles and engine candidates; no-fade fallback. Short fade disabled. VICE test required. D64 export pending.','rico-d81-note'));
  var actions=el('div',undefined,'rico-d81-actions'),scan=el('button','CHECK SIDS');scan.type='button';scan.disabled=true;actions.appendChild(scan);
  var download=el('button','EXPORT DISK');download.type='button';download.disabled=true;actions.appendChild(download);body.appendChild(actions);
  document.body.appendChild(p);
  // TEST445: start at the clicked playlist window's size, independently resizable.
  var sourceRect=config.sourceRect;
  if(sourceRect&&sourceRect.width>0&&sourceRect.height>0){
    p.style.width=Math.min(innerWidth-8,Math.max(340,Math.round(sourceRect.width)))+'px';
    p.style.height=Math.min(innerHeight-8,Math.max(240,Math.round(sourceRect.height)))+'px';
  }

  // TEST433D: explicit edge and corner handles, independent of native CSS resize.
  // Pointer capture keeps resizing active even when the pointer crosses the list.
  ['n','s','e','w','ne','nw','se','sw'].forEach(function(edge){
    var grip=el('div',undefined,'rico-d81-resize rico-d81-resize-'+edge);
    grip.setAttribute('aria-hidden','true');
    var start=null;
    grip.addEventListener('pointerdown',function(e){
      if(e.button!==0)return;
      var r=p.getBoundingClientRect();
      start={id:e.pointerId,x:e.clientX,y:e.clientY,rect:{left:r.left,top:r.top,width:r.width,height:r.height}};
      p.style.left=r.left+'px';p.style.top=r.top+'px';
      p.style.width=r.width+'px';p.style.height=r.height+'px';p.style.transform='none';
      if(grip.setPointerCapture)grip.setPointerCapture(e.pointerId);
      e.preventDefault();e.stopPropagation();
    });
    grip.addEventListener('pointermove',function(e){
      if(!start||e.pointerId!==start.id)return;
      var r=resizeRect(start.rect,edge,e.clientX-start.x,e.clientY-start.y,window.innerWidth,window.innerHeight);
      p.style.left=r.left+'px';p.style.top=r.top+'px';p.style.width=r.width+'px';p.style.height=r.height+'px';
      e.preventDefault();e.stopPropagation();
    });
    ['pointerup','pointercancel','lostpointercapture'].forEach(function(n){
      grip.addEventListener(n,function(){start=null;});
    });
    p.appendChild(grip);
  });
  var drag=null;
  header.addEventListener('pointerdown',function(e){if(e.button!==0||e.target.closest('button'))return;var r=p.getBoundingClientRect();drag={id:e.pointerId,x:e.clientX,y:e.clientY,left:r.left,top:r.top};if(header.setPointerCapture)header.setPointerCapture(e.pointerId);e.preventDefault();});
  header.addEventListener('pointermove',function(e){if(!drag||e.pointerId!==drag.id)return;p.style.left=Math.max(4,Math.min(innerWidth-p.offsetWidth-4,drag.left+e.clientX-drag.x))+'px';p.style.top=Math.max(4,Math.min(innerHeight-p.offsetHeight-4,drag.top+e.clientY-drag.y))+'px';p.style.transform='none';});
  ['pointerup','pointercancel','lostpointercapture'].forEach(function(n){header.addEventListener(n,function(){drag=null;});});
  p.addEventListener('keydown',function(e){e.stopPropagation();});
  function updateFormat(){
    standard.disabled=balanced.disabled=scanning||exporting;
    balanced.textContent=format==='D64'?'BALANCED MIX 100':'BALANCED MIX / ALL DISKS';
    standard.setAttribute('aria-pressed',String(!mixMode));balanced.setAttribute('aria-pressed',String(mixMode));
    Object.keys(formatButtons).forEach(function(kind){formatButtons[kind].setAttribute('aria-pressed',String(kind===format));});
    if(!format){
      download.textContent='EXPORT DISK';scan.disabled=true;return;
    }
    download.textContent=format==='D81'&&state&&state.multi&&state.disks.length>1?'EXPORT '+state.disks.length+' D81 (ZIP)':'EXPORT '+format;download.disabled=exporting||scanning||format!=='D81'||!state||!state.selected.length;
  }
  function paintResult(record){
    var before=state.accepted,label=placeCandidate(state,record.result,record.seconds);
    if(state.accepted>before){state.selected.push(record);if(state.multi){state.lastDisk.records.push(record);label='D'+state.lastDisk.number+' / '+label;}}
    var row=el('div',undefined,'rico-d81-row');
    row.appendChild(el('span',(record.index+1)+'. '+(record.item.name||record.item.file||'SID')));
    row.appendChild(el('span',label));list.appendChild(row);
  }
  function updateStatus(){
  var full=state.selected.filter(
    r=>r.result.fade===8
  ).length;

  var short=state.selected.filter(
    r=>r.result.fade===2
  ).length;

  var none=state.selected.length-full-short;

  status.textContent=
    (scanning?results.length+'/'+config.items.length+' - ':'')+
    (state.multi?state.disks.length+' D81 - ':'')+
    state.accepted+' ACCEPTED - '+
    state.rejected+' SKIPPED - '+
    state.overflow+' LIMIT - '+
    state.used+'/'+state.available+' BLOCKS - '+
    state.known+' KNOWN TIMES - '+
    full+' FADE 8S / '+
    short+' FADE 2S / '+
    none+' NO FADE';
}
function viewRecord(record){
  if(!specialMode())return record;
  const result=record.special||{ok:false,reason:'LUKHASH PROFILE UNAVAILABLE'};
  return Object.assign({},record,{result,seconds:result.ok?(record.seconds||result.seconds):null});
}
function replayResults(){
    if(!format)return;
    state=newCapacity(format,format==='D81');state.ordered=mixMode&&format==='D81'&&!specialMode();list.textContent='';
    if(specialMode()&&state.multi){/* Reserve 74 blocks for larger TEST479 + PLAYMAP. */state.special=true;}
    function priority(record){
  if(!record.result.ok)return 3;
  if(record.result.fade===8&&record.result.verified)return 0;
  if(record.result.fade===8)return 1;
  return 2;
}

var ranked=results.map(viewRecord).sort(function(a,b){
  return priority(a)-priority(b)||a.index-b.index;
});

mixInfo.textContent='';
if(mixMode&&!scanning&&!specialMode()){
  var allDisks=format==='D81';
  var plan=allDisks?window.RicoBalancedMix.orderAll(results,format):window.RicoBalancedMix.pick(results,format,100);
  plan.selected.forEach(paintResult);
  var chosen=new Set(plan.selected),omitted=0;
  results.forEach(function(r){if(chosen.has(r))return;if(!r.result.ok||allDisks){paintResult(r);return;}omitted++;});
  mixInfo.textContent='MIX: '+plan.selected.length+' SID / '+plan.authors+' CREDITED AUTHORS / '+(allDisks?'FADE FIRST · ALL COMPATIBLE':omitted+' COMPATIBLE NOT SELECTED')+(plan.counts.length?' | '+plan.counts.map(a=>a.name+': '+a.count).join(' / '):'');
}else{
  ranked.forEach(paintResult);
  if(specialMode())mixInfo.textContent='LUKHASH SPECIAL / TEST479 · VERIFIED TRACKS ONLY';
  else if(mixMode)mixInfo.textContent='Checking all SID before balanced selection...';
}
updateStatus();
updateFormat();
  }
  scan.onclick=async function(){
    if(!format||scanning)return;
    started=true;scanning=true;scan.disabled=true;results=[];replayResults();
    for(var i=0;i<config.items.length;i++){
      if(signal.aborted||token!==generation)return;
      var item=config.items[i],result,special=null,seconds=null,bytes=null;
      try{bytes=await config.read(item,signal);if(lukhash)special=await window.RicoLukHash479.classify(bytes);result=inspectSID(bytes);if(result.ok){var classification=await window.RicoDiskTest.classify(bytes);if(!classification.ok){result=classification;}else {Object.assign(result,classification);var digest=await crypto.subtle.digest('SHA-256',bytes);result.identity=Array.from(new Uint8Array(digest),v=>v.toString(16).padStart(2,'0')).join('')+':'+result.sub;}}}
      catch(e){result={ok:false,reason:'SID / HASH UNAVAILABLE'};if(!special||!special.ok)bytes=null;}
      if(result.ok||(special&&special.ok)){try{seconds=await config.duration(item,special&&special.ok?0:result.sub);}catch(e){}if(Number.isInteger(seconds)&&seconds>0&&(seconds<15||seconds>5999)){result={ok:false,reason:'LENGTH OUTSIDE 00:15–99:59'};if(special&&special.ok)special={ok:false,reason:result.reason};bytes=null;}}
      if(signal.aborted||token!==generation)return;
      var record={index:i,item:item,result:result,special:special,seconds:seconds,bytes:(result.ok||(special&&special.ok))?bytes:null};
      results.push(record);paintResult(viewRecord(record));updateStatus();
      if(i%8===7)await new Promise(function(resolve){setTimeout(resolve,0);});
    }
    scanning=false;replayResults();
    if(token===generation&&!signal.aborted)scan.disabled=false;
  };
  download.onclick=async function(){
    if(exporting||scanning||format!=='D81'||!state||!state.selected.length)return;
    exporting=true;scan.disabled=true;updateFormat();
    var snapshot=state.multi?state.disks.map(d=>d.records.slice()):[state.selected.slice()];
    try{var count=await window.RicoDiskTest.exportD81Set(snapshot,config.name,signal,function(i,n){if(token===generation&&!signal.aborted)status.textContent='BUILDING D81 '+i+'/'+n;},results.map(viewRecord).filter(r=>!r.result.ok));
      if(token===generation&&!signal.aborted)status.textContent=snapshot.length+' D81 CREATED · '+count+' SIDS · '+(snapshot.length>1?'ZIP · ':'')+'VICE TEST REQUIRED';
    }catch(e){if(token===generation&&!signal.aborted)status.textContent='EXPORT FAILED · '+(e&&e.message||'UNKNOWN ERROR');}
    finally{exporting=false;if(token===generation&&!signal.aborted){scan.disabled=false;updateFormat();}}
  };
  updateFormat();
}
window.RicoD81={open:open,inspectSID:inspectSID};
})();

