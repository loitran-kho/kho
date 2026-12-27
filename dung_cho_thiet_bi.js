/* dung_cho_thiet_bi.js — nút "⚙️ Dùng cho thiết bị" dưới KAIZEN trên thẻ vật tư (OVERLAY, KHÔNG ghi dữ liệu chính). 28/12/2026.
   BOM ngược: mỗi vật tư biết mình dùng cho máy nào. Nguồn gợi ý: phiếu OFFICE (xuat_kho_data.js) + 697 thiết bị (thiet_bi_data.js)
   + cau_noi_tb_vt.js (bảng đã duyệt, hiện đang trống). Gợi ý chỉ là SUY theo tên vật tư — chờ kỹ thuật xác nhận.
   Lưu NHÁP trên máy (localStorage kho_dung_cho_tb_v1) + Copy CSV gửi Acc1 merge vào cau_noi_tb_vt.js. */
(function(){'use strict';
var out=document.getElementById('out');if(!out||!window.MutationObserver)return;
function esc(s){return String(s==null?'':s).replace(/[&<>"']/g,function(c){return{'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]})}
var KEY='kho_dung_cho_tb_v1';
function load(){try{return JSON.parse(localStorage.getItem(KEY)||'{}')}catch(e){return{}}}
function save(o){try{localStorage.setItem(KEY,JSON.stringify(o))}catch(e){}}
var css='.dtb{margin:8px 0;border:1.5px solid #5b8def;border-radius:12px;background:#0b1635;color:#e8eeff;font-size:13px;line-height:1.45}.dtb>summary{cursor:pointer;padding:9px 12px;font-weight:800;min-height:24px}.dtb .in{padding:0 12px 12px}'+
'.dtb .row{display:flex;gap:6px;align-items:center;flex-wrap:wrap;margin:5px 0;padding:6px 8px;border-radius:8px;background:rgba(255,255,255,.06)}.dtb .row b{color:#fde68a}.dtb .row span.s{flex:1 1 140px;min-width:0}'+
'.dtb button,.dtb a.l{font:700 12px system-ui;padding:6px 11px;border-radius:999px;border:1px solid #6c7fc4;background:#16204a;color:#cfe0ff;cursor:pointer;min-height:34px;text-decoration:none;display:inline-flex;align-items:center}'+
'.dtb input{font:13px system-ui;padding:7px;border-radius:8px;border:1px solid #475569;background:#0f1a3d;color:#e8eeff;min-height:38px;box-sizing:border-box;max-width:100%}.dtb h4{margin:10px 0 3px;font-size:12.5px;color:#9fb0d6}'+
'.dtb .tg{font-size:11px;padding:1px 7px;border-radius:999px;background:#3a2a00;color:#ffe27a}.dtb .w{margin:6px 0;padding:6px 9px;border-radius:8px;background:rgba(251,191,36,.12);border:1px solid rgba(251,191,36,.4);font-size:12px}.dtb .m{font-size:12px;color:#9fb0d6;margin-top:6px}';
var st=document.createElement('style');st.textContent=css;document.head.appendChild(st);
function N(s){return String(s||'').toUpperCase().replace(/[^A-Z0-9]/g,'')}
function Nx(s){return String(s||'').toUpperCase().replace(/-/g,'X').replace(/[^A-Z0-9]/g,'')}
var loaded=false,loading=false,waiters=[];
function lazy(cb){if(loaded)return cb();waiters.push(cb);if(loading)return;loading=true;var left=2;
 ['xuat_kho_data.js','thiet_bi_data.js'].forEach(function(f){var s=document.createElement('script');s.src=f;s.charset='utf-8';s.onload=s.onerror=function(){if(--left===0){loaded=true;var w=waiters;waiters=[];w.forEach(function(x){x()})}};document.head.appendChild(s)})}
function tbName(id){var T=window.THIET_BI_DATA&&THIET_BI_DATA.thiet_bi||[];for(var i=0;i<T.length;i++)if(T[i].id===id)return T[i].ten;return ''}
function suggest(model){var a=N(model),b=Nx(model),res=[];if(a.length<5)return res;var L=window.XUAT_KHO_DATA&&XUAT_KHO_DATA.office_thiet_bi_links||[],seen={};
 L.forEach(function(l){var t=N(l.ten_vt);if(t.indexOf(a)<0&&t.indexOf(b)<0)return;String(l.ma_tb).split(/\s*,\s*/).forEach(function(id){id=id.trim();if(!id||seen[id])return;seen[id]=1;res.push({ma_tb:id,ten_tb:tbName(id)||l.ten_tb||'',nguon:'phieu_OFFICE '+(l.ngay||''),ghi:'vật tư ghi trên phiếu: '+l.ten_vt})})});return res}
function approved(kk){var A=window.CAU_NOI_TB_VT||[];return A.filter(function(x){return x.ma_vt===kk}).map(function(x){return {ma_tb:x.khoa,ten_tb:x.ghi_chu||'',nguon:'đã duyệt',duyet:1}})}
function find(q){q=String(q||'').trim().toUpperCase();if(q.length<2)return[];var T=window.THIET_BI_DATA&&THIET_BI_DATA.thiet_bi||[],o=[];
 for(var i=0;i<T.length&&o.length<8;i++){var t=T[i];if(String(t.id).toUpperCase().indexOf(q)>=0||String(t.ten||'').toUpperCase().indexOf(q)>=0)o.push(t)}return o}
function csv(){var D=load(),rows=['Ma_KK,Ma_thiet_bi,Ten_thiet_bi,Nguon,Do_tin_cay,Ngay,Ghi_chu'];
 Object.keys(D).forEach(function(k){D[k].forEach(function(x){rows.push([k,x.ma_tb,x.ten_tb,x.nguon,x.tin_cay||'cho_ky_thuat_xac_nhan',x.ngay,x.ghi||''].map(function(v){v=String(v==null?'':v).replace(/[\r\n]+/g,' ');return /[",]/.test(v)?'"'+v.replace(/"/g,'""')+'"':v}).join(','))})});return rows.join('\n')}
function build(kk,model){var d=document.createElement('details');d.className='dtb';d.setAttribute('data-kk',kk);
 function head(){var n=(load()[kk]||[]).length+approved(kk).length;d.querySelector('summary').innerHTML='⚙️ Dùng cho thiết bị'+(n?' <span class="tg">'+n+' máy</span>':'')}
 function paint(){var box=d.querySelector('.in');var mine=load()[kk]||[],ap=approved(kk);
  var h='<div class="w">Nơi gán vật tư ↔ máy. Gợi ý chỉ là <b>SUY theo tên vật tư</b> trên phiếu OFFICE, chờ kỹ thuật xác nhận. Lưu <b>nháp trên máy này</b>, chưa vào dữ liệu chính.</div>';
  h+='<h4>Đang dùng cho</h4>';
  if(!mine.length&&!ap.length)h+='<div class="m">Chưa gán máy nào cho '+esc(kk)+'.</div>';
  ap.forEach(function(x){h+='<div class="row"><b>'+esc(x.ma_tb)+'</b><span class="s">'+esc(x.ten_tb)+'</span><span class="tg">đã duyệt</span><a class="l" href="the_bai_gia_pha_nhap.html#'+esc(kk)+'">🃏 Thẻ Bài Gia Phả</a></div>'});
  mine.forEach(function(x,i){h+='<div class="row"><b>'+esc(x.ma_tb)+'</b><span class="s">'+esc(x.ten_tb)+(x.ghi?' · <i>'+esc(x.ghi)+'</i>':'')+'</span><span class="tg">nháp · '+esc(x.nguon)+'</span><a class="l" href="the_bai_gia_pha_nhap.html#'+esc(kk)+'">🃏 Gia Phả</a><button type="button" data-x="'+i+'" aria-label="Bỏ">✕</button></div>'});
  h+='<h4>💡 Gợi ý từ phiếu OFFICE</h4><div data-sg><div class="m">Đang tải dữ liệu thiết bị…</div></div>';
  h+='<h4>🔎 Tìm trong 697 thiết bị</h4><input data-q placeholder="gõ mã (PDL-050) hoặc tên máy" style="width:100%"><div data-fr></div>';
  h+='<h4>✍️ Thêm tay</h4><div class="row"><input data-m1 placeholder="Mã máy" style="flex:1 1 100px"><input data-m2 placeholder="Tên máy" style="flex:2 1 140px"><input data-m3 placeholder="Ghi chú (vai trò người xác nhận)" style="flex:2 1 160px"><button type="button" data-add>➕ Thêm</button></div>';
  h+='<div class="row"><button type="button" data-cp>📋 Copy CSV (tất cả KK đã gán nháp)</button><a class="l" href="the_bai_gia_pha_nhap.html#'+esc(kk)+'">🃏 Mở Thẻ Bài Gia Phả</a></div><div class="m" data-msg></div>';
  box.innerHTML=h;head();
  lazy(function(){var S=suggest(model),have={};mine.forEach(function(x){have[x.ma_tb]=1});var g=box.querySelector('[data-sg]');if(!g)return;
   g.innerHTML=S.length?S.map(function(x,i){return '<div class="row"><b>'+esc(x.ma_tb)+'</b><span class="s">'+esc(x.ten_tb)+'<br><small>'+esc(x.ghi)+'</small></span><span class="tg">SUY</span>'+(have[x.ma_tb]?'<span class="tg">đã nhận</span>':'<button type="button" data-sg="'+i+'">➕ Nhận</button>')+'</div>'}).join(''):'<div class="m">Không thấy phiếu OFFICE nào ghi model này (model quá ngắn hoặc chưa từng xuất cho máy).</div>';
   g._S=S})}
 function add(x){var D=load();D[kk]=D[kk]||[];if(D[kk].some(function(y){return y.ma_tb===x.ma_tb}))return false;D[kk].push({ma_tb:x.ma_tb,ten_tb:x.ten_tb||'',nguon:x.nguon,ghi:x.ghi||'',tin_cay:x.tin_cay||'cho_ky_thuat_xac_nhan',ngay:new Date().toISOString().slice(0,10)});save(D);return true}
 d.innerHTML='<summary></summary><div class="in"></div>';head();
 d.addEventListener('toggle',function(){if(d.open)paint()});
 d.addEventListener('click',function(e){var t=e.target,b=t.closest&&t.closest('button');if(!b)return;var box=d.querySelector('.in');function msg(s){var m=box.querySelector('[data-msg]');if(m)m.textContent=s}
  if(b.hasAttribute('data-x')){var D=load();D[kk].splice(+b.getAttribute('data-x'),1);if(!D[kk].length)delete D[kk];save(D);paint();return}
  if(b.hasAttribute('data-sg')){var g=box.querySelector('[data-sg]'),x=g._S[+b.getAttribute('data-sg')];add(x);paint();return}
  if(b.hasAttribute('data-fx')){var x2=box._F[+b.getAttribute('data-fx')];add({ma_tb:x2.id,ten_tb:x2.ten,nguon:'ky_thuat_nhap',ghi:x2.nhom||''});paint();return}
  if(b.hasAttribute('data-add')){var a=box.querySelector('[data-m1]').value.trim(),n=box.querySelector('[data-m2]').value.trim(),c=box.querySelector('[data-m3]').value.trim();if(!a&&!n){msg('⚠️ Cần ít nhất mã máy hoặc tên máy.');return}add({ma_tb:a||'(chưa có mã)',ten_tb:n,nguon:'nhap_tay',ghi:c});paint();return}
  if(b.hasAttribute('data-cp')){var s=csv();function ok(){msg('📋 Đã copy. Dán gửi Acc1 để merge vào cau_noi_tb_vt.js.')}try{navigator.clipboard.writeText(s).then(ok,function(){window.prompt('Copy CSV:',s)})}catch(er){window.prompt('Copy CSV:',s)}}});
 d.addEventListener('input',function(e){var q=e.target;if(!q.hasAttribute||!q.hasAttribute('data-q'))return;var box=d.querySelector('.in');lazy(function(){var F=find(q.value);box._F=F;box.querySelector('[data-fr]').innerHTML=F.map(function(t,i){return '<div class="row"><b>'+esc(t.id)+'</b><span class="s">'+esc(t.ten)+'<br><small>'+esc(t.nhom||'')+'</small></span><button type="button" data-fx="'+i+'">➕</button></div>'}).join('')})});
 return d}
function run(){obs.disconnect();try{var h=decodeURIComponent(location.hash.replace(/^#/,''));if(/^kk-?\d/i.test(h)&&!out.querySelector('.dtb')){
  var card=out.querySelector('.card'),btn=card&&card.querySelector('[data-gopy]'),cd=card&&card.querySelector('.code'),kk=cd&&(/KK-\d{4}/.exec(cd.textContent)||[])[0];
  if(btn&&kk){var row=btn.parentNode,model='';try{var R=(window.DATA||(window.KHO_DATA&&KHO_DATA.rows)||[]).filter(function(r){return r.kk===kk})[0];model=String(R&&R.model||'').split(/\s*[;+\/]\s+|\s*;\s*/)[0].trim()}catch(e){}
   row.parentNode.insertBefore(build(kk,model),row.nextSibling)}}}catch(e){}obs.takeRecords();obs.observe(out,{childList:true})}
var obs=new MutationObserver(function(){run()});run();
})();
