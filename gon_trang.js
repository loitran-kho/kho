/* gon_trang.js — drawer Bộ lọc nâng cao + pill mã vị trí + dải 4 KPI (giao diện cũ, không chia tab).
   Số liệu KPI đọc từ thẻ Thái Dương Hệ (#cpanel) do index.html tính từ dữ liệu thật; không hardcode. Tắt: xoá 2 dòng nhúng. */
(function(){
if(/[?&]goc=1/.test(location.search))return;
var B=document.body;
function q(i){return document.getElementById(i)}
/* 1. drawer */
/* màn rộng: mobile_fix.js không chạy nên chưa có #mfLoc → tự dựng giống mobile_fix (chỉ dời #gov, #tho-4d, ô phân loại vào <details>) */
function mk(){if(q('mfLoc')||matchMedia('(max-width:480px)').matches)return;var g=q('gov'),t=q('tho-4d');if(!g||!t||!g.parentNode)return;
 var d=document.createElement('details');d.id='mfLoc';d.className='gt-dk';d.innerHTML='<summary>⚙️ Bộ lọc nâng cao</summary>';g.parentNode.insertBefore(d,g);
 var x=t.nextElementSibling;d.appendChild(g);d.appendChild(t);if(x&&x.tagName==='DIV'&&!x.id&&x.querySelector('select'))d.appendChild(x)}
function drawer(){mk();var d=q('mfLoc');if(!d||d.getAttribute('data-gt'))return !!d;d.setAttribute('data-gt','1');
 if(!q('gtBg')){var g=document.createElement('div');g.id='gtBg';B.appendChild(g)}
 d.addEventListener('toggle',function(){B.classList.toggle('gt-drw',d.open)});
 document.addEventListener('click',function(e){if(d.open&&B.classList.contains('gt-drw')&&!d.contains(e.target))d.open=false},true);
 document.addEventListener('keydown',function(e){if(e.key==='Escape')d.open=false});return true}
var n=0,iv=setInterval(function(){if(drawer()||++n>30)clearInterval(iv)},400);
/* 2. pill vị trí: F1.1.2.13 -> #F1-1-2-13 */
var RE=/^F\d+\.\d+\.\d+\.\d+$/;
function hashOf(c){return c.replace(/\./g,'-')}
function pill(el){if(el.getAttribute('data-gt'))return;var t=(el.textContent||'').trim();if(!RE.test(t))return;el.setAttribute('data-gt','1');el.classList.add('gt-pill');el.setAttribute('role','button');el.setAttribute('data-loc',t)}
function pills(root){[].forEach.call((root||document).querySelectorAll('.hvloc'),pill);
 [].forEach.call((root||document).querySelectorAll('#ls .it>small'),function(s){if(s.getAttribute('data-gt'))return;var m=(s.textContent||'').match(/^(F\d+\.\d+\.\d+\.\d+)(.*)$/);if(!m)return;s.setAttribute('data-gt','1');s.textContent='';var p=document.createElement('span');p.textContent=m[1];s.appendChild(p);pill(p);s.appendChild(document.createTextNode(m[2]))})}
document.addEventListener('click',function(e){var p=e.target.closest&&e.target.closest('.gt-pill');if(!p)return;e.preventDefault();e.stopPropagation();
 var h='#'+hashOf(p.getAttribute('data-loc'));if(/index\.html/.test(location.pathname)||location.pathname.slice(-1)==='/')location.hash=h;else location.href='index.html'+h},true);
/* 3. KPI */
function kpi(){var out=q('out'),cd=out&&out.querySelector('.card'),cp=q('cpanel');if(!cd||!cp||cd.querySelector('#gtKpi'))return;
 var g=cp.querySelector('div[style*="grid-template-columns:repeat(4"]');if(!g||g.children.length!==4)return;
 var k=document.createElement('div');k.id='gtKpi';
 [].forEach.call(g.children,function(c,i){var b=c.querySelector('b'),s=c.querySelector('span');if(!b||!s)return;var d=document.createElement('div');if(i===3)d.className='bad';d.innerHTML='<b></b><span></span>';d.firstChild.textContent=b.textContent;d.lastChild.textContent=s.textContent;k.appendChild(d)});
 var bad=k.querySelector('.bad');if(bad)bad.addEventListener('click',function(){var c=cd.querySelector('.elev .cell.cx');if(!c)return;c.scrollIntoView({block:'center',behavior:'smooth'});if(window.CosmicRack3D)CosmicRack3D.aimAtCell((c.getAttribute('title')||'').split(' ')[0])});
 var h=cd.querySelector('.head');if(h)h.parentNode.insertBefore(k,h.nextSibling)}
function pass(){pills();kpi()}
var t;function later(){cancelAnimationFrame(t);t=requestAnimationFrame(pass)}
[q('out'),q('ls')].forEach(function(e){if(e)new MutationObserver(later).observe(e,{childList:true,subtree:e.id==='ls'?false:true})});
/* #ls có thể được tạo sau → thử lại vài lần */
var m=0,iv2=setInterval(function(){pass();var l=q('ls');if(l&&!l.getAttribute('data-gtobs')){l.setAttribute('data-gtobs','1');new MutationObserver(later).observe(l,{childList:true})}if(++m>20)clearInterval(iv2)},500);
pass();
})();
