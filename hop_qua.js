/* hop_qua.js — "Hộp quà Paradox": hiệu ứng mở hộp (hộp rung → vỡ giấy màu → thẻ vật tư bay ra, xoay 360°, lật như bài).
   DUYỆT 10/12/2026 (Lợi). Gắn vào nút "📦 Mở hộp" của index.html qua openBox(loc).
   API: HOP_QUA.open(loc,{rows:[...], img:function(r){return [url,...]}, onList:function(){...}}) → true nếu đã mở (false → index.html chạy cách cũ).
   Chỉ ĐỌC dữ liệu, không ghi gì. Tắt nhanh: thêm ?hopqua=0 vào địa chỉ trang. Âm thanh WebAudio (không cần file), nhớ tắt/bật ở localStorage 'kho_mute'.
   Mọi class có tiền tố hq- để không đụng CSS của trang. */
(function(){
if(window.HOP_QUA)return;
var CSS='.hq-ov{--hq-card:#fff;--hq-fg:#1c1b1a;--hq-mut:#6b665f;--hq-line:#ddd8d0;--hq-bg:#f3f1ee;--hq-ink:#1d2430;--hq-ink2:#fff;--hq-box:#c8553d;--hq-box2:#a8402b;--hq-rib:#f2c14e;--hq-ok:#2a7d4f;position:fixed;inset:0;z-index:99999;background:rgba(10,12,16,.64);display:flex;align-items:flex-start;justify-content:center;overflow:auto;-webkit-overflow-scrolling:touch;padding:max(12px,env(safe-area-inset-top,0px)) max(12px,env(safe-area-inset-right,0px)) max(12px,env(safe-area-inset-bottom,0px)) max(12px,env(safe-area-inset-left,0px));font:15px/1.45 system-ui,-apple-system,"Segoe UI",Roboto,sans-serif}'
+'@media (prefers-color-scheme:dark){.hq-ov:not(.hq-lt){--hq-card:#1d2026;--hq-fg:#ecebe8;--hq-mut:#a09b93;--hq-line:#323741;--hq-bg:#14161a;--hq-ink:#e7eaf0;--hq-ink2:#14161a;--hq-box:#d96a50;--hq-box2:#b8513a;--hq-ok:#4cc380}}'
+'.hq-ov *{box-sizing:border-box}.hq-ov [hidden]{display:none!important}'
+'.hq-c{width:100%;max-width:760px;margin:auto;background:var(--hq-card);color:var(--hq-fg);border-radius:16px;padding:14px;position:relative;overflow:hidden;box-shadow:0 12px 40px rgba(0,0,0,.35)}'
+'.hq-hd{display:flex;justify-content:space-between;align-items:center;gap:10px}.hq-code{font-size:22px;font-weight:800}.hq-sub{color:var(--hq-mut);font-size:13px}'
+'.hq-btn{font:inherit;font-weight:600;border:1px solid var(--hq-line);background:var(--hq-card);color:var(--hq-fg);border-radius:9px;padding:8px 12px;cursor:pointer}'
+'.hq-btn.hq-pri{background:var(--hq-ink);color:var(--hq-ink2);border-color:transparent}.hq-btn:focus-visible,.hq-tile:focus-visible{outline:3px solid var(--hq-rib);outline-offset:2px}.hq-btn[disabled]{opacity:.5;cursor:default}'
+'.hq-tools{display:flex;gap:6px;flex:none}'
+'.hq-stage{position:relative;height:190px;display:flex;align-items:center;justify-content:center;margin-top:6px;transition:height .5s ease,margin .5s ease}.hq-stage.hq-done{height:0;margin-top:0}.hq-stage.hq-done .hq-gift{opacity:0;transform:scale(.5)}'
+'.hq-stage canvas{position:absolute;inset:0;width:100%;height:100%;pointer-events:none;z-index:5}'
+'.hq-gift{position:relative;width:128px;height:128px;transition:opacity .5s,transform .5s}.hq-gift .b{position:absolute;left:8px;right:8px;bottom:0;height:84px;background:linear-gradient(var(--hq-box),var(--hq-box2));border-radius:6px}'
+'.hq-gift .rv{position:absolute;left:50%;width:18px;margin-left:-9px;background:var(--hq-rib);top:44px;bottom:0}'
+'.hq-gift .lid{position:absolute;left:0;right:0;top:26px;height:30px;background:linear-gradient(var(--hq-box),var(--hq-box2));border-radius:6px;transition:transform .6s cubic-bezier(.2,.9,.3,1.2),opacity .6s;box-shadow:0 3px 0 rgba(0,0,0,.18)}'
+'.hq-gift .lid:before{content:"";position:absolute;left:50%;width:18px;margin-left:-9px;top:0;bottom:0;background:var(--hq-rib)}'
+'.hq-gift .bow{position:absolute;left:50%;top:6px;width:44px;height:26px;margin-left:-22px;transition:transform .6s cubic-bezier(.2,.9,.3,1.2),opacity .6s}'
+'.hq-gift .bow i{position:absolute;top:0;width:20px;height:20px;border:5px solid var(--hq-rib);border-radius:50% 50% 50% 0}.hq-gift .bow i:first-child{left:0;transform:rotate(-20deg)}.hq-gift .bow i:last-child{right:0;transform:scaleX(-1) rotate(-20deg)}'
+'.hq-gift.hq-shake{animation:hqshk .5s linear}@keyframes hqshk{0%,100%{transform:translateX(0) rotate(0)}10%{transform:translateX(-4px) rotate(-3deg)}25%{transform:translateX(5px) rotate(3deg)}40%{transform:translateX(-5px) rotate(-4deg)}55%{transform:translateX(5px) rotate(4deg)}70%{transform:translateX(-3px) rotate(-2deg)}85%{transform:translateX(3px) rotate(2deg)}}'
+'.hq-gift.hq-open .lid{transform:translate(46px,-90px) rotate(32deg);opacity:0}.hq-gift.hq-open .bow{transform:translate(-40px,-80px) rotate(-40deg);opacity:0}.hq-gift.hq-open{opacity:.28;transform:scale(.86)}'
+'.hq-grid{display:grid;gap:10px;margin-top:8px;grid-template-columns:repeat(3,minmax(0,1fr));perspective:1200px}.hq-grid.hq-c4{grid-template-columns:repeat(4,minmax(0,1fr));gap:8px}'
+'.hq-tile{position:relative;aspect-ratio:3/4.1;visibility:hidden;cursor:pointer;min-width:0;border:0;background:none;padding:0;font:inherit;color:inherit;text-align:left}'
+'.hq-tile .in{position:absolute;inset:0;-webkit-transform-style:preserve-3d;transform-style:preserve-3d;transition:transform .65s cubic-bezier(.3,.8,.3,1);transform:rotateY(180deg)}.hq-tile.hq-up .in{transform:rotateY(0)}'
+'.hq-f{position:absolute;inset:0;backface-visibility:hidden;-webkit-backface-visibility:hidden;border-radius:11px;overflow:hidden;border:1px solid var(--hq-line)}'
+'.hq-bk{transform:rotateY(180deg);background:linear-gradient(135deg,var(--hq-box),var(--hq-box2));display:flex;align-items:center;justify-content:center;color:var(--hq-rib);font-size:28px;font-weight:800}'
+'.hq-fr{background:var(--hq-card);display:flex;flex-direction:column}.hq-ph{flex:1;min-height:0;background:var(--hq-bg);display:flex;align-items:center;justify-content:center;overflow:hidden}'
+'.hq-ph img{width:100%;height:100%;object-fit:cover;display:block}.hq-ph span{font-size:11px;color:var(--hq-mut);padding:4px;text-align:center}'
+'.hq-tx{padding:6px 7px 7px;display:flex;flex-direction:column;gap:2px}.hq-nm{font-size:12px;font-weight:700;line-height:1.2;display:-webkit-box;-webkit-line-clamp:2;-webkit-box-orient:vertical;overflow:hidden;overflow-wrap:anywhere}.hq-q{font-size:12px;color:var(--hq-ok);font-weight:700}'
+'.hq-det{display:none;position:absolute;inset:0;background:var(--hq-card);padding:6px 6px 74px;font-size:10.5px;line-height:1.3;overflow:hidden;z-index:2}.hq-tile.hq-sh .hq-det{display:block}.hq-go{display:flex;flex-direction:column;gap:4px;position:absolute;left:5px;right:5px;bottom:5px}.hq-gb{display:block;text-align:center;padding:7px 2px;border-radius:8px;background:#F2A000;color:#1a1200;font-weight:700;font-size:11px;cursor:pointer}.hq-gb:active{transform:scale(.97)}.hq-tip{text-align:center;font-size:12.5px;font-weight:600;margin-top:10px;color:#F2A000}.hq-btn.hq-pri{background:#F2A000;color:#1a1200;font-weight:800}.hq-shk{animation:hqsc .45s linear}@keyframes hqsc{0%,100%{transform:translate(0,0)}12%{transform:translate(-7px,3px)}25%{transform:translate(6px,-4px)}38%{transform:translate(-5px,-3px)}52%{transform:translate(5px,4px)}68%{transform:translate(-3px,2px)}84%{transform:translate(2px,-1px)}}.hq-pri{animation:hqpulse 1.4s ease-in-out infinite;box-shadow:0 0 0 0 rgba(242,160,0,.7);font-size:15px;padding:12px 18px}@keyframes hqpulse{70%{box-shadow:0 0 0 14px rgba(242,160,0,0)}100%{box-shadow:0 0 0 0 rgba(242,160,0,0)}}.hq-det b{display:block;font-size:12px;margin-bottom:3px}'
+'.hq-pg,.hq-act{display:flex;gap:8px;justify-content:center;align-items:center;flex-wrap:wrap;margin-top:12px}.hq-hint{position:absolute;bottom:2px;left:0;right:0;text-align:center;font-size:12px;color:var(--hq-mut)}'
+'@media (max-width:420px){.hq-code{font-size:19px}.hq-nm,.hq-q{font-size:11px}.hq-tx{padding:5px}}'
+'@media (prefers-reduced-motion:reduce){.hq-gift.hq-shake{animation:none}.hq-tile .in,.hq-gift,.hq-gift .lid,.hq-gift .bow,.hq-stage{transition:none}.hq-tile .in{transition:transform .5s ease}}';
var RM=window.matchMedia&&matchMedia('(prefers-reduced-motion: reduce)').matches;
var AC=null,mute=false;try{mute=localStorage.getItem('kho_mute')==='1'}catch(e){}
function ac(){if(mute)return null;if(!AC){var C=window.AudioContext||window.webkitAudioContext;if(!C)return null;try{AC=new C()}catch(e){return null}}if(AC.state==='suspended'){try{AC.resume()}catch(e){}}return AC}
function bup(){var c=ac();if(!c)return;try{var t=c.currentTime,o=c.createOscillator(),g=c.createGain();o.type='sine';o.frequency.setValueAtTime(240,t);o.frequency.exponentialRampToValueAtTime(52,t+.2);g.gain.setValueAtTime(.0001,t);g.gain.exponentialRampToValueAtTime(1,t+.012);g.gain.exponentialRampToValueAtTime(.0001,t+.28);o.connect(g);g.connect(c.destination);o.start(t);o.stop(t+.32);
 var n=Math.floor(c.sampleRate*.12),b=c.createBuffer(1,n,c.sampleRate),d=b.getChannelData(0);for(var i=0;i<n;i++)d[i]=(Math.random()*2-1)*(1-i/n);var s=c.createBufferSource(),f=c.createBiquadFilter(),g2=c.createGain();f.type='lowpass';f.frequency.value=900;g2.gain.value=.35;s.buffer=b;s.connect(f);f.connect(g2);g2.connect(c.destination);s.start(t)}catch(e){}}
var NOTES=[1047,1175,1319,1568,1760,1568,1319,1175];
function ting(i){var c=ac();if(!c)return;try{var t=c.currentTime,fr=NOTES[i%NOTES.length];[1,2].forEach(function(m,k){var o=c.createOscillator(),g=c.createGain();o.type='sine';o.frequency.value=fr*m;g.gain.setValueAtTime(.0001,t);g.gain.exponentialRampToValueAtTime(k?.05:.16,t+.008);g.gain.exponentialRampToValueAtTime(.0001,t+.38);o.connect(g);g.connect(c.destination);o.start(t);o.stop(t+.42)})}catch(e){}}
function esc(s){return String(s==null?'':s).replace(/[&<>"]/g,function(c){return{'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]})}
function wireImg(img,list){var i=0;img.onerror=function(){i++;if(i<list.length){img.src=list[i]}else{var s=document.createElement('span');s.textContent='Chưa có ảnh';if(img.parentNode)img.parentNode.replaceChild(s,img)}};img.src=list[0]}
var cssOn=false;
function open(loc,o){
  o=o||{};var items=(o.rows||[]).slice();
  if(!items.length||!document.body||/[?&]hopqua=0\b/.test(location.search))return false;
  if(document.getElementById('hq-ov'))return true;
  if(!cssOn){var st=document.createElement('style');st.textContent=CSS;document.head.appendChild(st);cssOn=true}
  var prevFocus=document.activeElement,prevOv=document.body.style.overflow;
  var ov=document.createElement('div');ov.id='hq-ov';ov.className='hq-ov';ov.setAttribute('role','dialog');ov.setAttribute('aria-modal','true');ov.setAttribute('aria-label','Mở hộp '+loc);
  ov.innerHTML='<div class="hq-c"><div class="hq-hd"><div><div class="hq-code">'+esc(loc)+'</div><div class="hq-sub">'+items.length+' vật tư trong hộp</div></div><div class="hq-tools"><button class="hq-btn" type="button" data-a="snd" aria-label="Bật tắt âm thanh"></button><button class="hq-btn" type="button" data-a="x" aria-label="Đóng">✕</button></div></div>'
   +'<div class="hq-stage"><div class="hq-gift" aria-hidden="true"><div class="b"></div><div class="rv"></div><div class="lid"></div><div class="bow"><i></i><i></i></div></div><canvas></canvas></div>'
   +'<div class="hq-grid" aria-live="polite"></div>'
   +'<div class="hq-pg" hidden><button class="hq-btn" type="button" data-a="prev">‹ Trước</button><span class="hq-pl"></span><button class="hq-btn" type="button" data-a="next">Sau ›</button></div>'
   +'<div class="hq-act" hidden><div class="hq-tip" style="flex-basis:100%">👆 Chạm vào thẻ để lật xem · có nút mở thẻ vật tư &amp; bay tới kho không gian</div>'+(o.onList?'<button class="hq-btn hq-pri" type="button" data-a="list">Xem danh sách chi tiết</button>':'')+'<button class="hq-btn" type="button" data-a="space">🚀 Kho không gian</button>'+'<button class="hq-btn" type="button" data-a="again">🎁 Mở lại</button></div></div>';
  document.body.appendChild(ov);document.body.style.overflow='hidden';
  var q=function(s){return ov.querySelector(s)},grid=q('.hq-grid'),stage=q('.hq-stage'),gift=q('.hq-gift'),cv=q('canvas'),pgEl=q('.hq-pg'),actEl=q('.hq-act');
  var page=0,busy=false,timers=[];
  function later(f,ms){var t=setTimeout(f,ms);timers.push(t);return t}
  function clearT(){timers.forEach(clearTimeout);timers=[]}
  function paintSnd(){q('[data-a=snd]').textContent=mute?'🔇':'🔊'}paintSnd();
  function perPage(){return items.length>9?16:9}
  function build(){
    var pp=perPage(),sl=items.slice(page*pp,page*pp+pp);
    grid.className='hq-grid'+(items.length>9?' hq-c4':'');grid.innerHTML='';
    sl.forEach(function(r){
      var b=document.createElement('button');b.type='button';b.className='hq-tile';b.setAttribute('aria-label',r.kk+' '+(r.ten||''));
      var sd=r.sl?esc(r.sl)+' '+esc((r.dvt||'').toLowerCase()):'';
      b.innerHTML='<div class="in"><div class="hq-f hq-bk">?</div><div class="hq-f hq-fr"><div class="hq-ph"><img alt=""></div><div class="hq-tx"><span class="hq-nm">'+esc((window.KHO_TEN_MAIN?KHO_TEN_MAIN(r).vi:'')||r.ten||r.model||r.kk)+'</span><span class="hq-q">'+sd+'</span></div>'
       +'<div class="hq-det"><b>'+esc(r.kk)+'</b>'+(r.hang?esc(r.hang)+(r.model?' · '+esc(r.model):'')+'<br>':'')+(r.hsd?'HSD: '+esc(r.hsd)+'<br>':'')+'Vị trí: '+esc(r.vt)+'<span class="hq-go"><span class="hq-gb" data-go="card" data-kk="'+esc(r.kk)+'">🔗 Mở thẻ vật tư</span><span class="hq-gb" data-go="3d">🚀 Kho không gian</span></span></div></div></div>';
      var im=b.querySelector('img'),cs=(o.img&&o.img(r))||[];if(cs.length)wireImg(im,cs);else{var s=document.createElement('span');s.textContent='Chưa có ảnh';im.parentNode.replaceChild(s,im)}
      b.onclick=function(e){if(!b.classList.contains('hq-up'))return;var g=e.target.closest&&e.target.closest('[data-go]');
        if(g){e.stopPropagation();var kind=g.getAttribute('data-go');
          if(kind==='card'){close();location.hash=g.getAttribute('data-kk')}
          else{window.open('spaceship_mode.html#to='+loc,'_blank')}return}
        b.classList.toggle('hq-sh')};
      grid.appendChild(b)});
    var np=Math.ceil(items.length/pp);pgEl.hidden=!(np>1);q('.hq-pl').textContent='Trang '+(page+1)+'/'+np;q('[data-a=prev]').disabled=page===0;q('[data-a=next]').disabled=page>=np-1;
  }
  function burst(){
    if(RM||!cv.getContext)return;
    var dpr=Math.min(window.devicePixelRatio||1,2),w=stage.clientWidth,h=stage.clientHeight;if(!w||!h)return;cv.width=w*dpr;cv.height=h*dpr;
    var x=cv.getContext('2d');x.scale(dpr,dpr);var cols=['#c8553d','#f2c14e','#2a7d4f','#3b82c4','#d96aa0','#8e6bd1'],P=[],i;
    for(i=0;i<90;i++){var a=Math.random()*Math.PI*2,v=2+Math.random()*6.5;P.push({x:w/2,y:h/2+10,vx:Math.cos(a)*v,vy:Math.sin(a)*v-3,r:Math.random()*6,vr:(Math.random()-.5)*.4,s:5+Math.random()*7,c:cols[i%cols.length]})}
    var t0=null;function fr(ts){if(!document.getElementById('hq-ov'))return;if(t0==null)t0=ts;var e=ts-t0;x.clearRect(0,0,w,h);
      P.forEach(function(p){p.vy+=.22;p.vx*=.99;p.x+=p.vx;p.y+=p.vy;p.r+=p.vr;x.save();x.translate(p.x,p.y);x.rotate(p.r);x.globalAlpha=Math.max(0,1-e/1700);x.fillStyle=p.c;x.fillRect(-p.s/2,-p.s/4,p.s,p.s/2);x.restore()});
      if(e<1700)requestAnimationFrame(fr);else x.clearRect(0,0,w,h)}
    requestAnimationFrame(fr)}
  function fly(t,anim){
    t.style.visibility='visible';if(!anim||!t.animate)return;
    var g=gift.getBoundingClientRect(),r=t.getBoundingClientRect();
    var dx=(g.left+g.width/2)-(r.left+r.width/2),dy=(g.top+g.height/2)-(r.top+r.height/2);
    t.animate([{transform:'translate('+dx+'px,'+dy+'px) scale(.15) rotate(0deg)',opacity:0,offset:0},{opacity:1,offset:.18},{transform:'translate(0,0) scale(1) rotate(360deg)',opacity:1,offset:1}],{duration:900,easing:'cubic-bezier(.2,.8,.25,1)',fill:'backwards'})}
  function deal(anim){
    var full=anim===true,ts=[].slice.call(grid.children),step=anim?90:0,gap=anim?150:0;
    ts.forEach(function(t,i){later(function(){fly(t,full);ting(i)},gap+i*step)});
    var land=gap+ts.length*step+(full?950:0);
    ts.forEach(function(t,i){later(function(){t.classList.add('hq-up')},land+(anim?i*70:0))});
    later(function(){stage.classList.add('hq-done')},land+ts.length*(anim?70:0)+300);
    later(function(){busy=false;actEl.hidden=false;var a=q('[data-a=again]');if(a)a.disabled=false},land+500)}
  function start(){
    busy=true;clearT();page=0;stage.classList.remove('hq-done');gift.className='hq-gift';grid.innerHTML='';pgEl.hidden=true;actEl.hidden=true;
    var ag=q('[data-a=again]');if(ag)ag.disabled=true;ac();
    if(RM){gift.classList.add('hq-open');build();bup();deal('soft');return}
    gift.classList.add('hq-shake');
    later(function(){gift.classList.remove('hq-shake');gift.classList.add('hq-open');bup();burst();shk();build();deal(true);actEl.hidden=false},520)}
  function go(d){var np=Math.ceil(items.length/perPage()),n=page+d;if(n<0||n>=np||busy)return;page=n;clearT();busy=true;build();deal(RM?'soft':true)}
  function shk(){if(window.matchMedia&&matchMedia('(prefers-reduced-motion:reduce)').matches)return;var c=ov.firstChild;if(!c)return;c.classList.remove('hq-shk');void c.offsetWidth;c.classList.add('hq-shk');later(function(){c.classList.remove('hq-shk')},450)}
  function close(){clearT();document.removeEventListener('keydown',onKey,true);if(ov.parentNode)ov.parentNode.removeChild(ov);document.body.style.overflow=prevOv;try{if(prevFocus&&prevFocus.focus)prevFocus.focus()}catch(e){}}
  function onKey(e){if(e.key==='Escape'){e.stopPropagation();close()}}
  document.addEventListener('keydown',onKey,true);
  ov.addEventListener('click',function(e){
    if(e.target===ov){close();return}
    var b=e.target.closest&&e.target.closest('[data-a]');if(!b)return;var a=b.getAttribute('data-a');
    if(a==='x')close();
    else if(a==='snd'){mute=!mute;try{localStorage.setItem('kho_mute',mute?'1':'0')}catch(er){}paintSnd()}
    else if(a==='prev')go(-1);else if(a==='next')go(1);
    else if(a==='again'&&!busy)start();
    else if(a==='space'){window.open('spaceship_mode.html#to='+loc,'_blank')}
    else if(a==='list'){close();if(o.onList)o.onList()}});
  var cb=q('[data-a=x]');if(cb)cb.focus();
  start();return true}
window.HOP_QUA={open:open};
})();
