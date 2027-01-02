/* mobile_fix.js — bố cục điện thoại (<=480px). Chỉ dời/ẩn-hiện phần tử có sẵn, không đụng dữ liệu.
   Gỡ: xoá thẻ <script src="mobile_fix.js"> trong index.html. Xem trang cũ: index.html?goc=1 */
(function(){
if(/[?&]goc=1/.test(location.search)||!matchMedia('(max-width:480px)').matches)return;
var D=['cnpb','nkb','newb','npcFab','gtb'];
var sb='env(safe-area-inset-bottom,0px)';
var c='body{padding-bottom:calc(76px + '+sb+')!important}'
+'#mfDock{position:fixed;left:0;right:0;bottom:0;height:calc(58px + '+sb+');background:#0b1120;border-top:1px solid #3b4d86;z-index:88}'
+D.map(function(id,i){return '#'+id+'{position:fixed!important;left:calc('+(i*20)+'% + 3px)!important;right:auto!important;top:auto!important;bottom:calc(6px + '+sb+')!important;width:calc(20% - 6px)!important;min-width:0!important;height:46px!important;min-height:0!important;margin:0!important;padding:0 2px!important;border-radius:12px!important;font:700 11px/1.2 system-ui,sans-serif!important;display:flex;align-items:center;justify-content:center;text-align:center;transform:none!important;opacity:1!important;pointer-events:auto!important;box-shadow:none!important;box-sizing:border-box!important;animation:none!important}'}).join('')
+'#npcFab,#gtb{font-size:22px!important}#npcFab .bd{right:8px}'
+'body.tbp #mfDock,'+D.map(function(id){return 'body.tbp #'+id}).join(',')+'{display:none!important}'
+'#khoVer{position:static!important;display:table;margin:0 auto 6px}'
+'.hdr form#f{flex:1 1 100%;order:0;margin:4px 0!important;padding-left:0!important;padding-right:0!important}.hdr h1{order:-2}.hdr form#f{order:-1}'
+'#mfLoc>summary{list-style:none;cursor:pointer;margin:6px 16px;min-height:44px;display:flex;align-items:center;justify-content:center;border:1px solid #3b4d86;border-radius:12px;font:700 14px system-ui;background:#0e1738;color:#cfe0ff}'
+'.trows .cells{display:grid!important;grid-template-columns:repeat(9,minmax(0,1fr));gap:2px!important}.trows{flex:1;min-width:0}.trows .cells>*{min-width:0!important}'
+'#mfLeg{display:flex;flex-wrap:wrap;gap:4px 10px;padding:6px 10px;font:12px system-ui}#mfLeg i{display:inline-block;width:10px;height:10px;border-radius:50%;margin-right:4px}'
+'#kipanel:not(.mfo)>*:not(:first-child){display:none!important}#kipanel>:first-child{cursor:pointer}'
+'.kc-f .b{display:grid!important;grid-template-columns:1fr 1fr}.kc-f .b a{justify-content:center;border-radius:14px!important}.kc-f .b a[href="index.html"]{grid-column:1/-1;order:-1;border-color:#facc15!important;color:#1b1400!important;background:#facc15!important}';
var s=document.createElement('style');s.textContent=c;document.head.appendChild(s);
var dock=document.createElement('div');dock.id='mfDock';document.body.appendChild(dock);
function q(i){return document.getElementById(i)}
function run(){
 var h=document.querySelector('.hdr'),f=q('f');if(h&&f&&f.parentNode!==h)h.appendChild(f);
 var g=q('gov'),t=q('tho-4d');
 if(g&&t&&!q('mfLoc')){var d=document.createElement('details');d.id='mfLoc';d.innerHTML='<summary>⚙️ Bộ lọc nâng cao</summary>';g.parentNode.insertBefore(d,g);
  var x=t.nextElementSibling;d.appendChild(g);d.appendChild(t);if(x&&x.tagName==='DIV'&&!x.id&&x.querySelector('select'))d.appendChild(x)}
 var e=document.querySelector('.elev');if(e&&!q('mfLeg')){var l=document.createElement('div');l.id='mfLeg';l.innerHTML=[['#2ea05a','Thoáng'],['#e9a21c','Vừa'],['#d94040','Gần đầy'],['#8b0000','Quá tải >100%'],['#12295a','Trống']].map(function(a){return '<span><i style="background:'+a[0]+'"></i>'+a[1]+'</span>'}).join('');e.parentNode.insertBefore(l,e)}
}
document.addEventListener('click',function(ev){var p=ev.target.closest&&ev.target.closest('#kipanel>:first-child');if(p&&!ev.target.closest('button'))p.parentNode.classList.toggle('mfo')});
var tm;new MutationObserver(function(){clearTimeout(tm);tm=setTimeout(run,120)}).observe(document.body,{childList:true,subtree:true});run();
})();

/* iPhone 375px: micro không tràn, thanh đáy chữ 1 dòng */
(function(){if(/[?&]goc=1/.test(location.search)||!matchMedia('(max-width:480px)').matches)return;
var st=document.createElement('style');st.textContent='#q{flex:1 1 0!important;min-width:0!important;width:0!important}#bGo,#bMic{flex:0 0 auto!important}#bGo{padding-left:8px!important;padding-right:8px!important}#cnpb,#nkb,#newb{white-space:nowrap!important;font-size:11.5px!important;padding:0!important;overflow:hidden}';document.head.appendChild(st);
function ten(){[['cnpb','Cẩm nang'],['newb','🧪 Mới']].forEach(function(a){var e=document.getElementById(a[0]);if(e&&e.textContent!==a[1])e.textContent=a[1]})}
var n=0,t=setInterval(function(){ten();if(++n>20)clearInterval(t)},500)})();
