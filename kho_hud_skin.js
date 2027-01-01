/* kho_hud_skin.js — bật/tắt giao diện Cosmic HUD. Lưu: kho_hud_on ('1'/'0'), kho_hud_theme ('celestial'/'obsidian'). */
(function(){
var on='1',th='celestial';try{on=localStorage.getItem('kho_hud_on')==='0'?'0':'1';th=localStorage.getItem('kho_hud_theme')==='obsidian'?'obsidian':'celestial'}catch(e){}
var l=document.createElement('link');l.rel='stylesheet';l.href='kho_hud_skin.css';document.head.appendChild(l);
/* index.html: Hố biến 2D⇄3D trỗi dậy (Mặt bằng kho) */
if(document.getElementById('hdHome')&&!document.getElementById('mand')){var h1=document.createElement('link');h1.rel='stylesheet';h1.href='ho_bien_hud.css';document.head.appendChild(h1);var h2=document.createElement('script');h2.src='ho_bien_hud.js';window.addEventListener('load',function(){document.body.appendChild(h2)})}
/* Trang Mandala: nạp thêm lớp Cosmic (cosmic_hud.css) — chỉ có tác dụng khi body.hud */
if(document.getElementById('mand')&&document.getElementById('sv')){document.body.classList.add('hud-mand');var l2=document.createElement('link');l2.rel='stylesheet';l2.href='cosmic_hud.css';document.head.appendChild(l2);var l3=document.createElement('script');l3.src='cosmic_hud.js';l3.defer=true;var l4=document.createElement('script');l4.src='cosmic_modules.js';window.addEventListener('load',function(){document.body.appendChild(l3);document.body.appendChild(l4);var l5=document.createElement('script');l5.src='cosmic_v2.js';document.body.appendChild(l5)})}
var C='<svg viewBox="0 0 100 100" fill="none" stroke="#ffd54f"><path d="M2,54 L2,10 L10,2 L54,2" stroke-width="1.6"/><circle cx="34" cy="34" r="20" stroke-dasharray="3,4"/><circle cx="34" cy="34" r="10" stroke="#38bdf8"/></svg>';
['tl','tr','bl','br'].forEach(function(k){var d=document.createElement('div');d.className='hud-c '+k;d.innerHTML=C;document.body.appendChild(d)});
['l','r'].forEach(function(k){var d=document.createElement('div');d.className='hud-r '+k;document.body.appendChild(d)});
function apply(){document.documentElement.setAttribute('data-hud-theme',th);document.body.classList.toggle('hud',on==='1');var is3=!!document.getElementById('bar')&&!document.getElementById('tray')&&!document.getElementById('bSky')&&!document.getElementById('hdHome');document.body.classList.toggle('hud-3d',is3&&!document.getElementById('tray'));document.body.classList.toggle('hud-ship',!!document.getElementById('tray'));document.body.classList.toggle('hud-idx',!document.getElementById('bSky')&&!is3&&!document.getElementById('tray'));var c3=document.getElementById('cHud3');if(c3)c3.checked=on==='1';
 var b=document.getElementById('bHud'),t=document.getElementById('bHudTh');
 if(b){b.textContent='🛰️ HUD: '+(on==='1'?'BẬT':'TẮT');b.classList.toggle('on',on==='1')}
 var hs=document.getElementById('bHudS');if(hs){hs.textContent='🛰️ HUD '+(on==='1'?'BẬT':'TẮT');hs.classList.toggle('on',on==='1')}
 if(t){t.textContent=th==='obsidian'?'🌙 Trạm chỉ huy':'☀️ Thiên giới';t.style.display=on==='1'?'':'none'}
 try{localStorage.setItem('kho_hud_on',on);localStorage.setItem('kho_hud_theme',th)}catch(e){}}
var ref=document.getElementById('bSky')||document.getElementById('hdHome'),idx=!document.getElementById('bSky');
if(ref&&ref.parentNode){
 var b=document.createElement('button');b.className=idx?'hud-b':'btn on';b.id='bHud';b.type='button';b.onclick=function(){on=on==='1'?'0':'1';apply()};
 var t=document.createElement('button');t.className=idx?'hud-b':'btn';t.id='bHudTh';t.type='button';t.onclick=function(){th=th==='obsidian'?'celestial':'obsidian';apply()};
 ref.parentNode.insertBefore(b,ref);ref.parentNode.insertBefore(t,ref)}
if(!ref&&document.getElementById('bar')){var m=document.getElementById('menu');if(m){var lb=document.createElement('label');lb.className='chk';lb.innerHTML='<input type="checkbox" id="cHud3"> 🛰️ Giao diện HUD';m.appendChild(lb);lb.firstChild.onchange=function(){on=this.checked?'1':'0';apply()};var lt=document.createElement('button');lt.className='b';lt.type='button';lt.id='bHudTh3';lt.textContent='☀️/🌙 Đổi chủ đề HUD';lt.onclick=function(){th=th==='obsidian'?'celestial':'obsidian';apply()};m.appendChild(lt)}}
var tr=document.getElementById('tray');if(tr&&!ref){var hb=document.createElement('button');hb.id='bHudS';hb.type='button';hb.onclick=function(){on=on==='1'?'0':'1';apply()};tr.appendChild(hb)}
apply()})();
