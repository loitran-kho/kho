/* mandala_tien_do.js — khối "📊 Tiến độ kiểm kê" của Mandala. Chỉ ĐỌC KHO_VITRI (1.562 ô định khu) + KHO_DATA.
   "Đã làm" = ô có ít nhất 1 KK trong dữ liệu. Ô đã kiểm mà trống thì chưa được ghi nhận. */
(function(){'use strict';
var box=document.getElementById('secProg');if(!box)return;
var V=window.KHO_VITRI||[],D=(window.KHO_DATA&&window.KHO_DATA.rows)||[];
var used={};D.forEach(function(r){String(r.vt||'').split(/[;,]\s*/).forEach(function(x){x=x.trim();if(x)used[x]=(used[x]||0)+1})});
var groups={},order=[],tot=0,done=0;
V.forEach(function(e){var c=e[1],code=e[0];if(!groups[c]){groups[c]={n:0,d:0,cells:[]};order.push(c)}
 var g=groups[c],k=used[code]||0;g.n++;tot++;if(k){g.d++;done++}g.cells.push([code,k])});
function key(c){var m=/^F(\d+)\.(\d+)$/.exec(c);return m?(+m[1])*100+(+m[2]):0}
order.sort(function(a,b){return key(a)-key(b)});
window.KHO_TIEN_DO={};order.forEach(function(c){window.KHO_TIEN_DO[c]={d:groups[c].d,n:groups[c].n}});
if(window.MANDALA_REDRAW){try{window.MANDALA_REDRAW()}catch(e){}}
var pct=tot?(done*100/tot):0;
var h='<b style="font-size:1.02rem">📊 Tiến độ kiểm kê</b><div class="sub">Toàn kho có <b>'+tot+'</b> ô định khu (box hoặc ô trống). “Đã làm” = ô đã có ít nhất 1 vật tư trong dữ liệu. Ô kiểm xong mà trống thì chưa được ghi nhận.</div>'
 +'<div class="pgBig"><b>'+done+'</b> / '+tot+' ô <span>('+pct.toFixed(1).replace('.',',')+'%)</span></div><div class="pgBar"><i style="width:'+Math.max(pct,done?1:0)+'%"></i></div>'
 +'<div class="pgLg"><span class="c1"></span>đã có dữ liệu <span class="c0"></span>chưa làm</div><div class="pgList">';
order.forEach(function(c){var g=groups[c],p=g.n?g.d*100/g.n:0;
 h+='<div class="pgRow"><div class="pgH"><b>'+c+'</b><span>'+g.d+'/'+g.n+'</span></div><div class="pgBar s"><i style="width:'+p+'%"></i></div><div class="pgCells">'
 +g.cells.map(function(x){return '<u class="'+(x[1]?'c1':'c0')+'" title="'+x[0]+(x[1]?' · '+x[1]+' dòng':' · chưa làm')+'"></u>'}).join('')+'</div></div>'});
box.innerHTML=h+'</div>';
var st=document.createElement('style');
st.textContent='.pgBig{font-size:1.5rem;margin:8px 0 4px}.pgBig span{font-size:.9rem;color:var(--m)}.pgBar{height:12px;border-radius:99px;background:rgba(255,255,255,.1);overflow:hidden}.pgBar.s{height:7px}.pgBar i{display:block;height:100%;background:linear-gradient(90deg,#34d399,#38bdf8);border-radius:99px}'
+'.pgLg{font-size:.74rem;color:var(--m);margin:6px 0;display:flex;align-items:center;gap:6px;flex-wrap:wrap}.pgLg span,.pgCells u{display:inline-block;width:9px;height:9px;border-radius:2px;text-decoration:none}.c1{background:#34d399}.c0{background:rgba(255,255,255,.14)}'
+'.pgList{display:grid;grid-template-columns:1fr;gap:8px;margin-top:6px}.pgRow{min-width:0}.pgH{display:flex;justify-content:space-between;font-size:.8rem;margin-bottom:3px}.pgH span{color:var(--m)}.pgCells{display:flex;flex-wrap:wrap;gap:2px;margin-top:4px}.pgCells u{width:7px;height:7px}';
document.head.appendChild(st);
})();
