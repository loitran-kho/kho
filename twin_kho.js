/* twin_kho.js — Parametric Twin (CHỈ ĐỌC). Dựng mô hình ô/cụm từ dữ liệu THẬT trong repo:
   vi_tri.js (KHO_VITRI) + data.js/kho_bosung.js (KHO_DATA.rows) + tai_trong.js (TT).
   Không sửa, không ghi gì. Thuộc tính nào chưa đo thì ghi rõ 'chưa đo' / 'giả định'. → window.KHO_TWIN */
window.KHO_TWIN=(function(){
 var TT=window.TT,V=window.KHO_VITRI||[],R=(window.KHO_DATA&&window.KHO_DATA.rows)||[];
 var cells=[],byId={},clusters={},order=[];
 /* classify(id,rows,type) → {t:TT.cell(...), st} — dùng chung cho hiện trạng và kịch bản What-If */
 function classify(id,rows,type){var x=null,st='trong';
  if(rows.length){
   x=TT&&TT.cell?TT.cell(id,rows,type):null;
   if(!x||!x.n)st='chua';                       /* có hàng nhưng chưa ước được kg */
   else if(x.pct!=null&&x.pct>TT.CFG.OVER)st='over';   /* quá tải có căn cứ */
   else if(x.pctE!=null&&x.pctE>TT.CFG.OVER)st='estover'; /* chỉ ước tính nặng */
   else if(x.pct!=null&&x.pct>=TT.CFG.WARN)st='warn';
   else st='ok';
  }
  return {t:x,st:st}}
 var rowsBy={};R.forEach(function(r){(rowsBy[r.vt]=rowsBy[r.vt]||[]).push(r)});
 V.forEach(function(v){
  var id=v[0],rows=rowsBy[id]||[],type=rows.length?(rows[0].type||'Type 1'):null,k0=classify(id,rows,type);
  var c={id:id,cum:v[1],tang:v[2],o:v[3],loai:v[5],rows:rows,type:type,t:k0.t,st:k0.st};
  cells.push(c);byId[id]=c;
  var k=clusters[v[1]];
  if(!k){k=clusters[v[1]]={id:v[1],slots:0,occ:0,over:0,est:0,kg:0,tangs:{},rackCap:TT&&TT.rackCap?TT.rackCap(v[1]):null};order.push(v[1])}
  k.slots++;k.tangs[v[2]]=(k.tangs[v[2]]||0)+1;
  if(rows.length){k.occ++;if(c.st==='over')k.over++;if(c.st==='estover')k.est++;if(c.t)k.kg+=c.t.kg}
 });
 order.sort(function(a,b){var p=a.match(/F(\d+)\.(\d+)/),q=b.match(/F(\d+)\.(\d+)/);return (p[1]-q[1])||(p[2]-q[2])});
 var occ=cells.filter(function(c){return c.rows.length}).length;
 return {classify:classify,cells:cells,byId:byId,clusters:clusters,order:order,
  stats:{slots:cells.length,occ:occ,kk:R.length,over:cells.filter(function(c){return c.st==='over'}).length,est:cells.filter(function(c){return c.st==='estover'}).length},
  tangOf:function(cl){return Object.keys(clusters[cl].tangs).map(Number).sort(function(a,b){return a-b})},
  cellsOf:function(cl,t){return cells.filter(function(c){return c.cum===cl&&c.tang===t})}};
})();
