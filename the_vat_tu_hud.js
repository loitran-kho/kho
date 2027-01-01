/* the_vat_tu_hud.js — nạp the_vat_tu_hud.css, gắn class "vt" cho thẻ 1 vật tư, chế độ thẻ 1 màn hình có tab, đưa tồn sổ lên đầu, thu/mở ghi chú và combo, đóng sẵn mặt đứng kệ, nhãn "Ô đang chọn" ở Mặt đứng kệ.
   CHỈ ĐỌC DOM, không đụng dữ liệu hay logic. */
(function(){'use strict';
var out=document.getElementById('out');if(!out||!window.MutationObserver)return;
var l=document.createElement('link');l.rel='stylesheet';l.href='the_vat_tu_hud.css';document.head.appendChild(l);
function run(){
 var q=out.querySelector('.card [data-qa="X"]');if(!q){document.body.classList.remove('vt-one');return}
 var card=q.closest('.card');card.classList.add('vt');
 /* "Cần xác nhận" dài thì thu lại, có nút mở */
 card.querySelectorAll(':scope>.note:not(.ok):not(.err):not(.combo)').forEach(function(n){if(n.querySelector('.vt-more')||n.textContent.length<120)return;n.classList.add('vt-clip');var b=document.createElement('button');b.type='button';b.className='vt-more';b.textContent='Xem thêm ▾';b.onclick=function(){b.textContent=n.classList.toggle('vt-open')?'Thu gọn ▴':'Xem thêm ▾'};n.appendChild(b)});
 var elev=card.querySelector('.cnp-x'),loc=card.querySelector('.head a.loc');
 var det=elev&&elev.querySelector('details');
 /* mặt đứng kệ: đóng sẵn (chỉ 1 lần, khi HUD đang bật), nhãn ô đang chọn nằm bên trong */
 if(det&&loc&&!det.querySelector('.vt-call')){var m=/F\d+(\.\d+)+/.exec(loc.textContent);if(m){var d=document.createElement('div');d.className='vt-call';d.textContent='◈ Ô đang chọn: '+m[0];det.insertBefore(d,det.firstElementChild.nextSibling)}
  if(document.body.classList.contains('hud')&&!document.body.classList.contains('hud-off'))det.open=false}
 /* tồn sổ: chép lên hàng đầu thẻ, cạnh mã KK (khung tồn cũ được CSS ẩn khi HUD bật) */
 var head=card.querySelector(':scope>.head>div:not(.vt-nav)'),code=head&&head.querySelector('.code'),b=card.querySelector('.qty b'),u=card.querySelector('.qty span');
 if(code&&b&&!head.querySelector('.vt-stock')){var w=document.createElement('div');w.className='vt-stock';
  var add=function(t,c,title){if(!t)return;var e=document.createElement('span');e.className=c;e.textContent=t;if(title)e.title=title;w.appendChild(e)},qd=card.querySelector('.qd');
  var dv=u?u.textContent.split('·')[0].trim():'';add(b.textContent+' '+dv,'vt-qty','Tồn sổ');
  var meta=document.createElement('span');meta.className='vt-meta';w.appendChild(meta);
  var chip=function(t,title){if(!t)return;var e=document.createElement('span');e.className='vt-chip';e.textContent=t;if(title)e.title=title;meta.appendChild(e)};
  chip('Tồn sổ'+(qd?' '+qd.textContent:''));
  card.querySelectorAll('dl>div').forEach(function(x){var k=x.querySelector('dt'),v=x.querySelector('dd');if(k&&v&&/^(Mới \/ Cũ|Tình trạng)$/.test(k.textContent))chip(v.textContent,k.textContent)});
  head.insertBefore(w,code.nextSibling);card.classList.add('vt-top')}
 /* tên vật tư: chép lên đầu thẻ (bản gốc cùng nút Kaizen nằm ở tab Thêm) */
 var nm=card.querySelector(':scope>div>.name');
 if(head&&nm&&!head.querySelector('.vt-name')){var nb=document.createElement('div');nb.className='vt-name';
  ['.tc-vi','.tc-en','.tc-sub'].forEach(function(c){var e=nm.querySelector(c);if(!e)return;var x=document.createElement('div');x.className='vt-n'+c.slice(4);x.textContent=e.textContent;nb.appendChild(x)});
  if(!nb.firstChild){var x=document.createElement('div');x.className='vt-nvi';x.textContent=nm.textContent;nb.appendChild(x)}
  head.insertBefore(nb,head.querySelector('a.loc'))}
 /* combo: thu gọn nhưng LUÔN hiện trọn dòng "Khi xuất kho" */
 card.querySelectorAll(':scope>.note.combo').forEach(function(n){var em=n.querySelector('em');if(!em||n.querySelector('.vt-more'))return;
  var wrap=document.createElement('span');wrap.className='vt-extra';var br=em.previousSibling;while(n.firstChild&&n.firstChild!==br)wrap.appendChild(n.firstChild);n.insertBefore(wrap,br);if(br&&br.nodeName==='BR')br.className='vt-br';
  n.classList.add('vt-combo');var t=document.createElement('button');t.type='button';t.className='vt-more';t.textContent='Xem đủ combo ▾';t.onclick=function(){t.textContent=n.classList.toggle('vt-open')?'Thu gọn ▴':'Xem đủ combo ▾'};n.appendChild(t)});
 oneScreen(card);
}
/* ===== Thẻ 1 màn hình: chia các khối sẵn có vào tab (chỉ gắn nhãn data-vt, CSS lo ẩn/hiện; không dời, không xoá) ===== */
var TABS=[['tq','Tổng quan'],['ct','Chi tiết'],['ke','Kệ · Ô'],['may','Thiết bị'],['them','Thêm']],full=false;
function tabOf(e){var c=e.classList,t=e.textContent;
 if(c.contains('head')||c.contains('qa')||c.contains('vt-tabs'))return '';
 if(c.contains('tn-ph')||c.contains('note')||c.contains('lech')||/TWIN PACK|Đi kèm \/ lấy cùng/.test(t.slice(0,60)))return 'tq';
 if(c.contains('cnp-x')||c.contains('crumb')||c.contains('dup')||e.matches('a.loc'))return 'ke';
 if(c.contains('dtb'))return 'may';
 if(e.querySelector(':scope>.name')||c.contains('nq')||c.contains('mdc')||c.contains('cap'))return 'them';
 return 'ct'}
function show(card,id){card.setAttribute('data-tab',id);
 card.querySelectorAll('.vt-tabs [data-t]').forEach(function(b){b.setAttribute('aria-selected',b.getAttribute('data-t')===id?'true':'false')});
 if(id==='ke'){var d=card.querySelector('.cnp-x details');if(d)d.open=true}
 card.scrollTop=0}
function btn(txt,cls,fn){var b=document.createElement('button');b.type='button';b.className=cls;b.textContent=txt;b.onclick=fn;return b}
function oneScreen(card){
 var bar=card.querySelector(':scope>.vt-tabs'),isNew=!bar;
 if(isNew){bar=document.createElement('div');bar.className='vt-tabs';bar.setAttribute('role','tablist');
  TABS.forEach(function(t){var b=btn(t[1],'',function(){show(card,t[0])});b.setAttribute('data-t',t[0]);b.setAttribute('role','tab');bar.appendChild(b)});
  card.appendChild(bar);
  var nav=document.createElement('div');nav.className='vt-nav';
  nav.appendChild(btn('← Tra cứu','',function(){var h=out.querySelector('.hm');if(h)h.click();else location.hash=''}));
  nav.appendChild(btn('⤢ Trang đầy đủ','vt-full',function(){full=!full;document.body.classList.toggle('vt-one',!full);this.textContent=full?'▣ Một màn hình':'⤢ Trang đầy đủ'}));
  var head=card.querySelector(':scope>.head');head.insertBefore(nav,head.firstChild);full=false;
  /* dòng nguồn dữ liệu ở chân trang bị ẩn trong chế độ 1 màn hình nên chép vào tab Chi tiết */
  var foot=document.getElementById('foot');if(foot&&foot.textContent){var f=document.createElement('p');f.className='plain vt-src';f.textContent=foot.textContent;card.appendChild(f)}}
 [].forEach.call(card.children,function(e){var t=tabOf(e);if(t&&e.getAttribute('data-vt')!==t)e.setAttribute('data-vt',t)});
 if(isNew)show(card,'tq');
 document.body.classList.toggle('vt-one',!full);
}
new MutationObserver(run).observe(out,{childList:true,subtree:true});run();
})();
