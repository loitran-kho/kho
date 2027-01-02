/* Trang Tra cứu gọn (điện thoại). Chỉ ẩn/hiện, không đụng dữ liệu. Xem trang cũ: index.html?tc=1&goc=1 */
(function(){
if(/[?&]goc=1/.test(location.search)||!matchMedia('(max-width:480px)').matches)return;
var D=document,B=D.body,out=D.getElementById('out'),h=D.querySelector('.hdr'),f=D.getElementById('f');
if(!out||!h||!f)return;
var c=D.createElement('style');c.textContent=
'body:not(.sM) .hdr>:not(h1):not(form):not(#gMn){display:none!important}#gMn{position:absolute;right:56px;top:2px;height:34px;min-height:0!important;width:40px;padding:0}.hdr{position:relative}.hdr>h1{min-height:40px;margin:0 0 8px!important;padding-right:104px}#gMn{z-index:2}'+
'body:not(.sT) #out>a.hlink{display:none!important}'+
'body:not(.sL) #out>.card~.card,body:not(.sL) #foot{display:none!important}'+
'#gRow{display:grid;grid-template-columns:1fr 1fr;gap:6px;margin:6px 0}#gRow button{min-height:44px;border-radius:10px;border:1px solid #6b6a45;background:#0e1c3f;color:#fff;font-size:13px}#gRow button[aria-pressed=true]{border-color:#ffd54f;color:#ffd54f}';
D.head.appendChild(c);
function btn(p,id,t,fn){var b=D.createElement('button');b.type='button';b.id=id;b.textContent=t;b.onclick=fn;p.appendChild(b);return b}
btn(h,'gMn','☰',function(){B.classList.toggle('sM')});
var row=D.createElement('div');row.id='gRow';out.parentNode.insertBefore(row,out);
function open(k){var on=!B.classList.contains(k);B.classList.remove('sL','sT');if(on)B.classList.add(k);paint();
 if(on){var e=D.querySelector(k==='sL'?'#out>.card~.card':'#out>a.hlink');if(e)e.scrollIntoView()}}
var bl=btn(row,'gL','',function(){open('sL')}),bt=btn(row,'gT','🧰 Công cụ',function(){open('sT')});
function paint(){var t=out.textContent,g=function(r){var m=t.match(r);return m?m[1]:''};
 var n=g(/(\d+)\s*phiếu/),w=g(/(\d+)\s*cần chú ý(?!\s*·)/);
 var s='📋 Mục lục kiểm kê'+(n?' ('+n+')':'')+(w?' · ⚠ '+w:'');
 if(bl.textContent!==s)bl.textContent=s;
 bl.setAttribute('aria-pressed',B.classList.contains('sL'));bt.setAttribute('aria-pressed',B.classList.contains('sT'))}
function list(){B.classList.remove('sT');B.classList.add('sL');paint()}
f.addEventListener('submit',list);
out.addEventListener('click',function(e){if(e.target.closest('svg'))list()});
if(/[?&](q|kk)=/.test(location.search)||location.hash.length>1)list();
new MutationObserver(paint).observe(out,{childList:true,subtree:true});paint();
})();
