/* Dùng chung cho functions/api/*. KHÔNG phải route (tên bắt đầu bằng _ nên Cloudflare không phát ra URL). */
export const CORS={'Access-Control-Allow-Origin':'*','Access-Control-Allow-Methods':'GET,POST,OPTIONS','Access-Control-Allow-Headers':'Content-Type','Cache-Control':'no-store'};
export function json(obj,status){return new Response(JSON.stringify(obj),{status:status||200,headers:Object.assign({'Content-Type':'application/json; charset=utf-8'},CORS)})}
export function preflight(request){return request.method==='OPTIONS'?new Response(null,{status:204,headers:CORS}):null}
