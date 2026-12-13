/* canh_bao.js — cảnh báo gắn theo mã KK (overlay, KHÔNG sửa dòng dữ liệu gốc). 13/12/2026.
   Dạng: CANH_BAO['KK-xxxx']={muc:'do'|'vang', vi:'nội dung'}. Hiện ở đầu thẻ vật tư qua CANH_BAO_HTML(r,esc). */
window.CANH_BAO={
"KK-0346":{muc:"do",vi:"NSX trên nhãn kiểm kê ghi nhầm 05/2026. ĐÚNG là 05/2025 (Lợi xác nhận 13/12; khớp Series 05-2025:02 in trên túi Festo)."},
"KK-0324":{muc:"vang",vi:"Van AC220V (chung ảnh với KK-0347 DC24V): kiểm đúng điện áp ghi trên cuộn trước khi cấp điện; 220V nhờ thợ điện."},
"KK-0347":{muc:"vang",vi:"Van DC24V (tách từ KK-0324, chung ảnh): kiểm đúng điện áp ghi trên cuộn trước khi cấp điện."}
};
(function(){try{var s=document.createElement('style');s.textContent='.cbao{margin:8px 0;padding:8px 10px;border-radius:8px;font-size:13px;line-height:1.4;font-weight:600}.cbao-do{background:#fde3e3;color:#a11;border:1px solid #e57373}.cbao-vang{background:#fff3c4;color:#7a5b00;border:1px solid #e0b73a}@media(prefers-color-scheme:dark){.cbao-do{background:#4a1a1a;color:#ffb4b4;border-color:#a33}.cbao-vang{background:#4a3d12;color:#ffe08a;border-color:#a8841f}}';document.head.appendChild(s)}catch(e){}})();
window.CANH_BAO_HTML=function(r,esc){var c=window.CANH_BAO&&CANH_BAO[r.kk];if(!c)return '';return '<div class="cbao cbao-'+c.muc+'" role="alert">'+(c.muc==='do'?'⚠ CẢNH BÁO: ':'⚠ Lưu ý: ')+esc(c.vi)+'</div>'};
