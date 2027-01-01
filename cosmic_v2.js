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
var sc=el('radialGradient',{id:'cxSc',cx:'50%',cy:'50%',r:'50%'},d);
[['0','#fff',.5],['.45','#bff6ff',.16],['1','#7fe9ff',0]].forEach(function(o){el('stop',{offset:o[0],'stop-color':o[1],'stop-opacity':o[2]},sc)});
var cs=el('linearGradient',{id:'cxCs',x1:'0',y1:'0',x2:'1',y2:'1'},d);
[['0','#fff',0],['.6','#ffe08a',0],['1','#ffe08a',.75]].forEach(function(o){el('stop',{offset:o[0],'stop-color':o[1],'stop-opacity':o[2]},cs)});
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
   el('circle',{'class':'cxg cxglow',cx:cx,cy:cy,r:r+34,fill:'url(#cxCt)','pointer-events':'none'},g);
   var h=el('circle',{'class':'cxg cxglow',cx:cx,cy:cy,r:r+16,fill:'url(#cxCt)','pointer-events':'none'},g);
   el('circle',{'class':'cxg',cx:cx,cy:cy,r:r+5,fill:'none',stroke:'#fff3c4','stroke-opacity':'.8','stroke-width':'1.6','pointer-events':'none'},g);
   for(var q=0;q<8;q++){var an=(q*45+22.5)*Math.PI/180;el('line',{'class':'cxg',x1:f(cx+(r+4)*Math.cos(an)),y1:f(cy+(r+4)*Math.sin(an)),x2:f(cx+(r+46)*Math.cos(an)),y2:f(cy+(r+46)*Math.sin(an)),stroke:'#ffe9a6','stroke-opacity':'.55','stroke-width':'1.2','pointer-events':'none'},g)}
   el('circle',{'class':'cxg',cx:cx,cy:cy,r:r,fill:'url(#cxCo)','pointer-events':'none'},g);
   el('circle',{'class':'cxg',cx:cx,cy:cy,r:r,fill:'url(#cxGl)','pointer-events':'none'},g);
  }else{
   g.style.animationDelay='-'+(i*0.7).toFixed(1)+'s';
   el('circle',{'class':'cxg',cx:cx,cy:cy,r:r,fill:'url(#cxGl)',stroke:'#fff','stroke-opacity':'.55','stroke-width':'1.2','pointer-events':'none'},g);
   el('circle',{'class':'cxg',cx:cx,cy:cy,r:r-5,fill:'url(#cxSc)','pointer-events':'none'},g);
   el('circle',{'class':'cxg',cx:cx,cy:cy,r:r-1.5,fill:'none',stroke:c.getAttribute('stroke'),'stroke-opacity':'.55','stroke-width':'2.2','pointer-events':'none'},g);
   el('path',{'class':'cxg',d:'M'+f(cx+r*.62)+' '+f(cy+r*.5)+' A'+f(r*.8)+' '+f(r*.8)+' 0 0 1 '+f(cx-r*.3)+' '+f(cy+r*.76),fill:'none',stroke:'url(#cxCs)','stroke-width':'2.4','stroke-linecap':'round','pointer-events':'none'},g);
   el('circle',{'class':'cxg',cx:f(cx+r*.42),cy:f(cy-r*.55),r:'1.6',fill:'#fff','pointer-events':'none'},g);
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
 [[92,300,22,9],[705,560,30,11],[70,520,14,7],[735,300,16,8],[650,700,12,6],[60,640,32,10],[742,170,20,9],[380,772,14,6],[120,130,18,8]].forEach(function(b,i){
  var q=el('g',{},g);el('circle',{cx:b[0],cy:b[1],r:b[2],fill:'url(#cxGl)',stroke:'#fff','stroke-opacity':'.55','stroke-width':'1.4'},q);el('circle',{cx:b[0],cy:b[1],r:b[2]-3,fill:'url(#cxSc)'},q);el('circle',{cx:b[0]+b[2]*.4,cy:b[1]-b[2]*.55,r:'1.8',fill:'#fff'},q);
  el('ellipse',{cx:b[0]-b[2]*.3,cy:b[1]-b[2]*.5,rx:b[2]*.35,ry:b[2]*.17,fill:'#fff','fill-opacity':'.5'},q);
  if(!RM){var a=el('animateTransform',{attributeName:'transform',type:'translate',values:'0 0;'+(i%2?8:-8)+' -'+b[3]+';0 0',dur:(6+i*1.3)+'s',repeatCount:'indefinite'},q)}})}
