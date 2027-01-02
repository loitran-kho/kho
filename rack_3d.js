/* rack_3d.js — 🧊 Nghiêng khối 2D⇄3D + tia laser chỉ ô cho mặt đứng kệ (index.html#F1-1…).
   Độ cao ô lấy từ lớp sức chứa do dữ liệu thật sinh ra (cg/cy/cr/cx), không dò màu. Chỉ quan sát #out. */
(function(){
if(/[?&]goc=1/.test(location.search))return;
var out=document.getElementById('out');if(!out)return;
function ls(k,v){try{if(v===undefined)return localStorage.getItem(k);localStorage.setItem(k,v)}catch(e){return null}}
var ON=false,RX=44,RZ=-16,FX=ls('kho_r3d_fx')!=='0',SEL=null,L=null,drag=null,moved=false,t0=0,raf=0;
var NAME={cg:'Thoáng',cy:'Vừa',cr:'Gần đầy',cx:'Quá tải >100%',hl:'Khớp tìm kiếm',has:'Có nhãn'};
function card(){return out.querySelector('.card')}
function cells(){return [].slice.call(out.querySelectorAll('.elev .cell'))}
function mkL(){if(L)return;L=document.createElement('div');L.id='r3L';L.innerHTML='<div class="bm"></div><div class="rg"></div>';document.body.appendChild(L)}
function place(){if(!L)return;var c=SEL;if(!c||!document.body.contains(c)||!FX){L.classList.remove('on');return}
 var r=c.getBoundingClientRect();if(r.bottom<0||r.top>innerHeight||!r.width){L.classList.remove('on');return}
 var x=r.left+r.width/2,y=r.top+r.height/2;L.style.transform='translate('+x+'px,'+y+'px)';L.classList.add('on')}
function settle(){cancelAnimationFrame(raf);t0=performance.now();(function f(t){place();if(t-t0<1000)raf=requestAnimationFrame(f)})(t0)}
function info(){var i=document.getElementById('r3I');if(!i)return;if(!SEL){i.textContent=ON?'3D: vuốt để xoay · chạm 1 ô để ngắm, chạm lần nữa để mở':'Bấm 🧊 Nghiêng khối để xem mặt đứng kệ dạng 3D';return}
 var ti=SEL.getAttribute('title')||'',cls=['cx','cr','cy','cg','hl','has'].filter(function(k){return SEL.classList.contains(k)})[0];
 i.innerHTML='<b>'+ti.replace(/ — /g,' · ')+'</b>'+(cls?' · '+NAME[cls]:'')+(ON?' · chạm lần nữa để mở':'')}
function aim(c){cells().forEach(function(x){x.classList.remove('r3-sel')});SEL=c||null;if(c)c.classList.add('r3-sel');info();settle()}
function apply(){var cd=card();if(!cd)return;cd.classList.toggle('r3-on',ON);document.body.classList.toggle('r3-on',ON);
 var st=cd.querySelector('.r3-stage');if(st){st.style.setProperty('--rx',RX+'deg');st.style.setProperty('--rz',RZ+'deg')}
 var b=document.getElementById('r3T');if(b){b.classList.toggle('on',ON);b.textContent=ON?'📐 Về 2D':'🧊 Nghiêng khối'}
 var f=document.getElementById('r3F');if(f){f.textContent='✨ Laser: '+(FX?'BẬT':'TẮT');f.classList.toggle('off',!FX)}
 info();settle()}
function toggle(v){ON=v===undefined?!ON:!!v;if(ON){RX=44;RZ=-16;if(!SEL){var h=out.querySelector('.elev .cell.hl');if(h)SEL=h}}apply()}
function setup(){var cd=card(),e=cd&&cd.querySelector('.elev');if(!cd||!e||cd.querySelector('.r3-bar'))return;mkL();
 var st=document.createElement('div');st.className='r3-stage';e.parentNode.insertBefore(st,e);st.appendChild(e);
 var bar=document.createElement('div');bar.className='r3-bar';bar.innerHTML='<button type="button" id="r3T">🧊 Nghiêng khối</button><button type="button" id="r3F">✨ Laser: BẬT</button><span id="r3I"></span>';
 cd.insertBefore(bar,st);
 bar.querySelector('#r3T').onclick=function(){toggle()};
 bar.querySelector('#r3F').onclick=function(){FX=!FX;ls('kho_r3d_fx',FX?'1':'0');apply()};
 st.addEventListener('pointerdown',function(ev){if(!ON)return;drag={x:ev.clientX,y:ev.clientY};moved=false});
 st.addEventListener('pointermove',function(ev){if(!ON||!drag)return;var dx=ev.clientX-drag.x,dy=ev.clientY-drag.y;if(!moved&&Math.abs(dx)+Math.abs(dy)<8)return;moved=true;document.body.classList.add('r3-drag');
  RZ=Math.max(-50,Math.min(35,RZ+dx*.35));RX=Math.max(20,Math.min(65,RX-dy*.25));drag={x:ev.clientX,y:ev.clientY};st.style.setProperty('--rx',RX+'deg');st.style.setProperty('--rz',RZ+'deg');place()});
 function up(){drag=null;document.body.classList.remove('r3-drag');setTimeout(function(){moved=false},60)}
 st.addEventListener('pointerup',up);st.addEventListener('pointercancel',up);
 var h=cd.querySelector('.elev .cell.hl');SEL=h||null;if(h)h.classList.add('r3-sel');apply()}
out.addEventListener('click',function(ev){var a=ev.target.closest&&ev.target.closest('.elev a.cell');if(!a)return;
 if(moved){ev.preventDefault();return}
 if(ON&&SEL!==a){ev.preventDefault();aim(a)}},true);
addEventListener('scroll',place,{passive:true});addEventListener('resize',place);
var tm;new MutationObserver(function(){cancelAnimationFrame(tm);tm=requestAnimationFrame(function(){SEL=null;if(L)L.classList.remove('on');setup();if(!card()||!card().querySelector('.r3-bar')){document.body.classList.remove('r3-on');if(L)L.classList.remove('on')}else{apply()}})}).observe(out,{childList:true});
setup();
window.CosmicRack3D={
 aimAtCell:function(code){var c=cells().filter(function(x){return (x.getAttribute('title')||'').indexOf(code+' ')===0})[0];if(c)aim(c);return !!c},
 aimAtSlotNumber:function(n,tier){var re=new RegExp('\\.'+(tier||'\\d+')+'\\.'+n+' ');var c=cells().filter(function(x){return re.test(x.getAttribute('title')||'')})[0];if(c)aim(c);return !!c},
 toggle3D:toggle,isOn:function(){return ON}};
})();
