/* ngoai_quan.js — dữ liệu ngoại quan vật tư (NHÁP). Gộp 30/11/2026 từ Acc4 (công dụng: 152/152 dòng) + Acc3 (màu/bề mặt/vật liệu: 45/152 dòng, đợt 3 — còn tiếp).
   Dạng: NGOAI_QUAN['KK-0001']={mau,bm,vl,dung,tc3,tc4,nguon3,nguon4}. tc = Cao | Trung bình (giá trị kèm "?") | Cần xác nhận (giá trị để trống).
   Luật vật tư lạ: không bịa. Mỗi đợt Acc3 mới → Acc1 sinh lại file này từ CSV mới nhất (đợt sau gồm cả đợt trước). */
window.NGOAI_QUAN={
"KK-0001": {
"tc4": "Trung bình",
"dung": "Hàn thép không gỉ (inox 304) bằng que hàn hồ quang tay ?",
"nguon4": "https://www.airgas.com/product/Welding-Products/Filler-Metal/Stick-Electrode-%28SMAW%29/Stick-Electrode---Stainless-Steel/p/ESA251013207",
"tc3": "Trung bình",
"mau": "",
"bm": "",
"vl": "thép không gỉ (inox) ?",
"nguon3": "https://mail.newpages.asia/my/en/product/6032281/kiswel-kst-308l-aws-e308l-16/ (trang KST-308L cùng dòng Kiswel; chưa thấy trang riêng KST-308) | Màu sắc, bề mặt: Cần xác nhận"
},
"KK-0002": {
"tc4": "Trung bình",
"dung": "Hàn thép không gỉ (inox 304) bằng que hàn hồ quang tay ?",
"nguon4": "https://www.airgas.com/product/Welding-Products/Filler-Metal/Stick-Electrode-%28SMAW%29/Stick-Electrode---Stainless-Steel/p/ESA251013207",
"tc3": "Trung bình",
"mau": "",
"bm": "",
"vl": "thép không gỉ (inox) ?",
"nguon3": "https://mail.newpages.asia/my/en/product/6032281/kiswel-kst-308l-aws-e308l-16/ (trang KST-308L cùng dòng Kiswel; chưa thấy trang riêng KST-308) | Màu sắc, bề mặt: Cần xác nhận"
},
"KK-0003": {
"tc4": "Cao",
"dung": "Hàn thép mềm (thép carbon thấp), đặc biệt tấm mỏng, mọi tư thế hàn bằng que hàn hồ quang tay",
"nguon4": "https://www.kobelco-welding.jp/handbook/products/view/199/",
"tc3": "Cao",
"mau": "",
"bm": "bọc thuốc hàn rutile (titania cao)",
"vl": "lõi thép mềm (mild steel), thuốc bọc rutile",
"nguon3": "https://www.kobelco.co.jp/english/welding/files/kwt1998-01.pdf | Màu sắc: Cần xác nhận"
},
"KK-0004": {
"tc4": "Cần xác nhận",
"dung": "",
"nguon4": "",
"tc3": "Cần xác nhận",
"nguon3": ""
},
"KK-0005": {
"tc4": "Trung bình",
"dung": "Nối cong 90° ống khí nén Ø6 vào cổng ren ngoài của thiết bị ?",
"nguon4": "https://www.festo.com/us/en/p/push-in-fitting-id_QS",
"tc3": "Cần xác nhận",
"nguon3": ""
},
"KK-0006": {
"tc4": "Trung bình",
"dung": "Khóa tay đóng/mở đường ống khí nén Ø10 ?",
"nguon4": "https://ftp.festo.com/public/PNEUMATIC/SOFTWARE_SERVICE/Documentation/2023/US/HE_ENUS.PDF",
"tc3": "Cần xác nhận",
"nguon3": ""
},
"KK-0007": {
"tc4": "Cao",
"dung": "Nối thẳng ống khí nén Ø6 vào cổng ren ngoài của thiết bị, cắm nhanh",
"nguon4": "https://www.festo.com/us/en/p/push-in-fitting-id_QS",
"tc3": "Cao",
"mau": "vòng nhả xanh dương; thân đồng mạ niken",
"bm": "ren ngoài R1/8, lục giác ngoài SW12; mạ niken",
"vl": "thân đồng mạ niken; vòng nhả POM; phớt NBR; vấu giữ ống inox hợp kim cao",
"nguon3": "https://ftp.festo.com/public/PNEUMATIC/SOFTWARE_SERVICE/DataSheet/UK_UA/130675.pdf"
},
"KK-0008": {
"tc4": "Cao",
"dung": "Chỉnh tốc độ xi lanh khí nén (van tiết lưu một chiều) lắp thẳng trên ống khí nén Ø6",
"nguon4": "https://ftp.festo.com/public/pneumatic/SOFTWARE_SERVICE/Documentation/2023/US/GRLA-GRLZ_ENUS.PDF",
"tc3": "Cao",
"mau": "",
"bm": "núm chỉnh có khía",
"vl": "thân PA gia cường; vòng nhả POM; phớt NBR; vít chỉnh thép hợp kim cao",
"nguon3": "https://www.zoro.com/static/cms/enhanced_pdf/Affiliated%20Control%20Equipment%20Co%20Inc_193969xxc00155.pdf | Màu sắc: Cần xác nhận"
},
"KK-0009": {
"tc4": "Cao",
"dung": "Chỉnh tốc độ xi lanh khí nén (van tiết lưu đầu cắm nhanh, lắp thẳng trên ống khí nén)",
"nguon4": "https://www.smcusa.com/products/actuators/actuator-accessories/speed-controllers/as-w-built-in-one-touch-fitting/in-line-type~51787",
"tc3": "Cần xác nhận",
"nguon3": ""
},
"KK-0010": {
"tc4": "Cao",
"dung": "Chỉnh tốc độ xi lanh khí nén (van tiết lưu một chiều, cổng cong, lắp thẳng vào ren xi lanh)",
"nguon4": "https://ftp.festo.com/public/pneumatic/SOFTWARE_SERVICE/Documentation/2023/US/GRLA-GRLZ_ENUS.PDF",
"tc3": "Cao",
"mau": "",
"bm": "ren ngoài G1/8; núm chỉnh có khía + đai ốc khóa",
"vl": "bu-lông rỗng hợp kim nhôm; vít chỉnh inox hợp kim cao; khớp xoay kẽm đúc mạ chromate; vòng nhả POM; phớt NBR",
"nguon3": "https://www.zoro.com/static/cms/enhanced_pdf/Affiliated%20Control%20Equipment%20Co%20Inc_197581xx12faa4.pdf | Màu sắc: Cần xác nhận"
},
"KK-0011": {
"tc4": "Cao",
"dung": "Chỉnh tốc độ xi lanh khí nén (van tiết lưu một chiều, cổng cong, lắp thẳng vào ren xi lanh)",
"nguon4": "https://ftp.festo.com/public/pneumatic/SOFTWARE_SERVICE/Documentation/2023/US/GRLA-GRLZ_ENUS.PDF",
"tc3": "Trung bình",
"mau": "",
"bm": "ren ngoài; núm chỉnh có khía + đai ốc khóa ?",
"vl": "bu-lông rỗng nhôm ?; vít chỉnh inox ?; khớp xoay kẽm đúc ?; vòng nhả POM ?",
"nguon3": "https://www.zoro.com/static/cms/enhanced_pdf/Affiliated%20Control%20Equipment%20Co%20Inc_197581xx12faa4.pdf (model GRLA-1/8-QS-6-RS-D cùng dòng, chưa thấy trang QS-8) | Màu sắc: Cần xác nhận"
},
"KK-0012": {
"tc4": "Cao",
"dung": "Nối thẳng ống khí nén Ø6 vào ren ngoài R1/2 (đầu nối cắm nhanh thân đồng mạ niken)",
"nguon4": "https://ftp.festo.com/public/pneumatic/SOFTWARE_SERVICE/Documentation/2025/EN/NPQE_EN.PDF",
"tc3": "Trung bình",
"mau": "thân bạc ?; vòng nhả xanh dương",
"bm": "ren ngoài R1/2; mạ niken ?",
"vl": "thân đồng mạ niken ?; vòng nhả POM; phớt ren PTFE; phớt ống NBR",
"nguon3": "https://www.digikey.de/en/products/detail/festo-corporation/NPQE-D-R12-Q6-P5/28529277 ; https://ftp.festo.com/public/pneumatic/SOFTWARE_SERVICE/Documentation/2025/EN/NPQE_EN.PDF"
},
"KK-0013": {
"tc4": "Cao",
"dung": "Nối thẳng ống khí nén Ø6 vào cổng ren ngoài của thiết bị, cắm nhanh",
"nguon4": "https://www.festo.com/us/en/p/push-in-fitting-id_QS",
"tc3": "Cao",
"mau": "vòng nhả xanh dương; thân đồng mạ niken",
"bm": "ren ngoài R3/8, lục giác ngoài; mạ niken",
"vl": "thân đồng mạ niken; vòng nhả POM; phớt NBR; vấu giữ ống inox hợp kim cao",
"nguon3": "https://s3.amazonaws.com/tsisolutions/specifications/QS-3_8-6_Specifications.pdf"
},
"KK-0014": {
"tc4": "Trung bình",
"dung": "Nối thẳng hai đoạn ống khí nén cùng cỡ Ø6 (ống–ống) ?",
"nguon4": "https://www.festo.com/us/en/p/push-in-fitting-id_QS",
"tc3": "Cao",
"mau": "vòng nhả xanh dương; thân đồng mạ niken",
"bm": "mạ niken; kiểu xuyên vách (bulkhead)",
"vl": "thân đồng mạ niken; vòng nhả POM; phớt NBR; vấu giữ ống inox hợp kim cao",
"nguon3": "https://s3.amazonaws.com/tsisolutions/specifications/QSS-6-100_Specifications.pdf"
},
"KK-0015": {
"tc4": "Trung bình",
"dung": "Nối thẳng hai đoạn ống khí nén cùng cỡ Ø6 (ống–ống) ?",
"nguon4": "https://www.festo.com/us/en/p/push-in-fitting-id_QS",
"tc3": "Trung bình",
"mau": "vòng nhả xanh dương ?; thân đồng mạ niken ?",
"bm": "mạ niken ?; kiểu xuyên vách ?",
"vl": "thân đồng mạ niken ?; vòng nhả POM ?",
"nguon3": "https://s3.amazonaws.com/tsisolutions/specifications/QSS-6-100_Specifications.pdf (QSS-6-100 cùng dòng, khác quy cách đóng gói)"
},
"KK-0016": {
"tc4": "Trung bình",
"dung": "Nối thẳng ống khí nén vào cổng ren ngoài của thiết bị ?",
"nguon4": "https://www.festo.com/us/en/p/push-in-fitting-id_QS",
"tc3": "Cần xác nhận",
"nguon3": ""
},
"KK-0017": {
"tc4": "Trung bình",
"dung": "Nối thẳng ống khí nén vào cổng ren trong của thiết bị ?",
"nguon4": "https://www.festo.com/us/en/p/push-in-fitting-id_QS",
"tc3": "Cần xác nhận",
"nguon3": ""
},
"KK-0018": {
"tc4": "Cao",
"dung": "Chỉnh tốc độ xi lanh khí nén (van tiết lưu một chiều) lắp thẳng trên ống khí nén Ø6",
"nguon4": "https://ftp.festo.com/public/pneumatic/SOFTWARE_SERVICE/Documentation/2023/US/GRLA-GRLZ_ENUS.PDF",
"tc3": "Cao",
"mau": "",
"bm": "núm chỉnh có khía",
"vl": "thân PA gia cường; vòng nhả POM; phớt NBR; vít chỉnh thép hợp kim cao",
"nguon3": "https://www.zoro.com/static/cms/enhanced_pdf/Affiliated%20Control%20Equipment%20Co%20Inc_193969xxc00155.pdf | Màu sắc: Cần xác nhận"
},
"KK-0019": {
"tc4": "Cao",
"dung": "Chia/ghép ống khí nén Ø6 theo chữ Y",
"nguon4": "https://www.festo.com/us/en/p/push-in-fitting-id_QS",
"tc3": "Trung bình",
"mau": "vòng nhả xanh dương ?",
"bm": "",
"vl": "thân PBT ?; vòng nhả POM ?; phớt NBR ?; vấu giữ ống inox hợp kim cao ?",
"nguon3": "https://s3.amazonaws.com/tsisolutions/specifications/QSY-6-4_Specifications.pdf ; https://ftp.festo.com/public/PNEUMATIC/SOFTWARE_SERVICE/DataSheet/EN_GB/130629.pdf (QSY-6-4 và QSY-6H cùng dòng, chưa thấy trang QSY-6) | Bề mặt: Cần xác nhận"
},
"KK-0020": {
"tc4": "Cao",
"dung": "Nối cắm nhanh loại xoay, ống khí nén Ø6 vào cổng ren (thân xoay được nên ống ít bị xoắn)",
"nguon4": "https://ftp.festo.com/Public/PNEUMATIC/SOFTWARE_SERVICE/Documentation/2019/EN/NPQP_EN.PDF",
"tc3": "Cao",
"mau": "",
"bm": "ren ngoài R1/8, lục giác ngoài; đầu xoay 360°",
"vl": "thân PBT; vòng nhả POM; phớt NBR; vấu giữ ống inox hợp kim cao",
"nguon3": "https://www.festo.com/us/en/a/download-document/datasheet/153402 | Màu sắc: Cần xác nhận"
},
"KK-0021": {
"tc4": "Trung bình",
"dung": "Nối cong 90° ống khí nén Ø6 vào cổng ren trong của thiết bị ?",
"nguon4": "https://www.festo.com/us/en/p/push-in-fitting-id_QS",
"tc3": "Cần xác nhận",
"nguon3": ""
},
"KK-0022": {
"tc4": "Trung bình",
"dung": "Nối cong 90° ống khí nén Ø6 vào cổng ren ngoài của thiết bị ?",
"nguon4": "https://www.festo.com/us/en/p/push-in-fitting-id_QS",
"tc3": "Cần xác nhận",
"nguon3": ""
},
"KK-0023": {
"tc4": "Trung bình",
"dung": "Nối cong 90° ống khí nén Ø6 vào cổng ren ngoài của thiết bị ?",
"nguon4": "https://www.festo.com/us/en/p/push-in-fitting-id_QS",
"tc3": "Cần xác nhận",
"nguon3": ""
},
"KK-0024": {
"tc4": "Cao",
"dung": "Nối cong 90° hai đoạn ống khí nén cùng cỡ Ø4 (ống–ống), cắm nhanh",
"nguon4": "https://www.festo.com/se/en/a/download-document/datasheet/153075",
"tc3": "Trung bình",
"mau": "vòng nhả xanh dương ?",
"bm": "không ren; 2 đầu cắm ống Ø4, góc 90°",
"vl": "thân PBT ?; vòng nhả POM ?; phớt NBR ?",
"nguon3": "https://nz.rs-online.com/web/p/pneumatic-fittings/1216109/ ; https://www.festo.com/au/en/a/download-document/datasheet/130766 (nghi là bản QSL-4-100 đóng gói 100)"
},
"KK-0025": {
"tc4": "Trung bình",
"dung": "Chia đường ống khí nén Ø6 thành 2 nhánh (nối chữ T) ?",
"nguon4": "https://www.festo.com/us/en/p/push-in-fitting-id_QS",
"tc3": "Cần xác nhận",
"nguon3": ""
},
"KK-0026": {
"tc4": "Cao",
"dung": "Chỉnh tốc độ xi lanh khí nén (van tiết lưu một chiều, cổng cong, lắp thẳng vào ren xi lanh)",
"nguon4": "https://ftp.festo.com/public/pneumatic/SOFTWARE_SERVICE/Documentation/2023/US/GRLA-GRLZ_ENUS.PDF",
"tc3": "Cao",
"mau": "",
"bm": "ren ngoài M5; núm chỉnh có khía + đai ốc khóa; khớp xoay mạ chrome",
"vl": "khớp xoay kẽm đúc mạ chrome; vít chỉnh thép hợp kim cao; vòng nhả POM; phớt NBR",
"nguon3": "https://landefeld.com/shop/media/festo/datenblaetter/197578_en.pdf ; https://albeco.com.pl/en/product/Y4KS/pressure-regulator-grla-m5-qs-6-rs-d-festo.html | Màu sắc: Cần xác nhận"
},
"KK-0027": {
"tc4": "Trung bình",
"dung": "Nối thẳng ống khí nén Ø6 vào cổng ren ngoài của thiết bị, cắm nhanh ?",
"nguon4": "https://www.festo.com/us/en/p/push-in-fitting-id_QS",
"tc3": "Cần xác nhận",
"nguon3": ""
},
"KK-0028": {
"tc4": "Cao",
"dung": "Chỉnh tốc độ xi lanh khí nén (van tiết lưu một chiều, cổng cong, lắp thẳng vào ren xi lanh)",
"nguon4": "https://ftp.festo.com/public/pneumatic/SOFTWARE_SERVICE/Documentation/2023/US/GRLA-GRLZ_ENUS.PDF",
"tc3": "Cao",
"mau": "",
"bm": "ren ngoài G1/8; núm chỉnh có khía + đai ốc khóa",
"vl": "bu-lông rỗng hợp kim nhôm; vít chỉnh inox hợp kim cao; khớp xoay kẽm đúc mạ chromate; vòng nhả POM; phớt NBR",
"nguon3": "https://www.zoro.com/static/cms/enhanced_pdf/Affiliated%20Control%20Equipment%20Co%20Inc_197581xx12faa4.pdf | Màu sắc: Cần xác nhận"
},
"KK-0029": {
"tc4": "Trung bình",
"dung": "Nối ống khí nén Ø8 bằng đầu nối cắm nhanh thân có ren lưng (ren bắt vách) ?",
"nguon4": "https://www.festo.com/us/en/p/push-in-fitting-id_QS",
"tc3": "Cần xác nhận",
"nguon3": ""
},
"KK-0030": {
"tc4": "Cao",
"dung": "Van khóa tay đóng/mở (có xả khí) lắp thẳng trên ống khí nén Ø8",
"nguon4": "https://ftp.festo.com/public/PNEUMATIC/SOFTWARE_SERVICE/Documentation/2023/US/HE_ENUS.PDF",
"tc3": "Cao",
"mau": "",
"bm": "không ren; 2 đầu cắm ống Ø8",
"vl": "thân PBT gia cường; phớt NBR",
"nguon3": "https://ftp.festo.com/public/pneumatic/SOFTWARE_SERVICE/DataSheet/JA_JP/153476.pdf | Màu sắc: Cần xác nhận"
},
"KK-0031": {
"tc4": "Trung bình",
"dung": "Nối cong 90° ống khí nén Ø8 vào cổng ren ngoài của thiết bị ?",
"nguon4": "https://www.festo.com/us/en/p/push-in-fitting-id_QS",
"tc3": "Trung bình",
"mau": "vòng nhả xanh dương ?",
"bm": "ren ngoài R1/4",
"vl": "thân PBT ?; đầu ren đồng mạ niken ?; vòng nhả POM ?; phớt NBR ?",
"nguon3": "https://www.festo.com/gb/en/a/download-document/datasheet/153100 (QSLV-1/4-8-I cùng cỡ ren R1/4, ống Ø8; chưa thấy trang QSL-1/4-8-50)"
},
"KK-0032": {
"tc4": "Trung bình",
"dung": "Nối cong 90° ống khí nén Ø8 vào cổng ren ngoài của thiết bị ?",
"nguon4": "https://www.festo.com/us/en/p/push-in-fitting-id_QS",
"tc3": "Cần xác nhận",
"nguon3": ""
},
"KK-0033": {
"tc4": "Cao",
"dung": "Nối thẳng ống khí nén Ø8 vào ren ngoài R1/2 (đầu nối cắm nhanh thân đồng mạ niken)",
"nguon4": "https://ftp.festo.com/public/pneumatic/SOFTWARE_SERVICE/Documentation/2025/EN/NPQE_EN.PDF",
"tc3": "Trung bình",
"mau": "thân bạc ?; vòng nhả xanh dương ?",
"bm": "ren ngoài R1/2; mạ niken ?",
"vl": "thân đồng mạ niken ?; vòng nhả POM ?; phớt ren PTFE ?; phớt ống NBR ?",
"nguon3": "https://ftp.festo.com/public/pneumatic/SOFTWARE_SERVICE/Documentation/2025/EN/NPQE_EN.PDF (catalogue dòng NPQE; chưa thấy trang riêng Q8-P5)"
},
"KK-0034": {
"tc4": "Cao",
"dung": "Chỉnh tốc độ xi lanh khí nén (van tiết lưu một chiều, cổng cong, lắp thẳng vào ren xi lanh)",
"nguon4": "https://ftp.festo.com/public/pneumatic/SOFTWARE_SERVICE/Documentation/2023/US/GRLA-GRLZ_ENUS.PDF",
"tc3": "Trung bình",
"mau": "",
"bm": "ren ngoài; núm chỉnh có khía + đai ốc khóa ?",
"vl": "bu-lông rỗng nhôm ?; vít chỉnh inox ?; khớp xoay kẽm đúc ?; vòng nhả POM ?",
"nguon3": "https://www.zoro.com/static/cms/enhanced_pdf/Affiliated%20Control%20Equipment%20Co%20Inc_197581xx12faa4.pdf (model GRLA-1/8-QS-6-RS-D cùng dòng, chưa thấy trang QS-8) | Màu sắc: Cần xác nhận"
},
"KK-0035": {
"tc4": "Trung bình",
"dung": "Nối cong 90° hai đoạn ống khí nén cùng cỡ Ø8 (ống–ống) ?",
"nguon4": "https://www.festo.com/us/en/p/push-in-fitting-id_QS",
"tc3": "Cần xác nhận",
"nguon3": ""
},
"KK-0036": {
"tc4": "Trung bình",
"dung": "Nối thẳng ống khí nén Ø8 vào cổng ren ngoài của thiết bị, cắm nhanh ?",
"nguon4": "https://www.festo.com/us/en/p/push-in-fitting-id_QS",
"tc3": "Cần xác nhận",
"nguon3": ""
},
"KK-0037": {
"tc4": "Trung bình",
"dung": "Nối thẳng ống khí nén Ø8 vào cổng ren ngoài của thiết bị, cắm nhanh ?",
"nguon4": "https://www.festo.com/us/en/p/push-in-fitting-id_QS",
"tc3": "Cần xác nhận",
"nguon3": ""
},
"KK-0038": {
"tc4": "Cao",
"dung": "Khớp nối phao: nối đầu ty xi lanh với cơ cấu tải, bù lệch tâm",
"nguon4": "https://ftp.festo.com/Public/PNEUMATIC/SOFTWARE_SERVICE/Documentation/2026/EN_US/PISTON-ROD-ATTACHMENTS_ENUS.PDF",
"tc3": "Cao",
"mau": "",
"bm": "mạ kẽm; ren trong M8",
"vl": "vỏ và ống lót thép mạ kẽm; chốt bi thép thấm cacbon; đai ốc thép mạ kẽm",
"nguon3": "https://ftp.festo.com/public/pneumatic/SOFTWARE_SERVICE/DataSheet/EN_US/2062.pdf | Màu sắc: Cần xác nhận"
},
"KK-0039": {
"tc4": "Cần xác nhận",
"dung": "",
"nguon4": "",
"tc3": "Cao",
"mau": "vòng nhả xanh dương",
"bm": "ren ngoài R1/4; 2 cửa ra (bộ chia chữ L)",
"vl": "thân PBT",
"nguon3": "https://www.festo.com/es/es/a/download-document/datasheet/153215"
},
"KK-0040": {
"tc4": "Cao",
"dung": "Chân càng nối đầu ty xi lanh, để lắp xoay (khớp bản lề)",
"nguon4": "https://ftp.festo.com/Public/PNEUMATIC/SOFTWARE_SERVICE/Documentation/2026/EN_US/PISTON-ROD-ATTACHMENTS_ENUS.PDF",
"tc3": "Cao",
"mau": "",
"bm": "mạ kẽm; ren trong M6",
"vl": "ngàm, chốt, đai ốc thép mạ kẽm",
"nguon3": "https://ftp.festo.com/public/pneumatic/SOFTWARE_SERVICE/DataSheet/EN_US/3110.pdf | Màu sắc: Cần xác nhận"
},
"KK-0041": {
"tc4": "Trung bình",
"dung": "Nối ống khí nén Ø8 bằng đầu nối cắm nhanh thân có ren lưng (ren bắt vách) ?",
"nguon4": "https://www.festo.com/us/en/p/push-in-fitting-id_QS",
"tc3": "Cần xác nhận",
"nguon3": ""
},
"KK-0042": {
"tc4": "Cao",
"dung": "Nối thẳng ống khí nén Ø6 vào cổng ren ngoài của thiết bị, cắm nhanh",
"nguon4": "https://www.festo.com/us/en/p/push-in-fitting-id_QS",
"tc3": "Cao",
"mau": "vòng nhả xanh dương; thân đồng mạ niken",
"bm": "ren ngoài R1/4, lục giác ngoài AF14; mạ niken",
"vl": "thân đồng mạ niken",
"nguon3": "https://motionworld.com/assets/Festo-QS-1_4-6-Datasheet.pdf"
},
"KK-0043": {
"tc4": "Cao",
"dung": "Nối xuyên vách ống khí nén Ø10 qua tấm vách/vỏ tủ",
"nguon4": "https://www.smcworld.com/webcatalog/s3s/en-ae/list/KQ2-E",
"tc3": "Trung bình",
"mau": "trắng ?",
"bm": "kiểu xuyên vách; ren ngoài M20×1 ?",
"vl": "đồng thau (brass) ?",
"nguon3": "https://zoro.com/smc-bulkhead-union-10mm-tubextube-kq2e10-00a/i/G5000651 ; https://my.misumi-ec.com/vona2/detail/221006292587/ (hậu tố A = brass)"
},
"KK-0044": {
"tc4": "Trung bình",
"dung": "Nối cong 90° ống khí nén Ø10 vào cổng ren ngoài của thiết bị ?",
"nguon4": "https://www.festo.com/us/en/p/push-in-fitting-id_QS",
"tc3": "Cần xác nhận",
"nguon3": ""
},
"KK-0045": {
"tc4": "Trung bình",
"dung": "Nối ống khí nén Ø10 bằng đầu nối cắm nhanh thân có ren lưng (ren bắt vách) ?",
"nguon4": "https://www.festo.com/us/en/p/push-in-fitting-id_QS",
"tc3": "Cần xác nhận",
"nguon3": ""
},
"KK-0046": {
"tc4": "Trung bình",
"dung": "Nối cong 90° ống khí nén Ø10 vào cổng ren ngoài của thiết bị ?",
"nguon4": "https://www.festo.com/us/en/p/push-in-fitting-id_QS"
},
"KK-0047": {
"tc4": "Trung bình",
"dung": "Nối cong 90° ống khí nén Ø10 vào cổng ren ngoài của thiết bị ?",
"nguon4": "https://www.smcworld.com/webcatalog/s3s/en-ae/list/KQ2-E"
},
"KK-0048": {
"tc4": "Trung bình",
"dung": "Nối cong 90° ống khí nén Ø10 vào cổng ren ngoài của thiết bị ?",
"nguon4": "https://www.festo.com/us/en/p/push-in-fitting-id_QS"
},
"KK-0049": {
"tc4": "Trung bình",
"dung": "Nối cong 90° ống khí nén Ø10 vào cổng ren ngoài của thiết bị ?",
"nguon4": "https://www.smcworld.com/webcatalog/s3s/en-ae/list/KQ2-E"
},
"KK-0050": {
"tc4": "Cao",
"dung": "Nối cong 90° hai đoạn ống khí nén cùng cỡ Ø10 (ống–ống), cắm nhanh",
"nguon4": "https://www.festo.com/se/en/a/download-document/datasheet/153075"
},
"KK-0051": {
"tc4": "Trung bình",
"dung": "Nối thẳng ống khí nén Ø10 vào cổng ren ngoài của thiết bị, cắm nhanh ?",
"nguon4": "https://www.smcworld.com/webcatalog/s3s/en-id/list/KQ2-E"
},
"KK-0052": {
"tc4": "Trung bình",
"dung": "Nối thẳng ống khí nén Ø10 vào cổng ren ngoài của thiết bị, cắm nhanh ?",
"nguon4": "https://www.festo.com/us/en/p/push-in-fitting-id_QS"
},
"KK-0053": {
"tc4": "Cao",
"dung": "Nối cong 90° hai đoạn ống khí nén cùng cỡ Ø8 (ống–ống), cắm nhanh",
"nguon4": "https://www.festo.com/se/en/a/download-document/datasheet/153075"
},
"KK-0054": {
"tc4": "Trung bình",
"dung": "Nối thẳng ống khí nén Ø10 vào cổng ren ngoài của thiết bị, cắm nhanh ?",
"nguon4": "https://www.festo.com/us/en/p/push-in-fitting-id_QS"
},
"KK-0055": {
"tc4": "Trung bình",
"dung": "Nối thẳng ống khí nén Ø10 vào cổng ren ngoài của thiết bị, cắm nhanh ?",
"nguon4": "https://www.festo.com/us/en/p/push-in-fitting-id_QS"
},
"KK-0056": {
"tc4": "Trung bình",
"dung": "Nối thẳng ống khí nén Ø10 vào cổng ren ngoài của thiết bị, cắm nhanh ?",
"nguon4": "https://www.festo.com/us/en/p/push-in-fitting-id_QS"
},
"KK-0057": {
"tc4": "Cao",
"dung": "Nối thẳng ống khí nén Ø12 vào cổng ren ngoài của thiết bị, cắm nhanh",
"nguon4": "https://www.festo.com/us/en/p/push-in-fitting-id_QS"
},
"KK-0058": {
"tc4": "Cao",
"dung": "Nối thẳng ống khí nén Ø12 vào cổng ren ngoài của thiết bị, cắm nhanh",
"nguon4": "https://www.festo.com/us/en/p/push-in-fitting-id_QS"
},
"KK-0059": {
"tc4": "Trung bình",
"dung": "Nối cong 90° ống khí nén Ø12 vào cổng ren ngoài của thiết bị ?",
"nguon4": "https://www.festo.com/us/en/p/push-in-fitting-id_QS"
},
"KK-0060": {
"tc4": "Trung bình",
"dung": "Nối cong 90° ống khí nén Ø10 vào cổng ren ngoài của thiết bị ?",
"nguon4": "https://www.festo.com/us/en/p/push-in-fitting-id_QS"
},
"KK-0061": {
"tc4": "Trung bình",
"dung": "Nối cong 90° ống khí nén Ø12 vào cổng ren ngoài của thiết bị ?",
"nguon4": "https://www.festo.com/us/en/p/push-in-fitting-id_QS"
},
"KK-0062": {
"tc4": "Trung bình",
"dung": "Nối thẳng ống khí nén Ø12 vào cổng ren ngoài của thiết bị, cắm nhanh ?",
"nguon4": "https://www.festo.com/us/en/p/push-in-fitting-id_QS"
},
"KK-0063": {
"tc4": "Cao",
"dung": "Nối thẳng ống khí nén Ø12 vào cổng ren ngoài của thiết bị, cắm nhanh",
"nguon4": "https://www.festo.com/us/en/p/push-in-fitting-id_QS"
},
"KK-0064": {
"tc4": "Cao",
"dung": "Van khóa tay đóng/mở (có xả khí) lắp thẳng trên ống khí nén Ø10",
"nguon4": "https://ftp.festo.com/public/PNEUMATIC/SOFTWARE_SERVICE/Documentation/2023/US/HE_ENUS.PDF"
},
"KK-0065": {
"tc4": "Cao",
"dung": "Nối cong 90° hai đoạn ống khí nén cùng cỡ Ø12 (ống–ống), cắm nhanh",
"nguon4": "https://www.festo.com/se/en/a/download-document/datasheet/153075"
},
"KK-0066": {
"tc4": "Trung bình",
"dung": "Nối thẳng ống khí nén Ø12 vào cổng ren ngoài của thiết bị, cắm nhanh ?",
"nguon4": "https://www.festo.com/us/en/p/push-in-fitting-id_QS"
},
"KK-0067": {
"tc4": "Trung bình",
"dung": "Nối thẳng ống khí nén Ø12 vào cổng ren ngoài của thiết bị, cắm nhanh ?",
"nguon4": "https://www.smcworld.com/webcatalog/s3s/en-id/list/KQ2-E"
},
"KK-0068": {
"tc4": "Trung bình",
"dung": "Nối thẳng ống khí nén Ø12 vào cổng ren trong của thiết bị, cắm nhanh ?",
"nguon4": "https://www.festo.com/us/en/p/push-in-fitting-id_QS"
},
"KK-0069": {
"tc4": "Cao",
"dung": "Nối cong 90° ống khí nén Ø16 vào cổng ren ngoài của thiết bị",
"nguon4": "https://www.festo.com/gb/en/a/download-document/datasheet/164958"
},
"KK-0070": {
"tc4": "Trung bình",
"dung": "Nối cong 90° ống khí nén Ø12 vào cổng ren ngoài của thiết bị ?",
"nguon4": "https://www.festo.com/us/en/p/push-in-fitting-id_QS"
},
"KK-0071": {
"tc4": "Trung bình",
"dung": "Nối thẳng ống khí nén Ø12 vào cổng ren ngoài của thiết bị, cắm nhanh ?",
"nguon4": "https://www.festo.com/us/en/p/push-in-fitting-id_QS"
},
"KK-0072": {
"tc4": "Trung bình",
"dung": "Nối thẳng ống khí nén Ø10 vào cổng ren ngoài của thiết bị, cắm nhanh ?",
"nguon4": "https://www.festo.com/us/en/p/push-in-fitting-id_QS"
},
"KK-0073": {
"tc4": "Cao",
"dung": "Chỉnh tốc độ xi lanh khí nén (van tiết lưu đầu cắm nhanh, lắp thẳng trên ống khí nén Ø12)",
"nguon4": "https://www.smcusa.com/products/actuators/actuator-accessories/speed-controllers/as-w-built-in-one-touch-fitting/in-line-type~51787"
},
"KK-0074": {
"tc4": "Trung bình",
"dung": "Nối cong 90° ống khí nén Ø12 vào cổng ren ngoài của thiết bị ?",
"nguon4": "https://www.festo.com/us/en/p/push-in-fitting-id_QS"
},
"KK-0075": {
"tc4": "Trung bình",
"dung": "Nối ống khí nén Ø12 bằng đầu nối cắm nhanh thân có ren lưng (ren bắt vách) ?",
"nguon4": "https://www.festo.com/us/en/p/push-in-fitting-id_QS"
},
"KK-0076": {
"tc4": "Trung bình",
"dung": "Nối thẳng ống khí nén Ø12 vào cổng ren ngoài của thiết bị, cắm nhanh ?",
"nguon4": "https://www.festo.com/us/en/p/push-in-fitting-id_QS"
},
"KK-0077": {
"tc4": "Cao",
"dung": "Chỉnh tốc độ xi lanh khí nén (van tiết lưu đầu cắm nhanh, lắp thẳng trên ống khí nén Ø10)",
"nguon4": "https://www.smcusa.com/products/actuators/actuator-accessories/speed-controllers/as-w-built-in-one-touch-fitting/in-line-type~51787"
},
"KK-0078": {
"tc4": "Cao",
"dung": "Nối cong 90° ống khí nén Ø16 vào cổng ren ngoài của thiết bị",
"nguon4": "https://www.festo.com/gb/en/a/download-document/datasheet/164958"
},
"KK-0079": {
"tc4": "Cao",
"dung": "Nối cong 90° ống khí nén Ø16 vào cổng ren ngoài của thiết bị",
"nguon4": "https://www.festo.com/gb/en/a/download-document/datasheet/164958"
},
"KK-0080": {
"tc4": "Cao",
"dung": "Nối cong 90° hai đoạn ống khí nén cùng cỡ Ø16 (ống–ống), cắm nhanh",
"nguon4": "https://www.festo.com/se/en/a/download-document/datasheet/153075"
},
"KK-0081": {
"tc4": "Trung bình",
"dung": "Nối thẳng ống khí nén Ø16 vào cổng ren ngoài của thiết bị, cắm nhanh ?",
"nguon4": "https://www.smcworld.com/webcatalog/s3s/en-id/list/KQ2-E"
},
"KK-0082": {
"tc4": "Cao",
"dung": "Nối thẳng ống khí nén Ø16 vào cổng ren ngoài của thiết bị, cắm nhanh",
"nguon4": "https://www.festo.com/us/en/p/push-in-fitting-id_QS"
},
"KK-0083": {
"tc4": "Cao",
"dung": "Chỉnh tốc độ xi lanh khí nén (van tiết lưu một chiều, cổng cong, lắp thẳng vào ren xi lanh)",
"nguon4": "https://ftp.festo.com/public/pneumatic/SOFTWARE_SERVICE/Documentation/2023/US/GRLA-GRLZ_ENUS.PDF"
},
"KK-0084": {
"tc4": "Cao",
"dung": "Nối thẳng ống khí nén Ø16 vào cổng ren ngoài của thiết bị",
"nguon4": "https://www.smcworld.com/webcatalog/s3s/en-id/list/KQ2-E"
},
"KK-0085": {
"tc4": "Cần xác nhận",
"dung": "",
"nguon4": ""
},
"KK-0086": {
"tc4": "Cao",
"dung": "Nối cong 90° ống khí nén Ø6 vào cổng ren ngoài của thiết bị",
"nguon4": "https://www.smcworld.com/webcatalog/s3s/en-hk/list/KQB2-E"
},
"KK-0087": {
"tc4": "Cao",
"dung": "Nối cong 90° ống khí nén Ø4 vào cổng ren ngoài của thiết bị",
"nguon4": "https://www.smcworld.com/webcatalog/s3s/en-ae/list/KQ2-E"
},
"KK-0088": {
"tc4": "Trung bình",
"dung": "Nối cong 90° ống khí nén Ø6 vào ren ngoài 1/4\" (đầu nối cắm nhanh Airtac) ?",
"nguon4": "https://valinonline.com/products/pl601"
},
"KK-0089": {
"tc4": "Cao",
"dung": "Nối cong 90° hai đoạn ống khí nén cùng cỡ Ø6 (ống–ống), cắm nhanh",
"nguon4": "https://www.festo.com/se/en/a/download-document/datasheet/153075"
},
"KK-0090": {
"tc4": "Trung bình",
"dung": "Nối cong 90° ống khí nén Ø8 vào cổng ren ngoài của thiết bị ?",
"nguon4": "https://www.festo.com/us/en/p/push-in-fitting-id_QS"
},
"KK-0091": {
"tc4": "Cao",
"dung": "Nối cong 90° ống khí nén Ø16 vào cổng ren ngoài của thiết bị",
"nguon4": "https://www.festo.com/gb/en/a/download-document/datasheet/164958"
},
"KK-0092": {
"tc4": "Trung bình",
"dung": "Nối cong 90° ống khí nén Ø6 vào cổng ren ngoài của thiết bị ?",
"nguon4": "https://www.festo.com/us/en/p/push-in-fitting-id_QS"
},
"KK-0093": {
"tc4": "Trung bình",
"dung": "Nối cong 90° ống khí nén Ø6 vào cổng ren ngoài của thiết bị ?",
"nguon4": "https://www.festo.com/us/en/p/push-in-fitting-id_QS"
},
"KK-0094": {
"tc4": "Trung bình",
"dung": "Nối cong 90° ống khí nén Ø8 vào cổng ren ngoài của thiết bị ?",
"nguon4": "https://www.festo.com/us/en/p/push-in-fitting-id_QS"
},
"KK-0095": {
"tc4": "Cao",
"dung": "Nối xuyên vách ống khí nén Ø16 qua tấm vách/vỏ tủ",
"nguon4": "https://www.smcworld.com/webcatalog/s3s/en-ae/list/KQ2-E"
},
"KK-0096": {
"tc4": "Trung bình",
"dung": "Nối ống khí nén Ø12 bằng đầu nối cắm nhanh thân có ren lưng (ren bắt vách) ?",
"nguon4": "https://www.festo.com/us/en/p/push-in-fitting-id_QS"
},
"KK-0097": {
"tc4": "Cao",
"dung": "Nối thẳng ống khí nén Ø6 vào cổng ren ngoài của thiết bị",
"nguon4": "https://www.smcworld.com/webcatalog/s3s/en-au/list/KQB2-E"
},
"KK-0098": {
"tc4": "Cao",
"dung": "Nối cắm nhanh loại xoay, ống khí nén Ø6 vào cổng ren (thân xoay được nên ống ít bị xoắn)",
"nguon4": "https://ftp.festo.com/Public/PNEUMATIC/SOFTWARE_SERVICE/Documentation/2019/EN/NPQP_EN.PDF"
},
"KK-0099": {
"tc4": "Cần xác nhận",
"dung": "",
"nguon4": ""
},
"KK-0100": {
"tc4": "Trung bình",
"dung": "Nối thẳng ống khí nén Ø10 vào cổng ren ngoài của thiết bị, cắm nhanh ?",
"nguon4": "https://www.festo.com/us/en/p/push-in-fitting-id_QS"
},
"KK-0101": {
"tc4": "Cao",
"dung": "Nối thẳng ống khí nén Ø6 vào ren ngoài R1/2 (đầu nối cắm nhanh thân đồng mạ niken)",
"nguon4": "https://ftp.festo.com/public/pneumatic/SOFTWARE_SERVICE/Documentation/2025/EN/NPQE_EN.PDF"
},
"KK-0102": {
"tc4": "Trung bình",
"dung": "Nối thẳng ống khí nén Ø6 vào cổng ren ngoài của thiết bị, cắm nhanh ?",
"nguon4": "https://www.festo.com/us/en/p/push-in-fitting-id_QS"
},
"KK-0103": {
"tc4": "Cao",
"dung": "Nối thẳng ống khí nén Ø6 vào cổng ren ngoài của thiết bị",
"nguon4": "https://www.smcworld.com/webcatalog/s3s/en-au/list/KQB2-E"
},
"KK-0104": {
"tc4": "Trung bình",
"dung": "Nối thẳng ống khí nén Ø6 vào cổng ren ngoài của thiết bị, cắm nhanh ?",
"nguon4": "https://www.festo.com/us/en/p/push-in-fitting-id_QS"
},
"KK-0105": {
"tc4": "Cao",
"dung": "Nối thẳng ống khí nén Ø6 vào cổng ren ngoài (đầu lục giác chìm)",
"nguon4": "https://www.smcworld.com/webcatalog/s3s/en-sg/list/KQB2-E"
},
"KK-0106": {
"tc4": "Cao",
"dung": "Nối thẳng ống khí nén Ø4 vào cổng ren ngoài (đầu lục giác chìm)",
"nguon4": "https://www.smcworld.com/webcatalog/s3s/en-ph/list/KQ2-E"
},
"KK-0107": {
"tc4": "Cao",
"dung": "Nối thẳng ống khí nén Ø16 vào cổng ren ngoài của thiết bị, cắm nhanh",
"nguon4": "https://www.festo.com/us/en/p/push-in-fitting-id_QS"
},
"KK-0108": {
"tc4": "Trung bình",
"dung": "Nối thẳng ống khí nén Ø6 vào cổng ren ngoài của thiết bị, cắm nhanh ?",
"nguon4": "https://www.festo.com/us/en/p/push-in-fitting-id_QS"
},
"KK-0109": {
"tc4": "Trung bình",
"dung": "Nối thẳng ống khí nén Ø8 vào cổng ren ngoài của thiết bị, cắm nhanh ?",
"nguon4": "https://www.festo.com/us/en/p/push-in-fitting-id_QS"
},
"KK-0110": {
"tc4": "Trung bình",
"dung": "Nối xuyên vách ống khí nén Ø6 qua tấm vách/vỏ tủ ?",
"nguon4": "https://www.festo.com/us/en/p/push-in-fitting-id_QS"
},
"KK-0111": {
"tc4": "Trung bình",
"dung": "Nối thẳng ống khí nén Ø12 vào cổng ren ngoài của thiết bị, cắm nhanh ?",
"nguon4": "https://www.festo.com/us/en/p/push-in-fitting-id_QS"
},
"KK-0112": {
"tc4": "Trung bình",
"dung": "Nối ống khí nén Ø16 cắm nhanh (loại QSF của Festo) ?",
"nguon4": "https://www.festo.com/us/en/p/push-in-fitting-id_QS"
},
"KK-0113": {
"tc4": "Trung bình",
"dung": "Nối thẳng ống khí nén Ø16 vào cổng ren ngoài của thiết bị, cắm nhanh ?",
"nguon4": "https://www.festo.com/us/en/p/push-in-fitting-id_QS"
},
"KK-0114": {
"tc4": "Trung bình",
"dung": "Nối thẳng ống khí nén Ø8 vào cổng ren ngoài của thiết bị, cắm nhanh ?",
"nguon4": "https://www.festo.com/us/en/p/push-in-fitting-id_QS"
},
"KK-0115": {
"tc4": "Trung bình",
"dung": "Nối thẳng ống khí nén Ø10 vào cổng ren ngoài của thiết bị, cắm nhanh ?",
"nguon4": "https://www.festo.com/us/en/p/push-in-fitting-id_QS"
},
"KK-0116": {
"tc4": "Trung bình",
"dung": "Nối thẳng ống khí nén Ø12 vào cổng ren ngoài của thiết bị, cắm nhanh ?",
"nguon4": "https://www.festo.com/us/en/p/push-in-fitting-id_QS"
},
"KK-0117": {
"tc4": "Cao",
"dung": "Chỉnh tốc độ xi lanh khí nén (van tiết lưu một chiều, thân kim loại, lắp thẳng trên đường ống)",
"nguon4": "https://ftp.festo.com/public/pneumatic/SOFTWARE_SERVICE/Documentation/2023/US/GRLA-GRLZ_ENUS.PDF"
},
"KK-0118": {
"tc4": "Cao",
"dung": "Chỉnh tốc độ xi lanh khí nén (van tiết lưu một chiều) lắp thẳng trên ống khí nén Ø4",
"nguon4": "https://ftp.festo.com/public/pneumatic/SOFTWARE_SERVICE/Documentation/2023/US/GRLA-GRLZ_ENUS.PDF"
},
"KK-0119": {
"tc4": "Cao",
"dung": "Chỉnh tốc độ xi lanh khí nén (van tiết lưu một chiều) lắp thẳng trên ống khí nén Ø8",
"nguon4": "https://ftp.festo.com/public/pneumatic/SOFTWARE_SERVICE/Documentation/2023/US/GRLA-GRLZ_ENUS.PDF"
},
"KK-0120": {
"tc4": "Trung bình",
"dung": "Van tay nhỏ (van ngón tay) đóng/mở đường khí nén hoặc chân không, đầu cắm ống Ø12 ?",
"nguon4": "https://my.misumi-ec.com/vona2/detail/221006494794/"
},
"KK-0121": {
"tc4": "Trung bình",
"dung": "Van tay nhỏ (van ngón tay) đóng/mở đường khí nén hoặc chân không, đầu cắm ống Ø10 ?",
"nguon4": "https://my.misumi-ec.com/vona2/detail/221006494794/"
},
"KK-0122": {
"tc4": "Trung bình",
"dung": "Van tay nhỏ (van ngón tay) đóng/mở đường khí nén hoặc chân không, đầu cắm ống Ø4 ?",
"nguon4": "https://my.misumi-ec.com/vona2/detail/221006494794/"
},
"KK-0123": {
"tc4": "Trung bình",
"dung": "Van tay nhỏ (van ngón tay) đóng/mở đường khí nén hoặc chân không, đầu cắm ống Ø8 ?",
"nguon4": "https://my.misumi-ec.com/vona2/detail/221006494794/"
},
"KK-0124": {
"tc4": "Trung bình",
"dung": "Van tay nhỏ (van ngón tay) đóng/mở đường khí nén hoặc chân không, đầu cắm ống Ø6 ?",
"nguon4": "https://my.misumi-ec.com/vona2/detail/221006494794/"
},
"KK-0125": {
"tc4": "Cao",
"dung": "Chia đường ống khí nén Ø16 thành 2 nhánh (nối chữ T)",
"nguon4": "https://www.festo.com/us/en/p/push-in-fitting-id_QS"
},
"KK-0126": {
"tc4": "Cao",
"dung": "Van khóa tay đóng/mở (có xả khí) lắp thẳng trên ống khí nén Ø10",
"nguon4": "https://ftp.festo.com/public/PNEUMATIC/SOFTWARE_SERVICE/Documentation/2023/US/HE_ENUS.PDF"
},
"KK-0127": {
"tc4": "Cao",
"dung": "Chia ống khí nén Ø4 thành nhánh chữ T, nhánh bên có ren ngoài vào thiết bị",
"nguon4": "https://www.smcworld.com/webcatalog/s3s/en-hk/list/KQ2-E"
},
"KK-0128": {
"tc4": "Cao",
"dung": "Van khóa tay đóng/mở (có xả khí) lắp thẳng trên ống khí nén Ø12",
"nguon4": "https://ftp.festo.com/public/PNEUMATIC/SOFTWARE_SERVICE/Documentation/2023/US/HE_ENUS.PDF"
},
"KK-0129": {
"tc4": "Cao",
"dung": "Chia đường ống khí nén Ø16 thành 2 nhánh (nối chữ T)",
"nguon4": "https://www.festo.com/us/en/p/push-in-fitting-id_QS"
},
"KK-0130": {
"tc4": "Trung bình",
"dung": "Chia đường ống khí nén Ø12 thành 2 nhánh (nối chữ T) ?",
"nguon4": "https://www.festo.com/us/en/p/push-in-fitting-id_QS"
},
"KK-0131": {
"tc4": "Trung bình",
"dung": "Chia ống khí nén thành chữ T, nhánh giảm từ Ø16 xuống Ø12 ?",
"nguon4": "https://www.festo.com/us/en/p/push-in-fitting-id_QS"
},
"KK-0132": {
"tc4": "Trung bình",
"dung": "Chia đường ống khí nén Ø10 thành 2 nhánh (nối chữ T) ?",
"nguon4": "https://www.festo.com/us/en/p/push-in-fitting-id_QS"
},
"KK-0133": {
"tc4": "Trung bình",
"dung": "Chia đường ống khí nén Ø8 thành 2 nhánh (nối chữ T) ?",
"nguon4": "https://www.festo.com/us/en/p/push-in-fitting-id_QS"
},
"KK-0134": {
"tc4": "Trung bình",
"dung": "Chia đường ống khí nén Ø6 thành 2 nhánh (nối chữ T) ?",
"nguon4": "https://www.festo.com/us/en/p/push-in-fitting-id_QS"
},
"KK-0135": {
"tc4": "Trung bình",
"dung": "Chỉnh tốc độ xi lanh khí nén (van tiết lưu lắp trên ống khí nén Ø8) ?",
"nguon4": "https://www.smcusa.com/products/actuators/actuator-accessories/speed-controllers/as-w-built-in-one-touch-fitting/in-line-type~51787"
},
"KK-0136": {
"tc4": "Cao",
"dung": "Nối thẳng ống khí nén Ø16 vào cổng ren ngoài của thiết bị, cắm nhanh",
"nguon4": "https://www.festo.com/us/en/p/push-in-fitting-id_QS"
},
"KK-0137": {
"tc4": "Trung bình",
"dung": "Nối thẳng hai đoạn ống khí nén cùng cỡ Ø12 (ống–ống) ?",
"nguon4": "https://www.festo.com/us/en/p/push-in-fitting-id_QS"
},
"KK-0138": {
"tc4": "Trung bình",
"dung": "Nối thẳng hai đoạn ống khí nén cùng cỡ Ø16 (ống–ống) ?",
"nguon4": "https://www.festo.com/us/en/p/push-in-fitting-id_QS"
},
"KK-0139": {
"tc4": "Trung bình",
"dung": "Nối giảm hai đoạn ống khí nén, từ Ø8 xuống Ø6 ?",
"nguon4": "https://www.festo.com/us/en/p/push-in-fitting-id_QS"
},
"KK-0140": {
"tc4": "Cao",
"dung": "Chia đường ống khí nén Ø8 thành 2 nhánh (nối chữ T)",
"nguon4": "https://www.festo.com/us/en/p/push-in-fitting-id_QS"
},
"KK-0141": {
"tc4": "Trung bình",
"dung": "Nối thẳng hai đoạn ống khí nén cùng cỡ Ø10 (ống–ống) ?",
"nguon4": "https://www.festo.com/us/en/p/push-in-fitting-id_QS"
},
"KK-0142": {
"tc4": "Cao",
"dung": "Chia/ghép ống khí nén theo chữ Y, nhánh giảm từ Ø16 xuống Ø12",
"nguon4": "https://www.festo.com/us/en/p/push-in-fitting-id_QS"
},
"KK-0143": {
"tc4": "Cao",
"dung": "Chia đường ống khí nén Ø6 thành 2 nhánh (nối chữ T)",
"nguon4": "https://www.festo.com/us/en/p/push-in-fitting-id_QS"
},
"KK-0144": {
"tc4": "Trung bình",
"dung": "Nối hai đoạn ống khí nén khác cỡ (giảm từ Ø16 xuống Ø12) ?",
"nguon4": "https://www.festo.com/us/en/p/push-in-fitting-id_QS"
},
"KK-0145": {
"tc4": "Cao",
"dung": "Chia đường ống khí nén Ø16 thành 2 nhánh (nối chữ T)",
"nguon4": "https://www.festo.com/us/en/p/push-in-fitting-id_QS"
},
"KK-0146": {
"tc4": "Trung bình",
"dung": "Nối hai đoạn ống khí nén khác cỡ (giảm từ Ø10 xuống Ø8) ?",
"nguon4": "https://www.festo.com/us/en/p/push-in-fitting-id_QS"
},
"KK-0147": {
"tc4": "Trung bình",
"dung": "Nối thẳng hai đoạn ống khí nén cùng cỡ Ø6 (ống–ống) ?",
"nguon4": "https://www.festo.com/us/en/p/push-in-fitting-id_QS"
},
"KK-0148": {
"tc4": "Trung bình",
"dung": "Van góc xiên điều khiển bằng khí nén, đóng/mở đường nước, khí hoặc chất lỏng (cỡ DN40) ?",
"nguon4": "https://vn.misumi-ec.com/vona2/detail/221302435495"
},
"KK-0149": {
"tc4": "Trung bình",
"dung": "Van góc xiên điều khiển bằng khí nén, đóng/mở đường nước, khí hoặc chất lỏng (cỡ DN40) ?",
"nguon4": "https://vn.misumi-ec.com/vona2/detail/221302435495"
},
"KK-0150": {
"tc4": "Cần xác nhận",
"dung": "",
"nguon4": ""
},
"KK-0151": {
"tc4": "Cần xác nhận",
"dung": "",
"nguon4": ""
},
"KK-0152": {
"tc4": "Trung bình",
"dung": "Điều chỉnh và giữ ổn định áp suất khí nén cấp cho thiết bị (van điều áp, có đồng hồ áp) ?",
"nguon4": "https://uk.rs-online.com/web/p/pneumatic-regulators/2030361"
}
};
