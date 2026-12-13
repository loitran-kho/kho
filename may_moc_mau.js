/* may_moc_mau.js — DỮ LIỆU MẪU THỬ cho "Cây cầu Kho Thiết Bị ↔ Kho Vật Tư" (NHÁP 13/12/2026).
   ⚠ ĐÂY KHÔNG PHẢI DỮ LIỆU MÁY THẬT: tên máy/vị trí/ngày là bịa để thử giao diện. Chỉ các mã KK là thật (có trong kho).
   Khi có danh sách máy thật: dán CSV vào trang nháp (nút "Nạp CSV") hoặc thay nội dung file này.
   Cấu trúc: MAY_MOC=[{ma,ten,model,hang,vt,ngay,vtdp:[{kk,vai,sl}]}]. KK là khoá nối sang kho vật tư (KK bất biến). */
window.MAY_MOC=[
 {ma:'MAU-001',ten:'Máy nén khí (MẪU)',model:'',hang:'',vt:'Phòng máy nén (mẫu)',ngay:'',mau:1,vtdp:[{kk:'KK-0199',vai:'Van điện từ thay thế',sl:1},{kk:'KK-0211',vai:'Cuộn hút đi kèm van',sl:1},{kk:'KK-0238',vai:'Bộ điều áp + đồng hồ',sl:1}]},
 {ma:'MAU-002',ten:'Máy đóng gói (MẪU)',model:'',hang:'',vt:'Dây chuyền 1 (mẫu)',ngay:'',mau:1,vtdp:[{kk:'KK-0199',vai:'Van điện từ',sl:2},{kk:'KK-0260',vai:'Xi lanh xoay',sl:1},{kk:'KK-0005',vai:'Co khí nén Ø6',sl:4}]},
 {ma:'MAU-003',ten:'Máy bao phim (MẪU)',model:'',hang:'',vt:'Phòng bao phim (mẫu)',ngay:'',mau:1,vtdp:[{kk:'KK-0187',vai:'Bộ điều áp súng bao phim',sl:1},{kk:'KK-0238',vai:'Bộ điều áp + đồng hồ',sl:1}]},
 {ma:'MAU-004',ten:'Bồn khuấy (MẪU)',model:'',hang:'',vt:'Khu pha chế (mẫu)',ngay:'',mau:1,vtdp:[{kk:'KK-0242',vai:'Van điện từ đảo chiều',sl:1},{kk:'KK-0243',vai:'Van an toàn',sl:1}]}
];
