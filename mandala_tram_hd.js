/* mandala_tram_hd.js — 🚨 Trạm Hành Động (cột trái Mandala). Thiết kế nháp: Antigravity; nối dữ liệu thật: Acc1 25/12.
   Mọi số tính động từ repo (OVC của mandala_kho.js, KHO_VITRI, KHO_DATA); KHÔNG có số cứng. Chỉ đọc, không ghi dữ liệu. */
(function(){
var A=window.MANDALA_API,box=document.getElementById('secTram');if(!A||!box)return;
function esc(s){return String(s==null?'':s).replace(/[&<>"]/g,function(c){return{'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]})}
var css=document.createElement('style');css.textContent='#secTram{border-color:rgba(103,232,249,.38)}#secTram h3{margin:0;font-size:1rem}.th-sec{background:rgba(7,12,26,.78);border:1px solid rgba(148,163,184,.18);border-radius:12px;padding:10px;margin-top:10px}.th-t{font-weight:800;color:#fde68a;font-size:.92rem;margin-bottom:6px}.th-grid{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:8px}@media(max-width:520px){.th-grid{grid-template-columns:1fr}}.th-c{background:rgba(16,25,48,.92);border:1px solid rgba(251,191,36,.45);border-radius:11px;padding:8px 10px;min-width:0}.th-c.crit{border-color:rgba(251,113,133,.55)}.th-c b{font-size:.95rem}.th-bar{height:5px;border-radius:99px;background:rgba(255,255,255,.1);overflow:hidden;margin:5px 0}.th-bar i{display:block;height:100%;background:linear-gradient(90deg,#f59e0b,#ef4444)}.th-b{display:flex;flex-wrap:wrap;gap:4px;margin-top:5px}.th-b a,.th-b button{font:inherit;font-size:.78rem;padding:5px 8px;min-height:32px;border-radius:8px;border:1px solid rgba(103,232,249,.3);background:rgba(16,26,50,.9);color:#e5eefc;text-decoration:none;cursor:pointer}.th-n{padding:8px 10px;border-radius:10px;background:rgba(15,24,46,.86);border:1px solid rgba(56,189,248,.18);margin-bottom:6px;font-size:.85rem}.th-q{display:grid;grid-template-columns:96px 1fr;gap:10px}@media(max-width:420px){.th-q{grid-template-columns:1fr}}.th-p{width:96px;height:96px;border-radius:12px;border:1px solid rgba(103,232,249,.3);background:#050b18;display:grid;place-items:center;overflow:hidden;font-size:2rem}.th-p img{width:100%;height:100%;object-fit:cover}.qv{display:inline-block;margin-left:6px;font-size:.75rem;color:#7dd3fc;border:1px solid rgba(125,211,252,.4);border-radius:7px;padding:1px 6px}';document.head.appendChild(css);
var sel=null,all=false;
function aisle(l){var c=A.cumOf(l);return c?A.aisleOf(c):''}
function ovList(){var o=A.ovc();return Object.keys(o).map(function(l){return{l:l,c:o[l].c,pct:o[l].pct}}).sort(function(a,b){return b.pct-a.pct})}
function nextActs(){var out=[],T=window.KHO_TIEN_DO,V=window.KHO_VITRI||[],R=A.rows(),used={};R.forEach(function(r){if(r.vt)used[r.vt]=1});
 if(T){var best=null;Object.keys(T).forEach(function(c){var x=T[c];if(x.d>0&&x.d<x.n&&(!best||x.d/x.n>best.d/best.n))best=x;if(x)x.c=c});
  Object.keys(T).forEach(function(c){var x=T[c];if(x.d>0&&x.d<x.n&&(!best||x.d/x.n>=best.d/best.n)){best=x;best.c=c}});
  if(best){var nx='';for(var i=0;i<V.length;i++){if(V[i][1]===best.c&&!used[V[i][0]]){nx=V[i][0];break}}
   out.push({tag:'KIỂM KÊ TIẾP',t:'Cụm '+best.c+' còn '+(best.n-best.d)+'/'+best.n+' ô chưa có dữ liệu',d:nx?'Ô tiếp theo chưa có dữ liệu: '+nx:'',a:'<button type="button" data-pick="'+best.c+'">Mở cụm</button>'})}}
 var by={};R.forEach(function(r){var m=(r.model||'').toLowerCase();if(m.length>4)(by[m]=by[m]||[]).push(r.kk)});
 Object.keys(by).forEach(function(m){var k=by[m];if(k.length>1&&k.some(function(x){return+x.slice(3)>=9000}))out.push({tag:'CHỜ XÁC MINH',t:'Mã KK lạ cùng model: '+k.join(' · '),d:'Có thể gõ nhầm mã, cần đối chiếu tại kệ rồi báo Acc1.',a:'<a href="index.html#'+esc(k[0])+'">Mở '+esc(k[0])+'</a>'})});
 out.push({tag:'CÂU HỎI MỞ',t:'Xem các câu hỏi đang chờ trả lời',d:'',a:'<a href="cau_hoi_mo.html">Mở danh sách</a>'});return out}
function photoPick(kk){return 'img/'+kk+'.jpg'}
function render(){var L=ovList(),h='<div class="row sp"><h3>🚨 Trạm Hành Động</h3><button type="button" class="btn" id="thFold">'+(box.dataset.fold?'Mở':'Thu gọn')+'</button></div><div class="sub">Việc nóng trong kho + xem nhanh món đang chọn, không phải nhảy trang.</div>';
 if(box.dataset.fold){box.innerHTML=h;bind();return}
 h+='<div class="th-sec"><div class="row sp"><div class="th-t">🔥 '+L.length+' ô vượt tải ước tính</div>'+(L.length>4?'<button type="button" class="btn" id="thMore">'+(all?'Thu gọn':'Xem đủ '+L.length+' ô')+'</button>':'')+'</div>';
 if(!L.length)h+='<div class="sub">Chưa có dữ liệu vượt tải.</div>';else{h+='<div class="th-grid">';L.slice(0,all?L.length:4).forEach(function(o){h+='<div class="th-c'+(o.pct>=120?' crit':'')+'"><b>'+esc(o.l)+'</b> · ~'+o.pct+'% sức chịu<div class="th-bar"><i style="width:'+Math.min(100,o.pct)+'%"></i></div><small>cụm '+esc(o.c)+' · ước tính, cần kiểm tra thực tế</small><div class="th-b"><button type="button" data-map="'+esc(o.l)+'">📍 Bản đồ</button><a href="tim_duong.html#go='+encodeURIComponent(o.l)+'">🧭 Chỉ đường</a><button type="button" data-flt="'+esc(o.l)+'">🔍 Lọc ô</button></div></div>'});h+='</div>'}
 h+='</div><div class="th-sec">';
 if(!sel){h+='<div class="th-t">🎯 Việc nên làm tiếp</div>';nextActs().forEach(function(a){h+='<div class="th-n"><b>'+esc(a.tag)+'</b> · '+esc(a.t)+(a.d?'<div class="sub">'+esc(a.d)+'</div>':'')+'<div class="th-b">'+a.a+'</div></div>'});h+='<div class="sub">Chạm “👁 Xem nhanh” ở một dòng Kết quả để xem hồ sơ nhanh món đó ở đây.</div>'}
 else{var r=sel;h+='<div class="row sp"><div class="th-t">🖼️ Hồ sơ nhanh · '+esc(r.kk)+'</div><button type="button" class="btn" id="thBack">← Việc nên làm</button></div><div class="th-q"><div class="th-p" id="thPh">📦</div><div><b>'+esc(r.ten)+'</b><div class="sub">'+(r.hh?'TEM '+esc(r.hh)+' · ':'')+(r.sku?'SKU '+esc(r.sku)+' · ':'')+'Ô '+esc(r.vt)+' · Tồn '+esc(r.sl)+' '+esc(r.dvt||'')+(r.tt?' · '+esc(r.tt):'')+'</div><div class="th-b"><a href="index.html#'+esc(r.kk)+'">⚡ Xuất nhanh (mở thẻ)</a><a href="the_bai_gia_pha_nhap.html#'+esc(r.kk)+'">🃏 Thẻ bài</a><a href="kho_3D_three.html#to='+encodeURIComponent(r.vt)+'">🧊 Kho 3D</a></div></div></div>'}
 h+='</div>';box.innerHTML=h;bind();
 if(sel){var im=new Image();im.alt='';im.onload=function(){var p=document.getElementById('thPh');if(p){p.textContent='';p.appendChild(im)}};im.src=photoPick(sel.kk)}}
function bind(){var q=function(i){return document.getElementById(i)};
 if(q('thFold'))q('thFold').onclick=function(){if(box.dataset.fold)delete box.dataset.fold;else box.dataset.fold='1';render()};
 if(q('thMore'))q('thMore').onclick=function(){all=!all;render()};
 if(q('thBack'))q('thBack').onclick=function(){sel=null;render()};
 box.querySelectorAll('[data-map]').forEach(function(b){b.onclick=function(){var l=b.getAttribute('data-map'),c=A.cumOf(l);A.pick(aisle(l),c);A.goTo('secMap')}});
 box.querySelectorAll('[data-flt]').forEach(function(b){b.onclick=function(){var l=b.getAttribute('data-flt'),c=A.cumOf(l);A.pick(aisle(l),c);A.setQ(l);A.goTo('secRes')}});
 box.querySelectorAll('[data-pick]').forEach(function(b){b.onclick=function(){var c=b.getAttribute('data-pick');A.pick(A.aisleOf(c),c);A.goTo('secMap')}})}
function qv(e){var s=e.target.closest&&e.target.closest('.qv');if(!s)return;e.preventDefault();e.stopPropagation();var kk=s.getAttribute('data-kk');sel=A.rows().filter(function(r){return r.kk===kk})[0]||null;render();try{box.scrollIntoView({behavior:'smooth',block:'nearest'})}catch(x){}}
document.addEventListener('click',qv,true);document.addEventListener('keydown',function(e){if(e.key==='Enter'&&e.target.classList&&e.target.classList.contains('qv'))qv(e)},true);
render();
var ob=window.MANDALA_REDRAW;window.MANDALA_REDRAW=function(){ob&&ob();render()};
})();
