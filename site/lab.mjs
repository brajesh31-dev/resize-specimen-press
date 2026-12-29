import {clampSize,expected,Editor,plates,initial} from './model.mjs';
const $=id=>document.getElementById(id),viewport=$('viewport'),stage=$('stage'),editor=new Editor();
let last='',observations=0,plate='register';
const source={register:'./art/register.svg',fold:'./art/fold.svg'};
function cap(){return Math.min(480,stage.clientWidth)}
function size(){let r=viewport.getBoundingClientRect();return {width:Math.round(r.width),height:Math.round(r.height)}}
function refresh(force=false){let s=size(),key=s.width+'x'+s.height,cw=viewport.clientWidth,ch=viewport.clientHeight,sw=viewport.scrollWidth,sh=viewport.scrollHeight,exp=expected(cw,ch);
 $('width').max=String(cap());if(force||key!==last){$('width').value=String(s.width);$('height').value=String(s.height);last=key}
 $('observed').textContent=s.width+' × '+s.height;$('client').textContent=cw+' × '+ch;$('scroll').textContent=sw+' × '+sh;$('overflow').textContent=(sw-cw)+' × '+(sh-ch);$('expected').textContent=exp.overflowX+' × '+exp.overflowY;$('agreement').textContent=sw===exp.scrollWidth&&sh===exp.scrollHeight?'Matches model':'Different from model';$('aspect').textContent=(s.width/s.height).toFixed(3);$('cap').textContent=String(cap());$('observer').textContent=String(observations);
}
function setSize(w,h){let s=clampSize(w,h,cap());viewport.style.width=s.width+'px';viewport.style.height=s.height+'px';refresh(true)}
function choose(name){if(!Object.hasOwn(plates,name))throw Error('Unknown plate');plate=name;$('plate-select').value=name;$('plate').src=source[name];$('plate').alt=name==='register'?'Original ruled register plate':'Original folded-print plate';$('draft-plate').textContent=plates[name];refresh();}
function applied(){let s=editor.current;$('applied').textContent=s.width+' × '+s.height+' / '+plates[s.plate];$('history').textContent=String(editor.history.length);$('undo').disabled=!editor.history.length}
function restore(){let s=editor.current;choose(s.plate);setSize(s.width,s.height);}
$('preview').addEventListener('click',()=>{try{setSize($('width').valueAsNumber,$('height').valueAsNumber);$('status').textContent='Keyboard preview resized.'}catch(err){$('status').textContent=err.message}});
$('plate-select').addEventListener('change',()=>{choose($('plate-select').value);$('status').textContent='Draft plate changed.'});
$('apply').addEventListener('click',()=>{let s=size(),changed=editor.apply(s.width,s.height,plate);applied();$('status').textContent=changed?'Measured draft committed.':'Proof unchanged.';});
$('restore').addEventListener('click',()=>{restore();$('status').textContent='Applied proof restored to current stage limits.'});
$('undo').addEventListener('click',()=>{if(editor.undo()){restore();applied();$('status').textContent='Previous proof restored.'}});
$('reset').addEventListener('click',()=>{editor.reset();restore();applied();$('status').textContent='Opening proof restored.'});
let observer=new ResizeObserver(()=>{observations++;refresh()});observer.observe(viewport,{box:'border-box'});observer.observe(stage,{box:'border-box'});$('plate').addEventListener('load',()=>refresh());
choose(initial.plate);setSize(initial.width,initial.height);applied();
