# DANH SÁCH FILE CẦN UP LÊN GITHUB — tổng hợp 30/11/2026 07:10 (Acc1)
Up cùng thư mục gốc repo (loitran-kho/kho). Ảnh mini/big theo đúng thư mục ghi bên dưới.

## A. File chính (ảnh hưởng trang đang dùng) — NÊN up
| File | Thay đổi |
|------|----------|
| index.html | ảnh + gallery box 11/12; nút 🔴 Đường đỏ 3D + 🔷 Hologram trong thẻ vật tư; chống tràn ngang iPhone |
| kho_3D_three.html | bản 3D mobile mới: menu gọn, người tí hon, 2 cổng, đường đỏ, ô nhập đích (bản cũ nằm ở kho_3D_three_BAN_CU.html trên máy em, không cần up) |
| hologram.html | hologram theo từng vật tư (đọc kích thước tự dựng hình) |
| kho_bosung.js | + KK-0166, PATCH KK-0002 4→7 |
| trong_luong.js | sửa số kg box 11, 12 |
| ngoai_quan.js | ngoại quan đợt 3 (Acc4 152/152, Acc3 45/152) |
| kho_version.js | bản 30/11 07:10 |
| img/KK-0166.jpg | ảnh nhỏ |
| img/big/KK-0166.jpg | ảnh lớn |
| trang_chu_nhap.html | thêm thẻ Điện kho 3D |
| gallery_F1_1_1_11.html, gallery_F1_1_1_12.html | (đã gửi từ trước) |

## B. File NHÁP (up để thử, không ảnh hưởng trang chính)
| File | Mô tả |
|------|-------|
| trang_chu_nhap_v2.html | trang chủ xếp tầng + dòng thời gian + vòng lặp phản hồi + Kaizen |
| co_van_vi_tri_NHAP.html + di_kem_NHAP.js | cố vấn vị trí (nặng dưới nhẹ trên, ABC) + vật tư đi kèm |
| ke_hoach_vu_tru_nhap.html | quỹ đạo (kiểm kê cuốn chiếu) · giãn nở · hố sâu (giao thẳng) |
| hologram_test.html | bản thử hologram 4 mẫu |
| kho_3D_three_NHAP_mobile.html | bản trùng với kho_3D_three.html, không cần nếu đã up bản chính |

## C. Sổ tay (không up)
y_tuong_vu_tru.md · DANH_SACH_FILE_UP_30-11.md

## D. Việc chờ Lợi (tối nay)
1. Xem lại KK-0166: số lô 1122807305, SKU (tạm TAM-0166), nhãn "XEM LẠI CHUYỂN Ô".
2. KK-0002 4→7: 3 hộp từ box nào? (dữ liệu F1.1.1.8 không có dòng que hàn để trừ.)
3. KK-0156 (giá đỡ chữ L) có phải đi kèm KK-0154 không?
4. Test iPhone: 3D (đường đỏ, 2 cổng, tí hon), hologram.html#KK-0137, trang chủ v2.
5. Nhắn Acc3 làm tiếp ngoại quan từ KK-0046.


## BỔ SUNG 30/11 chiều (đợt bảo mật + SKU)
UP (đè file cũ): data.js (ẩn PO/DO) · kho_bosung.js · kho_version.js · quan_tri.html · thong_ke_tra_cuu.html · tim_kiem_nhap.html · tra_cuu_log.js
UP mới: QUY_UOC_SKU.md · CHIEN_LUOC_BAO_MAT.md · HOP_DONG_ACC_PHU_v2.md (nếu repo có) · ke_hoach_vu_tru_v2_nhap.html (nháp)
KHÔNG UP: PRIVATE_PO_DO_KHONG_UP_GITHUB.csv (bản đầy đủ PO/DO, giữ riêng) · Apps_Script_DAN_THANG.gs (dán vào Apps Script, không để trên web)
**THỨ TỰ ĐỔI TOKEN:** (1) dán TOKEN mới vào Apps Script + Deploy bản mới, (2) ngay sau đó up 4 file web. Làm sát nhau để web không bị lỗi đồng bộ.

