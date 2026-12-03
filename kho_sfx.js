/* kho_sfx.js — âm thanh tổng hợp bằng WebAudio (không cần file mp3). NHÁP 04/12/2026.
   KHO_SFX.whoosh() tiếng "vút" mở dãy kệ · jump() nhảy cổng · chime() hạ cánh · toggle() bật/tắt (nhớ trong localStorage 'kho_mute').
   Trình duyệt điện thoại chỉ cho phát sau khi người dùng chạm/bấm; gọi trong lúc xử lý cú bấm là được. */
(function(){
var ctx=null,mute=false;try{mute=localStorage.getItem('kho_mute')==='1'}catch(e){}
function ac(){if(mute)return null;if(!ctx){var C=window.AudioContext||window.webkitAudioContext;if(!C)return null;try{ctx=new C()}catch(e){return null}}
 if(ctx.state==='suspended'){try{ctx.resume()}catch(e){}}return ctx}
function whoosh(dur,f0,f1,vol){var c=ac();if(!c)return;dur=dur||.55;f0=f0||300;f1=f1||2600;vol=vol==null?.22:vol;
 try{var n=Math.floor(c.sampleRate*dur),b=c.createBuffer(1,n,c.sampleRate),d=b.getChannelData(0);for(var i=0;i<n;i++)d[i]=Math.random()*2-1;
  var s=c.createBufferSource();s.buffer=b;var f=c.createBiquadFilter();f.type='bandpass';f.Q.value=1.1;var t=c.currentTime;f.frequency.setValueAtTime(f0,t);f.frequency.exponentialRampToValueAtTime(f1,t+dur*.9);
  var g=c.createGain();g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(vol,t+dur*.35);g.gain.linearRampToValueAtTime(0,t+dur);
  s.connect(f);f.connect(g);g.connect(c.destination);s.start(t);s.stop(t+dur+.05)}catch(e){}}
function tone(f0,f1,dur,vol,type){var c=ac();if(!c)return;try{var o=c.createOscillator(),g=c.createGain(),t=c.currentTime;o.type=type||'sine';o.frequency.setValueAtTime(f0,t);o.frequency.exponentialRampToValueAtTime(f1,t+dur);
 g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(vol||.12,t+.03);g.gain.exponentialRampToValueAtTime(.0005,t+dur);o.connect(g);g.connect(c.destination);o.start(t);o.stop(t+dur+.05)}catch(e){}}
window.KHO_SFX={whoosh:whoosh,jump:function(){whoosh(.9,200,4200,.3);tone(90,420,.8,.1,'sawtooth')},chime:function(){tone(660,990,.35,.1);setTimeout(function(){tone(990,1320,.4,.08)},120)},
 isMuted:function(){return mute},toggle:function(){mute=!mute;try{localStorage.setItem('kho_mute',mute?'1':'0')}catch(e){}if(!mute)whoosh(.3,400,1800,.12);return mute}};
})();
