/* mandala_whatif.js — thẻ "✨ Kịch bản What-If" trong Mandala. Chỉ đọc localStorage 'kho_whatif_v1' (do bim_kho.html lưu).
   Không đụng upd()/dữ liệu gốc; chỉ gắn thêm 1 thẻ và nối MANDALA_REDRAW. MÔ PHỎNG – CHỜ DUYỆT. */
(function(){
var host=document.getElementById('secTram');if(!host||!host.parentNode)return;
var box=document.createElement('div');box.className='g';box.id='secWhatIf';host.parentNode.insertBefore(box,host.nextSibling);
function esc(s){return String(s==null?'':s).replace(/[&<>"]/g,function(c){return{'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]})}
function render(){var D=null;try{D=JSON.parse(localStorage.getItem('kho_whatif_v1')||'null')}catch(e){}
 var h='<div class="row sp"><b>✨ Kịch bản What-If</b><span class="pill">MÔ PHỎNG – CHỜ DUYỆT</span></div>';
 if(!D){box.innerHTML=h+'<div class="sub">Chưa có kịch bản lưu. <a href="bim_kho.html">Thử quy hoạch ở BIM Kho →</a></div>';return}
 var n=D.moves.length,ok=D.moves.filter(function(m){return m.st==='ok'}).length,bo=D.moves.filter(function(m){return m.st==='bo'}).length;
 var nx=D.moves.filter(function(m){return m.st==='cho'}).slice(0,3);
 h+='<div class="sub">'+esc(D.name)+' · đã dời '+ok+' · bỏ '+bo+' · chờ '+(n-ok-bo)+'/'+n+'</div>';
 nx.forEach(function(m){h+='<div class="sub">• '+esc(m.kk)+': '+esc(m.from)+' → <b>'+esc(m.to)+'</b> (≈'+m.kg+' kg)</div>'});
 h+='<div style="margin-top:6px"><a href="bim_kho_duyet.html">✅ Mở trang Duyệt</a> · <a href="bim_kho.html">🏗️ BIM Kho</a></div>';box.innerHTML=h}
render();var ob=window.MANDALA_REDRAW;window.MANDALA_REDRAW=function(){ob&&ob();render()};
})();
