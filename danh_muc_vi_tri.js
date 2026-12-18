/* danh_muc_vi_tri.js — "Bản đồ hành trình kiểm kê": danh sách ô vị trí dạng trạm (3 chế độ: Làng Ninja / Giao hưởng / Kỹ thuật).
   Chỉ ĐỌC dữ liệu truyền vào, không ghi gì. Biểu tượng, tên làng, bản nhạc chỉ để trang trí. Âm thanh mặc định TẮT (Web Audio, không file ngoài).
   Dùng: window.DM_V2.html(rows,{href:function(loc){...},hsd:function(loc){return ''|'s'|'e'}}) -> chuỗi HTML đặt trong trang. */
(function(){
'use strict';
var CSS='.dm2{background:#070d24;border-radius:16px;padding:12px;margin:10px 8px 8px;--card:#0d1735;--card2:#12204a;--fg:#f1f5ff;--mut:#9fb0d6;--bd:#27386b;--acc:#7aa7ff;--ok:#34d399;--warn:#fbbf24;--bad:#fb7185;color:var(--fg);font-size:15px;line-height:1.45}'+
'.dm2 .dmsum{display:grid;grid-template-columns:repeat(4,1fr);gap:8px;margin:12px 0}'+
'.dm2 .dmsum div{background:var(--card);border:1px solid var(--bd);border-radius:14px;padding:9px 6px;text-align:center}'+
'.dm2 .dmsum b{display:block;font-size:22px;font-variant-numeric:tabular-nums}'+
'.dm2 .dmsum span{font-size:11px;color:var(--mut)}'+
'.dm2 .dmchips{display:flex;gap:8px;overflow-x:auto;padding:2px 0 8px;scroll-snap-type:x proximity}'+
'.dm2 .dmchips button{flex:0 0 auto;min-height:40px;padding:0 14px;border-radius:999px;border:1px solid var(--bd);background:var(--card);color:var(--fg);font:700 13.5px inherit;cursor:pointer;scroll-snap-align:start;white-space:nowrap}'+
'.dm2 .dmchips button[aria-pressed=true]{background:var(--acc);border-color:var(--acc);color:#fff}'+
'.dm2 .dmlbl{font-size:12px;font-weight:800;letter-spacing:.08em;color:var(--mut);margin:10px 0 4px}'+
'.dm2 .dmlang{margin:16px 0 8px;border-radius:18px;padding:12px;border:1px solid color-mix(in srgb,var(--c) 55%,var(--bd));background:linear-gradient(135deg,color-mix(in srgb,var(--c) 22%,var(--card)),var(--card))}'+
'.dm2 .dmlh{display:flex;align-items:center;gap:10px}'+
'.dm2 .dmlh .dmem{font-size:30px;filter:drop-shadow(0 0 10px var(--c))}'+
'.dm2 .dmlh h2{margin:0;font-size:17px}'+
'.dm2 .dmlh small{color:var(--mut);display:block;font-size:12px}'+
'.dm2 .dmbar{height:7px;border-radius:99px;background:#0006;margin:9px 0 10px;overflow:hidden}'+
'.dm2 .dmbar i{display:block;height:100%;background:var(--c);border-radius:99px}'+
'.dm2 .dmst{display:flex;align-items:center;gap:12px;width:100%;text-align:left;margin:8px 0 0;padding:11px 12px;border-radius:16px;border:1px solid var(--bd);background:var(--card);color:var(--fg);text-decoration:none;font:inherit;cursor:pointer;transition:box-shadow .18s,transform .12s,border-color .18s;min-height:64px}'+
'.dm2 .dmst:active,.dmst:focus-visible{transform:scale(.985);box-shadow:0 0 0 2px var(--c),0 0 22px color-mix(in srgb,var(--c) 70%,transparent);border-color:var(--c);outline:none}'+
'@media(hover:hover){.dm2 .dmst:hover{box-shadow:0 0 18px color-mix(in srgb,var(--c) 55%,transparent);border-color:var(--c)}}'+
'.dm2 .dmic{flex:0 0 50px;height:50px;border-radius:15px;display:grid;place-items:center;font-size:26px;background:color-mix(in srgb,var(--c) 24%,var(--card2));border:1px solid color-mix(in srgb,var(--c) 60%,transparent);position:relative}'+
'.dm2 .dmic .dmla{position:absolute;right:-5px;top:-7px;font-size:15px}'+
'.dm2 .dmic .dmla.dmoff{filter:grayscale(1) opacity(.45)}'+
'.dm2 .dmmid{flex:1;min-width:0}'+
'.dm2 .dmmid b{font-size:19px;letter-spacing:.01em;display:block}'+
'.dm2 .dmmid span{display:block;font-size:12.5px;color:var(--mut);overflow:hidden;text-overflow:ellipsis;white-space:nowrap}'+
'.dm2 .dmmid .dmmu{color:var(--fg);opacity:.92;white-space:normal;line-height:1.3}'+
'.dm2 .dmrg{flex:0 0 52px;display:grid;place-items:center;position:relative;text-align:center}'+
'.dm2 .dmrg svg{width:48px;height:48px;transform:rotate(-90deg)}'+
'.dm2 .dmrg .dmn{position:absolute;inset:0;display:grid;place-items:center;font:800 10px inherit;letter-spacing:-.02em;font-variant-numeric:tabular-nums}'+
'.dm2 .dmrg .dmwn{position:absolute;right:-6px;top:-6px;background:var(--bad);color:#fff;border-radius:99px;font:800 11px/1 inherit;padding:3px 5px;min-width:18px}'+
'.dm2 .dmsnd{flex:0 0 46px;align-self:center;width:46px;height:46px;border-radius:12px;border:1px solid var(--bd);background:var(--card2);color:var(--fg);font-size:18px;cursor:pointer}'+
'.dm2 .dmeq{display:none;gap:2px;align-items:flex-end;height:14px;margin-left:6px;vertical-align:middle}'+
'.dm2 .dmeq i{width:3px;background:var(--c);border-radius:2px;height:5px}'+
'.dm2 .dmplaying .dmeq{display:inline-flex}'+
'.dm2 .dmplaying .dmeq i{animation:dmeq .5s ease-in-out infinite alternate}'+
'.dm2 .dmplaying .dmeq i:nth-child(2){animation-delay:.15s}'+
'.dm2 .dmplaying .dmeq i:nth-child(3){animation-delay:.3s}'+
'.dm2 .dmtech .dmcw{margin-top:4px}'+
'.dm2 .dmtech .dmst{min-height:44px;padding:6px 10px;border-radius:10px}'+
'.dm2 .dmtech .dmic,.dmtech .dmrg,.dmtech .dmsnd{display:none}'+
'.dm2 .dmtech .dmmid b{font-size:16px;display:inline}'+
'.dm2 .dmtech .dmmid span{display:inline;margin-left:8px}'+
'.dm2 .dmhide{display:none!important}'+
'.dm2 .dmcw{display:flex;gap:6px;align-items:stretch;min-width:0}'+
'.dm2 .dmcw .dmst{flex:1;min-width:0;margin-top:0}'+
'.dm2 .dmcw{margin-top:8px}'+
'@keyframes dmeq{to{height:14px}}\n.dm2 .dmnote{margin-top:14px;font-size:12px;color:var(--mut);border-top:1px dashed var(--bd);padding-top:10px}'+
'@media(max-width:380px){.dm2 .dmsum{grid-template-columns:repeat(2,1fr)}}'+
'@media(prefers-reduced-motion:reduce){.dm2 *{animation:none!important;transition:none!important}}';
function esc(s){return String(s==null?'':s).replace(/[&<>"]/g,function(c){return{'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]})}
function nat(a,b){return a.localeCompare(b,undefined,{numeric:true})}
function store(k,v){try{if(v===undefined)return localStorage.getItem(k);localStorage.setItem(k,v)}catch(e){return null}}
var GR={QH:['🛠️','Que hàn'],KN:['🔗','Khí nén (phụ kiện)'],XL:['🦾','Xi lanh'],VT:['🧲','Van điện từ'],VD:['🎚️','Van điều áp'],VX:['📐','Van xiên'],VN:['🌡️','Van nhiệt'],VC:['🌀','Chân không'],XK:['💨','Xử lý khí'],CB:['📡','Cảm biến'],VM:['🕹️','Van cơ'],VK:['🚪','Nhóm VK'],TL:['🧩','Nhóm TL'],PT:['⚙️','Nhóm PT'],PK:['🧰','Nhóm PK']};
var LANG=[{n:'Làng Lửa',e:'🔥',c:'#ff7a45'},{n:'Làng Gió',e:'🌬️',c:'#38bdf8'},{n:'Làng Sấm',e:'⚡',c:'#fbbf24'},{n:'Làng Nước',e:'🌊',c:'#22d3ee'},{n:'Làng Đất',e:'⛰️',c:'#a3e635'},{n:'Làng Băng',e:'❄️',c:'#a78bfa'}];
var MU=[
 {a:'Beethoven',t:'Giao hưởng số 5',s:'G4:.5 G4:.5 G4:.5 Eb4:2 R:.4 F4:.5 F4:.5 F4:.5 D4:2'},
 {a:'Beethoven',t:'Niềm vui (Giao hưởng số 9)',s:'E4 E4 F4 G4 G4 F4 E4 D4 C4 C4 D4 E4 E4:1.5 D4:.5 D4:2'},
 {a:'Beethoven',t:'Für Elise',s:'E5:.5 D#5:.5 E5:.5 D#5:.5 E5:.5 B4:.5 D5:.5 C5:.5 A4:2'},
 {a:'Mozart',t:'Eine kleine Nachtmusik',s:'G4 D4:.5 G4 D4:.5 G4:.5 D4:.5 G4:.5 B4:.5 D5:2'},
 {a:'Mozart',t:'Ah, vous dirai-je, Maman',s:'C4 C4 G4 G4 A4 A4 G4:2 F4 F4 E4 E4 D4 D4 C4:2'},
 {a:'Bach',t:'Minuet in G',s:'D5 G4:.5 A4:.5 B4:.5 C5:.5 D5 G4 G4'},
 {a:'Pachelbel',t:'Canon in D',s:'D5 A4 B4 F#4 G4 D4 G4 A4'},
 {a:'Grieg',t:'Trong hang vua núi',s:'B3:.5 C#4:.5 D4:.5 E4:.5 F#4:.5 D4:.5 F#4:1.5 R:.3 E4:.5 C#4:.5 E4:1.5'}
];
var SEMI={C:0,D:2,E:4,F:5,G:7,A:9,B:11};
function freq(n){var m=/^([A-G])(#|b)?(\d)$/.exec(n);if(!m)return 0;var s=SEMI[m[1]]+(m[2]==='#'?1:m[2]==='b'?-1:0)+12*(+m[3]+1);return 440*Math.pow(2,(s-69)/12)}
var S={cells:[],groups:[],total:0,tamAll:0,warnAll:0,opts:{},mode:store('dm2_mode')||'ninja',flt:'all',sound:false,play:null,ac:null,tmr:null};
if(['ninja','sym','tech'].indexOf(S.mode)<0)S.mode='ninja';
function tam(r){return !r.sku||/^TAM-/i.test(r.sku)}
function warn(r){return !r.tt||r.tt!=='Đạt'}
function build(rows){
 var by={};rows.forEach(function(r){var k=(r.vt||'').trim();if(!k)return;(by[k]=by[k]||[]).push(r)});
 var keys=Object.keys(by).sort(nat);
 S.cells=keys.map(function(k,i){var rs=by[k],g={},n=rs.length,t=0,w=0;
  rs.forEach(function(r){var p=/^[A-Z]{2}-\d/.test(r.sku||'')?r.sku.slice(0,2):'TAM';g[p]=(g[p]||0)+1;if(tam(r))t++;if(warn(r))w++});
  var top=null,tc=0;Object.keys(g).forEach(function(p){if(p!=='TAM'&&g[p]>tc){top=p;tc=g[p]}});
  var dom=(top&&tc/n>=.5)?top:null;
  return{k:k,n:n,tam:t,warn:w,pct:Math.round(100*(n-t)/n),clean:t===0&&w===0,dom:dom,ic:dom&&GR[dom]?GR[dom][0]:'🎒',lab:dom?(GR[dom]?GR[dom][1]:'Nhóm '+dom):'Nhiều loại vật tư',mu:MU[i%MU.length],grp:k.split('.').slice(0,3).join('.')}});
 S.groups=[];S.cells.forEach(function(c){var g=S.groups.filter(function(x){return x.k===c.grp})[0];if(!g){g={k:c.grp,cells:[]};S.groups.push(g)}g.cells.push(c)});
 S.groups.forEach(function(g,i){g.L=LANG[i%LANG.length];g.n=g.cells.reduce(function(a,c){return a+c.n},0);g.tam=g.cells.reduce(function(a,c){return a+c.tam},0);g.pct=Math.round(100*(g.n-g.tam)/g.n);g.done=g.cells.every(function(c){return c.clean})});
 S.total=rows.length;S.tamAll=S.cells.reduce(function(a,c){return a+c.tam},0);S.warnAll=S.cells.reduce(function(a,c){return a+c.warn},0);
}
function hashOf(l){return l.replace(/\./g,'-')}
function ring(p,c){var R=19,C=2*Math.PI*R;return '<svg viewBox="0 0 48 48"><circle cx="24" cy="24" r="'+R+'" fill="none" stroke="#fff2" stroke-width="5"/><circle cx="24" cy="24" r="'+R+'" fill="none" stroke="'+c+'" stroke-width="5" stroke-linecap="round" stroke-dasharray="'+(C*p/100).toFixed(1)+' '+C.toFixed(1)+'"/></svg>'}
function show(c){var f=S.flt;return f==='all'||(f==='warn'&&c.warn>0)||(f==='tam'&&c.tam>0)||(f==='clean'&&c.clean)}
function chips(list,cur,attr){return list.map(function(x){return '<button type="button" '+attr+'="'+x[0]+'" aria-pressed="'+(x[0]===cur)+'">'+x[1]+'</button>'}).join('')}
function body(){
 var cells=S.cells,h='';
 var nW=cells.filter(function(c){return c.warn>0}).length,nT=cells.filter(function(c){return c.tam>0}).length,nC=cells.filter(function(c){return c.clean}).length;
 h+='<div class="dmsum"><div><b>'+S.total+'</b><span>phiếu</span></div><div><b>'+cells.length+'</b><span>trạm (ô)</span></div><div><b>'+Math.round(100*(S.total-S.tamAll)/S.total)+'%</b><span>SKU chính thức</span></div><div><b style="color:var(--'+(S.warnAll?'warn':'ok')+')">'+S.warnAll+'</b><span>cần chú ý</span></div></div>';
 h+='<div class="dmlbl">CHẾ ĐỘ XEM</div><div class="dmchips">'+chips([['ninja','🥷 Làng Ninja'],['sym','🎼 Giao hưởng'],['tech','📦 Kỹ thuật']],S.mode,'data-dmm')+'<button type="button" data-dms="1" aria-pressed="'+S.sound+'">'+(S.sound?'🔊 Âm thanh: bật':'🔇 Âm thanh: tắt')+'</button></div>';
 h+='<div class="dmlbl">LỌC NHANH</div><div class="dmchips">'+chips([['all','Tất cả · '+cells.length],['warn','⚠️ Cần chú ý · '+nW],['tam','🧾 Còn SKU tạm · '+nT],['clean','🏮 Đã sạch · '+nC]],S.flt,'data-dmf')+'</div>';
 h+='<div class="dmlbl">NHẢY NHANH TỚI</div><div class="dmchips">'+S.groups.map(function(g){return '<button type="button" data-dmg="dmg-'+hashOf(g.k)+'">'+(S.mode==='tech'?'':g.L.e+' ')+esc(g.k)+'</button>'}).join('')+'</div>';
 h+='<div class="dmlist'+(S.mode==='tech'?' dmtech':'')+'">';
 S.groups.forEach(function(g){var L=g.L,vis=g.cells.filter(show);
  h+='<section class="dmlang'+(vis.length?'':' dmhide')+'" id="dmg-'+hashOf(g.k)+'" style="--c:'+L.c+'"><div class="dmlh"><span class="dmem">'+(S.mode==='tech'?'':L.e)+'</span><div><h2>'+(S.mode==='tech'?esc(g.k):L.n+' · '+esc(g.k))+'</h2><small>'+g.cells.length+' trạm · '+g.n+' dòng · '+g.pct+'% SKU chính thức'+(g.done?' · 🏯 hoàn tất':'')+'</small></div></div><div class="dmbar"><i style="width:'+g.pct+'%"></i></div>';
  g.cells.forEach(function(c){
   var hs=S.opts.hsd?S.opts.hsd(c.k):'';
   var sub=S.mode==='sym'?'<span class="dmmu">♪ '+esc(c.mu.a)+' · '+esc(c.mu.t)+'<span class="dmeq"><i></i><i></i><i></i></span></span><span>'+c.n+' dòng · '+esc(c.lab)+'</span>':'<span>'+c.n+' dòng · '+esc(c.lab)+(c.tam?' · '+c.tam+' SKU tạm':'')+(hs?' · ⏳ có vật tư '+(hs==='e'?'hết':'sắp hết')+' hạn':'')+'</span>';
   var href=S.opts.href?S.opts.href(c.k):'#'+hashOf(c.k);
   h+='<div style="--c:'+L.c+'" class="dmcw '+(show(c)?'':'dmhide')+'"><a class="dmst" style="--c:'+L.c+(hs?';border-left:5px solid '+(hs==='e'?'#d32f2f':'#f2b705'):'')+'" href="'+esc(href)+'" aria-label="Mở ô '+esc(c.k)+', '+c.n+' dòng"><span class="dmic">'+c.ic+'<span class="dmla'+(c.clean?'':' dmoff')+'">🏮</span></span><span class="dmmid"><b>'+esc(c.k)+'</b>'+sub+'</span><span class="dmrg">'+ring(c.pct,L.c)+'<span class="dmn">'+c.pct+'%</span>'+(c.warn?'<span class="dmwn">'+c.warn+'</span>':'')+'</span></a>'+(S.mode==='sym'?'<button type="button" class="dmsnd" data-dmp="'+esc(c.k)+'" aria-label="Nghe bản nhạc của ô '+esc(c.k)+'">♪</button>':'')+'</div>'});
  h+='</section>'});
 h+='</div><div class="dmnote">Số dòng và mã ô lấy thẳng từ dữ liệu kho. Vòng tròn = tỉ lệ dòng đã có SKU chính thức (không còn TAM). Huy hiệu đỏ = số dòng có tình trạng khác "Đạt" hoặc chưa ghi. 🏮 sáng khi ô không còn SKU tạm và không có cảnh báo. Biểu tượng, tên làng, bản nhạc chỉ để trang trí. Âm thanh mặc định tắt.</div>';
 return h}
function paint(){var e=document.getElementById('dm2');if(e)e.innerHTML=body()}
function stop(){if(S.tmr){clearTimeout(S.tmr);S.tmr=null}if(S.play){S.play.classList.remove('dmplaying');S.play=null}}
function toast(m){var t=document.getElementById('dmtoast');if(!t){t=document.createElement('div');t.id='dmtoast';t.setAttribute('role','status');t.style.cssText='position:fixed;left:50%;bottom:90px;transform:translateX(-50%);background:#000c;color:#fff;border-radius:99px;padding:9px 16px;font:13px system-ui;z-index:50;max-width:90vw;opacity:0;transition:opacity .2s;pointer-events:none';document.body.appendChild(t)}t.textContent=m;t.style.opacity=1;clearTimeout(toast.h);toast.h=setTimeout(function(){t.style.opacity=0},2200)}
function play(c,box){
 if(!S.sound){toast('Bấm nút 🔇 Âm thanh ở trên để bật trước');return}
 var A=window.AudioContext||window.webkitAudioContext;if(!A){toast('Máy này không hỗ trợ âm thanh web');return}
 try{S.ac=S.ac||new A();if(S.ac.state==='suspended')S.ac.resume()}catch(e){toast('Không bật được âm thanh');return}
 stop();S.play=box;box.classList.add('dmplaying');
 var ac=S.ac,t=ac.currentTime+.05,beat=.24;
 c.mu.s.split(' ').forEach(function(tok){var p=tok.split(':'),d=(p[1]?parseFloat(p[1]):1)*beat;
  if(p[0]!=='R'&&freq(p[0])){var o=ac.createOscillator(),g=ac.createGain();o.type='triangle';o.frequency.value=freq(p[0]);g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(.16,t+.02);g.gain.exponentialRampToValueAtTime(.001,t+d*.95);o.connect(g);g.connect(ac.destination);o.start(t);o.stop(t+d)}
  t+=d});
 S.tmr=setTimeout(stop,(t-ac.currentTime)*1000+100)}
document.addEventListener('click',function(ev){
 var root=ev.target.closest&&ev.target.closest('#dm2');if(!root)return;
 var b=ev.target.closest('button');if(!b)return;
 var m=b.getAttribute('data-dmm'),f=b.getAttribute('data-dmf'),g=b.getAttribute('data-dmg'),p=b.getAttribute('data-dmp');
 if(m){S.mode=m;store('dm2_mode',m);stop();paint()}
 else if(f){S.flt=f;paint()}
 else if(g){var s=document.getElementById(g);if(s&&s.scrollIntoView)s.scrollIntoView({behavior:'smooth',block:'start'})}
 else if(b.getAttribute('data-dms')){S.sound=!S.sound;if(!S.sound)stop();paint()}
 else if(p){var c=S.cells.filter(function(x){return x.k===p})[0],box=b.parentNode;if(c){if(box.classList.contains('dmplaying'))stop();else play(c,box)}}
});
window.DM_V2={html:function(rows,opts){
 if(!document.getElementById('dm2css')){var st=document.createElement('style');st.id='dm2css';st.textContent=CSS;document.head.appendChild(st)}
 S.opts=opts||{};build(rows||[]);if(!S.cells.length)return '';stop();
 return '<div class="dm2" id="dm2">'+body()+'</div>'}};
})();
