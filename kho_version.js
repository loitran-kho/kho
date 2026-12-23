/* kho_version.js — dấu phiên bản (nhỏ, nằm dưới mọi nút). Chạm vào để xem đầy đủ. Mỗi lần giao bản mới chỉ sửa dòng V. */
(function(){var V='2026-12-23 18:10 · Mặt đứng kệ 2 hàng chồng như trang Tra cứu; Kho không gian 3D: không lật gương, các dãy luôn thẳng hàng, nút Đặt lại góc nhìn';
window.KHO_VER=V;
/* vá dự phòng: thanh tiêu đề tự xuống dòng để nút 🗂 không bị đẩy ra ngoài màn hình (có tác dụng dù index.html/index_plus.js trên máy còn bản cũ) */
(function(){try{var st=document.createElement('style');st.id='khoHdrFix';st.textContent='.hdr{display:flex!important;align-items:center;gap:8px;flex-wrap:wrap!important}.hdr h1{margin:0;flex:1 1 100%!important;min-width:0}.hbt{flex:none;margin-left:auto}.hdr{gap:4px 6px!important}#gxb{margin:0!important;padding:0 6px!important;min-height:40px;min-width:38px}.hdr a[href="trang_chu.html"]{margin:0!important;padding:0 6px!important;font-size:13px!important;min-height:40px;display:inline-flex!important;align-items:center}';(document.head||document.documentElement).appendChild(st)}catch(e){}})();
function add(){if(document.getElementById('khoVer'))return;var d=document.createElement('div');d.id='khoVer';
 var m=V.match(/^\d{4}-(\d\d)-(\d\d) (\d\d:\d\d)/),s=m?m[2]+'/'+m[1]+' '+m[3]:V.slice(0,12),open=false,t=0;d.textContent='v '+s;
 d.style.cssText='position:fixed;left:6px;bottom:calc(3px + env(safe-area-inset-bottom,0px));z-index:1;font:10px system-ui,sans-serif;color:#7a8696;background:#ffffffb0;padding:1px 6px;border-radius:6px;max-width:92vw;line-height:1.3;cursor:pointer';
 d.addEventListener('click',function(){open=!open;d.textContent=open?'v '+V:'v '+s;d.style.zIndex=open?'99':'1';clearTimeout(t);if(open)t=setTimeout(function(){open=false;d.textContent='v '+s;d.style.zIndex='1'},5000)});
 (document.body||document.documentElement).appendChild(d)}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',add);else add()})();
