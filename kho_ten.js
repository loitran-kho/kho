/* kho_ten.js — Tên gọi song ngữ (Việt/Anh) + giữ tên gốc + nút "Góp ý tên gọi" (Kaizen cộng đồng).
   Chỉ là lớp phủ hiển thị: KHÔNG sửa dữ liệu KK. EN tạm sinh theo quy tắc; mục có OV là do Lợi/Claude xác nhận (nguồn ghi rõ). */
(function(){
var OV={
'KK-0187':{vi:'Bộ điều áp điện-khí nén SMC ITV2050-313N (dùng cho súng bao phim)',en:'SMC ITV2050-313N electro-pneumatic regulator (film-coating spray gun)',goc:'VAN ĐIỆN TỪ SÚNG BAO PHIM',nguon:'Lợi 05/12: nhãn của thủ kho cũ (đã nghỉ việc)',lech:'Nhãn cũ gọi "van điện từ". Tra SMC/nhà phân phối: dòng ITV2000 là Electro-Pneumatic Regulator (điều áp tỉ lệ điện–khí nén, tín hiệu 0–10 VDC), KHÔNG phải van điện từ. Nguồn: motion.com/products/sku/10105140 (ITV2050-313CN4-X7). Cần kỹ thuật máy bao phim xác nhận.'},
'KK-0195':{vi:'Thanh chia khí nén nhôm nhiều cổng (tên tạm)',en:'Aluminium multi-port air distribution bar (provisional)',goc:'Ø REN = 15 mm / VẬT TƯ VÔ DANH',nguon:'Claude suy từ ảnh (Lợi 05/12 đồng ý dùng tên tạm)'},
'KK-0196':{vi:'Ke/giá kim loại 57 × 57 × 22,1 mm (tên tạm)',en:'Metal mounting bracket 57 × 57 × 22.1 mm (provisional)',goc:'VẬT TƯ VÔ DANH (Ø LỖ: 21)',nguon:'Claude suy từ ảnh (Lợi 05/12 đồng ý dùng tên tạm)'},
'KK-0197':{vi:'Bộ phụ tùng hao mòn Festo DGC-K-40 (tên tạm)',en:'Festo DGC-K-40 wear-parts kit (provisional)',goc:'KHÔNG RÕ ?',nguon:'Claude suy từ tờ Festo trong ảnh (Lợi 05/12 đồng ý dùng tên tạm)'}};
var RU=[
[/QUE HÀN/,function(t){return t.indexOf('INOX')>=0?['Que hàn inox','Stainless steel welding rod']:['Que hàn thép mềm','Mild steel welding rod']}],
[/SOLENOID COIL/,['Cuộn hút van điện từ','Solenoid coil']],
[/XI LANH|^ADN-|DGC-K/,['Xi lanh khí nén','Pneumatic cylinder']],
[/HE-3-QS|SHUT-OFF/,['Van ngắt khí nén','Shut-off valve']],
[/TIẾT LƯU|GRLA|GRA-|GR-QS|^AS\d{4}|MỘT CHIỀU/,['Van tiết lưu (một chiều) khí nén','Flow control (throttle) valve']],
[/VAN XIÊN/,['Van xiên (van cầu kiểu Y)','Y-pattern globe valve']],
[/VAN NHIỆT/,['Van nhiệt','Thermal valve']],
[/VAN ĐIỆN TỪ|SOLENOID|SOL\. VALVE|^VN-\d|VSVA|MFH-|I-VT|^VALVES|MHE4|484\.|488\./,['Van điện từ','Solenoid valve']],
[/VALVE MSV/,['Van cơ / công tắc khí xoay','Mechanical rotary air valve']],
[/AFC2000|AFR2000|MS6-|FRC-|LFR|MAFR/,['Bộ lọc – điều áp khí (FRL)','Filter-regulator (FRL) unit']],
[/BÔI TRƠN|^LOE-|^AL2000/,['Bộ bôi trơn khí nén','Air lubricator']],
[/LỌC KHÍ|AAF\d/,['Lọc khí nén','Air filter']],
[/ĐIỀU ÁP|^LR-|^LRP-|^PP5|^GAR|17109/,['Van điều áp khí nén','Pressure regulator']],
[/ĐỒNG HỒ/,['Đồng hồ áp suất','Pressure gauge']],
[/SDE3/,['Cảm biến áp suất','Pressure sensor']],
[/VABB/,['Tấm che đế van','Valve manifold cover plate']],
[/VÔ DANH|KHÔNG RÕ/,['Vật tư chưa xác định tên','Unidentified item']],
[/QSY|Y KHÍ NÉN/,['Đầu nối khí nén chữ Y','Pneumatic Y-fitting']],
[/QST|^T KHÍ|^T GIẢM|KQ2T/,['Tê khí nén','Pneumatic tee fitting']],
[/GIẢM/,['Nối giảm khí nén','Pneumatic reducing union']],
[/^CO |^QSL|KQ2L|KQB2L|QSLV|CO KHÍ NÉN|CO REN/,['Co (cút) khí nén','Pneumatic elbow fitting']],
[/XUYÊN VÁCH/,['Đầu nối khí nén xuyên vách','Bulkhead pneumatic fitting']],
[/NỐI|^QS|^KQ|^PL6|SSPC|HCR|NPQE|VHK2A|FK-M|SG-M|KHÓA KHÍ/,['Đầu nối khí nén','Pneumatic fitting']]];
function kind(r){var t=((r.ten||'')+' '+(r.model||'')).toUpperCase();for(var i=0;i<RU.length;i++){if(RU[i][0].test(t)){var v=RU[i][1];if(typeof v==='function')v=v(t);return v}}return null}
function E(s){return String(s==null?'':s).replace(/[&<>"]/g,function(c){return{'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]})}
window.KHO_TEN_OF=function(r){var o=OV[r.kk];if(o)return{vi:o.vi,en:o.en,goc:o.goc,ov:o};var k=kind(r);return k?{vi:k[0],en:k[1],tam:1}:null};
window.KHO_TEN_TITLE=function(r){var o=OV[r.kk];return o?o.vi:r.ten};
window.KHO_TEN_BTN=function(r,esc){esc=esc||E;return '<button type="button" data-gopy="'+esc(r.kk)+'" title="Các bro kỹ thuật biết tên đúng nhất cho công việc của mình thì góp vào đây" style="flex:0 0 auto;min-height:40px;padding:0 14px;border-radius:999px;border:2px solid #ffd24a;background:#3a2a00;color:#ffe27a;font:800 14px system-ui;cursor:pointer">💬 KAIZEN: GÓP Ý TÊN GỌI KHÁC</button>'};
window.KHO_TEN_HTML=function(r,esc){esc=esc||E;var n=KHO_TEN_OF(r),h='';
 if(n){h+='<div class="qnote" style="font-size:15px">🇻🇳 <b>'+esc(n.vi)+'</b><br>🇬🇧 <b>'+esc(n.en)+'</b>'+(n.tam?' <small style="opacity:.7">(loại vật tư — EN tạm theo quy tắc, chờ rà soát)</small>':'')+'</div>';
  if(n.goc)h+='<div class="qnote">📜 Tên gốc ghi nhận ban đầu: <b>'+esc(n.goc)+'</b> <small>('+esc(n.ov.nguon)+')</small></div>';
  if(n.ov&&n.ov.lech)h+='<div class="note err"><strong>⚠ SAI LỆCH TÊN GỌI</strong>'+esc(n.ov.lech)+'</div>'}
 return h};
/* ---- hộp góp ý ---- */
var KEY='kho_gopy_ten_v1';function load(){try{return JSON.parse(localStorage.getItem(KEY)||'[]')}catch(e){return[]}}function save(a){try{localStorage.setItem(KEY,JSON.stringify(a))}catch(e){}}
function copy(t){try{navigator.clipboard.writeText(t);return}catch(e){}var a=document.createElement('textarea');a.value=t;document.body.appendChild(a);a.select();try{document.execCommand('copy')}catch(e){}a.remove()}
function open(kk){var r=(window.DATA||[]).filter(function(x){return x.kk===kk})[0]||{kk:kk},n=KHO_TEN_OF(r)||{},old=load().filter(function(x){return x.kk===kk});
 var d=document.getElementById('gopy');if(d)d.remove();d=document.createElement('div');d.id='gopy';d.style.cssText='position:fixed;inset:0;z-index:99999;background:#000b;display:flex;align-items:center;justify-content:center;padding:12px';
 var st='width:100%;box-sizing:border-box;margin:4px 0 10px;padding:9px;border-radius:10px;border:1px solid #5b78d6;background:#0b1230;color:#fff;font:15px system-ui';
 d.innerHTML='<div style="max-width:460px;width:100%;max-height:94vh;overflow:auto;background:#10183a;border:1px solid #7aa7ff;border-radius:16px;padding:16px;color:#fff;font-family:system-ui"><h3 style="margin:0 0 6px">💬 Góp ý cách đặt tên · '+E(kk)+'</h3><div style="font-size:13px;opacity:.85;margin-bottom:8px">Đang hiển thị: <b>'+E(n.vi||r.ten||'')+'</b>'+(n.en?' / '+E(n.en):'')+(n.goc?'<br>Tên gốc: '+E(n.goc):'')+'</div>'
 +'<label>Tên đề xuất (Việt)</label><input id="gp1" style="'+st+'"><label>Tên đề xuất (Anh) — nếu biết</label><input id="gp2" style="'+st+'"><label>Vì sao tên này đúng / đang dùng cho máy-công việc nào? (nguồn, catalogue)</label><textarea id="gp3" rows="3" style="'+st+'"></textarea><label>Tên bạn (không bắt buộc)</label><input id="gp4" style="'+st+'">'
 +'<div style="display:flex;gap:8px;flex-wrap:wrap"><button id="gps" style="flex:1;min-height:44px;border-radius:10px;border:0;background:#1d4ed8;color:#fff;font:800 15px system-ui">Lưu góp ý</button><button id="gpc" style="flex:1;min-height:44px;border-radius:10px;border:1px solid #5b78d6;background:transparent;color:#fff;font:700 14px system-ui">Đóng</button></div>'
 +'<div style="font-size:12px;opacity:.75;margin-top:8px">Góp ý được lưu trên máy này. Bấm <b>Sao chép gửi Lợi</b> rồi dán gửi Zalo/mail, hoặc <b>Tải CSV</b>. Lợi duyệt rồi mới đưa vào tên chính thức (không tự đổi dữ liệu).</div><div id="gpl" style="margin-top:8px;font-size:13px"></div></div>';
 document.body.appendChild(d);
 function list(){var a=load().filter(function(x){return x.kk===kk});document.getElementById('gpl').innerHTML=a.length?'<b>Đã góp ý trên máy này ('+a.length+'):</b>'+a.map(function(x){return '<div style="border-top:1px solid #33447f;padding:5px 0">'+E(x.vi)+(x.en?' / '+E(x.en):'')+'<br><small>'+E(x.ly)+' — '+E(x.ai||'ẩn danh')+' · '+E(x.t)+'</small></div>'}).join('')+'<div style="display:flex;gap:8px;margin-top:6px"><button id="gpk" style="flex:1;min-height:40px;border-radius:10px;border:1px solid #ffd24a;background:transparent;color:#ffe27a;font-weight:700">Sao chép gửi Lợi</button><button id="gpv" style="flex:1;min-height:40px;border-radius:10px;border:1px solid #5b78d6;background:transparent;color:#fff;font-weight:700">Tải CSV (tất cả)</button></div>':'';
  var k=document.getElementById('gpk');if(k)k.onclick=function(){copy(load().map(function(x){return x.kk+' | VI: '+x.vi+' | EN: '+x.en+' | Lý do: '+x.ly+' | Người: '+(x.ai||'ẩn danh')+' | '+x.t}).join('\n'));k.textContent='Đã sao chép ✓'};
  var v=document.getElementById('gpv');if(v)v.onclick=function(){var c='KK,Ten_de_xuat_VI,Ten_de_xuat_EN,Ly_do,Nguoi,Thoi_gian\n'+load().map(function(x){return [x.kk,x.vi,x.en,x.ly,x.ai,x.t].map(function(z){return '"'+String(z||'').replace(/"/g,'""')+'"'}).join(',')}).join('\n');var b=new Blob(['﻿'+c],{type:'text/csv'}),u=URL.createObjectURL(b),a=document.createElement('a');a.href=u;a.download='GOP_Y_TEN_GOI.csv';a.click()}}
 list();document.getElementById('gpc').onclick=function(){d.remove()};
 document.getElementById('gps').onclick=function(){var vi=document.getElementById('gp1').value.trim(),en=document.getElementById('gp2').value.trim();if(!vi&&!en){alert('Nhập ít nhất một tên đề xuất');return}var a=load();a.push({kk:kk,vi:vi,en:en,ly:document.getElementById('gp3').value.trim(),ai:document.getElementById('gp4').value.trim(),t:new Date().toLocaleString('vi-VN')});save(a);['gp1','gp2','gp3'].forEach(function(i){document.getElementById(i).value=''});list()}}
document.addEventListener('click',function(e){var b=e.target.closest&&e.target.closest('[data-gopy]');if(b){e.preventDefault();open(b.getAttribute('data-gopy'))}});
})();
