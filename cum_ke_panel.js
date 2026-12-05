/* cum_ke_panel.js — NHÁP (03/12/2026): "Bảng Hành tinh" lấp chỗ trống bên phải cụm kệ + tên vũ trụ + màu theo dãy.
   Chỉ dùng dữ liệu THẬT trên trang (DATA, KHO_VITRI, capOf, nhật ký NK lưu trên máy). Không bịa hoạt động. Không đổi dữ liệu.
   Tên gọi "vũ trụ" chỉ là nhãn hiển thị: dãy Fn = Tinh vân Fn · cụm Fn.m = Thái Dương Hệ Fn.m · ô = Hành tinh. Mã thật giữ nguyên. */
(function(){
function esc(s){return String(s==null?'':s).replace(/[&<>"]/g,function(c){return{'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]})}
function csvq(s){return '"'+String(s==null?'':s).replace(/"/g,'""')+'"'}
function num(x){var n=parseFloat(String(x).replace(',','.'));return isNaN(n)?0:n}
var NEB={};
function hue(day){var d=parseInt(String(day).replace(/\D/g,''),10)||1;return (d*47+200)%360}
function rowsOf(cl){return (window.DATA||[]).filter(function(r){return String(r.vt||'').indexOf(cl+'.')===0})}
function build(cl){
 var day=cl.split('.')[0],hh=hue(day),rs=rowsOf(cl);
 var cells=(window.KHO_VITRI||[]).filter(function(e){return e[1]===cl}).map(function(e){return e[0]});
 var occ={};rs.forEach(function(r){occ[r.vt]=(occ[r.vt]||0)+1});
 var used=Object.keys(occ),pcts=[],over=0;
 used.forEach(function(c){try{var p=capOf(c).pct;if(p!=null){pcts.push(p);if(p>100)over++}}catch(e){}});
 var avg=pcts.length?Math.round(pcts.reduce(function(a,b){return a+b},0)/pcts.length):null;
 var top=rs.slice().sort(function(a,b){return num(b.sl)-num(a.sl)}).slice(0,3);
 var first=used.sort()[0];
 var log=[];try{var kks={};rs.forEach(function(r){kks[r.kk]=1});log=((window.NK&&NK.all())||[]).filter(function(x){return kks[x.kk]}).slice(-3).reverse()}catch(e){}
 var BOX='border:1px solid hsl('+hh+',70%,55%);background:hsla('+hh+',70%,50%,.12);border-radius:12px;padding:10px;box-sizing:border-box;line-height:1.4;color:inherit;font-size:13px';
 var comp='<div style="font-weight:800;font-size:14px">🪐 Thái Dương Hệ '+esc(cl)+' <span style="font-weight:600;font-size:11px;opacity:.75">· Tinh vân '+esc(day)+'</span></div>'+
  '<div style="display:grid;grid-template-columns:repeat(4,1fr);gap:4px;margin:6px 0;text-align:center">'+
  [[used.length+'/'+cells.length,'ô có nhãn'],[rs.length,'dòng KK'],[avg==null?'—':avg+'%','thể tích (ước)'],[over,'ô quá tải']].map(function(x,i){return '<div'+(i===3&&over?' style="color:#e04545"':'')+'><b style="font-size:16px">'+x[0]+'</b><br><span style="opacity:.7;font-size:10.5px">'+x[1]+'</span></div>'}).join('')+'</div>'+
  (avg!=null?'<div style="height:5px;background:rgba(128,128,128,.25);border-radius:3px;overflow:hidden;margin-bottom:8px"><i style="display:block;height:100%;width:'+Math.min(100,avg)+'%;background:hsl('+hh+',75%,55%)"></i></div>':'')+
  '<div style="display:flex;flex-wrap:wrap;gap:6px">'+(first?'<a href="spaceship_mode.html#to='+encodeURIComponent(first)+'" target="_blank" rel="noopener" style="'+B+'">🚀 Bay tới</a>':'')+'<button type="button" data-cp="csv" style="'+B+'">📄 CSV</button><button type="button" data-cp="print" style="'+B+'">🖨 In</button><button type="button" data-cp="snd" style="'+B+'" aria-label="Bật/tắt âm thanh">'+((window.KHO_SFX&&KHO_SFX.isMuted())?'🔇':'🔊')+'</button></div>';
 var extra='<b>Nhiều nhất:</b> '+(top.length?top.map(function(r){return esc(String(r.ten).slice(0,30))+' ('+esc(r.sl)+' '+esc(r.dvt||'')+')'}).join(' · '):'—')+'<br><b>Nhật ký gần nhất:</b> '+(log.length?log.map(function(x){return esc(x.act||'')+' '+esc(x.kk)+(x.sl!=null?' · '+esc(x.sl):'')}).join(' · '):'<span style="opacity:.7">chưa có ghi xuất/lệch nào cho cụm này (nhật ký lưu trên máy)</span>');
 return {comp:comp,extra:extra,box:BOX,hh:hh}}
var B='min-height:36px;display:inline-flex;align-items:center;padding:0 10px;border-radius:10px;border:1px solid currentColor;background:transparent;color:inherit;font:700 12px system-ui;cursor:pointer;text-decoration:none';
function place(){
 var el=document.querySelector('.elev');if(!el||document.getElementById('cpanel'))return;
 var code=document.querySelector('.head .code');if(!code)return;var cl=code.firstChild&&code.firstChild.nodeType===3?code.firstChild.textContent.trim():code.textContent.trim();if(!/^F\d+\.\d+$/.test(cl))return;
 try{KHO_SFX.whoosh(.55,300,2600,.22)}catch(e){}var o=build(cl),pn=document.createElement('div');pn.id='cpanel';pn.innerHTML=o.comp;pn.style.cssText=o.box;
 var ex=document.createElement('div');ex.id='cpextra';ex.innerHTML=o.extra;ex.style.cssText=o.box+';margin-top:8px';
 var tangs=[].slice.call(el.querySelectorAll('.tang'));
 var short=tangs.filter(function(t){return t.querySelectorAll('.cells').length===1&&t.querySelectorAll('.cells a').length<=6});
 var placed=false;
 if(short.length>=3&&innerWidth>=900&&!window.__KI){
  var a=short[0],b=short[short.length-1],cellsEl=a.querySelector('.cells'),er=el.getBoundingClientRect(),ar=a.getBoundingClientRect(),br=b.getBoundingClientRect(),cr=cellsEl.lastElementChild.getBoundingClientRect();
  var left=cr.right-er.left+16,wid=er.right-er.left-left-6,avail=br.bottom-ar.top-4;
  if(wid>=230){el.style.position='relative';pn.style.position='absolute';pn.style.left=left+'px';pn.style.top=(ar.top-er.top+2)+'px';pn.style.width=wid+'px';pn.style.maxHeight=avail+'px';pn.style.overflow='hidden';el.appendChild(pn);
   if(pn.scrollHeight>avail+2){pn.style.cssText=o.box+';margin:10px 0 0';el.style.position='';el.parentNode.insertBefore(pn,el.nextSibling)}else placed=true}}
 if(!placed&&!pn.parentNode){pn.style.margin='10px 0 0';el.parentNode.insertBefore(pn,el.nextSibling)}
 (placed?el:pn).parentNode.insertBefore(ex,(placed?el:pn).nextSibling);
 if(!document.getElementById('cpname')){var s=document.createElement('span');s.id='cpname';s.style.cssText='font:600 12px system-ui;opacity:.8;margin-left:10px';s.textContent='Thái Dương Hệ · Tinh vân '+cl.split('.')[0];code.appendChild(s)}
 el.style.boxShadow='inset 0 0 0 1px hsla('+o.hh+',70%,55%,.4)'}
document.addEventListener('click',function(e){var b=e.target.closest&&e.target.closest('[data-cp]');if(!b)return;
 var cl=(document.querySelector('.head .code')||{}).textContent;cl=((cl||'').match(/F\d+\.\d+/)||[''])[0];var rs=rowsOf(cl);
 if(b.getAttribute('data-cp')==='snd'){try{b.textContent=KHO_SFX.toggle()?'🔇':'🔊'}catch(_){}return}
 if(b.getAttribute('data-cp')==='csv'){var t='﻿Ma_KK,Vi_tri,Ten,So_luong,DVT\n'+rs.map(function(r){return [r.kk,r.vt,r.ten,r.sl,r.dvt].map(csvq).join(',')}).join('\n');var a=document.createElement('a');a.href=URL.createObjectURL(new Blob([t],{type:'text/csv'}));a.download='vat_tu_'+cl+'.csv';document.body.appendChild(a);a.click();setTimeout(function(){a.remove()},500)}
 else{var w=window.open('','_blank');if(!w)return;w.document.write('<meta charset="utf-8"><title>'+esc(cl)+'</title><style>body{font:14px system-ui;margin:16px}table{border-collapse:collapse;width:100%}td,th{border:1px solid #999;padding:4px 6px;text-align:left}</style><h3>Cụm '+esc(cl)+' · '+rs.length+' dòng</h3><table><tr><th>Ô</th><th>KK</th><th>Huy hiệu</th><th>Tên</th><th>SL</th></tr>'+rs.slice().sort(function(a,b){return String(a.vt).localeCompare(String(b.vt),'en',{numeric:true})}).map(function(r){return '<tr><td>'+esc(r.vt)+'</td><td>'+esc(r.kk)+'</td><td>'+esc(r.hh||'')+'</td><td>'+esc(r.ten)+'</td><td>'+esc(r.sl)+' '+esc(r.dvt||'')+'</td></tr>'}).join('')+'</table>');w.document.close();setTimeout(function(){w.print()},300)}});
function tick(){try{place()}catch(e){try{console.warn('[cpanel]',e)}catch(_){}}}
new MutationObserver(tick).observe(document.documentElement,{childList:true,subtree:true});tick();
})();
