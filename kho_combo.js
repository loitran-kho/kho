/* Vật tư đi kèm / combo — lớp phủ (overlay), KHÔNG sửa data.js/kho_bosung.js.
   Mỗi nhóm: id, ten, luu_y (nhắc người xuất kho), ds:[{kk,vai}] (các KK trong nhóm), trong (các món nằm sẵn trong cùng 1 KK).
   Thêm nhóm mới: thêm 1 phần tử vào KHO_COMBO. Nguồn: Lợi xác nhận 05/12/2026 (trừ chỗ ghi "suy"). */
window.KHO_COMBO=[
 {id:'C1',ten:'Van điện từ Festo MFH-5-1/4 + cuộn',luu_y:'Van KHÔNG kèm cuộn: xuất van nhớ xuất cuộn MSFG-24/42-50/60 (Lợi xác nhận 05/12).',
  ds:[{kk:'KK-0199',vai:'van MFH-5-1/4'},{kk:'KK-0211',vai:'cuộn MSFG-24/42-50/60'}]},
 {id:'C2',ten:'Van Pneumax dòng 400 + cuộn MB11',luu_y:'Theo catalogue Pneumax, cuộn M11 = 24 V DC 3,8 W cho dòng 400. SUY, chưa được Lợi xác nhận riêng cho cuộn rời KK-0210.',
  ds:[{kk:'KK-0198',vai:'van 484.52.0.1.M11 (kèm giắc + gioăng)'},{kk:'KK-0209',vai:'van 484.52.0.1.M11 (đã gắn cuộn)'},{kk:'KK-0205',vai:'van 484.32.0.1.M11'},{kk:'KK-9205',vai:'van 488.32.0.1.M11'},{kk:'KK-0210',vai:'cuộn rời MB11'}]},
 {id:'C3',ten:'Van SMC I-VT307-5D-02 + đầu nối khí',luu_y:'Đã gắn sẵn 1 đầu nối khí Festo Ø8 ren 13 (vật tư nhập lại/mượn test máy, trả nguyên bộ). Xuất van nên xuất cả đầu nối.',
  ds:[{kk:'KK-0194',vai:'van + đầu nối đã gắn'}],trong:'1 đầu nối khí Festo Ø8 ren 13 đã gắn sẵn'},
 {id:'C4',ten:'Bộ xử lý khí Festo FRC-1/2-D-MIDI-KA',luu_y:'Xuất bộ phải kiểm đủ đồng hồ và giá đỡ đi kèm.',
  ds:[{kk:'KK-0192',vai:'2 bộ'}],trong:'2 đồng hồ áp MA-50-16-1/4 + 2 giá đỡ HFOE-D-MIDI/MAXI + tờ hướng dẫn'},
 {id:'C5',ten:'Bộ lọc–điều áp + châm dầu AirTAC AFR/AFC2000',luu_y:'Phụ kiện kèm theo là đồng hồ áp rời (Lợi xác nhận 05/12). Kiểm đủ đồng hồ khi xuất.',
  ds:[{kk:'KK-0193',vai:'bộ AFR2000G / AFC2000C1'}],trong:'1 đồng hồ áp AirTAC rời'},
 {id:'C6',ten:'Van điều áp Festo kèm đồng hồ PAGN-40-10-G18',luu_y:'Một số bộ có thể không kèm đồng hồ (ghi chú nhãn KK-0178 mờ). Kiểm khi xuất.',
  ds:[{kk:'KK-0203',vai:'LR-1/4-D-7-MINI kèm đồng hồ'},{kk:'KK-0178',vai:'LR-1/4-D-7-MINI (có bộ kèm đồng hồ)'}]},
 {id:'C7',ten:'Hộp Festo LR-1/4-D-O-MINI nghi thiếu phụ tùng',luu_y:'Bao bì không khớp ruột; Lợi nghiêng về khả năng mất phụ tùng (có thể là đồng hồ) trong hộp. Cùng model còn ở KK-9178 và KK-0202.',
  ds:[{kk:'KK-0189',vai:'hộp nghi thiếu phụ tùng'},{kk:'KK-9178',vai:'cùng model, tách từ KK-0178'},{kk:'KK-0202',vai:'cùng model'}]},
 {id:'C8',ten:'Van KCC KS320S + cuộn K22-02 (nhập lại)',luu_y:'Chứng từ bán hàng ghi 2 loại riêng: khả năng cao sẽ tách thành 2 dòng khi xuất.',
  ds:[{kk:'KK-0191',vai:'van + cuộn trong cùng 1 KK'}],trong:'cuộn K22-02 lắp trên van KS320S'}
];
/* Trạng thái combo từng KK (NHÁP, Lợi đã đồng ý có cột này 05/12; sửa chữ ở đây nếu cần). Giá trị: 'Đủ bộ' | 'Thiếu phụ kiện' | 'Nghi thiếu phụ tùng' | 'Rời (thuộc combo)' | 'Đủ bộ (sẽ tách khi xuất)' */
window.KHO_COMBO_ST={'KK-0199':'Rời (thuộc combo)','KK-0211':'Rời (thuộc combo)','KK-0198':'Đủ bộ','KK-0209':'Đủ bộ','KK-0205':'Rời (thuộc combo)','KK-9205':'Rời (thuộc combo)','KK-0210':'Rời (thuộc combo)','KK-0194':'Đủ bộ','KK-0192':'Đủ bộ','KK-0193':'Đủ bộ','KK-0203':'Đủ bộ','KK-0178':'Đủ bộ','KK-0189':'Nghi thiếu phụ tùng','KK-9178':'Rời (thuộc combo)','KK-0202':'Rời (thuộc combo)','KK-0191':'Đủ bộ (sẽ tách khi xuất)'};
window.KHO_COMBO_HTML=function(kk,esc){
  esc=esc||function(s){return String(s).replace(/[&<>"]/g,function(c){return{'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]})};
  var g=(window.KHO_COMBO||[]).filter(function(x){return x.ds.some(function(d){return d.kk===kk})});
  if(!g.length)return '';
  return g.map(function(x){
    var o=x.ds.filter(function(d){return d.kk!==kk}).map(function(d){return '<a href="#'+d.kk+'">'+esc(d.kk)+'</a> ('+esc(d.vai)+')'}).join(' · ');
    var s=(window.KHO_COMBO_ST||{})[kk];return '<div class="note combo"><strong>🔗 Vật tư đi kèm (combo): '+esc(x.ten)+(s?' · <u>'+esc(s)+'</u>':'')+'</strong>'+(x.trong?'Nằm sẵn trong KK này: '+esc(x.trong)+'. ':'')+(o?'Món liên quan: '+o+'. ':'')+'<br><em>Khi xuất kho:</em> '+esc(x.luu_y)+'</div>';
  }).join('');
};
