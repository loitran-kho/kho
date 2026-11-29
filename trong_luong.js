/* trong_luong.js — NƠI LỢI GHI SỐ KG. Không cần sửa data.js / Google Sheet.
   Quy tắc ghi:
   TT_OVR: số chắc chắn.  {kg: tổng cả dòng}  hoặc  {u: kg mỗi cái}.  src: 'nhãn' | 'cân' | 'model' (tra mạng).
   TT_CAM: cảm nhận bằng tay. Viết "nhẹ tênh", "nặng trịch", "khoảng 2kg" (cả dòng) hoặc "0.5kg/cái" (mỗi cái). */
window.TT_OVR={
 /* F1.1.1.12: lấy G.W (cả hộp) ghi trên nhãn/hộp — thay cho ước kích thước × thép (trước ≈26 kg, sai) */
 'KK-0157':{u:0.5,src:'nhãn hộp ghi tay GW=0.5 kg/hộp (1 hộp; in G.W đọc 0,3?)',conf:'vừa'},
 'KK-0158':{kg:1.6,src:'nhãn G.W 1,6 kg (bộ 2 cụm)',conf:'cao'},
 'KK-0159':{u:0.15,src:'ước: van điện từ MHE4 ~0,1 kg + hộp (chưa cân)',conf:'thấp'},
 'KK-0160':{u:1.0,src:'nhãn G.W 1 kg/box (giả định mỗi cái 1 hộp)',conf:'vừa'},
 'KK-0161':{kg:1.2,src:'nhãn G.W 1,2 kg',conf:'cao'},
 'KK-0162':{u:0.6,src:'nhãn G.W 0,6 kg/box',conf:'vừa'},
 'KK-0163':{u:0.2,src:'nhãn G.W 0,2 kg/box',conf:'vừa'},
 'KK-0164':{kg:0.2,src:'nhãn G.W 0,2 kg',conf:'cao'},
 'KK-0165':{u:0.2,src:'nhãn G.W 0,2 kg/box',conf:'vừa'},
 /* ── 30/11/2026: sửa số kg ô F1.1.1.11 (trước đây tính nhầm kích thước HỘP ĐỰNG × thép ⇒ ≈80 kg). Số dưới đây là ƯỚC (thấp), chờ cân thật ── */
 'KK-0153':{u:0.6,src:'ước theo loại: bộ lọc+đồng hồ+giá đỡ ~0,6 kg/bộ (chưa cân)',conf:'thấp'},
 'KK-0154':{u:0.5,src:'ước theo loại: bộ lọc+đồng hồ ~0,5 kg/bộ (chưa cân)',conf:'thấp'},
 'KK-0155':{u:1.2,src:'ước theo loại: van góc DN15 inox có đầu khí ~1,2 kg (chưa cân)',conf:'thấp'},
 'KK-0156':{kg:0.2,src:'nhãn túi zip ghi tay "GW=0.2" (cả 3 cái)',conf:'vừa'},
 /* 'KK-0001':{kg:8,src:'nhãn'}, */
 /* ── Tra mạng 28/11/2026 (luật vật tư lạ: conf 'cao' = datasheet hãng; 'vừa' = nguồn gián tiếp). Mỗi cái, đơn vị kg ── */
 'KK-0145':{u:0.044,src:'Festo datasheet 153133 QST-16: 44 g',conf:'cao'},
 'KK-0143':{u:0.011,src:'Festo datasheet 153129 QST-6: 11 g',conf:'cao'},
 'KK-0142':{u:0.048,src:'Spec Festo QSY-16-12 (190708): 48 g, bản đăng ở nhà phân phối',conf:'vừa'},
 'KK-0152':{u:0.80,src:'Festo datasheet 192312: 720 g + đồng hồ PAGN-40 ≈80 g (theo datasheet PAGN-P-40-1M-G14, bản tương đương) — chưa gồm hộp',conf:'vừa'},
};
window.TT_CAM={
 /* 'KK-0043':'nhẹ tênh', 'KK-0050':'khoảng 2kg', */
 /* Lợi ước bằng tay 28/11/2026 (độ tin cậy THẤP, chờ cân thật): van DN40 "3~4 kg/cái" → ghi giữa khoảng; van DN15 "1~1,5 kg/cái" */
 'KK-0149':'3.5kg/cái',
 'KK-0150':'3.5kg/cái',
 'KK-0151':'1.25kg/cái',
};
