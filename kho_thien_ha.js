/* kho_thien_ha.js — chế độ "Thiên hà Kho Lỏ" (giao diện nền vũ trụ, TÙY CHỌN, mặc định TẮT).
   Dùng: <script src="kho_thien_ha.js"></script> rồi gọi KHO_GALAXY.toggle(). Nhớ lựa chọn trong localStorage 'kho_galaxy'.
   Tự vẽ bằng canvas; nếu có img/thien_ha.jpg thì dùng làm nền (cùng máy chủ, không tải từ nơi khác). Tôn trọng "giảm chuyển động" của hệ thống. */
(function(){var K='kho_galaxy',on=false,cv=null,raf=0,st=[];
function get(){try{return localStorage.getItem(K)==='1'}catch(e){return false}}function put(v){try{localStorage.setItem(K,v?'1':'0')}catch(e){}}
var css=document.createElement('style');css.textContent='html.gx:root:not(#gx){--bg:#05070f;--c:rgba(20,26,56,.80);--t:#e8ecff;--m:#a3aedb;--l:rgba(120,140,220,.30);--ac:#7aa7ff;--card:rgba(20,26,56,.82);--fg:#e8ecff;--mute:#a3aedb;--line:rgba(120,140,220,.30);--ink:#9fc0ff;color-scheme:dark}html.gx body{background:transparent}#gxc{position:fixed;inset:0;width:100%;height:100%;z-index:-1;background:radial-gradient(ellipse at 20% 10%,#1a1450 0,transparent 55%),radial-gradient(ellipse at 85% 80%,#2a0f45 0,transparent 55%),#05070f}';document.head.appendChild(css);
function draw(t){var c=cv.getContext('2d'),w=cv.width,h=cv.height;c.clearRect(0,0,w,h);
 st.forEach(function(s){var a=.4+.6*Math.abs(Math.sin(t/1000*s.f+s.p));c.globalAlpha=a;c.fillStyle=s.c;c.beginPath();c.arc(s.x*w,s.y*h,s.r,0,6.3);c.fill()});c.globalAlpha=1;
 if(!matchMedia('(prefers-reduced-motion: reduce)').matches)raf=requestAnimationFrame(draw)}
function size(){if(!cv)return;var d=Math.min(devicePixelRatio||1,2);cv.width=innerWidth*d;cv.height=innerHeight*d;st.forEach(function(s){s.r=s.r0*d})}
/* Ảnh nền TÙY CHỌN: đặt file img/thien_ha.jpg (ảnh có bản quyền cho phép dùng; nén ≤ 300 KB). Không có ảnh thì dùng nền sao tự vẽ. */
function tryImg(){var u='img/thien_ha.jpg?v='+(window.KHO_VERSION?encodeURIComponent(String(window.KHO_VERSION).slice(0,16)):'1'),im=new Image();
 im.onload=function(){if(!cv)return;cv.style.backgroundImage='linear-gradient(rgba(3,5,14,.5),rgba(3,5,14,.5)),url("'+u+'")';cv.style.backgroundSize='auto,cover';cv.style.backgroundPosition='center';cv.style.backgroundRepeat='no-repeat';cv.setAttribute('data-img','ok');try{console.log('[thien_ha] đã nạp ảnh nền',u,im.naturalWidth+'x'+im.naturalHeight)}catch(e){}};
 im.onerror=function(){if(cv)cv.setAttribute('data-img','loi');try{console.warn('[thien_ha] KHÔNG nạp được ảnh',u,'→ kiểm tra file img/thien_ha.jpg (chữ thường) đã Commit và Pages đã build xong')}catch(e){}};im.src=u}
function start(){if(cv)return;cv=document.createElement('canvas');cv.id='gxc';tryImg();document.body.insertBefore(cv,document.body.firstChild);
 var C=['#ffffff','#bcd2ff','#ffe9b8','#d8b8ff'];st=[];for(var i=0;i<140;i++)st.push({x:Math.random(),y:Math.random(),r0:Math.random()<.1?1.8:.8+Math.random()*.8,f:.5+Math.random()*2,p:Math.random()*6,c:C[i%4]});
 size();addEventListener('resize',size);draw(0)}
function stop(){cancelAnimationFrame(raf);removeEventListener('resize',size);if(cv){cv.remove();cv=null}}
function set(v){on=!!v;document.documentElement.classList.toggle('gx',on);if(on)start();else stop();put(on);var b=document.getElementById('gxb');if(b)b.setAttribute('aria-pressed',on)}
window.KHO_GALAXY={toggle:function(){set(!on)},set:set,isOn:function(){return on}};
function init(){if(get())set(true)}if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',init);else init();
})();
