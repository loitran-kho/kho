/* kho_dvt.js — NHÁP "Đơn vị kép" (Dual UoM): lớp phủ theo mã KK, KHÔNG sửa data.js / kho_bosung.js / Sheet.
   KHO_DVT['KK-xxxx']={nhap:'Can',co_ban:'Kg',he:20.4,ghi:'…'}  (1 ĐVT nhập = he × ĐVT cơ bản). Chưa khai báo = hiển thị như cũ.
   Quy tắc: KHÔNG hiển thị Lbs — mọi Lbs tự đổi sang Kg (1 lb = 0,453592 kg) và có ghi chú. Chỉ hiển thị, không ghi dữ liệu.
   Thử nhanh khi chưa có dữ liệu thật: thêm ?dvtdemo=1 vào địa chỉ trang (dữ liệu MINH HOẠ, không phải thật). */
window.KHO_DVT=window.KHO_DVT||{};
(function(){
 var LB=0.453592;
 try{if(/[?&]dvtdemo=1/.test(location.search)){KHO_DVT['KK-0242']={nhap:'Hộp',co_ban:'Cái',he:6,ghi:'DEMO minh hoạ'};KHO_DVT['KK-0246']={nhap:'Can',co_ban:'Lbs',he:45,ghi:'DEMO minh hoạ (nhập Lbs)'}}}catch(e){}
 function isLb(u){return /^(lbs?|pao|pound)s?$/i.test(String(u==null?'':u).trim())}
 function eq(a,b){return String(a==null?'':a).trim().toLowerCase()===String(b==null?'':b).trim().toLowerCase()}
 function fmtN(n){var s=(Math.round(n*1000)/1000).toString().replace('.',',');return s}
 function norm(k){var c=KHO_DVT[k];if(!c)return null;var h=+String(c.he).replace(',','.');if(!(h>0))return null;
  var o={nhap:c.nhap,co_ban:c.co_ban,he:h,notes:[]};
  if(isLb(o.co_ban)){o.he=h*LB;o.co_ban='Kg';o.notes.push('Quy đổi từ Lbs: 1 lb = 0,453592 kg')}
  if(isLb(o.nhap)){o.nhap='Kg';o.notes.push('ĐVT nhập khai báo Lbs → hiển thị Kg')}
  return o}
 /* KHO_DVT_FMT(r) → {main, eq, note[], warn} ; main = "1 Can", eq = "≈ 20,4 Kg" (hoặc rỗng) */
 window.KHO_DVT_FMT=function(r){var q=+String(r.sl).replace(',','.'),u=r.dvt||'',notes=[];
  if(!isFinite(q))return {main:String(r.sl)+' '+u,eq:'',note:notes,warn:''};
  if(isLb(u)){q=q*LB;u='Kg';notes.push('Đã đổi từ Lbs sang Kg (1 lb = 0,453592 kg)')}
  var main=fmtN(q)+' '+u,c=norm(r.kk);if(!c)return {main:main,eq:'',note:notes,warn:''};
  notes=notes.concat(c.notes);
  if(eq(u,c.nhap))return {main:main,eq:'≈ '+fmtN(q*c.he)+' '+c.co_ban,note:notes,warn:''};
  if(eq(u,c.co_ban)){var p=Math.floor(q/c.he+1e-9),rem=q-p*c.he,e;
   if(p>0)e='= '+p+' '+c.nhap+(rem>1e-9?' + '+fmtN(rem)+' '+c.co_ban+' lẻ':'');else e='chưa đủ 1 '+c.nhap+' (1 '+c.nhap+' = '+fmtN(c.he)+' '+c.co_ban+')';
   return {main:main,eq:e,note:notes,warn:''}}
  return {main:main,eq:'',note:notes,warn:'ĐVT trên phiếu ('+u+') khác cả 2 ĐVT khai báo ('+c.nhap+' / '+c.co_ban+') → chưa quy đổi, cần kiểm'}};
 window.KHO_DVT_TEXT=function(r){var f=KHO_DVT_FMT(r);return 'Tồn: '+f.main+(f.eq?(/^[≈=]/.test(f.eq)?' (tương đương '+f.eq.replace(/^≈ |^= /,'')+')':' ('+f.eq+')'):'')};
 /* chuỗi cho ô tìm kiếm: gõ ĐVT nhập hoặc ĐVT cơ bản đều ra */
 window.KHO_DVT_SEARCH=function(r){var c=norm(r.kk);return c?(c.nhap+' '+c.co_ban+' quy doi 1 '+c.nhap+' = '+c.he+' '+c.co_ban):''};
 window.KHO_DVT_HTML=function(r,esc){esc=esc||function(s){return String(s)};var f=KHO_DVT_FMT(r),c=KHO_DVT[r.kk];if(!f.eq&&!f.note.length&&!f.warn)return '';
  return '<div class="m" style="color:#9fd0ff">⚖ Tồn: <b>'+esc(f.main)+'</b>'+(f.eq?' <b>('+(/^≈/.test(f.eq)?'tương đương '+esc(f.eq.slice(2)):esc(f.eq))+')</b>':'')+'</div>'+
  (f.note.length?'<div class="m">ℹ '+f.note.map(esc).join(' · ')+'</div>':'')+(f.warn?'<div class="m" style="color:#ffb84d">⚠ '+esc(f.warn)+'</div>':'')+(c&&c.ghi?'<div class="m">'+esc(c.ghi)+'</div>':'')};
})();
