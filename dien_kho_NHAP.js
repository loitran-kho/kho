/* dien_kho_NHAP.js — TÀI LIỆU THAM KHẢO về điện kho (Lợi cung cấp 29/11/2026). KHÔNG phải bản vẽ điện chính thức; Lợi không phải dân điện;
   bản vẽ thiết kế gốc chưa rõ ai giữ. src: 'Lợi' = Lợi nói rõ vị trí · 'ước' = Acc1 ước toạ độ từ lời kể/3D hiện có · 'đoán' = tiên đoán chưa xác minh.
   Toạ độ mm: x Tây→Đông, y Bắc→Nam (y=0 vách Bắc, y=7615 vách Nam), z từ sàn. Cửa cuốn ở vách Nam, x≈9635 (KG.O). */
window.DIEN_NODES=[
 {id:'N01',n:'Tủ phân phối chính',g:'Nguồn',x:5765,y:-900,z:1500,src:'Lợi',note:'NẰM NGOÀI kho, sau vách Bắc. Vị trí x (dọc vách) CHƯA RÕ — tạm đặt giữa vách.'},
 {id:'N02',n:'Quạt hút vách Bắc',g:'Thông gió',x:1995,y:0,z:3500,src:'ước',note:'Theo mô hình 3D hiện có (cạnh tấm lọc giữa F9–F8). Ống gió chạy sang nhà giặt kế bên, KHÔNG vào kho.'},
 {id:'N03',n:'Camera vách Bắc (3D hiện có)',g:'An ninh',x:3095,y:0,z:4000,src:'ước',note:'Số camera đã chốt riêng, không vẽ ở đây ngoài camera này.'},
 {id:'N04',n:'Tấm lọc gió vách Bắc',g:'Thông gió',x:3095,y:0,z:3500,src:'ước',note:'Không có điện (lưới lọc) — vẽ để định vị.'},
 {id:'N05',n:'Tấm lọc gió trên F12.3 (vách Nam)',g:'Thông gió',x:2500,y:7615,z:3200,src:'Lợi',note:'Lợi đo: rộng 1800, cách tường Tây 1,6 m.'},
 {id:'N06',n:'Tấm lọc trên cửa cuốn',g:'Thông gió',x:9635,y:7615,z:3300,src:'ước',note:''},
 {id:'N07',n:'Cửa cuốn + động cơ',g:'Cửa cuốn',x:9635,y:7615,z:2800,src:'Lợi',note:'Động cơ gần mép trên cửa; hộp thu điều khiển "YH" (ảnh).'},
 {id:'N08',n:'Hộp nút Lên/Xuống/Dừng + CB ngắt (ngoài cửa)',g:'Cửa cuốn',x:11000,y:7700,z:1500,src:'Lợi',note:'Ngoài kho cạnh cửa cuốn. Bên Đông hay Tây cửa CHƯA RÕ.'},
 {id:'N09',n:'Hộp contactor + rơ-le nhiệt (trong kho)',g:'Cửa cuốn',x:8000,y:7300,z:2605,src:'Lợi',note:'Trên F12.1.7, gần động cơ cửa cuốn. 2 khởi động từ TeSys LC1D09/LC1D18, 2 rơ-le nhiệt LRD10/LRD12. Lợi: gắn với cả hệ thống điện trong kho.'},
 {id:'N10',n:'Bàn làm việc / máy tính / máy in nhãn',g:'Văn phòng',x:11000,y:500,z:750,src:'Lợi',note:'Góc Đông Bắc.'},
 {id:'N11',n:'Ổ cắm vách Bắc (dưới F2.2 tầng 1)',g:'Ổ cắm',x:9795,y:0,z:300,src:'Lợi',note:'Âm tường, thấp, giữa vách Bắc gần F2.2 tầng 1.'},
 {id:'N12',n:'Ổ cắm vách Nam (sau F12.1 tầng 1)',g:'Ổ cắm',x:7885,y:7615,z:350,src:'ước',note:'Khe sau F12.1, cao ≈ tầng 1, cách cửa ra vào ~50 cm (x ước theo bề rộng cửa giả định 2,5 m).'},
 {id:'N13',n:'Đầu báo / chuông (bán cầu) #1',g:'Phòng cháy',x:4800,y:3800,z:3400,src:'ước',note:'Hai thiết bị nửa cầu ở trung tâm trần (Lợi quên chức năng; ảnh đầu báo khói khớp).'},
 {id:'N14',n:'Đầu báo / chuông (bán cầu) #2',g:'Phòng cháy',x:6800,y:3800,z:3400,src:'ước',note:''}
];
/* Hai kịch bản TIÊN ĐOÁN cấu trúc (không phải sự thật đã xác minh). grp = mạch mà nút thuộc về trong kịch bản đó. */
window.DIEN_KB={
 A:{ten:'A · Bài bản "vip-pro" (tưởng tượng)',mo:'Tủ chính chia nhánh có nhãn: chiếu sáng, ổ cắm (RCBO chống giật riêng), quạt, cửa cuốn, an ninh–báo cháy (nguồn dự phòng). Dây đi máng riêng sát trần theo chu vi, ống gió/dây không lẫn. Có đồng hồ đo dòng từng nhánh để tiên đoán sức khỏe.',
  grp:{N02:'F1 · Quạt',N07:'D1 · Cửa cuốn',N08:'D1 · Cửa cuốn',N09:'D1 · Cửa cuốn',N10:'P2 · Ổ cắm văn phòng',N11:'P1 · Ổ cắm kho',N12:'P1 · Ổ cắm kho',N03:'S1 · An ninh–báo cháy',N13:'S1 · An ninh–báo cháy',N14:'S1 · An ninh–báo cháy'},
  lines:'Trục máng sát trần chạy theo chu vi từ tủ chính; nhánh lên/xuống thiết bị theo đường vuông góc.'},
 B:{ten:'B · Tạm đáp ứng, mở rộng dần (thực tế thường gặp)',mo:'Điện được thêm theo từng nhu cầu: một số thiết bị chung CB; hộp contactor trong kho đóng/ngắt cả cụm tải trong kho; ổ cắm nối từ nhánh sẵn có; ống luồn rẽ theo đường ngắn nhất; ít nhãn. Khó biết mạch nào cấp thiết bị nào nếu chưa lần dây.',
  grp:{N02:'M1 · Chung (qua hộp contactor?)',N07:'M2 · Cửa cuốn',N08:'M2 · Cửa cuốn',N09:'M1 · Chung (qua hộp contactor?)',N10:'M3 · Văn phòng + ổ cắm Bắc?',N11:'M3 · Văn phòng + ổ cắm Bắc?',N12:'M1 · Chung (qua hộp contactor?)',N03:'M1 · Chung (qua hộp contactor?)',N13:'M1 · Chung (qua hộp contactor?)',N14:'M1 · Chung (qua hộp contactor?)'},
  lines:'Dây rẽ nhánh từ tủ chính theo đường ngắn nhất tới từng thiết bị; vài nhánh chung.'}
};
