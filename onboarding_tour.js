/* onboarding_tour.js — NHÁP "Cầm tay chỉ việc" (Coach Marks / Spotlight Onboarding) cho trang tra cứu index.html.
   Cách dùng thử: mở  index.html?tour=1  (hoặc gọi KHO_TOUR.start(true) trong Console).
   Mặc định KHÔNG tự chạy (AUTO=false). Muốn tự chạy lần đầu: đặt  window.KHO_TOUR_AUTO=true  trước khi nạp file này.
   Lưu "đã xem" trong localStorage 'kho_tour_done' (nếu trình duyệt chặn thì chỉ không nhớ, không lỗi). Không đổi dữ liệu, không gọi mạng. Linh vật dùng biểu tượng emoji (không dùng nhân vật có bản quyền). */
(function(){
var KEY='kho_tour_done',AUTO=!!window.KHO_TOUR_AUTO;
var STEPS=[
 {sel:'#f',who:'🐝',name:'Ong Tìm Đồ',t:'Bước 1 · Tìm vật tư',m:'Gõ <b>mã KK</b>, <b>vị trí</b> hoặc <b>tên vật tư</b> vào ô này rồi bấm Tìm.'},
 {sel:'.plan',who:'⚡',name:'Tia Chớp',t:'Bước 2 · Mặt bằng kho',m:'Đây là bản đồ kho. Ô <b>tô cam</b> là nơi có món bạn tìm. Chạm vào ô để xem vật tư bên trong.'},
 {sel:'a.hlink',who:'🚀',name:'Phi thuyền',t:'Bước 3 · Vào kho 3D',m:'Bấm để vào kho 3D. Sau khi tìm một món, bấm <b>Đường đi 3D</b> để phi thuyền bay tới đúng ô.'},
 {sel:'#faqb',who:'🦉',name:'Cú Từ Điển',t:'Bước 4 · Cẩm nang',m:'Quên cách dùng? Bấm nút <b>❗ Cẩm nang</b> ở góc dưới, các linh vật sẽ hướng dẫn lại.'}
];
function css(){if(document.getElementById('tourcss'))return;var s=document.createElement('style');s.id='tourcss';s.textContent=
 '#tourb{position:fixed;inset:0;z-index:2147483000;background:transparent}'+
 '#tours{position:fixed;z-index:2147483001;border-radius:10px;pointer-events:none;box-shadow:0 0 0 9999px rgba(0,0,0,.72),0 0 0 3px #ffd54a,0 0 18px 6px rgba(255,213,74,.7);transition:all .25s ease;animation:tourp 1.2s ease-in-out infinite}'+
 '@keyframes tourp{50%{box-shadow:0 0 0 9999px rgba(0,0,0,.72),0 0 0 5px #ffd54a,0 0 26px 10px rgba(255,213,74,.9)}}'+
 '@media(prefers-reduced-motion:reduce){#tours{animation:none;transition:none}}'+
 '#tourt{position:fixed;z-index:2147483002;width:min(320px,calc(100vw - 24px));background:#fff;color:#1c2330;border-radius:14px;padding:12px 14px;box-shadow:0 8px 30px rgba(0,0,0,.45);font:15px/1.45 system-ui,-apple-system,sans-serif}'+
 '#tourt .h{display:flex;gap:10px;align-items:center;margin-bottom:6px}#tourt .w{font-size:34px;line-height:1}#tourt b.t{font-size:16px}#tourt small{display:block;color:#667085;font-size:12px}'+
 '#tourt .m{margin:4px 0 10px}#tourt .r{display:flex;gap:8px;align-items:center}#tourt .sp{flex:1}'+
 '#tourt button{min-height:40px;padding:0 14px;border-radius:10px;border:1px solid #1d4ed8;background:#fff;color:#1d4ed8;font:600 15px system-ui;cursor:pointer}#tourt button.p{background:#1d4ed8;color:#fff}#tourt button.s{border-color:#98a2b3;color:#667085}'+
 '#tourt .dots{color:#98a2b3;font-size:12px}';
 document.head.appendChild(s)}
var i=0,list=[],on=false,els={};
function done(v){try{localStorage.setItem(KEY,v?'1':'0')}catch(e){}}
function seen(){try{return localStorage.getItem(KEY)==='1'}catch(e){return false}}
function visible(el){if(!el)return false;var r=el.getBoundingClientRect();return r.width>4&&r.height>4}
function close(mark){if(!on)return;on=false;['tourb','tours','tourt'].forEach(function(id){var e=document.getElementById(id);if(e)e.remove()});document.removeEventListener('keydown',key,true);removeEventListener('resize',place);removeEventListener('scroll',place,true);if(mark)done(true)}
function key(e){if(e.key==='Escape'){close(true)}else if(e.key==='ArrowRight'||e.key==='Enter'){e.preventDefault();go(1)}else if(e.key==='ArrowLeft'){go(-1)}}
function place(){if(!on)return;var s=list[i],el=document.querySelector(s.sel);if(!visible(el)){return}
 var r=el.getBoundingClientRect(),pad=6;
 var S=els.s;S.style.left=(r.left-pad)+'px';S.style.top=(r.top-pad)+'px';S.style.width=(r.width+pad*2)+'px';S.style.height=(r.height+pad*2)+'px';
 var T=els.t,th=T.offsetHeight,vw=innerWidth,vh=innerHeight,tw=T.offsetWidth;
 var below=r.bottom+pad+12+th<=vh,top=below?r.bottom+pad+12:Math.max(8,r.top-pad-12-th);
 var left=Math.min(Math.max(12,r.left),vw-tw-12);T.style.top=top+'px';T.style.left=left+'px'}
function show(){var s=list[i],el=document.querySelector(s.sel);
 try{el.scrollIntoView({block:'center',behavior:'auto'})}catch(e){}
 var last=i===list.length-1;
 els.t.innerHTML='<div class="h"><div class="w">'+s.who+'</div><div><b class="t">'+s.t+'</b><small>'+s.name+' nói:</small></div></div><div class="m">'+s.m+'</div><div class="r"><span class="dots">'+(i+1)+' / '+list.length+'</span><span class="sp"></span>'+(i>0?'<button type="button" id="tkb">‹ Quay lại</button>':'')+'<button type="button" class="p" id="tkn">'+(last?'Xong ✔':'Tiếp ›')+'</button></div><div class="r" style="margin-top:8px"><button type="button" class="s" id="tks" style="min-height:34px;font-size:13px">Bỏ qua hướng dẫn</button></div>';
 var b=document.getElementById('tkb'),n=document.getElementById('tkn');if(b)b.onclick=function(){go(-1)};n.onclick=function(){go(1)};document.getElementById('tks').onclick=function(){close(true)};
 setTimeout(place,40);n.focus()}
function go(d){var j=i+d;if(j<0)return;if(j>=list.length){close(true);return}i=j;show()}
function start(force){if(on)return;if(!force&&seen())return;css();
 list=STEPS.filter(function(s){return visible(document.querySelector(s.sel))});
 if(!list.length){try{console.warn('[tour] không có mục nào hiện trên trang này')}catch(e){}return}
 on=true;i=0;
 var b=document.createElement('div');b.id='tourb';b.addEventListener('click',function(e){e.stopPropagation()},true);
 var s=document.createElement('div');s.id='tours';var t=document.createElement('div');t.id='tourt';t.setAttribute('role','dialog');t.setAttribute('aria-label','Hướng dẫn sử dụng');
 document.body.appendChild(b);document.body.appendChild(s);document.body.appendChild(t);els={b:b,s:s,t:t};
 document.addEventListener('keydown',key,true);addEventListener('resize',place);addEventListener('scroll',place,true);show()}
window.KHO_TOUR={start:start,close:function(){close(false)},reset:function(){done(false)},seen:seen,steps:STEPS};
function init(){var q=/[?&]tour=1\b/.test(location.search);if(q)setTimeout(function(){start(true)},500);else if(AUTO)setTimeout(function(){start(false)},900)}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',init);else init();
})();
