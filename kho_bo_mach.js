/* kho_bo_mach.js — NHÁP lớp phủ cho BO MẠCH / linh kiện điện tử không rõ danh tính, theo mã KK. KHÔNG sửa data.js/kho_bosung.js/Sheet.
   KHO_BOMACH['KK-xxxx']={in_lua:'chữ in lụa trên bo',chip:'chữ trên chip/module lớn nhất',cong:'các cổng',ngoai_quan:'mô tả',nguon_may:'tháo từ máy nào',
     huy:{phieu:'EN-SOP-172',ngay:'30.11.26',trang_thai:'Chờ hủy'},pin:'tem pin/ngày',ghi:'',tin_cay:'Thấp'}
   Mọi trường đều tuỳ chọn; chữ nào chưa đọc chắc thì để trống (không đoán). Có mục trong KHO_BOMACH = web hiện cờ "Chưa xác định danh tính".
   Thử khi chưa có dữ liệu: thêm ?bomachdemo=1 vào địa chỉ (dữ liệu MINH HOẠ, gắn vào KK-0242). */
window.KHO_BOMACH=window.KHO_BOMACH||{};
(function(){
 try{if(/[?&]bomachdemo=1/.test(location.search))KHO_BOMACH['KK-0242']={cong:'2 D-Sub 25 · 1 D-Sub 9 · 2 dải xanh lá',ngoai_quan:'bo con vuông giữa tem MD-STD, tem TESTED OK, 5 tụ cam đỏ',nguon_may:'DEMO minh hoạ',huy:{phieu:'EN-SOP-172',ngay:'(demo)',trang_thai:'Chờ hủy'},pin:'tem 2-12-17',ghi:'DEMO minh hoạ, không phải dữ liệu thật',tin_cay:'Thấp'}}catch(e){}
 window.KHO_BOMACH_SEARCH=function(r){var b=KHO_BOMACH[r.kk];return b?('bo mach board pcb mach dien tu '+[b.in_lua,b.chip,b.cong,b.ngoai_quan,b.nguon_may,b.huy&&b.huy.phieu].join(' ')):''};
 window.KHO_BOMACH_HTML=function(r,esc){var b=KHO_BOMACH[r.kk];if(!b)return '';esc=esc||function(s){return String(s)};
  var L=function(k,v){return v?'<div class="m"><b>'+k+':</b> '+esc(v)+'</div>':''};
  return '<div class="note" style="border:1px solid #d1343b;border-radius:8px;padding:6px 8px;margin:6px 0"><b style="color:#ff6b6b">🔴 Chưa xác định danh tính — cần kỹ thuật kiểm tra</b>'+
   (b.huy?'<div><b>🗑 Vật tư '+esc(b.huy.trang_thai||'chờ hủy')+'</b>'+(b.huy.phieu?' · '+esc(b.huy.phieu):'')+(b.huy.ngay?' · '+esc(b.huy.ngay):'')+' — KHÔNG xuất để dùng.</div>':'')+
   L('Chữ in lụa trên bo',b.in_lua)+L('Chip/module lớn nhất',b.chip)+L('Cổng',b.cong)+L('Ngoại quan',b.ngoai_quan)+L('Nguồn gốc',b.nguon_may)+L('Pin/tem',b.pin)+L('Độ tin cậy',b.tin_cay)+L('Ghi chú',b.ghi)+'</div>'};
})();
