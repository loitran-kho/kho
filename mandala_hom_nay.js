/* mandala_hom_nay.js — khối "📌 Hôm nay" của Mandala (dồn từ trang chủ cũ): vòng lặp phản hồi, 5 thao tác gần nhất, Kaizen mỗi ngày.
   Chỉ ĐỌC dữ liệu repo + localStorage của máy này. Không có tên người, giá, PO/DO. Số tính lúc mở trang. */
(function(){'use strict';
function $(i){return document.getElementById(i)}
function esc(s){return String(s==null?'':s).replace(/[&<>"']/g,function(c){return{'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]})}
function ls(k,v){try{if(v===undefined)return localStorage.getItem(k);localStorage.setItem(k,v)}catch(e){return null}}
if(!$('secToday'))return;
/* 1) Dòng thời gian */
var nk=[];try{nk=JSON.parse(ls('nhat_ky_xnt')||'[]')}catch(e){}
var t=nk.slice(-5).reverse();
$('tl').innerHTML=t.length?t.map(function(e){return '<li class="'+(e.act==='LECH'?'x':'')+'"><b>'+(e.act==='LECH'?'Báo lệch':'Xuất')+'</b> '+esc(e.qty)+' '+esc(e.dvt)+' · <a href="index.html?tc=1#'+esc(e.kk)+'">'+esc(e.kk)+'</a><br><small>'+esc(e.d)+' '+esc(e.t)+(e.act==='LECH'?' · sổ '+esc(e.so):'')+'</small></li>'}).join(''):'<li><small>Chưa có thao tác nào trên máy này.</small></li>';
/* 2) Vòng lặp phản hồi */
function pd(v){v=(v||'').trim();var m=/^(\d{1,2})\/(\d{1,2})\/(\d{4})$/.exec(v);if(m)return new Date(+m[3],+m[2]-1,+m[1]);m=/^(\d{1,2})\/(\d{4})$/.exec(v);if(m)return new Date(+m[2],+m[1],0);return null}
var R=window.MANDALA_ROWS||[],today=new Date();today.setHours(0,0,0,0);
var exp=0,soon=0,pend=0,nokt=0,low=0,hsd=0;
R.forEach(function(r){var d=pd(r.hsd);if(r.hsd)hsd++;if(d){var n=Math.round((d-today)/864e5);if(n<0)exp++;else if(n<30)soon++}
 if(r.tt&&r.tt!=='Đạt')pend++;if(!r.kt)nokt++;if(/xác nhận/i.test(r.cx||'')||r.cc==='Thấp')low++});
var over=window.MANDALA_OVER?window.MANDALA_OVER():0;
function chip(cls,n,txt,h){return '<a class="'+(n?cls:'g')+'" href="'+h+'"><b>'+n+'</b> '+txt+'</a>'}
$('fb').innerHTML=chip('r',exp,'quá hạn dùng','index.html?tc=1')+chip('y',soon,'sắp hết hạn (&lt;30 ngày)','index.html?tc=1')+chip('y',pend,'chờ xử lý','index.html?tc=1')+chip('y',low,'cần xác nhận','index.html?tc=1')+chip('y',nokt,'thiếu kích thước','index.html?tc=1')+chip('r',over,'ô quá tải (ước)','#secMap');
$('fbn').textContent=R.length+' dòng. Số "quá tải" dùng kg ƯỚC; hạn dùng chỉ tính dòng có ghi HSD ('+hsd+' dòng).';
/* 3) Kaizen mỗi ngày */
var Q=[
['Hôm nay thử kiểm tra 5 ô bất kỳ xem số lượng trên kệ có khớp với sổ không?','index.html?tc=1'],
['Chọn 1 vật tư bạn hay phải hỏi "nó nằm ở đâu?" — thử ghi lại vị trí và tên gọi dân gian của nó.','tim_kiem_nhap.html'],
['Tìm 3 vật tư chưa có kích thước trong dữ liệu và đo bổ sung (thước kéo, ghi bằng mm).',''],
['Đi một vòng hành lang: có thùng/box nào lệch nhãn hoặc nhãn bị mờ không? Chụp lại 1 cái.',''],
['Thử gõ 1 vật tư bằng tên dân gian vào ô tìm kiếm. Không ra? Đó là dữ liệu quý cho từ điển.','tim_kiem_nhap.html'],
['Xem 1 tầng kệ trên "Bác sĩ khám kệ": có ô nào quá đầy hoặc quá trống đáng điều chỉnh không?','danh_gia_tang.html'],
['Chọn 1 ô và đếm lại thật, rồi so với sổ. Chênh bao nhiêu? Ghi lại nguyên nhân có thể.',''],
['Có vật tư nào hết hạn hoặc sắp hết hạn trong tháng này chưa được tách riêng không?','index.html?tc=1'],
['Thử đi tới 1 ô bằng ⚡ Dịch chuyển tức thời rồi ra thực tế kiểm tra có đúng chỗ không.','kho_3D_three.html'],
['Tìm 1 vật tư nặng đang để tầng cao. Hạ xuống tầng thấp được không? (an toàn trước)',''],
['Xem lại từ khoá bị tìm mà không ra kết quả — có từ nào cần thêm vào từ điển?','thong_ke_tra_cuu.html'],
['Chọn 1 thiết bị trong kho (quạt, camera, cửa cuốn) và kiểm tra bằng mắt xem có gì bất thường không (tiếng ồn, bụi, nóng).','dien_kho_nhap.html'],
['Chụp 1 ảnh nhãn kệ chưa có trong bộ ảnh (F2, F3, F11, F12.1) để đối chiếu mã ô.',''],
['Dọn 1 góc gọn hơn hôm qua, dù chỉ 1 mét vuông. 5 phút thôi.',''],
['Có 2 vật tư giống nhau nằm 2 chỗ khác nhau không? Ghi lại để xem có nên gom lại.',''],
['Hỏi 1 anh em: "Món nào khó tìm nhất với bạn?" rồi ghi vào từ điển dân gian.','tim_kiem_nhap.html'],
['Thử xem 1 vật tư "ngưng/đứt hàng" cũ: còn tồn không? Có thay thế được bằng gì?','vat_tu_qua_khu.html'],
['Kiểm 1 ô trong khu tự trị (F11/F12) đối chiếu tem niêm phong.','khu_tu_tri_nhap.html'],
['Đo lại 1 kích thước còn nghi ngờ trong kho (thanh chắn xanh, hộp trên cửa cuốn, tủ điện…) rồi ghi lại để cập nhật.',''],
['Nghỉ 2 phút, uống nước, vươn vai. Làm việc bền hơn làm việc gấp.','']
];
var d=new Date(),key=d.getFullYear()+'-'+(d.getMonth()+1)+'-'+d.getDate(),day=Math.floor(d/864e5),off=0;
function done(){try{return JSON.parse(ls('kho_kaizen_done')||'{}')}catch(e){return{}}}
function streak(){var D=done(),n=0,x=new Date();for(;;){var k=x.getFullYear()+'-'+(x.getMonth()+1)+'-'+x.getDate();if(D[k]){n++;x.setDate(x.getDate()-1)}else if(n===0&&k===key){x.setDate(x.getDate()-1)}else break}return n}
function show(){var i=(day+off)%Q.length,q=Q[i];$('kzd').textContent=d.toLocaleDateString('vi-VN');$('kzq').textContent=q[0];
 $('kzl').innerHTML=q[1]?'👉 <a href="'+q[1]+'" style="color:#7dd3fc">Mở trang liên quan</a>':'';var D=done(),dn=!!D[key];$('kzok').className='btn'+(dn?' ok':'');$('kzok').textContent=dn?'✅ Đã thử hôm nay — giỏi lắm!':'✅ Hôm nay mình đã thử';
 $('kzs').textContent='Đã thử '+Object.keys(D).length+' ngày · chuỗi liên tiếp '+streak()+' ngày (lưu trên máy này). Làm được 1 việc nhỏ là đã Kaizen rồi.'}
$('kzok').onclick=function(){var D=done();if(D[key])delete D[key];else D[key]=1;ls('kho_kaizen_done',JSON.stringify(D));show()};
$('kzn').onclick=function(){off++;show()};show();
})();
