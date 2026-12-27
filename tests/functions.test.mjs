import {onRequest as hello} from '../functions/api/hello.js';
import {onRequest as sum} from '../functions/api/summary.js';
import {onRequest as note,kiemTra} from '../functions/api/note.js';
let f=0;const ok=(c,m)=>{console.log((c?'✓ ':'✗ ')+m);if(!c)f++};
const R=(m,b,o)=>new Request('https://x.pages.dev/api/x',{method:m,body:b,headers:Object.assign({'content-type':'application/json'},o?{Origin:o}:{})});
let r=await hello({request:R('GET')});ok(r.status===200&&(await r.json()).ok,'hello GET 200');
r=await hello({request:R('POST','{}')});ok(r.status===405,'hello POST 405');
r=await hello({request:R('OPTIONS',null,'https://loitran-kho.github.io')});ok(r.status===204&&r.headers.get('access-control-allow-origin')==='https://loitran-kho.github.io','OPTIONS 204 + CORS cho github.io');
r=await note({request:R('OPTIONS',null,'https://kho-8gm.pages.dev')});ok(r.status===204&&r.headers.get('access-control-allow-origin')==='https://kho-8gm.pages.dev','preflight POST /api/note cho kho-8gm.pages.dev');
r=await hello({request:R('GET',null,'https://evil.example')});ok(r.status===200&&!r.headers.get('access-control-allow-origin'),'origin lạ KHÔNG được cấp CORS');
r=await hello({request:R('GET',null,'https://loitran-kho.github.io.evil.com')});ok(!r.headers.get('access-control-allow-origin'),'tên miền giả github.io.evil.com bị chặn');
r=await sum({request:R('GET')});let j=await r.json();ok(j.tong_kk===454&&/MÔ PHỎNG/.test(j.che_do),'summary đúng, nhãn MÔ PHỎNG');
r=await note({request:R('POST',JSON.stringify({noi_dung:'Kệ F1.1 hơi chật'}))});j=await r.json();ok(r.status===200&&j.luu===false&&j.noi_dung==='Kệ F1.1 hơi chật','note echo, luu=false');
for(const [t,why] of [['<b>x</b>','HTML'],['CCCD 079123456789','CCCD 12 số'],['số 123456789','9 số'],['gọi 0912345678','SĐT'],['giá 50.000đ','giá'],['PO: 4500123','PO'],['','trống'],['a'.repeat(300),'dài']])
  ok(kiemTra(t)!==null,'chặn '+why);
ok(kiemTra('Ô F1.1.1.3 có 4 cái, KK-0006')===null,'cho phép mã ô/KK bình thường');
r=await note({request:R('POST','khong phai json')});ok(r.status===400,'JSON hỏng → 400');
r=await note({request:R('GET')});ok(r.status===405,'note GET 405');
process.exit(f?1:0);
