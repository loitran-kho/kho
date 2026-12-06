/* kho_holo_chuan.js — Số liệu CHUẨN NHÀ SẢN XUẤT cho Hologram (lớp phủ, KHÔNG sửa dữ liệu KK).
   Mỗi mục: shape ('fitting'|'valve'|'frl'|'box') + p {L,W,H|D,T} tính bằng mm LẤY TỪ BẢN VẼ HÃNG, nguon (link), tin_cay ('Cao'|'Vừa'|'Thấp'), facts (những gì đã tra được).
   Chưa điền dims = hologram vẫn dùng kích thước bao bì và ghi rõ "chưa có bản vẽ hãng". Tin cậy Thấp → "Cần xác nhận".
   Cách điền: mở datasheet/CAD của hãng, đọc các số trên bản vẽ 2D (dài × rộng × cao của VẬT TƯ TRẦN), nhập vào p. */
/* Trường mới: tim = từ khoá gõ vào 3dfindit; link_3d = dán link trang 3dfindit/CADENAS của đúng mã (nếu có, Lợi dán vào). nguon = datasheet hãng. */
window.KHO_HOLO_CHUAN={
 'KK-0189':{model:'Festo LR-1/4-D-O-MINI (162591)',facts:'Khối lượng 300 g; cổng G1/4 (vào/ra); cổng đồng hồ G1/8; cỡ Mini.',nguon:'https://ftp.festo.com/Public/PNEUMATIC/SOFTWARE_SERVICE/DataSheet/SR_RS/162591.pdf',tim:'162591',link_3d:'',dims:{L:40.4,W:64,H:95},dims_nguon:'3dfindit.com đúng mã 162591 (viewer 3D, Lợi chụp 06/12 07:05): hộp bao đo trên viewer = 95,00 × 40,40 × Ø64,00 mm (nhãn Ø64 của viewer chưa rõ là rộng hay đường kính). Mã anh em 546430 cho 95×40×40.',tin_cay:'Thấp',ghi:'Số đo bao từ viewer 3D đúng mã 162591; bảng kích thước 2D chưa đọc được số (chỉ có ký hiệu). Ø64 cần xác nhận. Cần chụp bảng thông số (B1…L7) của 162591 để chắc.'},
 'KK-0202':{model:'Festo LR-1/4-D-O-MINI (162591)',same:'KK-0189'},
 'KK-9178':{model:'Festo LR-1/4-D-O-MINI (162591)',same:'KK-0189'},
 'KK-0187':{model:'SMC ITV2050-313N (điều áp điện-khí nén dòng ITV2000)',facts:'Khối lượng khoảng 350 g (chưa kể option); 4 lỗ gá M5×0,8 sâu 6; có thể gắn thêm bản gá phẳng hoặc gá chữ L.',nguon:'https://www.smcworld.com/upfiles/pgpdf/SP164X-009E-ITV.pdf',tin_cay:'Thấp',ghi:'Chưa có số đo vẽ; cổng ren của biến thể -313 chưa xác nhận trong tài liệu.'}
};
