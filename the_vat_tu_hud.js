/* the_vat_tu_hud.js — nạp the_vat_tu_hud.css, gắn class "vt" cho thẻ 1 vật tư, đưa tồn sổ lên đầu, thu/mở ghi chú và combo, đóng sẵn mặt đứng kệ, nhãn "Ô đang chọn" ở Mặt đứng kệ.
   CHỈ ĐỌC DOM, không đụng dữ liệu hay logic. */
(function(){'use strict';
var out=document.getElementById('out');if(!out||!window.MutationObserver)return;
var l=document.createElement('link');l.rel='stylesheet';l.href='the_vat_tu_hud.css';document.head.appendChild(l);
function run(){
 var q=out.querySelector('.card [data-qa="X"]');if(!q)return;
 var card=q.closest('.card');card.classList.add('vt');
 /* "Cần xác nhận" dài thì thu lại, có nút mở */
 card.querySelectorAll(':scope>.note:not(.ok):not(.err):not(.combo)').forEach(function(n){if(n.querySelector('.vt-more')||n.textContent.length<120)return;n.classList.add('vt-clip');var b=document.createElement('button');b.type='button';b.className='vt-more';b.textContent='Xem thêm ▾';b.onclick=function(){b.textContent=n.classList.toggle('vt-open')?'Thu gọn ▴':'Xem thêm ▾'};n.appendChild(b)});
 var elev=card.querySelector('.cnp-x'),loc=card.querySelector('.head a.loc');
 var det=elev&&elev.querySelector('details');
 /* mặt đứng kệ: đóng sẵn (chỉ 1 lần, khi HUD đang bật), nhãn ô đang chọn nằm bên trong */
 if(det&&loc&&!det.querySelector('.vt-call')){var m=/F\d+(\.\d+)+/.exec(loc.textContent);if(m){var d=document.createElement('div');d.className='vt-call';d.textContent='◈ Ô đang chọn: '+m[0];det.insertBefore(d,det.firstElementChild.nextSibling)}
  if(document.body.classList.contains('hud')&&!document.body.classList.contains('hud-off'))det.open=false}
 /* tồn sổ: chép lên hàng đầu thẻ, cạnh mã KK (khung tồn cũ được CSS ẩn khi HUD bật) */
 var head=card.querySelector(':scope>.head>div'),code=head&&head.querySelector('.code'),b=card.querySelector('.qty b'),u=card.querySelector('.qty span');
 if(code&&b&&!head.querySelector('.vt-stock')){var w=document.createElement('div');w.className='vt-stock';
  var add=function(t,c,title){if(!t)return;var e=document.createElement('span');e.className=c;e.textContent=t;if(title)e.title=title;w.appendChild(e)},qd=card.querySelector('.qd');
  var dv=u?u.textContent.split('·')[0].trim():'';add(b.textContent+' '+dv,'vt-qty','Tồn sổ');var br=document.createElement('i');br.className='vt-line';w.appendChild(br);add('Tồn sổ'+(qd?' '+qd.textContent:''),'vt-chip');
  card.querySelectorAll('dl>div').forEach(function(x){var k=x.querySelector('dt'),v=x.querySelector('dd');if(k&&v&&/^(Mới \/ Cũ|Tình trạng)$/.test(k.textContent))add(v.textContent,'vt-chip',k.textContent)});
  head.insertBefore(w,code.nextSibling);card.classList.add('vt-top')}
 /* combo: thu gọn nhưng LUÔN hiện trọn dòng "Khi xuất kho" */
 card.querySelectorAll(':scope>.note.combo').forEach(function(n){var em=n.querySelector('em');if(!em||n.querySelector('.vt-more'))return;
  var wrap=document.createElement('span');wrap.className='vt-extra';var br=em.previousSibling;while(n.firstChild&&n.firstChild!==br)wrap.appendChild(n.firstChild);n.insertBefore(wrap,br);if(br&&br.nodeName==='BR')br.className='vt-br';
  n.classList.add('vt-combo');var t=document.createElement('button');t.type='button';t.className='vt-more';t.textContent='Xem đủ combo ▾';t.onclick=function(){t.textContent=n.classList.toggle('vt-open')?'Thu gọn ▴':'Xem đủ combo ▾'};n.appendChild(t)});
}
new MutationObserver(run).observe(out,{childList:true,subtree:true});run();
})();
