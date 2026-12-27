/* GET /api/summary — tổng quan DEMO. Số liệu là ẢNH CHỤP cố định (27/12/2026) lấy từ web tĩnh, KHÔNG đọc WMS/Google Sheet.
   Muốn số sống thì phải thêm lớp đọc có duyệt (PR riêng). */
import {json,preflight} from '../_cors.js';
export async function onRequest(context){
  const p=preflight(context.request);if(p)return p;
  if(context.request.method!=='GET')return json({ok:false,loi:'Chỉ hỗ trợ GET'},405,context.request);
  return json({
    ok:true,che_do:'MÔ PHỎNG – CHỜ DUYỆT',
    nguon:'anh_chup_27-12-2026 (không phải số sống)',
    tong_kk:454,so_o_trong_ban_ve:1562,so_cum:25,
    ghi_chu:'Chưa nối WMS/Google Sheet. Số kg trong web là ƯỚC. Không có tên người, giá, PO.',
    time:new Date().toISOString()
  },200,context.request);
}
