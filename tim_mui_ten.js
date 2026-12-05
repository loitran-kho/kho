/* tim_mui_ten.js — mũi tên ⬇ "Xem danh sách" khi gõ tìm kiếm + phím ↓/↑ duyệt các dòng (kiểu LOL). Không đụng dữ liệu. */
(function(){
var q=document.getElementById('q'),out=document.getElementById('out');if(!q||!out)return;
var b=document.createElement('button');b.type='button';b.id='dnq';b.style.cssText='position:fixed;left:50%;transform:translateX(-50%);bottom:72px;z-index:30;display:none;border:2px solid #ffd24a;border-radius:999px;background:#1d4ed8;color:#fff;font:800 15px system-ui;padding:10px 18px;box-shadow:0 0 18px #ffd24a88;cursor:pointer;animation:dnqb 1.2s ease-in-out infinite';
var st=document.createElement('style');st.textContent='@keyframes dnqb{0%,100%{transform:translate(-50%,0)}50%{transform:translate(-50%,6px)}}#out a.row.kb{outline:3px solid #ffd24a}';document.head.appendChild(st);document.body.appendChild(b);
function rows(){return out.querySelectorAll('a.row')}
var upd=function(){var r=rows(),has=q.value.trim().length>0&&r.length>0;if(!has){b.style.display='none';return}
 var t=r[0].getBoundingClientRect();var below=t.top>innerHeight-90;b.style.display=below?'block':'none';b.innerHTML='⬇ Xem '+r.length+' dòng kết quả bên dưới'};
b.onclick=function(){var r=rows();if(r[0]){r[0].scrollIntoView({behavior:'smooth',block:'center'});r[0].classList.add('kb')}b.style.display='none'};
var cur=-1;var mark=function(i){var r=rows();if(!r.length)return;cur=Math.max(0,Math.min(r.length-1,i));r.forEach(function(x){x.classList.remove('kb')});r[cur].classList.add('kb');r[cur].scrollIntoView({block:'center',behavior:'smooth'})};
document.addEventListener('keydown',function(e){if(e.key!=='ArrowDown'&&e.key!=='ArrowUp'&&e.key!=='Enter')return;var inQ=document.activeElement===q;if(!inQ&&cur<0)return;
 if(e.key==='ArrowDown'){e.preventDefault();mark(cur+1)}else if(e.key==='ArrowUp'){e.preventDefault();if(cur<=0){cur=-1;rows().forEach(function(x){x.classList.remove('kb')});q.focus()}else mark(cur-1)}else if(e.key==='Enter'&&cur>=0&&!inQ){var r=rows()[cur];if(r)r.click()}else if(e.key==='Enter'&&inQ&&cur>=0){var r2=rows()[cur];if(r2){e.preventDefault();r2.click()}}});
q.addEventListener('input',function(){cur=-1});

/* ---- nút ▲ ▼ ↵ ảo cho iPhone/điện thoại (không có phím cứng) + đếm dòng đang chọn ---- */
var pad=document.createElement('div');pad.id='dnpad';pad.style.cssText='position:fixed;right:12px;bottom:140px;z-index:30;display:none;flex-direction:column;gap:8px;align-items:center';
function mk(t,f,bg){var x=document.createElement('button');x.type='button';x.textContent=t;x.style.cssText='width:54px;height:54px;border-radius:16px;border:2px solid #7aa7ff;background:'+(bg||'#1d4ed8')+';color:#fff;font:800 24px system-ui;box-shadow:0 0 14px #0008;touch-action:manipulation';x.onclick=function(ev){ev.preventDefault();f()};return x}
var cnt=document.createElement('div');cnt.style.cssText='font:800 13px system-ui;color:#ffe27a;background:#000a;border-radius:10px;padding:3px 8px';cnt.textContent='—';
pad.appendChild(mk('▲',function(){mark(cur<=0?0:cur-1)}));pad.appendChild(cnt);pad.appendChild(mk('▼',function(){mark(cur+1)}));pad.appendChild(mk('↵',function(){var r=rows()[Math.max(cur,0)];if(r)r.click()},'#1f8c46'));document.body.appendChild(pad);
var _mark=mark;mark=function(i){_mark(i);var r=rows();cnt.textContent=(cur+1)+'/'+r.length};
var _upd=upd;upd=function(){_upd();var r=rows();pad.style.display=(q.value.trim().length>0&&r.length>1)?'flex':'none';if(cur<0)cnt.textContent='0/'+r.length};
setInterval(upd,500);addEventListener('scroll',upd,{passive:true});addEventListener('resize',upd);
})();
