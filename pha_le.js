/* pha_le.js — "Quả cầu pha lê + Con mắt vũ trụ" (NHÁP 13/12/2026). Dùng chung cho the_bai_gia_pha_nhap.html (Bản đồ sao) và may_moc_nhap.html (Cây cầu).
   Chỉ vẽ lại phần hiển thị; dữ liệu vẫn lấy từ kho thật. PL.orbInner() = lõi trong suốt + sao con xoay; PL.iris(opts) = thấu kính mống mắt. */
(function(){
var RM=window.matchMedia&&matchMedia('(prefers-reduced-motion:reduce)').matches;
var css='.orb.pl{background:radial-gradient(circle at 50% 50%,rgba(8,15,38,.72) 0%,rgba(8,15,38,.6) 64%,rgba(8,15,38,.38) 100%);box-shadow:0 0 20px color-mix(in srgb,var(--oc) 45%,transparent),0 0 46px color-mix(in srgb,var(--oc) 18%,transparent),inset 0 0 0 1.2px var(--oc),inset 0 0 18px color-mix(in srgb,var(--oc) 35%,transparent);overflow:hidden;animation:none;backdrop-filter:blur(1px)}'+
'.orb.pl:hover,.orb.pl.on{box-shadow:0 0 26px color-mix(in srgb,var(--oc) 60%,transparent),0 0 56px color-mix(in srgb,var(--oc) 28%,transparent),inset 0 0 0 2.1px var(--oc),inset 0 0 22px color-mix(in srgb,var(--oc) 45%,transparent)}'+
'.orb.pl.on{outline:0}.orb.pl::before{content:"";position:absolute;left:15%;top:8%;width:42%;height:24%;border-radius:50%;background:linear-gradient(rgba(255,255,255,.6),rgba(255,255,255,0));transform:rotate(-26deg);pointer-events:none}'+
'.orb.pl::after{content:"";position:absolute;inset:0;border-radius:50%;background:radial-gradient(circle at 72% 84%,rgba(255,255,255,.34),transparent 36%);pointer-events:none}'+
'.orb.pl .pi{position:absolute;inset:0;pointer-events:none;animation:plspin 26s linear infinite}.orb.pl .pi svg{width:100%;height:100%;display:block}'+
'.orb.pl b,.orb.pl small{position:relative;z-index:2;color:#fff;text-shadow:0 1px 3px #000,0 0 7px #000}.orb.pl small{font-size:10px;color:#fde68a}'+
'@keyframes plspin{to{transform:rotate(360deg)}}@media (prefers-reduced-motion:reduce){.orb.pl .pi,.irs .rg{animation:none!important}}'+
'.irs{position:fixed;inset:0;z-index:9999;background:rgba(3,6,18,.86);backdrop-filter:blur(6px);display:flex;flex-direction:column;align-items:center;justify-content:flex-start;overflow:auto;padding:max(12px,env(safe-area-inset-top)) 12px max(18px,env(safe-area-inset-bottom));animation:plin .28s ease-out}'+
'@keyframes plin{from{opacity:0;transform:scale(.92)}to{opacity:1;transform:none}}.irs .pt{position:relative;width:min(88vw,400px);aspect-ratio:1/1;flex:0 0 auto;margin-top:6px;border-radius:50%;background:radial-gradient(circle,rgba(8,15,38,.2) 40%,color-mix(in srgb,var(--ic) 22%,transparent) 100%)}'+
'.irs .rg{position:absolute;border-radius:50%;border:1px solid rgba(148,163,184,.5);animation:plspin 40s linear infinite}.irs .rg.a{inset:6%;border-style:dashed}.irs .rg.b{inset:20%;animation-direction:reverse;animation-duration:30s}'+
'.irs .co{position:absolute;left:50%;top:50%;width:34%;aspect-ratio:1/1;transform:translate(-50%,-50%);border-radius:50%;border:2px solid var(--ic);background:radial-gradient(circle at 35% 30%,color-mix(in srgb,var(--ic) 38%,#0b122a),#0b122a 80%);display:flex;flex-direction:column;align-items:center;justify-content:center;text-align:center;box-shadow:0 0 30px color-mix(in srgb,var(--ic) 55%,transparent);padding:4px}'+
'.irs .co small{font-size:9px;letter-spacing:.1em;color:#94a3b8}.irs .co b{font-size:clamp(11px,3.3vw,15px);color:#fff;line-height:1.15}'+
'.irs .sn{position:absolute;transform:translate(-50%,-50%);max-width:44%;padding:6px 9px;border-radius:99px;border:1px solid var(--ic);background:rgba(8,15,38,.88);color:#f8fafc;font:700 11.5px/1.2 -apple-system,Segoe UI,sans-serif;cursor:pointer;display:flex;gap:5px;align-items:center;min-height:34px}'+
'.irs .sn::before{content:"";flex:0 0 8px;height:8px;border-radius:50%;background:var(--ic);box-shadow:0 0 8px var(--ic)}.irs .sn.on{background:var(--ic);color:#0b1226}.irs .sn.on::before{background:#0b1226}'+
'.irs .ip{width:min(94vw,520px);margin-top:10px;border:1px solid rgba(148,163,184,.3);border-radius:18px;background:rgba(15,23,42,.94);padding:12px 14px;color:#e2e8f0}'+
'.irs .ip h2{margin:4px 0;font-size:19px;color:#fff}.irs .ip .ky{font-size:11px;letter-spacing:.06em;color:#7dd3fc;font-weight:800}.irs .ip p{margin:4px 0;font-size:13.5px;color:#cbd5e1}'+
'.irs .ip .bt{display:inline-flex;align-items:center;min-height:42px;padding:0 14px;margin:6px 6px 0 0;border-radius:12px;border:1px solid #475569;background:#1e293b;color:#f8fafc;font:700 13.5px -apple-system,sans-serif;text-decoration:none;cursor:pointer}.irs .ip .bt.go{background:linear-gradient(90deg,#fbbf24,#fb923c);color:#1c1917;border:0}'+
'.irs .cl{position:absolute;right:max(10px,env(safe-area-inset-right));top:max(10px,env(safe-area-inset-top));z-index:2;min-height:42px;padding:0 14px;border-radius:12px;border:1px solid #64748b;background:#0f172a;color:#fff;font:700 13px sans-serif;cursor:pointer}'+
'.irs .sr{display:flex;gap:8px;margin-top:8px}.irs .sr div{flex:1;border:1px solid rgba(148,163,184,.3);border-radius:12px;padding:6px;text-align:center;background:rgba(8,15,38,.7)}.irs .sr b{display:block;font-size:17px;color:#fff}.irs .sr span{font-size:11px;color:#94a3b8}';
var st=document.createElement('style');st.textContent=css;document.head.appendChild(st);
function esc(s){return String(s==null?'':s).replace(/[&<>"]/g,function(c){return{'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]})}
function rnd(s){s=Math.sin(s*9301+49297)*233280;return s-Math.floor(s)}
/* lõi trong suốt: 2 vòng quỹ đạo, vài sao con, vài nét nối chòm sao — xoay chậm */
function orbInner(seed,n){n=Math.max(3,Math.min(6,n||4));var p=[],i;for(i=0;i<n;i++){var a=rnd(seed+i)*6.283,r=i%2?26:40;p.push([50+r*Math.cos(a),50+r*Math.sin(a)])}
 var s='<svg viewBox="0 0 100 100" aria-hidden="true"><circle cx="50" cy="50" r="26" fill="none" stroke="rgba(255,255,255,.16)" stroke-width=".8"/><circle cx="50" cy="50" r="40" fill="none" stroke="rgba(255,255,255,.12)" stroke-width=".8" stroke-dasharray="2 3"/><polyline points="'+p.map(function(q){return q[0].toFixed(1)+','+q[1].toFixed(1)}).join(' ')+'" fill="none" stroke="rgba(255,255,255,.22)" stroke-width=".7"/>';
 p.forEach(function(q,j){s+='<circle cx="'+q[0].toFixed(1)+'" cy="'+q[1].toFixed(1)+'" r="'+(j%2?2.2:3.1)+'" fill="#fff" opacity="'+(j%2?.7:.95)+'"/>'});
 return '<span class="pi">'+s+'</svg></span>'}
/* thấu kính mống mắt. o={color,badge,title,summary,sats:[{n,d,go,kk,tab}],stats:[[big,small]],main:{label,go,fn},onTab} */
var CUR=null;
function close(){if(!CUR)return;var ov=CUR.ov||'';CUR.remove();CUR=null;document.body.style.overflow=ov;document.removeEventListener('keydown',key)}
function key(e){if(e.key==='Escape')close()}
function iris(o){close();var d=document.createElement('div');d.className='irs';d.style.setProperty('--ic',o.color||'#fbbf24');d.setAttribute('role','dialog');d.setAttribute('aria-label',o.title);
 var S=(o.sats||[]).slice(0,8),h='<button class="cl" type="button">✕ Thu mắt (Esc)</button><div class="pt"><div class="rg a"></div><div class="rg b"></div><div class="co"><small>'+esc(o.badge||'TIỂU VŨ TRỤ')+'</small><b>'+esc(o.title)+'</b></div>';
 S.forEach(function(s,i){var a=-Math.PI/2+i/S.length*Math.PI*2,r=i%2?.30:.43;h+='<button class="sn" type="button" data-i="'+i+'" style="left:'+(50+r*100*Math.cos(a)).toFixed(1)+'%;top:'+(50+r*100*Math.sin(a)).toFixed(1)+'%">'+esc(s.n)+'</button>'});
 h+='</div><div class="ip"><div class="ky">'+esc((o.kicker||'TIỂU VŨ TRỤ'))+'</div><h2>'+esc(o.title)+'</h2><p>'+esc(o.summary||'')+'</p><div id="irsd"></div>'+(o.stats?'<div class="sr">'+o.stats.map(function(x){return '<div><b>'+esc(x[0])+'</b><span>'+esc(x[1])+'</span></div>'}).join('')+'</div>':'')+
 (o.main?'<div style="margin-top:6px">'+(o.main.go?'<a class="bt go" href="'+esc(o.main.go)+'">'+esc(o.main.label)+' →</a>':'<button class="bt go" id="irsm" type="button">'+esc(o.main.label)+' →</button>')+'</div>':'')+'</div>';
 d.innerHTML=h;document.body.appendChild(d);CUR=d;CUR.ov=document.body.style.overflow;document.body.style.overflow='hidden';document.addEventListener('keydown',key);
 d.querySelector('.cl').onclick=close;d.addEventListener('click',function(e){if(e.target===d)close()});
 if(o.main&&!o.main.go&&o.main.fn)d.querySelector('#irsm').onclick=function(){close();o.main.fn()};
 d.addEventListener('click',function(e){var b=e.target.closest('.sn');if(!b)return;[].forEach.call(d.querySelectorAll('.sn'),function(z){z.classList.toggle('on',z===b)});var s=S[+b.dataset.i],x='<div class="ky" style="margin-top:8px">ĐIỂM SAO ĐANG SOI</div><b style="color:#fff;font-size:15px">'+esc(s.n)+'</b>'+(s.d?'<p>'+esc(s.d)+'</p>':'')+(s.go?'<a class="bt" href="'+esc(s.go)+'">Mở →</a>':'')+(s.kk?'<a class="bt" href="index.html#'+esc(s.kk)+'">Mở thẻ '+esc(s.kk)+' →</a>':'');
  d.querySelector('#irsd').innerHTML=x});
 var f=d.querySelector('.sn');if(f)f.click();else{}return d}
window.PL={orbInner:orbInner,iris:iris,close:close,esc:esc};
})();
