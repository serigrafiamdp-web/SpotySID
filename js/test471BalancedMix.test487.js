/* TEST487: single-disk Balanced Mix, fade-compatible entries first on D81. */
(function(root){'use strict';
function fits(format,count,blocks){
 return (format==='D81'||format==='D64')&&count<=100&&blocks<=(format==='D81'?3160-68:664-67);
}
function author(rec){
 const b=rec.bytes;if(!b||b.length<0x56)return {key:'unknown',name:'Unknown author'};
 let a=Array.from(b.subarray(0x36,0x56));const end=a.indexOf(0);if(end>=0)a=a.slice(0,end);
 const name=String.fromCharCode(...a).replace(/[\x00-\x1f\x7f]/g,' ').trim().replace(/\s+/g,' ');
 const key=name.toLowerCase().replace(/\s*\([^)]*\)\s*$/,'').trim();
 return !key||/^(unknown|n\/a|\?|anonymous|uncredited)$/.test(key)?{key:'unknown',name:'Unknown author'}:{key,name};
}
function rank(r){return r.result.fade===8?(r.result.verified?0:1):2;}
function pick(records,format,limit=100){
 const groups=new Map();const seen=new Set();
 for(const r of records){if(!r.result.ok||!Number.isInteger(r.result.blocks)||r.result.blocks<1||!fits(format,1,r.result.blocks))continue;
  const id=r.result.identity;if(id&&seen.has(id))continue;if(id)seen.add(id);
  const p=r.result.player||'A';if(!groups.has(p))groups.set(p,[]);groups.get(p).push(r);
 }
 const plans=[];
 for(const [player,rs] of groups){
  const buckets=new Map();for(const r of rs){const a=author(r);if(!buckets.has(a.key))buckets.set(a.key,{...a,records:[],count:0});buckets.get(a.key).records.push(r);}
  const bs=[...buckets.values()];for(const b of bs)b.records.sort((a,b)=>rank(a)-rank(b)||a.index-b.index);
  const selected=[];let blocks=0;
  // On D81, exhaust all fitting 8-second fades before the no-fade tier.
  // Author round-robin is preserved within each tier; D64 keeps its old behavior.
  for(const tier of (format==='D81'?[true,false]:[null])){
   while(selected.length<limit){let changed=false;
    for(const b of bs){if(selected.length>=limit)break;
     const i=b.records.findIndex(r=>(tier===null||(r.result.fade===8)===tier)&&fits(format,selected.length+1,blocks+r.result.blocks));
     if(i<0)continue;const r=b.records.splice(i,1)[0];selected.push(r);blocks+=r.result.blocks;b.count++;changed=true;
    }
    if(!changed)break;
   }
  }
  const counts=bs.filter(b=>b.count).map(b=>({name:b.name,key:b.key,count:b.count}));
  plans.push({player,selected,counts,authors:counts.filter(b=>b.key!=='unknown').length,fade:selected.filter(r=>r.result.fade===8).length,blocks});
 }
 plans.sort((a,b)=>b.selected.length-a.selected.length||b.authors-a.authors||b.fade-a.fade||a.player.localeCompare(b.player));
 return plans[0]||{player:null,selected:[],counts:[],authors:0,fade:0,blocks:0};
}
root.RicoBalancedMix={author,pick,fits};
})(typeof window!=='undefined'?window:globalThis);

