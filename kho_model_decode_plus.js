/* kho_model_decode_plus.js — "Từ điển sống" giải nghĩa model (OVERLAY, chỉ đọc, KHÔNG sửa dữ liệu kho). 28/12/2026.
   Mở rộng kho_model_decode.js: thêm họ model của SMC / Festo / Airtac / STNC / Yuken (mức HỌ SẢN PHẨM + Ø + hành trình).
   Luật bất biến: chỗ nào chưa chắc -> chữ vàng "Chưa có trong từ điển", KHÔNG đoán điện áp / áp suất / hậu tố lạ.
   Nguồn: kiến thức catalog chung của AI Claude, CHƯA đối chiếu datasheet -> "AI Claude tra — cần kỹ thuật xác minh".
   Nút "➕ Bổ sung từ điển": ghi NHÁP trên máy này + Copy CSV gửi Acc1 merge; KHÔNG tự ghi vào từ điển chính. */
(function(){'use strict';
var BASE=window.MODEL_DECODE_HTML,RULE=window.KHO_DECODE_RULE;if(!BASE||!RULE)return;
var TC='trung bình — AI Claude tra, cần kỹ thuật xác minh';
function mm(n){return String(n)}
function bore(m){return 'Đường kính piston Ø'+m+' mm'}
function stroke(p){return /^\d+$/.test(p)?'Hành trình '+p+' mm':null}
/* Mỗi họ: b=regex hãng, re=regex phần đầu mã, name=tên họ, t0(m)=nghĩa phần đầu, t[i]=hàm cho phần thứ i+1, whole(raw)=tách cả mã khi chỉ có 1 phần */
var FAM=[
 {b:/smc/i,re:/^CXSM(\d+)$/,n:'Xi lanh hai ty dẫn hướng (dual rod) kiểu ổ trượt — SMC CXS',t0:function(m){return 'CXSM = xi lanh 2 ty, ổ trượt (slide bearing). '+bore(m[1])},t:[stroke]},
 {b:/smc/i,re:/^CXSL(\d+)$/,n:'Xi lanh hai ty — SMC CXS',t0:function(m){return 'CXSL = xi lanh 2 ty, ổ bi (ball bushing). '+bore(m[1])},t:[stroke]},
 {b:/smc/i,re:/^CD?Q2([A-Z]?)(\d+)$/,n:'Xi lanh compact SMC CQ2',t0:function(m,raw){return (/^CDQ2/.test(raw)?'CDQ2 = CQ2 có nam châm gắn cảm biến từ':'CQ2 = xi lanh compact')+(m[1]?'; ký tự kiểu lắp "'+m[1]+'" (SUY, chưa đối chiếu)':'')+'. '+bore(m[2])},t:[function(p){var x=/^(\d+)(.*)$/.exec(p);return x?'Hành trình '+x[1]+' mm'+(x[2]?'; hậu tố "'+x[2]+'" CHƯA tra (chờ đối chiếu)':''):null}]},
 {b:/smc/i,re:/^CD?J2([A-Z]?)(\d+)$/,n:'Xi lanh tròn mini SMC CJ2',t0:function(m,raw){return (/^CDJ2/.test(raw)?'CDJ2 = CJ2 có nam châm':'CJ2 = xi lanh tròn mini')+'. '+bore(m[2])},t:[function(p){var x=/^(\d+)(.*)$/.exec(p);return x?'Hành trình '+x[1]+' mm'+(x[2]?'; hậu tố "'+x[2]+'" CHƯA tra':''):null}]},
 {b:/smc/i,re:/^C?D?P96$/,n:'Xi lanh tiêu chuẩn ISO SMC CP96',t0:function(){return 'CP96 = xi lanh tiêu chuẩn ISO 15552 của SMC'},t:[]},
 {b:/smc/i,re:/^SY(\d)\d{3}$/,n:'Van điện từ 5 cổng SMC SY',t0:function(m){return 'SY = van điện từ 5 cổng dòng SY; chữ số đầu "'+m[1]+'" = cỡ thân SY'+m[1]+'000'},t:[]},
 {b:/smc/i,re:/^KQ[0-9A-Z]*$/,n:'Đầu nối ống cắm nhanh SMC KQ',t0:function(){return 'KQ… = đầu nối cắm nhanh (one-touch fitting) SMC; mã phụ phía sau (kiểu, cỡ ống, ren) chưa tra'},t:[]},
 {b:/smc/i,re:/^AS\d{4}F?$/,n:'Van tiết lưu SMC AS',t0:function(){return 'AS… = van tiết lưu lưu lượng (speed controller) SMC'},t:[]},
 {b:/festo/i,re:/^QS([LYT]?)$/,n:'Đầu nối cắm nhanh Festo QS',t0:function(m){return {'':'QS = Quick Star (đầu nối cắm nhanh thẳng)',L:'QSL = Quick Star chữ L (cút 90°)',Y:'QSY = Quick Star chữ Y (chia 2 ngả)',T:'QST = Quick Star chữ T (chia 3 ngả)'}[m[1]]},t:[function(p){return /^\d+\/\d+$|^G\d+\/\d+$/.test(p)?'Ren cổng '+p+' inch':/^M\d+$/.test(p)?'Ren cổng '+p+' (ren mét)':/^\d+$/.test(p)?'Đường kính NGOÀI ống khí Ø'+p+' mm':null},function(p){return /^\d+$/.test(p)?'Đường kính NGOÀI ống khí Ø'+p+' mm':null}]},
 {b:/festo/i,re:/^LFR$/,n:'Bộ lọc + điều áp Festo LFR',t0:function(){return 'LFR = bộ lọc + điều áp (filter regulator), không tra dầu'},t:[]},
 {b:/festo/i,re:/^HE$/,n:'Van chặn Festo HE',t0:function(){return 'HE = van chặn đóng/mở (shut-off valve), thường gắn đầu cụm lọc FRL'},t:[]},
 {b:/festo/i,re:/^MPPE$/,n:'Van điều áp tỉ lệ Festo MPPE',t0:function(){return 'MPPE = van điều áp tỉ lệ (proportional pressure regulator)'},t:[]},
 {b:/festo/i,re:/^SDE\d?$/,n:'Cảm biến áp suất Festo SDE',t0:function(){return 'SDE = cảm biến áp suất (pressure sensor)'},t:[]},
 {b:/festo/i,re:/^AEVC$/,n:'Xi lanh hành trình ngắn Festo AEVC',t0:function(){return 'AEVC = xi lanh hành trình ngắn (short-stroke cylinder)'},t:[function(p){return /^\d+$/.test(p)?bore(p):null},stroke]},
 {b:/festo/i,re:/^VUVG$|^VUVS$/,n:'Van điện từ Festo',t0:function(m,raw){return raw+' = van điện từ Festo (dòng '+raw+'); mã phụ phía sau (chức năng, ren, điện áp) chưa tra'},t:[]},
 {b:/air-?tac/i,re:/^SDA$/,n:'Xi lanh compact mỏng Airtac SDA',whole:function(raw){var x=/^SDA(\d+)X(\d+)(.*)$/i.exec(raw);if(!x)return null;var o=[{ma:'SDA',ok:1,nghia:'SDA = xi lanh compact mỏng (thin/compact cylinder) Airtac'},{ma:x[1],ok:1,nghia:bore(x[1])},{ma:x[2],ok:1,nghia:'Hành trình '+x[2]+' mm'}];if(x[3])o.push({ma:x[3],ok:0,nghia:'Chưa có trong từ điển'});return o}},
 {b:/air-?tac|stnc/i,re:/^T[GN]N?$/,n:'Xi lanh hai ty TN/TGN',whole:function(raw){var x=/^(TGN|TN|TG)(\d+)X(\d+)(.*)$/i.exec(raw);if(!x)return null;var o=[{ma:x[1],ok:1,nghia:x[1]+' = xi lanh hai ty / dẫn hướng (SUY theo họ TN của Airtac; chưa đối chiếu datasheet hãng này)'},{ma:x[2],ok:1,nghia:bore(x[2])},{ma:x[3],ok:1,nghia:'Hành trình '+x[3]+' mm'}];if(x[4])o.push({ma:x[4],ok:0,nghia:'Chưa có trong từ điển'});return o}},
 {b:/air-?tac/i,re:/^ACQ$/,n:'Xi lanh compact Airtac ACQ',whole:function(raw){var x=/^ACQ(\d+)X(\d+)(.*)$/i.exec(raw);if(!x)return null;var o=[{ma:'ACQ',ok:1,nghia:'ACQ = xi lanh compact Airtac'},{ma:x[1],ok:1,nghia:bore(x[1])},{ma:x[2],ok:1,nghia:'Hành trình '+x[2]+' mm'}];if(x[3])o.push({ma:x[3],ok:0,nghia:'Chưa có trong từ điển'});return o}},
 {b:/air-?tac/i,re:/^AL\d{4}$/,n:'Bộ tra dầu Airtac AL',t0:function(){return 'AL… = bộ tra dầu khí nén (lubricator) Airtac; mã phụ (ren, cốc) chưa tra'},t:[]},
 {b:/air-?tac/i,re:/^GAR\d*$/,n:'Van điều áp Airtac GAR',t0:function(){return 'GAR… = van điều áp (regulator) Airtac; mã phụ chưa tra'},t:[]},
 {b:/yuken/i,re:/^DSG$/,n:'Van điều hướng thủy lực Yuken DSG',t0:function(){return 'DSG = van điều hướng điện từ thủy lực (solenoid directional valve) Yuken; cỡ/kiểu spool phía sau chưa tra'},t:[]}
];
function brandKey(hang){return String(hang||'')}
function dictTokens(r){var model=String(r.model||'').split(/\s*[;+\/]\s+|\s*;\s*/)[0].trim().toUpperCase();if(!model)return null;
 var parts=model.split(/-+/).filter(Boolean),p0=parts[0];
 for(var i=0;i<FAM.length;i++){var f=FAM[i];if(!f.b.test(r.hang||''))continue;
  if(f.whole){var key=/^(SDA|TGN|TN|TG|ACQ)/.exec(model);if(!key||!f.re.test(key[1]))continue;var w=f.whole(model);if(w)return {fam:f,toks:w,model:model}}
  else{var m=f.re.exec(p0);if(!m)continue;var toks=[{ma:p0,ok:1,nghia:f.t0(m,p0)}];
   for(var k=1;k<parts.length;k++){var h=f.t[k-1],n=h?h(parts[k]):null;toks.push(n?{ma:parts[k],ok:1,nghia:n}:{ma:parts[k],ok:0,nghia:'Chưa có trong từ điển'})}
   /* ký tự Festo/SMC đã biết trong từ điển gốc: lấy lại nếu phần phụ còn chưa rõ */
   var bn=/festo/i.test(r.hang)?'Festo':/smc/i.test(r.hang)?'SMC':'';
   if(bn){try{var base=RULE(bn,model);toks.forEach(function(t,j){if(!t.ok&&base[j]&&base[j].ok&&base[j].ma===t.ma)toks[j]=base[j]})}catch(e){}}
   return {fam:f,toks:toks,model:model}}}
 return null}
var CSS='.mdp-add{margin:8px 0 2px}.mdp-btn{font:700 12px system-ui;padding:6px 12px;border-radius:999px;border:1px solid #6c7fc4;background:#16204a;color:#cfe0ff;cursor:pointer;min-height:36px}.mdp-fm{display:none;margin-top:8px;padding:8px;border:1px dashed #6c7fc4;border-radius:10px;background:#0a1030}.mdp-fm.open{display:block}.mdp-fm label{display:block;font-size:12px;color:#a9bbea;margin:6px 0 2px}.mdp-fm input,.mdp-fm textarea{width:100%;box-sizing:border-box;font:13px system-ui;padding:7px;border-radius:8px;border:1px solid #475569;background:#0f1a3d;color:#e8eeff;min-height:38px}.mdp-fm .r{display:flex;gap:6px;flex-wrap:wrap;margin-top:8px}.mdp-fm .m{font-size:11.5px;color:#9fb0d6;margin-top:6px}.mdp-tag{display:inline-block;font-size:11px;padding:1px 7px;border-radius:999px;background:#3a2a00;color:#ffe27a;margin-left:4px}';
try{var st=document.createElement('style');st.textContent=CSS;document.head.appendChild(st)}catch(e){}
var CSS2='.mdc-chip.d2{background:rgba(249,115,22,.2);color:#fdba74;border:2px dashed #f97316}.mdc-chip.d3{background:rgba(239,68,68,.16);color:#fca5a5;border:2px dashed #ef4444}.mdc-chip.d1{background:rgba(249,115,22,.12);color:#fed7aa;border:2px dashed #fb923c}.mdc-t td.mdc-doan{background:rgba(249,115,22,.14);color:#fdba74;border-left:3px solid #f97316}.mdc-dw{margin:6px 0;padding:7px 10px;border-radius:8px;background:rgba(249,115,22,.16);border:1.5px solid #f97316;color:#fed7aa;font-weight:700}';
try{var st2=document.createElement('style');st2.textContent=CSS2;document.head.appendChild(st2)}catch(e){}
function nT(s){return String(s||'').toUpperCase().replace(/[^A-Z0-9]/g,'')}
function guessFor(model){var L=window.KHO_DOAN||[],m=normM(model);for(var i=0;i<L.length;i++)if(normM(L[i].m)===m)return L[i];return null}
var DL=['','khá chắc','đoán hợp lý','đoán yếu'];
/* điền ký tự chưa rõ bằng AI ĐOÁN (ok=2) và coi dấu phân cách là đã rõ */
function fillGuess(toks,model){var g=guessFor(model),n=0;toks.forEach(function(t){if(t.ok)return;if(!/[A-Za-z0-9]/.test(t.ma)){t.ok=1;t.nghia='Dấu phân cách';return}
 if(!g)return;var k=nT(t.ma);for(var i=0;i<g.t.length;i++)if(nT(g.t[i][0])===k){t.ok=2;t.dt=g.t[i][2];t.nghia='🤖 AI ĐOÁN ('+DL[g.t[i][2]]+'): '+g.t[i][1];n++;break}});return n}
function chips(toks){return '<div class="mdc-chips">'+toks.map(function(t,i){return '<button type="button" class="mdc-chip '+(t.ok===2?'d'+t.dt:t.ok?'c'+(i%5):'unk')+'" data-ma="'+esc(t.ma)+'" data-goc="" data-n="'+esc(t.nghia)+'">'+esc(t.ma)+(t.ok===2?' 🤖':t.ok?'':' ?')+'</button>'}).join('')+'</div><div class="mdc-detail">Bấm vào từng ô để xem nghĩa.</div>'}
function table(toks){return '<table class="mdc-t">'+toks.map(function(t){return '<tr><td><b>'+esc(t.ma)+'</b></td><td'+(t.ok===2?' class="mdc-doan"':t.ok?'':' class="mdc-miss"')+'>'+esc(t.nghia)+'</td></tr>'}).join('')+'</table>'}
var DW='<div class="mdc-dw">🔴 Có phần <b>AI ĐOÁN</b> (ô màu cam/đỏ) — chỉ mang tính tham khảo, <u>cần kỹ thuật xác minh thêm</u> trước khi dùng.</div>';
function renderDoan(model,hang,g){var toks=g.t.map(function(t){return {ma:t[0],ok:2,dt:t[2],nghia:'🤖 AI ĐOÁN ('+DL[t[2]]+'): '+t[1]}});
 var h='<details class="mdc"><summary>📖 Giải nghĩa model <b>'+esc(model)+'</b> <small>🔴 AI ĐOÁN — cần xác minh</small></summary>'+DW;
 if(g.w)h+='<div class="mdc-w">'+esc(g.w)+'</div>';
 h+='<div class="mdc-i">📚 Nhóm (đoán): <b>'+esc(g.n||'')+'</b> <span class="mdp-tag">AI Claude đoán, chưa có tài liệu đối chiếu</span></div>'+chips(toks)+table(toks);
 return h+addBox(model,hang)+'</details>'}
function esc(s){return String(s==null?'':s).replace(/[&<>"']/g,function(c){return{'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]})}
var KEY='kho_tudien_bosung_v1';
function load(){try{return JSON.parse(localStorage.getItem(KEY)||'[]')}catch(e){return[]}}
function save(a){try{localStorage.setItem(KEY,JSON.stringify(a))}catch(e){}}
function addBox(model,hang){var n=load().length;
 return '<div class="mdp-add"><button type="button" class="mdp-btn" data-mdp="open">➕ Bổ sung từ điển</button>'+
 '<div class="mdp-fm" data-model="'+esc(model)+'"><div class="m">Gõ ký tự / mã mà trang chưa giải nghĩa. Chỉ lưu NHÁP trên máy này, rồi Copy CSV gửi Acc1 merge. <b>Không ghi tên riêng</b>, chỉ ghi vai trò (kỹ thuật, kho…). Chỗ chưa chắc cứ để trống, đừng đoán.</div>'+
 '<label>Mã model</label><input data-f="model" value="'+esc(model)+'"><label>Hãng</label><input data-f="hang" value="'+esc(hang)+'">'+
 '<label>Ký tự / đoạn mã</label><input data-f="ky_tu" placeholder="vd: DCZ"><label>Nghĩa</label><textarea data-f="nghia" rows="2" placeholder="vd: xi lanh kiểu … (chưa chắc thì ghi chưa rõ)"></textarea>'+
 '<label>Nguồn (datasheet / website hãng / nhãn thật)</label><input data-f="nguon"><label>Người gửi (vai trò)</label><input data-f="nguoi" placeholder="vd: kỹ thuật bảo trì, acc kiểm kê">'+
 '<div class="r"><button type="button" class="mdp-btn" data-mdp="save">💾 Lưu nháp</button><button type="button" class="mdp-btn" data-mdp="copy">📋 Copy CSV (<span data-n>'+n+'</span>)</button></div><div class="m" data-msg></div></div></div>'}
function csvCell(v){v=String(v==null?'':v).replace(/[\r\n]+/g,' ');return /[",]/.test(v)?'"'+v.replace(/"/g,'""')+'"':v}
document.addEventListener('click',function(e){var b=e.target.closest&&e.target.closest('[data-mdp]');if(!b)return;var box=b.closest('.mdp-add'),fm=box.querySelector('.mdp-fm'),a=b.getAttribute('data-mdp');
 function g(k){var i=fm.querySelector('[data-f="'+k+'"]');return i?i.value.trim():''}
 function msg(t){fm.querySelector('[data-msg]').textContent=t}
 function cnt(){fm.querySelector('[data-n]').textContent=load().length}
 if(a==='open'){fm.classList.toggle('open');return}
 if(a==='save'){if(!g('ky_tu')||!g('nghia')){msg('⚠️ Cần ít nhất Ký tự và Nghĩa.');return}
  var L=load();L.push({model:g('model'),hang:g('hang'),ky_tu:g('ky_tu'),nghia:g('nghia'),nguon:g('nguon'),nguoi:g('nguoi'),ngay:new Date().toISOString().slice(0,10)});save(L);cnt();
  ['ky_tu','nghia'].forEach(function(k){fm.querySelector('[data-f="'+k+'"]').value=''});msg('✅ Đã lưu nháp trên máy này ('+L.length+' dòng). Chưa vào từ điển chính.');return}
 if(a==='copy'){var L2=load();if(!L2.length){msg('Chưa có dòng nháp nào.');return}
  var csv='model,hang,ky_tu,nghia,nguon,nguoi_gui,ngay\n'+L2.map(function(x){return [x.model,x.hang,x.ky_tu,x.nghia,x.nguon,x.nguoi,x.ngay].map(csvCell).join(',')}).join('\n');
  function ok(){msg('📋 Đã copy '+L2.length+' dòng. Dán gửi Acc1 để merge.')}
  try{navigator.clipboard.writeText(csv).then(ok,function(){window.prompt('Copy CSV:',csv)})}catch(x){window.prompt('Copy CSV:',csv)}}});
function render(model,hang,d){var toks=d.toks,ng=fillGuess(toks,model),unk=toks.filter(function(t){return !t.ok}).length;
 var h='<details class="mdc"><summary>📖 Giải nghĩa model <b>'+esc(model)+'</b> <small>🟡 suy theo họ sản phẩm — chưa đối chiếu datasheet'+(ng?' · 🔴 '+ng+' ký tự AI đoán':'')+(unk?' · '+unk+' ký tự chưa có trong từ điển':'')+'</small></summary>'+(ng?DW:'');
 h+='<div class="mdc-i">📚 Họ: <b>'+esc(d.fam.n)+'</b> <span class="mdp-tag">'+esc(TC)+'</span></div>';
 h+=chips(toks);
 h+='<div class="mdc-detail">Bấm vào từng ô để xem nghĩa.</div>';
 h+=table(toks);
 h+='<div class="mdc-miss mdc-i">Thông số Điện / Áp suất / Cơ khí: <b>Chờ đối chiếu datasheet</b> — chưa tự điền để tránh sai điện áp, áp suất.</div>';
 return h+addBox(model,hang)+'</details>'}
function normM(m){return String(m||'').toUpperCase().replace(/\s+/g,'')}
function exact(r,model){var L=window.KHO_DICT_MODELS||[],m=normM(model),h=String(r.hang||'').toLowerCase().replace(/[^a-z]/g,'');
 for(var i=0;i<L.length;i++){var x=L[i];if(normM(x.model)!==m)continue;var xh=String(x.hang||'').toLowerCase().replace(/[^a-z]/g,'');if(!h||xh===h||h.indexOf(xh)===0||xh.indexOf(h)===0)return x}return null}
function renderExact(model,hang,x){var toks=x.tokens.map(function(t){return {ma:t.ma,ok:t.nghia?1:0,nghia:t.nghia||'Chưa có trong từ điển'}}),ng=fillGuess(toks,model),unk=toks.filter(function(t){return !t.ok}).length;
 var h='<details class="mdc"><summary>📖 Giải nghĩa model <b>'+esc(model)+'</b> <small>'+(x.tin_cay==='cao'?'🟢 đã đối chiếu tài liệu hãng':'🟡 đối chiếu trang nhà phân phối')+(ng?' · 🔴 '+ng+' ký tự AI đoán':'')+(unk?' · '+unk+' ký tự chưa có trong từ điển':'')+'</small></summary>'+(ng?DW:'');
 if(x.canh_bao)h+='<div class="mdc-w">'+esc(x.canh_bao)+'</div>';
 h+='<div class="mdc-i">📚 Nhóm: <b>'+esc(x.nhom||'')+'</b> <span class="mdp-tag">AI Claude tra tài liệu, chưa có kỹ thuật xác minh</span></div>';
 h+=chips(toks);
 h+=table(toks);
 h+='<div class="mdc-src">📚 Nguồn: '+(x.nguon||[]).map(function(u){return '<a href="'+esc(u)+'" target="_blank" rel="noopener noreferrer" style="color:#7dd3fc">'+esc(u.replace(/^https?:\/\//,'').slice(0,48))+'…</a>'}).join(' · ')+' · độ tin cậy: '+esc(x.tin_cay)+'</div>';
 h+='<div class="mdc-miss mdc-i">Thông số Điện / Áp suất: <b>xem tài liệu hãng ở nguồn trên</b> — trang chưa tự điền.</div>';
 return h+addBox(model,hang)+'</details>'}
window.KHO_DICT_PLUS={FAM:FAM,decode:dictTokens};
window.MODEL_DECODE_HTML=function(r,esc0){
 var model=String(r.model||'').split(/\s*[;+\/]\s+|\s*;\s*/)[0].trim();if(!model)return BASE(r,esc0);
 var D=window.KHO_MODEL_DECODE,verified=false;for(var i=0;i<D.mau.length;i++){var a=String(D.mau[i].model).toUpperCase().replace(/\s+/g,''),c=model.toUpperCase().replace(/\s+/g,'');if(a===c){verified=true;break}}
 if(!verified){var ex=exact(r,model);if(ex)return renderExact(model,r.hang||'',ex);var gg=guessFor(model);if(gg&&nT(gg.t.map(function(t){return t[0]}).join(''))===nT(model))return renderDoan(model,r.hang||'',gg);var d=dictTokens(r);if(d)return render(model,r.hang||'',d)}
 var h=BASE(r,esc0);
 if(h&&/<\/details>$/.test(h)&&/chưa có trong từ điển/i.test(h))h=h.replace(/<\/details>$/,addBox(model,r.hang||'')+'</details>');
 else if(!h&&model&&r.hang&&!/^chưa rõ$/i.test(r.hang)){/* hãng ngoài từ điển: chỉ hiện khối mời bổ sung, không đoán */
  h='<details class="mdc"><summary>📖 Giải nghĩa model <b>'+esc(model)+'</b> <small>🟡 hãng '+esc(r.hang)+' chưa có trong từ điển</small></summary><div class="mdc-miss mdc-i">Chưa có quy tắc cho hãng/dòng này. Nếu bạn biết nghĩa các ký tự, bấm nút dưới để gửi — <b>trang không tự đoán</b>.</div>'+addBox(model,r.hang||'')+'</details>'}
 return h};
})();
