/* giai_thich_bong.js — nút ❓ góc trên phải: giải thích TRANG ĐANG MỞ bằng lời cho bé 7 tuổi. Chỉ đọc, không đụng dữ liệu/logic trang. */
(function(){
var f=(location.pathname.split('/').pop()||'index.html').toLowerCase();
var G={
'index.html':['🔍 Tìm đồ','Con gõ tên món đồ. Bạn hiện ra tấm thẻ của món đó: nó tên gì, nằm ngăn nào, còn mấy cái.','Chạm một món trong danh sách để mở thẻ.','KK = số báo danh món đồ · ngăn = ô trên kệ'],
'ban_do_vu_tru.html':['🌌 Bản đồ các trang','Đây là bảng chỉ đường của cả vũ trụ kho. Mỗi ô là một trang, có một dòng nói trang đó để làm gì.','Gõ vài chữ vào ô lọc, rồi bấm Mở. Trang nặng có nút ↗ Tab mới.','nháp = bản thử, chưa chính thức · mô phỏng = chơi thử, chưa làm thật'],
'kiem_tra_chuan_box14.html':['✅ Hộp nào còn thiếu thông tin','Mỗi hộp cần đủ vài thông tin như mã hàng, kích thước, cân nặng, ảnh. Trang này chỉ ra hộp nào còn thiếu gì.','Chọn lọc, bấm một hộp để mở thẻ, rồi bổ sung từ từ từng hộp.','Mat.-No. = mã hàng của hãng · Serie = mã lô thật · G.W = cân nặng ghi trên nhãn'],
'mandala_kho.html':['☸️ Bản đồ tròn','Nhìn cả kho một lượt. Ô màu đỏ là ngăn đang nặng quá, màu xanh là ổn.','Chạm một ô để xem trong đó có gì.','Quá tải = nhét nặng quá · ✨ = đang chơi thử xếp đồ trên giấy'],
'tim_duong.html':['🧭 Chỉ đường','Gõ món đồ cần tìm, bạn vẽ đường đi tới đúng ngăn, như bản đồ kho báu.','Chọn món, rồi đi theo đường được vẽ.','Cụm = một cái tủ · tầng = ngăn thứ mấy từ dưới lên'],
'bim_kho.html':['🏗️ Bản vẽ từng tủ','Mỗi ô vuông nhỏ là một ngăn. Chạm vào xem trong ngăn có gì và có nặng quá không.','Chọn tủ ở trên, chạm ô vuông. Bấm PA1 để chơi thử dời đồ trên giấy.','ƯỚC = đoán gần đúng · MÔ PHỎNG = chơi thử, chưa dời đồ thật'],
'bim_kho_duyet.html':['✅ Đánh dấu việc dời đồ','Đây là danh sách việc. Dời xong món nào thì bấm ✅ Đã dời, như tích vào vở.','Bấm ✅ khi đã dời thật ngoài kho. Không dời thì bấm ⛔ Bỏ.','Chờ = chưa làm · Đã dời = làm xong'],
'bao_cao_qua_tai.html':['🖨️ Tờ giấy đi kho','Tờ giấy in sẵn: ngăn nào đang nặng, dời gì sang đâu, có ô vuông để tích.','Bấm In rồi cầm đi kho. Dời xong thì tích ô vuông.','† = ngăn đích chưa chắc loại hộp, hỏi người lớn'],
'do_thuc_te.html':['📏 Thước dây','Con đo cái ngăn rộng cao sâu bao nhiêu, kệ chịu nặng bao nhiêu rồi ghi vào đây.','Điền số vào ô rồi bấm Thêm. Không biết thì để trống, đừng đoán!','cm = xăng-ti-mét · kg = ki-lô-gam'],
'san_the.html':['🃏 Săn thẻ','Mỗi món đồ là một lá bài. Ra kệ kiểm đúng món thì được điểm, gom đủ bộ được ngôi sao ⭐.','Làm 3 nhiệm vụ mỗi ngày ở tab Hôm nay. Xong thì bấm Hoàn thành.','Bộ = các món cùng loại · cân thử = cân 1 cái xem nặng bao nhiêu'],
'so_do_du_an.html':['🗺️ Sơ đồ các bạn giúp việc','Bức tranh cho thấy các trang nối với nhau thế nào, như sơ đồ gia đình.','Chạm một ô để xem nó nối với bạn nào.','Tab 2 là truyện giả tưởng, không phải thật'],
'kiem_tra_cap_nhat.html':['🧪 Kiểm tra bài mới','Mỗi lần có trang mới, bạn chỉ đúng chỗ cần thử, kèm 3 bước và kết quả đúng.','Bấm link, làm 3 bước, rồi bấm OK hoặc Lỗi.','OK = đúng như mô tả · Lỗi = báo Acc1']
};
var g=G[f];if(!g||document.getElementById('gtb'))return;
var b=document.createElement('button');b.id='gtb';b.type='button';b.setAttribute('aria-label','Giải thích trang này cho bé');b.textContent='❓';
b.style.cssText='position:fixed;top:calc(8px + env(safe-area-inset-top,0px));right:calc(8px + env(safe-area-inset-right,0px));z-index:2147483000;width:40px;height:40px;border-radius:50%;border:2px solid #ffb703;background:#fff3c4;color:#7a4b00;font:700 20px system-ui;opacity:.92;padding:0;cursor:pointer';
var s=document.createElement('div');s.id='gts';s.hidden=true;
s.style.cssText='position:fixed;left:0;right:0;bottom:0;z-index:2147483001;background:#fff8e7;color:#2b2540;border-top:4px solid #ffb703;border-radius:20px 20px 0 0;padding:14px 16px calc(16px + env(safe-area-inset-bottom,0px));font:17px/1.55 "Comic Sans MS","Segoe UI",system-ui,sans-serif;box-shadow:0 -8px 30px #0006;max-height:70vh;overflow:auto';
s.innerHTML='<div style="font-size:20px;font-weight:800;margin-bottom:4px">'+g[0]+'</div><div>👀 <b>Trang này là gì?</b><br>'+g[1]+'</div><div style="margin-top:8px">👆 <b>Con làm gì?</b><br>'+g[2]+'</div><div style="margin-top:8px">📖 <b>Chữ lạ:</b> '+g[3]+'</div><div style="margin-top:10px"><a href="de_hieu.html" style="color:#c2410c;font-weight:700">🧒 Xem cả sách giải thích</a> &nbsp; <button type="button" id="gtc" style="min-height:44px;padding:0 16px;border-radius:99px;border:0;background:#ff7a59;color:#fff;font:700 16px system-ui">Đã hiểu</button></div>';
function t(){s.hidden=!s.hidden}
b.onclick=t;
function add(){if(!document.body)return;document.body.appendChild(b);document.body.appendChild(s);s.querySelector('#gtc').onclick=t}
if(document.body)add();else document.addEventListener('DOMContentLoaded',add);
})();
