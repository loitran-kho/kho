/* twin_xep.js — Bộ xếp chỗ THỬ (What-If). CHỈ ĐỌC dữ liệu thật qua KHO_TWIN + TT; kết quả là KỊCH BẢN, không ghi gì.
   Mọi di chuyển đều "MÔ PHỎNG – CHỜ DUYỆT". Ràng buộc lấy từ tai_trong.js (giới hạn hộp, nặng ở tầng cao, dễ vỡ chung đồ nặng).
   Không chia nhỏ 1 dòng vật tư; dòng chưa ước được kg thì không động tới. → window.KHO_XEP */
window.KHO_XEP=(function(){
 var T=window.KHO_TWIN,TT=window.TT,C=TT.CFG;
 var MODES={
  pa1:{name:'PA1 · Ít di chuyển',limit:C.OVER,order:'heavy'},
  pa2:{name:'PA2 · An toàn (chừa 20% dư)',limit:C.WARN,order:'heavy'},
  pa3:{name:'PA3 · Dồn gọn theo nhóm KK',limit:C.OVER,order:'tail'}};
 function boxOf(c,srcType,srcCum){          /* → {type,assumed,verify} hoặc null nếu không biết sức chứa */
  var m=/box\s*type\s*(\d+)/i.exec(c.loai)||/\btype\s*(\d+)\b/i.exec(c.loai),t=m?'Type '+m[1]:null;
  if(t&&C.BOX_KG[t])return {type:t,assumed:false,verify:/VERIFY|xác minh|\?/i.test(c.loai)};
  if(/Chưa gán loại box/i.test(c.loai)&&c.cum===srcCum&&srcType&&C.BOX_KG[srcType])return {type:srcType,assumed:true,verify:true};
  return null}
 function kgOf(r){var e=TT.est(r);return e&&e.kg!=null?e:null}
 function kkn(r){return parseInt(String(r.kk).replace(/\D/g,''),10)||0}
 function snapshot(map,ty){ty=ty||{};var o={over:0,estover:0,heavyHigh:0,occ:0};
  Object.keys(map).forEach(function(id){var c=T.byId[id],rows=map[id];if(!rows.length)return;o.occ++;
   var k=T.classify(id,rows,ty[id]||c.type||(rows[0].type)||'Type 1');if(k.st==='over')o.over++;if(k.st==='estover')o.estover++;
   if(k.t&&k.t.warn.some(function(w){return w.indexOf('Đồ nặng ở tầng')>=0}))o.heavyHigh++});return o}
 function plan(mode){
  var M=MODES[mode],map={},ty={};T.cells.forEach(function(c){map[c.id]=c.rows.slice()});
  var before=snapshot(map),moves=[],unplaced=[],dist=0;
  var src=T.cells.filter(function(c){return c.st==='over'||c.st==='estover'||(c.t&&c.t.warn.some(function(w){return w.indexOf('Đồ nặng ở tầng')>=0}))});
  src.sort(function(a,b){return (b.t.pctE||0)-(a.t.pctE||0)});
  src.forEach(function(s){
   var type=s.type||'Type 1';
   function bad(){var k=T.classify(s.id,map[s.id],type),x=k.t;if(!x)return false;
    var heavyHigh=x.warn.some(function(w){return w.indexOf('Đồ nặng ở tầng')>=0});
    return (x.pctE!=null&&x.pctE>M.limit)||heavyHigh||(x.heavy&&x.frag)}
   var guard=0;
   while(bad()&&guard++<60){
    var cand=map[s.id].filter(function(r){return kgOf(r)});
    var k0=T.classify(s.id,map[s.id],type).t,heavyHigh=k0&&k0.warn.some(function(w){return w.indexOf('Đồ nặng ở tầng')>=0});
    var pool=heavyHigh&&!(k0.pctE>M.limit)?cand.filter(function(r){return kgOf(r).u>=C.HEAVY_UNIT}):cand;
    if(!pool.length)break;
    pool.sort(M.order==='tail'?function(a,b){return kkn(b)-kkn(a)}:function(a,b){return kgOf(b).kg-kgOf(a).kg});
    var r=pool[0],e=kgOf(r),best=null,bestCost=1e9;
    T.cells.forEach(function(t){
     if(t.id===s.id)return;if(M.order!=='tail'&&map[t.id].length)return;   /* PA1/PA2 chỉ dời vào ô đang trống; PA3 được gộp vào ô đã có hàng */
     var bx=boxOf(t,type,s.cum);if(!bx)return;
     if(e.u>=C.HEAVY_UNIT&&t.tang>=C.HIGH_TANG)return;               /* nặng không lên tầng cao */
     var rows=map[t.id].concat([r]),k=T.classify(t.id,rows,(map[t.id].length&&ty[t.id])||bx.type),x=k.t;
     if(!x||(x.pctE!=null&&x.pctE>M.limit)||(x.heavy&&x.frag))return;
     var cost=Math.abs(t.tang-s.tang)*3+Math.abs(t.o-s.o)*.2+(t.cum===s.cum?0:100)+(bx.assumed?1:0)+(M.order==='heavy'&&e.u>=C.HEAVY_UNIT?t.tang*.5:0);
     if(M.order==='tail')cost-=map[t.id].length*.4;                  /* dồn vào ô đã có hàng */
     if(cost<bestCost){bestCost=cost;best={cell:t,bx:bx}}});
    if(!best){unplaced.push({kk:r.kk,ten:r.ten,from:s.id,kg:e.kg,why:'Không có ô trống phù hợp (dòng nặng '+TT.fmt(e.kg)+' kg so với giới hạn các hộp còn trống). Cần Lợi xác nhận hộp/pallet lớn hơn hoặc chia nhỏ lô.'});
     map[s.id]=map[s.id].filter(function(x){return x!==r});map['_un'+r.kk]=[r];continue}
    map[s.id]=map[s.id].filter(function(x){return x!==r});map[best.cell.id].push(r);ty[best.cell.id]=best.bx.type;
    var d=Math.abs(best.cell.tang-s.tang)+Math.abs(best.cell.o-s.o)/10+(best.cell.cum===s.cum?0:5);dist+=d;
    moves.push({kk:r.kk,ten:r.ten,from:s.id,to:best.cell.id,kg:e.kg,conf:e.conf,type:best.bx.type,assumed:best.bx.assumed,verify:best.bx.verify,xcum:best.cell.cum!==s.cum,
     why:'Giảm tải ô '+s.id+(e.u>=C.HEAVY_UNIT?' (đồ nặng)':'')})}
  });
  /* dòng không xếp được: giữ nguyên chỗ cũ trong kịch bản (không "biến mất") */
  var un=0;Object.keys(map).forEach(function(k){if(k.indexOf('_un')===0){un++;delete map[k]}});
  unplaced.forEach(function(u){var r=T.byId[u.from].rows.filter(function(x){return x.kk===u.kk})[0];map[u.from].push(r)});
  var after=snapshot(map,ty);
  return {mode:mode,name:M.name,ty:ty,moves:moves,unplaced:unplaced,map:map,before:before,after:after,dist:Math.round(dist*10)/10}}
 function csv(p){var L=['Kieu,KK,Tu_o,Den_o,Kg_uoc,Do_tin_cay,Ghi_chu,Trang_thai'];
  p.moves.forEach(function(m){L.push(['DOI_O',m.kk,m.from,m.to,Math.round(m.kg*10)/10,m.conf,(m.assumed?'loai hop GIA DINH; ':'')+(m.xcum?'khac cum; ':'')+'can xac nhan','MO PHONG - CHO DUYET'].join(','))});
  p.unplaced.forEach(function(u){L.push(['KHONG_XEP_DUOC',u.kk,u.from,'',Math.round(u.kg*10)/10,'','can Loi xac nhan hop/pallet','MO PHONG - CHO DUYET'].join(','))});
  if(L.length===1)L.push('CHUA_CO_LENH,,,,,,,MO PHONG - CHO DUYET');return L.join('\n')}
 return {MODES:MODES,plan:plan,csv:csv}
})();
