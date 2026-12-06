/* tra_cuu_log.js — "bóng ma thợ săn": ghi lại các lượt tra cứu (kể cả tìm KHÔNG ra) để đánh giá nhu cầu/tần suất.
   Ghi: từ khoá, số kết quả, giờ, tên người (nếu đã nhập ở Nhật ký), thiết bị. KHÔNG ghi IP, không ghi nội dung nào khác.
   Nơi lưu: (1) localStorage 'kho_tracuu_log' (tối đa 500) ; (2) gửi về Google Sheet tab "tracuu" qua Apps Script (cần bản .gs mới, xem Apps_Script_DongGop.gs).
   Tắt: ?nolog=1 trên địa chỉ. Chỉ chạy trên trang có ô #q. Không đổi hành vi tìm kiếm. */
(function(){
var URL_='https://script.google.com/macros/s/AKfycbzr-r3WX5GMAzIthtMxKTIF1NoyA2LJy_40wfsTXCZ962f9c6tBg0b6aF-f30GLn35MPQ/exec',TOK='Tieuthienthanbelangthang@0601199906011999060119990601199906011999060119990601199906011999',KEY='kho_tracuu_log';
if(/[?&]nolog=1/.test(location.search))return;
function ls(k,v){try{if(v===undefined)return localStorage.getItem(k);localStorage.setItem(k,v)}catch(e){return null}}
function cnt(t){try{var f=window.fold||function(s){return String(s).toLowerCase()},tk=f(t).split(/\s+/).filter(Boolean);if(!tk.length||!window.DATA)return -1;
 return DATA.filter(function(r){var h=window.hay?hay(r):f(JSON.stringify(r));return tk.every(function(k){return h.indexOf(k)>=0})}).length}catch(e){return -1}}
var last='',tm=null;
function rec(t){t=(t||'').replace(/["“”„]/g,' ').replace(/\s+/g,' ').trim();if(t.length<2||t===last)return;if(/\.html|https?:|\?q=|^file:/i.test(t))return;last=t;
 var o={ts:new Date().toISOString(),q:t.slice(0,80),n:cnt(t),who:ls('kho_who')||'',dev:/Mobi|iPhone|Android/i.test(navigator.userAgent)?'đt':'máy tính',pg:location.pathname.split('/').pop()||'index'};
 var a=[];try{a=JSON.parse(ls(KEY)||'[]')}catch(e){}a.push(o);ls(KEY,JSON.stringify(a.slice(-500)));
 try{fetch(URL_,{method:'POST',mode:'no-cors',headers:{'Content-Type':'text/plain;charset=utf-8'},body:JSON.stringify({token:TOK,type:'tracuu',data:o})})}catch(e){}}
function hook(){var q=document.getElementById('q');if(!q)return;q.addEventListener('input',function(){clearTimeout(tm);tm=setTimeout(function(){rec(q.value)},2000)});
 q.addEventListener('keydown',function(e){if(e.key==='Enter'){clearTimeout(tm);rec(q.value)}})}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',hook);else hook();
window.KHO_TRACUU={log:function(){try{return JSON.parse(ls(KEY)||'[]')}catch(e){return[]}}};
})();
