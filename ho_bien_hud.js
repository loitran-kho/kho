/* ho_bien_hud.js — "HỐ BIẾN: 2D MẶT BẰNG ⇄ 3D TRỖI DẬY" cho khu Mặt bằng kho (index.html). Canvas 2D thuần, không CDN.
   Bố cục + trạng thái đọc từ chính svg.plan; số box từ WAREHOUSE_DATA.slots (bản vẽ v5); dòng KK từ KHO_DATA.rows.
   Bấm kệ lần 1 = chọn (callout sát kệ), lần 2 = mở cụm bằng liên kết '#F1-1' cũ của trang. Tắt 🛰️ HUD → về mặt bằng 2D cũ y nguyên. */
(function(){
var ON=false,P=1,SEL='',BOX={},NKK={},TIERS=7,MAXB=1,ready=false,RM=window.matchMedia&&matchMedia('(prefers-reduced-motion:reduce)').matches;
var W=1000,H=780,K=.85,C=.866,OX=300,OY=215,CELLS=[],cv,cx,hb,plan,raf=0,riseT0=0,riseDir=0,riseFrom=1,parts=[],STARS=[],lastT=0,hit=[];
function loadBox(cb){if(window.WAREHOUSE_DATA){cb();return}var s=document.createElement('script');s.src='kho_box_v5.js';s.onload=cb;s.onerror=function(){cb()};document.head.appendChild(s)}
function prep(){var Wd=window.WAREHOUSE_DATA||{};BOX={};(Wd.slots||[]).forEach(function(s){BOX[s.rack]=(BOX[s.rack]||0)+s.cells});
 MAXB=1;for(var k in BOX)MAXB=Math.max(MAXB,BOX[k]);TIERS=(Wd.rack&&Wd.rack.tiers)||7;
 NKK={};((window.KHO_DATA&&KHO_DATA.rows)||[]).forEach(function(r){var p=(r.vt||'').split('.');if(p.length>=2){var c=p[0]+'.'+p[1];NKK[c]=(NKK[c]||0)+1}});
 var s=7;for(var i=0;i<70;i++){s=(s*9301+49297)%233280;var a=s/233280;s=(s*9301+49297)%233280;var b=s/233280;s=(s*9301+49297)%233280;STARS.push([a*W,b*H*.6,.5+s/233280*1.3,s%7])}
 ready=true}
function pj(x,y,z){return[OX+(x-y)*C*K,OY+(x+y)*.5*K-z]}
function read(pl){var out=[];[].forEach.call(pl.querySelectorAll('a[href^="#"]'),function(a){var r=a.querySelector('rect.pl');if(!r)return;
 var code=decodeURIComponent(a.getAttribute('href').slice(1)).replace(/-/g,'.'),c=r.getAttribute('class')||'';
 out.push({code:code,href:a.getAttribute('href'),x:+r.getAttribute('x'),y:+r.getAttribute('y'),w:+r.getAttribute('width'),h:+r.getAttribute('height'),hl:/\bhl\b/.test(c),cap:(c.match(/\b(cg|cy|cr|cx)\b/)||[])[1]||'',dim:!!(a.style.opacity&&+a.style.opacity<1)})});return out}
function anim(){return !RM&&!document.body.classList.contains('no-anim')&&!document.body.classList.contains('no-spin')&&!document.hidden}
function mob(){return window.innerWidth<=640}
/* ---- vẽ ---- */
function path(pts){cx.beginPath();cx.moveTo(pts[0][0],pts[0][1]);for(var i=1;i<pts.length;i++)cx.lineTo(pts[i][0],pts[i][1]);cx.closePath()}
function line(a,b){cx.beginPath();cx.moveTo(a[0],a[1]);cx.lineTo(b[0],b[1]);cx.stroke()}
function ringPlan(r,cxp,cyp,rot,from,to){cx.beginPath();for(var i=0;i<=72;i++){var a=rot+(from+(to-from)*i/72),q=pj(cxp+r*Math.cos(a),cyp+r*Math.sin(a),0);i?cx.lineTo(q[0],q[1]):cx.moveTo(q[0],q[1])}cx.stroke()}
function floor(t){var cxp=470,cyp=196,rot=anim()?t/1000*.05:0;
 cx.save();cx.lineWidth=1;
 /* lưới */
 cx.strokeStyle='rgba(0,229,255,.09)';for(var i=0;i<=940;i+=94)line(pj(i,0,0),pj(i,392,0));for(i=0;i<=392;i+=49)line(pj(0,i,0),pj(940,i,0));
 /* vòng ma pháp */
 [[300,'rgba(255,213,79,.5)',0],[400,'rgba(0,229,255,.35)',1],[500,'rgba(255,213,79,.4)',0],[580,'rgba(0,229,255,.3)',1]].forEach(function(o,i){cx.strokeStyle=o[1];cx.setLineDash(i%2?[6,8]:[]);ringPlan(o[0],cxp,cyp,rot*(i%2?-1:1),0,6.2832)});
 cx.setLineDash([]);
 cx.strokeStyle='rgba(255,213,79,.55)';cx.lineWidth=1.3;
 for(var k=0;k<2;k++){cx.beginPath();for(var v=0;v<=3;v++){var a=rot+k*Math.PI/3*1+v*2.0944+(k?Math.PI:0),q=pj(cxp+440*Math.cos(a),cyp+440*Math.sin(a),0);v?cx.lineTo(q[0],q[1]):cx.moveTo(q[0],q[1])}cx.stroke()}
 cx.strokeStyle='rgba(0,229,255,.45)';cx.beginPath();for(v=0;v<=4;v++){a=-rot+Math.PI/4+v*1.5708;q=pj(cxp+520*Math.cos(a),cyp+520*Math.sin(a),0);v?cx.lineTo(q[0],q[1]):cx.moveTo(q[0],q[1])}cx.stroke();
 /* vạch độ */
 for(i=0;i<72;i++){var an=rot+i*Math.PI/36,big=i%6===0,a1=pj(cxp+580*Math.cos(an),cyp+580*Math.sin(an),0),a2=pj(cxp+(big?548:564)*Math.cos(an),cyp+(big?548:564)*Math.sin(an),0);cx.strokeStyle=big?'rgba(255,213,79,.8)':'rgba(0,229,255,.45)';line(a1,a2)}
 cx.restore()}
function stars(t){cx.save();STARS.forEach(function(s){var a=.35+.65*(.5+.5*Math.sin(t/900+s[3]));cx.fillStyle='rgba(255,255,255,'+a.toFixed(2)+')';cx.beginPath();cx.arc(s[0],s[1],s[2],0,6.283);cx.fill()});cx.restore()}
function radar(t){var x=W-96,y=96,r=58;cx.save();cx.strokeStyle='rgba(255,213,79,.7)';cx.lineWidth=1.4;
 [r,r*.66,r*.33].forEach(function(q){cx.beginPath();cx.arc(x,y,q,0,6.283);cx.stroke()});
 cx.strokeStyle='rgba(0,229,255,.4)';line([x-r,y],[x+r,y]);line([x,y-r],[x,y+r]);
 for(var i=0;i<36;i++){var a=i*Math.PI/18;cx.strokeStyle=i%3?'rgba(0,229,255,.4)':'rgba(255,213,79,.8)';line([x+r*Math.cos(a),y+r*Math.sin(a)],[x+(r+(i%3?4:8))*Math.cos(a),y+(r+(i%3?4:8))*Math.sin(a)])}
 var sw=anim()?t/1500:0;cx.translate(x,y);cx.rotate(sw);var g=cx.createLinearGradient(0,0,r,0);g.addColorStop(0,'rgba(255,213,79,.55)');g.addColorStop(1,'rgba(255,213,79,0)');cx.fillStyle=g;cx.beginPath();cx.moveTo(0,0);cx.arc(0,0,r,-.5,0);cx.closePath();cx.fill();cx.strokeStyle='#ffd54f';cx.lineWidth=1.8;line([0,0],[r,0]);cx.restore()}
var PAL={G:{top:'#fff0b8',l:'#a8761f',r:'#dba843',post:'#ffd54f',glow:'rgba(255,213,79,.9)'},C:{top:'#e2f9ff',l:'#2f6f93',r:'#5fb7da',post:'#7fe9ff',glow:'rgba(127,233,255,.7)'},R:{top:'#ffd2c4',l:'#8a3324',r:'#d9705a',post:'#ff8a70',glow:'rgba(255,138,112,.85)'}};
function shelf(c,t){
 var b=BOX[c.code]||0,has=(NKK[c.code]||0)>0,sel=SEL===c.code,m=8,x0=c.x+m,y0=c.y+m,x1=c.x+c.w-m,y1=c.y+c.h-m,
 Hh=b?(26+120*Math.sqrt(b/MAXB)):10,h=Hh*P+1.5,col=(c.hl||sel||has)?(c.cap==='cr'||c.cap==='cx'?'R':'G'):'C',pal=PAL[col],dim=c.dim?.3:1;
 cx.save();cx.globalAlpha=dim;
 var A=pj(x0,y0,0),B=pj(x1,y0,0),Cc=pj(x1,y1,0),D=pj(x0,y1,0);
 /* chân 2D hologram */
 cx.lineWidth=1.3;cx.strokeStyle=pal.post;if(!b)cx.setLineDash([5,5]);path([A,B,Cc,D]);cx.stroke();cx.setLineDash([]);
 if(sel||c.hl){var ct=pj((x0+x1)/2,(y0+y1)/2,0),g=cx.createRadialGradient(ct[0],ct[1],4,ct[0],ct[1],120);g.addColorStop(0,'rgba(255,213,79,.5)');g.addColorStop(1,'rgba(255,213,79,0)');cx.fillStyle=g;cx.beginPath();cx.ellipse(ct[0],ct[1],120,64,0,0,6.283);cx.fill()}
 if(!b||P<.03){if(!b){var Bt0=pj(x1,y0,h),Dt0=pj(x0,y1,h);c._top=pj((x0+x1)/2,(y0+y1)/2,h);c._hull=[pj(x0,y0,h),Bt0,B,Cc,D,Dt0];c._base=pj((x0+x1)/2,y1,0)}cx.restore();return}
 var tp=pj((x0+x1)/2,(y0+y1)/2,h);
 /* cột sáng phía sau */
 if(sel&&P>.3){var g2=cx.createLinearGradient(0,tp[1],0,tp[1]-240);g2.addColorStop(0,'rgba(255,224,138,.38)');g2.addColorStop(1,'rgba(255,224,138,0)');cx.fillStyle=g2;cx.fillRect(tp[0]-34,tp[1]-240,68,240)}
 var th=h/TIERS,Z=function(k){return th*k};
 cx.lineCap='round';
 /* khung sau */
 cx.strokeStyle=pal.post;cx.globalAlpha=dim*.5;cx.lineWidth=1.2;line(A,pj(x0,y0,h));
 for(var k=0;k<=TIERS;k++){line(A,B);var z=Z(k);line(pj(x0,y0,z),pj(x1,y0,z));line(pj(x0,y0,z),pj(x0,y1,z))}
 cx.globalAlpha=dim;
 /* thùng hàng: mật độ ∝ số box thật */
 var cols=Math.max(2,Math.floor((x1-x0)/13)),rows=Math.max(2,Math.floor((y1-y0)/24)),cap=cols*rows,total=Math.min(b,cap*TIERS),per=Math.ceil(total/TIERS),cw=(x1-x0)/cols,cd=(y1-y0)/rows,ch=th*.72,placed=0;
 for(var tt=0;tt<TIERS&&placed<total;tt++){var n=Math.min(per,total-placed),cnt=0;placed+=n;
  for(var r=0;r<rows&&cnt<n;r++)for(var cc=0;cc<cols&&cnt<n;cc++){cnt++;
   var bx0=x0+cc*cw+cw*.12,bx1=bx0+cw*.76,by0=y0+r*cd+cd*.15,by1=by0+cd*.7,z0=Z(tt)+th*.08,z1=z0+ch;
   if(ch<2)continue;
   var a1=pj(bx0,by0,z1),b1=pj(bx1,by0,z1),c1=pj(bx1,by1,z1),d1=pj(bx0,by1,z1),c0=pj(bx1,by1,z0),d0=pj(bx0,by1,z0),b0=pj(bx1,by0,z0);
   cx.fillStyle=pal.l;path([d1,c1,c0,d0]);cx.fill();cx.fillStyle=pal.r;path([c1,b1,b0,c0]);cx.fill();cx.fillStyle=pal.top;path([a1,b1,c1,d1]);cx.fill()}}
 /* khung trước: cột + dầm 7 tầng + giằng chéo */
 cx.strokeStyle=pal.post;cx.lineWidth=sel?2.4:1.8;if(sel||c.hl){cx.shadowColor=pal.glow;cx.shadowBlur=12}
 var Dt=pj(x0,y1,h),Ct=pj(x1,y1,h),Bt=pj(x1,y0,h);
 line(D,Dt);line(Cc,Ct);line(B,Bt);
 cx.lineWidth=sel?1.6:1.1;for(k=0;k<=TIERS;k++){z=Z(k);line(pj(x0,y1,z),pj(x1,y1,z));line(pj(x1,y1,z),pj(x1,y0,z))}
 cx.shadowBlur=0;cx.lineWidth=.8;cx.globalAlpha=dim*.6;
 for(k=0;k<TIERS;k+=2){line(pj(x0,y1,Z(k)),pj(x1,y1,Z(k+1)));line(pj(x1,y1,Z(k)),pj(x1,y0,Z(k+1)))}
 cx.globalAlpha=dim;
 /* mặt trên */
 cx.fillStyle=col==='C'?'rgba(127,233,255,.16)':'rgba(255,213,79,.2)';path([pj(x0,y0,h),Bt,Ct,Dt]);cx.fill();
 /* tia năng lượng trên cụm vàng */
 if(P>.9&&(sel||c.hl||has)){cx.strokeStyle='rgba(255,233,166,.85)';cx.lineWidth=1.4;for(var q=-1;q<=1;q++){var ph=anim()?((t/700+q*.37)%1):.3,yy=tp[1]-6-ph*46;cx.globalAlpha=dim*(1-ph);line([tp[0]+q*10,yy],[tp[0]+q*10,yy-14]);line([tp[0]+q*10-3,yy-9],[tp[0]+q*10,yy-14]);line([tp[0]+q*10+3,yy-9],[tp[0]+q*10,yy-14])}}
 cx.restore();
 /* nhãn tầng T1..T7 cho kệ đang chọn */
 if(sel&&P>.85){var f=mob()?22:17;cx.save();cx.font='700 '+f+'px system-ui';cx.fillStyle='#ffe9a6';cx.textAlign='left';cx.strokeStyle='#050814';cx.lineWidth=3;for(k=0;k<TIERS;k++){var lp=pj(x1,y0,Z(k)+th*.5);cx.strokeText('T'+(k+1),lp[0]+14,lp[1]+4);cx.fillText('T'+(k+1),lp[0]+14,lp[1]+4);cx.strokeStyle='rgba(255,213,79,.6)';cx.lineWidth=1;line([lp[0]+2,lp[1]],[lp[0]+11,lp[1]]);cx.strokeStyle='#050814';cx.lineWidth=3}cx.restore()}
 c._top=tp;c._hull=[pj(x0,y0,h),Bt,B,Cc,D,Dt];c._base=pj((x0+x1)/2,y1,0)}
function label(c){var sel=SEL===c.code,f=mob()?(sel?30:24):(sel?24:19);cx.save();cx.globalAlpha=c.dim?.4:1;cx.font='700 '+f+'px system-ui';cx.textAlign='center';cx.lineWidth=4;cx.strokeStyle='#050814';cx.fillStyle=(NKK[c.code]||c.hl||sel)?'#ffe9a6':'#bff6ff';
 var b=c._base;if(!b){cx.restore();return}cx.strokeText(c.code,b[0],b[1]+f+1);cx.fillText(c.code,b[0],b[1]+f+1);cx.restore()}
function callout(){if(!SEL||mob())return;var c=CELLS.filter(function(q){return q.code===SEL})[0];if(!c||!c._top)return;
 var tp=c._top,left=tp[0]>W/2,bw=350,bh=112,bx=left?tp[0]-60-bw:tp[0]+60,by=Math.max(8,Math.min(H-bh-8,tp[1]-56-56));bx=Math.max(8,Math.min(W-bw-8,bx));
 var ly=by+56,ex=left?bx+bw:bx,b=BOX[SEL]||0,n=NKK[SEL]||0;
 cx.save();cx.strokeStyle='#ffd54f';cx.lineWidth=1.8;cx.shadowColor='rgba(255,213,79,.8)';cx.shadowBlur=8;cx.beginPath();cx.moveTo(tp[0],tp[1]-8);cx.lineTo(tp[0],ly);cx.lineTo(ex,ly);cx.stroke();cx.shadowBlur=0;
 cx.fillStyle='#fff';cx.beginPath();cx.arc(tp[0],tp[1]-8,3.5,0,6.283);cx.fill();
 path([[bx,by],[bx+bw-12,by],[bx+bw,by+12],[bx+bw,by+bh],[bx+12,by+bh],[bx,by+bh-12]]);cx.fillStyle='rgba(5,11,28,.94)';cx.fill();cx.stroke();
 cx.textAlign='left';cx.fillStyle='#ffe9a6';cx.font='800 25px system-ui';cx.fillText(SEL+' · '+(b?b+' BOX':'CHƯA CÓ BẢN VẼ BOX'),bx+16,by+34);
 cx.fillStyle='#bff6ff';cx.font='18px system-ui';cx.fillText(n+' dòng KK · '+TIERS+' tầng kệ',bx+16,by+61);
 cx.fillStyle='#9fb3d9';cx.font='15px system-ui';cx.fillText(b?'Bản vẽ v5 · cao & số thùng ∝ số box':'Ô đang chờ bản vẽ',bx+16,by+83);
 cx.fillStyle='#7fe9ff';cx.font='700 15px system-ui';cx.fillText('Bấm lần nữa để mở cụm →',bx+16,by+104);cx.restore()}
function particles(dt){var c=CELLS.filter(function(q){return q.code===SEL})[0];
 if(c&&c._top&&P>.9&&anim()){var maxp=mob()?12:32;while(parts.length<maxp)parts.push({x:c._top[0]+(Math.random()-.5)*60,y:c._top[1]+Math.random()*20,vy:-(25+Math.random()*40),l:0,mx:1+Math.random()*1.4,r:.8+Math.random()*1.8})}
 cx.save();cx.globalCompositeOperation='lighter';
 for(var i=parts.length-1;i>=0;i--){var p=parts[i];p.l+=dt/1000;p.y+=p.vy*dt/1000;if(p.l>p.mx||!c){parts.splice(i,1);continue}var a=1-p.l/p.mx;cx.fillStyle='rgba(255,224,138,'+a.toFixed(2)+')';cx.shadowColor='rgba(255,213,79,1)';cx.shadowBlur=6;cx.beginPath();cx.arc(p.x,p.y,p.r,0,6.283);cx.fill()}
 cx.restore()}
function draw(t){
 var dpr=Math.min(window.devicePixelRatio||1,2),w=cv.clientWidth,hh=Math.round(w*H/W);
 if(cv.width!==Math.round(w*dpr)||cv.height!==Math.round(hh*dpr)){cv.width=Math.round(w*dpr);cv.height=Math.round(hh*dpr);cv.style.height=hh+'px'}
 cx.setTransform(cv.width/W,0,0,cv.width/W,0,0);cx.clearRect(0,0,W,H);
 stars(t);floor(t);radar(t);
 var ord=CELLS.slice().sort(function(a,b){return (a.x+a.w/2+a.y+a.h/2)-(b.x+b.w/2+b.y+b.h/2)});
 ord.forEach(function(c){shelf(c,t)});ord.forEach(label);
 hit=ord.slice().reverse();
 particles(lastT?Math.min(60,t-lastT):16);callout();lastT=t;
 /* trục XYZ */
 cx.save();cx.strokeStyle='#7fe9ff';cx.fillStyle='#7fe9ff';cx.lineWidth=1.6;cx.font='16px system-ui';var o=[60,H-60];line(o,[o[0]+52,o[1]+28]);line(o,[o[0]-52,o[1]+28]);line(o,[o[0],o[1]-60]);cx.fillText('X',o[0]+58,o[1]+36);cx.fillText('Y',o[0]-70,o[1]+36);cx.fillText('Z',o[0]-4,o[1]-66);cx.restore()}
function info(){var ie=hb.querySelector('.hbi');if(!ie)return;var b=BOX[SEL]||0;ie.textContent=SEL?(SEL+' · '+(b?b+' BOX':'chưa có bản vẽ box')+' · '+(NKK[SEL]||0)+' dòng KK · '+TIERS+' tầng kệ — bấm lần nữa để mở cụm'):'Bấm một kệ để xem số box, dòng KK và tầng kệ'}
function loop(t){raf=0;if((!ON&&!riseDir)||!hb.classList.contains('on'))return;
 if(riseDir){var u=Math.min(1,(t-riseT0)/(riseDir>0?1100:700));P=riseDir>0?1-Math.pow(1-u,3):riseFrom*(1-u);if(u>=1){var d=riseDir;riseDir=0;if(d<0){hb.classList.remove('on');plan.style.display='';return}}}
 draw(t);if(riseDir||anim())raf=requestAnimationFrame(loop)}
function kick(){if(!raf&&hb&&hb.classList.contains('on'))raf=requestAnimationFrame(loop)}
function mount(pl){
 plan=pl;var card=pl.parentNode,nb=window.KHO_DATA?KHO_DATA.rows.length:0,tb=(window.WAREHOUSE_DATA||{}).totalBoxes||0;
 var bar=document.createElement('div');bar.className='hb-bar';bar.innerHTML='<button type="button" id="hbT">⚡ 2D ⇄ 3D Trỗi dậy</button><small>Kệ thép 7 tầng từ bản vẽ v5: cao &amp; số thùng ∝ số box thật</small>';
 hb=document.createElement('div');hb.className='hb3';
 hb.innerHTML='<div class="hbn"></div><div class="hbc"></div><div class="hbt">HỆ THỐNG KHO VŨ TRỤ · '+nb+' DÒNG KK · '+tb+' BOX</div><div class="hbh">✨ HỐ BIẾN: 2D MẶT BẰNG ⇄ 3D TRỖI DẬY</div><div class="hbs"><canvas tabindex="0" role="img" aria-label="Mặt bằng kho 3D: bấm kệ để chọn, bấm lần nữa để mở cụm"></canvas></div><div class="hbi"></div><div class="hbq"><a href="mandala_kho.html">🕸️ Mandala</a><a href="kho_3D_three.html">🧊 Kho 3D</a><a href="tim_duong.html">🧭 Tìm &amp; chỉ đường</a><a href="tram_chi_huy.html">🏛️ Trạm chỉ huy</a></div>';
 card.insertBefore(bar,pl);pl.parentNode.insertBefore(hb,pl.nextSibling);
 var btn=bar.querySelector('#hbT');cv=hb.querySelector('canvas');cx=cv.getContext('2d');CELLS=read(pl);
 function show(on,an){ON=on;btn.classList.toggle('on',on);try{localStorage.setItem('kho_hobien',on?'1':'0')}catch(e){}
  if(on){pl.style.display='none';hb.classList.add('on');if(an&&!RM){P=0;riseDir=1;riseT0=performance.now()}else{P=1;riseDir=0}info();cancelAnimationFrame(raf);raf=0;requestAnimationFrame(function(t){riseT0=riseT0||t;draw(t);kick()})}
  else{if(an&&!RM&&hb.classList.contains('on')){riseFrom=P;riseDir=-1;riseT0=performance.now();kick()}else{hb.classList.remove('on');pl.style.display=''}}}
 btn.onclick=function(){show(!ON,true)};
 function pick(e){var r=cv.getBoundingClientRect(),px=(e.clientX-r.left)*W/r.width,py=(e.clientY-r.top)*W/r.width;
  for(var i=0;i<hit.length;i++){var c=hit[i];if(!c._hull)continue;var hl=c._hull,ins=false;for(var a=0,b=hl.length-1;a<hl.length;b=a++){if(((hl[a][1]>py)!==(hl[b][1]>py))&&(px<(hl[b][0]-hl[a][0])*(py-hl[a][1])/(hl[b][1]-hl[a][1])+hl[a][0]))ins=!ins}
   if(ins)return c}return null}
 cv.addEventListener('click',function(e){var c=pick(e);if(!c){SEL='';info();draw(performance.now());return}
  if(SEL===c.code){location.hash=c.href;return}SEL=c.code;parts=[];info();draw(performance.now());kick()});
 cv.addEventListener('keydown',function(e){var ix=CELLS.findIndex(function(q){return q.code===SEL});
  if(e.key==='ArrowRight'||e.key==='ArrowDown'){SEL=CELLS[(ix+1)%CELLS.length].code}else if(e.key==='ArrowLeft'||e.key==='ArrowUp'){SEL=CELLS[(ix-1+CELLS.length)%CELLS.length].code}else if(e.key==='Enter'&&SEL){location.hash=CELLS[ix].href;return}else return;
  e.preventDefault();parts=[];info();draw(performance.now());kick()});
 window.addEventListener('resize',function(){if(ON&&hb.classList.contains('on'))draw(performance.now())});
 document.addEventListener('visibilitychange',kick);
 new MutationObserver(function(){var h=document.body.classList.contains('hud');if(!h){pl.style.display=''}else if(ON){pl.style.display='none';kick()}}).observe(document.body,{attributes:true,attributeFilter:['class']});
 var st='0';try{st=localStorage.getItem('kho_hobien')||'0'}catch(e){}
 if(document.body.classList.contains('hud')&&(ON||st==='1'))show(true,false);else if(st==='1')ON=true;
 if(!document.body.classList.contains('hud'))pl.style.display=''}
var busy=false;
function scan(){if(busy)return;busy=true;var pl=document.querySelector('svg.plan');
 if(pl&&!pl.getAttribute('data-hb')&&window.KHO_DATA){pl.setAttribute('data-hb','1');loadBox(function(){if(!ready)prep();mount(pl)})}busy=false}
new MutationObserver(function(){requestAnimationFrame(scan)}).observe(document.body,{childList:true,subtree:true});
window.__hbdbg=function(){return{sel:SEL,cells:CELLS}};
scan();
})();
