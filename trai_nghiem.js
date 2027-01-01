/* trai_nghiem.js — lớp "tra cứu thật kĩ" cho Thẻ vật tư / Box (Antigravity nháp → Acc1 gắn vào kho thật, 19/12/2026).
   Chỉ ĐỌC DOM + dữ liệu có sẵn, KHÔNG ghi dữ liệu. Gồm: banner nhắc, La Bàn LOL (căn bản · chuyên sâu · ping 4 bước),
   Thư viện 3 ảnh đầu thẻ (món+tem | toàn cảnh ô | nhãn hãng/lô; ảnh chưa có → khung chờ), thu gọn dãy chip ở trang Box/Cụm. */
(function(){'use strict';
var out=document.getElementById('out');if(!out||!window.MutationObserver)return;
function esc(s){return String(s==null?'':s).replace(/[&<>"']/g,function(c){return{'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]})}
var css='.tn-ban{margin:8px 0;padding:10px 12px;border-radius:12px;border:1.5px solid #e0a400;background:linear-gradient(90deg,#fde3e3,#fff3c4);color:#5a3b00;font-size:13px}.tn-ban b.t{display:block;font-size:14px;letter-spacing:.02em}'+
'.tn-lb{margin:6px 0 0;padding:6px 10px;border:1px solid #e0a400;border-radius:999px;background:#fff;color:#5a3b00;font:inherit;font-weight:700;cursor:pointer}'+
'.tn-pn{display:none;margin-top:8px;padding:8px;border-radius:10px;background:rgba(255,255,255,.7);color:#2b2b2b}.tn-pn.open{display:block}.tn-pn .m{display:flex;gap:6px;flex-wrap:wrap;margin-bottom:6px}'+
'.tn-pn .m button,.tn-q button{font:inherit;font-size:12px;font-weight:700;padding:4px 9px;border-radius:999px;border:1px solid #888;background:#fff;color:#222;cursor:pointer}.tn-pn .m button.on{background:#1f6feb;color:#fff;border-color:#1f6feb}'+
'.tn-st{display:none;margin:0;padding:0;list-style:none}.tn-st.on{display:block}.tn-st li{margin:0 0 5px;padding:5px 8px;border-left:3px solid #e0a400;background:rgba(255,255,255,.6);border-radius:6px;font-size:12.5px}'+
'.tn-q{margin-top:6px;font-size:12.5px;font-weight:700}.tn-ping{outline:3px solid #fbbf24!important;outline-offset:2px;animation:tnp 1s ease-in-out infinite}@keyframes tnp{50%{box-shadow:0 0 0 8px rgba(251,191,36,.35)}}'+
'.tn-ph{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:6px;margin:8px 0}.tn-ph button{position:relative;aspect-ratio:1.2;border:1px solid #9aa;border-radius:10px;overflow:hidden;background:#eef1f6;color:#456;font:inherit;font-size:11px;cursor:pointer;padding:0;display:flex;align-items:flex-end;justify-content:center}'+
'.tn-ph button img{position:absolute;inset:0;width:100%;height:100%;object-fit:cover}.tn-ph button span{position:relative;z-index:1;width:100%;background:rgba(0,0,0,.55);color:#fff;padding:2px 3px;text-align:center}'+
'.tn-ph button.no{align-items:center;text-align:center;border-style:dashed}.tn-ph button.no span{background:none;color:#567}'+
'.tn-lbx{position:fixed;inset:0;z-index:99;background:rgba(2,6,23,.92);display:none;align-items:center;justify-content:center;padding:14px;flex-direction:column;gap:10px;color:#fff;text-align:center}.tn-lbx.open{display:flex}.tn-lbx img{max-width:100%;max-height:72vh;border-radius:10px}.tn-lbx button{font:inherit;padding:8px 14px;border-radius:10px;border:1px solid #fff;background:transparent;color:#fff;font-weight:700}'+
'.tn-fold{margin:6px 0}.tn-fold>summary{cursor:pointer;font-size:12.5px;color:var(--mute,#667);padding:4px 0}';
var st=document.createElement('style');st.textContent=css;document.head.appendChild(st);
var lbx=document.createElement('div');lbx.className='tn-lbx';lbx.innerHTML='<div id="tnLt"></div><div id="tnLb"></div><div id="tnLp" style="font-size:12px;color:#9fb0d6"></div><button type="button" id="tnLx">✕ Đóng</button>';document.body.appendChild(lbx);
lbx.addEventListener('click',function(e){if(e.target===lbx||e.target.id==='tnLx')lbx.classList.remove('open')});
function route(){var h=decodeURIComponent(location.hash.replace(/^#/,''));if(/^kk-?\d/i.test(h))return 'kk';if(/^F\d+([-.]\d+){1,3}$/i.test(h))return 'loc';return ''}
var GUIDE_B=['<b>Bước 1 · Xem đúng Ô.</b> Đọc mã vị trí ở đầu thẻ (vd <code>F1.1.2.13</code> = dãy 1, cụm 1, tầng 2, ô 13). Bấm “xem cả box” để thấy hàng xóm.','<b>Bước 2 · Soi số TEM.</b> Số đỏ trên túi là tem huy hiệu, <u>không phải số ô</u>. So ảnh trong Thư viện 3 ảnh với túi trước mắt.','<b>Bước 3 · Đọc Biến thể và Thẻ Cha.</b> Cùng tên nhưng khác ren trong/ngoài hoặc hậu tố thì khác hàng. Xem SKU này còn ở ô khác gần hơn không.','<b>Bước 4 · Lấy xong chốt số.</b> Bấm <b>➖ Xuất nhanh</b> (hoặc <b>↩️ Trả lại kho</b> nếu lấy dư). Không tự ý lấy rồi bỏ đi làm lệch tồn.'];
var GUIDE_P=['<b>⚖️ Đọc cảnh báo tải trọng.</b> Ô báo vượt tải hộp (số ước tính) thì ưu tiên lấy từ hộp đó và cân thử trước khi kết luận.','<b>🧬 Giải nghĩa model.</b> Ký tự trong model quyết định dùng được hay không (ren trong/ngoài, có từ, có đệm…). Chưa chắc thì xem trang giải nghĩa hoặc hỏi người kiểm kê.','<b>📏 Tầng cao.</b> Tầng từ 5 trở lên (cao ≳ 1,8 m) cần thang và dây an toàn; đồ nặng nên hạ xuống tầng thấp.','<b>🕸️ Mục “Cần xác nhận”.</b> Là chỗ đang ghi tạm; thấy sai thực tế thì báo qua nút Kaizen thay vì tự sửa.'];
function banner(rt){var d=document.createElement('div');d.className='tn-ban';
 d.innerHTML='<b class="t">🚨 TRA CỨU THẬT KĨ TRANG NÀY TRƯỚC KHI RA KHO LẤY ĐỒ</b>Xem đúng <b>Vị trí (Ô)</b> · <b>Số TEM</b> · <b>Biến thể</b> · <b>Thẻ Cha cùng SKU</b> rồi mới lấy — lấy xong nhớ bấm <b>➖ Xuất nhanh</b>.<br><button type="button" class="tn-lb">🧭 La Bàn LOL (hướng dẫn)</button>'+
 '<div class="tn-pn"><div class="m"><button type="button" class="on" data-m="b">🎓 Căn bản</button><button type="button" data-m="p">⚔️ Chuyên sâu</button><button type="button" data-m="q">🎯 Ping chỉ đường 4 bước</button></div>'+
 '<ul class="tn-st on" data-s="b">'+GUIDE_B.map(function(x){return '<li>'+x+'</li>'}).join('')+'</ul><ul class="tn-st" data-s="p">'+GUIDE_P.map(function(x){return '<li>'+x+'</li>'}).join('')+'</ul><div class="tn-st" data-s="q"><div class="tn-q" id="tnq"></div></div></div>';
 var pn=d.querySelector('.tn-pn'),qs=0;
 d.querySelector('.tn-lb').onclick=function(){pn.classList.toggle('open')};
 d.querySelectorAll('.m button').forEach(function(b){b.onclick=function(){var m=b.getAttribute('data-m');d.querySelectorAll('.m button').forEach(function(x){x.classList.toggle('on',x===b)});d.querySelectorAll('.tn-st').forEach(function(u){u.classList.toggle('on',u.getAttribute('data-s')===m)});if(m==='q'){qs=0;step()}else clr()}});
 function clr(){document.querySelectorAll('.tn-ping').forEach(function(e){e.classList.remove('tn-ping')})}
 var STEPS=[['a.loc','Nhìn <b>vị trí (ô)</b> đang nháy vàng: đúng ô này mới là chỗ lấy.'],['.tem,a.pic,.tn-ph','Đối chiếu <b>TEM / ảnh túi</b> với món trước mắt.'],['.dupbox,.lnk,.dup,[id*=bien],[class*=bien]','Kiểm <b>Biến thể</b> và <b>Thẻ Cha cùng SKU</b> (nếu thẻ có).'],['.qa','Lấy xong bấm <b>➖ Xuất nhanh</b> để sổ tồn không lệch.']];
 function step(){clr();var q=document.getElementById('tnq');if(rt!=='kk'){q.innerHTML='Mở một <b>thẻ vật tư (KK-xxxx)</b> rồi bấm lại “Ping”.';return}
  if(qs>=STEPS.length){q.innerHTML='✅ Xong 4 bước. <button type="button" id="tnr">Làm lại</button>';document.getElementById('tnr').onclick=function(){qs=0;step()};return}
  var s=STEPS[qs],el=out.querySelector(s[0]);qs++;if(el){el.classList.add('tn-ping');el.scrollIntoView({block:'center',behavior:'smooth'})}
  q.innerHTML='🎯 Bước '+qs+'/4 · '+s[1]+(el?'':' <i>(thẻ này không có mục đó)</i>')+' <button type="button" id="tnn">Tiếp ›</button>';document.getElementById('tnn').onclick=step}
 return d}
function photos(){var card=out.querySelector('.card');if(!card)return;var head=card.querySelector('.head');if(!head)return;
 var cd=card.querySelector('.code'),kk=cd&&(/KK-\d{4}/.exec(cd.textContent)||[])[0],lc=card.querySelector('a.loc'),vt=lc&&(/F\d+(\.\d+)+/.exec(lc.textContent)||[])[0];if(!kk||!vt)return;
 var dir='img/'+vt.replace(/\./g,'_')+'/',pic=card.querySelector('a.pic'),big=pic&&pic.getAttribute('data-big')||(dir+'big/'+kk+'.jpg');
 var S=[['📷 Món + TEM',[big]],['📦 Toàn cảnh ô (sau kiểm kê)',[dir+'big/toancanh_2.jpg',dir+'big/toancanh_1.jpg',dir+'toancanh_1.jpg',dir+'toan_canh_o.jpg']],['🏷️ Nhãn hãng/lô (đã cắt)',[dir+'big/nhan_'+kk+'.jpg',dir+'nhan_'+kk+'.jpg','img/nhan_'+kk+'.jpg']]];
 var w=document.createElement('div');w.className='tn-ph';
 S.forEach(function(s,i){var b=document.createElement('button');b.type='button';b.innerHTML='<span>'+s[0]+'</span>';var k=0,im=new Image();im.alt=s[0];
  im.onload=function(){b.insertBefore(im,b.firstChild);b.className=''};im.onerror=function(){k++;if(k<s[1].length)im.src=s[1][k];else if(i==1&&!b.dataset.fb){b.dataset.fb=1;k=s[1].length;s[1]=s[1].concat(big);s[0]+=' · tạm dùng ảnh đại diện';b.querySelector('span').textContent=s[0];im.src=big}else{b.className='no';b.innerHTML='<span>'+s[0].split(' · ')[0]+(i==2?'<br>Chưa có ảnh nhãn đã cắt':'<br>chưa chụp ảnh')+'</span>'}};im.src=s[1][0];
  b.onclick=function(){var cur=b.querySelector('img');document.getElementById('tnLt').innerHTML='<b>'+esc(s[0])+' · '+esc(kk)+'</b>';document.getElementById('tnLb').innerHTML=cur?'<img src="'+esc(cur.src)+'" alt="">':'<div style="padding:30px;border:1px dashed #9fb0d6;border-radius:10px">Chưa có ảnh này.</div>';document.getElementById('tnLp').textContent=cur?'':'Khi chụp xong, lưu ảnh tại '+s[1][0];lbx.classList.add('open')};
  w.appendChild(b)});
 var a=document.createElement('a');a.href='kho_3D_three.html#to='+encodeURIComponent(vt);a.className='loc';a.textContent='🛰️ Xem ô này trong Kho 3D';a.style.cssText='display:inline-block;margin:0 0 6px';
 head.parentNode.insertBefore(w,head.nextSibling);w.parentNode.insertBefore(a,w.nextSibling)}
function fold(){out.querySelectorAll('.chips').forEach(function(c){if(c.closest('details'))return;var d=document.createElement('details');d.className='tn-fold';if(window.STAT)d.open=true;d.innerHTML='<summary>🔽 Thống kê &amp; bộ lọc (chạm để mở)</summary>';c.parentNode.insertBefore(d,c);d.appendChild(c)})}
var obs=new MutationObserver(function(){run()});
function run(){obs.disconnect();try{var rt=route();if(rt&&!out.querySelector('.tn-ban')){var b=banner(rt),first=out.firstElementChild;if(first&&first.classList.contains('back'))out.insertBefore(b,first.nextSibling);else out.insertBefore(b,out.firstChild);
 if(rt==='kk')photos();else fold()}}catch(e){}obs.takeRecords();obs.observe(out,{childList:true})}
run();
})();
