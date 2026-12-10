/* TEST480 simulated DOM regression; uses real extracted production functions. */
const assert=require('node:assert/strict'),fs=require('node:fs'),path=require('node:path');
const source=fs.readFileSync(path.join(__dirname,'../js/customPlaylist.test101.js'),'utf8');


const harness=function(source){
 const get=name=>{const p=source.indexOf("    function "+name+"("),q=source.indexOf("\n    }",p);if(p<0||q<0)throw Error("missing "+name);return source.slice(p,q+6)};
 const pieces=["isCommunityPinned","pinSlots","saveCommunityPins","rememberVerifiedPinnedPositions","isPublicCommunityKey","updateCatalogArrows","restorePinnedCommunityPositions","moveCommunityRow"].map(get).join("\n");
 return new Function(pieces+`
 var rows=[],communityPins=Object.create(null),stored={},communityDraftOrder=null,communityPublicOrderDirty=false,communityPinnedOrderDirty=false,communityNewestDraftId='',communityOrderStatus={textContent:''};
 var COMMUNITY_PIN_STORAGE_KEY='pins',localStorage={setItem(k,v){stored[k]=v}};
 function allCommunityOrderRows(){return rows.slice()}
 function catalogOrderRows(){return rows.filter(r=>isPublicCommunityKey(r.dataset.communityOrderKey))}
 function cancelStartupPlaylist(){}
 var communityItems={appendChild(row){rows=rows.filter(x=>x!==row);rows.push(row)}};
 function button(){return {disabled:false,title:'',attrs:{},classList:{toggle(){}},setAttribute(k,v){this.attrs[k]=v}}}
 function row(id){const up=button(),down=button(),pin=button();return {dataset:{communityOrderKey:id,communityTitle:id},up,down,pin,querySelector(s){return s==='.rico-community-up'?up:s==='.rico-community-down'?down:pin}}}
 function reset(ids,pins){rows=ids.map(row);communityPins=Object.assign(Object.create(null),pins);communityDraftOrder=null;communityPublicOrderDirty=false;communityPinnedOrderDirty=false;stored={};updateCatalogArrows()}
 return {reset,rows:()=>rows.slice(),ids:()=>rows.map(r=>r.dataset.communityOrderKey),pins:()=>({...communityPins}),move:(id,step)=>moveCommunityRow(rows.find(r=>r.dataset.communityOrderKey===id),step),restore:restorePinnedCommunityPositions,saveAnchors:rememberVerifiedPinnedPositions,dirty:()=>[communityPublicOrderDirty,communityPinnedOrderDirty],stored:()=>stored,auto:(ids)=>pinSlots(ids,k=>k)};
 `)()
};
const runTests=function runTests(source){
 const t=harness(source),A="remote:codeblasters",B="remote:babygang",C="remote:atlantis",D="remote:excess",E="remote:nordisch",F="remote:trident",P="local:draft";
 let count=0;const ok=(v,msg)=>{if(!v)throw Error(msg);count++};const eq=(a,b,msg)=>ok(JSON.stringify(a)===JSON.stringify(b),msg);
 t.reset([A,B,C,D,E,F],{[A]:0,[B]:1,[D]:3,[F]:5});
 ok(!t.rows()[2].up.disabled,"ATLANTIS up across pinned rows");ok(!t.rows()[3].down.disabled,"EXCESS down across free");ok(t.rows()[0].up.disabled&&t.rows()[5].down.disabled,"real boundaries only");
 t.move(C,-1);eq(t.ids(),[A,C,B,D,E,F],"Atlantis moves one visible slot");eq(t.dirty(),[true,true],"unpinned move displaces pin, marks both dirty");
 eq(t.pins(),{[A]:0,[B]:1,[D]:3,[F]:5},"anchors unchanged before save");
 t.restore();eq(t.ids(),[A,C,B,D,E,F],"rerender preserves pending order");
 t.move(D,1);eq(t.ids(),[A,C,B,E,D,F],"pinned can move across unpinned");
 t.saveAnchors();eq(t.pins(),{[A]:0,[B]:2,[D]:4,[F]:5},"all displaced anchors saved");
 eq(t.auto(["remote:new",A,C,B,E,D,F]),[A,"remote:new",B,C,D,F,E],"automatic insertion respects newly saved anchors");
 t.reset([A,B,C,D,E,F],{[A]:0,[B]:1,[F]:5});t.move(F,-10);eq(t.ids(),[F,A,B,C,D,E],"double up clamps at real top");t.move(F,10);eq(t.ids(),[A,B,C,D,E,F],"double down clamps bottom");
 t.reset([A,B,C,D],{[A]:0,[B]:1});t.move(D,-1);eq(t.dirty(),[true,false],"free/free move leaves pins unchanged");
 t.reset([A,P,B,C],{[B]:2});t.move(P,1);eq(t.ids(),[A,B,P,C],"private row can cross pinned");eq(t.dirty(),[false,true],"private crossing shifts visible anchor without public order change");t.saveAnchors();eq(t.pins(),{[B]:1},"private-only anchor save");ok(!!t.stored().pins,"local pin persistence");
 t.reset([A],{[A]:0});ok(t.rows()[0].up.disabled&&t.rows()[0].down.disabled,"single row");t.move(A,10);eq(t.ids(),[A],"single row noop");
 return count;
};
console.log('PASS '+runTests(source)+' TEST480 assertions');
