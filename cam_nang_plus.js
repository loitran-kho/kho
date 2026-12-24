/* cam_nang_plus.js — add-on CHỈ THÊM, không sửa dữ liệu, không ghi đè file cũ. Chạy offline, không CDN.
   Gắn bằng 1 dòng cuối index.html (sau trai_nghiem.js):  <script src="cam_nang_plus.js" charset="utf-8"></script>
   Làm 4 việc:
   (1) Nút "🧭 Cẩm nang sử dụng" + bảng hướng dẫn (4 bước, nút, 3 ô ảnh, Nhật ký, an toàn) + mục "Gợi ý trang này".
   (2) Thẻ KK và trang ô: thêm hình MẶT ĐỨNG kệ (tô sáng đúng tầng/ô; vạch 800 mm nếu có số).
   (3) Thẻ KK và trang ô: thêm danh sách tất cả KK trong ô (ảnh nhỏ hoặc icon, tên, số lượng), bấm để mở thẻ KK.
   (4) Ảnh lỗi (ảnh chưa có) -> khung "Chưa có ảnh" có icon, không để lộ đường dẫn thô. + nút sao chép link #KK-xxxx.
   Dữ liệu chỉ ĐỌC từ window.DATA / KHO_DATA / KHO_VITRI có sẵn. Thiếu dữ liệu thì không vẽ, không bịa. */
