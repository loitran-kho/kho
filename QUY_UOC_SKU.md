# QUY ƯỚC ĐẶT MÃ SKU — kho STELLA
Áp dụng cho TẤT CẢ vật tư từ lúc bắt đầu kiểm kê (KK-0001 trở đi). Người duyệt cuối: Trần Vũ Lợi. Cập nhật: 30/11/2026.

## 1. Hai loại mã, hai việc khác nhau
| Mã | Là gì | Đổi không? |
|----|-------|-----------|
| **KK-xxxx** | Số thứ tự của **một dòng kiểm kê** (một lần đếm một loại ở một ô, kèm lô, ngày, người kiểm) | Cấp một lần, không đổi, không tái dùng |
| **SKU** | Mã của **một loại vật tư** (một model/kích cỡ). Dùng để nối với WMS, đếm tồn theo loại, tra cứu | Giữ ổn định; chỉ gộp khi phát hiện trùng |

Vì vậy **số KK ≠ số SKU**. Một SKU có thể có nhiều KK (cùng model nằm ở nhiều ô, hoặc khác lô). Ví dụ: VC-0002 là máy tạo chân không VN-10-L… (Festo 532637), có 2 dòng kiểm kê KK-0164 (lô 05/2025) và KK-0165 (lô cũ L243).

## 2. Cấu trúc: `[2 chữ nhóm]-[4 chữ số]`
- **2 chữ**: viết tắt tiếng Việt của nhóm vật tư. Hai chữ in hoa đọc được ngay trên nhãn kệ, trên màn hình điện thoại, không cần tra bảng.
- **4 chữ số**: số thứ tự trong nhóm, bắt đầu 0001, chứa được 9.999 loại mỗi nhóm.
- Số **không mang ý nghĩa** (không mã hoá kích cỡ, hãng, vị trí). Lý do: hãng/kích cỡ/vị trí có thể đổi hay nhập sai; nếu nhét vào mã thì mỗi lần sửa phải đổi mã, đổ vỡ liên kết với WMS và các phiếu cũ. Những thông tin đó nằm ở cột riêng (Hãng, Model, Kích thước, Vị trí).
- Chỉ **thêm cột, không đổi 4 mã dùng chung** (KK, SKU, vị trí, số lượng).

## 3. Các nhóm hiện có
| Nhóm | Nghĩa | Ví dụ |
|------|-------|-------|
| QH | **Q**ue **H**àn | QH-0001 KISWEL KST-308 |
| XL | **X**i **L**anh | XL-0001 STNC TGC100X100-S |
| KN | **K**hí **N**én (phụ kiện, co, khoá…) | KN-0018 co khí nén Ø6 |
| VX | **V**an **X**iên / van góc (angle-seat) | VX-0001 Pneumax PVF63140-304 |
| VN | **V**an **N**hiệt | VN-0001 STNC ZF-40B |
| VD | **V**an **Đ**iều áp | VD-0001 Festo LR-3/8-D-I-MIDI |
| **VC** | **V**ac**C**um: máy tạo chân không (duyệt 30/11) | VC-0001 Festo VN-20-H-T6… |
| **XK** | **X**ử lý **K**hí: lọc / giảm áp / ngắt khí đầu nguồn (duyệt 30/11) | XK-0001 Festo MS6 (bộ 2 cụm) |
| **VT** | **V**an điện **T**ừ (duyệt 30/11) | VT-0001 Festo MHE4-MS1H |
| **CB** | **C**ảm **B**iến (duyệt 30/11) | CB-0001 Festo SDE3-D10M |

Lưu ý: tên model Festo bắt đầu bằng "VN-…" (máy tạo chân không VN-10, VN-20) là **tên model**, không phải mã SKU nhóm VN (Van Nhiệt). SKU luôn có dạng 2 chữ + dấu gạch + 4 số.

## 4. Luật đặt mã
1. **Mỗi loại vật tư một SKU.** Cùng model và kích cỡ thì dùng lại SKU cũ, kể cả khác lô, khác ô, khác ngày nhập (khác lô thể hiện ở cột Mã lô / NSX).
2. **Bộ ghép liền** (không tách khi dùng) là **một SKU**, vd XK-0001 = MS6-EM1-1/2 + MS6-LFR-1/2 (KK-0158).
3. **Nhóm mới** chỉ do Acc1 đề xuất và **Lợi duyệt**. Acc nhập liệu không tự lập nhóm.
4. **SKU tạm** (dạng `TAM-xxxx`, hoặc mã do AI nhập liệu đặt) chỉ tồn tại tới khi Acc1 rà và Lợi duyệt; sau đó **thay hẳn** bằng SKU thật, ghi chú trong cột Ghi chú dòng đó.
5. Vật tư chưa nhận dạng được (vd KK-0156 "vật tư vô danh") **giữ SKU tạm** cho tới khi xác định, không đặt bừa.
6. SKU đã dùng thì **không tái sử dụng** cho loại khác.

## 5. Quyết định duyệt 30/11/2026 (box F1.1.1.12 và KK-0166)
| SKU | Dòng KK | Lý do |
|-----|---------|-------|
| VC-0001 | KK-0157 | Festo VN-20-H-T6-PQ4-VQ5-RO2-M (532656) |
| VC-0002 | KK-0164 + KK-0165 | Cùng model VN-10-L-T3-PQ2-VQ2-RO1-M (532637), khác lô → **chung 1 SKU** (luật 1) |
| XK-0001 | KK-0158 | Bộ 2 cụm MS6 ghép liền (luật 2) |
| XK-0002 | KK-0161 | Festo LFR-D-MIDI (186481) |
| VT-0001 | KK-0159 | Festo MHE4-MS1H-3/2G-1/4 (525187) |
| VT-0002 | KK-0162 | Festo VSVA-B-M52-MZD-D1-1T1L (543699) |
| VT-0003 | KK-0160 | Bürkert 6430 C (ren G1/4, Lợi xác nhận) |
| CB-0001 | KK-0163 | Festo SDE3-D10M-B-HQ4-2P-M8 (568665); "677000" là phụ kiện kèm |
| **QH-0004** | KK-0166 | Que hàn inox Yawata 308R Ø3.2×350 (lô 1122807305), đặt trong nhóm que hàn |

## 6. Đề xuất cho box F1.1.1.11 (CHƯA duyệt, chờ Lợi)
| Dòng | Đề xuất | Ghi chú |
|------|---------|---------|
| KK-0153 Mindman MAFR400-15A | XK-0003 | lọc + điều áp, cùng nhóm Xử lý khí |
| KK-0154 AirTAC AFC2000C1 | XK-0004 | tổ hợp lọc/điều áp (suy từ ảnh) |
| KK-0155 STNC ZF-15B DN15-304 | VN-0002 (nếu cùng loại với KK-0151) | **Cần Lợi xem**: KK-0151 gọi là "van nhiệt", KK-0155 trên hộp ghi "angle-seat valve" |
| KK-0156 giá đỡ chữ L Ø30 | giữ TAM-0156 | chưa xác định; suy luận là giá đỡ đi kèm KK-0154 |

## 7. SKU kế tiếp
QH-0005 · XL-0004 · KN-0111 · VX-0003 · VN-0003 · VD-0002 · VC-0003 · XK-0003 · VT-0004 · CB-0002
(KN: kiểm lại số lớn nhất trong Sheet trước khi cấp.)
