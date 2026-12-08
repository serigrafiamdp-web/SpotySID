// TEST476: original DialogManager methods against a minimal DOM/jQuery fixture.
// Run: node tests/test476-mos-toolbar.cjs
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const source = fs.readFileSync(path.join(__dirname,'../js/dialogManager.js'),'utf8');

function run(source, assert) {
  const nodes = new Map(), classes = new Set();
  function $(selector) {
    if (!nodes.has(selector)) {
      const node = {visible:false, styles:{}, h:300, w:540, 0:{scrollHeight:350},
        show(){this.visible=true;return this;},
        hide(){this.visible=false;return this;},
        css(k,v){this.styles[k]=v;return this;},
        height(v){if(v===undefined)return this.h;this.h=v;return this;},
        width(){return this.w;}};
      nodes.set(selector,node);
    }
    return nodes.get(selector);
  }
  const document={body:{classList:{toggle(k,v){if(v)classes.add(k);else classes.delete(k);}}}};
  const window={innerHeight:900,innerWidth:1440};
  const Manager=new Function('$','document','window',source+'\nreturn DialogManager;')($,document,window);
  const m=new Manager(), bg=$('#dialogBackground'), chooser=$('#chooseSidDialog');
  let count=0;
  function check(value,message){assert(value,message);count++;}
  m.showDialog('chooseSidDialog');
  check(chooser.visible,'initial MOS visible');
  check(classes.has('rico-choose-open'),'toolbar lifted synchronously at startup');
  check(bg.visible&&bg.styles['pointer-events']==='none','MOS backdrop does not intercept clicks');
  m.showDialog('chooseSidDialog');
  check(chooser.visible&&m.dialogShown==='chooseSidDialog','reopen MOS');
  for(const id of ['ricoDonateDialog','aboutDialog','aboutSIDDialog','ricoHelpDialog']){
    m.showDialog(id);
    check(!chooser.visible&&$('#'+id).visible&&m.dialogShown===id,'switch to '+id);
    check(!classes.has('rico-choose-open')&&bg.visible&&bg.styles['pointer-events']==='','normal modal layering '+id);
    m.hideDialog('chooseSidDialog');
    check($('#'+id).visible&&m.dialogShown===id&&bg.visible,'inactive hide preserves '+id);
    m.dialogMove={};m.dialogResize={};
    m.hideDialog();
    check(!$('#'+id).visible&&!bg.visible&&!m.dialogShown&&!m.dialogMove&&!m.dialogResize,'close '+id);
    m.showDialog('chooseSidDialog');
    check(chooser.visible&&classes.has('rico-choose-open')&&bg.styles['pointer-events']==='none','return to MOS '+id);
  }
  m.showDialog('aboutDialog');
  m.showDialog('chooseSidDialog');
  check(!$('#aboutDialog').visible&&chooser.visible,'modal to MOS closes prior dialog');
  m.hideDialog();
  check(!chooser.visible&&!bg.visible&&!classes.has('rico-choose-open'),'close MOS resets layer');
  m.hideDialog();
  check(!bg.visible&&!m.dialogShown,'redundant close safe');
  return count;
}
console.log('TEST476 PASS: '+run(source, assert)+' assertions');
