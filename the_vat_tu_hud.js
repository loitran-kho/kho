/* the_vat_tu_hud.js — nạp the_vat_tu_hud.css, gắn class "vt" cho thẻ 1 vật tư, chip trạng thái, nút thu/mở ghi chú, nhãn "Ô đang chọn" ở Mặt đứng kệ.
   CHỈ ĐỌC DOM, không đụng dữ liệu hay logic. */
(function(){'use strict';
var out=document.getElementById('out');if(!out||!window.MutationObserver)return;
var l=document.createElement('link');l.rel='stylesheet';l.href='the_vat_tu_hud.css';document.head.appendChild(l);
function run(){
 var q=out.querySelector('.card [data-qa="X"]');if(!q)return;
 var card=q.closest('.card');card.classList.add('vt');
 /* chip trạng thái: chép đúng chữ đang có trong bảng thông số của thẻ */
 var col=card.querySelector('.qcol');
 if(col&&!col.querySelector('.vt-chip'))card.querySelectorAll('dl>div').forEach(function(d){var k=d.querySelector('dt'),v=d.querySelector('dd');if(!k||!v||!/^(Mới \/ Cũ|Tình trạng)$/.test(k.textContent))return;var c=document.createElement('span');c.className='vt-chip';c.title=k.textContent;c.textContent=v.textContent;col.appendChild(c)});
 /* "Cần xác nhận" dài thì thu lại, có nút mở */
 card.querySelectorAll(':scope>.note:not(.ok):not(.err):not(.combo)').forEach(function(n){if(n.querySelector('.vt-more')||n.textContent.length<120)return;n.classList.add('vt-clip');var b=document.createElement('button');b.type='button';b.className='vt-more';b.textContent='Xem thêm ▾';b.onclick=function(){b.textContent=n.classList.toggle('vt-open')?'Thu gọn ▴':'Xem thêm ▾'};n.appendChild(b)});
 var elev=card.querySelector('.cnp-x'),loc=card.querySelector('.head a.loc');
 if(elev&&loc&&!elev.querySelector('.vt-call')){var m=/F\d+(\.\d+)+/.exec(loc.textContent);if(m){var d=document.createElement('div');d.className='vt-call';d.textContent='◈ Ô đang chọn: '+m[0];elev.insertBefore(d,elev.firstChild)}}
}
new MutationObserver(run).observe(out,{childList:true,subtree:true});run();
})();
