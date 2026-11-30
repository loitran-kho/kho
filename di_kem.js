/* di_kem.js — "LINH HỒN VẬT TƯ": vật tư ĐI KÈM / bộ kit. Đã gắn vào thẻ vật tư (index.html) 30/11/2026 theo lệnh Lợi. Mục tc Thấp / nguon suy hiển thị "suy luận, cần xác nhận".
   DI_KEM['KK-xxxx']=[{kk:'KK-yyyy'|null, ten:'tên món kèm', sl:'số lượng cần lấy kèm', ghi:'ghi chú', nguon:'nhãn hộp|ảnh|Lợi|suy', tc:'Cao|Vừa|Thấp'}]
   kk=null: món kèm KHÔNG có dòng riêng trong kho (đi trong hộp). kk có mã: món kèm nằm ở ô khác → hiện vị trí + nút Chỉ đường.
   Luật: chỉ ghi quan hệ có bằng chứng (nhãn hộp/ảnh/Lợi nói). Suy luận → tc Thấp + ghi "cần xác nhận". Không bịa.
   Cũng đọc thêm TD.combo / TD.ky_nhau trong tuong_duong.js nếu Lợi điền. */
window.DI_KEM={
 'KK-0153':[
  {kk:null,ten:'Đồng hồ PG-50 (3400450000008)',sl:'1 / mỗi bộ',ghi:'đi trong hộp',nguon:'nhãn hộp (đọc từ ảnh)',tc:'Cao'},
  {kk:null,ten:'Giá đỡ',sl:'1 / mỗi bộ',ghi:'đi trong hộp',nguon:'nhãn hộp (đọc từ ảnh)',tc:'Cao'},
  {kk:null,ten:'Ốc bắt giá đỡ',sl:'theo bộ',ghi:'đi trong hộp',nguon:'nhãn hộp (đọc từ ảnh)',tc:'Cao'}],
 'KK-0154':[
  {kk:null,ten:'Đồng hồ áp',sl:'1 / mỗi bộ',ghi:'mỗi bộ kèm 1 đồng hồ',nguon:'ghi chú kiểm kê',tc:'Cao'},
  {kk:'KK-0156',ten:'Giá đỡ chữ L có lỗ Ø30 (nghi dùng cho bộ lọc/đồng hồ)',sl:'?',ghi:'SUY từ hình dạng — cần Lợi xác nhận có đúng là giá đỡ của bộ AFC không',nguon:'suy',tc:'Thấp'}],
 'KK-0158':[
  {kk:null,ten:'Cụm MS6-LFR-1/2-D7-C-R-V-AS (529186) ghép liền với MS6-EM1-1/2 (541267)',sl:'1 bộ = 2 cụm',ghi:'lấy cả bộ, không tách',nguon:'nhãn hộp',tc:'Cao'}],
 'KK-0164':[{kk:null,ten:'Bộ giảm thanh (ống lọc xám)',sl:'1',ghi:'đi trong hộp',nguon:'ảnh',tc:'Cao'}],
 'KK-0165':[{kk:null,ten:'Bộ giảm thanh + tờ hướng dẫn',sl:'1',ghi:'đi trong hộp',nguon:'ảnh',tc:'Cao'}]
};

/* TWIN PACK: vật tư giao 1 cái nhưng đóng 2 hộp riêng. Điền khi Lợi chốt danh sách. Ví dụ: window.TWIN_PACK['KK-0xxx']={n:2,ghi:'hộp A + hộp B'};  (CHƯA có mã nào, không đoán) */
window.TWIN_PACK=window.TWIN_PACK||{};
