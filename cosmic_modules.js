/* cosmic_modules.js — 3 module Cosmic cho Mandala: Radar · Đại vòm · Núi Tu-Di. Chỉ hiện khi 🛰️ HUD bật.
   Số liệu THẬT: WAREHOUSE_DATA (box/dãy/cụm/loại), MANDALA_API.rows (dòng KK), KHO_VITRI (ô), MANDALA_OVER (ô vượt tải ước tính).
   Đại vòm & Núi Tu-Di là MINH HOẠ CẤU TRÚC (ảnh), chỉ các số trong ô chú thích là số thật. */
(function(){
var host=document.getElementById('secProg'),A=window.MANDALA_API,W=window.WAREHOUSE_DATA;
if(!host||!A||!W||!W.slots)return;
var rows=A.rows(),slots=W.slots,box={},cum={},tot=W.totalBoxes||0;
slots.forEach(function(s){box[s.day]=(box[s.day]||0)+s.cells;cum[s.rack]=1});
var vt={};rows.forEach(function(r){if(r.vt)vt[r.vt]=1});
var nO=Object.keys(vt).length,tO=(window.KHO_VITRI||[]).length,nC=Object.keys(cum).length;
var over=typeof window.MANDALA_OVER==='function'?window.MANDALA_OVER():null;
var css=document.createElement('style');css.textContent=
'#secCx{display:none}body.hud.hud-mand #secCx{display:block}'+
'#secCx .cxt{display:flex;gap:6px;flex-wrap:wrap;margin:8px 0}#secCx .cxt button{min-height:40px}'+
'#secCx .cxs{position:relative;min-height:380px;border:1px solid rgba(255,213,79,.5);background-size:cover;background-position:center;overflow:hidden}'+
'#secCx .cxs:before{content:"";position:absolute;inset:0;background:rgba(3,7,18,.35)}'+
'#secCx .cxl{position:absolute;max-width:46%;padding:6px 9px;background:rgba(5,11,28,.9);border:1px solid #ffd54f;font-size:.74rem;line-height:1.3;color:#ffe9a6}'+
'#secCx .cxl b{display:block;color:#fff;font-size:.8rem}#secCx .cxl.c{border-color:#00e5ff;color:#bff6ff}'+
'#secCx .cxn{position:absolute;left:8px;bottom:8px;right:8px;padding:5px 9px;background:rgba(5,11,28,.92);border:1px dashed #ffd54f;color:#ffe9a6;font-size:.72rem;text-align:center}'+
'#secCx svg{display:block;width:100%;max-width:520px;margin:0 auto;position:relative}'+
'#secCx .cxk{display:grid;grid-template-columns:repeat(auto-fit,minmax(120px,1fr));gap:8px;margin-top:8px}#secCx .cxk div{padding:8px;border:1px solid rgba(255,213,79,.4);background:rgba(5,11,28,.7)}#secCx .cxk b{display:block;font-size:1.15rem;color:#ffe08a}#secCx .cxk small{color:var(--m)}';
document.head.appendChild(css);
var sec=document.createElement('div');sec.className='g';sec.id='secCx';
sec.innerHTML='<b style="font-size:1.02rem">✨ Cosmic HUD · 3 module</b><div class="sub">Số liệu lấy từ dữ liệu kho thật. Đại vòm và Núi Tu-Di là ảnh <b>minh hoạ cấu trúc</b>, không phải số đo.</div>'+
'<div class="cxt" role="tablist"><button class="btn on" data-t="r" type="button">⏳ Radar</button><button class="btn" data-t="v" type="button">🏛️ Đại vòm</button><button class="btn" data-t="m" type="button">⛰️ Núi Tu-Di</button></div><div id="cxb"></div>';
host.parentNode.insertBefore(sec,host);
function pol(r,d){var a=(d-90)*Math.PI/180;return[260+r*Math.cos(a),260+r*Math.sin(a)]}
function col(i){return i<4?'#38bdf8':(i<8?'#fbbf24':'#c084fc')}
function K(a,b){return '<div><b>'+a+'</b><small>'+b+'</small></div>'}
function radar(){var mx=0,i,id;for(i=1;i<=12;i++)mx=Math.max(mx,box['F'+i]||0);
 var s='<svg viewBox="0 0 520 520" role="img" aria-label="Radar phân bổ box theo dãy"><defs><radialGradient id="cxr" cx="50%" cy="50%" r="50%"><stop offset="0" stop-color="#ffd54f" stop-opacity=".35"/><stop offset="1" stop-color="#ffd54f" stop-opacity="0"/></radialGradient></defs><circle cx="260" cy="260" r="236" fill="url(#cxr)"/>';
 [60,120,180,236].forEach(function(r){s+='<circle cx="260" cy="260" r="'+r+'" fill="none" stroke="#ffd54f" stroke-opacity=".3"/>'});
 for(i=0;i<12;i++){id='F'+(i+1);var b=box[id]||0,L=30+170*b/mx,e=pol(L,i*30),o=pol(236,i*30),l=pol(252,i*30);
  s+='<line x1="260" y1="260" x2="'+o[0].toFixed(1)+'" y2="'+o[1].toFixed(1)+'" stroke="#ffd54f" stroke-opacity=".2"/><line x1="260" y1="260" x2="'+e[0].toFixed(1)+'" y2="'+e[1].toFixed(1)+'" stroke="'+col(i)+'" stroke-width="7" stroke-linecap="round"/><circle cx="'+e[0].toFixed(1)+'" cy="'+e[1].toFixed(1)+'" r="5" fill="'+col(i)+'"/><text x="'+l[0].toFixed(1)+'" y="'+(l[1]+4).toFixed(1)+'" text-anchor="middle" font-size="12" font-weight="700" fill="#ffe9a6">'+id+'</text><text x="'+pol(L+15,i*30)[0].toFixed(1)+'" y="'+(pol(L+15,i*30)[1]+4).toFixed(1)+'" text-anchor="middle" font-size="11" fill="#fff">'+b+'</text>'}
 s+='<circle cx="260" cy="260" r="46" fill="#050b1c" stroke="#00e5ff"/><text x="260" y="256" text-anchor="middle" font-size="18" font-weight="800" fill="#fff">'+tot+'</text><text x="260" y="274" text-anchor="middle" font-size="11" fill="#7fe9ff">box</text></svg>';
 return '<div class="cxs" style="background-image:url(img/cosmic_radar.jpg)"><div style="position:relative;padding:8px">'+s+'</div></div><div class="cxk">'+K(rows.length,'dòng KK')+K(tot,'box (bản vẽ v5)')+K(nO+'/'+tO,'ô đã có dữ liệu')+K(nC,'cụm có bản vẽ box')+(over!=null?K(over,'ô vượt tải <i>(ước tính)</i>'):'')+'</div><div class="sub" style="margin-top:6px">Độ dài tia = số box của dãy. Xanh F1–F4 · Vàng F5–F8 · Tím F9–F12.</div>'}
function ill(img,items,note){var h='<div class="cxs" style="background-image:url('+img+')">';items.forEach(function(t){h+='<div class="cxl'+(t[3]?' c':'')+'" style="'+t[2]+'"><b>'+t[0]+'</b>'+t[1]+'</div>'});return h+'<div class="cxn">'+note+'</div></div>'}
function dome(){return ill('img/cosmic_vom.jpg',[['TẦNG 1 · TOÀN KHO','12 dãy F1–F12','left:8px;top:8px'],['TẦNG 2 · CỤM KỆ',nC+' cụm có bản vẽ box','right:8px;top:70px',1],['TẦNG 3 · BOX',tot+' box','left:8px;bottom:60px'],['TẦNG 4 · VẬT TƯ',rows.length+' dòng KK','right:8px;bottom:60px',1]],'🖼️ MINH HOẠ CẤU TRÚC — ảnh vẽ, không phải số đo. Chỉ các số trong ô chú thích là số thật.')}
function meru(){var T=W.totalsByType||{},ks=Object.keys(T).sort(function(a,b){return T[b]-T[a]}).slice(0,3).map(function(k){return k+': '+T[k]}).join(' · '),R=W.rack||{};
 return ill('img/cosmic_meru.jpg',[['KỆ '+(R.tiers||7)+' TẦNG','cao '+(R.height||'')+' mm · bước tầng '+(R.tierPitch||'')+' mm','left:8px;top:8px'],['LOẠI BOX NHIỀU NHẤT',ks,'right:8px;top:70px',1],['TỔNG BOX',tot+' box · '+Object.keys(T).length+' loại','left:8px;bottom:60px'],['DÒNG KK',rows.length+' dòng · '+nO+' ô có dữ liệu','right:8px;bottom:60px',1]],'🖼️ MINH HOẠ CẤU TRÚC — ảnh vẽ, không phải số đo. Số kệ/box lấy từ bản vẽ v5.')}
var b=document.getElementById('cxb'),V={r:radar,v:dome,m:meru};
function show(t){b.innerHTML=V[t]();[].forEach.call(sec.querySelectorAll('.cxt button'),function(x){x.classList.toggle('on',x.getAttribute('data-t')===t)})}
sec.querySelector('.cxt').addEventListener('click',function(e){var x=e.target.closest('button');if(x)show(x.getAttribute('data-t'))});
show('r');
})();
