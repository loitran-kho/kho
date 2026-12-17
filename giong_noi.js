/* giong_noi.js — nút 🎤 tìm kiếm bằng giọng nói tiếng Việt (17/12/2026). Chỉ ĐỌC lời nói -> điền ô tìm kiếm.
   Nền: Antigravity (tim_kiem_giong_noi_nhap.js) + Acc1 sửa: số ghép (mười hai=12, hai mươi lăm=25, "không ba chín sáu"=0396),
   tự bấm Tìm, KHÔNG gửi gì ra ngoài code của trang (Web Speech do trình duyệt xử lý; iPhone/Chrome có thể gửi âm thanh cho dịch vụ nhận giọng của hãng trình duyệt). */
(function(){
var U={'không':0,'linh':0,'lẻ':0,'một':1,'mốt':1,'hai':2,'ba':3,'bốn':4,'tư':4,'năm':5,'lăm':5,'sáu':6,'bảy':7,'bẩy':7,'tám':8,'chín':9};
function isU(w){return Object.prototype.hasOwnProperty.call(U,w)}
function norm(raw){
 var w=String(raw||'').trim().toLowerCase().replace(/[.,;!?]+/g,' ').split(/\s+/).filter(Boolean),out=[],i=0;
 function numAt(i){ /* trả {v,n} nếu từ vị trí i là số đọc kiểu Việt 0..99 */
  var a=w[i],b=w[i+1],c=w[i+2];
  if(a==='mười'){ if(b&&isU(b)&&U[b]>0){return {v:10+U[b],n:2}} return {v:10,n:1} }
  if(isU(a)&&(b==='mươi'||b==='mười')&&U[a]>=2){ var t=U[a]*10; if(c&&isU(c)&&U[c]>0){return {v:t+U[c],n:3}} return {v:t,n:2} }
  if(isU(a)) return {v:U[a],n:1};
  return null}
 while(i<w.length){
  var r=numAt(i);
  if(r){
   /* chuỗi chữ số rời ≥3 (không ba chín sáu) -> ghép thành mã */
   var j=i,digs=[];while(j<w.length&&isU(w[j])&&!(w[j+1]==='mươi'||w[j+1]==='mười')){digs.push(U[w[j]]);j++}
   if(digs.length>=3){out.push(digs.join(''));i=j;continue}
   out.push(String(r.v));i+=r.n;continue}
  out.push(w[i]);i++}
 var s=out.join(' ');
 s=s.replace(/\bka\s*ka\b/g,'kk').replace(/\bkk\s*-?\s*(\d)/g,'KK-$1');
 s=s.replace(/(\d)\s?(?:vôn|von|volt|vol)\b/g,'$1v').replace(/\b(?:một chiều)\b/g,'dc').replace(/\b(?:xoay chiều)\b/g,'ac');
 return s.replace(/\s+/g,' ').trim()}
/* gắn nghe giọng vào (input, button, statusEl); form = form cần bấm Tìm sau khi nghe (có thể null); onResult tuỳ chọn */
function attach(o){var q=o.input,b=o.button,st=o.statusEl,f=o.form,did=o.delegateId,SR=window.SpeechRecognition||window.webkitSpeechRecognition;if(!q||!b)return null;
 function B(){return did?document.getElementById(did):b}
 function say(t){var e=did?document.getElementById('gnSt'):st;if(e){e.textContent=t;e.style.display=t?'block':'none'}}
 function on_(fn){if(did)document.addEventListener('click',function(ev){if(ev.target.closest&&ev.target.closest('#'+did))fn()});else b.addEventListener('click',fn)}
 if(!SR){on_(function(){say('Trình duyệt này chưa hỗ trợ tìm bằng giọng nói. Trên iPhone: bấm 🎤 trên bàn phím rồi nói vào ô tìm kiếm.')});return {supported:false}}
 var rec=new SR(),on=false,lab=b.textContent;rec.lang='vi-VN';rec.interimResults=false;rec.continuous=false;rec.maxAlternatives=1;
 rec.onstart=function(){on=true;got='';done=false;B().textContent='🔴';say('Đang nghe… nói ví dụ: "phi sáu ren mười", "van điện từ", "ka ka không ba chín sáu".')};
 var got='',done=false;
 function go(){ /* chạy tìm kiếm chắc chắn: bấm nút Tìm thật, dự phòng requestSubmit / dispatch submit */
  if(done)return;done=true;var n=norm(got);if(!n)return;q.value=n;try{q.dispatchEvent(new Event('input',{bubbles:true}))}catch(e){}
  say('Đã nghe: "'+got+'" → Đang tìm "'+n+'"…');
  try{q.blur()}catch(e){}
  var oEl=document.getElementById('out'),snap=oEl?oEl.innerHTML:'';
  setTimeout(function(){var sb=f&&f.querySelector('button[type=submit],input[type=submit]');
   try{if(sb)sb.click();else if(f&&f.requestSubmit)f.requestSubmit();else if(f)f.dispatchEvent(new Event('submit',{cancelable:true,bubbles:true}))}catch(e){try{f.dispatchEvent(new Event('submit',{cancelable:true,bubbles:true}))}catch(e2){}}
   try{q.blur()}catch(e){}
   if(typeof o.onResult==='function')o.onResult(n,got);
   /* nhảy THẲNG tới dòng kết quả đầu tiên (như bấm "Xem N dòng kết quả bên dưới"), thử lại vài lần vì trang vẽ kết quả hơi trễ */
   var tries=0;(function jump(){var fresh=!oEl||oEl.innerHTML!==snap||tries>=10;var r=fresh?(document.querySelector('#out a.row')||(tries>=3?document.querySelector('#out .card'):null)):null;tries++;
    if(r){try{var y=r.getBoundingClientRect().top+(window.pageYOffset||0)-70;window.scrollTo({top:Math.max(0,y),behavior:'smooth'});if(r.tagName==='A')r.classList.add('kb')}catch(e){}return}
    if(tries<24)setTimeout(jump,150);else{var o2=document.getElementById('out');if(o2&&o2.scrollIntoView)try{o2.scrollIntoView({behavior:'smooth',block:'start'})}catch(e){}}})()
  },60)}
 rec.onresult=function(ev){var t='';try{for(var k=0;k<ev.results.length;k++)t+=ev.results[k][0].transcript+' '}catch(e){}
  got=t.trim();if(got){q.value=norm(got);say('Đã nghe: "'+got+'"')}
  try{if(!ev.results[ev.results.length-1].isFinal&&ev.results.length&&rec.interimResults)return}catch(e){}
  go()};
 rec.onerror=function(ev){var c=ev&&ev.error||'';
  say(c==='not-allowed'||c==='service-not-allowed'?'Chưa cấp quyền Micro cho trang. Bật trong Cài đặt trình duyệt.':c==='no-speech'?'Chưa nghe thấy tiếng — bấm 🎤 thử lại.':'Lỗi giọng nói ('+c+') — gõ tay hoặc dùng mic bàn phím.')};
 rec.onend=function(){on=false;var x=B();if(x)x.textContent=lab;if(got&&!done)go()};
 on_(function(){if(on){try{rec.stop()}catch(e){}return}try{rec.start()}catch(e){say('Không mở được Micro — thử bấm lại.')}});
 return {supported:true,recognition:rec}}
function mount(){
 var f=document.getElementById('f'),q=document.getElementById('q');if(!f||!q||document.getElementById('gnMic'))return;
 var b=document.createElement('button');b.type='button';b.id='gnMic';b.textContent='🎤';b.setAttribute('aria-label','Tìm bằng giọng nói');b.title='Tìm bằng giọng nói';
 b.style.cssText='flex:none;min-width:44px;min-height:44px;margin-left:6px;border-radius:10px;border:1px solid #1d4ed8;background:transparent;color:inherit;font-size:20px;cursor:pointer';
 var st=document.createElement('div');st.id='gnSt';st.style.cssText='display:none;margin:4px 0;font-size:13px;opacity:.85';
 /* Đọc chính tả bằng mic bàn phím iPhone: ô tự điền chữ nhưng không bấm Tìm -> tự tìm sau ~1,2 giây khi dừng */
 var dt=null;q.addEventListener('input',function(ev){if(!(ev&&/dictation/i.test(ev.inputType||'')))return;clearTimeout(dt);dt=setTimeout(function(){var n=norm(q.value);if(n!==q.value){q.value=n}try{q.blur()}catch(e){}var sb=f.querySelector('button[type=submit]');if(sb)sb.click()},1200)});
 f.appendChild(b);f.parentNode.insertBefore(st,f.nextSibling);attach({input:q,button:b,statusEl:st,form:f,delegateId:'gnMic'})}
window.KHO_GIONG_NOI={norm:norm,attach:attach};window.KhoVoiceSearch={attach:attach,normalizeWarehouseSpeech:norm,isSupported:function(){return !!(window.SpeechRecognition||window.webkitSpeechRecognition)}};
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',mount);else mount();
setTimeout(function(){if(!document.getElementById('gnMic'))mount()},1500);
})();
