/* POST /api/note {noi_dung} — chỉ ECHO lại nội dung đã làm sạch. KHÔNG ghi file/DB/KV, không lưu gì.
   Chặn: HTML, dãy số giống CCCD (9 hoặc 12 số), số điện thoại, số tiền/giá. Tối đa 280 ký tự. */
import {json,preflight} from '../_cors.js';
const LIMIT=280;
export function kiemTra(t){
  if(typeof t!=='string')return 'noi_dung phải là chữ';
  const s=t.trim();
  if(!s)return 'noi_dung đang trống';
  if(s.length>LIMIT)return 'noi_dung dài quá '+LIMIT+' ký tự';
  if(/[<>]/.test(s))return 'không cho phép ký tự HTML < >';
  const so=s.replace(/[\s.\-]/g,'');
  if(/\d{12}/.test(so)||/(^|\D)\d{9}(\D|$)/.test(s.replace(/[\s.\-]/g,'')))return 'có dãy số giống CCCD, hãy bỏ đi';
  if(/(\+?84|0)\d{9,10}/.test(so))return 'có số giống số điện thoại, hãy bỏ đi';
  if(/\d[\d.,]*\s*(đ|₫|vnd|vnđ|k\b|tr\b|triệu|nghìn|usd|\$)/i.test(s)||/(giá|gia|price|po|đơn giá)\s*[:=]?\s*\d/i.test(s))return 'có vẻ là giá tiền/PO, không đưa vào đây';
  return null;
}
export async function onRequest(context){
  const p=preflight(context.request);if(p)return p;
  if(context.request.method!=='POST')return json({ok:false,loi:'Chỉ hỗ trợ POST'},405,context.request);
  let b;try{b=await context.request.json()}catch(e){return json({ok:false,loi:'Cần JSON dạng {"noi_dung":"..."}'},400,context.request)}
  const loi=kiemTra(b&&b.noi_dung);
  if(loi)return json({ok:false,loi},400,context.request);
  return json({ok:true,che_do:'ECHO – KHÔNG LƯU',luu:false,noi_dung:b.noi_dung.trim(),time:new Date().toISOString()},200,context.request);
}
