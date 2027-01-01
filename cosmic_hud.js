/* cosmic_hud.js — lớp trang trí Cosmic HUD cho Mandala (hoa sen vàng kim + cyan, vòng chia độ, đường dẫn gập khúc).
   Chỉ VẼ THÊM phía sau #sv; không sửa drawMand/upd/MANDALA_API. Số liệu lấy từ MANDALA_API + KHO_DATA. Công tắc: nút ✨ Hoa sen (kho_cosmic_deco). */
(function(){
var mand=document.getElementById('mand'),sv=document.getElementById('sv'),mf=document.getElementById('mf');
if(!mand||!sv||!mf||!window.MANDALA_API)return;
var NS='http://www.w3.org/2000/svg',on=true;
try{on=localStorage.getItem('kho_cosmic_deco')!=='0'}catch(e){}
var css=document.createElement('style');css.textContent=
'#mand>#cxd{display:none}body.hud.hud-mand #mand>#cxd{position:absolute;pointer-events:none;z-index:0}'+
'body.hud.hud-mand.cx-on #mand>#cxd{display:block}'+
'#cxd .cx-pet{transform-origin:400px 400px;animation:cxr 120s linear infinite}#cxd .cx-pet2{transform-origin:400px 400px;animation:cxr 160s linear infinite reverse}'+
'@keyframes cxr{to{transform:rotate(360deg)}}body.no-spin #cxd .cx-pet,body.no-spin #cxd .cx-pet2{animation:none}'+
'@media(prefers-reduced-motion:reduce){#cxd .cx-pet,#cxd .cx-pet2{animation:none}}';
document.head.appendChild(css);
function el(n,a,p){var e=document.createElementNS(NS,n);for(var k in a)e.setAttribute(k,a[k]);if(p)p.appendChild(e);return e}
function pol(r,d){var a=(d-90)*Math.PI/180;return[400+r*Math.cos(a),400+r*Math.sin(a)]}
function f(n){return n.toFixed(1)}
var svg=el('svg',{id:'cxd',viewBox:'0 0 800 800','aria-hidden':'true'});
var d=el('defs',{},svg);
var gl=el('filter',{id:'cxg',x:'-20%',y:'-20%',width:'140%',height:'140%'},d);el('feGaussianBlur',{stdDeviation:'3'},gl);
var gg=el('radialGradient',{id:'cxf',cx:'50%',cy:'50%',r:'50%'},d);el('stop',{offset:'0','stop-color':'#facc15','stop-opacity':'.12'},gg);el('stop',{offset:'.7','stop-color':'#f5b301','stop-opacity':'.4'},gg);el('stop',{offset:'1','stop-color':'#d97706','stop-opacity':'.6'},gg);
var gc=el('radialGradient',{id:'cxc',cx:'50%',cy:'50%',r:'50%'},d);el('stop',{offset:'0','stop-color':'#00e5ff','stop-opacity':'.08'},gc);el('stop',{offset:'1','stop-color':'#0284c7','stop-opacity':'.45'},gc);
/* hoa sen: 12 cánh vàng (r 110→250) + 12 cánh cyan lệch 15° (r 100→190) */
function petals(parent,n,r0,r1,w,off,col,cls){var g=el('g',{'class':cls},parent);
 for(var k=0;k<n;k++){var a=k*360/n+off,b=pol(r0,a),t=pol(r1,a),l=pol((r0+r1)/2,a-w),r=pol((r0+r1)/2,a+w);
  var path='M'+f(b[0])+' '+f(b[1])+' Q'+f(l[0])+' '+f(l[1])+' '+f(t[0])+' '+f(t[1])+' Q'+f(r[0])+' '+f(r[1])+' '+f(b[0])+' '+f(b[1])+'Z';
  el('path',{d:path,fill:col==='#00e5ff'?'url(#cxc)':'url(#cxf)',stroke:col,'stroke-width':'1.6','stroke-opacity':'.75',filter:'url(#cxg)'},g);
  el('path',{d:path,fill:'none',stroke:col,'stroke-width':'1','stroke-opacity':'.9'},g)}
 return g}
petals(svg,12,110,252,16,0,'#ffd54f','cx-pet');
petals(svg,12,96,196,12,15,'#00e5ff','cx-pet2');
petals(svg,8,98,160,14,22,'#facc15','cx-pet');
petals(svg,6,92,128,12,0,'#fde68a','cx-pet2');
/* vòng chia độ 0°–330° */
var ring=el('g',{},svg);
el('circle',{cx:400,cy:400,r:384,fill:'none',stroke:'#ffd54f','stroke-opacity':'.45'},ring);
el('circle',{cx:400,cy:400,r:352,fill:'none',stroke:'#00e5ff','stroke-opacity':'.25','stroke-dasharray':'2 6'},ring);
for(var k=0;k<72;k++){var big=k%6===0,a=pol(384,k*5),b=pol(big?366:375,k*5);el('line',{x1:f(a[0]),y1:f(a[1]),x2:f(b[0]),y2:f(b[1]),stroke:big?'#ffd54f':'#00e5ff','stroke-opacity':big?'.85':'.45'},ring)}
for(var k=0;k<12;k++){var q=pol(396,k*30);var tx=el('text',{x:f(q[0]),y:f(q[1]+4),'text-anchor':'middle','font-size':'11',fill:'#ffe08a','fill-opacity':'.85'},ring);tx.textContent=(k*30)+'°'}
var lead=el('g',{},svg);
mand.insertBefore(svg,sv);
function place(){svg.style.left=sv.offsetLeft+'px';svg.style.top=sv.offsetTop+'px';svg.style.width=sv.clientWidth+'px';svg.style.height=sv.clientHeight+'px'}
/* đường dẫn gập khúc: nút dãy → vòng ngoài → đi theo cung → ô chú thích (trên hoặc dưới) */
function info(id){var A=window.MANDALA_API,rows=A.rows(),n=0;
 if(!id)return{t:'TOÀN KHO · '+((window.WAREHOUSE_DATA||{}).totalBoxes||0)+' box · '+rows.length+' dòng KK'};
 rows.forEach(function(r){var c=A.cumOf(r.vt);if(c&&A.aisleOf(c)===id)n++});
 var bx=0;((window.WAREHOUSE_DATA||{}).slots||[]).forEach(function(s){if(String(s.rack).split('.')[0]===id)bx+=s.cells});
 return{t:id+' · '+bx+' box · '+n+' dòng KK'}}
function drawLead(){while(lead.firstChild)lead.removeChild(lead.firstChild);
 var m=/F(\d+)/.exec(mf.textContent),id=m?'F'+m[1]:'',I=info(id),top=true,deg=0;
 if(id){deg=((+m[1])-1)*30;top=Math.cos(deg*Math.PI/180)>=-0.01&&!(deg===180)}
 var tgt=top?0:180,s=pol(334,deg),o=pol(358,deg),pts='M'+f(s[0])+' '+f(s[1])+' L'+f(o[0])+' '+f(o[1]);
 if(id&&deg!==tgt){var step=(tgt-deg),dir=Math.abs(step)>180?(step>0?-1:1):(step>0?1:-1),cur=deg;
  while(cur!==tgt&&Math.abs(((tgt-cur)%360+360)%360)>0.1){cur=(cur+dir*5+360)%360;var q=pol(358,cur);pts+=' L'+f(q[0])+' '+f(q[1]);if(Math.abs(cur-tgt)<0.1||Math.abs(Math.abs(cur-tgt)-360)<0.1)break}}
 var ey=top?358:442;pts+=' L400 '+(top?'40':'760');
 el('path',{d:pts,fill:'none',stroke:'#ffd54f','stroke-width':'1.6','stroke-dasharray':'5 4','stroke-opacity':'.9'},lead);
 var w=Math.max(250,I.t.length*8.2),y=top?14:762;
 el('rect',{x:f(400-w/2),y:y,width:f(w),height:26,fill:'#050b1c','fill-opacity':'.92',stroke:'#ffd54f','stroke-width':'1.4'},lead);
 var t=el('text',{x:400,y:y+18,'text-anchor':'middle','font-size':'14','font-weight':'700',fill:'#ffe9a6'},lead);t.textContent=I.t}
/* nút bật/tắt */
var sp=document.getElementById('bSpin'),btn=document.createElement('button');btn.type='button';btn.className='btn';btn.id='bCx';
function apply(){document.body.classList.toggle('cx-on',on);btn.textContent='✨ Hoa sen: '+(on?'BẬT':'TẮT');btn.classList.toggle('on',on);if(on){place();drawLead()}try{localStorage.setItem('kho_cosmic_deco',on?'1':'0')}catch(e){}}
btn.onclick=function(){on=!on;apply()};
if(sp&&sp.parentNode)sp.parentNode.insertBefore(btn,sp.nextSibling);
new MutationObserver(function(){if(on){place();drawLead()}}).observe(mf,{childList:true,characterData:true,subtree:true});
window.addEventListener('resize',function(){if(on)place()});
apply();
setTimeout(function(){if(on){place();drawLead()}},600);
})();