(function(){
'use strict';
if(window.__CNP)return;window.__CNP=1;

/* Độ cao đã có số (lấy từ trang Chỉ đường/Kho không gian: "Cao Y=800mm"); ô nào chưa có số thì KHÔNG vẽ vạch. */
var HEIGHT_MM={'F1.1.2.13':800};

function $(s,r){return (r||document).querySelector(s)}
function esc(s){return String(s==null?'':s).replace(/[&<>"]/g,function(c){return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]})}
function rows(){try{if(window.DATA&&window.DATA.length)return window.DATA;if(window.KHO_DATA&&KHO_DATA.rows)return KHO_DATA.rows}catch(e){}return []}
function hashRaw(){try{return decodeURIComponent(location.hash.replace(/^#/,''))}catch(e){return ''}}

/* ---------- CSS ---------- */
var css=''
+'#cnpb{position:fixed;left:14px;bottom:calc(58px + env(safe-area-inset-bottom,0px));z-index:89;min-height:42px;padding:0 14px;border:0;border-radius:21px;background:#1d3fa8;color:#fff;font:700 15px var(--sans,system-ui,sans-serif);box-shadow:0 2px 10px rgba(0,0,0,.35);cursor:pointer}'
+'#cnp{display:none;position:fixed;inset:0;z-index:100;background:rgba(0,0,0,.6);align-items:flex-end;justify-content:center}'
+'#cnp.on{display:flex}'
+'#cnp .cnp-box{width:100%;max-width:560px;max-height:88vh;overflow:auto;background:var(--card,#fff);color:var(--fg,#14202e);border:1px solid var(--line,#d4d9e0);border-radius:14px 14px 0 0;padding:14px 16px calc(24px + env(safe-area-inset-bottom,0px));position:relative;font-family:var(--sans,system-ui,sans-serif);font-size:15px;line-height:1.5}'
+'#cnp h2{margin:0 44px 10px 0;font-size:18px}'
+'#cnp h3{margin:14px 0 4px;font-size:15px}'
+'#cnp p{margin:4px 0}'
+'#cnp ol,#cnp ul{margin:4px 0;padding-left:20px}'
+'#cnp li{margin:5px 0}'
+'#cnpx{position:absolute;top:8px;right:8px;width:40px;height:40px;border:0;border-radius:50%;background:var(--line,#d4d9e0);color:var(--fg,#14202e);font-size:26px;line-height:1;cursor:pointer}'
+'#cnp .cnp-tabs{display:flex;flex-wrap:wrap;gap:6px;margin:0 0 10px}'
+'#cnp .cnp-tb{flex:1 1 30%;min-height:42px;padding:4px 6px;border:1px solid var(--line,#d4d9e0);border-radius:10px;background:transparent;color:inherit;font:600 14px var(--sans,system-ui,sans-serif);cursor:pointer}'
+'#cnp .cnp-tb.on{background:#1d3fa8;border-color:#1d3fa8;color:#fff}'
+'#cnp .cnp-pn{display:none}#cnp .cnp-pn.on{display:block}'
+'#cnp .cnp-tip{border-left:5px solid #e8710a;background:rgba(232,113,10,.12);border-radius:8px;padding:8px 10px;margin:8px 0}'
+'#cnp .cnp-ok{border-left:5px solid #1f8c46;background:rgba(31,140,70,.13);border-radius:8px;padding:8px 10px;margin:8px 0}'
+'#cnp .cnp-no{border-left:5px solid #c8202b;background:rgba(200,32,43,.12);border-radius:8px;padding:8px 10px;margin:8px 0}'
+'#cnp dl{margin:0;display:block;padding:0}#cnp dt{font-weight:700;margin-top:8px;text-transform:none;letter-spacing:0;font-size:15px;color:inherit}#cnp dd{margin:2px 0 0;font-weight:400}'
+'.cnp-x{margin:0 16px 12px}'
+'.cnp-x details{margin:8px 0;border:1px solid var(--line,#d4d9e0);border-radius:10px;padding:6px 10px}'
+'.cnp-x summary{cursor:pointer;font-weight:600;font-size:14px;padding:4px 0}'
+'.cnp-el{overflow-x:auto;max-width:100%}.cnp-el svg{display:block}'
+'.cnp-el .t{font:600 11px var(--mono,monospace);fill:var(--mute,#5a6675)}'
+'.cnp-el .c{fill:var(--bg,#f3f4f6);stroke:var(--line,#d4d9e0)}'
+'.cnp-el .cn{font:9px var(--mono,monospace);fill:var(--mute,#5a6675)}'
+'.cnp-el .ft{fill:rgba(255,179,71,.18)}'
+'.cnp-el .hl{fill:#ffb347;stroke:#b36b00;stroke-width:2}'
+'.cnp-el .hn{font:700 10px var(--mono,monospace);fill:#3a2300}'
+'.cnp-el .rl{stroke:#c8202b;stroke-width:1.5;stroke-dasharray:4 3}'
+'.cnp-el .rt{font:700 11px var(--sans,sans-serif);fill:#c8202b}'
+'.cnp-note{font-size:12.5px;color:var(--mute,#5a6675);margin:4px 0}'
+'.cnp-l{display:flex;flex-direction:column;gap:6px;margin-top:6px}'
+'.cnp-it{display:flex;gap:10px;align-items:center;padding:6px 8px;border:1px solid var(--line,#d4d9e0);border-radius:10px;text-decoration:none;color:inherit;background:var(--card,#fff)}'
+'.cnp-it.cur{border:2px solid #ffb347}'
+'.cnp-th{flex:none;width:48px;height:48px;border-radius:8px;overflow:hidden;display:flex;align-items:center;justify-content:center;background:rgba(128,128,128,.15);border:1px solid var(--line,#d4d9e0)}'
+'.cnp-th img{width:100%;height:100%;object-fit:cover;display:block}'
+'.cnp-ico{font-size:24px;line-height:1}'
+'.cnp-nopic{display:flex;flex-direction:column;align-items:center;justify-content:center;gap:2px;width:100%;height:100%;min-height:48px;text-align:center;font:11px/1.2 var(--sans,sans-serif);color:var(--mute,#777);border:1px dashed rgba(128,128,128,.55);border-radius:8px;background:rgba(128,128,128,.12);padding:4px;box-sizing:border-box}'
+'.cnp-nopic b{font-size:22px;font-weight:400}'
+'.cnp-tx{flex:1;min-width:0}.cnp-tx b{display:block;overflow-wrap:anywhere;font-size:14px}.cnp-tx small{color:var(--mute,#5a6675);font-family:var(--mono,monospace);font-size:12px}'
+'.cnp-q{flex:none;font-weight:700;font-size:13px;white-space:nowrap}'
+'.cnp-btn{font:600 13px var(--sans,sans-serif);padding:8px 12px;border:1px solid var(--line,#d4d9e0);border-radius:8px;background:var(--card,#fff);color:inherit;cursor:pointer;margin:4px 6px 0 0}';
var st=document.createElement('style');st.textContent=css;document.head.appendChild(st);

/* ---------- (4) ảnh lỗi -> khung "Chưa có ảnh" (bỏ qua ảnh đã có onerror riêng để không đụng code cũ) ---------- */
document.addEventListener('error',function(e){
  var im=e.target;if(!im||im.tagName!=='IMG')return;
  if(im.hasAttribute('onerror')||im.__cnpDone)return;
  var src=im.getAttribute('src')||'';if(src.indexOf('img/')<0)return;
  im.__cnpDone=1;
  var big=im.getAttribute('data-cnp-img')==='1';
  var box=document.createElement('span');box.className='cnp-nopic';
  box.innerHTML=(big?'<b>📦</b>Chưa có ảnh':'<b>📦</b>');
  if(im.parentNode)im.parentNode.replaceChild(box,im);
},true);
window.KHO_NO_PHOTO_HTML=function(label){return '<span class="cnp-nopic"><b>📦</b>'+esc(label||'Chưa có ảnh')+'</span>'};

/* ---------- (2) mặt đứng ---------- */
function elevSVG(loc){
  var V=window.KHO_VITRI;if(!V||!V.length)return '';
  var p=String(loc).split('.');if(p.length<4)return '';
  var cl=p[0]+'.'+p[1],ft=+p[2];
  var es=V.filter(function(e){return e[1]===cl});if(!es.length)return '';
  var tangs=[];es.forEach(function(e){if(tangs.indexOf(e[2])<0)tangs.push(e[2])});tangs.sort(function(a,b){return b-a});
  /* 23/12: mỗi tầng có thể có 2 hàng chồng nhau (như trang Tra cứu): hàng e[4] nhỏ ở TRÊN (ô 10–18), hàng lớn ở DƯỚI (ô 1–9); trong hàng đi từ trái sang phải theo số ô */
  var by={},maxN=0,lineH=22;
  tangs.forEach(function(t){var g={};es.filter(function(e){return e[2]===t}).forEach(function(e){(g[e[4]]=g[e[4]]||[]).push(e)});
    var ks=Object.keys(g).map(Number).sort(function(a,b){return a-b});
    by[t]=ks.map(function(k){var L=g[k].sort(function(a,b){return a[3]-b[3]});if(L.length>maxN)maxN=L.length;return L})});
  var padL=34,cw=20,gap=2,padT=6,hmm=HEIGHT_MM[loc],padR=hmm?80:8;
  var tot=0;tangs.forEach(function(t){tot+=by[t].length*lineH+6});
  var W=padL+maxN*(cw+gap)+padR,H=padT+tot+4;
  var s='<svg viewBox="0 0 '+W+' '+H+'" width="'+W+'" height="'+H+'" role="img" aria-label="Mặt đứng kệ '+esc(cl)+', ô '+esc(loc)+'">';
  var y=padT;
  tangs.forEach(function(t){
    var th=by[t].length*lineH+4;
    if(t===ft)s+='<rect class="ft" x="0" y="'+y+'" width="'+W+'" height="'+th+'" rx="4"/>';
    s+='<text class="t" x="4" y="'+(y+th/2+3)+'">T'+t+'</text>';
    by[t].forEach(function(line,li){
      var ly=y+2+li*lineH;
      line.forEach(function(e,j){
        var x=padL+j*(cw+gap),on=(e[0]===loc);
        s+='<g><title>'+esc(e[0])+'</title><rect class="'+(on?'hl':'c')+'" x="'+x+'" y="'+ly+'" width="'+cw+'" height="'+(lineH-3)+'" rx="3"/>'
          +'<text class="'+(on?'hn':'cn')+'" x="'+(x+cw/2)+'" y="'+(ly+lineH/2+1)+'" text-anchor="middle">'+e[3]+'</text></g>';
      });
      if(t===ft&&hmm&&li===by[t].length-1){
        s+='<line class="rl" x1="'+padL+'" y1="'+(ly+lineH-2)+'" x2="'+(W-70)+'" y2="'+(ly+lineH-2)+'"/><text class="rt" x="'+(W-66)+'" y="'+(ly+lineH+2)+'">≈'+hmm+' mm</text>';
      }
    });
    y+=th+2;
  });
  s+='</svg>';
  return '<div class="cnp-el">'+s+'</div>'
   +'<div class="cnp-note">Mặt đứng cụm '+esc(cl)+' (tầng trên cùng ở trên). Ô cam = '+esc(loc)+'. Sơ đồ minh hoạ theo danh mục ô, KHÔNG đúng tỉ lệ thật.'
   +(hmm?' Vạch đỏ ≈'+hmm+' mm: độ cao của ô này theo trang Chỉ đường (số ước lượng, chưa đo lại).':' Ô này chưa có số độ cao nên không vẽ vạch.')+'</div>';
}

/* ---------- (3) danh sách KK trong ô ---------- */
function listItems(loc,cur){
  var rs=rows().filter(function(r){return r.vt===loc});
  rs.sort(function(a,b){return ((+a.hh||999)-(+b.hh||999))||String(a.kk).localeCompare(String(b.kk))});
  return {n:rs.length,html:rs.map(function(r){
    var u='';try{if(typeof hqImg==='function')u=hqImg(r)[0]}catch(e){}
    var th=u?'<img data-cnp-img="0" loading="lazy" alt="" src="'+esc(u)+'">':'<span class="cnp-ico">📦</span>';
    return '<a class="cnp-it'+(r.kk===cur?' cur':'')+'" href="#'+esc(r.kk)+'"><span class="cnp-th">'+th+'</span>'
      +'<span class="cnp-tx"><b>'+esc(r.ten||'(chưa có tên)')+'</b><small>'+esc(r.kk)+(r.hh?' · TEM '+esc(r.hh):'')+(r.sku?' · '+esc(r.sku):'')+'</small></span>'
      +'<span class="cnp-q">'+esc(r.sl||'?')+' '+esc(r.dvt||'')+'</span></a>';
  }).join('')};
}
function listBlock(loc,cur,open){
  var L=listItems(loc,cur);if(!L.n)return '';
  return '<details'+(open?' open':'')+'><summary>📋 Cả ô '+esc(loc)+' ('+L.n+' KK)</summary><div class="cnp-l">'+L.html+'</div></details>';
}

/* ---------- gắn vào thẻ KK / trang ô ---------- */
function kind(h){
  var t=String(h).toUpperCase();
  if(/^KK-?\d{1,4}$/.test(t))return {k:'kk',v:'KK-'+('0000'+t.replace(/\D/g,'')).slice(-4)};
  var l=t.replace(/-/g,'.');
  if(/^F\d+(\.\d+){3}$/.test(l))return {k:'box',v:l};
  if(/^F\d+(\.\d+){0,2}$/.test(l))return {k:'cl',v:l};
  return {k:h?'other':'home',v:t};
}
var busy=false;
function decorate(){
  var out=$('#out');if(!out||busy)return;busy=true;
  try{
    var K=kind(hashRaw());
    if(K.k==='kk'&&!out.querySelector('[data-cnp="kk"]')){
      var r=rows().filter(function(x){return x.kk===K.v})[0],qa=out.querySelector('.card .qa');
      if(r&&qa&&r.vt){
        var d=document.createElement('div');d.className='cnp-x';d.setAttribute('data-cnp','kk');
        var el=elevSVG(r.vt);
        d.innerHTML=(el?'<details open><summary>📐 Mặt đứng kệ · tầng '+esc(r.vt.split('.')[2])+', ô '+esc(r.vt.split('.')[3])+'</summary>'+el+'</details>':'')
          +listBlock(r.vt,r.kk,false)
          +'<button type="button" class="cnp-btn" data-cnp-copy="'+esc(r.kk)+'">🔗 Sao chép link thẻ này</button>'
          +'<button type="button" class="cnp-btn" data-cnp-open="ctx">🧭 Cách dùng thẻ này</button>';
        qa.parentNode.insertBefore(d,qa);
      }
    }else if(K.k==='box'&&!out.querySelector('[data-cnp="box"]')){
      var card=out.querySelector('.card'),anchor=card&&card.querySelector('.chips');
      if(card&&anchor){
        var opened=false;try{opened=!!(window.OPENED&&OPENED[K.v])}catch(e){}
        var el2=elevSVG(K.v);
        var d2=document.createElement('div');d2.className='cnp-x';d2.setAttribute('data-cnp','box');d2.style.margin='0 0 12px';
        d2.innerHTML=(el2?'<details open><summary>📐 Mặt đứng kệ · tầng '+esc(K.v.split('.')[2])+', ô '+esc(K.v.split('.')[3])+'</summary>'+el2+'</details>':'')
          +(opened?'':listBlock(K.v,'',true));
        anchor.parentNode.insertBefore(d2,anchor.nextSibling);
      }
    }
  }catch(e){try{console.warn('cam_nang_plus:',e)}catch(_){}}
  busy=false;
}

/* ---------- (1) Cẩm nang ---------- */
function tipFor(){
  var p=location.pathname,h=hashRaw(),K=kind(h);
  if(/3D/i.test(p))return {t:'Trang Kho 3D',l:['Kéo màn hình để xoay; bấm cụm kệ để xem ô.','Đường đỏ là lộ trình từ cửa cuốn O(0,0) tới ô cần lấy.','Khoảng cách trong 3D là ƯỚC LƯỢNG, chưa đo lại; tới nơi vẫn đối chiếu mã ô và số TEM.']};
  if(K.k==='kk')return {t:'Thẻ vật tư '+K.v,l:['Đọc theo thứ tự: ô (vị trí) → số TEM (vòng đỏ) → biến thể / Thẻ Cha SKU. Số lượng trên thẻ là TỒN SỔ.','Lấy xong bấm "➖ Xuất nhanh". Thấy số thực tế khác số sổ thì bấm "➕ Báo kiểm kê lệch".','Mở khung "Cả ô …" để xem các món cùng ô, tránh lấy nhầm hộp bên cạnh.']};
  if(K.k==='box')return {t:'Trang ô '+K.v,l:['Xem hình mặt đứng: ô cam là ô cần tới (tầng + số ô).','Danh sách KK trong ô nằm ngay bên dưới; bấm một món để mở thẻ KK.','Bấm "Mở hộp" nếu muốn xem hộp qua hiệu ứng; số TEM đỏ trên túi dùng để đối chiếu, KHÔNG phải số ô.']};
  if(K.k==='cl')return {t:'Cụm / mặt đứng '+K.v,l:['Bảng mặt đứng: tầng cao ở trên, màu theo sức chứa; ô cam khớp tìm kiếm.','Bấm một ô để vào trang ô và xem danh sách KK.']};
  if(K.k==='other')return {t:'Trang này',l:['Cẩm nang có 4 bước lấy đồ và giải thích từng nút. Mở tab "4 bước".']};
  return {t:'Trang chủ',l:['Gõ mã KK, SKU, model, tên hoặc vị trí vào ô tìm (ví dụ CQ2B25 hoặc KK-0409).','Hoặc bấm một cụm trên bản đồ, rồi bấm ô để xem danh sách.','Cần chỉ đường: dùng "Tìm vật tư & chỉ đường".']};
}
function tabs(){return [
 ['ctx','Gợi ý trang này'],['b4','4 bước lấy đồ'],['nut','Giải thích nút'],['anh','3 ô ảnh'],['nk','Nhật ký'],['an','An toàn']]}
function panel(k){
  if(k==='ctx'){var t=tipFor();return '<div class="cnp-tip"><b>'+esc(t.t)+'</b><ul>'+t.l.map(function(x){return '<li>'+esc(x)+'</li>'}).join('')+'</ul></div><p class="cnp-note">Đổi trang thì gợi ý đổi theo. Muốn đọc đầy đủ, mở các tab bên cạnh.</p>'}
  if(k==='b4')return '<h3>Khi ra kho lấy đồ</h3><ol>'
   +'<li><b>Xem Vị trí (ô).</b> Ví dụ F1.1.2.13 = kệ F1, mặt 1, tầng 2, ô 13. Có thể bấm "Chỉ đường" hoặc "Đường đỏ 3D".</li>'
   +'<li><b>Đối chiếu số TEM (vòng đỏ).</b> Số TEM dán trên túi/hộp, KHÔNG phải số ô và KHÔNG phải số lượng. Đối chiếu với ảnh "Món + TEM".</li>'
   +'<li><b>Xem Biến thể + Thẻ Cha SKU.</b> Cùng một SKU có thể có nhiều biến thể hoặc nằm ở nhiều ô; xem kỹ trước khi lấy.</li>'
   +'<li><b>Lấy xong bấm "➖ Xuất nhanh".</b> Ghi số đã lấy vào Nhật ký.</li></ol>'
   +'<div class="cnp-ok">Lấy xong phải cất đúng ô cũ; vuốt và buộc kín miệng túi. Lấy hết hộp cuối thì báo Thủ kho để nạp thêm.</div>';
  if(k==='nut')return '<dl>'
   +'<dt>F1.1.2.13 · xem cả box</dt><dd>Mở trang ô: hình mặt đứng và danh sách các KK nằm trong ô.</dd>'
   +'<dt>🧭 Chỉ đường</dt><dd>Bản đồ lộ trình từ cửa tới ô, kèm các bước đi. Khoảng cách là ước lượng.</dd>'
   +'<dt>🔴 Đường đỏ 3D</dt><dd>Kho 3D có đường đi tô đỏ tới ô.</dd>'
   +'<dt>🔷 Hologram</dt><dd>Xem hình hologram của vật tư, dựng theo kích thước ghi trong dữ liệu (chỉ hiện khi KK có kích thước).</dd>'
   +'<dt>🧬 Thẻ Cha SKU</dt><dd>Gom các KK cùng SKU để biết tổng số và các biến thể.</dd>'
   +'<dt>🌌 Xem ô này trong Kho 3D</dt><dd>Mở khung 3D của đúng ô (ở trang ô).</dd>'
   +'<dt>➖ Xuất nhanh</dt><dd>Ghi một lần xuất vào Nhật ký trên máy này. KHÔNG tự đổi tồn sổ.</dd>'
   +'<dt>➕ Báo kiểm kê lệch</dt><dd>Nhập số đếm thực tế; nếu khác số sổ thì hiện cảnh báo ở 🔔. KHÔNG tự sửa số sổ.</dd>'
   +'<dt>↩️ Trả lại kho</dt><dd>Hiện ô cần cất lại và số TEM; ghi nhật ký để có dấu vết. Thủ kho cộng lại ở sổ chính.</dd>'
   +'<dt>📖 Nhật ký</dt><dd>Danh sách các lần ghi trên máy này (xem tab Nhật ký).</dd>'
   +'<dt>💬 Kaizen: góp ý tên gọi khác</dt><dd>Gửi góp ý tên gọi khác cho vật tư. Đó là đề xuất, chưa phải tên chính thức.</dd></dl>';
  if(k==='anh')return '<h3>Ba ô ảnh trên thẻ vật tư</h3><ul>'
   +'<li><b>📷 Món + TEM:</b> ảnh món kèm vòng đỏ TEM, để đối chiếu số TEM trên túi. Bấm vào để xem ảnh lớn.</li>'
   +'<li><b>📦 Toàn cảnh ô:</b> ảnh cả ô trên kệ, để biết món nằm ở đâu trong ô.</li>'
   +'<li><b>🏷️ Nhãn hãng/lô:</b> ảnh cận nhãn hãng/lô nếu đã có, để đối chiếu mã hàng và Serie.</li></ul>'
   +'<p>Ảnh nằm trong thư mục ảnh của ô (ví dụ <code>img/F1_1_2_13/</code>: ảnh nhỏ ở <code>mini/</code>, ảnh lớn ở <code>big/</code>, toàn cảnh <code>toancanh_1.jpg</code>, <code>toancanh_2.jpg</code>).</p>'
   +'<div class="cnp-tip">Ô nào chưa có ảnh sẽ hiện khung "Chưa có ảnh" kèm icon. Đó là bình thường khi ảnh chưa được đưa lên.</div>';
  if(k==='nk')return '<h3>Nút "📖 Nhật ký"</h3><ul>'
   +'<li>Xuất nhanh, báo lệch và trả lại kho chỉ được ghi <b>trên trình duyệt của máy bạn đang dùng</b>. Máy khác sẽ không thấy.</li>'
   +'<li>Muốn lưu chính thức: mở 📖 Nhật ký → tải CSV → dán vào Google Sheet tổng.</li>'
   +'<li>Xoá dữ liệu trình duyệt thì nhật ký trên máy đó mất; hãy tải CSV trước.</li>'
   +'<li>Nhiều dòng một lúc (ứng, mượn, tồn thực tế): dùng trang "Nhật ký xuất kho (nhập nhanh)".</li></ul>';
  if(k==='an')return '<div class="cnp-no"><b>Không đoán số liệu.</b> Chưa chắc thì ghi vào ghi chú và đánh dấu "chưa xác nhận".</div>'
   +'<div class="cnp-ok"><b>Dữ liệu chưa kiểm chứng</b> (tên suy ra, vật liệu, công dụng có dấu "?") luôn để ở ghi chú, không coi là chính thức.</div>'
   +'<div class="cnp-no"><b>Không đưa lên trang công khai:</b> tên người, tên công ty, giá, PO/DO/hợp đồng.</div>'
   +'<p class="cnp-note">Khoảng cách đường đi, độ cao ô và trọng lượng ước tính là SỐ ƯỚC LƯỢNG, chưa đo lại.</p>';
  return '';
}
function build(){
  var m=document.createElement('div');m.id='cnp';m.setAttribute('role','dialog');m.setAttribute('aria-modal','true');m.setAttribute('aria-label','Cẩm nang sử dụng');
  var T=tabs();
  m.innerHTML='<div class="cnp-box"><button id="cnpx" type="button" aria-label="Đóng">×</button><h2>🧭 Cẩm nang sử dụng</h2><div class="cnp-tabs">'
    +T.map(function(t,i){return '<button type="button" class="cnp-tb'+(i?'':' on')+'" data-cnp-t="'+t[0]+'">'+t[1]+'</button>'}).join('')+'</div>'
    +T.map(function(t,i){return '<div class="cnp-pn'+(i?'':' on')+'" id="cnp-'+t[0]+'"></div>'}).join('')+'</div>';
  document.body.appendChild(m);
  var b=document.createElement('button');b.id='cnpb';b.type='button';b.textContent='🧭 Cẩm nang sử dụng';b.setAttribute('aria-label','Mở cẩm nang sử dụng');document.body.appendChild(b);
}
function show(k){
  var m=$('#cnp');if(!m)return;
  Array.prototype.forEach.call(m.querySelectorAll('.cnp-tb'),function(x){x.classList.toggle('on',x.getAttribute('data-cnp-t')===k)});
  Array.prototype.forEach.call(m.querySelectorAll('.cnp-pn'),function(x){x.classList.toggle('on',x.id==='cnp-'+k)});
  var box=m.querySelector('.cnp-box');if(box)box.scrollTop=0;
}
function openCN(k){
  var m=$('#cnp');if(!m)return;
  var c=$('#cnp-ctx');if(c)c.innerHTML=panel('ctx');
  m.classList.add('on');document.body.style.overflow='hidden';show(k||'ctx');
}
function closeCN(){var m=$('#cnp');if(m)m.classList.remove('on');document.body.style.overflow=''}
window.CAM_NANG_PLUS={open:openCN,close:closeCN};

function init(){
  build();
  ['b4','nut','anh','nk','an'].forEach(function(k){var e=$('#cnp-'+k);if(e)e.innerHTML=panel(k)});
  var c=$('#cnp-ctx');if(c)c.innerHTML=panel('ctx');
  var q=$('#q');if(q)q.placeholder='Mã KK, SKU, model, tên hoặc vị trí (vd CQ2B25)';
  document.addEventListener('click',function(e){
    var t=e.target;if(!t.closest)return;
    if(t.closest('#cnpb')){openCN('ctx');return}
    if(t.id==='cnpx'||t.id==='cnp'){closeCN();return}
    var tb=t.closest('[data-cnp-t]');if(tb){show(tb.getAttribute('data-cnp-t'));return}
    var op=t.closest('[data-cnp-open]');if(op){openCN(op.getAttribute('data-cnp-open'));return}
    var cp=t.closest('[data-cnp-copy]');
    if(cp){
      var u=location.origin+location.pathname+'#'+cp.getAttribute('data-cnp-copy');
      var done=function(){cp.textContent='✔ Đã sao chép'};
      try{if(navigator.clipboard&&navigator.clipboard.writeText){navigator.clipboard.writeText(u).then(done,function(){window.prompt('Sao chép link:',u)});return}}catch(_){}
      window.prompt('Sao chép link:',u);
    }
  });
  document.addEventListener('keydown',function(e){if(e.key==='Escape'){var m=$('#cnp');if(m&&m.classList.contains('on'))closeCN()}});
  window.addEventListener('hashchange',function(){var m=$('#cnp');if(m&&m.classList.contains('on')){var c2=$('#cnp-ctx');if(c2)c2.innerHTML=panel('ctx')}setTimeout(decorate,0)});
  var out=$('#out');
  if(out&&window.MutationObserver){new MutationObserver(function(){decorate()}).observe(out,{childList:true})}
  decorate();
}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',init);else init();
})();

/* 24/12: nút nổi (Cẩm nang / Nhật ký) tự ẩn khi cuộn XUỐNG để không che chữ; cuộn lên / về đầu / cuối trang thì hiện lại */
(function(){
  var last=window.pageYOffset||0,tk=false;
  function upd(){
    var y=window.pageYOffset||0,h=document.documentElement.scrollHeight-window.innerHeight,dn=y>last+8,up=y<last-8;
    if(y<120||y>h-160||up)document.body.classList.remove('fabh');
    else if(dn)document.body.classList.add('fabh');
    if(dn||up)last=y;tk=false;
  }
  window.addEventListener('scroll',function(){if(!tk){tk=true;(window.requestAnimationFrame||setTimeout)(upd)}},{passive:true});
  try{var st=document.createElement('style');
   st.textContent='#faqb,#nkb{transition:transform .2s ease,opacity .2s ease}body.fabh #faqb,body.fabh #nkb{transform:translateY(120px);opacity:0;pointer-events:none}.mdc{scroll-margin-bottom:120px;margin-bottom:12px}';
   document.head.appendChild(st)}catch(e){}
})();
