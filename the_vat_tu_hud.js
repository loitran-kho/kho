/* the_vat_tu_hud.js — nạp the_vat_tu_hud.css, gắn class "vt" cho thẻ 1 vật tư, thêm nhãn "Ô đang chọn" ở Mặt đứng kệ.
   CHỈ ĐỌC DOM, không đụng dữ liệu hay logic. */
(function(){'use strict';
var out=document.getElementById('out');if(!out||!window.MutationObserver)return;
var l=document.createElement('link');l.rel='stylesheet';l.href='the_vat_tu_hud.css';document.head.appendChild(l);
function run(){
 var q=out.querySelector('.card [data-qa="X"]');if(!q)return;
 var card=q.closest('.card');card.classList.add('vt');
 var elev=card.querySelector('.cnp-x'),loc=card.querySelector('.head a.loc');
 if(elev&&loc&&!elev.querySelector('.vt-call')){var m=/F\d+(\.\d+)+/.exec(loc.textContent);if(m){var d=document.createElement('div');d.className='vt-call';d.textContent='◈ Ô đang chọn: '+m[0];elev.insertBefore(d,elev.firstChild)}}
}
new MutationObserver(run).observe(out,{childList:true,subtree:true});run();
})();
