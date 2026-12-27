/* mandala_backend.js — khung "🧪 Backend Demo" trong Mandala: gọi backend Cloudflare Pages (chỉ đọc / echo).
   Không ghi WMS/Sheet, không token, lỗi mạng chỉ báo nhẹ. Địa chỉ backend sửa ở 1 chỗ: BASE. */
(function(){
var BASE='https://kho-8gm.pages.dev',host=document.getElementById('secWhatIf')||document.getElementById('secTram');
if(!host||!host.parentNode)return;
var box=document.createElement('div');box.className='g';box.id='secBackend';host.parentNode.insertBefore(box,host.nextSibling);
function esc(s){return String(s==null?'':s).replace(/[&<>"]/g,function(c){return{'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]})}
function call(path,opt,cb){var ac=window.AbortController?new AbortController():null,tm=setTimeout(function(){ac&&ac.abort()},8000);
 opt=opt||{};if(ac)opt.signal=ac.signal;
 fetch(BASE+path,opt).then(function(r){return r.json().then(function(j){clearTimeout(tm);cb(null,j,r.status)})}).catch(function(){clearTimeout(tm);cb(true)})}
var out='';
function draw(){box.innerHTML='<div class="row sp"><b>🧪 Backend Demo</b><span class="pill">DEMO – CHỜ DUYỆT · CHỈ ĐỌC/ECHO</span></div>'+
 '<div class="sub">Gọi thử máy chủ nhỏ trên Cloudflare. Chưa ghi dữ liệu thật; số liệu là ảnh chụp.</div>'+
 '<div class="row" style="margin-top:6px"><button type="button" class="btn" id="bkS">📡 Lấy số liệu demo</button></div>'+
 '<div class="row" style="margin-top:6px"><input id="bkN" maxlength="280" placeholder="Ghi chú thử (chỉ echo, không lưu)" style="flex:1 1 160px;min-height:40px;border-radius:10px;border:1px solid rgba(148,163,184,.3);background:rgba(7,12,26,.8);color:inherit;padding:0 10px"><button type="button" class="btn" id="bkP">Gửi ghi chú demo</button></div>'+
 '<div class="sub" id="bkO" style="margin-top:6px;overflow-wrap:anywhere">'+out+'</div>';
 document.getElementById('bkS').onclick=function(){set('Đang hỏi backend…');call('/api/summary',null,function(e,j){if(e||!j||!j.ok)return set('⚠️ Backend demo chưa phản hồi, thử lại sau.');set('✅ <b>'+esc(j.tong_kk)+'</b> KK · <b>'+esc(j.so_o_trong_ban_ve)+'</b> ô · <b>'+esc(j.so_cum)+'</b> cụm<br><span class="pill">'+esc(j.che_do)+'</span><br>Nguồn: '+esc(j.nguon))})};
 document.getElementById('bkP').onclick=function(){var v=document.getElementById('bkN').value;set('Đang gửi…');call('/api/note',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({noi_dung:v})},function(e,j){if(e||!j)return set('⚠️ Backend demo chưa phản hồi, thử lại sau.');if(!j.ok)return set('🚫 Backend từ chối: '+esc(j.loi));set('✅ Echo: “'+esc(j.noi_dung)+'” · <span class="pill">'+esc(j.che_do)+'</span> · luu='+esc(j.luu))})}}
function set(h){out=h;var o=document.getElementById('bkO');if(o)o.innerHTML=h}
draw();
})();
