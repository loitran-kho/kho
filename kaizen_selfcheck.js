/* kaizen_selfcheck.js — "Mắt Thần Kaizen" (17/12/2026). Chỉ ĐỌC và BÁO CÁO, KHÔNG sửa dữ liệu.
   Nền: Antigravity; Acc1 chỉnh theo tên cột THẬT của kho (kk, vt, ten, dvt, kt, hang, sku, sl) và gom lỗi theo loại để báo cáo ngắn (đỡ tốn token AI). */
(function(g){
var runtimeErrors=[];
if(g.addEventListener){g.addEventListener('error',function(e){runtimeErrors.push({type:'JS_ERROR',severity:'red',target:(e&&e.filename||'inline')+':'+(e&&e.lineno||0),message:String(e&&e.message||'Lỗi JS')})});
 g.addEventListener('unhandledrejection',function(e){runtimeErrors.push({type:'PROMISE_ERROR',severity:'red',target:'Promise',message:String(e&&e.reason||'Promise rejection')})})}
function empty(v){return v==null||String(v).trim()===''||/^(chưa xác định|không rõ)$/i.test(String(v).trim())}
function scanDOM(root){var o=[];if(!root||!root.querySelectorAll)return o;
 var im=root.querySelectorAll('img');for(var i=0;i<im.length;i++){var s=(im[i].getAttribute('src')||'').trim();
  if(!s)o.push({type:'IMG_MISSING_SRC',severity:'red',target:'img#'+i,message:'Thẻ img thiếu src.'});
  else if(im[i].complete&&im[i].naturalWidth===0)o.push({type:'IMG_BROKEN',severity:'red',target:s,message:'Ảnh không tải được (404/hỏng).'})}
 var a=root.querySelectorAll('a');for(var j=0;j<a.length;j++){var h=(a[j].getAttribute('href')||'').trim();
  if(!h||h==='#')o.push({type:'LINK_EMPTY',severity:'yellow',target:(a[j].textContent||'').trim().slice(0,40)||'a#'+j,message:'Liên kết trống hoặc chỉ trỏ #.'})}
 return o}
function scanItems(items){var o=[];if(!Array.isArray(items))return o;var seen={},seenSku={};
 items.forEach(function(it,i){it=it||{};var id=String(it.kk||'row_'+(i+1)).trim();
  if(seen[id])o.push({type:'DUP_KK',severity:'red',target:id,message:'Trùng mã KK (dòng #'+seen[id]+' và #'+(i+1)+').'});else seen[id]=i+1;
  if(empty(it.vt))o.push({type:'MISSING_VITRI',severity:'red',target:id,message:'Thiếu vị trí ô kệ.'});
  else if(!/^F(1[0-2]|[1-9])\.\d+\.\d+\.\d+$/.test(String(it.vt).trim()))o.push({type:'BAD_VITRI_FORMAT',severity:'yellow',target:id+' ('+it.vt+')',message:'Vị trí chưa theo chuẩn F1.1.1.1.'});
  if(empty(it.ten))o.push({type:'MISSING_TEN',severity:'red',target:id,message:'Thiếu tên vật tư.'});
  if(empty(it.dvt))o.push({type:'MISSING_DVT',severity:'red',target:id,message:'Thiếu đơn vị tính.'});
  if(empty(it.kt))o.push({type:'MISSING_KICHTHUOC',severity:'yellow',target:id,message:'Thiếu kích thước (không tính được thể tích xếp box).'});
  if(empty(it.hang)&&empty(it.nsx))o.push({type:'MISSING_HANG',severity:'yellow',target:id,message:'Thiếu hãng/NSX.'});
  var sku=String(it.sku||'').trim();
  if(!sku)o.push({type:'MISSING_SKU',severity:'yellow',target:id,message:'Chưa có SKU.'});
  else if(/^TAM-/i.test(sku))o.push({type:'SKU_TAM',severity:'yellow',target:id,message:'SKU còn tạm (TAM-…) — chờ Lợi duyệt.'});
  else if(!/^[A-Z]{2}-\d{4}$/.test(sku))o.push({type:'BAD_SKU_FORMAT',severity:'yellow',target:id+' ('+sku+')',message:'SKU không theo [2 chữ]-[4 số].'});
  var sl=it.sl;if(sl!==''&&sl!=null&&isNaN(Number(String(sl).replace(',','.'))))o.push({type:'BAD_SL',severity:'yellow',target:id+' ('+sl+')',message:'Số lượng không phải số.'});
  else if(Number(sl)<0)o.push({type:'NEGATIVE_STOCK',severity:'red',target:id,message:'Số lượng âm ('+sl+').'});
  var blob=[it.dvt,it.ten,it.kt].join(' ');
  if(/\d{4}-\d{2}-\d{2}\s+00:00:00/.test(blob))o.push({type:'EXCEL_DATE_CORRUPT',severity:'red',target:id,message:'Có chuỗi ngày kiểu Excel (…00:00:00) trong tên/kích thước.'});
  if(/\b(lbs?|pounds?|pao)\b/i.test(String(it.dvt||'')))o.push({type:'FORBIDDEN_UOM',severity:'red',target:id,message:'Đơn vị Lbs/Pao — kho VN dùng Kg/Lít.'})});
 return o}
function scan(opt){opt=opt||{};var all=runtimeErrors.concat(scanDOM(opt.root||null)).concat(scanItems(opt.items||[])),r=0,y=0;
 all.forEach(function(x){if(x.severity==='red')r++;else y++});
 return {generated_at:new Date().toISOString(),page:typeof location!=='undefined'?location.href:'offline',items_checked:(opt.items||[]).length,summary:{total_issues:all.length,red:r,yellow:y,status:r?'red':y?'yellow':'green'},issues:all}}
/* báo cáo ngắn: gom theo loại, mỗi loại kể tối đa maxEx ví dụ */
function formatForAI(rep,maxEx){maxEx=maxEx||5;var by={};rep.issues.forEach(function(x){(by[x.type]=by[x.type]||{sev:x.severity,msg:x.message,list:[]}).list.push(x.target)});
 var L=['BÁO CÁO KAIZEN ('+rep.generated_at+')','Trang: '+rep.page,'Đã quét '+rep.items_checked+' dòng · '+rep.summary.total_issues+' lỗi (đỏ '+rep.summary.red+', vàng '+rep.summary.yellow+')','---'];
 Object.keys(by).sort(function(a,b){return (by[a].sev==='red'?0:1)-(by[b].sev==='red'?0:1)||by[b].list.length-by[a].list.length}).forEach(function(k){var b=by[k];
  L.push('['+b.sev.toUpperCase()+'] '+k+' ×'+b.list.length+' — '+b.msg+' VD: '+b.list.slice(0,maxEx).join(', ')+(b.list.length>maxEx?' …':''))});
 if(!rep.issues.length)L.push('Không phát hiện lỗi.');
 L.push('---','Nhờ bạn đề xuất cách sửa từng nhóm lỗi và CHỜ mình duyệt trước khi áp dụng.');return L.join('\n')}
g.KaizenSelfCheck={scan:scan,scanDOM:scanDOM,scanItems:scanItems,formatForAI:formatForAI,getRuntimeErrors:function(){return runtimeErrors.slice()}};
})(typeof window!=='undefined'?window:globalThis);
