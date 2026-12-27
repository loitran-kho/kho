/* Dùng chung cho functions/api/*. Tên bắt đầu bằng _ nên Cloudflare không phát ra URL.
   CORS: chỉ cho các origin tin cậy gọi (web kho trên GitHub Pages, chính Cloudflare Pages của kho, localhost để thử). */
const OK=[/^https:\/\/loitran-kho\.github\.io$/,/^https:\/\/([a-z0-9-]+\.)?kho-8gm\.pages\.dev$/,/^http:\/\/localhost:\d+$/];
export function cors(request){
  const o=request&&request.headers&&request.headers.get('Origin')||'';
  const h={'Access-Control-Allow-Methods':'GET,POST,OPTIONS','Access-Control-Allow-Headers':'Content-Type','Cache-Control':'no-store','Vary':'Origin'};
  if(OK.some(function(r){return r.test(o)}))h['Access-Control-Allow-Origin']=o;
  return h}
export function json(obj,status,request){return new Response(JSON.stringify(obj),{status:status||200,headers:Object.assign({'Content-Type':'application/json; charset=utf-8'},cors(request))})}
export function preflight(request){return request.method==='OPTIONS'?new Response(null,{status:204,headers:cors(request)}):null}
