/* tim_nang_cap.js — NHÁP nâng cấp Tìm kiếm Level 1 (03/12/2026). Không đổi dữ liệu.
   Gõ nhiều ý, cách nhau bằng DẤU PHẨY hoặc khoảng trắng:  phi 8, ren trong, khí nén   → lọc AND theo từng ý.
   Hiểu đồng nghĩa: phi/fi/Ø = đường kính · ren trong = ren nữ/ren cái/female · ren ngoài = ren đực/male · khí nén = pneumatic · "trong" đứng một mình = ren trong.
   Không có món nào đủ ý → hiện món khớp N-1 ý và nói rõ thiếu ý nào (không trả kết quả sai lặng lẽ).
   Dùng trong index_tim_nhap.html (bản nháp song song); không sửa index.html thật. */
(function(){
function fold(s){return String(s||'').toLowerCase().replace(/["“”„]/g,' ').replace(/[øⒸ⌀φ]/g,'phi').normalize('NFD').replace(/[̀-ͯ]/g,'').replace(/đ/g,'d')}
function esc(s){return String(s==null?'':s).replace(/[&<>"]/g,function(c){return{'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]})}
function num(n){return String(n).replace(',','.')}
function reNum(n){var x=String(n).replace(/[.]/g,'[.,]');return x}
/* ---- tạo "ý" (concept) ---- */
function C(label,test){return{label:label,test:test}}
function words(alts){return function(h){return alts.some(function(a){return new RegExp('(^|[^a-z0-9])'+a+'(?![a-z0-9])').test(h)})}}
var CON={
 rtrong:C('ren trong',words(['ren trong','ren nu','ren cai','female'])),
 rngoai:C('ren ngoài',words(['ren ngoai','ren duc','male'])),
 rlung:C('ren lưng',words(['ren lung'])),
 te:C('T (tê)',words(['t','te','tee','t-connector'])),
 cutc:C('co / cút',words(['co','cut','l','elbow'])),
 khinen:C('khí nén',function(h){return /khi nen|pneumatic/.test(h)}),
 noi:C('nối',words(['noi','dau noi']))
};
function size(n){var s=reNum(n);var re=new RegExp('(?:^|[^a-z0-9])(?:ø|⌀|phi|fi|d|q[a-z]*-?|-)\\s?'+s+'(?![0-9])|(?:^|[^0-9.,])'+s+'\\s?mm');return C('Ø'+num(n),function(h){return re.test(h)})}
function bare(n){var re=new RegExp('(?:^|[^0-9.,])'+reNum(n)+'(?![0-9])');return C(num(n),function(h){return re.test(h)})}
function sub(w){return C(w,function(h){return h.indexOf(w)>=0})}
/* ---- tách câu tìm thành các ý ---- */
function parse(raw){
 var groups=fold(raw).split(/[,;|]+/).map(function(x){return x.trim()}).filter(Boolean),out=[];
 groups.forEach(function(g){
  var re=/(?:phi|fi|ø|⌀)\s?(\d+(?:[.,]\d+)?)|ren\s?(trong|nu|cai)|ren\s?(ngoai|duc)|ren\s?lung|khi\s?nen|dau\s?noi|\btrong\b|\bngoai\b|\bnoi\b|(\d+(?:[.,]\d+)?)|([a-z0-9\-\/\.ø]+)/g,m;
  while((m=re.exec(g))){var t=m[0];
   if(m[1]) out.push(size(m[1]));
   else if(m[2]||t==='trong') out.push(CON.rtrong);
   else if(m[3]||t==='ngoai') out.push(CON.rngoai);
   else if(/^ren\s?lung/.test(t)) out.push(CON.rlung);
   else if(/^khi\s?nen/.test(t)||t==='kn'||t==='k.nen') out.push(CON.khinen);
   else if(t==='t'||t==='te'||t==='tee') out.push(CON.te);
   else if(/^dau\s?noi/.test(t)||t==='noi') out.push(CON.noi);
   else if(m[4]) out.push(bare(m[4]));
   else if(t.length>0) out.push(sub(t));
  }});
 var seen={};return out.filter(function(c){if(seen[c.label])return false;seen[c.label]=1;return true});
}
var HC=typeof WeakMap!=='undefined'?new WeakMap():null;
function H(r){if(HC){var c=HC.get(r);if(c!==undefined)return c}var v=(window.hay?hay(r):fold([r.kk,r.vt,r.ten,r.sku,r.model,r.hang,r.gc].join(' ')))+' '+fold([r.kt,r.nsx,r.hsd,r.dvt,r.loai].join(' '));if(HC)HC.set(r,v);return v}
var last={mode:'none',all:[],cons:[],need:0};
/* ---- lọc ---- */
var PL='';
function plOf(r){return (window.KHO_PL&&KHO_PL[r.kk]||[])[0]||''}
var VOC=null;
function vocab(){if(VOC)return VOC;var m={};(window.DATA||[]).forEach(function(r){H(r).split(/[^a-z0-9]+/).forEach(function(w){if(w.length>=4&&!/^\d+$/.test(w))m[w]=(m[w]||0)+1})});return VOC=Object.keys(m).sort(function(a,b){return m[b]-m[a]})}
function lev1(a,b){if(Math.abs(a.length-b.length)>1)return false;var i=0,j=0,d=0;while(i<a.length&&j<b.length){if(a[i]===b[j]){i++;j++;continue}if(++d>1)return false;if(a.length>b.length)i++;else if(a.length<b.length)j++;else{i++;j++}}return d+(a.length-i)+(b.length-j)<=1}
function suggest(t){var V=vocab(),ch=false,out=fold(t).split(/\s+/).filter(Boolean).map(function(w){if(w.length<4||/\d/.test(w)||vocab().indexOf(w)>=0)return w;for(var i=0;i<V.length;i++){if(lev1(w,V[i])){ch=true;return V[i]}}return w});return ch?out.join(' '):''}
function filter(t){
 var cons=parse(t);last={mode:'none',all:[],cons:cons,need:cons.length,raw:t};
 var base=PL?(window.DATA||[]).filter(function(r){return plOf(r)===PL}):(window.DATA||[]);
 if(!cons.length){if(PL){last.mode='exact';last.all=base;return base}return []}
 var rows=base.map(function(r){var h=H(r),hit=cons.filter(function(c){return c.test(h)});return{r:r,hit:hit.length,miss:cons.filter(function(c){return hit.indexOf(c)<0}).map(function(c){return c.label})}});
 var full=rows.filter(function(x){return x.hit===cons.length});
 if(full.length){full.forEach(function(x){var tn=fold(x.r.ten);x.nm=cons.filter(function(c){return c.test(tn)}).length});full.sort(function(a,b){return b.nm-a.nm});last.mode='exact';last.all=full.map(function(x){return x.r});return last.all}
 if(cons.length>=2){var need=cons.length<=2?cons.length-1:Math.ceil(cons.length/2);var part=rows.filter(function(x){return x.hit>=need&&x.hit>0}).sort(function(a,b){return b.hit-a.hit});
  if(part.length){last.mode='partial';last.minHit=part[part.length>12?11:part.length-1].hit;last.miss={};part.forEach(function(x){last.miss[x.r.kk]=x.miss});last.all=part.slice(0,12).map(function(x){return x.r});return last.all}}
 last.sugg=suggest(t);
 return [];
}
/* ---- gợi ý thu hẹp (chip) ---- */
var FAC=[['ren trong',CON.rtrong],['ren ngoài',CON.rngoai],['ren lưng',CON.rlung],['khí nén',CON.khinen],['Festo',C('festo',function(h){return h.indexOf('festo')>=0})],['AirTAC',C('airtac',function(h){return h.indexOf('airtac')>=0})],['2 đầu',C('2 dau',function(h){return h.indexOf('2 dau')>=0})],['chữ T',C('t',function(h){return /(^|[^a-z0-9])t khi nen|chu t|\bqst/.test(h)})]];
function facets(all,t){var q=fold(t),res=[];if(all.length<2)return res;
 FAC.forEach(function(f){if(q.indexOf(fold(f[0]))>=0)return;var n=all.filter(function(r){return f[1].test(H(r))}).length;if(n>0&&n<all.length)res.push({k:f[0],n:n})});return res}
/* ---- khung hiện trên đầu kết quả ---- */
function banner(all,t){
 if(!last||last.raw!==t)return '';if(!last.cons.length)return '<div class="sub" style="padding:6px 2px">Nhóm phòng ban: <b>'+esc(PL)+'</b> · '+all.length+' món</div>';var h='',n=all.length,cons=last.cons.map(function(c){return c.label}).join(' · ');
 var st='border-radius:12px;padding:10px 12px;margin:0 0 12px;border:1.5px solid';
 if(last.mode==='partial'){
  h+='<div style="'+st+' #b54708;background:rgba(247,144,9,.12)"><b>⚠ Không có món nào đủ cả '+last.need+' ý: '+esc(cons)+'.</b><br><span style="font-size:14px">Dưới đây là món khớp từ '+(last.minHit||(last.need-1))+'/'+last.need+' ý trở lên (kèm ý còn thiếu). Có thể món bạn cần <b>chưa được kiểm kê</b>.</span></div>';}
 else if(last.mode==='exact'&&n<=4){
  h+='<div style="'+st+' #1f8c46;background:rgba(31,140,70,.10)"><b>✅ '+n+' món khớp đủ: '+esc(cons)+'</b> · dò theo <b>số huy hiệu</b>:';
  all.forEach(function(r){h+='<div style="display:flex;gap:10px;align-items:center;margin:8px 0;flex-wrap:wrap"><span style="min-width:48px;text-align:center;background:#1d4ed8;color:#fff;border-radius:12px;padding:4px 8px;font:800 22px system-ui">#'+esc(r.hh||'?')+'</span><span style="flex:1 1 180px"><b style="font-size:16px">'+esc(r.ten)+'</b><br><span style="font-size:13px;opacity:.8">'+esc(r.kk)+' · ô '+esc(r.vt)+' · SL '+esc(r.sl)+' '+esc(r.dvt)+'</span></span><a style="border:1.5px solid #1d4ed8;border-radius:999px;padding:4px 12px;text-decoration:none;color:inherit;font-weight:700;white-space:nowrap" href="spaceship_mode.html#to='+encodeURIComponent(r.vt)+'" target="_blank" rel="noopener">🚀 chỉ đường</a><a style="border:1.5px solid #ffd24a;border-radius:999px;padding:4px 12px;text-decoration:none;color:inherit;font-weight:700;white-space:nowrap" href="#'+esc(r.kk)+'">📇 Thẻ vật tư</a></div>'});
  h+='</div>';}
 else if(last.mode==='exact'&&n>=6){
  h+='<div style="'+st+' #1d4ed8;background:rgba(29,78,216,.08)"><b>🦉 Có '+n+' món, hơi nhiều để dò bằng mắt.</b><br><span style="font-size:14px">Thêm ý ở các nút bên dưới, hoặc hỏi <b>Cú Thông Thái (Level 2)</b> để lọc theo ren, kích thước, màu, bề mặt.</span><br><a style="display:inline-block;margin-top:6px;border:1.5px solid #1d4ed8;border-radius:10px;padding:8px 12px;text-decoration:none;color:inherit;font-weight:700" href="tim_kiem_nhap.html?q='+encodeURIComponent(t)+'" target="_blank" rel="noopener">🦉 Chuyển sang Level 2 với từ khóa này</a></div>';}
 var fc=facets(all,t);
 if(fc.length&&last.mode==='exact'&&n>=2)h+='<div style="margin:0 0 12px;display:flex;flex-wrap:wrap;gap:6px;align-items:center"><span style="font-size:13px;opacity:.8">Thu hẹp thêm:</span>'+fc.map(function(f){return '<button type="button" data-fk="'+esc(f.k)+'" style="min-height:36px;padding:0 12px;border:1px solid #1d4ed8;border-radius:999px;background:transparent;color:inherit;font:600 14px system-ui;cursor:pointer">+ '+esc(f.k)+' ('+f.n+')</button>'}).join('')+'</div>';
 return h}
document.addEventListener('click',function(e){var b=e.target.closest&&e.target.closest('[data-fk]');if(!b)return;var q=document.getElementById('q'),f=document.getElementById('f');if(!q||!f)return;q.value=(q.value.trim()+', '+b.getAttribute('data-fk'));f.dispatchEvent(new Event('submit',{cancelable:true,bubbles:true}))});
/* ---- ô lọc "Phân loại phòng ban" (danh mục KTBT/QA) ---- */
function plUI(){
 if(!window.KHO_PL||document.getElementById('plsel'))return;var f=document.getElementById('f');if(!f)return;
 var cnt={};(window.DATA||[]).forEach(function(r){var k=plOf(r);if(k)cnt[k]=(cnt[k]||0)+1});
 var names=(window.KHO_PL_LIST||[]).filter(function(k){return cnt[k]});if(cnt['Cần xác nhận'])names.push('Cần xác nhận');
 var d=document.createElement('div');d.style.cssText='margin:8px 0';
 d.innerHTML='<select id="plsel" aria-label="Phân loại phòng ban" style="width:100%;min-height:44px;font-size:16px;padding:0 10px;border-radius:12px;border:1px solid #c9ced8"><option value="">🗂 Phân loại phòng ban: tất cả</option>'+names.map(function(k){return '<option value="'+esc(k)+'">'+(k==='Cần xác nhận'?'❓ ':'')+esc(k)+' ('+cnt[k]+')</option>'}).join('')+'</select>';
 f.parentNode.insertBefore(d,f.nextSibling);
 d.firstChild.addEventListener('change',function(){PL=this.value;if(window.render)render()});
}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',plUI);else plUI();
window.KHO_SEARCH={sugg:function(){return last.sugg||''},filter:filter,banner:banner,parse:parse,last:function(){return last},hasPL:function(){return !!PL}};
})();
