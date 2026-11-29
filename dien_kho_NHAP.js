/* dien_kho_NHAP.js — TÀI LIỆU THAM KHẢO về điện kho (Lợi cung cấp 29/11/2026). KHÔNG phải bản vẽ điện chính thức; Lợi không phải dân điện;
   bản vẽ thiết kế gốc chưa rõ ai giữ. src: 'Lợi' = Lợi nói rõ vị trí · 'ước' = Acc1 ước toạ độ từ lời kể/3D hiện có · 'đoán' = tiên đoán chưa xác minh.
   Toạ độ mm: x Tây→Đông, y Bắc→Nam (y=0 vách Bắc, y=7615 vách Nam), z từ sàn. Cửa cuốn ở vách Nam, x≈9635 (KG.O). */
window.DIEN_NODES=[
 {id:'N01',n:'Tủ phân phối chính',g:'Nguồn',x:5765,y:-900,z:1500,src:'Lợi',note:'NẰM NGOÀI kho, sau vách Bắc. Vị trí x (dọc vách) CHƯA RÕ — tạm đặt giữa vách.'},
 {id:'N02',n:'Quạt hút #1 — trên F11.2.7 (vách Bắc)',g:'Thông gió',x:520,y:0,z:3800,src:'Lợi',note:'Lợi 29/11: có 2 quạt hút; cái này nằm trên tầng kệ F11.2.7 (vách Bắc). Độ cao z ước. Ống gió chạy sang nhà giặt kế bên, KHÔNG vào kho.'},
 {id:'N15',n:'Quạt hút #2 — trên F2.2.7 (vách Bắc)',g:'Thông gió',x:9795,y:0,z:3800,src:'Lợi',note:'Lợi 29/11: quạt thứ hai nằm trên tầng kệ F2.2.7 (vách Bắc). Độ cao z ước.'},
 {id:'N03',n:'Camera hành lang HL-B',g:'An ninh',x:3095,y:0,z:4000,src:'ước',note:'Lợi 29/11: mỗi hành lang 1 camera; F12 có 2. Gắn vách Bắc ở giữa hành lang (vị trí/độ cao ước).'},
 {id:'N16',n:'Camera hành lang HL-A',g:'An ninh',x:1157,y:0,z:4000,src:'ước',note:'Mỗi hành lang 1 camera (Lợi 29/11). Vị trí ước.'},
 {id:'N17',n:'Camera hành lang HL-C',g:'An ninh',x:5095,y:0,z:4000,src:'ước',note:'Mỗi hành lang 1 camera. Vị trí ước.'},
 {id:'N18',n:'Camera hành lang HL-D',g:'An ninh',x:7095,y:0,z:4000,src:'ước',note:'Mỗi hành lang 1 camera. Vị trí ước.'},
 {id:'N19',n:'Camera hành lang HL-E',g:'An ninh',x:9095,y:0,z:4000,src:'ước',note:'Mỗi hành lang 1 camera. Vị trí ước.'},
 {id:'N20',n:'Camera hành lang HL-F',g:'An ninh',x:10390,y:0,z:4000,src:'ước',note:'Mỗi hành lang 1 camera. Vị trí ước (hành lang hẹp ~59 cm).'},
 {id:'N21',n:'Camera hành lang F12 #1',g:'An ninh',x:2600,y:6240,z:4500,src:'ước',note:'Hành lang F12 có 2 camera (Lợi 29/11). Vị trí dọc hành lang ước, treo sát trần.'},
 {id:'N22',n:'Camera hành lang F12 #2',g:'An ninh',x:6400,y:6240,z:4500,src:'ước',note:'Camera thứ hai của hành lang F12. Vị trí ước.'},
 {id:'N07',n:'Cửa cuốn + động cơ',g:'Cửa cuốn',x:9635,y:7615,z:2800,src:'Lợi',note:'Động cơ gần mép trên cửa; hộp thu điều khiển "YH" (ảnh).'},
 {id:'N08',n:'Hộp nút Lên/Xuống/Dừng + CB ngắt (ngoài cửa)',g:'Cửa cuốn',x:8000,y:7700,z:1500,src:'Lợi',note:'Ngoài kho cạnh cửa cuốn, bên TRÁI khi nhìn từ ngoài vào (Lợi 29/11) = phía Tây của cửa. Khoảng cách x ước (cửa giả định rộng 2,5 m).'},
 {id:'N09',n:'Hộp contactor + rơ-le nhiệt (trong kho)',g:'Cửa cuốn',x:8000,y:7300,z:2605,src:'Lợi',note:'Trên F12.1.7, gần động cơ cửa cuốn. 2 khởi động từ TeSys LC1D09/LC1D18, 2 rơ-le nhiệt LRD10/LRD12. Lợi: gắn với cả hệ thống điện trong kho.'},
 {id:'N10',n:'Bàn làm việc / máy tính / máy in nhãn',g:'Văn phòng',x:10830,y:6500,z:750,xuong:[10985,5700,150],src:'Lợi',note:'Lợi 29/11: bàn gần cửa cuốn, KHÔNG nằm trong gầm kệ F1.2; có máy vi tính + máy in nhãn; dây điện kéo xuống gầm kệ F1. Lời Lợi nói "góc Đông Bắc" nhưng cửa cuốn ở vách Nam → tạm đặt phía Đông, ngay trước cửa, sau đầu F1.1 (CHỜ Lợi xác nhận vị trí).'},
 {id:'N11',n:'Ổ cắm vách Bắc (dưới F2.2 tầng 1)',g:'Ổ cắm',x:9795,y:0,z:300,src:'Lợi',note:'Âm tường, thấp, giữa vách Bắc gần F2.2 tầng 1.'},
 {id:'N12',n:'Ổ cắm vách Nam (sau F12.1 tầng 1)',g:'Ổ cắm',x:7885,y:7615,z:350,src:'ước',note:'Khe sau F12.1, cao ≈ tầng 1, cách cửa ra vào ~50 cm (x ước theo bề rộng cửa giả định 2,5 m).'},
 {id:'N13',n:'Đầu báo / chuông (bán cầu) #1',g:'Phòng cháy',x:2900,y:3800,z:4780,src:'ước',note:'Lợi 29/11: hai thiết bị nửa cầu phân bố XA nhau ở trung tâm trần. Gắn sát trần (độ cao theo trần đã sửa 29/11). Vị trí ước.'},
 {id:'N14',n:'Đầu báo / chuông (bán cầu) #2',g:'Phòng cháy',x:8700,y:3800,z:4780,src:'ước',note:'Thiết bị nửa cầu thứ hai, xa thiết bị #1 (Lợi 29/11). Vị trí ước.'},
 {id:'N23',n:'Hệ đèn chiếu sáng (ống LED dọc hành lang)',g:'Chiếu sáng',x:5765,y:3800,z:4770,src:'ước',note:'Ống LED 1200 dọc các hành lang giữa cột kệ (theo ảnh Lợi gửi và mô hình 3D chính). Số lượng/vị trí từng đèn ƯỚC; công tắc và mạch cấp CHƯA RÕ.'}
];
/* Hai kịch bản TIÊN ĐOÁN cấu trúc (không phải sự thật đã xác minh). grp = mạch mà nút thuộc về trong kịch bản đó. */
window.DIEN_KB={
 A:{ten:'A · Bài bản "vip-pro" (tưởng tượng)',mo:'Tủ chính chia nhánh có nhãn: chiếu sáng, ổ cắm (RCBO chống giật riêng), quạt, cửa cuốn, an ninh–báo cháy (nguồn dự phòng). Dây đi máng riêng sát trần theo chu vi, ống gió/dây không lẫn. Có đồng hồ đo dòng từng nhánh để tiên đoán sức khỏe.',
  grp:{N02:'F1 · Quạt',N07:'D1 · Cửa cuốn',N08:'D1 · Cửa cuốn',N09:'D1 · Cửa cuốn',N10:'P2 · Ổ cắm văn phòng',N11:'P1 · Ổ cắm kho',N12:'P1 · Ổ cắm kho',N03:'S1 · An ninh–báo cháy',N13:'S1 · An ninh–báo cháy',N14:'S1 · An ninh–báo cháy',N15:'F1 · Quạt',N16:'S1 · An ninh–báo cháy',N17:'S1 · An ninh–báo cháy',N18:'S1 · An ninh–báo cháy',N19:'S1 · An ninh–báo cháy',N20:'S1 · An ninh–báo cháy',N21:'S1 · An ninh–báo cháy',N22:'S1 · An ninh–báo cháy',N23:'L1 · Chiếu sáng'},
  lines:'Trục máng sát trần chạy theo chu vi từ tủ chính; nhánh lên/xuống thiết bị theo đường vuông góc.'},
 B:{ten:'B · Tạm đáp ứng, mở rộng dần (thực tế thường gặp)',mo:'Điện được thêm theo từng nhu cầu: một số thiết bị chung CB; hộp contactor trong kho đóng/ngắt cả cụm tải trong kho; ổ cắm nối từ nhánh sẵn có; ống luồn rẽ theo đường ngắn nhất; ít nhãn. Khó biết mạch nào cấp thiết bị nào nếu chưa lần dây.',
  grp:{N02:'M1 · Chung (qua hộp contactor?)',N07:'M2 · Cửa cuốn',N08:'M2 · Cửa cuốn',N09:'M1 · Chung (qua hộp contactor?)',N10:'M3 · Văn phòng + ổ cắm Bắc?',N11:'M3 · Văn phòng + ổ cắm Bắc?',N12:'M1 · Chung (qua hộp contactor?)',N03:'M1 · Chung (qua hộp contactor?)',N13:'M1 · Chung (qua hộp contactor?)',N14:'M1 · Chung (qua hộp contactor?)',N15:'M1 · Chung (qua hộp contactor?)',N16:'M1 · Chung (qua hộp contactor?)',N17:'M1 · Chung (qua hộp contactor?)',N18:'M1 · Chung (qua hộp contactor?)',N19:'M1 · Chung (qua hộp contactor?)',N20:'M1 · Chung (qua hộp contactor?)',N21:'M1 · Chung (qua hộp contactor?)',N22:'M1 · Chung (qua hộp contactor?)',N23:'M4 · Chiếu sáng (có thể chung nhánh?)'},
  lines:'Dây rẽ nhánh từ tủ chính theo đường ngắn nhất tới từng thiết bị; vài nhánh chung.'}
};
