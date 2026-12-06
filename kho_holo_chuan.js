/* kho_holo_chuan.js — Số liệu CHUẨN NHÀ SẢN XUẤT cho Hologram (lớp phủ, KHÔNG sửa dữ liệu KK).
   Mỗi mục: shape ('fitting'|'valve'|'frl'|'box') + p {L,W,H|D,T} tính bằng mm LẤY TỪ BẢN VẼ HÃNG, nguon (link), tin_cay ('Cao'|'Vừa'|'Thấp'), facts (những gì đã tra được).
   Chưa điền dims = hologram vẫn dùng kích thước bao bì và ghi rõ "chưa có bản vẽ hãng". Tin cậy Thấp → "Cần xác nhận".
   Cách điền: mở datasheet/CAD của hãng, đọc các số trên bản vẽ 2D (dài × rộng × cao của VẬT TƯ TRẦN), nhập vào p. */
window.KHO_HOLO_CHUAN={
 'KK-0189':{model:'Festo LR-1/4-D-O-MINI (162591)',facts:'Khối lượng 300 g; cổng G1/4 (vào/ra); cổng đồng hồ G1/8; cỡ Mini.',nguon:'https://ftp.festo.com/Public/PNEUMATIC/SOFTWARE_SERVICE/DataSheet/SR_RS/162591.pdf',dims:{L:40,W:40,H:95},dims_nguon:'3dfindit.com Festo LR-D-MINI 546430 (cùng dòng Mini, KHÔNG phải đúng mã 162591): hộp bao 95×40×40 mm đo trên viewer 3D; bảng: B3=40, L1=96, L4=68, ren D4 M36x1.5',tin_cay:'Thấp',ghi:'Số đo lấy từ mã anh em 546430 (có đồng hồ/ren khác) → CẦN XÁC NHẬN với đúng 162591 (O-MINI không đồng hồ).'},
 'KK-0202':{model:'Festo LR-1/4-D-O-MINI (162591)',same:'KK-0189'},
 'KK-9178':{model:'Festo LR-1/4-D-O-MINI (162591)',same:'KK-0189'},
 'KK-0187':{model:'SMC ITV2050-313N (điều áp điện-khí nén dòng ITV2000)',facts:'Khối lượng khoảng 350 g (chưa kể option); 4 lỗ gá M5×0,8 sâu 6; có thể gắn thêm bản gá phẳng hoặc gá chữ L.',nguon:'https://www.smcworld.com/upfiles/pgpdf/SP164X-009E-ITV.pdf',tin_cay:'Thấp',ghi:'Chưa có số đo vẽ; cổng ren của biến thể -313 chưa xác nhận trong tài liệu.'}
};