## ĐỢT 30/11 TỐI — gắn module vào trang chính (up đè file cũ)
UP đè: index.html · danh_gia_tang.html · kho_3D_three.html · kho_bosung.js · kho_version.js · QUY_UOC_SKU.md · HOP_DONG_ACC_PHU_v2.md (nếu có trên repo)
UP mới: di_kem.js · co_van_vi_tri.html · trang_chu.html · ke_hoach_vu_tru.html · vu_tru_bo_sung_nhap.html (nháp)
Giữ nguyên trên repo (kho_3D_three.html tải khi bật ⚡): dien_kho_NHAP.js · dien_kho_3D_nhap.html (link "bản điện 3D riêng")
Backup bản cũ: /tmp (index_pre_wire, k3d_pre_wire, dgt_pre) — nếu cần quay lại bác gửi lại.
Cách xem: mở trang chủ `trang_chu.html` (có nút 🏠 ở index.html); thẻ vật tư KK-0154 / KK-0153 có khối "🔗 Đi kèm"; kho_3D_three.html → ☰ Menu → ⚡ Điện kho (hoặc #dien=1).


## ĐỢT 01/12 SÁNG (nháp + gắn nhẹ)
UP đè: index.html (huy hiệu Twin Pack) · di_kem.js · trang_chu.html (nút 🌌 Thiên hà, thẻ mới; đã bỏ chữ NHÁP) · kho_version.js
UP mới (nháp, song song): hologram_v2.html · kho_3D_three_v3.html · nha_huan_luyen_nhap.html · phieu_khan_cap_nhap.html · kho_thien_ha.js
KHÔNG UP: DOI_CHIEU_WMS_PHONG_QA.md (nội bộ; cân nhắc), mọi ảnh/ghi chú WMS
Thử: hologram_v2.html#KK-0153 (nút Tách rời) · kho_3D_three_v3.html (☰ Menu: 🧍 Góc nhìn thứ 3, 🗺 Từ trên xuống; đường chỉ dẫn laser) · trang chủ nút 🌌

## 01/12 sáng (thử thách con ong)
UP mới (nháp): hologram_ong_max.html — mở trực tiếp, chưa gắn vào trang nào.

## 01/12 06:00 nền Thiên hà
UP đè: kho_thien_ha.js · index.html · kho_version.js (trang_chu.html đã gửi trước, giữ nguyên). Ảnh nền (nếu có): img/thien_ha.jpg

## 01/12 06:30 linh vật
UP mới (nháp): linh_vat.html · hologram_ong_max.html (nếu chưa up). UP đè: trang_chu.html · kho_version.js
Xem: linh_vat.html (màn hình chờ: linh_vat.html?splash=1 tự vào trang chủ sau 8 giây)

## 01/12 09:55 · sửa nền Thiên hà
- kho_thien_ha.js (THAY BẢN CŨ)
- kho_version.js

## 01/12 10:30 · Phi thuyền
- spaceship_mode.html (MỚI, nháp)
- trang_chu.html (thêm thẻ 🚀)
- kho_version.js
- (đã up trước đó: kho_thien_ha.js bản sửa)

## 01/12 11:00 · Vườn thú cưng
- cam_nang_pets.html (MỚI, nháp)
- trang_chu.html (thêm thẻ 🐾)
- kho_version.js

## 01/12 16:40 · làm tiếp việc nhóm 3
THAY BẢN CŨ: spaceship_mode.html, linh_vat.html, kho_3D_three_v3.html, index.html, cam_nang_pets.html, trang_chu.html, kho_version.js
MỚI: tu_dien.html, fefo_nhap.html

## 01/12 21:10 · quy trình ảnh 3 box 13-15 (KK theo nhãn)
CÔNG CỤ (để trong ~/Desktop/Kho_2026/, KHÔNG up GitHub): xu_ly_anh_theo_nhan.sh, PHIEU_GIAO_VIEC_NAP_3_BOX_13_14_15.md

## 02/12 11:40 · sửa quạt hút + giao diện
THAY BẢN CŨ: dien_kho_NHAP.js, kho_version.js, index.html, index_plus.js, kho_3D_three_v3.html, kho_3D_three.html, dien_kho_3D_nhap.html, spaceship_mode.html

## 02/12 12:40 — NHÁP lấy nhiều món một chuyến
- `lay_hang_nhap.html` (MỚI, nháp) — chọn nhiều KK, sắp thứ tự ô đi qua ngắn nhất theo đường hành lang thật; không trừ tồn.
- `kho_version.js` (ghi đè)

## 02/12 13:10 — làm nốt việc tồn
- `kho_perf.js` (MỚI) — tự giảm độ nét khi FPS < 40
- `spaceship_mode.html` (ghi đè) — `#route=A,B,C` bay nhiều điểm, nút "✔ Đã lấy → bay tới…"
- `kho_3D_three_v3.html` (ghi đè) — nạp kho_perf.js
- `lay_hang_nhap.html` (ghi đè) — thêm ETA + nút 🚀 Bay cả lộ trình
- `trang_chu.html` (ghi đè) — thẻ 🧺 Lấy nhiều món
- `kho_version.js` (ghi đè)

## 02/12 23:55 — script ảnh
- `xu_ly_anh_theo_nhan.sh` (ghi đè) — thêm TAM_PX / TAM_Q cho bước ep
- `kho_version.js` (ghi đè)

## 03/12 07:10 — nạp ô F1.1.1.13
- `kho_bosung.js` (ghi đè) — thêm KK-0167…0176
- `index.html` (ghi đè) — khai báo ô F1.1.1.13 (IMG_LOC, GALLERY, GALLERY_PAGE)
- `gallery_F1_1_1_13.html` (MỚI)
- `kho_version.js` (ghi đè)
- `DE_XUAT_SKU_F1_1_1_13.md` (tham khảo, KHÔNG cần up)
- Ảnh: kéo thư mục `_ra/img/F1_1_1_13` vào `img/`

## 03/12 08:45 — nhãn thùng 13
- `Nhan_thung_F1.1.1.13_v1_QRlink.docx` (MỚI, in dán — KHÔNG cần up GitHub)

## 03/12 12:05 — lấy nhiều món
- `lay_hang_nhap.html` (ghi đè) — thêm ô tick "tính cả quãng quay về cửa"
- `kho_version.js` (ghi đè)

## 03/12 12:40 — NHÁP hướng dẫn tân thủ (Coach Marks)
- `onboarding_tour.js` (MỚI)
- `index_tour_nhap.html` (MỚI, bản sao index.html + 1 dòng nạp onboarding_tour.js; mở với ?tour=1)
- `kho_version.js` (ghi đè)

## 03/12 13:10 — nháp tour
- `onboarding_tour.js` (ghi đè) — thêm nút "Chạy lại hướng dẫn" trong Cẩm nang
- `kho_version.js` (ghi đè)

## 03/12 13:40 — nháp tìm kiếm nâng cấp (song song, KHÔNG đè index.html)
- `tim_nang_cap.js` (mới)
- `index_tim_nhap.html` (mới) — test tại /index_tim_nhap.html
- `kho_version.js` (ghi đè)

## 03/12 19:05 — nháp phân loại phòng ban KTBT/QA (song song)
- `kho_phanloai_QA.js` (mới) — lớp phụ KK→nhóm, KHÔNG sửa data.js
- `tim_nang_cap.js` (ghi đè) — thêm ô lọc "Phân loại phòng ban"
- `index_tim_nhap.html` (ghi đè)
- `PHAN_LOAI_QA_NHAP.csv` (để Lợi/QA duyệt, không cần up)
- `kho_version.js` (ghi đè)

## 03/12 23:59 — nháp "làm hết" (Grok/cô): ngắm cảnh, bảng Hành tinh, hướng dẫn LOL có ví dụ (song song, KHÔNG đè file thật)
- `spaceship_ngam_nhap.html` (mới) — nút 🎬 Ngắm cảnh
- `cum_ke_panel.js` (mới) — bảng Hành tinh bên phải cụm kệ
- `onboarding_tour.js` (ghi đè) — hướng dẫn riêng từng trang + dòng Ví dụ + nút 🎓 nổi ở trang ngoài index
- `index_tim_nhap.html` (ghi đè) — gộp tìm nâng cấp + phân loại + hướng dẫn + bảng Hành tinh (cần kèm `tim_nang_cap.js`, `kho_phanloai_QA.js` đã gửi trước)
- `trang_chu_nhap.html`, `quan_tri_nhap.html` (mới) — bản nháp có hướng dẫn
- `lay_hang_nhap.html` (ghi đè) — thêm hướng dẫn
- `kho_version.js` (ghi đè)

## 04/12 01:00 — GỘP BẢN CHÍNH + âm thanh + hướng dẫn mọi module + vũ trụ sống (gói goi_up_04-12.zip)
- `index.html` (GHI ĐÈ — bản chính đã gộp: tìm nâng cấp, phân loại QA, bảng Hành tinh, hướng dẫn, âm thanh). Bản cũ lưu ở `index_truoc_gop_04-12.html` (đường lui). `index_tim_nhap.html` giữ làm dự phòng.
- `tim_nang_cap.js`, `kho_phanloai_QA.js`, `cum_ke_panel.js`, `kho_sfx.js` (mới/ghi đè)
- `onboarding_tour.js` (ghi đè — hướng dẫn cho 20+ trang)
- Các trang đã thêm 1 dòng nạp hướng dẫn: trang_chu, quan_tri, hologram, tu_dien, kho_3D_three, linh_vat, tim_duong, thong_ke_tra_cuu, co_van_vi_tri, fefo_nhap, ke_hoach_vu_tru, khu_tu_tri_nhap, danh_gia_tang, cam_nang_pets, vat_tu_qua_khu, tim_kiem_nhap, nha_huan_luyen_nhap, phieu_khan_cap_nhap, vu_tru_bo_sung_nhap, lay_hang_nhap
- `spaceship_ngam_nhap.html` (NHÁP: ngắm cảnh không qua cổng, thang tốc độ ánh sáng, vũ trụ sống ở F1, âm thanh)
- `kho_version.js` (ghi đè)
