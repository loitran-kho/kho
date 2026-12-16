/* dien_ap.js — OVERLAY 16/12/2026. Tính ĐIỆN ÁP CUỘN/NGUỒN của từng vật tư lúc chạy (runtime), KHÔNG ghi vào dữ liệu/Sheet.
   Nguồn: (1) chữ ghi trong tên/model/ghi chú (AC220V, DC24V, 24VDC, DC21~26V…); (2) mã model SMC SY/VT (số sau dấu gạch: 1=AC100V, 2=AC200V, 3=AC110V, 4=AC220V, 5=DC24V, 6=DC12V).
   Không đoán: vật tư không ghi điện áp thì KHÔNG có chip (vd. van Festo MFH bán rời không kèm cuộn). Dùng cho: chip tìm kiếm ⚡ + chip trên thẻ. */
(function(){
function fold(s){return String(s||'').toLowerCase().replace(/["“”„]/g,' ').normalize('NFD').replace(/[̀-ͯ]/g,'').replace(/đ/g,'d')}
var NOM=[12,24,48,100,110,200,220,230,240,380,400,440];
var SMC={1:['ac',100],2:['ac',200],3:['ac',110],4:['ac',220],5:['dc',24],6:['dc',12]};
var CACHE=new WeakMap();
function add(o,t,v,src){var k=t+v;if(!o[k])o[k]={t:t,v:v,src:src}}
function nominals(lo,hi){var a=NOM.filter(function(n){return n>=lo&&n<=hi});return a.length?a:[lo]}
function textOf(r){return fold([r.ten,r.model,r.gc,(window.TEN_CHINH&&TEN_CHINH[r.kk]?TEN_CHINH[r.kk].vi:''),(window.TEN_DD&&TEN_DD[r.kk]?TEN_DD[r.kk].n:'')].join(' | '))}
function volts(r){var c=CACHE.get(r);if(c)return c;var o={},h=textOf(r),m,re;
 re=/(?:^|[^a-z])(ac\/dc|ac|dc)\s?[-:]?\s?(\d{2,3}(?:[.,]\d)?)(?:\s?[~\-\/]\s?(\d{2,3}(?:[.,]\d)?))?\s?v(?![a-z])/g;
 while((m=re.exec(h))){var lo=parseFloat(String(m[2]).replace(',','.')),hi=m[3]?parseFloat(String(m[3]).replace(',','.')):lo,ts=m[1]==='ac/dc'?['ac','dc']:[m[1]];
  if(lo<5||hi>1000||hi<lo)continue;nominals(lo,hi).forEach(function(n){ts.forEach(function(t){add(o,t,n,'ghi trên vật tư/phiếu')})})}
 re=/(?:^|[^0-9.,])(\d{2,3})\s?v\s?(ac|dc)(?![a-z])/g;
 while((m=re.exec(h))){var n=+m[1];if(n>=5&&n<=1000)add(o,m[2],n,'ghi trên vật tư/phiếu')}
 var md=String(r.model||'').toUpperCase().replace(/\s/g,'');
 if((m=/^(?:SY[3579]\d{3}[A-Z]?|VT3\d{2}[A-Z]?)-([1-6])/.exec(md))){var s=SMC[m[1]];if(s)add(o,s[0],s[1],'suy từ mã SMC (số sau gạch)')}
 var a=Object.keys(o).map(function(k){return o[k]}).sort(function(x,y){return (x.t<y.t?-1:x.t>y.t?1:0)||x.v-y.v});CACHE.set(r,a);return a}
function label(x){return x.t.toUpperCase()+x.v+'V'}
window.KHO_VOLT={of:volts,label:label,
 tokens:function(r){return volts(r).map(function(x){return 'volt'+x.t+x.v}).join(' ')},
 all:function(){var m={};(window.DATA||[]).forEach(function(r){volts(r).forEach(function(x){var l=label(x);m[l]=(m[l]||0)+1})});return m}};
function esc(s){return String(s==null?'':s).replace(/[&<>"]/g,function(c){return{'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]})}
window.DIEN_AP_HTML=function(r,e){var a=volts(r);if(!a.length)return '';e=e||esc;
 return '<div class="dap"><b>⚡ Điện áp:</b> '+a.map(function(x){return '<button type="button" class="dap-c" data-dap="'+label(x).toLowerCase()+'" title="'+e(x.src)+' · bấm để tìm mọi vật tư cùng điện áp">'+e(label(x))+'</button>'}).join(' ')+'<span class="dap-s">'+e(a[0].src)+(a.length>1?' · ⚠ có nhiều điện áp trong ghi chú (hộp hãng thường in chung nhiều mức, hoặc đây là thông số khác như tiếp điểm/tín hiệu): điện áp cuộn thật phải xem trên CUỘN COIL.':'')+'</span></div>'};
document.addEventListener('click',function(ev){var b=ev.target.closest&&ev.target.closest('[data-dap]');if(!b)return;var q=document.getElementById('q'),f=document.getElementById('f');if(!q||!f)return;
 q.value=b.getAttribute('data-dap');f.dispatchEvent(new Event('submit',{cancelable:true,bubbles:true}));window.scrollTo(0,0)});
(function(){try{var s=document.createElement('style');s.textContent='.dap{margin:8px 0;padding:8px 10px;border-radius:8px;font-size:13px;line-height:1.6;background:rgba(255,190,40,.13);border:1px solid rgba(255,190,40,.45)}.dap-c{font:inherit;font-weight:700;margin:0 4px 0 2px;padding:2px 10px;border-radius:999px;border:1.5px solid rgba(220,150,0,.7);background:transparent;color:inherit;cursor:pointer;min-height:32px}.dap-s{display:block;font-size:12px;opacity:.75}';document.head.appendChild(s)}catch(e){}})();
})();
