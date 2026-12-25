/* mandala_kho.js — Mandala 12 dãy + Bản đồ đổ nước. Chỉ ĐỌC dữ liệu (KHO_DATA, KHO_BOSUNG, WAREHOUSE_DATA, TT); không ghi gì.
   Mọi số (box, kg, % mực nước) tính lúc mở trang từ dữ liệu repo. Không có tên người, giá, PO/DO. */
(function(){'use strict';
function esc(s){return String(s==null?'':s).replace(/[&<>"']/g,function(c){return{'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]})}
function $(i){return document.getElementById(i)}
/* ---------- dữ liệu ---------- */
var rows=[],seen={};
((window.KHO_DATA||{}).rows||[]).concat(((window.KHO_BOSUNG||{}).rows)||[]).forEach(function(r){if(r&&r.kk&&!seen[r.kk]){seen[r.kk]=1;rows.push(r)}});
var WH=window.WAREHOUSE_DATA||{slots:[],totalBoxes:0};
var boxes={};WH.slots.forEach(function(s){boxes[s.rack]=(boxes[s.rack]||0)+s.cells});
function cumOf(vt){var p=String(vt||'').split('.');return p.length>=2&&/^F\d+$/.test(p[0])?p[0]+'.'+p[1]:null}
var byCum={};rows.forEach(function(r){var c=cumOf(r.vt);if(c){(byCum[c]=byCum[c]||[]).push(r)}});
var TT=window.TT,OVC={};
function cumStat(c){var rs=byCum[c]||[],kg=0,cells={},over=0;
 rs.forEach(function(r){var e=TT&&TT.est?TT.est(r):null;if(e&&e.kg!=null)kg+=e.kg;(cells[r.vt]=cells[r.vt]||[]).push(r)});
 if(TT&&TT.cell)Object.keys(cells).forEach(function(l){var t=cells[l][0].type||'Type 1';var x=TT.cell(l,cells[l],t);if(x.pct!=null&&x.pct>TT.CFG.OVER){over++;OVC[l]={c:c,pct:Math.round(x.pct)}}});
 var cap=TT&&TT.rackCap?TT.rackCap(c):2100;return{n:rs.length,kg:Math.round(kg),cap:cap,over:over,box:boxes[c]||0}}
/* bố cục 3 hàng như bản đồ cũ (hàng 1 = .2, hàng 2 = .1, hàng 3 = F12) */
var R1=[],R2=[],R3=['F12.3','F12.2','F12.1'];for(var a=11;a>=1;a--){R1.push('F'+a+'.2');R2.push('F'+a+'.1')}
var DASH={};['F1.2','F2.1','F2.2','F3.1','F3.2','F4.1','F4.2','F12.1','F12.2','F12.3'].forEach(function(c){DASH[c]=1});
var ST={};R1.concat(R2,R3).forEach(function(c){ST[c]=cumStat(c)});window.MANDALA_OVER=function(){return Object.keys(OVC).length};window.MANDALA_ROWS=rows;
var maxBox=0;Object.keys(ST).forEach(function(c){if(ST[c].box>maxBox)maxBox=ST[c].box});
var maxDen=0;Object.keys(ST).forEach(function(c){var d=ST[c].box?ST[c].n/ST[c].box:0;ST[c].den=d;if(d>maxDen)maxDen=d});
function aisleOf(c){return c.split('.')[0]}
var AIS=[];for(var i=1;i<=12;i++){var id='F'+i,bx=0,kg=0,cap=0,n=0,ov=0;['.1','.2','.3'].forEach(function(s){var st=ST[id+s];if(st){bx+=st.box;kg+=st.kg;cap+=st.cap;n+=st.n;ov+=st.over}});
 AIS.push({id:id,num:i,box:bx,kg:kg,cap:cap,n:n,over:ov,load:cap?Math.round(kg/cap*100):0,sec:i<=4?'Xanh':(i<=8?'Vàng':'Đỏ')})}
var totN=rows.length,totBox=WH.totalBoxes||0;
$('hs').textContent=totN+' dòng KK · '+totBox+' box (bản vẽ v5) · 12 dãy F1–F12';
/* ---------- trạng thái ---------- */
var mode='kg',selA=null,selC=null,F={phi:'',he:''};
/* ---------- thuộc tính lọc (đoán từ tên, tính lúc chạy) ---------- */
function attr(r){var t=String(r.ten||'');var o={phi:'',he:[]};
 var m=/(?:Ø|phi\s*|OD\s*|ø)\s*(\d{1,2})\b/i.exec(t);if(m)o.phi=m[1];
 if(/khí nén|khi nen|pneumatic|xylanh|xy lanh|cắm nhanh|QS|QST|FRL/i.test(t))o.he.push('Khí');
 if(/\b(AC|DC)\s?\d|điện|dien|cảm biến|sensor|relay|contactor|MCB|cầu dao/i.test(t))o.he.push('Điện');
 if(/inox|SUS|304|316/i.test(t))o.he.push('Inox');if(/hàn|han\b/i.test(t))o.he.push('Hàn');return o}
var A=new Map?new Map():null;function at(r){var a=A.get(r.kk);if(!a){a=attr(r);A.set(r.kk,a)}return a}
function fOK(r){var a=at(r);if(F.phi&&a.phi!==F.phi)return false;if(F.he&&a.he.indexOf(F.he)<0)return false;return true}
var cnt={phi:{},he:{}};rows.forEach(function(r){var a=at(r);if(a.phi)cnt.phi[a.phi]=(cnt.phi[a.phi]||0)+1;a.he.forEach(function(h){cnt.he[h]=(cnt.he[h]||0)+1})});
['phi','he'].forEach(function(ax){var box=document.querySelector('[data-ax="'+ax+'"]');
 Object.keys(cnt[ax]).sort(function(a,b){return cnt[ax][b]-cnt[ax][a]}).slice(0,ax==='phi'?10:6).forEach(function(v){var b=document.createElement('button');b.className='chip';b.setAttribute('data-v',v);b.textContent=v+' ('+cnt[ax][v]+')';box.appendChild(b)})});
document.querySelectorAll('.chips').forEach(function(box){box.addEventListener('click',function(e){var b=e.target.closest('.chip');if(!b)return;var ax=box.getAttribute('data-ax'),v=b.getAttribute('data-v');F[ax]=F[ax]===v?'':v;
 box.querySelectorAll('.chip').forEach(function(x){x.classList.toggle('on',x.getAttribute('data-v')===F[ax])});upd()})});
$('fx').onclick=function(){F={phi:'',he:''};document.querySelectorAll('.chip').forEach(function(x){x.classList.remove('on')});upd()};
$('bF').onclick=function(){$('dr').classList.toggle('open')};
/* ---------- lớp 🌡️ Áp lực xuất/âm (ƯỚC TÍNH từ cảnh báo sẵn có, chưa nối WMS) ---------- */
var AP=(function(){var X=window.XUAT_KHO_DATA;if(!X)return null;var o={};
 function add(v,k){var c=cumOf(v);if(!c||!ST[c])return;(o[c]=o[c]||{top:0,am:0,cs:0,ov:0})[k]++}
 (X.top_nhien_lieu||[]).forEach(function(x){add(x.vitri,'top')});(X.ton_am_all||[]).forEach(function(x){add(x.vitri,'am')});(X.duoi_co_so_top||[]).forEach(function(x){add(x.vitri,'cs')});
 Object.keys(ST).forEach(function(c){if(ST[c].over){(o[c]=o[c]||{top:0,am:0,cs:0,ov:0}).ov=ST[c].over}});
 var mx=0;Object.keys(o).forEach(function(c){var q=o[c];q.sc=q.top+2*q.am+q.cs+2*q.ov;if(q.sc>mx)mx=q.sc});o._max=mx;return o})();
/* ---------- bản đồ nước ---------- */
var EX={td:'📊 <b>Tiến độ ô</b> mỗi cụm = số ô định khu đã có ít nhất 1 vật tư trong dữ liệu / tổng ô của cụm (theo 1.562 ô). Chỉ là ước tính: ô đã kiểm mà trống và phần các bạn 2k3 làm chưa được tính.',ap:'🌡️ <b>Áp lực xuất/âm</b> — <i>ước tính từ cảnh báo sẵn có, chưa nối WMS</i>. Điểm mỗi cụm = Top 60 xuất nhiều (×1) + Tồn âm (×2) + Dưới cơ số (×1) + ô vượt tải (×2), so với cụm cao nhất. Cụm không có dữ liệu = 0.',kg:'⚖️ <b>Tải trọng ước tính</b> mỗi cụm / sức chịu cụm (7 tầng). Chỉ gồm dòng KK đã kiểm; chưa kiểm = nước 0%.',box:'📦 <b>Tỉ trọng box</b> theo bản vẽ v5 (so với cụm đông nhất = '+maxBox+' box).',den:'🧱 <b>Độ đặc KK</b> = số dòng KK trên mỗi box (so với cụm đặc nhất). Cụm 0% = chưa kiểm.'};
function lvl(c){var s=ST[c];if(mode==='td'){var T=(window.KHO_TIEN_DO&&window.KHO_TIEN_DO[c])||{d:0,n:0},pt=T.n?Math.round(T.d/T.n*100):0;return{p:pt,t:T.d+'/'+T.n,s:pt+'%',c:pt>=75?'lg':(pt>=25?'la':(pt>0?'lc':'lr'))}}if(mode==='ap'){var q=(AP&&AP[c])||{sc:0,top:0,am:0,cs:0,ov:0},mxa=AP?AP._max:0,pa=mxa?Math.round(q.sc/mxa*100):0;return{p:pa,t:q.sc?String(q.sc):'0',s:q.sc?((q.am?q.am+'âm ':'')+(q.cs?q.cs+'cs ':'')+(q.top?q.top+'top':'')).trim()||'—':'—',c:pa>=75?'lr':(pa>=35?'la':'lg')}}if(mode==='kg'){var p=s.cap?Math.min(100,Math.round(s.kg/s.cap*100)):0;return{p:p,t:p+'%',s:s.n?s.kg+'kg':'—',c:p>=80?'lr':(p>=50?'la':'lg')}}
 if(mode==='box'){var p2=maxBox?Math.round(s.box/maxBox*100):0;return{p:p2,t:s.box+'b',s:s.n?s.n+'d':'—',c:p2>=75?'lr':(p2>=35?'la':'lc')}}
 var p3=maxDen?Math.round(s.den/maxDen*100):0;return{p:p3,t:s.n?(Math.round(s.den*10)/10)+'/b':'0',s:s.n?s.n+'d':'—',c:p3>=75?'lr':(p3>=35?'la':'lg')}}
function fold(s){return String(s||'').toLowerCase().replace(/đ/g,'d').normalize('NFD').replace(/[\u0300-\u036f]/g,'')}
function qmatch(r,q){var h=fold(r.kk+' '+r.ten+' '+r.vt+' '+(r.sku||'')+' '+(r.model||'')),ts=fold(q).split(/\s+/).filter(Boolean);for(var i=0;i<ts.length;i++)if(h.indexOf(ts[i])<0)return false;return true}
function drawMap(){var q=$('q').value.trim().toLowerCase(),hit={};
 if(q)rows.forEach(function(r){if(qmatch(r,q)){var c=cumOf(r.vt);if(c)hit[c]=1}});
 function bay(c){var m=lvl(c),s=ST[c],sel=selC?selC===c:(selA&&aisleOf(c)===selA);
  return '<button type="button" class="bay'+(DASH[c]?' dash':'')+(sel?' sel':'')+(hit[c]?' hit':'')+'" data-c="'+c+'"><div class="liq '+m.c+'" style="height:'+m.p+'%"></div>'+(s.over?'<span class="al">⚠'+s.over+'</span>':'')+'<div class="bc"><div class="bn">'+c+'</div><div class="bp">'+esc(m.t)+'</div><div class="bs">'+esc(m.s)+'</div></div></button>'}
 $('r1').innerHTML=R1.map(bay).join('');$('r2').innerHTML=R2.map(bay).join('');$('r3').innerHTML=R3.map(bay).join('')+'<div class="bay" style="opacity:.5;cursor:default"><div class="bc"><div class="bn">Khu phụ</div><div class="bs">chưa có dữ liệu</div></div></div>';
 $('ex').innerHTML=EX[mode];var pk=$('pk');if(selC||selA){pk.style.display='inline-flex';pk.textContent='Đang xem: '+(selC||selA);$('bAll').style.display='inline-flex'}else{pk.style.display='none';$('bAll').style.display='none'}}
function pick(a,c){selA=a;selC=c||null;upd();hint()}
['r1','r2','r3'].forEach(function(id){$(id).addEventListener('click',function(e){var b=e.target.closest('.bay[data-c]');if(b)pick(aisleOf(b.getAttribute('data-c')),b.getAttribute('data-c'))})});
document.querySelectorAll('.lm').forEach(function(b){b.onclick=function(){mode=b.getAttribute('data-m');document.querySelectorAll('.lm').forEach(function(x){x.classList.toggle('on',x===b)});$('bAp').classList.remove('on');$('bTd').classList.remove('on');upd()}});
/* TODO (nợ): lớp 🌡️ Áp lực xuất/âm — chờ CSV: Ma_KK, Vi_tri, Top60, Ton_am, Duoi_co_so, Tai_trong_kg.
   Gom Vi_tri lên cụm (F1.1) / dãy (F1); điểm 0–100 = chuẩn hoá(Top60 + Tồn âm + Dưới cơ số + ô quá tải kg). Tính lúc chạy, không ghi vào dữ liệu. */
$('bTd').onclick=function(){mode='td';document.querySelectorAll('.lm').forEach(function(x){x.classList.remove('on')});$('bAp').classList.remove('on');$('bTd').classList.add('on');upd()};
$('bAp').onclick=function(){if(!AP){$('ex').innerHTML='🔒 Chưa có dữ liệu xuất kho (xuat_kho_data.js).';return}mode='ap';document.querySelectorAll('.lm').forEach(function(x){x.classList.remove('on')});$('bTd').classList.remove('on');$('bAp').classList.add('on');upd()};
$('bZoom').onclick=function(){var z=$('secMap').classList.toggle('zoomtxt');$('bZoom').setAttribute('aria-pressed',z);$('bZoom').textContent=z?'🗺️ Toàn cảnh':'🔍 Rõ chữ'};
$('bAll').onclick=function(){selA=selC=null;upd()};$('bI').onclick=function(){$('lg').classList.toggle('open')};
/* ---------- Mandala ---------- */
function colr(a){return a.load>=60?'#fb7185':(a.sec==='Xanh'?'#38bdf8':(a.sec==='Vàng'?'#fbbf24':'#c084fc'))}
var INNER=[['🧭','Chỉ đường','tim_duong.html'],['🔎','Truy xuất','truy_xuat_serial_nhap.html'],['🔷','Hologram','hologram.html#KK-0137'],['🧊','Kho 3D','kho_3D_three.html'],['🧩','15-Puzzle','ma_tran_lyoko_15_puzzle.html'],['🦉','Từ điển','tu_dien.html']];
var CORN=[['Thế Tam Nguyên','tam_nguyen_3_thien_ha.html',70,70],['Radar Tiên Tri','radar_tien_tri.html',730,70],['Trạm Không Gian','tram_khong_gian.html',70,730],['Chân Trời 12/12','chan_troi_su_kien_nhap.html',730,730]];
function pol(r,deg){var a=(deg-90)*Math.PI/180;return[400+r*Math.cos(a),400+r*Math.sin(a)]}
function drawMand(){var p=[];p.push('<defs><radialGradient id="bh" cx="50%" cy="50%" r="50%"><stop offset="0" stop-color="#000"/><stop offset=".7" stop-color="#030712"/><stop offset=".93" stop-color="#38bdf8" stop-opacity=".8"/><stop offset="1" stop-color="#38bdf8" stop-opacity="0"/></radialGradient></defs>');
 [92,166,250,326].forEach(function(r,i){p.push('<circle cx="400" cy="400" r="'+r+'" fill="none" stroke="'+(i%2?'#818cf8':'#38bdf8')+'" stroke-opacity=".28" stroke-width="1.2"/>')});
 var g='<g class="cw">';for(var k=0;k<12;k++){var a=pol(100,k*30),b=pol(324,k*30);g+='<line x1="'+a[0].toFixed(1)+'" y1="'+a[1].toFixed(1)+'" x2="'+b[0].toFixed(1)+'" y2="'+b[1].toFixed(1)+'" stroke="#818cf8" stroke-opacity=".18"/>'}p.push(g+'</g>');
 p.push('<circle class="cc" cx="400" cy="400" r="134" fill="none" stroke="#38bdf8" stroke-opacity=".48" stroke-width="2" stroke-dasharray="14 8 4 8"/>');
 CORN.forEach(function(c){p.push('<a href="'+c[1]+'"><g class="mn"><rect x="'+(c[2]-62)+'" y="'+(c[3]-26)+'" width="124" height="52" rx="12" fill="#0b1226" stroke="#a78bfa" stroke-opacity=".7"/><text x="'+c[2]+'" y="'+(c[3]+6)+'" text-anchor="middle" fill="#e9d5ff" font-size="15" font-weight="700">'+esc(c[0])+'</text></g></a>')});
 INNER.forEach(function(t,i){var q=pol(166,i*60);p.push('<a href="'+t[2]+'"><g class="mn"><circle cx="'+q[0].toFixed(1)+'" cy="'+q[1].toFixed(1)+'" r="34" fill="#0b1226" stroke="#2dd4bf" stroke-opacity=".8"/><text x="'+q[0].toFixed(1)+'" y="'+(q[1]-2).toFixed(1)+'" text-anchor="middle" font-size="22">'+t[0]+'</text><text x="'+q[0].toFixed(1)+'" y="'+(q[1]+17).toFixed(1)+'" text-anchor="middle" fill="#ccfbf1" font-size="11" font-weight="700">'+esc(t[1])+'</text></g></a>')});
 AIS.forEach(function(a,i){var q=pol(300,i*30),sel=selA===a.id,c=colr(a);p.push('<g class="mn" data-a="'+a.id+'"><circle cx="'+q[0].toFixed(1)+'" cy="'+q[1].toFixed(1)+'" r="'+(sel?40:34)+'" fill="#0b1226" stroke="'+c+'" stroke-width="'+(sel?4:2)+'"/><text x="'+q[0].toFixed(1)+'" y="'+(q[1]-1).toFixed(1)+'" text-anchor="middle" fill="#fff" font-size="21" font-weight="800">'+a.id+'</text><text x="'+q[0].toFixed(1)+'" y="'+(q[1]+17).toFixed(1)+'" text-anchor="middle" fill="'+c+'" font-size="12" font-weight="700">'+a.box+'b</text></g>')});
 p.push('<g class="mn" data-a=""><circle cx="400" cy="400" r="92" fill="url(#bh)" stroke="#38bdf8" stroke-width="3"/><text x="400" y="392" text-anchor="middle" fill="#fff" font-size="19" font-weight="800">Toàn kho</text><text x="400" y="416" text-anchor="middle" fill="#7dd3fc" font-size="15" font-weight="700">'+totBox+' box</text><text x="400" y="436" text-anchor="middle" fill="#94a3b8" font-size="12">'+totN+' dòng KK</text></g>');
 $('sv').innerHTML=p.join('');$('mf').textContent='Đang chọn: '+(selA||'Toàn kho')}
$('sv').addEventListener('click',function(e){var g=e.target.closest('[data-a]');if(!g)return;var a=g.getAttribute('data-a');if(a===''){selA=selC=null}else{selA=a;selC=null}upd();hint()});
/* ---------- danh sách + thống kê ---------- */
function drawList(){var q=$('q').value.trim().toLowerCase(),out=[];
 rows.forEach(function(r){var c=cumOf(r.vt);if(!c)return;if(selC&&c!==selC)return;if(!selC&&selA&&aisleOf(c)!==selA)return;if(q){if(/^f\d+(\.\d+){3}$/.test(q)){if(String(r.vt).toLowerCase()!==q)return}else if(!qmatch(r,q))return}if(!fOK(r))return;if(!bOK(r))return;out.push(r)});
 $('rb').textContent=out.length+' dòng';var fc=(F.phi?1:0)+(F.he?1:0);$('fc').textContent=fc?'('+fc+')':'';
 $('ls').innerHTML=out.slice(0,80).map(function(r){return '<a class="it" href="index.html#'+esc(r.kk)+'"><b>'+esc(r.kk)+'</b> · '+esc(r.ten)+'<br><small>'+esc(r.vt)+' · SL '+esc(r.sl)+' '+esc(r.dvt||'')+'</small> <span class="qv" role="button" tabindex="0" data-kk="'+esc(r.kk)+'">👁 Xem nhanh</span></a>'}).join('')+(out.length>80?'<div class="sub">… còn '+(out.length-80)+' dòng, thu hẹp bằng ô tìm kiếm.</div>':'')||'<div class="sub">Không có dòng nào khớp.</div>'}
function drawStats(){var a=AIS.filter(function(x){return x.id===selA})[0];
 if(!a){var ov=AIS.reduce(function(s,x){return s+x.over},0);$('bs').innerHTML='<b>Toàn kho</b><div class="row" style="margin-top:6px"><span class="pill">'+totBox+' box</span><span class="pill">'+totN+' dòng KK</span><button type="button" class="pill" id="ovBtn" style="color:#fb7185;cursor:pointer;border:1px solid #fb7185;background:transparent;min-height:36px">⚠ '+ov+' ô vượt tải ước tính · chạm để xem danh sách</button></div><div id="ovList"></div><div class="sub" style="margin-top:6px">Chạm một dãy trên Mandala hoặc một cụm trên bản đồ để xem chi tiết.</div>';var ob=$('ovBtn');if(ob)ob.onclick=showOver;return}
 $('bs').innerHTML='<b>Dãy '+a.id+'</b> <span class="pill">'+a.sec+'</span><div class="row" style="margin-top:6px"><span class="pill">'+a.box+' box</span><span class="pill">'+a.n+' dòng KK</span><span class="pill">⚖️ '+a.kg+'/'+a.cap+' kg ('+a.load+'%)</span>'+(a.over?'<span class="pill" style="color:#fb7185">⚠ '+a.over+' ô vượt tải</span>':'')+'</div><div class="row" style="margin-top:8px"><button type="button" class="btn" id="goMap">🌊 Xem bản đồ nước dãy '+a.id+'</button><button type="button" class="btn" id="goList">📋 Danh sách vật tư dãy '+a.id+'</button><a class="btn" href="index.html?tc=1#'+a.id+'" style="text-decoration:none">🔎 Tra cứu</a>'+(a.over?'<button type="button" class="btn" id="goOv" style="color:#fb7185">⚠ '+a.over+' ô vượt tải</button>':'')+'</div><div class="sub" style="margin-top:8px">▦ Mở các ô kệ của từng cụm (chạm một ô sẽ vào thẳng thẻ ô đó):</div><div class="row" style="margin-top:4px">'+['.1','.2','.3'].filter(function(x){return ST[a.id+x]}).map(function(x){var c=a.id+x;return '<a class="btn" style="text-decoration:none" href="index.html?tc=1#'+c.replace(/\./g,'-')+'">▦ '+c+'</a>'}).join('')+'</div><div id="ovList"></div>';
 var g1=$('goMap'),g2=$('goList'),g3=$('goOv');if(g1)g1.onclick=function(){goTo('secMap')};if(g2)g2.onclick=function(){goTo('rb')};if(g3)g3.onclick=showOver}
function goTo(id){var e=$(id);if(e)try{e.scrollIntoView({behavior:'smooth',block:'start'})}catch(x){e.scrollIntoView()}}
function showOver(){var arr=Object.keys(OVC).filter(function(l){return !selA||aisleOf(OVC[l].c)===selA}).sort(function(a,b){return OVC[b].pct-OVC[a].pct}),o=$('ovList');if(!o)return;
 o.innerHTML='<div class="sub" style="margin:8px 0 4px">'+arr.length+' ô vượt tải ước tính'+(selA?' ở dãy '+selA:' toàn kho')+' (chạm một ô để xem vật tư trong ô):</div>'+arr.map(function(l){return '<a class="it" href="index.html?tc=1#'+esc(l.replace(/\./g,'-'))+'"><b>'+esc(l)+'</b> · ~'+OVC[l].pct+'% sức chịu<br><small>cụm '+esc(OVC[l].c)+' · ước tính, cần kiểm tra thực tế</small></a>'}).join('');try{o.scrollIntoView({behavior:'smooth',block:'nearest'})}catch(x){}}

/* ---------- chỉ báo chạm dãy: mũi tên chỉ xuống chi tiết ---------- */
function hint(){var b=$('bs'),p=$('dnPill');if(!p)return;if(!(selA||selC)){p.hidden=true;return}
 p.textContent='⬇ Xem chi tiết '+(selC||selA);p.hidden=false;b.classList.remove('flash');void b.offsetWidth;b.classList.add('flash');
 var r=b.getBoundingClientRect();if(r.bottom>innerHeight-70||r.top<0){try{b.scrollIntoView({behavior:'smooth',block:'nearest'})}catch(x){}}}
(function(){var p=$('dnPill');if(!p)return;p.onclick=function(){goTo('bs');p.hidden=true};
 addEventListener('scroll',function(){if(p.hidden)return;var r=$('bs').getBoundingClientRect();if(r.top>=0&&r.bottom<=innerHeight-60)p.hidden=true},{passive:true})})();
/* ---------- nhóm nút lọc (bento) ---------- */
function phiOf(r){var m=String(r.ten||'').replace(',','.').match(/(?:Ø|phi\s*|Φ|ø)\s?(\d+(?:\.\d+)?)/i);return m?m[1]:null}
function renOf(r){var m=String(r.ten||'').match(/\b(G\s?\d\/\d|R\s?\d\/\d|NPT\s?\d\/\d|M\d+(?:\s?[x×]\s?[\d.]+)?)\b/i);return m?m[1].replace(/\s/g,'').toUpperCase():null}
var BG={type:{t:'📦 Loại box',f:function(r){return r.type||null}},ren:{t:'🔩 Cỡ ren',f:renOf},phi:{t:'⭕ Kích thước Ø',f:phiOf},st:{t:'🚦 Trạng thái',f:function(r){var o=[];if(String(r.ai||'').indexOf('Cần xác nhận')>=0)o.push('Cần xác nhận');if(OVC[r.vt])o.push('Ô quá tải');return o.length?o:null}}};
var BSEL={type:{},ren:{},phi:{},st:{}};
function vals(g,r){var v=BG[g].f(r);return v==null?[]:(v instanceof Array?v:[v])}
function bOK(r){for(var g in BSEL){var ks=Object.keys(BSEL[g]);if(!ks.length)continue;var vs=vals(g,r);if(!ks.some(function(k){return vs.indexOf(k)>=0}))return false}return true}
function drawBento(){var h='',n=0;
 Object.keys(BG).forEach(function(g){var cnt={};rows.forEach(function(r){if(!cumOf(r.vt))return;vals(g,r).forEach(function(v){cnt[v]=(cnt[v]||0)+1})});
  var ks=Object.keys(cnt).sort(function(a,b){return g==='phi'?(+a)-(+b):(cnt[b]-cnt[a])});if(g==='ren')ks=ks.slice(0,14);if(g==='phi')ks=ks.filter(function(k){return cnt[k]>=2}).slice(0,16);
  var act=Object.keys(BSEL[g]).length;n+=act;
  h+='<details class="bg" data-g="'+g+'"'+(act?' open':'')+'><summary>'+BG[g].t+(act?' <span class="pill">'+act+'</span>':'')+'</summary><div class="chips">'+ks.map(function(k){return '<button type="button" class="chip'+(BSEL[g][k]?' on':'')+'" data-g="'+g+'" data-v="'+esc(k)+'">'+esc(k)+' <small>'+cnt[k]+'</small></button>'}).join('')+'</div></details>'});
 $('bg').innerHTML=h;$('bn').textContent=n?n+' bộ lọc':'';$('bx').style.display=n?'':'none'}
$('bg').addEventListener('click',function(e){var b=e.target.closest('button.chip');if(!b)return;var g=b.getAttribute('data-g'),v=b.getAttribute('data-v');if(BSEL[g][v])delete BSEL[g][v];else BSEL[g][v]=1;var open=[];Array.prototype.forEach.call($('bg').querySelectorAll('details[open]'),function(d){open.push(d.getAttribute('data-g'))});upd();Array.prototype.forEach.call($('bg').querySelectorAll('details'),function(d){if(open.indexOf(d.getAttribute('data-g'))>=0)d.open=true})});
$('bx').onclick=function(){BSEL={type:{},ren:{},phi:{},st:{}};upd()};
window.MANDALA_REDRAW=function(){upd()};
window.MANDALA_API={ovc:function(){return OVC},pick:function(a,c){pick(a,c)},cumOf:cumOf,aisleOf:aisleOf,setQ:function(v){$('q').value=v;upd()},goTo:function(id){goTo(id)},rows:function(){return rows}};
function upd(){drawMap();drawMand();drawList();drawStats();drawBento()}
$('q').addEventListener('input',upd);
function goSearch(heard){upd();var q=$('q').value.trim(),st=$('qst');try{$('q').blur()}catch(e){}
 if(!q){st.style.display='none';return}
 var n=($('rb')&&$('rb').textContent)||'',m=/^KK-?(\d{1,4})$/i.exec(q),kk=m?'KK-'+('0000'+m[1]).slice(-4):'',link=kk?' · <a href="index.html#'+kk+'" style="color:#7dd3fc">Mở thẻ '+kk+' →</a>':'';
 st.innerHTML=(typeof heard==='string'&&heard?'🎙️ Đã nghe: “'+heard.replace(/[<>&]/g,'')+'” → ':'🔎 ')+'Tìm “'+q.replace(/[<>&]/g,'')+'”: '+(n?'<b>'+n+'</b> kết quả':'xem danh sách bên dưới')+link+' · <a href="#secRes" id="qgo" style="color:#7dd3fc">xuống Kết quả ↓</a>';st.style.display='block';
 function sc(){var r=document.getElementById('secRes');if(r)r.scrollIntoView({behavior:'smooth',block:'start'})}
 sc();setTimeout(sc,350);
 if(typeof heard==='string'&&heard){var one=$('ls').querySelectorAll('a.it');if(one.length===1){st.innerHTML+=' · <b>chỉ có 1 dòng</b>, đang mở thẻ…';setTimeout(function(){location.href=one[0].getAttribute('href')},900)}}}
var lastGo=0;function go1(){var now=Date.now();if(now-lastGo<400)return;lastGo=now;goSearch()}
$('q').addEventListener('keydown',function(e){if(e.key==='Enter'||e.keyCode===13||e.key==='Go'||e.key==='Search'){e.preventDefault();go1()}});
$('q').addEventListener('keyup',function(e){if(e.key==='Enter'||e.keyCode===13)go1()});
$('q').addEventListener('search',go1);
$('bGo').addEventListener('click',go1);$('bGo').addEventListener('touchend',function(e){e.preventDefault();go1()});
/* ---------- giọng nói (nếu trình duyệt hỗ trợ) ---------- */
(function(){var SR=window.SpeechRecognition||window.webkitSpeechRecognition,b=$('bMic'),st=$('qst');b.hidden=false;
 var FIX=[[/điều ước|điều nối|đầu nói|đầu nổi|đầu nôi|điều nôi/g,'đầu nối'],[/khi nén|khí lén|khí lên|khí nên|khí nem/g,'khí nén'],[/xy lanh|xylanh|xilanh|sy lanh/g,'xi lanh'],[/(ren|phi|đường kính)\s+mười hai/g,'$1 12'],[/(ren|phi|đường kính)\s+mười/g,'$1 10'],[/(ren|phi|đường kính)\s+năm/g,'$1 5'],[/(ren|phi|đường kính)\s+sáu/g,'$1 6'],[/(ren|phi|đường kính)\s+tám/g,'$1 8']];
 function fix(s){s=String(s||'').toLowerCase();FIX.forEach(function(f){s=s.replace(f[0],f[1])});return s}
 function say(h){st.innerHTML=h;st.style.display='block'}
 b.onclick=function(){if(!SR){say('🎙️ Trình duyệt này (Safari iPhone) chưa hỗ trợ nói vào ô tìm. Cách khác: bấm vào ô tìm, rồi bấm biểu tượng 🎤 trên bàn phím iPhone để đọc, xong bấm Tìm.');return}
  try{var r=new SR();r.lang='vi-VN';r.interimResults=false;r.maxAlternatives=1;
   r.onstart=function(){say('🎙️ Đang nghe… hãy nói rõ từng chữ, ví dụ “đầu nối khí nén”.')};
   r.onresult=function(e){var raw=e.results[0][0].transcript,f=fix(raw);$('q').value=f;goSearch(raw)};
   r.onerror=function(e){var m={'not-allowed':'Chưa cho phép micro: vào Cài đặt trình duyệt → Micro → Cho phép, rồi thử lại.','service-not-allowed':'Chưa cho phép micro cho trang này.','no-speech':'Không nghe thấy tiếng. Bấm 🎤 và nói lại nhé.','audio-capture':'Không thấy micro.','network':'Mạng yếu nên không nhận dạng được.'};say('🎙️ '+(m[e.error]||'Không nghe được ('+e.error+'). Bạn gõ tay hoặc dùng 🎤 trên bàn phím nhé.'))};
   r.start()}catch(x){say('🎙️ Không mở được micro. Bạn gõ tay hoặc dùng 🎤 trên bàn phím iPhone nhé.')}}})();
/* ---------- công cụ ---------- */
var TOOLS={'1️⃣ Vận hành':[['🏙️','Thành Phố Kho v2 (liền mạch)','thanh_pho_kho_lien_mach_v2.html','5 trạm · số liệu tính từ dữ liệu'],['🧭','Kho 3D · chỉ đường','kho_3D_three.html','đi bộ tới ô đích'],['🗺️','Bản đồ & chỉ đường','tim_duong.html','la bàn, khoá mục tiêu'],['📦','Thẻ vật tư','index.html','nhật ký xuất nhập'],['🧺','Lấy nhiều món một chuyến','lay_hang_nhap.html','lộ trình ngắn nhất'],['📖','Tìm theo ngoại quan','tim_kiem_nhap.html','màu · bề mặt · vật liệu'],['🧬','Thẻ Cha & Nhập nhanh','the_cha_nhap.html','nháp'],['⏳','Hàng chờ F12.1','hang_cho_f12_1.html','nháp'],['🔎','Truy xuất PN · Serial','truy_xuat_serial_nhap.html','nháp'],['🧾','Phiếu lấy hàng khẩn','phieu_khan_cap_nhap.html','nháp'],['📅','Lấy cái nào trước','fefo_nhap.html','HSD · FIFO (nháp)']],
'2️⃣ 3D & Tiên tri':[['🔷','Thư viện Hologram','thu_vien_hologram.html','342 món dựng được'],['🦾','Siêu thú vật tư · combo 3D','sieu_thu_combo.html','ghép theo Ø/ren + tồn kho'],['⚡','Điện kho 3D','kho_3D_three.html#dien=1','thiết bị điện, dây, đèn'],['🔌','Điện kho (nhập liệu)','dien_kho_nhap.html','nháp · ghi thiết bị điện'],['🔷','Hologram','hologram.html#KK-0137','xem hình xoay'],['🌌','Thế Tam Nguyên','tam_nguyen_3_thien_ha.html','thiết bị ↔ kho ↔ WMS'],['📡','Radar Tiên Tri','radar_tien_tri.html','dự báo vật tư sắp cần'],['🛰️','Trạm Không Gian','tram_khong_gian.html','xuất kho'],['🕳️','Chân Trời Sự Kiện','chan_troi_su_kien_nhap.html','nháp'],['🧩','Ma trận Lyoko · 15-Puzzle','ma_tran_lyoko_15_puzzle.html','nháp'],['🚀','Phi thuyền kho','spaceship_mode.html','nháp'],['🛰️','Kho không gian 3D · Thư viện ảnh','kho_khong_gian_nhap.html','LoD chống đè · tầm với (nháp)'],['🌠','Kế hoạch vũ trụ','ke_hoach_vu_tru.html','quỹ đạo · giãn nở'],['✨','6 công cụ vũ trụ','vu_tru_bo_sung_nhap.html','nháp']],
'3️⃣ Phòng Lab':[['🧭','Kiểm kê nhanh · Tra ren/phi','kiem_ke_nhanh.html','quy trình, checklist, bảng ren mét–inch'],['🔗','Nối KK ↔ mã sổ KTBT (demo)','noi_ma_wms.html','gợi ý theo model/tên, chưa xác nhận'],['❓','Câu hỏi mở (kết thúc mở)','cau_hoi_mo.html','AI trả lời trước · không chặn việc'],['👻','Bóng ma thợ săn','thong_ke_tra_cuu.html','từ khoá tìm không ra'],['⚛️','Cố vấn vị trí','co_van_vi_tri.html','nặng dưới nhẹ trên'],['☯','Phân tích ô kệ','phan_tich_nhap.html','entropy · đổ nước (nháp)'],['📐','Không gian chết','khong_gian_chet_nhap.html','nháp'],['🩺','Bác sĩ khám kệ','danh_gia_tang.html','box so với tầng'],['🔒','Khoá ô & tem','khu_tu_tri_nhap.html','F11/F12'],['🕯️','Em của ngày hôm qua','vat_tu_qua_khu.html','ngưng/đứt hàng'],['🦉','Cú Từ Điển','tu_dien.html','tên dân gian → tên thật'],['🐾','Vườn thú cưng','cam_nang_pets.html','nháp'],['🐝','Linh vật của kho','linh_vat.html','nháp'],['🏋️','Nhà huấn luyện','nha_huan_luyen_nhap.html','nháp']]};
var grp='all';function drawTools(){var tot=0;Object.keys(TOOLS).forEach(function(k){tot+=TOOLS[k].length});
 var f='<button class="btn'+(grp==='all'?' on':'')+'" data-g="all">Tất cả ('+tot+')</button>'+Object.keys(TOOLS).map(function(k){return '<button class="btn'+(grp===k?' on':'')+'" data-g="'+esc(k)+'">'+k+' ('+TOOLS[k].length+')</button>'}).join('');$('tf').innerHTML=f;
 $('tb').innerHTML=Object.keys(TOOLS).filter(function(k){return grp==='all'||grp===k}).map(function(k){return '<div class="sub" style="margin-top:10px"><b>'+k+'</b></div><div class="tg">'+TOOLS[k].map(function(t){return '<a class="tile" href="'+t[2]+'"><span class="i">'+t[0]+'</span><span><b>'+esc(t[1])+'</b><small>'+esc(t[3])+'</small></span></a>'}).join('')+'</div>'}).join('')}
$('tf').addEventListener('click',function(e){var b=e.target.closest('[data-g]');if(b){grp=b.getAttribute('data-g');drawTools()}});
/* ---------- bầu trời & hiệu ứng ---------- */
var cv=$('sky'),cx=cv.getContext('2d'),sky=true,st=[],tick=0;for(var i=0;i<120;i++)st.push({x:Math.random(),y:Math.random(),r:.5+Math.random()*1.4,ph:Math.random()*6.28,sp:.01+Math.random()*.02,h:Math.random()>.74?'#7dd3fc':(Math.random()>.5?'#fde68a':'#fff')});
function rs(){var d=Math.min(window.devicePixelRatio||1,2);cv.width=Math.round(innerWidth*d);cv.height=Math.round(innerHeight*d);cx.setTransform(d,0,0,d,0,0)}rs();addEventListener('resize',rs);
function ds(){if(!sky||document.body.classList.contains('no-anim'))return;tick++;cx.clearRect(0,0,innerWidth,innerHeight);st.forEach(function(s){cx.globalAlpha=.28+.62*((Math.sin(tick*s.sp+s.ph)+1)/2);cx.fillStyle=s.h;cx.beginPath();cx.arc(s.x*innerWidth,s.y*innerHeight,s.r,0,6.283);cx.fill()});cx.globalAlpha=1;requestAnimationFrame(ds)}ds();
$('bSky').onclick=function(){sky=!sky;document.body.classList.toggle('sky-off',!sky);this.classList.toggle('on',sky);this.textContent=sky?'🌌 Bầu trời: BẬT':'🌑 Bầu trời: TẮT';if(sky)ds()};
var sp=true;$('bSpin').onclick=function(){sp=!sp;this.classList.toggle('on',sp);this.textContent=sp?'💫 Xoay: BẬT':'⏸ Xoay: TẮT';document.body.classList.toggle('no-spin',!sp)};
$('bAnim').onclick=function(){var on=document.body.classList.toggle('no-anim');this.classList.toggle('on',on);this.textContent=on?'▶ Bật hiệu ứng':'⏸ Tắt hiệu ứng';if(!on)ds()};
/* chọn theo hash: #F1-1-2 → dãy/cụm */
var h=(location.hash||'').match(/^#(F\d+)(?:-(\d))?/);if(h){selA=h[1];if(h[2])selC=h[1]+'.'+h[2]}
upd();drawTools();
})();
