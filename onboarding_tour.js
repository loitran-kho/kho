/* onboarding_tour.js — NHÁP "Cầm tay chỉ việc" (Coach Marks / Spotlight Onboarding) cho trang tra cứu index.html.
   Cách dùng thử: mở  index.html?tour=1  (hoặc gọi KHO_TOUR.start(true) trong Console).
   Mặc định KHÔNG tự chạy (AUTO=false). Muốn tự chạy lần đầu: đặt  window.KHO_TOUR_AUTO=true  trước khi nạp file này.
   Lưu "đã xem" trong localStorage 'kho_tour_done' (nếu trình duyệt chặn thì chỉ không nhớ, không lỗi). Không đổi dữ liệu, không gọi mạng. Linh vật dùng biểu tượng emoji (không dùng nhân vật có bản quyền). */
(function(){
var KEY='kho_tour_done',AUTO=!!window.KHO_TOUR_AUTO;
var PAGES={
 index:[
  {sel:'#f',who:'🐝',name:'Ong Tìm Đồ',t:'Bước 1 · Tìm vật tư',m:'Gõ <b>mã KK</b>, <b>vị trí</b> hoặc <b>tên vật tư</b> vào ô này rồi bấm Tìm. Muốn thu hẹp thì gõ nhiều ý, cách nhau bằng <b>dấu phẩy</b>.',ex:'<b>phi 8, ren ngoài</b> · <b>KK-0036</b> · <b>F1.1.1.12</b> · <b>van góc xiên</b>'},
  {sel:'#plsel',who:'🗂',name:'Thủ Thư',t:'Lọc theo phòng ban',m:'Chọn nhóm vật tư theo danh mục của phòng KTBT/QA, rồi gõ thêm từ khoá nếu muốn.',ex:'Chọn <b>Ống, van và phụ kiện đường ống</b> rồi gõ <b>van</b> → chỉ còn các loại van.'},
  {sel:'.plan',who:'⚡',name:'Tia Chớp',t:'Bước 2 · Mặt bằng kho',m:'Đây là bản đồ kho. Ô <b>tô cam</b> là nơi có món bạn tìm. Chạm vào cụm để xem các ô bên trong và bảng thông tin cụm.',ex:'Tìm <b>KK-0036</b> → cụm <b>F1.1</b> sáng cam → chạm vào đó để thấy ô F1.1.1.x.'},
  {sel:'a.hlink',who:'🚀',name:'Phi thuyền',t:'Bước 3 · Vào kho 3D',m:'Bấm để vào kho 3D. Sau khi tìm một món, bấm <b>Đường đi 3D</b> hoặc <b>🚀 chỉ đường</b> để phi thuyền bay tới đúng ô.',ex:'Tìm <b>SDE3</b> → bấm <b>🚀 chỉ đường</b> → tàu bay tới ô F1.1.1.12 và hạ cánh.'},
  {sel:'#faqb',who:'🦉',name:'Cú Từ Điển',t:'Bước 4 · Cẩm nang',m:'Quên cách dùng? Bấm nút <b>❗ Cẩm nang</b> ở góc dưới, các linh vật sẽ hướng dẫn lại.',ex:'Muốn xem lại bài này: Cẩm nang → <b>🎓 Chạy lại hướng dẫn</b>.'}
 ],
 trang_chu:[
  {sel:'#q',who:'🐝',name:'Ong Tìm Đồ',t:'Bước 1 · Gõ gì cũng được',m:'Ô tìm nhanh ngay trang chủ: gõ tên, mã KK, vị trí hay kích thước.',ex:'Gõ <b>phi 6 ren 10</b> hoặc <b>F1.1.1.3</b> rồi Enter.'},
  {sel:'.c.wow',who:'🚀',name:'Phi thuyền',t:'Bước 2 · Các tính năng mới',m:'Các thẻ sáng viền là tính năng mới nhất (đột kích 3D, hologram, điện kho 3D...). Chạm vào thẻ để mở.',ex:'Chạm <b>Đột kích 3D</b> → đi bộ trong kho, qua cổng dịch chuyển.'},
  {sel:'#kz',who:'🌱',name:'Mầm Kaizen',t:'Bước 3 · Kaizen mỗi ngày',m:'Mỗi ngày một việc nhỏ để kho tốt hơn. Làm xong bấm <b>Hôm nay mình đã thử</b> để tích chuỗi ngày.',ex:'Hôm nay: xem từ khoá tìm không ra → bấm <b>Mở trang liên quan</b> → làm → bấm ✅.'}
 ],
 spaceship:[
  {sel:'#to',who:'🧭',name:'Hoa Tiêu',t:'Bước 1 · Chọn điểm đến',m:'Gõ ô đích (dạng F1.1.1.8) hoặc mã KK rồi bấm 🚀 Bay.',ex:'Gõ <b>F1.1.1.12</b> hoặc <b>KK-0163</b> → bấm <b>Bay</b>.'},
  {sel:'#sp',who:'⏩',name:'Cần Tốc Độ',t:'Bước 2 · Tốc độ',m:'Đổi tốc độ bay x1 / x2 / x0.5. Muốn nhìn kỹ thì giảm tốc.',ex:'Bấm tới khi hiện <b>x0.5</b> để bay chậm một nửa.'},
  {sel:'#al',who:'⚡',name:'Tia Chớp',t:'Bước 3 · Alpha Jump',m:'Nhảy tức thời qua cổng Wormhole khi đường bay đủ dài (≥ 4,5 m).',ex:'Chọn ô đích xa cửa, bấm <b>Alpha</b> → tàu lao vào cổng và nhảy tới gần đích.'},
  {sel:'#mn',who:'🕹',name:'Cần Lái',t:'Bước 4 · Tay lái',m:'Tự lái tàu: mũi tên hoặc W A S D; Q/E lên xuống; Shift tăng tốc.',ex:'Bấm <b>Tay lái</b> rồi bay vào vòng cam để dịch chuyển sang đầu kia hành lang.'},
  {sel:'#cn',who:'🎬',name:'Tiểu Thượng Đế',t:'Bước 5 · Ngắm cảnh',m:'Tàu bay chậm, camera trôi nhẹ. Kéo để xoay quanh tàu, cuộn chuột hoặc chụm 2 ngón để zoom.',ex:'Bấm <b>Ngắm cảnh</b> → kéo ngang để quay một vòng quanh tàu.'}
 ],
 quan_tri:[
  {sel:'#nav',who:'🗂',name:'Quản Gia',t:'Bước 1 · Bốn mục quản trị',m:'Đối soát 3 lớp, Vô danh, Góp ý & xếp hạng, Thiết bị dự phòng. Chọn mục ở thanh này.',ex:'Bấm <b>1 · Đối soát 3 lớp</b> để so sổ sách với thực tế.'},
  {sel:'#onlyL',who:'🔍',name:'Mắt Cú',t:'Bước 2 · Chỉ xem dòng lệch',m:'Tích để ẩn các dòng khớp, chỉ còn dòng sổ ≠ thực tế (tô đỏ).',ex:'Tích ô này → chỉ thấy dòng như <b>KK-0002: Sổ 7 ≠ Thực tế 6</b>.'},
  {sel:'#csv1',who:'📄',name:'Thư Ký',t:'Bước 3 · Xuất báo cáo',m:'Tải báo cáo đối soát ra CSV để gửi người phụ trách.',ex:'Bấm <b>Xuất báo cáo đối soát (CSV)</b> → mở bằng Excel.'}
 ],
 'hologram':[{sel:'#holo',who:'🔷',name:'Hologram',t:'Bước 1 · Xem hình vật tư xoay',m:'Hình vật tư xoay 3D. Kéo để xoay, chụm hoặc cuộn để phóng to.',ex:'Mở với <b>#KK-0137</b> trên thanh địa chỉ để xem đúng món đó.'},{sel:'#info',who:'📋',name:'Hologram',t:'Bước 2 · Thông tin',m:'Bên cạnh là thông tin món đang xem.',ex:'Đối chiếu tên, ô, số lượng với nhãn thật trên túi.'}],
 'tu_dien':[{sel:'#q',who:'🦉',name:'Cú Từ Điển',t:'Bước 1 · Gõ tên dân gian',m:'Gõ tên mọi người hay gọi, Cú sẽ đổi sang tên thật hoặc model.',ex:'Gõ <b>co 8r13</b> hoặc tên gọi quen miệng rồi bấm tìm.'},{sel:'#out',who:'🦉',name:'Cú Từ Điển',t:'Bước 2 · Kết quả',m:'Kết quả hiện tên thật và các món tương ứng.',ex:'Bấm vào mã KK để mở thẻ vật tư.'}],
 'kho_3D_three':[{sel:'#bMenu',who:'🧊',name:'Kho 3D',t:'Bước 1 · Menu',m:'Mở menu để chọn cụm, ô và chế độ xem.',ex:'Chọn một cụm rồi xoay kho để ngắm.'},{sel:'#bSz',who:'📐',name:'Kho 3D',t:'Bước 2 · Kích thước',m:'Bảng kích thước và tỉ lệ của mô hình.',ex:'Dùng khi cần đối chiếu kích thước ô với thùng thật.'},{sel:'#bHideUi',who:'🙈',name:'Kho 3D',t:'Bước 3 · Ẩn giao diện',m:'Ẩn các nút để nhìn mô hình toàn màn hình.',ex:'Bấm lần nữa để hiện lại.'}],
 'linh_vat':[{sel:'#c',who:'🐝',name:'Linh vật của kho',t:'Bước 1 · Sân chơi',m:'Các linh vật (ong, bộ lọc tháo rời) hiện trong khung này. Chạm vào linh vật để xem thông tin.',ex:'Chạm vào con ong → đọc lời chào.'},{sel:'#hint',who:'💡',name:'Linh vật của kho',t:'Bước 2 · Gợi ý',m:'Dòng gợi ý cho biết thao tác đang dùng được.',ex:'Làm theo dòng chữ hiện ở đây.'}],
 'tim_duong':[{sel:'#q',who:'🧭',name:'Hoa Tiêu',t:'Bước 1 · Món cần tìm',m:'Gõ tên, mã KK hoặc ô cần tới.',ex:'Gõ <b>KK-0036</b> hoặc <b>F1.1.1.12</b>.'},{sel:'#go',who:'🧭',name:'Hoa Tiêu',t:'Bước 2 · Chỉ đường',m:'Bấm để vẽ đường đi từ cửa tới ô đó.',ex:'Bấm <b>Tìm</b> → thấy đường đi và quãng đường.'},{sel:'#res',who:'📍',name:'Hoa Tiêu',t:'Bước 3 · Kết quả',m:'Đường đi và thông tin hiện ở đây.',ex:'Có thể mở tiếp bằng phi thuyền để bay thử.'}],
 'thong_ke_tra_cuu':[{sel:'#a',who:'📊',name:'Thống kê',t:'Bước 1 · Thống kê tra cứu',m:'Trang tổng hợp những gì được tìm nhiều và từ khoá không ra kết quả.',ex:'Xem từ khoá tìm không ra → bổ sung vào từ điển.'}],
 'co_van_vi_tri':[{sel:'#kgIn',who:'🧠',name:'Cố vấn',t:'Bước 1 · Nhập món',m:'Nhập mã hoặc tên vật tư cần được tư vấn vị trí.',ex:'Gõ <b>KK-0163</b> để xem gợi ý.'},{sel:'#kgGo',who:'🧠',name:'Cố vấn',t:'Bước 2 · Chạy tư vấn',m:'Bấm để tính gợi ý theo quy tắc nặng dưới nhẹ trên, hàng hay tìm gần cửa.',ex:'Kết quả chỉ là gợi ý, quyết định vẫn là của bạn.'}],
 'fefo_nhap':[{sel:'#q',who:'📅',name:'Lấy cái nào trước',t:'Bước 1 · Lọc',m:'Gõ tên món để xem thứ tự nên lấy trước.',ex:'Gõ <b>Festo</b>.'},{sel:'#out',who:'📅',name:'Lấy cái nào trước',t:'Bước 2 · Thứ tự',m:'Món có hạn dùng/nhập sớm hơn được xếp trước. Dòng không có HSD sẽ nói rõ là chưa có dữ liệu.',ex:'Nhớ: chỉ đúng khi cột HSD có thật.'}],
 'ke_hoach_vu_tru':[{sel:'#go1',who:'🌌',name:'Kế hoạch vũ trụ',t:'Bước 1 · Chạy kế hoạch',m:'Bấm để tính kế hoạch theo dữ liệu hiện có.',ex:'Bấm rồi xem bảng bên dưới.'},{sel:'#onlydue',who:'🌌',name:'Kế hoạch vũ trụ',t:'Bước 2 · Chỉ đến hạn',m:'Tích để chỉ xem các mục đến hạn.',ex:'Tích → danh sách ngắn lại.'},{sel:'#csv1',who:'📄',name:'Kế hoạch vũ trụ',t:'Bước 3 · Xuất CSV',m:'Tải kế hoạch ra CSV.',ex:'Mở bằng Excel.'}],
 'khu_tu_tri_nhap':[{sel:'#cl',who:'🔒',name:'Khoá ô & tem',t:'Bước 1 · Chọn cụm',m:'Chọn cụm kệ khu tự trị F11/F12.',ex:'Chọn <b>F11.1</b>.'},{sel:'#o',who:'🔒',name:'Khoá ô & tem',t:'Bước 2 · Danh sách ô',m:'Danh sách ô và trạng thái tem niêm phong.',ex:'Ô nào chưa niêm phong sẽ được đánh dấu.'}],
 'danh_gia_tang':[{sel:'#cl',who:'🩺',name:'Bác sĩ khám kệ',t:'Bước 1 · Chọn cụm',m:'Chọn cụm kệ cần khám.',ex:'Chọn <b>F1.1</b>.'},{sel:'#o',who:'🩺',name:'Bác sĩ khám kệ',t:'Bước 2 · Kết quả',m:'So thể tích box với tầng để xem có quá tải không (số ước).',ex:'Ô đỏ nghĩa là cần xem lại cách xếp.'}],
 'cam_nang_pets':[{sel:'#zoo',who:'🐾',name:'Vườn thú cưng',t:'Bước 1 · Chuồng thú',m:'Các bạn thú dẫn bạn qua 3 bước thao tác.',ex:'Chạm vào một bạn thú để nghe hướng dẫn.'}],
 'vat_tu_qua_khu':[{sel:'#ma',who:'🕯',name:'Em của ngày hôm qua',t:'Bước 1 · Mã vật tư',m:'Nhập mã vật tư đã ngưng hoặc đứt hàng.',ex:'Gõ mã KK.'},{sel:'#add',who:'🕯',name:'Em của ngày hôm qua',t:'Bước 2 · Thêm',m:'Bấm để thêm vào danh sách.',ex:'Danh sách lưu trên máy bạn.'}],
 'tim_kiem_nhap':[{sel:'#q',who:'🦉',name:'Cú Thông Thái',t:'Bước 1 · Hỏi Cú',m:'Gõ điều cần tìm, Cú lọc theo ren, kích thước, màu, bề mặt.',ex:'Gõ <b>phi 8</b> rồi chọn thêm bộ lọc.'},{sel:'#exp',who:'🦉',name:'Cú Thông Thái',t:'Bước 2 · Mở rộng',m:'Mở rộng bộ lọc để thu hẹp kết quả.',ex:'Chọn thêm ren ngoài → còn ít món hơn.'}],
 'nha_huan_luyen_nhap':[{sel:'#gauge',who:'🏋',name:'Nhà huấn luyện',t:'Bước 1 · Đồng hồ',m:'Đồng hồ cho biết mức độ ổn của kho theo các tiêu chí.',ex:'Kim càng xanh càng ổn.'},{sel:'#b1',who:'🏋',name:'Nhà huấn luyện',t:'Bước 2 · Bài tập',m:'Mỗi nút là một bài tập nhỏ (Kaizen).',ex:'Làm 1 bài là đã Kaizen.'}],
 'phieu_khan_cap_nhap':[{sel:'#q',who:'🧾',name:'Phiếu lấy hàng khẩn',t:'Bước 1 · Thêm món',m:'Gõ mã KK hoặc tên, bấm Thêm.',ex:'Thêm <b>KK-0036</b>.'},{sel:'#pr',who:'🧾',name:'Phiếu lấy hàng khẩn',t:'Bước 2 · In phiếu',m:'In phiếu cho ca đêm hoặc bảo vệ.',ex:'Bấm In → mang theo khi đi lấy.'}],
 'vu_tru_bo_sung_nhap':[{sel:'#tabs',who:'✨',name:'6 công cụ vũ trụ',t:'Bước 1 · Chọn công cụ',m:'Các tab là 6 công cụ bổ sung (hố đen, vật chất tối...).',ex:'Bấm lần lượt từng tab để xem.'},{sel:'#b1csv',who:'📄',name:'6 công cụ vũ trụ',t:'Bước 2 · Xuất CSV',m:'Tải kết quả công cụ đang mở ra CSV.',ex:'Mở bằng Excel.'}],
 lay_hang:[
  {sel:'#q',who:'🧺',name:'Giỏ Lấy Hàng',t:'Bước 1 · Thêm món cần lấy',m:'Gõ mã KK hoặc ô, bấm Thêm. Thêm nhiều món để trang tự xếp lộ trình ngắn nhất.',ex:'Thêm <b>KK-0036</b>, <b>KK-0163</b>, <b>KK-0100</b> → thấy thứ tự đi và thời gian ước tính.'},
  {sel:'#rt',who:'🚪',name:'Cửa Kho',t:'Bước 2 · Quay về cửa',m:'Tích nếu muốn tính cả đường quay lại cửa.',ex:'Tích → quãng đường và thời gian cộng thêm lượt về.'},
  {sel:'#pr',who:'🖨',name:'Máy In',t:'Bước 3 · In phiếu',m:'In phiếu lấy hàng để mang theo, hoặc bấm Bay cả lộ trình để xem trong phi thuyền.',ex:'Bấm <b>In</b> → phiếu có thứ tự ô và số huy hiệu.'}
 ]
};
function pageKey(){var n=(location.pathname.split('/').pop()||'index').replace(/\.html?$/,'');if(PAGES[n])return n;return /^index/.test(n)||n===''?'index':/^trang_chu/.test(n)?'trang_chu':/^spaceship/.test(n)?'spaceship':/^quan_tri/.test(n)?'quan_tri':/^lay_hang/.test(n)?'lay_hang':'index'}
var STEPS=PAGES[pageKey()]||PAGES.index;
function css(){if(document.getElementById('tourcss'))return;var s=document.createElement('style');s.id='tourcss';s.textContent=
 '#tourb{position:fixed;inset:0;z-index:2147483000;background:transparent}'+
 '#tours{position:fixed;z-index:2147483001;border-radius:10px;pointer-events:none;box-shadow:0 0 0 9999px rgba(0,0,0,.72),0 0 0 3px #ffd54a,0 0 18px 6px rgba(255,213,74,.7);transition:all .25s ease;animation:tourp 1.2s ease-in-out infinite}'+
 '@keyframes tourp{50%{box-shadow:0 0 0 9999px rgba(0,0,0,.72),0 0 0 5px #ffd54a,0 0 26px 10px rgba(255,213,74,.9)}}'+
 '@media(prefers-reduced-motion:reduce){#tours{animation:none;transition:none}}'+
 '#tourt{position:fixed;z-index:2147483002;width:min(320px,calc(100vw - 24px));background:#fff;color:#1c2330;border-radius:14px;padding:12px 14px;box-shadow:0 8px 30px rgba(0,0,0,.45);font:15px/1.45 system-ui,-apple-system,sans-serif}'+
 '#tourt .h{display:flex;gap:10px;align-items:center;margin-bottom:6px}#tourt .w{font-size:34px;line-height:1}#tourt b.t{font-size:16px}#tourt small{display:block;color:#667085;font-size:12px}'+
 '#tourt .m{margin:4px 0 10px}#tourt .r{display:flex;gap:8px;align-items:center}#tourt .sp{flex:1}'+
 '#tourt button{min-height:40px;padding:0 14px;border-radius:10px;border:1px solid #1d4ed8;background:#fff;color:#1d4ed8;font:600 15px system-ui;cursor:pointer}#tourt button.p{background:#1d4ed8;color:#fff}#tourt button.s{border-color:#98a2b3;color:#667085}'+
 '#tourt .dots{color:#98a2b3;font-size:12px}#tourt .ex{background:#fff8e1;border-left:4px solid #ffb300;border-radius:8px;padding:6px 10px;margin:0 0 10px;font-size:14px}#tourfab{position:fixed;left:10px;bottom:calc(64px + env(safe-area-inset-bottom));z-index:2147482000;min-height:44px;padding:0 12px;border-radius:22px;border:1px solid #5b78d6;background:#0e1633e6;color:#cfe0ff;font:700 14px system-ui;cursor:pointer}';
 document.head.appendChild(s)}
var i=0,list=[],on=false,els={};
function done(v){try{localStorage.setItem(KEY,v?'1':'0')}catch(e){}}
function seen(){try{return localStorage.getItem(KEY)==='1'}catch(e){return false}}
function visible(el){if(!el)return false;var r=el.getBoundingClientRect();return r.width>4&&r.height>4}
function close(mark){if(!on)return;on=false;['tourb','tours','tourt'].forEach(function(id){var e=document.getElementById(id);if(e)e.remove()});document.removeEventListener('keydown',key,true);removeEventListener('resize',place);removeEventListener('scroll',place,true);if(mark)done(true)}
function key(e){if(e.key==='Escape'){close(true)}else if(e.key==='ArrowRight'||e.key==='Enter'){e.preventDefault();go(1)}else if(e.key==='ArrowLeft'){go(-1)}}
function place(){if(!on)return;var s=list[i],el=document.querySelector(s.sel);if(!visible(el)){return}
 var r=el.getBoundingClientRect(),pad=6;
 var S=els.s;S.style.left=(r.left-pad)+'px';S.style.top=(r.top-pad)+'px';S.style.width=(r.width+pad*2)+'px';S.style.height=(r.height+pad*2)+'px';
 var T=els.t,th=T.offsetHeight,vw=innerWidth,vh=innerHeight,tw=T.offsetWidth;
 var below=r.bottom+pad+12+th<=vh,top=below?r.bottom+pad+12:Math.max(8,r.top-pad-12-th);
 var left=Math.min(Math.max(12,r.left),vw-tw-12);T.style.top=top+'px';T.style.left=left+'px'}
function show(){var s=list[i],el=document.querySelector(s.sel);
 try{el.scrollIntoView({block:'center',behavior:'auto'})}catch(e){}
 var last=i===list.length-1;
 els.t.innerHTML='<div class="h"><div class="w">'+s.who+'</div><div><b class="t">'+s.t+'</b><small>'+s.name+' nói:</small></div></div><div class="m">'+s.m+'</div>'+(s.ex?'<div class="ex">💡 <b>Ví dụ:</b> '+s.ex+'</div>':'')+'<div class="r"><span class="dots">'+(i+1)+' / '+list.length+'</span><span class="sp"></span>'+(i>0?'<button type="button" id="tkb">‹ Quay lại</button>':'')+'<button type="button" class="p" id="tkn">'+(last?'Xong ✔':'Tiếp ›')+'</button></div><div class="r" style="margin-top:8px"><button type="button" class="s" id="tks" style="min-height:34px;font-size:13px">Bỏ qua hướng dẫn</button></div>';
 var b=document.getElementById('tkb'),n=document.getElementById('tkn');if(b)b.onclick=function(){go(-1)};n.onclick=function(){go(1)};document.getElementById('tks').onclick=function(){close(true)};
 setTimeout(place,40);n.focus()}
function go(d){var j=i+d;if(j<0)return;if(j>=list.length){close(true);return}i=j;show()}
function start(force){if(on)return;if(!force&&seen())return;css();
 list=STEPS.filter(function(s){return visible(document.querySelector(s.sel))});
 if(!list.length){try{console.warn('[tour] không có mục nào hiện trên trang này')}catch(e){}return}
 on=true;i=0;
 var b=document.createElement('div');b.id='tourb';b.addEventListener('click',function(e){e.stopPropagation()},true);
 var s=document.createElement('div');s.id='tours';var t=document.createElement('div');t.id='tourt';t.setAttribute('role','dialog');t.setAttribute('aria-label','Hướng dẫn sử dụng');
 document.body.appendChild(b);document.body.appendChild(s);document.body.appendChild(t);els={b:b,s:s,t:t};
 document.addEventListener('keydown',key,true);addEventListener('resize',place);addEventListener('scroll',place,true);show()}
window.KHO_TOUR={start:start,close:function(){close(false)},reset:function(){done(false)},seen:seen,steps:STEPS};
function addBtn(){var f=document.querySelector('#faq .fq');if(!f||document.getElementById('faqtour'))return;
 var d=document.createElement('div');d.style.cssText='margin-top:14px';d.innerHTML='<button type="button" id="faqtour" style="min-height:44px;padding:0 14px;border:1.5px solid #1d3fa8;border-radius:10px;background:transparent;color:inherit;font:600 15px system-ui;cursor:pointer">🎓 Chạy lại hướng dẫn</button>';f.appendChild(d);
 document.getElementById('faqtour').onclick=function(){var m=document.getElementById('faq');if(m)m.className='';document.body.style.overflow='';setTimeout(function(){start(true)},120)}}
function fab(){if(pageKey()==='index'||document.getElementById('tourfab'))return;css();var b=document.createElement('button');b.id='tourfab';b.type='button';b.textContent='🎓 Hướng dẫn';b.onclick=function(){start(true)};document.body.appendChild(b)}
function init(){addBtn();fab();var q=/[?&]tour=1\b/.test(location.search);if(q)setTimeout(function(){start(true)},500);else if(AUTO)setTimeout(function(){start(false)},900)}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',init);else init();
})();
