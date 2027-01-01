/* ho_bien_hud.js — "HỐ BIẾN: 2D MẶT BẰNG ⇄ 3D TRỖI DẬY" cho khu Mặt bằng kho (index.html).
   Đọc bố cục + trạng thái từ chính svg.plan đang hiển thị (không sửa index.html), số box từ WAREHOUSE_DATA.slots (bản vẽ v5),
   dòng KK từ KHO_DATA.rows. Bấm cụm → dùng chính liên kết '#F1-1' của trang (logic lọc cũ). Tắt 🛰️ HUD → về mặt bằng 2D cũ y nguyên. */
(function(){
var NS='http://www.w3.org/2000/svg',ON=false,P=1,raf=0,SEL='',BOX={},NKK={},TIERS=7,MAXB=1,ready=false,RM=window.matchMedia&&matchMedia('(prefers-reduced-motion:reduce)').matches;
function el(n,a,p){var e=document.createElementNS(NS,n);for(var k in a)e.setAttribute(k,a[k]);if(p)p.appendChild(e);return e}
function f(n){return Math.round(n*10)/10}
function loadBox(cb){if(window.WAREHOUSE_DATA){cb();return}var s=document.createElement('script');s.src='kho_box_v5.js';s.onload=cb;s.onerror=function(){cb()};document.head.appendChild(s)}
function prep(){var W=window.WAREHOUSE_DATA||{};BOX={};(W.slots||[]).forEach(function(s){BOX[s.rack]=(BOX[s.rack]||0)+s.cells});
 MAXB=1;for(var k in BOX)MAXB=Math.max(MAXB,BOX[k]);TIERS=(W.rack&&W.rack.tiers)||7;
 NKK={};((window.KHO_DATA&&KHO_DATA.rows)||[]).forEach(function(r){var p=(r.vt||'').split('.');if(p.length>=2){var c=p[0]+'.'+p[1];NKK[c]=(NKK[c]||0)+1}});ready=true}
/* phép chiếu iso */
var K=.85,C=.866,OX=300,OY=215;
function pj(x,y,z){return[OX+(x-y)*C*K,OY+(x+y)*.5*K-z]}
function poly(pts,a,p){return el('polygon',{points:pts.map(function(q){return f(q[0])+','+f(q[1])}).join(' ')},p)&&0}
function cl(code){return code}
function read(plan){var out=[];[].forEach.call(plan.querySelectorAll('a[href^="#"]'),function(a){var r=a.querySelector('rect.pl');if(!r)return;
 var code=decodeURIComponent(a.getAttribute('href').slice(1)).replace(/-/g,'.'),c=r.getAttribute('class')||'';
 out.push({code:code,href:a.getAttribute('href'),x:+r.getAttribute('x'),y:+r.getAttribute('y'),w:+r.getAttribute('width'),h:+r.getAttribute('height'),hl:/\bhl\b/.test(c),cap:(c.match(/\b(cg|cy|cr|cx)\b/)||[])[1]||'',dim:a.style.opacity&&+a.style.opacity<1})});return out}
function build(host,cells){
 var W=1000,H=780,svg=el('svg',{viewBox:'0 0 '+W+' '+H,role:'img','aria-label':'Mặt bằng kho 3D trỗi dậy'});
 var d=el('defs',{},svg),mk=function(id,c1,c2){var g=el('linearGradient',{id:id,x1:0,y1:0,x2:0,y2:1},d);el('stop',{offset:0,'stop-color':c1,'stop-opacity':.55},g);el('stop',{offset:1,'stop-color':c2,'stop-opacity':.2},g)};
 mk('hbG','#ffe08a','#b45309');mk('hbC','#bff6ff','#0369a1');mk('hbR','#ffb4a0','#7f1d1d');
 var gl=el('filter',{id:'hbF',x:'-30%',y:'-30%',width:'160%',height:'160%'},d);el('feGaussianBlur',{stdDeviation:'3'},gl);
 /* lưới nền */
 var gd=el('g',{stroke:'#00e5ff','stroke-opacity':'.1'},svg),i;
 for(i=0;i<=940;i+=94){var a=pj(i,10,0),b=pj(i,380,0);el('line',{x1:f(a[0]),y1:f(a[1]),x2:f(b[0]),y2:f(b[1])},gd)}
 for(i=10;i<=380;i+=46){var a2=pj(0,i,0),b2=pj(940,i,0);el('line',{x1:f(a2[0]),y1:f(a2[1]),x2:f(b2[0]),y2:f(b2[1])},gd)}
 var ord=cells.slice().sort(function(a,b){return (a.x+a.w/2+a.y+a.h/2)-(b.x+b.w/2+b.y+b.h/2)});
 var selTop=null,shelf=el('g',{},svg);
 ord.forEach(function(c){
  var b=BOX[c.code]||0,has=(NKK[c.code]||0)>0,sel=SEL===c.code,m=8,x0=c.x+m,y0=c.y+m,x1=c.x+c.w-m,y1=c.y+c.h-m;
  var Hh=b?(26+120*Math.sqrt(b/MAXB)):10,h=Hh*P+1.5;
  var col=c.hl||sel?'G':(has?(c.cap==='cr'||c.cap==='cx'?'R':'G'):'C'),edge=col==='G'?'#ffd54f':(col==='R'?'#ff8a70':'#7fe9ff'),g=el('g',{'class':'hbk',tabindex:0,role:'link','aria-label':c.code+(b?' · '+b+' box':''),'data-c':c.code,opacity:c.dim?.3:1},shelf);
  var A=pj(x0,y0,0),B=pj(x1,y0,0),Cc=pj(x1,y1,0),D=pj(x0,y1,0),At=pj(x0,y0,h),Bt=pj(x1,y0,h),Ct=pj(x1,y1,h),Dt=pj(x0,y1,h);
  function P4(q,fill,so,sw){el('polygon',{points:q.map(function(p){return f(p[0])+','+f(p[1])}).join(' '),fill:fill,'fill-opacity':so||1,stroke:edge,'stroke-width':sw||1,'stroke-opacity':.9},g)}
  /* chân 2D (khung hologram) */
  P4([A,B,Cc,D],'none',1,1.2);
  if(P>.02){P4([D,Cc,Ct,Dt],'url(#hb'+col+')',1,1.1);P4([Cc,B,Bt,Ct],'url(#hb'+col+')',.85,1.1);P4([At,Bt,Ct,Dt],edge,.16+(sel?.2:0),1.4);
   for(var t=1;t<TIERS;t++){var z=h*t/TIERS,l1=pj(x0,y1,z),l2=pj(x1,y1,z),l3=pj(x1,y0,z);el('polyline',{points:[l1,l2,l3].map(function(p){return f(p[0])+','+f(p[1])}).join(' '),fill:'none',stroke:edge,'stroke-opacity':.55,'stroke-width':.8},g)}
   [[D,Dt],[Cc,Ct],[B,Bt]].forEach(function(e){el('line',{x1:f(e[0][0]),y1:f(e[0][1]),x2:f(e[1][0]),y2:f(e[1][1]),stroke:edge,'stroke-width':1.8,filter:col==='G'?'url(#hbF)':'none','stroke-opacity':.9},g)});
   if(b&&P>.9&&(col==='G')){var tc=pj((x0+x1)/2,(y0+y1)/2,h);for(var q=-1;q<=1;q++){el('line',{x1:f(tc[0]+q*9),y1:f(tc[1]-4),x2:f(tc[0]+q*9),y2:f(tc[1]-30-(q?0:10)),stroke:'#ffe9a6','stroke-width':1.4,'stroke-dasharray':'4 8','class':'hbr'},g)}}}
  var lp=pj((x0+x1)/2,y1,0),tx=el('text',{x:f(lp[0]),y:f(lp[1]+13),'text-anchor':'middle','font-size':sel?21:17,'class':'hbl','font-weight':700,fill:col==='C'?'#bff6ff':'#ffe9a6',stroke:'#050814','stroke-width':3,'paint-order':'stroke'},g);tx.textContent=c.code;
  if(sel)selTop=pj((x0+x1)/2,(y0+y1)/2,h);
  c._top=pj((x0+x1)/2,(y0+y1)/2,h)});
 /* callout + leader line */
 if(SEL&&selTop){var cc=cells.filter(function(c){return c.code===SEL})[0],b=BOX[SEL]||0,n=NKK[SEL]||0,left=selTop[0]>W/2,bx=left?16:W-316,by=20,
  cg=el('g',{'class':'hbcall'},svg),pts=[[selTop[0],selTop[1]-4],[selTop[0],by+44],[left?bx+300:bx,by+44]];
  el('polyline',{points:pts.map(function(p){return f(p[0])+','+f(p[1])}).join(' '),fill:'none',stroke:'#ffd54f','stroke-width':1.6},cg);el('circle',{cx:f(selTop[0]),cy:f(selTop[1]-4),r:3.5,fill:'#fff'},cg);
  el('polygon',{points:[[bx,by],[bx+288,by],[bx+300,by+12],[bx+300,by+90],[bx+12,by+90],[bx,by+78]].map(function(p){return p.join(',')}).join(' '),fill:'#050b1c','fill-opacity':.94,stroke:'#ffd54f','stroke-width':1.5},cg);
  [[SEL+' · '+(b?b+' BOX':'CHƯA CÓ BẢN VẼ BOX'),24,'800',20,'#ffe9a6'],[n+' dòng KK · '+TIERS+' tầng kệ',46,'400',15,'#bff6ff'],[b?'Bản vẽ v5 · chiều cao ∝ số box':'Ô đang chờ bản vẽ',65,'400',13,'#9fb3d9'],['Bấm lần nữa để mở cụm →',83,'700',13,'#7fe9ff']].forEach(function(t){var e=el('text',{x:bx+12,y:by+t[1],'font-size':t[3],'font-weight':t[2],fill:t[4]},cg);e.textContent=t[0]})}
 /* trục XYZ */
 var o=[60,H-60],ax=el('g',{stroke:'#7fe9ff','stroke-width':1.6,fill:'#7fe9ff','font-size':16},svg);
 [['X',[o[0]+52,o[1]+28]],['Y',[o[0]-52,o[1]+28]],['Z',[o[0],o[1]-60]]].forEach(function(a){el('line',{x1:o[0],y1:o[1],x2:a[1][0],y2:a[1][1]},ax);var t=el('text',{x:a[1][0]+(a[0]==='Y'?-12:6),y:a[1][1]+(a[0]==='Z'?-4:4),stroke:'none'},ax);t.textContent=a[0]});
 return svg}
function mount(plan){
 var card=plan.parentNode,nb=window.KHO_DATA?KHO_DATA.rows.length:0,tb=(window.WAREHOUSE_DATA||{}).totalBoxes||0;
 var bar=document.createElement('div');bar.className='hb-bar';bar.innerHTML='<button type="button" id="hbT">⚡ 2D ⇄ 3D Trỗi dậy</button><small>Kệ 3D dựng từ bản vẽ v5: cao ∝ số box thật</small>';
 var hb=document.createElement('div');hb.className='hb3';
 hb.innerHTML='<div class="hbn"></div><div class="hbc"></div><div class="hbt">HỆ THỐNG KHO VŨ TRỤ · '+nb+' DÒNG KK · '+tb+' BOX</div><div class="hbh">✨ HỐ BIẾN: 2D MẶT BẰNG ⇄ 3D TRỖI DẬY</div><div class="hbs"></div><div class="hbi"></div><div class="hbq"><a href="mandala_kho.html">🕸️ Mandala</a><a href="kho_3D_three.html">🧊 Kho 3D</a><a href="tim_duong.html">🧭 Tìm &amp; chỉ đường</a><a href="tram_chi_huy.html">🏛️ Trạm chỉ huy</a></div>';
 card.insertBefore(bar,plan);plan.parentNode.insertBefore(hb,plan.nextSibling);
 var btn=bar.querySelector('#hbT'),stage=hb.querySelector('.hbs'),cells=read(plan);
 function paint(){stage.innerHTML='';stage.appendChild(build(stage,cells));var ie=hb.querySelector('.hbi');if(ie){var b=BOX[SEL]||0;ie.textContent=SEL?(SEL+' · '+(b?b+' BOX':'chưa có bản vẽ box')+' · '+(NKK[SEL]||0)+' dòng KK · '+TIERS+' tầng kệ — bấm lần nữa để mở cụm'):'Bấm một kệ để xem số box, dòng KK và tầng kệ'}}
 function show(on,anim){ON=on;btn.classList.toggle('on',on);try{localStorage.setItem('kho_hobien',on?'1':'0')}catch(e){}
  if(on){plan.style.display='none';hb.classList.add('on');var from=anim&&!RM?0:1,t0=0;P=from;paint();if(from<1){cancelAnimationFrame(raf);raf=requestAnimationFrame(function st(t){if(!t0)t0=t;var u=Math.min(1,(t-t0)/1100);P=1-Math.pow(1-u,3);paint();if(u<1)raf=requestAnimationFrame(st)})}}
  else{cancelAnimationFrame(raf);if(anim&&!RM&&hb.classList.contains('on')){var t1=0,p0=P;raf=requestAnimationFrame(function st2(t){if(!t1)t1=t;var u=Math.min(1,(t-t1)/700);P=p0*(1-u);paint();if(u<1)raf=requestAnimationFrame(st2);else{hb.classList.remove('on');plan.style.display='';}})}else{hb.classList.remove('on');plan.style.display=''}}}
 btn.onclick=function(){show(!ON,true)};
 stage.addEventListener('click',function(e){var g=e.target.closest('.hbk');if(!g)return;var c=g.getAttribute('data-c');
  if(SEL===c){var a=cells.filter(function(x){return x.code===c})[0];if(a)location.hash=a.href;return}SEL=c;paint()});
 stage.addEventListener('keydown',function(e){if(e.key!=='Enter')return;var g=e.target.closest('.hbk');if(g)g.dispatchEvent(new MouseEvent('click',{bubbles:true}))});
 /* khi HUD tắt: hiện lại 2D; bật lại: theo trạng thái */
 new MutationObserver(function(){var h=document.body.classList.contains('hud');if(!h){plan.style.display=''}else if(ON){plan.style.display='none'}}).observe(document.body,{attributes:true,attributeFilter:['class']});
 var st='0';try{st=localStorage.getItem('kho_hobien')||'0'}catch(e){}
 if(ON||st==='1'){if(document.body.classList.contains('hud'))show(true,!ON&&false);else ON=st==='1'}
 if(!document.body.classList.contains('hud'))plan.style.display=''}
var busy=false;
function scan(){if(busy)return;busy=true;var pl=document.querySelector('svg.plan');
 if(pl&&!pl.getAttribute('data-hb')&&document.getElementById('bar')!==undefined&&window.KHO_DATA){pl.setAttribute('data-hb','1');loadBox(function(){if(!ready)prep();mount(pl)})}busy=false}
new MutationObserver(function(){requestAnimationFrame(scan)}).observe(document.body,{childList:true,subtree:true});
scan();
})();
