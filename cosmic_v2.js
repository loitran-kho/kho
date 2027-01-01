/* cosmic_v2.js — Cosmic HUD v2: quả cầu pha lê F1–F12 (trôi nhẹ), lõi Toàn kho phát sáng, hành tinh bay quanh, nhãn HUD.
   Chỉ THÊM phần tử trang trí (pointer-events:none) vào #sv sau mỗi lần vẽ; KHÔNG sửa drawMand/upd/MANDALA_API; bấm vẫn do mandala_kho.js xử lý.
   Hiện khi 🛰️ HUD bật + ✨ Hoa sen bật (body.cx-on). Tôn trọng công tắc Xoay (body.no-spin), ⏸ Tắt hiệu ứng (no-anim), prefers-reduced-motion. */
(function(){
var sv=document.getElementById('sv'),mand=document.getElementById('mand');
if(!sv||!mand)return;
var NS='http://www.w3.org/2000/svg',RM=window.matchMedia&&matchMedia('(prefers-reduced-motion:reduce)').matches;
function el(n,a,p){var e=document.createElementNS(NS,n);for(var k in a)e.setAttribute(k,a[k]);if(p)p.appendChild(e);return e}
function f(n){return n.toFixed(1)}
/* defs dùng chung (svg riêng, không display:none để gradient hoạt động) */
var defs=el('svg',{width:0,height:0,'aria-hidden':'true',style:'position:absolute'}),d=el('defs',{},defs);
var gl=el('radialGradient',{id:'cxGl',cx:'35%',cy:'28%',r:'75%'},d);
[['0','#fff',.55],['.18','#cfefff',.22],['.6','#7fe9ff',.06],['1','#ffffff',.28]].forEach(function(o){el('stop',{offset:o[0],'stop-color':o[1],'stop-opacity':o[2]},gl)});
var ct=el('radialGradient',{id:'cxCt',cx:'50%',cy:'50%',r:'50%'},d);
[['0','#ffd54f',0],['.72','#ffd54f',0],['.9','#ffd54f',.5],['1','#fff3c4',.9]].forEach(function(o){el('stop',{offset:o[0],'stop-color':o[1],'stop-opacity':o[2]},ct)});
var co=el('radialGradient',{id:'cxCo',cx:'50%',cy:'50%',r:'50%'},d);
[['0','#fff3c4',.55],['.45','#ffd54f',.35],['1','#b45309',.1]].forEach(function(o){el('stop',{offset:o[0],'stop-color':o[1],'stop-opacity':o[2]},co)});
var pl=el('radialGradient',{id:'cxPl',cx:'35%',cy:'30%',r:'75%'},d);
[['0','#fff',.95],['.35','#ffe08a',.85],['1','#b45309',.9]].forEach(function(o){el('stop',{offset:o[0],'stop-color':o[1],'stop-opacity':o[2]},pl)});
var pc=el('radialGradient',{id:'cxPc',cx:'35%',cy:'30%',r:'75%'},d);
[['0','#fff',.95],['.35','#7fe9ff',.85],['1','#0369a1',.9]].forEach(function(o){el('stop',{offset:o[0],'stop-color':o[1],'stop-opacity':o[2]},pc)});
var bf=el('filter',{id:'cxBl',x:'-50%',y:'-50%',width:'200%',height:'200%'},d);el('feGaussianBlur',{stdDeviation:'6'},bf);
document.body.appendChild(defs);
var css=document.createElement('style');css.textContent=
'@keyframes cxfl{from{transform:translate(0,-3px)}to{transform:translate(0,4px)}}@keyframes cxpu{from{opacity:.55}to{opacity:1}}'+
'body.hud.hud-mand.cx-on #sv g.mn[data-a]:not([data-a=""]){animation:cxfl 5s ease-in-out infinite alternate}'+
'body.hud.hud-mand.cx-on #sv .cxglow{animation:cxpu 3.2s ease-in-out infinite alternate}'+
'body.no-spin #sv g.mn,body.no-anim #sv g.mn,body.no-spin #sv .cxglow,body.no-anim #sv .cxglow{animation:none!important}'+
'@media(prefers-reduced-motion:reduce){body #sv g.mn,body #sv .cxglow{animation:none!important}}'+
'body:not(.cx-on) #sv .cxg,body:not(.hud) #sv .cxg{display:none}';
document.head.appendChild(css);
/* hậu xử lý sau mỗi lần drawMand: thêm lớp kính/ánh sáng vào từng nút */
var busy=false;
function dress(){busy=true;
 var gs=sv.querySelectorAll('g.mn[data-a]'),i;
 for(i=0;i<gs.length;i++){var g=gs[i],a=g.getAttribute('data-a'),c=g.querySelector('circle');if(!c||g.querySelector('.cxg'))continue;
  var cx=+c.getAttribute('cx'),cy=+c.getAttribute('cy'),r=+c.getAttribute('r');
  if(a===''){ /* lõi Toàn kho: quầng vàng + viền sáng + bóng kính */
   var h=el('circle',{'class':'cxg cxglow',cx:cx,cy:cy,r:r+16,fill:'url(#cxCt)','pointer-events':'none'},g);
   el('circle',{'class':'cxg',cx:cx,cy:cy,r:r,fill:'url(#cxCo)','pointer-events':'none'},g);
   el('circle',{'class':'cxg',cx:cx,cy:cy,r:r,fill:'url(#cxGl)','pointer-events':'none'},g);
  }else{
   g.style.animationDelay='-'+(i*0.7).toFixed(1)+'s';
   el('circle',{'class':'cxg',cx:cx,cy:cy,r:r,fill:'url(#cxGl)',stroke:'#fff','stroke-opacity':'.55','stroke-width':'1.2','pointer-events':'none'},g);
   el('ellipse',{'class':'cxg',cx:f(cx-r*.3),cy:f(cy-r*.5),rx:f(r*.36),ry:f(r*.18),fill:'#fff','fill-opacity':'.55','pointer-events':'none',transform:'rotate(-25 '+f(cx-r*.3)+' '+f(cy-r*.5)+')'},g)}}
 if(!sv.querySelector('.cxhud')){ /* nhãn HUD tĩnh (không phải số liệu) */
  var t=el('g',{'class':'cxg cxhud','pointer-events':'none'},sv);
  [['SECTOR F1–F12',150,24,'start'],['ORBITAL SYNC · ACTIVE',650,24,'end'],['HUD-SYS // CYBER-LOTUS',150,786,'start']].forEach(function(o){var x=el('text',{x:o[1],y:o[2],'text-anchor':o[3],'font-size':'11',fill:'#7fe9ff','fill-opacity':'.8','font-family':'monospace','letter-spacing':'1'},t);x.textContent=o[0]})}
 busy=false}
new MutationObserver(function(){if(!busy)dress()}).observe(sv,{childList:true});
dress();
/* hành tinh bay quanh: vẽ trong lớp #cxd phía sau (chờ cosmic_hud.js tạo xong) */
function planets(){var o=document.getElementById('cxd');if(!o||o.querySelector('.cxpl'))return;
 var g=el('g',{'class':'cxpl'},o);
 function orbit(rx,ry,rot,col,dur,ph,rad,grad){
  var e=el('ellipse',{cx:400,cy:400,rx:rx,ry:ry,fill:'none',stroke:col,'stroke-opacity':'.35','stroke-width':'1.2',transform:'rotate('+rot+' 400 400)'},g);
  var path='M'+(400-rx)+' 400a'+rx+' '+ry+' 0 1 0 '+(2*rx)+' 0a'+rx+' '+ry+' 0 1 0 '+(-2*rx)+' 0';
  var gg=el('g',{transform:'rotate('+rot+' 400 400)'},g);
  el('circle',{r:rad*2.2,fill:col,'fill-opacity':'.35',filter:'url(#cxBl)'},gg).appendChild((function(){var m=el('animateMotion',{dur:dur+'s',repeatCount:'indefinite',path:path,begin:'-'+ph+'s'});return m})());
  var pn=el('circle',{r:rad,fill:grad,stroke:'#fff','stroke-opacity':'.6'},gg);pn.appendChild(el('animateMotion',{dur:dur+'s',repeatCount:'indefinite',path:path,begin:'-'+ph+'s'}))}
 orbit(372,150,-25,'#00e5ff',46,0,8,'url(#cxPc)');
 orbit(360,120,35,'#ffd54f',62,20,10,'url(#cxPl)');
 orbit(384,210,80,'#00e5ff',80,40,6,'url(#cxPc)');
 /* vài quả cầu pha lê trang trí trôi lơ lửng (chỉ trang trí) */
 [[92,300,22,9],[705,560,26,11],[70,520,12,7],[735,300,14,8],[650,730,10,6]].forEach(function(b,i){
  var q=el('g',{},g);el('circle',{cx:b[0],cy:b[1],r:b[2],fill:'url(#cxGl)',stroke:'#fff','stroke-opacity':'.5'},q);
  el('ellipse',{cx:b[0]-b[2]*.3,cy:b[1]-b[2]*.5,rx:b[2]*.35,ry:b[2]*.17,fill:'#fff','fill-opacity':'.5'},q);
  if(!RM){var a=el('animateTransform',{attributeName:'transform',type:'translate',values:'0 0;'+(i%2?8:-8)+' -'+b[3]+';0 0',dur:(6+i*1.3)+'s',repeatCount:'indefinite'},q)}})}
function ready(){planets();var o=document.getElementById('cxd');if(o&&RM&&o.pauseAnimations)o.pauseAnimations()}
setTimeout(ready,400);setTimeout(ready,1500);
/* công tắc Xoay / Tắt hiệu ứng → dừng hành tinh */
function sync(){var o=document.getElementById('cxd');if(!o||!o.pauseAnimations)return;
 if(RM||document.body.classList.contains('no-spin')||document.body.classList.contains('no-anim'))o.pauseAnimations();else o.unpauseAnimations()}
new MutationObserver(sync).observe(document.body,{attributes:true,attributeFilter:['class']});setTimeout(sync,700);
})();
