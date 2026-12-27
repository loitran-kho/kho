/* mandala_sen.js — Nâng cấp Mandala thành HOA SEN + "Con Mắt Toàn kho" (chạm tâm).
   Chỉ TRANG TRÍ + ĐỌC: vẽ thêm lớp cánh sen dưới các nút (cánh dài ∝ số box; dãy chưa có dòng KK = nụ khép), vòng miền màu,
   mắt thở chậm ở tâm. Không đụng upd()/dữ liệu. Mọi số lấy từ trang; không bịa. */
(function(){
var sv=document.getElementById('sv'),A=window.MANDALA_API;if(!sv||!A)return;
var NS='http://www.w3.org/2000/svg',cn=0;
function esc(s){return String(s==null?'':s).replace(/[&<>"]/g,function(c){return{'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]})}
function pol(r,deg){var a=(deg-90)*Math.PI/180;return[400+r*Math.cos(a),400+r*Math.sin(a)]}
function f(n){return n.toFixed(1)}
var css=document.createElement('style');css.textContent=
'.sen-p{transform-origin:400px 400px;animation:senb 9s ease-in-out infinite}.sen-p:nth-child(odd){animation-delay:-4s}@keyframes senb{0%,100%{opacity:.78}50%{opacity:1}}'+
'.sen-eye{transform-origin:400px 400px;animation:senr 60s linear infinite}@keyframes senr{to{transform:rotate(360deg)}}'+
'.sen-br{transform-origin:400px 400px;animation:senbr 6s ease-in-out infinite}@keyframes senbr{0%,100%{transform:scale(1);opacity:.55}50%{transform:scale(1.04);opacity:.95}}'+
'body.no-spin .sen-p,body.no-spin .sen-eye,body.no-spin .sen-br{animation:none}@media (prefers-reduced-motion:reduce){.sen-p,.sen-eye,.sen-br{animation:none}}'+
'#senW{position:fixed;inset:0;z-index:2147483002;display:none;align-items:flex-end;justify-content:center;background:rgba(3,6,18,.78);backdrop-filter:blur(6px)}#senW.on{display:flex}'+
'#senW .sh{width:min(560px,100%);max-height:88vh;overflow:auto;background:radial-gradient(circle at 50% 0,#1b2b63 0,#0b1226 55%);border:1px solid rgba(125,211,252,.5);border-radius:22px 22px 0 0;padding:16px 16px calc(18px + env(safe-area-inset-bottom,0px));color:#e8ecff;box-shadow:0 -10px 40px #000a}'+
'@media (min-width:700px){#senW{align-items:center}#senW .sh{border-radius:22px}}'+
'#senW h3{margin:0;font-size:20px}#senW .sb{color:#9fb3e8;font-size:13px}.sk{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:8px;margin:12px 0}.sk div{background:rgba(7,12,26,.7);border:1px solid rgba(148,163,184,.25);border-radius:12px;padding:8px;text-align:center;font-size:12px;color:#9fb3e8}.sk b{display:block;font-size:20px;color:#fff}'+
'.sz{margin:8px 0}.sz .bar{height:10px;border-radius:5px;background:#16224a;overflow:hidden}.sz .bar i{display:block;height:100%}.sz .t{display:flex;justify-content:space-between;font-size:13px}'+
'.sq{border:1px dashed #c4a1ff;background:rgba(40,24,90,.6);border-radius:12px;padding:10px;margin:10px 0;font-size:14px}'+
'.sa{display:flex;flex-wrap:wrap;gap:8px;margin-top:10px}.sa a,.sa button{min-height:44px;display:inline-flex;align-items:center;padding:0 14px;border-radius:12px;border:1px solid rgba(125,211,252,.5);background:rgba(15,30,70,.8);color:#e8ecff;text-decoration:none;font:inherit;font-size:14px;cursor:pointer}.sa .pr{background:#38bdf8;color:#04122a;border:0;font-weight:700}';
document.head.appendChild(css);
var ZC={X:'#38bdf8',V:'#fbbf24',T:'#c084fc'};
function zone(i){return i<4?'X':i<8?'V':'T'}
function aisleOfRow(r){try{var c=A.cumOf(r.vt);return c?A.aisleOf(c):''}catch(e){return ''}}
function info(){var out=[],cnt={};A.rows().forEach(function(r){var a=aisleOfRow(r);cnt[a]=(cnt[a]||0)+1});
 sv.querySelectorAll('g[data-a]').forEach(function(g){var id=g.getAttribute('data-a');if(!id)return;var t=g.querySelectorAll('text'),bx=0;if(t[1]){var m=/(\d+)b/.exec(t[1].textContent);bx=m?+m[1]:0}
  var ci=g.querySelector('circle');out.push({id:id,i:(+id.slice(1))-1,box:bx,n:cnt[id]||0,stroke:ci?ci.getAttribute('stroke'):'#38bdf8'})});
 return out}
function decorate(){if(sv.querySelector('#senL'))return;var d=info();if(d.length<12)return;
 var mx=Math.max.apply(null,d.map(function(x){return x.box}))||1,p='<g id="senL" pointer-events="none">';
 p+='<defs>'+['X','V','T'].map(function(z){return '<radialGradient id="sg'+z+'" cx="50%" cy="50%" r="50%"><stop offset="0" stop-color="'+ZC[z]+'" stop-opacity=".05"/><stop offset=".6" stop-color="'+ZC[z]+'" stop-opacity=".28"/><stop offset="1" stop-color="'+ZC[z]+'" stop-opacity=".55"/></radialGradient>'}).join('')+'<radialGradient id="seyeg" cx="50%" cy="50%" r="50%"><stop offset="0" stop-color="#000"/><stop offset=".45" stop-color="#05102a"/><stop offset=".78" stop-color="#0e3a73"/><stop offset=".92" stop-color="#38bdf8" stop-opacity=".9"/><stop offset="1" stop-color="#38bdf8" stop-opacity="0"/></radialGradient></defs>';
 /* vòng miền (xanh F1–4, vàng F5–8, tím F9–12) */
 for(var z=0;z<3;z++){var a0=z*120-15,a1=a0+120,s=pol(352,a0),e=pol(352,a1);p+='<path d="M'+f(s[0])+' '+f(s[1])+' A352 352 0 0 1 '+f(e[0])+' '+f(e[1])+'" fill="none" stroke="'+ZC['XVT'[z]]+'" stroke-width="5" stroke-linecap="round" stroke-opacity=".55"/>'}
 /* cánh sen */
 d.forEach(function(x){var z='XVT'[x.i<4?0:x.i<8?1:2],bloom=x.n>0,len=150+110*(x.box/mx),w=bloom?15:11,ang=x.i*30,
   b0=pol(98,ang-w*.5),b1=pol(98,ang+w*.5),tip=pol(98+len,ang),c0=pol(98+len*.55,ang-(bloom?17:12)),c1=pol(98+len*.55,ang+(bloom?17:12));
  p+='<g class="sen-p"><path d="M'+f(b0[0])+' '+f(b0[1])+' Q'+f(c0[0])+' '+f(c0[1])+' '+f(tip[0])+' '+f(tip[1])+' Q'+f(c1[0])+' '+f(c1[1])+' '+f(b1[0])+' '+f(b1[1])+'Z" fill="url(#sg'+z+')" fill-opacity="'+(bloom?1:.28)+'" stroke="'+ZC[z]+'" stroke-opacity="'+(bloom?.85:.45)+'" stroke-width="'+(bloom?1.6:1.2)+'"'+(bloom?'':' stroke-dasharray="4 5"')+'/></g>'});
 /* gương sen: chấm nhỏ quanh tâm = số dãy đã nở */
 var open=d.filter(function(x){return x.n>0}).length;
 for(var k=0;k<12;k++){var q=pol(112,k*30+15);p+='<circle cx="'+f(q[0])+'" cy="'+f(q[1])+'" r="'+(k<open?3.4:2)+'" fill="'+(k<open?'#fde68a':'#475569')+'" fill-opacity="'+(k<open?.95:.6)+'"/>'}
 p+='</g>';
 var defs=sv.querySelector('defs'),tmp=document.createElementNS(NS,'g');tmp.innerHTML=p;
 var L=tmp.firstChild,ref=defs?defs.nextSibling:sv.firstChild;sv.insertBefore(L,ref);
 /* mắt: lớp trên cùng, không bắt chuột */
 var E='<g id="senE" pointer-events="none"><g class="sen-br"><circle cx="400" cy="400" r="100" fill="none" stroke="#7dd3fc" stroke-opacity=".7" stroke-width="1.5"/></g><g class="sen-eye"><circle cx="400" cy="400" r="104" fill="none" stroke="#fde68a" stroke-opacity=".75" stroke-width="2" stroke-dasharray="2 10" stroke-linecap="round"/><circle cx="400" cy="400" r="88" fill="none" stroke="#a5f3fc" stroke-opacity=".45" stroke-width="1" stroke-dasharray="30 14"/></g><text x="400" y="452" text-anchor="middle" fill="#fde68a" font-size="11" font-weight="700" opacity=".85">👁 chạm để mở</text></g>';
 var t2=document.createElementNS(NS,'g');t2.innerHTML=E;sv.appendChild(t2.firstChild)}
function redraw(){setTimeout(function(){try{decorate()}catch(e){}},0)}
new MutationObserver(function(){redraw()}).observe(sv,{childList:true});
decorate();
/* ---- Con Mắt Toàn kho ---- */
var W=document.createElement('div');W.id='senW';W.setAttribute('role','dialog');W.setAttribute('aria-modal','true');W.setAttribute('aria-label','Con Mắt Toàn kho');document.body.appendChild(W);
function close(){W.classList.remove('on');W.innerHTML=''}
W.addEventListener('click',function(e){if(e.target===W)close()});document.addEventListener('keydown',function(e){if(e.key==='Escape')close()});
function pick(){var R=A.rows().filter(function(r){var e=window.TT&&window.TT.est?window.TT.est(r):null;return !e||e.kg==null||e.conf==='thấp'});if(!R.length)R=A.rows();return R[Math.floor(Math.random()*R.length)]}
var card=null;
function open_(){var d=info(),R=A.rows(),tw=window.KHO_TWIN,st=tw&&tw.stats,tot=d.reduce(function(s,x){return s+x.box},0),zs={X:0,V:0,T:0};d.forEach(function(x){zs['XVT'[x.i<4?0:x.i<8?1:2]]+=x.box});
 var big=d.slice().sort(function(a,b){return b.box-a.box})[0],small=d.slice().sort(function(a,b){return a.box-b.box})[0],bud=d.filter(function(x){return x.n===0}).length;
 var ovc=0;try{ovc=Object.keys(A.ovc()).length}catch(e){}
 var h='<div class="sh"><div style="display:flex;justify-content:space-between;gap:8px"><div><h3>👁 Con Mắt Toàn kho</h3><div class="sb">Nhìn một lượt: cánh dài là dãy nhiều box; cánh đặc là đã có dòng KK, cánh nhạt nét đứt là nụ — có box nhưng chưa kiểm kê.</div></div><button type="button" id="senX" aria-label="Đóng" style="align-self:flex-start;flex:0 0 44px;width:44px;height:44px;border-radius:12px;border:1px solid rgba(148,163,184,.4);background:#0b1226;color:#fff;font-size:18px">✕</button></div>'+
 '<div class="sk"><div><b>'+tot+'</b>box</div><div><b>'+R.length+'</b>dòng KK</div><div><b>'+(12-bud)+'/12</b>dãy đã nở</div>'+(st?'<div><b>'+st.occ+'/'+st.slots+'</b>ô có dữ liệu</div><div><b>'+st.over+'</b>ô quá tải</div><div><b>'+(st.slots-st.occ)+'</b>ô chưa có dữ liệu</div>':'<div><b>'+ovc+'</b>ô vượt tải ước</div>')+'</div>';
 [['X','Xanh · F1–F4'],['V','Vàng · F5–F8'],['T','Tím · F9–F12']].forEach(function(z){var p=tot?100*zs[z[0]]/tot:0;h+='<div class="sz"><div class="t"><span>'+z[1]+'</span><b>'+zs[z[0]]+' box · '+p.toFixed(0)+'%</b></div><div class="bar"><i style="width:'+p+'%;background:'+ZC[z[0]]+'"></i></div></div>'});
 h+='<div class="sq">🪷 <b>Lời của gương sen:</b> '+esc(big.id)+' phình to nhất ('+big.box+' box), '+esc(small.id)+' nhỏ nhất ('+small.box+' box)'+(bud?'; còn '+bud+' dãy là nụ (có box nhưng chưa có dòng KK nào)':'')+'. '+(st?'Mới '+(100*st.occ/st.slots).toFixed(1)+'% ô trong bản vẽ có dữ liệu, nên hoa còn nở dần.':'')+'</div>';
 card=card||pick();
 h+='<div class="sq">🎴 <b>Thẻ may mắn hôm nay:</b> <a href="index.html?tc=1#'+esc(card.kk)+'" style="color:#7dd3fc">'+esc(card.kk)+'</a> · '+esc(card.ten)+' · '+esc(card.vt)+'<div class="sb">Thẻ này thiếu số cân/độ tin cậy thấp. Ra kệ kiểm và cân thử 1 cái nhé!</div><div class="sa"><button type="button" id="senR">🎲 Rút thẻ khác</button></div></div>';
 h+='<div class="sa"><a class="pr" href="bim_kho.html">🏗️ Bản vẽ số</a><a href="bim_kho.html#wf">✨ Chơi thử xếp kho</a><a href="san_the.html">🃏 Săn Thẻ</a><a href="tim_duong.html">🧭 Chỉ đường</a><a href="kho_3D_three.html">🧊 Kho 3D</a></div>'+
 '<div class="sb" style="margin-top:10px">Số liệu đọc từ dữ liệu trang; kg là ƯỚC. Chạm tâm lần nữa (hoặc nền tối) để đóng.</div></div>';
 W.innerHTML=h;W.classList.add('on');var x=document.getElementById('senX');x.onclick=close;x.focus();
 document.getElementById('senR').onclick=function(){card=pick();open_()}}
/* chạm tâm: đang chọn 1 dãy → để lõi trả về Toàn kho; đã ở Toàn kho → mở Con Mắt */
sv.addEventListener('click',function(e){var g=e.target.closest&&e.target.closest('g[data-a=""]');if(!g)return;
 if(/Toàn kho/.test((document.getElementById('mf')||{}).textContent||'')){e.stopPropagation();open_()}},true);
})();
