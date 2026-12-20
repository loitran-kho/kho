/* bien_the.js — OVERLAY (không sửa dữ liệu gốc/Sheet). 16/12/2026.
   Hiện khối "Biến thể" trên thẻ vật tư khi 1 KK có >1 biến thể (nhãn/hậu tố khác nhau). Chỉ ghi điều ĐÃ THẤY; điều chưa kiểm chứng ghi rõ "chưa xác nhận". */
window.BIEN_THE={
"KK-0443":{"ds":[{"nhan":"R158","sl":1,"mo":"in trên thân (1 cái); chưa xác định ý nghĩa, không dùng làm mã lô"},{"nhan":"R258","sl":1,"mo":"in trên thân (1 cái); chưa xác định ý nghĩa, không dùng làm mã lô"}],"kiem":"Giữ 1 KK (cùng Festo ADVU-25-15-P-A, Mat.-No. 156524). R158/R258 chưa tra được nguồn hãng xác nhận; nếu khác thật thì tách KK/SKU.","sku":"dùng chung SKU dòng ADVU-25-15-P-A"},
"KK-0409":{"ds":[{"nhan":"SDA32X20B","sl":10,"mo":"acc phụ ghi: ren ngoài (Lợi chưa xác nhận)"},{"nhan":"SDA32X20-B","sl":6,"mo":"acc phụ ghi: ren ngoài (Lợi chưa xác nhận)"},{"nhan":"SDA32X20","sl":2,"mo":"không có hậu tố B; acc phụ ghi: ren trong (Lợi chưa xác nhận)"}],"kiem":"Giữ 1 KK (cùng Ø32, hành trình 20). Ý nghĩa hậu tố B và ren trong/ngoài chưa có tài liệu xác nhận. Nếu khác thật thì tách KK/SKU.","sku":"đề xuất chung XL-0006 tạm thời (như KK-0299)"},
"KK-0392":{"ds":[{"nhan":"TN25X20","sl":4,"mo":"nhãn hộp; không thấy ghi nam châm"},{"nhan":"TN25-20S","sl":2,"mo":"hậu tố S (theo Airtac = có nam châm để gắn cảm biến; PVN chưa xác nhận)"}],"kiem":"Cách kiểm nhanh: xem thân có rãnh gắn cảm biến / nam châm không. Nếu khác thật thì tách KK (SKU dự phòng XL-0038).","sku":"cùng XL-0030 tạm thời"},
"KK-0369":{"ds":[{"nhan":"VABF-S4-2-R1C2-C-6-ZF","sl":3,"mo":"thân và nhãn tay có hậu tố ZF; hộp in không ZF"}],"kiem":"Cùng Mat.-No. 540151 với KK-0365/0385/0403 nên gộp SKU KN-0169. Ý nghĩa hậu tố ZF chưa tìm thấy trong tài liệu hãng; nếu sau này khác thật thì tách.","sku":"KN-0169"},
"KK-0403":{"ds":[{"nhan":"VABF-S4-2-R1C2-C-6-ZF","sl":1,"mo":"thân có ký hiệu ZF"}],"kiem":"Cùng Mat.-No. 540151 với KK-0365/0369/0385 nên gộp SKU KN-0169. Ý nghĩa hậu tố ZF chưa xác nhận.","sku":"KN-0169"}
};
window.BIEN_THE_HTML=function(r,esc){var b=window.BIEN_THE&&BIEN_THE[r.kk];if(!b)return '';
 var h='<div class="bthe"><b>🔀 Biến thể trong KK này</b><ul>';
 b.ds.forEach(function(x){h+='<li><b>'+esc(x.nhan)+'</b> · '+esc(String(x.sl))+' cái — '+esc(x.mo)+'</li>'});
 h+='</ul><div class="bthe-k">'+esc(b.kiem)+'</div>';
 h+='<details><summary>ⓘ Biến thể là gì?</summary><div>Cùng một dòng sản phẩm, cùng kích thước, nhưng khác một chi tiết nhỏ (ví dụ có/không nam châm, hậu tố cuối mã). Kho vẫn giữ 1 KK nếu chưa chắc khác thật; khi đã kiểm chứng thì tách KK/SKU riêng.</div></details></div>';
 return h};
(function(){try{var s=document.createElement('style');s.textContent='.bthe{margin:8px 0;padding:8px 10px;border-radius:8px;font-size:13px;line-height:1.45;background:rgba(160,120,255,.12);border:1px solid rgba(160,120,255,.4)}.bthe ul{margin:4px 0 4px 18px;padding:0}.bthe-k{opacity:.9}.bthe details{margin-top:4px}.bthe summary{cursor:pointer;display:inline-block;padding:2px 8px;border-radius:12px;border:1px solid rgba(160,120,255,.5);opacity:.9}';document.head.appendChild(s)}catch(e){}})();
