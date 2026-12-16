/* he_so_dvt.js — hệ số quy đổi ĐVT theo KK (OVERLAY, chỉ đọc). 17/12/2026.
   CHỈ điền khi đã đối chiếu nhãn/cân thực tế. Chưa có hệ số nào được xác nhận => để trống, thẻ vật tư KHÔNG hiện gì (không đoán).
   Mẫu một dòng (bỏ dấu // để dùng):
   // "KK-xxxx":{pack_uom:"Hộp",base_uom:"Cái",conversion_factor:6,note:"đã cân/đếm ngày dd/mm"},
   // "KK-yyyy":{pack_uom:"Can",base_uom:"Kg",conversion_factor:20.4,alt_conversion:{uom:"Lít",factor:18.9},note:"theo nhãn"},
   Cấm Lbs/Pao. Tồn hiển thị lấy từ cột SL (đang tính theo ĐVT lẻ, base_uom) -> quy ra "x Hộp + y lẻ". */
window.HE_SO_DVT={
};
window.HE_SO_DVT_HTML=function(r,esc){
 var e=window.HE_SO_DVT&&HE_SO_DVT[r.kk];if(!e||!window.KhoUoM)return '';
 var q=parseFloat(String(r.sl).replace(',','.'));var t=KhoUoM.formatDualStock(e,isFinite(q)?{baseQty:q}:{baseQty:0});
 return '<div class="qnote" style="border:1px solid #2dd4bf;border-radius:8px;padding:6px 9px;margin:6px 0">⚖️ <b>Quy đổi ĐVT:</b> '+esc(t)+(e.note?' <span style="opacity:.75">('+esc(e.note)+')</span>':'')+'</div>'};
