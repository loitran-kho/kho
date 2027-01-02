# Bàn giao - 01/01/2027

## Acc phụ, đợt 2 (sau PR #146)
- File: hologram.html (khuôn curoa/cảm biến/nút bấm/đồng hồ, phân cấp 3 nút), index.html (cảnh báo thu 1 dòng), kho_version.js.
- Chưa làm: gom màu toàn trang. Chưa thử Safari/iPhone.

## Acc phụ: Hologram + ảnh thẻ (chưa push, chưa mở PR)
- File: hologram.html (khuôn que hàn/xi lanh/bạc đạn, ô nhập 2 cột), trai_nghiem.js (khe ảnh trống dùng tạm ảnh đại diện, có ghi chú), kho_version.js.
- Khuôn là hình phác họa; số que trong hộp không phải số lượng thật.
- Còn lại: khuôn dây curoa, cảm biến, nút bấm, đồng hồ; cắt ảnh tem in trên thân; thử iPhone.
- Gốc: main 8b9b068 (sau PR #143). Chưa push, chưa mở PR.
- File: mandala_gon.js (mới), mandala_kho.html (thêm 1 thẻ script), kho_version.js (đổi dòng V).
- Đã kiểm: cú pháp JS. Chưa kiểm trên trình duyệt / 390px.
- Còn lại: bottom sheet riêng cho 4 chip lọc; thử trên iPhone; kiểm PR đang mở trước khi merge.
- Xem trang cũ: mandala_kho.html?day=du. Gỡ hẳn: bỏ thẻ script mandala_gon.js.

## Bản sửa sau PR #144
- Sửa: Mandala lên đầu tab; thanh dưới không lệch trái; nút Đóng ẩn đúng; nút ⛶ xuống góc dưới.
- Đã thử Chromium giả lập 375x640 (không phải Safari thật). Chưa thử màn Mức nước, Công cụ, các bảng trượt.

## 01/01/2027 - sửa bố cục điện thoại (chưa push, chưa mở PR)
- Gốc: main 1107465 (sau PR #148). Nhánh đề xuất: mobile-fix-0101.
- File: mobile_fix.js (mới), index.html (nạp mobile_fix.js, viewport-fit=cover, sửa CSS .dlb), hologram.html (chặn chèn HTML ở "Không thấy mã").
- Có: thanh đáy 5 nút, ô tìm lên đầu, "Bộ lọc nâng cao", F1.1 vừa 390px + chú giải 4 màu, Ki thu gọn, chân trang 2 cột.
- Đã thử: Chromium 390px, dữ liệu data.js (chặn mạng). Chưa thử Safari/iPhone và Google Sheets.
- Còn lại: gọn dãy nút đầu trang Tra cứu; các lỗi Graphify mục 3, 4, 5; các ý tưởng Pro HUD (Copilot, ô nhập Hologram).
- Gỡ: bỏ thẻ script mobile_fix.js trong index.html. Xem bố cục cũ: index.html?goc=1

## Trang Tra cứu gọn (làm trên main f30ba66)
- File: index_gon.js (mới), index.html (thêm 1 thẻ script, sau mobile_fix.js), kho_version.js.
- Màn đầu: tìm kiếm, bộ lọc, nút Mục lục kiểm kê, nút Công cụ, bản đồ. Nút ☰ mở các nút HUD.
- Đã thử Chromium 375x640: màn đầu, mở mục lục, tìm "que hàn". Chưa thử Safari thật, nút Công cụ và ☰.
- Xem trang cũ: index.html?tc=1&goc=1
- Lưu ý: repo có file thừa "kho_version .js" (tên có dấu cách).
