/* Tab Mandala cô đọng (bản nháp). Không xoá khối nào, chỉ sắp lại. Xem trang cũ: mandala_kho.html?day=du */
(function(){
if(/[?&]day=du/.test(location.search))return;
var D=document,B=D.body,$=function(i){return D.getElementById(i)},W=D.querySelector('.wrap'),nav=$('nbMain');
if(!W||!nav||!$('mand'))return;
var top=W.querySelector('.g');if(top)top.id=top.id||'secTop';
var css=D.createElement('style');css.textContent=
'#gBar{position:sticky;top:env(safe-area-inset-top,0px);z-index:30;display:flex;gap:6px;align-items:center;padding:6px 10px;background:#0b1730;color:#ffd978}#gBar b{flex:1}'+
'#gW{display:flex;flex-direction:column;gap:8px;padding-bottom:110px}#gW>.g{margin:0}'+
'body[data-v] #gW>*{display:none}body[data-v=m] #gW>:is(#mand,#bs,#secSearch,#secBento,#gCards,#secRes,#gAll){display:block}'+
'body[data-v=m] #gW>#gCards{display:grid;grid-template-columns:1fr 1fr;gap:8px}'+
'body[data-v=n] #gW>#secMap,body[data-v=t] #gW>:is(#secSearch,#secBento,#secRes),body[data-v=c] #gW>*:not(#mand,#bs,#secSearch,#secBento,#gCards,#secRes,#gAll,#secMap){display:block}'+
'body.gMenu #gW>#secTop{display:block}'+
'body[data-v=m] #mand{width:100%;max-width:min(100%,44vh);margin:0 auto}#mand.gFull{position:fixed;inset:0;z-index:50;max-width:none!important;overflow:auto}'+
'body[data-v=m] #ls>:nth-child(n+4){display:none}body[data-v=m] #ls{max-height:none!important}body[data-v=m] #secBento .sub{display:none}'+
'body[data-v] #bg{display:flex;overflow-x:auto}#bg>*{flex:0 0 auto}'+
'body[data-v] #gW>.gSheet{display:block!important;position:fixed;left:0;right:0;bottom:0;max-height:75vh;overflow:auto;z-index:45;background:#0b1730;padding-bottom:90px}'+
'#gX{position:fixed;right:12px;bottom:calc(75vh - 20px);z-index:60}'+
'#nbMain{left:4px;right:4px}#nbMain a{flex:1 1 0;min-width:0;font-size:10px;text-align:center;white-space:nowrap;padding-left:1px;padding-right:1px}';
D.head.appendChild(css);
/* sửa lỗi: đặt thứ tự rõ ràng, thanh dưới không lệch, nút Đóng ẩn đúng */
css.textContent+=['secTop','mand','bs','gCards','secSearch','dr','secBento','secRes','gAll','secMap','secHero','secTram','secProg','secToday','secTools','secWhatIf','secBackend','secCx'].map(function(i,n){return '#gW>#'+i+'{order:'+(n+1)+'!important}'}).join('')+
'#nbMain{transform:none!important;left:4px!important;right:4px!important;width:auto!important;max-width:none!important;box-sizing:border-box;padding-left:2px;padding-right:2px;gap:0}#nbMain a{padding-left:0!important;padding-right:0!important;margin:0}'+
'#gX[hidden]{display:none!important}#gBar{padding-right:64px}#gBar .btn{min-width:44px}'+
'#mand{position:relative}#gF{position:absolute!important;left:auto!important;top:auto!important;right:8px;bottom:8px;z-index:5}#mand.gFull{position:fixed!important}';

function el(tag,id,html){var e=D.createElement(tag);e.id=id;if(html)e.innerHTML=html;if(tag==='button'){e.type='button';e.className='btn'}return e}
var gw=el('div','gW'),bar=el('div','gBar','<b>Kho STELLA</b>');
function btn(id,t,fn){var b=el('button',id,t);b.onclick=fn;return b}
bar.appendChild(btn('gM','☰',function(){B.classList.toggle('gMenu')}));
bar.appendChild(btn('gS','🔍',function(){show('m');$('q').focus()}));
bar.appendChild(btn('gV','🎤',function(){var m=$('bMic');if(m&&!m.hidden)m.click();else $('q').focus()}));
var cards=el('div','gCards'),x=btn('gX','✕ Đóng',close);x.hidden=true;
function close(){[].forEach.call(D.querySelectorAll('.gSheet'),function(s){s.classList.remove('gSheet')});x.hidden=true}
function card(id,target){var b=btn(id,'',function(){close();var t=$(target);if(t){t.classList.add('gSheet');x.hidden=false}});cards.appendChild(b);return b}
var cP=card('gP','secProg'),cT=card('gT','secToday'),cA=card('gA','secTram');cA.textContent='🚨 Trạm Hành Động';
var all=btn('gAll','Xem tất cả kết quả',function(){show('t')});
/* Số lấy từ chính các khối gốc, không gõ cứng */
function nums(){
 var p=($('secProg')||{}).textContent||'',m=p.match(/(\d+)\s*\/\s*(\d+)\s*ô/);
 cP.textContent='📊 Kiểm kê '+(m?m[1]+'/'+m[2]+' ô':'…');
 var f=($('tdFb')||{}).textContent||'',g=function(r){var k=f.match(r);return k?k[1]:'…'};
 cT.textContent='📌 '+g(/(\d+)\s*chờ xử lý/)+' chờ · '+g(/(\d+)\s*cần xác nhận/)+' cần xác nhận';
}
function arrange(){
 ['secTop','mand','bs','secSearch','dr','secBento','gCards','secRes','gAll','secMap','secHero','secTram','secProg','secToday','secTools','secWhatIf','secBackend','secCx'].forEach(function(i){
  var e=i==='gCards'?cards:i==='gAll'?all:$(i);if(e&&(e.parentNode!==gw))gw.appendChild(e)});
 nums();
}
function show(v){close();B.classList.remove('gMenu');B.dataset.v=v;scrollTo(0,0);
 [].forEach.call(nav.children,function(a){a.style.outline=a.getAttribute('href')==={m:'#mand',n:'#secMap',c:'#secTools'}[v]?'1px solid #ffd978':''})}
B.insertBefore(bar,B.firstChild);W.appendChild(gw);B.appendChild(x);
arrange();
var dr=$('dr');if(dr)dr.style.gridColumn='';
gw.appendChild(el('style','gDr','body[data-v] #gW>#dr.on,body[data-v] #gW>#dr.open{display:block}'));
var full=btn('gF','⛶',function(){$('mand').classList.toggle('gFull')});$('mand').insertBefore(full,$('mand').firstChild);
nav.addEventListener('click',function(e){var a=e.target.closest('a'),v=a&&{'#mand':'m','#secMap':'n','#secTools':'c'}[a.getAttribute('href')];if(v){e.preventDefault();e.stopPropagation();show(v)}},true);
show({'#secMap':'n','#secTools':'c','#secRes':'t'}[location.hash]||'m');
[400,1500,4000].forEach(function(t){setTimeout(arrange,t)});
})();
