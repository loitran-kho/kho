/* huong_dan_spotlight.js — Hướng dẫn "tắt tối màn hình, chỉ sáng mục đang chỉ" (cầm tay chỉ việc).
   Chạy tự động 1 lần ở Mandala (trang chủ); xem lại bằng nút ❓ Hướng dẫn. Lưu "đã xem": localStorage 'kho_lol_v1'.
   Không đổi dữ liệu, không gọi mạng. Chạy thủ công: KHO_LOL.start(true). Sang trang Tra cứu: index.html?tc=1&lol=1 */
(function(){
var KEY='kho_lol_v1',Z=2147483000;
function seen(){try{return localStorage.getItem(KEY)==='1'}catch(e){return false}}
function mark(){try{localStorage.setItem(KEY,'1')}catch(e){}}
var page=/mandala_kho/.test(location.pathname)?'mandala':'index';
var S={
mandala:[
 {sel:'#mand',t:'① Mandala 12 dãy — trang chủ',m:'Mỗi <b>cánh</b> là một dãy kệ (F1…F12). Màu thể hiện mức đầy. Chạm một cánh để xem dãy đó; chạm <b>⚠</b> để xem các ô vượt tải.'},
 {sel:'#bs',t:'② Chạm dãy → có nút dẫn đường',m:'Khi chọn một dãy, ở đây hiện nút <b>🌊 bản đồ nước</b>, <b>📋 danh sách vật tư</b>, <b>🔎 Tra cứu</b>. Bấm chip <b>⚠ … ô vượt tải</b> sẽ hiện đúng các ô đó.'},
 {sel:'#secMap',t:'③ Bản đồ mức nước (tải trọng)',m:'Mặt bằng kho: cột nước càng cao là kệ càng gần đầy tải. Chạm một cụm để lọc danh sách bên dưới; đổi lớp xem bằng các nút phía trên.'},
 {sel:'#q',up:'.g',t:'④ Ô tìm kiếm & micro 🎤',m:'Gõ tên, mã KK hay vị trí. Có thể bấm 🎤 và nói, ví dụ: <b>“phi sáu ren mười”</b>.'},
 {sel:'#nbMain',t:'⑤ Thanh dưới cùng',m:'<b>☸️ Mandala</b> (trang chủ) · <b>🌊 Mức nước</b> (tiến độ/tải trọng) · <b>🔎 Tra cứu</b> (tìm vật tư, thẻ vật tư) · <b>🧰 Công cụ</b> · <b>❓ Hướng dẫn</b> (xem lại bài này).',next:{label:'Sang Tra cứu →',href:'index.html?tc=1&lol=1'}}
],
index:[
 {sel:'#f',t:'⑥ Tra cứu vật tư',m:'Gõ <b>mã KK</b>, <b>vị trí</b> hoặc <b>tên</b>. Muốn thu hẹp: nhiều ý cách nhau bằng <b>dấu phẩy</b>. Kết quả mở ra thẻ vật tư.'},
 {sel:'.plan',t:'⑦ Mặt bằng & phân khu',m:'Ô <b>tô cam</b> là nơi có món bạn tìm. Chạm cụm để xem các ô bên trong.'},
 {sel:'#hdHome',t:'⑧ Quay về trang chủ',m:'Bấm đây để về <b>Mandala</b> bất cứ lúc nào. Hết hướng dẫn!'}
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
function init(){var h=document.getElementById('nbHelp');if(h)h.onclick=function(ev){ev.preventDefault();start(true)};
 if(/[?&]lol=1\b/.test(location.search))setTimeout(function(){start(true)},700);
 else if(page==='mandala'&&!seen()){var n=0,t=setInterval(function(){n++;var w=document.getElementById('npcWl');var o=w&&/open/.test(w.className);if(!o&&n>2){clearInterval(t);start(false)}else if(n>100)clearInterval(t)},600)}}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',init);else init();
})();
