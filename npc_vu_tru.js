/* npc_vu_tru.js — ĐỢT 1: 2 NPC tí hon + La Bàn "Đang ở đâu?" + Cổng chào Haiku 3 ngôn ngữ + nhạc/tuyết (bấm mới phát).
   Chạy song song, chỉ thêm lớp phủ; KHÔNG ghi đè dữ liệu. Số liệu lấy từ data.js/kho_bosung.js lúc mở trang.
   Âm thanh/tuyết mặc định TẮT. Haiku do người dùng dán lưu trong localStorage của máy (không gửi đi đâu).
   Không có tên người; lời NPC nói "bạn". NHÁP 19/12/2026. */
(function () {
  'use strict';
  if (window.__NPC_VU_TRU) return;
  window.__NPC_VU_TRU = 1;

  function $(id) { return document.getElementById(id); }
  function ls(k, v) {
    try {
      if (v === undefined) return localStorage.getItem(k);
      if (v === null) localStorage.removeItem(k); else localStorage.setItem(k, v);
    } catch (e) {}
    return null;
  }
  function esc(s) { return String(s == null ? '' : s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }
  var REDUCE = false;
  try { REDUCE = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches; } catch (e) {}

  /* ---------- dữ liệu thật lúc mở trang ---------- */
  function allRows() {
    var a = [];
    try { a = a.concat((window.KHO_DATA && window.KHO_DATA.rows) || []); } catch (e) {}
    try { a = a.concat((window.KHO_BOSUNG && window.KHO_BOSUNG.rows) || []); } catch (e) {}
    return a;
  }
  function rowOf(kk) {
    var r = allRows();
    for (var i = 0; i < r.length; i++) if (r[i].kk === kk) return r[i];
    return null;
  }
  function totalBoxes() {
    try { return window.WAREHOUSE_DATA.boxes.length; } catch (e) { return 0; }
  }

  /* ---------- định vị theo URL ---------- */
  function route() {
    var h = (location.hash || '').replace(/^#/, '');
    var m;
    if ((m = /^(KK-\d{3,5})/i.exec(h))) return { t: 'kk', kk: m[1].toUpperCase() };
    if ((m = /^(F\d+)-(\d+)-(\d+)-(\d+)/i.exec(h))) return { t: 'box', day: m[1].toUpperCase(), cum: m[1].toUpperCase() + '.' + m[2], box: m[1].toUpperCase() + '.' + m[2] + '.' + m[3] + '.' + m[4] };
    if ((m = /^(F\d+)-(\d+)(?:-(\d+))?$/i.exec(h))) return { t: 'cum', day: m[1].toUpperCase(), cum: m[1].toUpperCase() + '.' + m[2] };
    if ((m = /^(F\d+)$/i.exec(h))) return { t: 'cum', day: m[1].toUpperCase(), cum: '' };
    return { t: 'home' };
  }
  function whereText(r) {
    if (r.t === 'kk') {
      var row = rowOf(r.kk);
      var nm = row ? (row.ten || row.vt || '') : '';
      return 'Thẻ vật tư ' + r.kk + (nm ? ' · ' + String(nm).slice(0, 48) : '');
    }
    if (r.t === 'box') return 'Dãy ' + r.day + ' › Cụm ' + r.cum + ' › Box ' + r.box;
    if (r.t === 'cum') return 'Dãy ' + r.day + (r.cum ? ' › Cụm ' + r.cum : '');
    return 'Trang chủ kho';
  }

  /* ---------- lời NPC (theo ngữ cảnh) ---------- */
  function script(r, who) {
    var seen = {}, n = 0, rr = allRows(), b = totalBoxes();
    for (var i = 0; i < rr.length; i++) if (rr[i].kk && !seen[rr[i].kk]) { seen[rr[i].kk] = 1; n++; }
    var S = {
      home: {
        god: 'Bạn đang ở TRANG CHỦ. Kho có ' + n + ' dòng vật tư' + (b ? ' trong ' + b + ' box' : '') + '. Gõ mã KK, tên hoặc vị trí vào ô tìm kiếm; hoặc bấm một dãy để đi xuống từng cụm.',
        angel: 'Chào bạn! Kho giống một thành phố nhiều con phố (dãy), mỗi phố có nhiều nhà (cụm), mỗi nhà có nhiều hộp (box). Cứ gõ tên món cần tìm, mình dẫn bạn tới đúng cửa nhé ✨'
      },
      cum: {
        god: 'Bạn đang ở ' + (r.cum ? 'CỤM ' + r.cum : 'DÃY ' + r.day) + '. Chọn tiếp ô kệ cần lấy; chú ý hàng/tầng trước khi bước tới.',
        angel: 'Bạn đang đứng ở một dãy nhà trong thành phố kho. Hãy chọn đúng cánh cửa (ô kệ) bên dưới, rồi mở hộp bên trong ra xem nha 🏠'
      },
      box: {
        god: 'Bạn đang xem BOX ' + r.box + '. Đọc kỹ danh sách bên trong, so tên và số lượng với phiếu rồi mới ra kệ lấy.',
        angel: 'Đây là một chiếc hộp nhỏ. Mở từng thẻ bên trong, thấy món nào giống món cần thì bấm vào để xem ảnh và thông số 📦'
      },
      kk: {
        god: 'Bạn đang ở THẺ ' + r.kk + '. Tra cứu thật kỹ trang này trước khi ra kho: vị trí, tem/nhãn, ảnh, số lượng. Chưa chắc thì dừng lại hỏi.',
        angel: 'Đây là “thẻ căn cước” của một món đồ. Xem hình, xem vị trí, xem số lượng. Chuẩn bị la bàn rồi hãy đi thám hiểm nhé 🧭'
      },
      other: {
        god: 'Bạn đang ở một trang công cụ của kho. Quay lại Trang chủ bất cứ lúc nào để tìm vật tư.',
        angel: 'Bạn đang tham quan một phòng thí nghiệm nhỏ trong kho. Lạc đường thì bấm “Đang ở đâu?” nha 🔭'
      }
    };
    var key = isHomePage() ? r.t : 'other';
    return (S[key] || S.home)[who];
  }

  /* ---------- Haiku ---------- */
  var DEF_HAIKU = {
    vi: 'Vũ trụ mở lối đi\nHộp nhỏ sáng đèn trong gió\nTìm đúng món mình cần',
    en: 'Starlight maps the shelf\nTiny valves shine in order\nEvery part finds home',
    zh: '星圖引幽徑\n萬件井然照燈明\n機巧歸本位'
  };
  function getHaiku() {
    try { var s = JSON.parse(ls('npc_haiku_v1') || 'null'); if (s && s.vi && s.en && s.zh) return s; } catch (e) {}
    return DEF_HAIKU;
  }
  function haikuHtml() {
    var h = getHaiku();
    function box(l, t) { return '<div class="npc-hk"><b>' + l + '</b>' + esc(t).replace(/\n/g, '<br>') + '</div>'; }
    return '<div class="npc-hkg">' + box('🇻🇳 Tiếng Việt', h.vi) + box('🇬🇧 English', h.en) + box('🇹🇼 繁體中文', h.zh) + '</div>';
  }

  /* ---------- CSS ---------- */
  var css =
    '#npcFab{position:fixed;right:14px;bottom:calc(72px + env(safe-area-inset-bottom,0px));z-index:91;width:52px;height:52px;border-radius:50%;border:1px solid #f5c542;background:radial-gradient(circle at 35% 30%,#2a3b7a,#0e1633);color:#fff;font-size:26px;line-height:1;display:flex;align-items:center;justify-content:center;box-shadow:0 4px 18px #0007,0 0 14px #f5c54255;cursor:pointer;padding:0}' +
    '#npcFab .bd{position:absolute;top:-4px;right:-4px;min-width:18px;height:18px;border-radius:9px;background:#e8710a;color:#fff;font:700 11px/18px system-ui;text-align:center;display:none}' +
    '#npcFab.has .bd{display:block}' +
    '#npcPn{position:fixed;right:10px;bottom:calc(132px + env(safe-area-inset-bottom,0px));z-index:92;width:min(92vw,360px);max-height:62vh;overflow:auto;box-sizing:border-box;padding:12px;border-radius:16px;border:1px solid #5b78d6;background:rgba(10,16,38,.96);color:#e6ecff;font:14px/1.45 system-ui,-apple-system,"Segoe UI",sans-serif;box-shadow:0 10px 36px #000a;display:none}' +
    '#npcPn.open{display:block}' +
    '#npcPn .hd{display:flex;gap:8px;align-items:center;margin-bottom:8px}' +
    '#npcPn .av{width:44px;height:44px;border-radius:50%;border:1px solid #f5c54288;background:#16224d;font-size:22px;cursor:pointer;padding:0;color:#fff}' +
    '#npcPn .av.on{border-color:#f5c542;box-shadow:0 0 10px #f5c54288}' +
    '#npcPn .nm{flex:1;min-width:0;font-weight:800;color:#fde68a;font-size:13px}#npcPn .nm small{display:block;color:#9fb0e0;font-weight:500;font-size:11px}' +
    '#npcPn .x{min-width:44px;min-height:44px;border-radius:12px;border:1px solid #33427a;background:transparent;color:#cfe0ff;font-size:18px;cursor:pointer}' +
    '#npcMsg{padding:10px;border-radius:12px;background:#070c1ccc;border:1px solid #223063;margin-bottom:8px;word-break:break-word}' +
    '#npcPn .row,#npcMd .row,#npcWl .row{display:flex;flex-wrap:wrap;gap:6px}' +
    '.npc-b{min-height:44px;padding:0 12px;border-radius:12px;border:1px solid #33427a;background:#121c42;color:#dfe8ff;font:600 13px system-ui;cursor:pointer}' +
    '.npc-b[aria-pressed=true]{background:#1d4ed8;border-color:#60a5fa;color:#fff}' +
    '.npc-b.gold{background:#7a4a06;border-color:#f5c542;color:#fff3c4}' +
    '.npc-b.go{background:#1f6f43;border-color:#4ade80;color:#fff}' +
    '.npc-hkg{display:grid;grid-template-columns:1fr;gap:8px;margin:8px 0}' +
    '.npc-hk{padding:10px;border-radius:12px;background:#070c1ccc;border:1px solid #2b3a74;color:#e6ecff;line-height:1.6}.npc-hk b{display:block;color:#a5b4fc;font-size:11px;letter-spacing:.06em;margin-bottom:4px;text-transform:uppercase}' +
    '#npcMd{position:fixed;inset:0;z-index:99997;background:rgba(2,5,16,.82);display:none;align-items:center;justify-content:center;padding:14px;overflow:auto}' +
    '#npcMd.open{display:flex}' +
    '#npcMd .c{width:min(94vw,520px);max-height:90vh;overflow:auto;box-sizing:border-box;padding:16px;border-radius:18px;border:1px solid #60a5fa;background:linear-gradient(160deg,#0f1b45,#070c1c);color:#e6ecff;font:14px/1.5 system-ui,sans-serif;box-shadow:0 0 40px #3b82f655}' +
    '#npcMd h2{margin:0 0 8px;font-size:18px;color:#bfdbfe}' +
    '#npcMd .bc{padding:10px;border-radius:12px;background:#0b1330;border:1px dashed #60a5fa;color:#fde68a;font-weight:700;margin:8px 0;word-break:break-word}' +
    '#npcMd .warn{padding:10px;border-radius:12px;background:#3a2606;border:1px solid #f5c542;color:#ffe9a8;margin:8px 0}' +
    '#npcMd textarea{width:100%;box-sizing:border-box;min-height:70px;margin:4px 0 8px;padding:8px;border-radius:10px;border:1px solid #33427a;background:#070c1c;color:#e6ecff;font:14px/1.5 system-ui}' +
    '#npcTs{position:fixed;left:10px;right:10px;bottom:calc(132px + env(safe-area-inset-bottom,0px));z-index:93;max-width:380px;margin:0 auto;padding:12px;border-radius:14px;border:1px solid #f5c542;background:rgba(10,16,38,.97);color:#fff3c4;font:14px/1.45 system-ui;box-shadow:0 8px 28px #000a;display:none}' +
    '#npcTs.open{display:block}#npcTs .row{display:flex;gap:6px;flex-wrap:wrap;margin-top:8px}' +
    '#npcSnow{position:fixed;inset:0;width:100%;height:100%;z-index:80;pointer-events:none;display:none}' +
    '#npcNotes{position:fixed;inset:0;z-index:81;pointer-events:none;overflow:hidden}' +
    '.npc-fn{position:absolute;bottom:-30px;font-size:24px;opacity:0;animation:npcUp 5.2s ease-out forwards}' +
    '@keyframes npcUp{0%{transform:translateY(0) rotate(-8deg);opacity:0}15%{opacity:.9}100%{transform:translateY(-70vh) rotate(14deg);opacity:0}}' +
    '#npcWl{position:fixed;inset:0;z-index:99996;display:none;align-items:center;justify-content:center;padding:14px;overflow:auto;background:radial-gradient(circle at 50% 30%,#14235c,#050914 70%)}' +
    '#npcWl.open{display:flex}' +
    '#npcWl .c{width:min(94vw,560px);box-sizing:border-box;padding:18px;border-radius:20px;border:1px solid #f5c542;background:rgba(7,12,28,.88);color:#e6ecff;font:14px/1.5 system-ui,sans-serif;box-shadow:0 0 50px #f5c54233;text-align:center}' +
    '#npcWl h1{margin:4px 0 6px;font-size:22px;color:#fde68a;line-height:1.25}' +
    '#npcWl .st{position:absolute;inset:0;overflow:hidden;pointer-events:none}#npcWl .st i{position:absolute;width:3px;height:3px;border-radius:50%;background:#fff;opacity:.7;animation:npcTw 3s ease-in-out infinite}' +
    '@keyframes npcTw{0%,100%{opacity:.15}50%{opacity:.95}}' +
    '#npcWl .c .npc-hk{text-align:left}' +
    '@media (prefers-reduced-motion:reduce){#npcWl .st i,.npc-fn{animation:none}}';
  var st = document.createElement('style');
  st.textContent = css;
  document.head.appendChild(st);

  /* ---------- DOM ---------- */
  var state = { who: 'god', music: 'off', snow: false };
  function mk(tag, id, html, cls) {
    var e = document.createElement(tag);
    if (id) e.id = id;
    if (cls) e.className = cls;
    if (html != null) e.innerHTML = html;
    document.body.appendChild(e);
    return e;
  }
  var fab = mk('button', 'npcFab', '👑<span class="bd">!</span>');
  fab.type = 'button';
  fab.setAttribute('aria-label', 'Mở trợ lý NPC');
  var pn = mk('div', 'npcPn',
    '<div class="hd"><button type="button" class="av on" id="npcAvG" aria-label="Tiểu Thượng Đế">👑</button>' +
    '<button type="button" class="av" id="npcAvA" aria-label="Tiểu Thiên Thần">🧚</button>' +
    '<div class="nm" id="npcNm">Tiểu Thượng Đế<small id="npcLoc"></small></div>' +
    '<button type="button" class="x" id="npcX" aria-label="Đóng">✕</button></div>' +
    '<div id="npcMsg"></div>' +
    '<div class="row">' +
    '<button type="button" class="npc-b gold" id="npcWhere">🧭 Đang ở đâu?</button>' +
    '<button type="button" class="npc-b" id="npcHk">🌸 Haiku</button>' +
    '<button type="button" class="npc-b" id="npcZen" aria-pressed="false">🎵 Nhạc: TẮT</button>' +
    '<button type="button" class="npc-b" id="npcJg" aria-pressed="false">🔔 Jingle Bells</button>' +
    '<button type="button" class="npc-b" id="npcSn" aria-pressed="false">❄️ Tuyết: TẮT</button>' +
    '<button type="button" class="npc-b" id="npcRest">🌙 Nghỉ mệt chút</button>' +
    '<button type="button" class="npc-b" id="npcNudge" aria-pressed="true">🔔 Nhắc nhẹ: BẬT</button>' +
    '</div>');
  var md = mk('div', 'npcMd', '<div class="c" id="npcMc"></div>');
  var ts = mk('div', 'npcTs', '');
  var cv = mk('canvas', 'npcSnow', '');
  var nl = mk('div', 'npcNotes', '');
  var wl = mk('div', 'npcWl', '<div class="st" id="npcSt"></div><div class="c" id="npcWc"></div>');

  /* ---------- NPC ---------- */
  function refresh() {
    var r = route();
    $('npcMsg').textContent = script(r, state.who);
    $('npcLoc').textContent = whereText(r);
    $('npcNm').firstChild.nodeValue = state.who === 'god' ? 'Tiểu Thượng Đế (cầm tay chỉ việc)' : 'Tiểu Thiên Thần (kể chuyện dễ hiểu)';
    $('npcAvG').className = 'av' + (state.who === 'god' ? ' on' : '');
    $('npcAvA').className = 'av' + (state.who === 'angel' ? ' on' : '');
    fab.firstChild.nodeValue = state.who === 'god' ? '👑' : '🧚';
  }
  function openPn(open) {
    pn.className = open ? 'open' : '';
    if (open) { refresh(); fab.className = ''; hideToast(); }
  }
  fab.addEventListener('click', function () { openPn(pn.className.indexOf('open') < 0); });
  $('npcX').addEventListener('click', function () { openPn(false); });
  $('npcAvG').addEventListener('click', function () { state.who = 'god'; refresh(); });
  $('npcAvA').addEventListener('click', function () { state.who = 'angel'; refresh(); });
  window.addEventListener('hashchange', function () { if (pn.className.indexOf('open') >= 0) refresh(); });

  /* ---------- Modal ---------- */
  function showModal(html) { $('npcMc').innerHTML = html; md.className = 'open'; }
  function closeModal() { md.className = ''; }
  md.addEventListener('click', function (e) { if (e.target === md || (e.target.getAttribute && e.target.getAttribute('data-x'))) closeModal(); });
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape') { closeModal(); wlClose(); openPn(false); } });

  function isHomePage() { var p = location.pathname.split('/').pop(); return p === '' || p === 'index.html' || p === 'mandala_kho.html'; }
  $('npcWhere').addEventListener('click', function () {
    var r = route();
    var home = isHomePage();
    var go = home
      ? '<button type="button" class="npc-b go" id="npcGoQ">🔍 Tìm vật tư</button>'
      : '<a class="npc-b go" style="display:inline-flex;align-items:center;text-decoration:none" href="mandala_kho.html">🏠 Về Trang chủ</a>';
    showModal(
      '<h2>🧭 La bàn: bạn đang ở đâu trong kho?</h2>' +
      '<div class="bc">📍 ' + esc(home ? whereText(r) : 'Trang công cụ: ' + (document.title || '')) + '</div>' +
      '<div>' + esc(script(r, state.who)) + '</div>' +
      '<div class="warn">💡 Bạn muốn gì? Tra cứu thật kỹ bản đồ và chuẩn bị la bàn trước khi thám hiểm vũ trụ kho.</div>' +
      '<div class="row">' + go +
      '<a class="npc-b" style="display:inline-flex;align-items:center;text-decoration:none" href="mandala_kho.html">☸️ Bản đồ Mandala</a>' +
      '<a class="npc-b" style="display:inline-flex;align-items:center;text-decoration:none" href="kho_khong_gian_nhap.html">🛰️ Kho 3D</a>' +
      '<button type="button" class="npc-b" data-x="1">Đã rõ đường đi</button></div>');
    var q = $('npcGoQ');
    if (q) q.addEventListener('click', function () {
      closeModal(); openPn(false);
      var i = $('q'); try { window.scrollTo(0, 0); } catch (e) {}
      if (i) setTimeout(function () { i.focus(); }, 60);
    });
  });
  $('npcRest').addEventListener('click', function () {
    showModal('<h2>🌙 Lời nhắn từ Tiểu Thiên Thần</h2>' +
      '<div class="bc" style="font-weight:600">“Bạn ơi, đừng buồn đừng chán, ngủ một giấc đi, mai khoẻ rồi ta lại chơi tiếp! 💙✨”</div>' +
      '<div>Uống ngụm nước, đứng dậy vươn vai một chút. Việc kho vẫn ở đây chờ bạn.</div>' +
      '<div class="row" style="margin-top:10px"><button type="button" class="npc-b go" data-x="1">Uống ngụm nước rồi chơi tiếp 🥤</button></div>');
  });

  /* ---------- Haiku modal ---------- */
  function haikuModal() {
    var h = getHaiku();
    showModal('<h2>🌸 Haiku chào kho</h2>' + haikuHtml() +
      '<div class="row"><button type="button" class="npc-b" id="npcHkEd">✏️ Dán / sửa thơ</button><button type="button" class="npc-b" data-x="1">Đóng</button></div>' +
      '<div id="npcHkForm" style="display:none;margin-top:8px">' +
      '<label>🇻🇳 Tiếng Việt (3 dòng)<textarea id="npcHv">' + esc(h.vi) + '</textarea></label>' +
      '<label>🇬🇧 English<textarea id="npcHe">' + esc(h.en) + '</textarea></label>' +
      '<label>🇹🇼 繁體中文<textarea id="npcHz">' + esc(h.zh) + '</textarea></label>' +
      '<div class="row"><button type="button" class="npc-b go" id="npcHkSv">💾 Lưu trên máy này</button><button type="button" class="npc-b" id="npcHkRs">↩️ Về thơ mẫu</button></div>' +
      '<div style="font-size:12px;color:#9fb0e0;margin-top:6px">Thơ chỉ lưu trong trình duyệt của máy này. Muốn đưa vào bản chung thì gửi lại Acc1.</div></div>');
    $('npcHkEd').addEventListener('click', function () { $('npcHkForm').style.display = 'block'; });
    $('npcHkSv').addEventListener('click', function () {
      var o = { vi: $('npcHv').value.trim() || DEF_HAIKU.vi, en: $('npcHe').value.trim() || DEF_HAIKU.en, zh: $('npcHz').value.trim() || DEF_HAIKU.zh };
      ls('npc_haiku_v1', JSON.stringify(o)); haikuModal();
    });
    $('npcHkRs').addEventListener('click', function () { ls('npc_haiku_v1', null); haikuModal(); });
  }
  $('npcHk').addEventListener('click', haikuModal);

  /* ---------- Nhạc (Web Audio, chỉ phát sau khi bấm) ---------- */
  var ac = null, timer = null, step = 0;
  var ZEN = [523.25, 659.25, 783.99, 587.33, 880.0, 783.99, 659.25, 523.25];
  var JG = [659.25, 659.25, 659.25, 0, 659.25, 659.25, 659.25, 0, 659.25, 783.99, 523.25, 587.33, 659.25, 0, 0, 0,
    698.46, 698.46, 698.46, 698.46, 698.46, 659.25, 659.25, 659.25, 659.25, 587.33, 587.33, 659.25, 587.33, 0, 783.99, 0];
  function tone(f, d, type) {
    if (!f) return;
    try {
      if (!ac) { var C = window.AudioContext || window.webkitAudioContext; if (!C) return; ac = new C(); }
      if (ac.state === 'suspended') ac.resume();
      var o = ac.createOscillator(), g = ac.createGain(), t = ac.currentTime;
      o.type = type; o.frequency.value = f;
      g.gain.setValueAtTime(0.001, t);
      g.gain.exponentialRampToValueAtTime(0.04, t + 0.05);
      g.gain.exponentialRampToValueAtTime(0.0008, t + d);
      o.connect(g); g.connect(ac.destination); o.start(t); o.stop(t + d + 0.03);
    } catch (e) {}
  }
  function floatNote() {
    if (REDUCE || nl.childNodes.length > 7) return;
    var s = ['♪', '♫', '♩', '♬'], e = document.createElement('div');
    e.className = 'npc-fn';
    e.textContent = s[Math.floor(Math.random() * s.length)];
    e.style.left = (6 + Math.random() * 84) + '%';
    e.style.color = state.music === 'jingle' ? '#fde68a' : '#7dd3fc';
    nl.appendChild(e);
    setTimeout(function () { if (e.parentNode) e.parentNode.removeChild(e); }, 5400);
  }
  function stopMusic() { if (timer) { clearInterval(timer); timer = null; } state.music = 'off'; syncBtns(); }
  function startMusic(mode) {
    if (timer) { clearInterval(timer); timer = null; }
    state.music = mode; step = 0;
    if (mode === 'jingle' && !state.snow) setSnow(true);
    timer = setInterval(function () {
      var a = state.music === 'jingle' ? JG : ZEN, f = a[step % a.length]; step++;
      tone(f, state.music === 'jingle' ? 0.34 : 0.75, state.music === 'jingle' ? 'triangle' : 'sine');
      if (f) floatNote();
    }, mode === 'jingle' ? 360 : 780);
    syncBtns();
  }
  function toggleMusic(mode) { if (state.music === mode) stopMusic(); else startMusic(mode); }
  function syncBtns() {
    var z = $('npcZen'), j = $('npcJg'), s = $('npcSn');
    z.setAttribute('aria-pressed', state.music === 'zen'); z.textContent = '🎵 Nhạc: ' + (state.music === 'zen' ? 'BẬT' : 'TẮT');
    j.setAttribute('aria-pressed', state.music === 'jingle');
    s.setAttribute('aria-pressed', state.snow); s.textContent = '❄️ Tuyết: ' + (state.snow ? 'BẬT' : 'TẮT');
  }
  $('npcZen').addEventListener('click', function () { toggleMusic('zen'); });
  $('npcJg').addEventListener('click', function () { toggleMusic('jingle'); });
  document.addEventListener('visibilitychange', function () { if (document.hidden && timer) stopMusic(); });

  /* ---------- Tuyết ---------- */
  var flakes = [], raf = 0, cx = cv.getContext && cv.getContext('2d');
  function sizeCv() { cv.width = window.innerWidth; cv.height = window.innerHeight; }
  function snowLoop() {
    if (!state.snow || !cx) return;
    cx.clearRect(0, 0, cv.width, cv.height);
    cx.fillStyle = 'rgba(255,255,255,.85)';
    for (var i = 0; i < flakes.length; i++) {
      var f = flakes[i];
      f.y += f.v; f.x += Math.sin((f.y + f.p) / 40) * 0.5;
      if (f.y > cv.height + 4) { f.y = -4; f.x = Math.random() * cv.width; }
      cx.beginPath(); cx.arc(f.x, f.y, f.r, 0, 6.2832); cx.fill();
    }
    raf = requestAnimationFrame(snowLoop);
  }
  function setSnow(on) {
    state.snow = !!on && !REDUCE && !!cx;
    if (state.snow) {
      sizeCv();
      var n = window.innerWidth < 500 ? 45 : 90;
      flakes = [];
      for (var i = 0; i < n; i++) flakes.push({ x: Math.random() * cv.width, y: Math.random() * cv.height, r: 1 + Math.random() * 2.2, v: 0.5 + Math.random() * 1.2, p: Math.random() * 100 });
      cv.style.display = 'block'; cancelAnimationFrame(raf); snowLoop();
    } else { cv.style.display = 'none'; cancelAnimationFrame(raf); if (cx) cx.clearRect(0, 0, cv.width, cv.height); }
    syncBtns();
  }
  $('npcSn').addEventListener('click', function () { setSnow(!state.snow); });
  window.addEventListener('resize', function () { if (state.snow) sizeCv(); });

  /* ---------- Nhắc nhẹ định kỳ ---------- */
  var nudgeOn = ls('npc_nudge_off') !== '1', lastNudge = Date.now(), startT = Date.now(), comforted = false;
  function syncNudge() { var b = $('npcNudge'); b.setAttribute('aria-pressed', nudgeOn); b.textContent = '🔔 Nhắc nhẹ: ' + (nudgeOn ? 'BẬT' : 'TẮT'); }
  $('npcNudge').addEventListener('click', function () { nudgeOn = !nudgeOn; ls('npc_nudge_off', nudgeOn ? null : '1'); syncNudge(); });
  syncNudge();
  function hideToast() { ts.className = ''; }
  function toast(html) {
    ts.innerHTML = html + '<div class="row"><button type="button" class="npc-b gold" id="npcTw">🧭 Đang ở đâu?</button><button type="button" class="npc-b" id="npcTx">Để sau</button></div>';
    ts.className = 'open';
    $('npcTx').addEventListener('click', hideToast);
    $('npcTw').addEventListener('click', function () { hideToast(); $('npcWhere').click(); });
    setTimeout(hideToast, 14000);
  }
  setInterval(function () {
    if (!nudgeOn || document.hidden || md.className || wl.className) return;
    var ae = document.activeElement;
    if (ae && /^(INPUT|TEXTAREA)$/.test(ae.tagName)) return;
    var now = Date.now();
    if (now - lastNudge < 7 * 60 * 1000) return;
    lastNudge = now;
    if (!comforted && now - startT > 25 * 60 * 1000) {
      comforted = true;
      toast('🧚 <b>Bạn ơi, nghỉ tay một chút nhé.</b> Uống nước, vươn vai. Mai khoẻ rồi ta lại chơi tiếp 💙');
    } else {
      toast('👑 <b>Bạn đang ở đâu trong mê cung kho này?</b> Bạn muốn gì, cần gì? Nhớ tra cứu kỹ bản đồ và chuẩn bị la bàn trước khi thám hiểm.');
    }
    fab.className = 'has';
  }, 60 * 1000);

  /* ---------- Cổng chào (1 lần/ngày, chỉ ở Trang chủ không có hash) ---------- */
  function wlClose() { wl.className = ''; }
  function today() { var d = new Date(); return d.getFullYear() + '-' + (d.getMonth() + 1) + '-' + d.getDate(); }
  function openWelcome() {
    var s = $('npcSt'); s.innerHTML = '';
    if (!REDUCE) for (var i = 0; i < 28; i++) { var e = document.createElement('i'); e.style.left = Math.random() * 100 + '%'; e.style.top = Math.random() * 100 + '%'; e.style.animationDelay = (Math.random() * 3) + 's'; s.appendChild(e); }
    $('npcWc').innerHTML = '<div style="font-size:34px">🌌</div><h1>Chào mừng đến Vũ trụ Kho</h1>' + haikuHtml() +
      '<div style="margin:8px 0;color:#fde68a;font-weight:700">🧭 Tra cứu thật kỹ trang này &amp; chuẩn bị la bàn trước khi ra kho lấy đồ</div>' +
      '<div class="row" style="justify-content:center"><button type="button" class="npc-b go" id="npcWm">🎵 Vào kho (có nhạc nhẹ)</button><button type="button" class="npc-b" id="npcWq">Vào kho (im lặng)</button></div>' +
      '<div style="font-size:12px;color:#9fb0e0;margin-top:8px">Nhạc chỉ phát khi bạn bấm. Có thể tắt bất cứ lúc nào trong khung 👑.</div>';
    wl.className = 'open';
    $('npcWm').addEventListener('click', function () { wlClose(); startMusic('zen'); });
    $('npcWq').addEventListener('click', wlClose);
  }
  if (/mandala_kho/.test(location.pathname) && !location.hash && ls('npc_welcome_day') !== today()) {
    ls('npc_welcome_day', today());
    setTimeout(openWelcome, 400);
  }

  refresh();
  window.NPC_VU_TRU = { open: function () { openPn(true); }, haiku: haikuModal, welcome: openWelcome, stop: stopMusic };
})();
