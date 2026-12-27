/* khung_chung.js — "Khung thống nhất" cho các trang chính (OVERLAY, không xoá/không đụng logic trang). 28/12/2026.
   Thêm 1 dải chân trang nằm trong dòng nội dung (không che nút nổi): 🌌 Bản đồ vũ trụ · ☸️ Mandala · 🃏 Thẻ Bài · 🛰️ Kho 3D
   + banner nhỏ "MÔ PHỎNG – CHỜ DUYỆT" nếu trang là bản nháp/mô phỏng. Bảng màu tối, bo góc 999px, nút cao ≥ 40px. */
(function(){'use strict';
if(window.__KHUNG)return;window.__KHUNG=1;
var f=(location.pathname.split('/').pop()||'index.html').toLowerCase();
var SIM=/nhap|mo_phong|whatif|demo|thanh_pho_kho|san_the|bim_kho|mandala|do_thuc_te/.test(f);
var N=[['ban_do_vu_tru.html','🌌 Bản đồ vũ trụ'],['mandala_kho.html','☸️ Mandala'],['the_bai_gia_pha_nhap.html','🃏 Thẻ Bài'],['kho_3D_three.html','🛰️ Kho 3D'],['index.html','🔍 Tra cứu']];
var css='.kc-f{max-width:980px;margin:22px auto 96px;padding:10px 14px;box-sizing:border-box;font:13px/1.4 system-ui,-apple-system,sans-serif;color:#cfe0ff;text-align:center}'+
'.kc-f .b{display:flex;flex-wrap:wrap;gap:7px;justify-content:center}.kc-f a{display:inline-flex;align-items:center;min-height:42px;padding:0 14px;border-radius:999px;border:1px solid #3b4d86;background:#0e1738;color:#cfe0ff;text-decoration:none;font-weight:700}.kc-f a.on{border-color:#facc15;color:#fde68a;background:#2a2000}'+
'.kc-f .s{margin:0 auto 8px;display:inline-block;padding:5px 12px;border-radius:999px;background:#3a2a00;border:1px solid #a37a00;color:#ffe9a6;font-size:12px}.kc-f .t{margin-top:7px;color:#8fa2d0;font-size:11.5px}';
var st=document.createElement('style');st.textContent=css;document.head.appendChild(st);
function go(){if(document.getElementById('kcF'))return;var d=document.createElement('div');d.id='kcF';d.className='kc-f';
 d.innerHTML=(SIM?'<div class="s">⚠️ MÔ PHỎNG – CHỜ DUYỆT · số liệu mẫu hoặc ước tính, không dùng để ra quyết định lấy hàng</div>':'')+'<div class="b">'+N.map(function(x){return '<a href="'+x[0]+'"'+(x[0]===f?' class="on" aria-current="page"':'')+'>'+x[1]+'</a>'}).join('')+'</div><div class="t">Khung chung của vũ trụ kho · mọi trang đều về được 3 nơi chính</div>';
 document.body.appendChild(d)}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',go);else go();
})();
