/* thanh_dai_ngon_cai.js — thanh nút cố định sát đáy màn hình (vùng ngón cái, iPhone) cho thẻ 1 vật tư.
   KHÔNG có logic mới: chỉ bấm hộ các nút sẵn có của thẻ (➖ Xuất nhanh = data-qa X, ➕ Báo lệch = data-qa D) và mở 🧭 Chỉ đường. */
(function(){
var bar=null,tm=null;
function rows(){return((window.KHO_DATA||{}).rows||[]).concat((window.KHO_BOSUNG||{}).rows||[])}
function cur(){var c=document.querySelectorAll('.card');if(c.length!==1)return null;var x=c[0].querySelector('[data-qa="X"]');if(!x)return null;return x.getAttribute('data-kk')}
function vtOf(kk){var r=rows().filter(function(x){return x.kk===kk})[0];return r?r.vt:''}
function css(){if(document.getElementById('tbcss'))return;var s=document.createElement('style');s.id='tbcss';
 s.textContent='#tb{position:fixed;left:0;right:0;bottom:0;z-index:9000;display:none;gap:8px;padding:8px max(12px,env(safe-area-inset-right)) calc(8px + env(safe-area-inset-bottom)) max(12px,env(safe-area-inset-left));background:rgba(7,9,15,.94);border-top:1px solid rgba(245,176,65,.55);backdrop-filter:blur(12px);-webkit-backdrop-filter:blur(12px)}'+
 '#tb.on{display:grid;grid-template-columns:1.2fr 1fr .9fr}#tb button{min-height:48px;font:800 13.5px -apple-system,system-ui,sans-serif;border-radius:8px;border:1px solid #f5b041;background:rgba(245,176,65,.12);color:#f5b041;cursor:pointer;touch-action:manipulation}'+
 '#tb button.p{background:linear-gradient(135deg,#F5B041,#D68910);color:#07090F;border:0}#tb button.w{border-color:#ff6f00;color:#ffb74d;background:rgba(255,111,0,.14)}body.tbp{padding-bottom:calc(76px + env(safe-area-inset-bottom))}'+
 '@media(min-width:821px){#tb{display:none!important}}';document.head.appendChild(s)}
function build(){if(bar)return;css();bar=document.createElement('div');bar.id='tb';
 bar.innerHTML='<button type="button" class="p" data-a="X">➖ XUẤT NHANH</button><button type="button" data-a="G">🧭 CHỈ ĐƯỜNG</button><button type="button" class="w" data-a="D">⚠️ BÁO LỆCH</button>';
 bar.addEventListener('click',function(e){var b=e.target.closest('button');if(!b)return;var kk=cur();if(!kk)return;var a=b.getAttribute('data-a');
  if(a==='G'){var v=vtOf(kk);if(v)location.href='tim_duong.html#go='+encodeURIComponent(v);return}
  var t=document.querySelector('.card [data-qa="'+a+'"][data-kk="'+kk+'"]');if(t)t.click()});
 document.body.appendChild(bar)}
function sync(){var k=cur();build();var on=!!k;bar.classList.toggle('on',on);document.body.classList.toggle('tbp',on&&window.innerWidth<=820)}
function later(){clearTimeout(tm);tm=setTimeout(sync,150)}
new MutationObserver(later).observe(document.body,{childList:true,subtree:true});
window.addEventListener('hashchange',later);window.addEventListener('resize',later);sync()})();
