/* huong_dan_spotlight.js — Hướng dẫn "tắt tối màn hình, chỉ sáng mục đang chỉ" (cầm tay chỉ việc).
   Chạy tự động 1 lần ở Mandala (trang chủ); xem lại bằng nút ❓ Hướng dẫn. Lưu "đã xem": localStorage 'kho_lol_v3' (đổi số để hiện lại 1 lần sau khi có thay đổi lớn).
   Không đổi dữ liệu, không gọi mạng. Chạy thủ công: KHO_LOL.start(true). Sang trang Tra cứu: index.html?tc=1&lol=1 */
(function(){
var KEY='kho_lol_v3',Z=2147483000;
function seen(){try{return localStorage.getItem(KEY)==='1'}catch(e){return false}}
function mark(){try{localStorage.setItem(KEY,'1')}catch(e){}}
var page=/mandala_kho/.test(location.pathname)?'mandala':'index';
var S={
mandala:[
 {sel:'#mand',t:'① Mandala 12 dãy — trang chủ',m:'Mỗi <b>cánh</b> là một dãy kệ (F1…F12). Màu thể hiện mức đầy. Chạm một cánh để xem dãy đó; chạm <b>⚠</b> để xem các ô vượt tải.'},
 {sel:'#bs',t:'② Chạm dãy → có nút dẫn đường',m:'Khi chọn một dãy, ở đây hiện nút <b>🌊 bản đồ nước</b>, <b>📋 danh sách vật tư</b>, <b>🔎 Tra cứu</b>. Bấm chip <b>⚠ … ô vượt tải</b> sẽ hiện đúng các ô đó.'},
 {sel:'#secSearch',t:'③ Ô tìm kiếm, micro 🎤 và Lọc 4D',m:'Gõ tên, mã KK hay vị trí; bấm 🎤 và nói, ví dụ <b>“phi sáu ren mười”</b>. <b>🧊 Lọc 4D</b> thu hẹp theo Ø và hệ.'},
 {sel:'#secMap .lm',up:'.row',t:'④ Đổi lớp xem của bản đồ',m:'<b>⚖️ Tải trọng</b> · <b>📦 Tỉ trọng box</b> · <b>🧱 Độ đặc KK</b> · <b>🌡️ Áp lực xuất/âm</b> (ước tính). Nút <b>Rõ chữ</b> phóng to chữ trong ô.'},
 {sel:'#r1',up:'.wh',t:'⑤ Bản đồ mức nước (tải trọng)',m:'Mặt bằng kho: cột nước càng cao là kệ càng gần đầy tải. Chạm một cụm để lọc danh sách bên dưới; Mandala và bản đồ đồng bộ với nhau.'},
 {sel:'#secRes',t:'⑥ Danh sách kết quả',m:'Các vật tư của dãy/cụm bạn vừa chọn. Chạm một dòng để mở thẻ vật tư đầy đủ.'},
 {sel:'#secToday',t:'⑦ Hôm nay — việc cần xử lý',m:'Gồm <b>🔁 vòng lặp phản hồi</b> (quá hạn, sắp hết hạn, thiếu kích thước…), <b>🕑 5 thao tác gần nhất</b> và <b>🌱 Kaizen mỗi ngày</b>.'},
 {sel:'#secTools',t:'⑧ Toàn bộ công cụ',m:'Mọi công cụ của kho xếp theo nhóm (Vận hành · 3D &amp; Tiên tri · Phòng Lab). Lọc nhóm bằng các nút phía trên.'},
 {sel:'#nbMain',t:'⑨ Thanh dưới cùng',m:'<b>☸️ Mandala</b> · <b>🌊 Mức nước</b> · <b>🔎 Tra cứu</b> · <b>🧰 Công cụ</b> · <b>❓ Hướng dẫn</b> (xem lại bài này bất cứ lúc nào).',next:{label:'Sang Tra cứu →',href:'index.html?tc=1&lol=1'}}
],
index:[
 {sel:'#f',t:'⑩ Tra cứu vật tư',m:'Gõ <b>mã KK</b>, <b>vị trí</b> hoặc <b>tên</b>. Muốn thu hẹp: nhiều ý cách nhau bằng <b>dấu phẩy</b>. Kết quả mở ra thẻ vật tư.'},
 {sel:'.plan',t:'⑪ Mặt bằng & phân khu',m:'Ô <b>tô cam</b> là nơi có món bạn tìm. Chạm cụm để xem các ô bên trong.'},
 {sel:'#hdHome',t:'⑫ Quay về Mandala',m:'Bấm <b>☸️ Mandala</b> để về trang chủ bất cứ lúc nào. Hết hướng dẫn!'}
]};
var on=false,i=0,list=[],els={};
function css(){if(document.getElementById('lolcss'))return;var s=document.createElement('style');s.id='lolcss';
 s.textContent='#lolb{position:fixed;inset:0;z-index:'+Z+';background:transparent}#lols{position:fixed;z-index:'+(Z+1)+';border-radius:12px;box-shadow:0 0 0 9999px rgba(2,6,18,.82),0 0 0 3px #fbbf24 inset;pointer-events:none;transition:all .25s}'+
 '#lolt{position:fixed;z-index:'+(Z+2)+';left:12px;right:12px;max-width:420px;margin:0 auto;background:#0f172a;color:#e2e8f0;border:1.5px solid #fbbf24;border-radius:14px;padding:12px 14px;font:15px/1.45 system-ui,sans-serif;box-shadow:0 8px 30px rgba(0,0,0,.6)}'+
 '#lolt b.t{display:block;color:#fde68a;font-size:16px;margin-bottom:4px}#lolt .r{display:flex;gap:8px;align-items:center;margin-top:10px;flex-wrap:wrap}#lolt .r span{flex:1;font-size:13px;color:#94a3b8;min-width:48px}'+
 '#lolt button{min-height:44px;padding:0 14px;border-radius:10px;border:1px solid #475569;background:#1e293b;color:#e2e8f0;font:700 15px system-ui;cursor:pointer}#lolt button.p{background:#fbbf24;color:#1c1400;border-color:#fbbf24}';
 document.head.appendChild(s)}
function vis(e){if(!e)return false;var r=e.getBoundingClientRect();return r.width>0&&r.height>0}
function tgt(s){var e=document.querySelector(s.sel);if(e&&s.up){var u=e.closest(s.up);if(u)e=u}return e}
function place(){if(!on)return;var s=list[i],e=tgt(s);if(!vis(e))return;var r=e.getBoundingClientRect(),vh=innerHeight,pad=6;
 var top=Math.max(4,r.top-pad),bot=Math.min(vh-4,r.bottom+pad);
 var q=els.s;q.style.left=Math.max(2,r.left-pad)+'px';q.style.top=top+'px';q.style.width=Math.min(innerWidth-4,r.width+pad*2)+'px';q.style.height=Math.max(20,bot-top)+'px';
 var T=els.t,th=T.offsetHeight;
 if(vh-bot-12>=th)T.style.top=(bot+10)+'px';else if(top-12>=th)T.style.top=(top-th-10)+'px';else T.style.top=(vh-th-10)+'px';T.style.bottom='auto'}
function show(){var s=list[i],e=tgt(s);
 try{e.scrollIntoView({block:i&&e.offsetHeight>innerHeight*.5?'start':'center',behavior:'auto'})}catch(x){}
 var last=i===list.length-1;
 els.t.innerHTML='<b class="t">'+s.t+'</b><div>'+s.m+'</div><div class="r"><span>'+(i+1)+' / '+list.length+'</span><button type="button" id="lolx">Bỏ qua</button>'+(i?'<button type="button" id="lolbk">‹ Lùi</button>':'')+'<button type="button" class="p" id="lolnx">'+(last?(s.next?s.next.label:'Xong ✓'):'Tiếp ›')+'</button></div>';
 document.getElementById('lolx').onclick=function(){close()};
 var b=document.getElementById('lolbk');if(b)b.onclick=function(){go(-1)};
 document.getElementById('lolnx').onclick=function(){if(last){var n=s.next;close();if(n)location.href=n.href}else go(1)};
 setTimeout(place,60);setTimeout(place,320)}
function go(d){var j=i+d;if(j<0||j>=list.length)return;i=j;show()}
function close(){if(!on)return;on=false;mark();['b','s','t'].forEach(function(k){var e=els[k];if(e&&e.parentNode)e.parentNode.removeChild(e)});
 removeEventListener('resize',place);document.removeEventListener('keydown',key,true);try{scrollTo(0,0)}catch(x){}}
function key(e){if(e.key==='Escape')close();else if(e.key==='ArrowRight')go(1);else if(e.key==='ArrowLeft')go(-1)}
function start(force){if(on)return;if(!force&&seen())return;css();
 list=(S[page]||[]).filter(function(s){return vis(tgt(s))});if(!list.length)return;
 on=true;i=0;var b=document.createElement('div');b.id='lolb';var s=document.createElement('div');s.id='lols';var t=document.createElement('div');t.id='lolt';t.setAttribute('role','dialog');t.setAttribute('aria-label','Hướng dẫn sử dụng');
 document.body.appendChild(b);document.body.appendChild(s);document.body.appendChild(t);els={b:b,s:s,t:t};
 addEventListener('resize',place);document.addEventListener('keydown',key,true);show()}
window.KHO_LOL={start:start,close:close,reset:function(){try{localStorage.removeItem(KEY)}catch(e){}}};
function init(){['nbHelp','bHelp'].forEach(function(id){var h=document.getElementById(id);if(h)h.onclick=function(ev){ev.preventDefault();start(true)}});
 if(/[?&]lol=1\b/.test(location.search))setTimeout(function(){start(true)},700);
 else if(page==='mandala'&&!seen()){var n=0,t=setInterval(function(){n++;var w=document.getElementById('npcWl');var o=w&&/open/.test(w.className);if(!o&&n>2){clearInterval(t);start(false)}else if(n>2000)clearInterval(t)},600)}
 else if(page==='index'&&!seen()&&!location.hash){setTimeout(function(){start(false)},2500)}}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',init);else init();
})();
