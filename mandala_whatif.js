/* mandala_whatif.js — thẻ "✨ Kịch bản What-If" trong Mandala. Chỉ đọc localStorage 'kho_whatif_v1' (do bim_kho.html lưu).
   Không đụng upd()/dữ liệu gốc; chỉ gắn thêm 1 thẻ và nối MANDALA_REDRAW. MÔ PHỎNG – CHỜ DUYỆT. */
(function(){
var host=document.getElementById('secTram');if(!host||!host.parentNode)return;
var box=document.createElement('div');box.className='g';box.id='secWhatIf';host.parentNode.insertBefore(box,host.nextSibling);
function esc(s){return String(s==null?'':s).replace(/[&<>"]/g,function(c){return{'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]})}
function badges2(D){try{badges(D)}catch(e){}}
function render(){var D=null;try{D=JSON.parse(localStorage.getItem('kho_whatif_v1')||'null')}catch(e){}
 badges2(D);var h='<div class="row sp"><b>✨ Kịch bản What-If</b><span class="pill">MÔ PHỎNG – CHỜ DUYỆT</span></div>';
 if(!D){box.innerHTML=h+'<div class="sub">Chưa có kịch bản lưu. <a href="bim_kho.html">Thử quy hoạch ở BIM Kho →</a></div>';return}
 var n=D.moves.length,ok=D.moves.filter(function(m){return m.st==='ok'}).length,bo=D.moves.filter(function(m){return m.st==='bo'}).length;
 var nx=D.moves.filter(function(m){return m.st==='cho'}).slice(0,3);
 h+='<div class="sub">'+esc(D.name)+' · đã dời '+ok+' · bỏ '+bo+' · chờ '+(n-ok-bo)+'/'+n+'</div>';
 nx.forEach(function(m){h+='<div class="sub">• '+esc(m.kk)+': '+esc(m.from)+' → <b>'+esc(m.to)+'</b> (≈'+m.kg+' kg)</div>'});
 h+='<div style="margin-top:6px"><a href="bim_kho_duyet.html">✅ Mở trang Duyệt</a> · <a href="bim_kho.html">🏗️ BIM Kho</a></div>';box.innerHTML=h}
function cum(id){return String(id).split('.').slice(0,2).join('.')}
function badges(D){var out={},inn={};document.querySelectorAll('.wi-b').forEach(function(x){x.remove()});if(!D)return;
 D.moves.forEach(function(m){if(m.st!=='cho')return;var a=cum(m.from),b=cum(m.to);out[a]=(out[a]||0)+1;inn[b]=(inn[b]||0)+1});
 document.querySelectorAll('.bay[data-c]').forEach(function(el){var c=el.getAttribute('data-c'),o=out[c]||0,i=inn[c]||0;if(!o&&!i)return;
  var b=document.createElement('span');b.className='wi-b';b.title='Kịch bản What-If (MÔ PHỎNG – CHỜ DUYỆT): dời ra '+o+', dời vào '+i;
  b.style.cssText='display:inline-block;margin-left:4px;font-size:10px;line-height:14px;padding:0 4px;border-radius:6px;border:1px dashed #c4a1ff;color:#e4d6ff;background:#1d1540';
  b.textContent='✨'+(o?'↗'+o:'')+(i?'↘'+i:'');el.appendChild(b)})}
var busy=false;function again(){if(busy)return;busy=true;setTimeout(function(){busy=false;var D=null;try{D=JSON.parse(localStorage.getItem('kho_whatif_v1')||'null')}catch(e){}badges2(D)},0)}
if(window.MutationObserver)['r1','r2','r3'].forEach(function(id){var e=document.getElementById(id);if(e)new MutationObserver(function(m){if(m.some(function(x){return x.target===e}))again()}).observe(e,{childList:true})});
render();var ob=window.MANDALA_REDRAW;window.MANDALA_REDRAW=function(){ob&&ob();render()};
})();
