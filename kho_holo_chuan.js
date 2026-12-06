/* kho_holo_chuan.js — Số liệu CHUẨN NHÀ SẢN XUẤT cho Hologram (lớp phủ, KHÔNG sửa dữ liệu KK).
   Mỗi mục: shape ('fitting'|'valve'|'frl'|'box') + p {L,W,H|D,T} tính bằng mm LẤY TỪ BẢN VẼ HÃNG, nguon (link), tin_cay ('Cao'|'Vừa'|'Thấp'), facts (những gì đã tra được).
   Chưa điền dims = hologram vẫn dùng kích thước bao bì và ghi rõ "chưa có bản vẽ hãng". Tin cậy Thấp → "Cần xác nhận".
   Cách điền: mở datasheet/CAD của hãng, đọc các số trên bản vẽ 2D (dài × rộng × cao của VẬT TƯ TRẦN), nhập vào p. */
/* Trường mới: tim = từ khoá gõ vào 3dfindit; link_3d = dán link trang 3dfindit/CADENAS của đúng mã (nếu có, Lợi dán vào). nguon = datasheet hãng. */
window.KHO_HOLO_CHUAN={
 'KK-0189':{model:'Festo LR-1/4-D-O-MINI (162591)',facts:'Datasheet hãng (Festo, qua 3dfindit): khối lượng 300 g; cổng G1/4; ren đồng hồ M36x1,5; núm Ø31; thân rộng 64 (B1), dày 40 (B3); cao 95 (L1); L4=68, L6=98, L7=60; cỡ Mini.',nguon:'https://ftp.festo.com/Public/PNEUMATIC/SOFTWARE_SERVICE/DataSheet/SR_RS/162591.pdf',tim:'162591',link_3d:'',dims:{L:40,W:64,H:95,knob:31},dims_nguon:'Bảng thông số Festo 162591 (PDF Lợi gửi 06/12): B1=64, B3=40, L1=95, D2=31; B4=76 là bề dày khi lắp đồng hồ (bản O-MINI không đồng hồ nên lấy B3=40). Khớp với viewer 3D 95,00 × 40,40 × 64,00.',tin_cay:'Cao',ghi:'Số đo bao đã khớp bảng hãng + viewer 3D. Hình bên trong vẫn là mô phỏng (thân, núm, cổng), không phải CAD hãng.'},
 'KK-0202':{model:'Festo LR-1/4-D-O-MINI (162591)',same:'KK-0189'},
 'KK-9178':{model:'Festo LR-1/4-D-O-MINI (162591)',same:'KK-0189'},
 'KK-0187':{model:'SMC ITV2050-313N (điều áp điện-khí nén dòng ITV2000)',facts:'Khối lượng khoảng 350 g (chưa kể option); 4 lỗ gá M5×0,8 sâu 6; có thể gắn thêm bản gá phẳng hoặc gá chữ L.',nguon:'https://www.smcworld.com/upfiles/pgpdf/SP164X-009E-ITV.pdf',tin_cay:'Thấp',ghi:'Chưa có số đo vẽ; cổng ren của biến thể -313 chưa xác nhận trong tài liệu.'}
};
