/* iphone_hud.js — "1 khung hình iPhone": header 48px + 4 tab dock, mỗi tab 1 màn (chỉ <=480px).
   Không sửa dữ liệu/logic cũ: chỉ thêm class lên body, gắn header/dock, bấm hộ các nút nổi cũ.
   Tắt: index.html?1k=0 (nhớ trong localStorage kho_1k). Bật lại: ?1k=1. Xem bản cũ hẳn: ?goc=1. */
(function(){
try{if(/[?&]1k=0/.test(location.search))localStorage.setItem('kho_1k','0');if(/[?&]1k=1/.test(location.search))localStorage.setItem('kho_1k','1')}catch(e){}
var off=false;try{off=localStorage.getItem('kho_1k')==='0'}catch(e){}
if(off||/[?&]goc=1/.test(location.search)||!matchMedia('(max-width:480px)').matches)return;
var M=/mandala_kho/.test(location.pathname),SS=function(k,v){try{if(v===undefined)return sessionStorage.getItem(k);sessionStorage.setItem(k,v)}catch(e){return null}},LAST=SS('k1last')||'#F1-1',B=document.body,H=document.documentElement;
var TAB=SS('k1tab')||(M?'vu':'ke');
var TABS=[['tra','🔍','Tra cứu'],['ke','▦','Kệ'],['he','🪐','Hệ'],['vu','✦','Vũ trụ']];
var ICO=[['nkb','📖','Nhật ký'],['npcFab','👑','Cấp Ki'],['newb','🧪','Có gì mới'],['cnpb','🧭','Hướng dẫn'],['gtb','?','Giải thích']];
function q(i){return document.getElementById(i)}
function inCl(){return location.hash.length>1}
function cl(){var m=location.hash.match(/^#F\d+-\d+/);return m?m[0].slice(1).replace('-','.'):''}
function title(){return TAB==='tra'?'Tra cứu kho':TAB==='vu'?'Vũ trụ kho':(TAB==='ke'?'Sơ đồ kệ ':'Hệ ')+(cl()||'F1.1')}
function apply(){
 B.classList.remove('k1t-tra','k1t-ke','k1t-he','k1t-vu');B.classList.add('k1t-'+TAB);B.classList.toggle('k1c',inCl());
 var t=q('k1T');if(t)t.innerHTML='<i></i>'+title();
 [].forEach.call(document.querySelectorAll('#k1Dock button'),function(b){b.classList.toggle('on',b.getAttribute('data-t')===TAB)});
 badge();var w=document.querySelector('.wrap');if(w)w.scrollTop=0}
function sync(){
 if(M){if(TAB!=='tra'&&TAB!=='vu')TAB='vu'}
 else if(inCl()){LAST=location.hash;SS('k1last',LAST);if(TAB!=='ke'&&TAB!=='he')TAB='ke'}
 else TAB='tra';
 apply()}
function go(t){
 var here=M?(t==='tra'||t==='vu'):(inCl()&&(t==='ke'||t==='he'));
 SS('k1tab',t);TAB=t;
 if(here){apply();return}
 if(M)location.href='index.html'+LAST;
 else if(t==='ke'||t==='he')location.hash=LAST;
 else location.href='mandala_kho.html'}
function badge(){var f=q('npcFab'),bd=f&&f.querySelector('.bd'),k=q('k1I')&&q('k1I').querySelector('[data-i="npcFab"]');if(!k)return;var o=k.querySelector('b');var v=bd?(bd.textContent||'').trim():'';if(v){if(!o){o=document.createElement('b');k.appendChild(o)}o.textContent=v}else if(o)o.remove()}
function build(){
 if(q('k1Top'))return;
 var top=document.createElement('div');top.id='k1Top';top.innerHTML='<div id="k1T"></div><div id="k1I"></div>';
 var ib=top.querySelector('#k1I');
 ICO.forEach(function(a){var b=document.createElement('button');b.type='button';b.setAttribute('data-i',a[0]);b.setAttribute('aria-label',a[2]);b.textContent=a[1];b.onclick=function(){var o=q(a[0]);if(o)o.click()};ib.appendChild(b)});
 var dock=document.createElement('div');dock.id='k1Dock';
 TABS.forEach(function(a){var b=document.createElement('button');b.type='button';b.setAttribute('data-t',a[0]);b.innerHTML='<span>'+a[1]+'</span>'+a[2]+(a[0]==='ke'||a[0]==='he'?' '+(cl()||'F1.1'):'');b.onclick=function(){go(a[0])};dock.appendChild(b)});
 B.appendChild(top);B.appendChild(dock);
 var off=document.createElement('button');off.id='k1Off';off.type='button';off.textContent='▣ Tắt giao diện 1 khung hình (về bản cuộn dài)';off.onclick=function(){try{localStorage.setItem('kho_1k','0')}catch(e){}location.reload()};
 (document.querySelector('.wrap')||B).appendChild(off)}
function hub(){var k=q('kcF'),w=document.querySelector('.wrap');if(k&&w&&k.parentNode!==w){w.insertBefore(k,q('k1Off'))}return !!k}
function init(){H.classList.add('k1h');B.classList.add('k1');build();sync();window.addEventListener('hashchange',sync);
 document.addEventListener('click',function(e){var b=e.target.closest&&e.target.closest('.tn-ban');if(b&&!e.target.closest('button')&&!e.target.closest('a'))b.classList.toggle('k1o')});
 var n=0,iv=setInterval(function(){hub();badge();if(++n>20)clearInterval(iv)},500)}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',init);else init()
})();