function ready(){planets();var o=document.getElementById('cxd');if(o&&RM&&o.pauseAnimations)o.pauseAnimations()}
setTimeout(ready,400);setTimeout(ready,1500);

/* bụi tinh vân động: canvas nhẹ phía sau Mandala */
var cv=document.createElement('canvas');cv.id='cxdust';cv.setAttribute('aria-hidden','true');mand.insertBefore(cv,mand.firstChild);
var cs2=document.createElement('style');cs2.textContent='#mand>#cxdust{display:none}body.hud.hud-mand #mand>#cxdust{position:absolute;left:0;top:0;width:100%;height:100%;pointer-events:none;z-index:0}body.hud.hud-mand.cx-on #mand>#cxdust{display:block}';document.head.appendChild(cs2);
var cx=cv.getContext('2d'),P=[],run=false,mob=window.innerWidth<640;
function cvsize(){var dpr=Math.min(window.devicePixelRatio||1,2);cv.width=Math.max(1,mand.clientWidth*dpr);cv.height=Math.max(1,mand.clientHeight*dpr);cx.setTransform(dpr,0,0,dpr,0,0)}
function seed(){P=[];var n=mob?22:56,i;for(i=0;i<n;i++)P.push({x:Math.random(),y:Math.random(),r:.6+Math.random()*1.6,vx:(Math.random()-.5)*.00012,vy:(Math.random()-.5)*.00012,ph:Math.random()*6.28,sp:.6+Math.random()*1.6,c:Math.random()<.5?'255,255,255':(Math.random()<.5?'127,233,255':'255,213,79'),big:Math.random()<.12})}
function frame(t){var w=mand.clientWidth,h=mand.clientHeight;cx.clearRect(0,0,w,h);cx.globalCompositeOperation='lighter';
 for(var i=0;i<P.length;i++){var p=P[i];if(run){p.x=(p.x+p.vx*16+1)%1;p.y=(p.y+p.vy*16+1)%1}
  var a=.35+.65*(.5+.5*Math.sin(p.ph+t/1000*p.sp)),X=p.x*w,Y=p.y*h,r=p.r*(p.big?1.8:1);
  cx.fillStyle='rgba('+p.c+','+a.toFixed(2)+')';cx.shadowColor='rgba('+p.c+',1)';cx.shadowBlur=p.big?10:5;cx.beginPath();cx.arc(X,Y,r,0,6.283);cx.fill();
  if(p.big){cx.shadowBlur=0;cx.strokeStyle='rgba('+p.c+','+(a*.6).toFixed(2)+')';cx.lineWidth=.8;cx.beginPath();cx.moveTo(X-r*4,Y);cx.lineTo(X+r*4,Y);cx.moveTo(X,Y-r*4);cx.lineTo(X,Y+r*4);cx.stroke()}}
 cx.shadowBlur=0}
function loop(t){if(!run)return;frame(t);requestAnimationFrame(loop)}
function dsync(){var b=document.body,on=b.classList.contains('hud')&&b.classList.contains('cx-on')&&b.classList.contains('hud-mand');
 var anim=on&&!RM&&!b.classList.contains('no-spin')&&!b.classList.contains('no-anim')&&!document.hidden;
 if(on){cvsize();if(!P.length)seed()}
 if(anim&&!run){run=true;requestAnimationFrame(loop)}else if(!anim){run=false;if(on)frame(0)}}
new MutationObserver(dsync).observe(document.body,{attributes:true,attributeFilter:['class']});
window.addEventListener('resize',function(){mob=window.innerWidth<640;dsync()});document.addEventListener('visibilitychange',dsync);setTimeout(dsync,500);
/* công tắc Xoay / Tắt hiệu ứng → dừng hành tinh */
function sync(){var o=document.getElementById('cxd');if(!o||!o.pauseAnimations)return;
 if(RM||document.body.classList.contains('no-spin')||document.body.classList.contains('no-anim'))o.pauseAnimations();else o.unpauseAnimations()}
new MutationObserver(sync).observe(document.body,{attributes:true,attributeFilter:['class']});setTimeout(sync,700);
})();
