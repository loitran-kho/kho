/* cau_noi_tb_vt.js — LIÊN KẾT thiết bị ↔ vật tư (overlay, chỉ thêm, không sửa data.js).
   Mỗi dòng: {cap, khoa, ma_vt, ghi_chu, ngay}
   cap  = MA_TB (khoá = mã thiết bị, vd PDS-001) | MODEL (vd AHU) | NHOM_CONG_NANG (tên nhóm đúng như trong thiet_bi_data.js) | KHU_XUONG (vd S7)
   ma_vt = SKU (vd KN-0018, ưu tiên) hoặc KK-xxxx (dự phòng khi chưa có SKU). KK bất biến.
   Khi Lợi duyệt: dán CSV "Xuất liên kết" từ trang may_moc_nhap.html cho Acc1 để đưa vào đây. */
window.CAU_NOI_TB_VT=[];
