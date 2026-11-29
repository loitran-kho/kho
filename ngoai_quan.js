/* ngoai_quan.js — dữ liệu ngoại quan vật tư (NHÁP). CHƯA CÓ DỮ LIỆU: chờ Acc3 (màu/bề mặt/vật liệu) + Acc4 (dùng cho việc gì).
   Khi có, Acc1 gộp 2 file CSV rồi sinh lại file này. Dạng: NGOAI_QUAN['KK-0001']={mau:'',bm:'',vl:'',dung:'',tc3:'Cao|Trung bình|Cần xác nhận',tc4:'…',nguon3:'url',nguon4:'url'}
   Luật vật tư lạ: Trung bình luôn kèm dấu "?" ; Thấp = "Cần xác nhận", để trống giá trị; không bịa. */
window.NGOAI_QUAN={};
