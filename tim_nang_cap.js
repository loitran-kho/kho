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
function thread(n){var re=new RegExp('(?:^|[^a-z0-9])ren\\s?(?:ngoai |trong |lung |nu |duc )?'+n+'(?![0-9])|\\d\\s?r\\s?'+n+'(?![0-9])|ren'+n+'(?![0-9])');return C('ren '+n,function(h){return re.test(h)})}
function shape(k){var key={co:'co',t:'t',y:'y',n1:'n1',n2:'n2',tl:'tl',xoay:'xoay',van:'van'}[k]||k;return C(SHAPE[key]||k,function(h){return h.indexOf('hinh'+key+' ')>=0||h.slice(-('hinh'+key).length)==='hinh'+key})}
function volt(t,n,raw){var re=new RegExp('(^| )volt'+(t||'(?:ac|dc)')+n+'(?= |$)');return C((t?t.toUpperCase():'')+n+'V',function(h){return re.test(h)})}
function elc(k,v,lab){var t=' el'+k+v.replace(/\//g,'_').replace(/,/g,'.')+' ';return C(lab,function(h){return (' '+h+' ').indexOf(t)>=0})}
function sub(w){return C(w,function(h){return h.indexOf(w)>=0})}
/* ---- tách câu tìm thành các ý ---- */
function parse(raw){
 var groups=fold(raw).replace(/chu\s?t(?![a-z0-9])/g,'hinht').replace(/chu\s?y(?![a-z0-9])/g,'hinhy').replace(/noi\s?1\s?(?:ren|dau)/g,'hinhn1').replace(/noi\s?2\s?(?:ong|dau)/g,'hinhn2').replace(/tiet\s?luu/g,'hinhtl').replace(/(^|[^a-z0-9])(?:co|cut)(?![a-z0-9])/g,'$1hinhco').replace(/noi\s?xoay/g,'hinhxoay').replace(/van\s?khoa/g,'hinhvan').split(/[,;|]+/).map(function(x){return x.trim()}).filter(Boolean),out=[];
 groups.forEach(function(g){
  g=g.replace(/(^|[^a-z0-9])(?:(ac|dc)\s?(\d{2,3})\s?v|(\d{2,3})\s?v\s?(ac|dc)|(\d{2,3})\s?v)(?![a-z0-9])/g,function(all,pre,t1,n1,n2,t2,n3){out.push(t1?volt(t1,n1):t2?volt(t2,n2):volt('',n3));return pre+' '});
  g=g.replace(/(^|[^a-z0-9])ip\s?(\d{2})(?![0-9])/g,function(all,pre,n){out.push(elc('ip',n,'IP'+n));return pre+' '})
   .replace(/(^|[^a-z0-9])(\d{2})(?:\/(\d{2}))?\s?hz(?![a-z0-9])/g,function(all,pre,a,b){out.push(elc('hz',b?a+'/'+b:a,(b?a+'/'+b:a)+'Hz'));return pre+' '})
   .replace(/(^|[^a-z0-9.,])(\d{1,4}(?:[.,]\d)?(?:\/\d{1,4})?)\s?va(?![a-z0-9])/g,function(all,pre,n){n=n.replace(',','.');out.push(elc('va',n,n+'VA'));return pre+' '})
   .replace(/(^|[^a-z0-9.,])(\d{1,3}(?:[.,]\d)?)\s?w(?![a-z0-9])/g,function(all,pre,n){n=String(parseFloat(n.replace(',','.')));out.push(elc('w',n,n+'W'));return pre+' '})
   .replace(/(^|[^a-z0-9])(\d{2,3})\s?%\s?ed(?![a-z0-9])/g,function(all,pre,n){out.push(elc('ed',n,n+'%ED'));return pre+' '})
   .replace(/(^|[^a-z0-9])(pnp|npn)(?![a-z0-9])/g,function(all,pre,n){out.push(elc('io',n,n.toUpperCase()));return pre+' '});
  var re=/(?:phi|fi|ø|⌀)\s?(\d+(?:[.,]\d+)?)|ren\s?(\d{1,2})(?![0-9\/])|hinh(?:co|t|y|n1|n2|tl|xoay|van)(?![a-z0-9])|ren\s?(trong|nu|cai)|ren\s?(ngoai|duc)|ren\s?lung|khi\s?nen|dau\s?noi|\btrong\b|\bngoai\b|\bnoi\b|(\d+(?:[.,]\d+)?)|([a-z0-9\-\/\.ø]+)/g,m;
  while((m=re.exec(g))){var t=m[0];
   if(m[1]) out.push(size(m[1]));
   else if(m[2]) out.push(thread(m[2]));
   else if(/^hinh/.test(t)) out.push(shape(t.slice(4)));
   else if(m[3]||t==='trong') out.push(CON.rtrong);
   else if(m[4]||t==='ngoai') out.push(CON.rngoai);
   else if(/^ren\s?lung/.test(t)) out.push(CON.rlung);
   else if(/^khi\s?nen/.test(t)||t==='kn'||t==='k.nen') out.push(CON.khinen);
   else if(t==='t'||t==='te'||t==='tee') out.push(CON.te);
   else if(/^dau\s?noi/.test(t)||t==='noi') out.push(CON.noi);
   else if(m[5]) out.push(bare(m[5]));
   else if(t.length>0) out.push(sub(t));
  }});
 var seen={};return out.filter(function(c){if(seen[c.label])return false;seen[c.label]=1;return true});
}

/* ===== Từ điển dịch tiếng thợ ⇄ mã hãng (CHỈ suy ra để tìm/hiển thị, không ghi vào dữ liệu) ===== */
var THREAD={'01':'10','02':'13','03':'17','04':'21'};          /* SMC -01=R1/8 … -04=R1/2 → "ren 10/13/17/21" */
var FTH={'1/8':'10','1/4':'13','3/8':'17','1/2':'21'};         /* Festo G1/8 … G1/2 */
var SHAPE={co:'Co',n1:'Nối 1 ren',n2:'Nối 2 ống',t:'Chữ T',y:'Chữ Y',tl:'Tiết lưu',xoay:'Nối xoay',van:'Van khóa'};
var RTXT={'10':'R1/8','13':'R1/4','17':'R3/8','21':'R1/2'};
function derive(r){
 var d={phi:'',ren:'',hinh:'',dich:[]},t=fold(r.ten),m=String(r.model||'').toUpperCase().trim(),x;
 if(m){
  if((x=/^KQB?2([HLTUY])(\d{2})-(\d{2}|M\d)/.exec(m))){
   d.hinh={H:'n1',L:'co',T:'t',U:'n2',Y:'y'}[x[1]];d.phi=String(+x[2]);d.ren=THREAD[x[3]]||x[3];
   var uconf=(x[1]==='U'&&/^\d{2}$/.test(x[3]));if(uconf)d.hinh='';  /* KQ2U có đuôi ren là mâu thuẫn với "U = nối 2 ống" → để chữ trong tên quyết định */
   d.dich=uconf?[[x[2],'ống Ø'+(+x[2])],[x[3],'ren '+RTXT[THREAD[x[3]]]]]:[['SMC KQ2'+x[1],'dòng đầu nối cắm nhanh, '+SHAPE[d.hinh]],[x[2],'ống Ø'+(+x[2])],[x[3],THREAD[x[3]]?'ren '+RTXT[THREAD[x[3]]]+' (thợ gọi "ren '+THREAD[x[3]]+'")':'ren '+x[3]]]}
  else if((x=/^QS([LTYSR]?)(?:LV2)?-(?:(\d\/\d)-|(M\d)-)?(\d{1,2})(?:-|$)/.exec(m))){
   d.hinh=x[1]===''?'n1':{L:'co',T:'t',Y:'y',S:'n2',R:'xoay'}[x[1]];d.phi=String(+x[4]);
   if(x[2]){d.ren=FTH[x[2]]||'';}else if(x[3])d.ren=x[3];
   if(x[1]===''&&!x[2]&&!x[3])d.hinh='n2';
   d.dich=[['Festo QS'+x[1],'đầu nối cắm nhanh, '+SHAPE[d.hinh]],[x[4],'ống Ø'+(+x[4])]].concat(x[2]?[[x[2],'ren G'+x[2]+' (thợ gọi "ren '+d.ren+'")']]:[])}
  else if((x=/^GR(?:LA)?-.*?QS-(\d{1,2})/.exec(m))||(x=/^GR-QS-(\d{1,2})/.exec(m))){d.hinh='tl';d.phi=String(+x[1])}
  else if((x=/-QS-(\d{1,2})/.exec(m))&&/^HE-/.test(m)){d.hinh='van';d.phi=String(+x[1])}
  else if((x=/^NPQE-D-R12-Q(\d{1,2})-/.exec(m))){d.hinh='n1';d.phi=String(+x[1]);d.ren='21'}
  else if((x=/^AS\d{4}F-(\d{2})/.exec(m))){d.hinh='tl';d.phi=String(+x[1])}
 }
 if(!d.phi&&(x=/phi\s?(\d{1,2})(?![0-9])/.exec(t)))d.phi=x[1];
 if(!d.ren&&(x=/ren\s?(?:ngoai |trong |lung |nu |duc )?(\d{1,2})(?![0-9])|\d\s?r\s?(\d{1,2})(?![0-9])/.exec(t)))d.ren=x[1]||x[2];
 if(!d.hinh){
  if(!/van/.test(t)&&(/(^|[^a-z])co(?![a-z])/.test(t)||/(^|[^a-z])cut(?![a-z])/.test(t)))d.hinh='co';
  else if(/khi nen/.test(t)&&/(^|[^a-z0-9])t(?![a-z0-9])/.test(t.replace(/phi\d+/,'')))d.hinh='t';
  else if(/khi nen/.test(t)&&/(^|[^a-z0-9])y(?![a-z0-9])/.test(t))d.hinh='y';
  else if(/tiet luu/.test(t))d.hinh='tl';
  else if(/xoay/.test(t))d.hinh='xoay';
  else if(/noi/.test(t)&&/2 dau|ren lung|xuyen/.test(t))d.hinh='n2';
  else if(/noi/.test(t)&&/ren (ngoai|trong)|ren\s?\d/.test(t))d.hinh='n1';
 }
 return d}
var DC=typeof WeakMap!=='undefined'?new WeakMap():null;
function D(r){if(DC){var c=DC.get(r);if(c)return c}var v=derive(r);if(DC)DC.set(r,v);return v}
function pseudo(r){var d=D(r),o='';if(d.phi)o+=' phi'+d.phi;if(d.ren)o+=' ren'+d.ren;if(d.hinh)o+=' hinh'+d.hinh;return o}
function explain(r){var d=D(r),a=[];if(d.hinh)a.push(SHAPE[d.hinh]);if(d.phi)a.push('Ø'+d.phi);if(d.ren)a.push('ren '+d.ren+(RTXT[d.ren]?' ('+RTXT[d.ren]+')':''));return a.length>=2?a.join(' · '):''}
function decode(r){var d=D(r);return d.dich.map(function(p){return p[0]+' = '+p[1]}).join(' · ')}
var HC=typeof WeakMap!=='undefined'?new WeakMap():null;
function H(r){if(HC){var c=HC.get(r);if(c!==undefined)return c}var v=(window.hay?hay(r):fold([r.kk,r.vt,r.ten,r.sku,r.model,r.hang,r.gc].join(' ')))+' '+fold([r.kt,r.nsx,r.hsd,r.dvt,r.loai].join(' '))+pseudo(r)+(window.KHO_VOLT?' '+KHO_VOLT.tokens(r):'');if(HC)HC.set(r,v);return v}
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
var FAC=[['ren trong',CON.rtrong],['ren ngoài',CON.rngoai],['ren lưng',CON.rlung],['khí nén',CON.khinen],['Festo',C('festo',function(h){return h.indexOf('festo')>=0})],['AirTAC',C('airtac',function(h){return h.indexOf('airtac')>=0})],['SMC',C('smc',function(h){return /(^|[^a-z0-9])smc(?![a-z0-9])/.test(h)})],['Pneumax',C('pneumax',function(h){return h.indexOf('pneumax')>=0})],['STNC',C('stnc',function(h){return h.indexOf('stnc')>=0})],['2 đầu',C('2 dau',function(h){return h.indexOf('2 dau')>=0})],['chữ T',C('t',function(h){return /(^|[^a-z0-9])t khi nen|chu t|\bqst/.test(h)})]];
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
  all.forEach(function(r){h+='<div style="display:flex;gap:10px;align-items:center;margin:8px 0;flex-wrap:wrap"><span style="min-width:48px;text-align:center;background:#1d4ed8;color:#fff;border-radius:12px;padding:4px 8px;font:800 22px system-ui">#'+esc(r.hh||'?')+'</span><span style="flex:1 1 180px"><b style="font-size:16px">'+esc(r.ten)+'</b><br><span style="font-size:13px;opacity:.8">'+esc(r.kk)+' · ô '+esc(r.vt)+' · SL '+esc(r.sl)+' '+esc(r.dvt)+'</span></span><a style="border:1.5px solid #1d4ed8;border-radius:999px;padding:4px 12px;text-decoration:none;color:inherit;font-weight:700;white-space:nowrap" href="spaceship_mode.html#to='+encodeURIComponent(r.vt)+'">🚀 chỉ đường</a><a style="border:1.5px solid #ffd24a;border-radius:999px;padding:4px 12px;text-decoration:none;color:inherit;font-weight:700;white-space:nowrap" href="#'+esc(r.kk)+'">📇 Thẻ vật tư</a></div>'});
  h+='</div>';}
 else if(last.mode==='exact'&&n>=6){
  h+='<div style="'+st+' #1d4ed8;background:rgba(29,78,216,.08)"><b>🦉 Có '+n+' món, hơi nhiều để dò bằng mắt.</b><br><span style="font-size:14px">Thêm ý ở các nút bên dưới, hoặc hỏi <b>Cú Thông Thái (Level 2)</b> để lọc theo ren, kích thước, màu, bề mặt.</span><br><a style="display:inline-block;margin-top:6px;border:1.5px solid #1d4ed8;border-radius:10px;padding:8px 12px;text-decoration:none;color:inherit;font-weight:700" href="tim_kiem_nhap.html?q='+encodeURIComponent(t)+'">🦉 Chuyển sang Level 2 với từ khóa này</a></div>';}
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
/* ---- hàng chip bấm nhanh: Phi / Ren / Hình ---- */
var CHG=[['Ø',[['phi 4','4'],['phi 6','6'],['phi 8','8'],['phi 10','10'],['phi 12','12'],['phi 16','16']],'phi',true],
 ['Ren',[['ren 5','5'],['ren 10','10'],['ren 13','13'],['ren 17','17'],['ren 21','21']],'ren',true],
 ['Hình',[['co','Co'],['noi 1 ren','Nối 1 ren'],['noi 2 ong','Nối 2 ống'],['chu t','Chữ T'],['chu y','Chữ Y'],['tiet luu','Tiết lưu']],'',false],
 ['🔌',[['ip65','IP65'],['ip67','IP67'],['ip54','IP54'],['50/60hz','50/60Hz'],['pnp','PNP'],['npn','NPN']],'el',false],
 ['⚡',[['dc24v','DC24V'],['ac220v','AC220V'],['ac110v','AC110V'],['dc12v','DC12V'],['ac24v','AC24V'],['dc48v','DC48V']],'volt',true]];
function chipTok(tok){return new RegExp('(^|[,\\s])'+tok.replace(/ /g,'\\s?')+'(?=$|[,\\s])','i')}
function qNorm(v){return fold(v)}
function chipsUI(){
 var f=document.getElementById('f'),q=document.getElementById('q');if(!f||!q||document.getElementById('tho-chips'))return;
 var d=document.createElement('div');d.id='tho-chips';d.style.cssText='margin:4px 0 8px;display:flex;flex-direction:column;gap:6px';
 var st=document.createElement('style');st.textContent='#tho-chips .r{display:flex;gap:6px;align-items:center;overflow-x:auto;-webkit-overflow-scrolling:touch;padding-bottom:2px}#tho-chips .r b{flex:none;font-size:12px;opacity:.7;min-width:30px}#tho-chips button{flex:none;min-height:36px;padding:0 13px;border-radius:18px;border:1px solid #1d4ed8;background:transparent;color:inherit;font:600 14px system-ui;cursor:pointer;white-space:nowrap}#tho-chips button.on{background:#1d4ed8;color:#fff}#tho-chips .clr{border-color:#999;font-weight:500}';
 document.head.appendChild(st);
 d.innerHTML=CHG.map(function(g,gi){return '<div class="r"><b>'+g[0]+'</b>'+g[1].map(function(c){return '<button type="button" data-ck="'+gi+'|'+c[0]+'">'+c[1]+'</button>'}).join('')+(gi===CHG.length-1?'<button type="button" class="clr" data-ck="clr">✕ Xoá lọc</button>':'')+'</div>'}).join('');
 var w=document.createElement('details');w.id='tho-4d';w.style.cssText='margin:8px 0 4px;border:1px solid #1d4ed8;border-radius:12px;padding:2px 10px';
 var sm=document.createElement('summary');sm.style.cssText='cursor:pointer;min-height:40px;display:flex;align-items:center;font:700 14px system-ui';sm.textContent='\uD83E\uDDCA L\u1ECDc 4D (\u00D8 \u00B7 Ren \u00B7 H\u00ECnh \u00B7 IP \u00B7 \u0110i\u1EC7n \u00E1p)';
 w.appendChild(sm);w.appendChild(d);f.parentNode.insertBefore(w,f.nextSibling);
 function sync(){var v=qNorm(q.value),n=0;d.querySelectorAll('[data-ck]').forEach(function(b){var k=b.getAttribute('data-ck');if(k==='clr')return;var t=k.split('|')[1],on=chipTok(t).test(v);if(on)n++;b.classList.toggle('on',on)});sm.textContent='\uD83E\uDDCA L\u1ECDc 4D (\u00D8 \u00B7 Ren \u00B7 H\u00ECnh \u00B7 IP \u00B7 \u0110i\u1EC7n \u00E1p)'+(n?' \u2014 \u0111ang l\u1ECDc '+n:'')}
 d.addEventListener('click',function(e){var b=e.target.closest&&e.target.closest('[data-ck]');if(!b)return;var k=b.getAttribute('data-ck'),v=q.value;
  var all=[];CHG.forEach(function(g){g[1].forEach(function(c){all.push({t:c[0],g:g})})});
  function rm(tok){v=v.replace(new RegExp('(^|[,\\s])'+tok.replace(/ /g,'\\s*')+'(?=$|[,\\s])','ig'),'$1')}
  if(k==='clr'){all.forEach(function(a){rm(a.t)});v=v.replace(/[,\s]+/g,' ')}
  else{var ps=k.split('|'),gi=+ps[0],t=ps[1],on=chipTok(t).test(qNorm(v));
   if(CHG[gi][3])CHG[gi][1].forEach(function(c){rm(c[0])});  /* nhóm Ø, Ren: chỉ chọn 1 */
   rm(t);if(!on)v=v.trim()+' '+t}
  q.value=v.replace(/\s{2,}/g,' ').trim();sync();f.dispatchEvent(new Event('submit',{cancelable:true,bubbles:true}))});
 q.addEventListener('input',sync);document.addEventListener('submit',function(){setTimeout(sync,0)},true);sync()}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',chipsUI);else chipsUI();
window.KHO_SEARCH={explain:explain,decode:decode,derive:function(r){return D(r)},sugg:function(){return last.sugg||''},filter:filter,banner:banner,parse:parse,last:function(){return last},hasPL:function(){return !!PL}};
})();
