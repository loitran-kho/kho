/* mang_nhen.js — Biểu đồ mạng nhện (radar) cho thẻ 1 vật tư. TÍNH LÚC CHẠY từ dữ liệu có sẵn, KHÔNG ghi gì vào data.js.
   Mỗi trục 0–100. Không có dữ liệu → hiện "?" (không bịa). Trục tương đối (tồn/thể tích/khối lượng) = thứ hạng phần trăm trong toàn kho. */
(function(){
 var AX=['Tồn','Thể tích','Khối lượng','Độ chắc','Đủ thông tin','Độ mới'];
 function num(s){var v=parseFloat(String(s==null?'':s).replace(',','.'));return isFinite(v)?v:null}
 function vol(r){var s=String(r.kt||'').replace(/,/g,'.'),m=/(\d+(?:\.\d+)?)\s*[×xX*]\s*(\d+(?:\.\d+)?)\s*[×xX*]\s*(\d+(?:\.\d+)?)/.exec(s);
  if(m)return +m[1]*+m[2]*+m[3];m=/[Øø⌀]\s*(\d+(?:\.\d+)?)\s*[×xX*]\s*(\d+(?:\.\d+)?)/.exec(s);return m?Math.PI*Math.pow(+m[1]/2,2)*+m[2]:null}
 function unitKg(r){try{var e=window.TT&&TT.est(r);return e&&e.u!=null?e.u:null}catch(x){return null}}
 var cache={};
 function dist(name,fn){if(cache[name])return cache[name];var a=[];(window.KHO_DATA&&KHO_DATA.rows||window.DATA||[]).forEach(function(r){var v=fn(r);if(v!=null&&v>0)a.push(v)});a.sort(function(x,y){return x-y});return cache[name]=a}
 function rank(a,v){if(v==null||!a.length)return null;var n=0;for(var i=0;i<a.length;i++)if(a[i]<=v)n++;return Math.round(n/a.length*100)}
 function vals(r){var q=window.NGOAI_QUAN&&NGOAI_QUAN[r.kk],out=[];
  out.push(rank(dist('sl',function(x){return num(x.sl)}),num(r.sl)));
  out.push(rank(dist('vol',vol),vol(r)));
  out.push(rank(dist('kg',unitKg),unitKg(r)));
  var cc={'Cao':100,'Vừa':60,'Thấp':25}[r.cc];out.push(cc==null?null:cc);
  var f=[r.hang,r.model,r.sku&&!/^TAM-/.test(r.sku)?r.sku:'',r.kt,q&&q.mau,q&&q.vl,q&&q.dung],n=0;f.forEach(function(x){if(x&&String(x).trim())n++});out.push(Math.round(n/f.length*100));
  var mc={'Mới':100,'Cũ':35,'Mới + Cũ (lẫn)':65}[r.mc];out.push(mc==null?null:mc);
  return out}
 window.MANG_NHEN_HTML=function(r,esc){var v=vals(r),have=v.filter(function(x){return x!=null}).length;if(have<3)return '';
  var S=230,c=S/2,R=78,n=AX.length;
  function pt(i,k){var a=-Math.PI/2+i*2*Math.PI/n;return [c+Math.cos(a)*R*k,c+Math.sin(a)*R*k]}
  var g='';[.25,.5,.75,1].forEach(function(k){g+='<polygon points="'+AX.map(function(_,i){return pt(i,k).map(function(z){return z.toFixed(1)}).join(',')}).join(' ')+'" fill="none" stroke="var(--line)" stroke-width="1"/>'});
  AX.forEach(function(_,i){var p=pt(i,1);g+='<line x1="'+c+'" y1="'+c+'" x2="'+p[0].toFixed(1)+'" y2="'+p[1].toFixed(1)+'" stroke="var(--line)"/>'});
  var poly=v.map(function(x,i){return pt(i,(x==null?0:x)/100).map(function(z){return z.toFixed(1)}).join(',')}).join(' ');
  g+='<polygon points="'+poly+'" fill="var(--ink)" fill-opacity=".25" stroke="var(--ink)" stroke-width="2" stroke-linejoin="round"/>';
  v.forEach(function(x,i){if(x==null)return;var p=pt(i,x/100);g+='<circle cx="'+p[0].toFixed(1)+'" cy="'+p[1].toFixed(1)+'" r="3.5" fill="var(--ink)"/>'});
  AX.forEach(function(a,i){var p=pt(i,1.2),an=p[0]<c-4?'end':(p[0]>c+4?'start':'middle');
   g+='<text x="'+p[0].toFixed(1)+'" y="'+(p[1]+4).toFixed(1)+'" text-anchor="'+an+'" font-size="11" font-weight="700" fill="var(--fg)">'+a+'</text><text x="'+p[0].toFixed(1)+'" y="'+(p[1]+16).toFixed(1)+'" text-anchor="'+an+'" font-size="10" fill="var(--mute)">'+(v[i]==null?'?':v[i])+'</text>'});
  return '<details class="cap" open style="margin-top:10px"><summary style="cursor:pointer"><b>🕸 Biểu đồ mạng nhện</b> <small style="color:var(--mute)">(tính từ dữ liệu có sẵn)</small></summary>'+
   '<svg viewBox="-30 -4 '+(S+60)+' '+(S+8)+'" role="img" aria-label="Biểu đồ mạng nhện của '+esc(r.kk)+'" style="width:100%;max-width:340px;display:block;margin:4px auto">'+g+'</svg>'+
   '<small>Tồn / Thể tích (kích thước hộp) / Khối lượng 1 đơn vị = thứ hạng % so với toàn kho. Độ chắc = mức chắc chắn của phiếu. Đủ thông tin = tỉ lệ ô đã có (hãng, model, SKU thật, kích thước, màu, vật liệu, công dụng). Độ mới = mới/cũ. “?” = chưa có dữ liệu, không bịa.</small></details>'}
})();
