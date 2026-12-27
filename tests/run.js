/* tests/run.js — kiểm tra nhanh lõi tính toán. Chạy: node tests/run.js  (không cần cài gì). Chỉ đọc dữ liệu repo. */
global.window={};var path=require('path'),root=path.join(__dirname,'..');
['data.js','kho_bosung.js','vi_tri.js','trong_luong.js','tai_trong.js','twin_kho.js','twin_xep.js'].forEach(function(f){require(path.join(root,f))});
var fail=0,n=0;function ok(c,m){n++;if(!c){fail++;console.log('✗ '+m)}else console.log('✓ '+m)}
var T=window.KHO_TWIN,X=window.KHO_XEP,TT=window.TT,R=window.KHO_DATA.rows;
ok(R.length>400,'merge dữ liệu có '+R.length+' dòng KK');
ok(new Set(R.map(function(r){return r.kk})).size===R.length,'KK không trùng');
ok(T.cells.length===window.KHO_VITRI.length,'số ô twin = số ô vi_tri ('+T.cells.length+')');
ok(T.stats.slots===T.cells.length,'stats.slots khớp');
var tot=0;T.cells.forEach(function(c){tot+=c.rows.length});ok(tot<=R.length,'không ô nào nhân đôi dòng ('+tot+'/'+R.length+')');
ok(T.cells.every(function(c){return ['trong','chua','ok','warn','estover','over'].indexOf(c.st)>=0}),'mọi ô có trạng thái hợp lệ');
ok(TT.CFG.OVER>TT.CFG.WARN,'ngưỡng OVER > WARN');
['pa1','pa2','pa3'].forEach(function(m){var p=X.plan(m),cnt=0;Object.keys(p.map).forEach(function(k){cnt+=p.map[k].length});
 ok(cnt===tot,m+': bảo toàn số dòng vật tư ('+cnt+')');
 ok(p.after.over<=p.before.over&&p.after.estover<=p.before.estover,m+': không làm xấu thêm ('+p.before.over+'/'+p.before.estover+' → '+p.after.over+'/'+p.after.estover+')');
 ok(p.moves.every(function(x){return T.byId[x.to]}),m+': ô đích tồn tại');
 if(m!=='pa3')ok(p.moves.every(function(x){return T.byId[x.to].rows.length===0}),m+': chỉ dời vào ô đang trống');
 ok(p.moves.every(function(x){return x.from!==x.to}),m+': không dời tại chỗ');
 var csv=X.csv(p);ok(/^Kieu,KK,Tu_o,Den_o/.test(csv)&&csv.indexOf('MO PHONG - CHO DUYET')>0,m+': CSV có nhãn MÔ PHỎNG');

 ok(p.moves.every(function(x){return x.kg>0}),m+': mọi lệnh dời có kg ước > 0')});
console.log('\n'+(n-fail)+'/'+n+' đạt');process.exit(fail?1:0);
