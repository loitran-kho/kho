/* ki_nap_panel.js — "Nạp Ki": lấp chỗ trống bên phải cụm kệ. NHÁP 05/12/2026.
   Ki = ô có nhãn / tổng ô của cụm. Nạp đủ 1 TẦNG (mọi ô của tầng đều có nhãn) → mở khóa 1 cấp.
   Cấp 1 (T1 đủ) mở khóa "Tái sắp xếp thông minh": gợi ý chuyển hàng từ ô quá tải sang ô còn chỗ (CHỈ GỢI Ý, không đổi dữ liệu).
   Cấp 2–7: còn phong ấn (tính năng sẽ thêm sau). Chỉ dùng dữ liệu thật: DATA, KHO_VITRI, capOf, KHO_COMBO. Linh vật = emoji. */
(function(){
function esc(s){return String(s==null?'':s).replace(/[&<>"]/g,function(c){return{'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]})}
var LV=['Phong ấn','Thức tỉnh','Bừng sáng','Hào quang','Bão sao','Siêu tân tinh','Thiên hà','Bản năng vô cực'];
var UNL={1:{ten:'Tái sắp xếp thông minh',nut:'🧠 Tái sắp xếp'}};
function nf(x){return Math.round(x).toLocaleString('vi-VN')}
function info(cl){
 var cells=(window.KHO_VITRI||[]).filter(function(e){return e[1]===cl});
 var occ={};(window.DATA||[]).forEach(function(r){if(String(r.vt||'').indexOf(cl+'.')===0)occ[r.vt]=1});
 var T={};cells.forEach(function(e){var t=e[2],o=T[t]||(T[t]={cells:[],used:0});o.cells.push(e[0]);if(occ[e[0]])o.used++});
 var tt=Object.keys(T).map(Number).sort(function(a,b){return a-b}),used=0,all=cells.length,full=[];
 tt.forEach(function(t){used+=T[t].used;if(T[t].cells.length&&T[t].used===T[t].cells.length)full.push(t)});
 return {cells:cells,T:T,tt:tt,used:used,all:all,full:full,level:full.length}}
function comboKK(){var m={};(window.KHO_COMBO||[]).forEach(function(g){g.ds.forEach(function(d){m[d.kk]=g.ten})});return m}
function suggest(cl,I){
 var ck=comboKK(),cap={},moves=[],notes=[];
 var cellsIn=I.cells.map(function(e){return e[0]});
 cellsIn.forEach(function(c){try{var x=capOf(c);if(x&&x.box&&x.pct!=null)cap[c]={box:x.box,vol:x.vol,rs:x.rs.slice(),t:+c.split('.')[2]}}catch(e){}});
 var src=I.full.reduce(function(a,t){return a.concat(I.T[t].cells)},[]).filter(function(c){return cap[c]&&cap[c].vol>cap[c].box}).sort(function(a,b){return cap[b].vol/cap[b].box-cap[a].vol/cap[a].box});
 src.forEach(function(s){
  var S=cap[s],goal=S.box*0.9,items=S.rs.map(function(r){return{r:r,v:(function(){try{return itemVolOf(r)}catch(e){return null}})()}}).filter(function(x){return x.v}).sort(function(a,b){return b.v-a.v}),keep=0;
  items.forEach(function(it){
   if(S.vol<=goal)return;
   if(ck[it.r.kk]){keep++;return}
   var best=null;
   cellsIn.forEach(function(c){if(c===s||!cap[c])return;var free=cap[c].box*0.85-cap[c].vol;if(free<it.v)return;
    var score=(cap[c].t===S.t?0:1000000)+Math.abs(+c.split('.')[3]-+s.split('.')[3])*1000-free/1e6;if(!best||score<best.score)best={c:c,score:score}});
   if(!best)return;
   var T=cap[best.c],p0=Math.round(T.vol/T.box*100),ps0=Math.round(S.vol/S.box*100);
   S.vol-=it.v;T.vol+=it.v;
   moves.push({kk:it.r.kk,ten:it.r.ten,sl:it.r.sl,dvt:it.r.dvt,vol:it.v,from:s,to:best.c,fp0:ps0,fp1:Math.round(S.vol/S.box*100),tp0:p0,tp1:Math.round(T.vol/T.box*100)})});
  if(S.vol>goal)notes.push(s+' vẫn ≈'+Math.round(S.vol/S.box*100)+'% sau khi chuyển hết món chuyển được'+(keep?' ('+keep+' món thuộc combo nên giữ nguyên chỗ)':'')+': cần thêm ô trống hoặc chuyển sang cụm khác.')});
 return {src:src,moves:moves,notes:notes}}
function itemVolOf(r){if(typeof itemVol==='function')return itemVol(r);return null}
function compactHTML(cl,I){
 var pct=I.all?Math.round(I.used*100/I.all):0,L=I.level,lv=LV[Math.min(L,7)],next=I.tt.filter(function(t){return I.full.indexOf(t)<0})[0];
 var sq=I.tt.map(function(t){var o=I.T[t],ok=o.used===o.cells.length&&o.cells.length>0;return '<span title="Tầng '+t+': '+o.used+'/'+o.cells.length+' ô có nhãn" style="flex:1;text-align:center;padding:2px 0;border-radius:6px;font:700 10.5px system-ui;border:1px solid '+(ok?'#ffd54a':'rgba(128,128,128,.5)')+';background:'+(ok?'rgba(255,213,74,.25)':'transparent')+'">T'+t+(ok?'✓':'')+'</span>'}).join('');
 var go=L>=1?'<button type="button" data-ki="go" style="min-height:34px;padding:0 10px;border-radius:9px;border:1px solid #ffd54a;background:rgba(255,213,74,.2);color:inherit;font:800 12px system-ui;cursor:pointer">'+UNL[1].nut+'</button>':'';
 return '<div style="display:flex;align-items:center;gap:7px"><span class="kimas" style="font-size:24px;line-height:1">'+(L>=3?'🚀':'🐝')+'</span><div style="flex:1;min-width:0"><b style="font-size:13px">⚡ Ki · Cấp '+L+' · '+esc(lv)+'</b><div style="font-size:11px;opacity:.8">'+I.used+'/'+I.all+' ô = '+pct+'% Ki</div></div></div>'+
  '<div style="height:8px;background:rgba(128,128,128,.3);border-radius:5px;overflow:hidden;margin:6px 0"><i class="kibar" style="display:block;height:100%;width:'+pct+'%;background:linear-gradient(90deg,#7c4dff,#ffd54a)"></i></div>'+
  '<div style="display:flex;gap:3px;margin-bottom:6px">'+sq+'</div>'+
  '<div style="display:flex;flex-wrap:wrap;align-items:center;gap:6px">'+go+'<span style="opacity:.8;font-size:11px">'+(L<7?'🔒 Cấp '+(L+1)+': ??? (nạp đủ T'+(next||'?')+')':'🌌 Mở hết')+'</span></div>'}
function panelHTML(cl,I){
 var pct=I.all?Math.round(I.used*100/I.all):0,L=I.level,lv=LV[Math.min(L,7)];
 var chips=I.tt.map(function(t){var o=I.T[t],ok=o.used===o.cells.length&&o.cells.length>0;return '<span title="Tầng '+t+': '+o.used+'/'+o.cells.length+' ô có nhãn" style="display:inline-flex;align-items:center;gap:3px;padding:2px 7px;border-radius:10px;font:700 11px system-ui;border:1px solid '+(ok?'#ffd54a':'rgba(128,128,128,.5)')+';background:'+(ok?'rgba(255,213,74,.22)':'transparent')+';'+(ok?'':'opacity:.8')+'">T'+t+(ok?' ✓':' '+o.used+'/'+o.cells.length)+'</span>'}).join(' ');
 var next=I.tt.filter(function(t){return I.full.indexOf(t)<0})[0];
 var unl='';
 for(var k=1;k<=Math.min(L,1);k++)unl+='<button type="button" data-ki="go" style="min-height:36px;padding:0 12px;border-radius:10px;border:1px solid #ffd54a;background:rgba(255,213,74,.2);color:inherit;font:800 12px system-ui;cursor:pointer">'+UNL[k].nut+'</button> ';
 var lock=L<7?'<span style="opacity:.8;font-size:11.5px">🔒 '+(L===0?'Nạp đủ ô tầng T'+(next||'?')+' để phá phong ấn cấp 1':'Cấp '+(L+1)+': ??? — nạp đủ tầng T'+(next||'?')+' để mở')+'</span>':'<span style="font-size:12px">🌌 Đã mở hết các cấp!</span>';
 return '<div style="display:flex;align-items:center;gap:8px"><span class="kimas" style="font-size:30px;line-height:1">'+(L>=3?'🚀':'🐝')+'</span><div style="flex:1;min-width:0"><div style="font-weight:800;font-size:14px">⚡ Ki · Cấp '+L+' · '+esc(lv)+'</div><div style="font-size:11.5px;opacity:.8">'+I.used+'/'+I.all+' ô có nhãn = '+pct+'% Ki</div></div></div>'+
  '<div style="height:10px;background:rgba(128,128,128,.3);border-radius:6px;overflow:hidden;margin:7px 0"><i class="kibar" style="display:block;height:100%;width:'+pct+'%;background:linear-gradient(90deg,#7c4dff,#ffd54a);border-radius:6px"></i></div>'+
  '<div style="display:flex;flex-wrap:wrap;gap:4px;margin-bottom:6px">'+chips+'</div>'+
  '<div style="display:flex;flex-wrap:wrap;align-items:center;gap:6px">'+unl+lock+'</div>'}
function css(){if(document.getElementById('kistyle'))return;var s=document.createElement('style');s.id='kistyle';
 s.textContent='@keyframes kiglow{0%,100%{box-shadow:0 0 6px 1px rgba(255,213,74,.35)}50%{box-shadow:0 0 18px 4px rgba(255,213,74,.7)}}@keyframes kibob{0%,100%{transform:translateY(0)}50%{transform:translateY(-3px)}}#kipanel.on{animation:kiglow 2.4s ease-in-out infinite}#kipanel.on .kimas{animation:kibob 1.6s ease-in-out infinite}@media(prefers-reduced-motion:reduce){#kipanel.on,#kipanel.on .kimas{animation:none}}#kisheet{position:fixed;inset:0;z-index:9999;background:rgba(0,0,0,.6);display:flex;align-items:flex-end;justify-content:center}#kisheet>div{background:#14182a;color:#e8ecf3;width:min(720px,100%);max-height:84vh;overflow:auto;border-radius:16px 16px 0 0;padding:14px 16px 20px;border-top:3px solid #ffd54a}#kisheet table{border-collapse:collapse;width:100%;font-size:13px}#kisheet td,#kisheet th{border-bottom:1px solid rgba(255,255,255,.15);padding:6px 4px;text-align:left;vertical-align:top}';
 document.head.appendChild(s)}
function sheet(cl,I){
 var R=suggest(cl,I);
 var h='<div style="display:flex;justify-content:space-between;align-items:center;gap:8px"><b style="font-size:16px">🧠 Tái sắp xếp thông minh · '+esc(cl)+'</b><button type="button" data-ki="x" style="min-height:40px;min-width:40px;border-radius:10px;border:1px solid #888;background:transparent;color:inherit;font-size:16px;cursor:pointer" aria-label="Đóng">✕</button></div>'+
  '<p style="font-size:12.5px;opacity:.85;margin:6px 0">Mở khóa vì đã nạp đủ tầng '+I.full.map(function(t){return 'T'+t}).join(', ')+'. Chỉ là GỢI Ý theo thể tích ước tính (chưa tính chiều cao ngăn, không tự đổi dữ liệu). Món thuộc combo được giữ nguyên chỗ.</p>';
 if(!R.src.length)h+='<p>✅ Không có ô quá tải ở các tầng đã mở khóa.</p>';
 else if(!R.moves.length)h+='<p>Có '+R.src.length+' ô quá tải nhưng chưa tìm được món nào chuyển được sang ô còn chỗ.</p>';
 else h+='<table><tr><th>Chuyển món</th><th>Từ ô</th><th>Sang ô</th></tr>'+R.moves.map(function(m){return '<tr><td><b>'+esc(m.kk)+'</b> '+esc(String(m.ten).slice(0,40))+'<br><small>SL '+esc(m.sl)+' '+esc(m.dvt||'')+' · ≈'+nf(m.vol)+' cm³</small></td><td>'+esc(m.from)+'<br><small>'+m.fp0+'% → '+m.fp1+'%</small></td><td>'+esc(m.to)+'<br><small>'+m.tp0+'% → '+m.tp1+'%</small></td></tr>'}).join('')+'</table>';
 if(R.notes.length)h+='<p style="color:#ffb86b;font-size:12.5px">'+R.notes.map(esc).join('<br>')+'</p>';
 var txt=R.moves.map(function(m){return m.kk+' '+m.ten+' : '+m.from+' -> '+m.to}).join('\n');
 h+='<div style="margin-top:10px">'+(R.moves.length?'<button type="button" data-ki="copy" style="min-height:40px;padding:0 14px;border-radius:10px;border:1px solid #ffd54a;background:rgba(255,213,74,.2);color:inherit;font:700 13px system-ui;cursor:pointer">📋 Sao chép danh sách</button>':'')+'</div>';
 var o=document.createElement('div');o.id='kisheet';o.innerHTML='<div>'+h+'</div>';o.setAttribute('data-txt',txt);document.body.appendChild(o);try{KHO_SFX.chime&&KHO_SFX.chime()}catch(e){}}
function clOf(){var code=document.querySelector('.head .code');if(!code)return '';var cl=code.firstChild&&code.firstChild.nodeType===3?code.firstChild.textContent.trim():code.textContent.trim();return /^F\d+\.\d+$/.test(cl)?cl:''}
function place(){
 var el=document.querySelector('.elev');if(!el||document.getElementById('kipanel'))return;var cl=clOf();if(!cl)return;
 var I=info(cl);if(!I.all)return;css();
 var pn=document.createElement('div');pn.id='kipanel';pn.className=I.level>0?'on':'';pn.setAttribute('data-cl',cl);pn.innerHTML=panelHTML(cl,I);
 pn.style.cssText='border:1px solid '+(I.level>0?'#ffd54a':'rgba(124,77,255,.7)')+';background:linear-gradient(135deg,rgba(124,77,255,.2),rgba(255,213,74,.1));border-radius:12px;padding:10px;box-sizing:border-box;line-height:1.4;color:inherit;font-size:13px';
 var tangs=[].slice.call(el.querySelectorAll('.tang')),short=tangs.filter(function(t){return t.querySelectorAll('.cells').length===1&&t.querySelectorAll('.cells a').length<=6}),placed=false;
 if(short.length>=3&&innerWidth>=900){
  var a=short[0],b=short[short.length-1],er=el.getBoundingClientRect(),ar=a.getBoundingClientRect(),br=b.getBoundingClientRect(),cr=a.querySelector('.cells').lastElementChild.getBoundingClientRect();
  var left=cr.right-er.left+16,wid=er.right-er.left-left-6,avail=br.bottom-ar.top-4;
  if(wid>=200){pn.innerHTML=compactHTML(cl,I);el.style.position='relative';pn.style.position='absolute';pn.style.left=left+'px';pn.style.top=(ar.top-er.top+2)+'px';pn.style.width=wid+'px';pn.style.maxHeight=avail+'px';pn.style.overflow='hidden';el.appendChild(pn);
   if(pn.scrollHeight>avail+2){pn.innerHTML=panelHTML(cl,I);pn.style.position='';pn.style.left=pn.style.top=pn.style.width=pn.style.maxHeight=pn.style.overflow='';pn.style.margin='10px 0 0';el.parentNode.insertBefore(pn,el.nextSibling)}else placed=true}}
 if(!placed&&!pn.parentNode){pn.style.margin='10px 0 0';el.parentNode.insertBefore(pn,el.nextSibling)}}
document.addEventListener('click',function(e){var b=e.target.closest&&e.target.closest('[data-ki]');if(!b)return;var k=b.getAttribute('data-ki');
 if(k==='go'){var cl=clOf();if(cl)sheet(cl,info(cl));return}
 var sh=document.getElementById('kisheet');
 if(k==='x'&&sh){sh.remove();return}
 if(k==='copy'&&sh){var t=sh.getAttribute('data-txt')||'';try{navigator.clipboard.writeText(t);b.textContent='✅ Đã chép'}catch(_){b.textContent='Không chép được'}}});
document.addEventListener('click',function(e){var sh=document.getElementById('kisheet');if(sh&&e.target===sh)sh.remove()});
function tick(){try{place()}catch(e){try{console.warn('[ki]',e)}catch(_){}}}
new MutationObserver(tick).observe(document.documentElement,{childList:true,subtree:true});tick();
})();
