/* GET /api/hello — kiểm tra backend serverless (Cloudflare Pages Functions). Chỉ đọc, không dữ liệu kho. */
import {json,preflight} from '../_cors.js';
export async function onRequest(context){
  const p=preflight(context.request);if(p)return p;
  if(context.request.method!=='GET')return json({ok:false,loi:'Chỉ hỗ trợ GET'},405,context.request);
  return json({ok:true,message:'Backend serverless demo đang chạy',che_do:'DEMO – chỉ đọc',time:new Date().toISOString()},200,context.request);
}
