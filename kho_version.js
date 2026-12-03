/* kho_version.js — dấu phiên bản (nhỏ, nằm dưới mọi nút). Chạm vào để xem đầy đủ. Mỗi lần giao bản mới chỉ sửa dòng V. */
(function(){var V='2026-12-04 01:00 · gộp bản chính: tìm nâng cấp + phân loại QA + bảng Hành tinh + hướng dẫn LOL + âm thanh; phi thuyền vũ trụ sống (nháp)';
window.KHO_VER=V;
function add(){if(document.getElementById('khoVer'))return;var d=document.createElement('div');d.id='khoVer';
 var m=V.match(/^\d{4}-(\d\d)-(\d\d) (\d\d:\d\d)/),s=m?m[2]+'/'+m[1]+' '+m[3]:V.slice(0,12),open=false,t=0;d.textContent='v '+s;
 d.style.cssText='position:fixed;left:6px;bottom:calc(3px + env(safe-area-inset-bottom,0px));z-index:1;font:10px system-ui,sans-serif;color:#7a8696;background:#ffffffb0;padding:1px 6px;border-radius:6px;max-width:92vw;line-height:1.3;cursor:pointer';
 d.addEventListener('click',function(){open=!open;d.textContent=open?'v '+V:'v '+s;d.style.zIndex=open?'99':'1';clearTimeout(t);if(open)t=setTimeout(function(){open=false;d.textContent='v '+s;d.style.zIndex='1'},5000)});
 (document.body||document.documentElement).appendChild(d)}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',add);else add()})();
