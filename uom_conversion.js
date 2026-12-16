/*
 * uom_conversion.js — Quy đổi ĐVT kép (17/12/2026; nền Antigravity). Quy tắc GMP VN: KHÔNG dùng Lbs/Pao; ưu tiên Kg/Lít;
 * giữ Can/Thùng/Hộp/Túi để đối chiếu hóa đơn nhập. Dữ liệu hệ số nằm ở he_so_dvt.js (overlay theo KK, chỉ điền khi đã đối chiếu nhãn/cân thực tế).
 */
(function (global) {
  "use strict";

  var FORBIDDEN_UNITS = /\b(lb|lbs|pound|pao)\b/i;

  function isAllowedUoM(uom) {
    return !FORBIDDEN_UNITS.test(String(uom || ""));
  }

  function round3(n) {
    return Math.round(n * 1000) / 1000;
  }

  /**
   * Hiển thị tồn kho kép thân thiện từ số lượng theo đơn vị lẻ (baseQty) hoặc đóng gói (packQty).
   * VD: { pack_uom: "Hộp", base_uom: "Cái", conversion_factor: 6 }, baseQty = 7
   *     -> "7 Cái = 1 Hộp (6 Cái) + 1 Cái lẻ"
   * VD: { pack_uom: "Can", base_uom: "Kg", conversion_factor: 20.4, alt_conversion: { uom: "Lít", factor: 18.9 } }, packQty = 1
   *     -> "1 Can (20.4 Kg / 18.9 Lít)"
   */
  function formatDualStock(item, opts) {
    if (!item) return "";
    var o = opts || {};
    var pack = String(item.pack_uom || "").trim();
    var base = String(item.base_uom || item.dvt || "").trim();
    var factor = Number(item.conversion_factor || 0);
    var alt = item.alt_conversion && item.alt_conversion.factor > 0 ? item.alt_conversion : null;

    if (!isAllowedUoM(pack) || !isAllowedUoM(base) || (alt && !isAllowedUoM(alt.uom))) {
      return "⚠️ Phát hiện đơn vị cấm Lbs/Pao — cần đổi sang Kg/Lít!";
    }

    if (!pack || !base || !factor || factor <= 0 || pack.toLowerCase() === base.toLowerCase()) {
      var qOnly = o.packQty != null ? o.packQty : (o.baseQty != null ? o.baseQty : 0);
      return qOnly + " " + (base || pack || "đv");
    }

    if (o.packQty != null) {
      var pQty = Number(o.packQty);
      var bQty = round3(pQty * factor);
      var altStr = alt ? (" / " + round3(pQty * Number(alt.factor)) + " " + alt.uom) : "";
      return pQty + " " + pack + " (" + bQty + " " + base + altStr + ")";
    }

    var totalBase = Number(o.baseQty != null ? o.baseQty : 0);
    var wholePacks = Math.floor(totalBase / factor);
    var rem = round3(totalBase - wholePacks * factor);
    var parts = [];
    if (wholePacks > 0) parts.push(wholePacks + " " + pack + " (" + round3(wholePacks * factor) + " " + base + ")");
    if (rem > 0 || wholePacks === 0) parts.push(rem + " " + base + (wholePacks > 0 ? " lẻ" : ""));
    if (wholePacks === 0) return totalBase + " " + base + " (chưa đủ 1 " + pack + " = " + round3(factor) + " " + base + ")";
    var summary = totalBase + " " + base + " = " + parts.join(" + ");
    if (alt) {
      summary += " (≈ " + round3((totalBase / factor) * Number(alt.factor)) + " " + alt.uom + ")";
    }
    return summary;
  }

  /**
   * Tìm kiếm thông minh theo cả ĐVT đóng gói, ĐVT lẻ, tên/mã vật tư.
   * Gõ "Can" hay "Kg", "Túi" hay "Sợi", "Hộp" hay "Cái" đều khớp đúng món!
   */
  function searchByUoM(items, query) {
    var q = String(query || "").trim().toLowerCase();
    if (!Array.isArray(items)) return [];
    if (!q) return items.slice();
    return items.filter(function (it) {
      var altUom = it.alt_conversion && it.alt_conversion.uom ? it.alt_conversion.uom : "";
      var blob = [
        it.ma, it.kk, it.ten, it.model,
        it.pack_uom, it.base_uom, altUom,
        (it.synonyms || []).join(" ")
      ].join(" ").toLowerCase();
      return blob.indexOf(q) !== -1;
    });
  }

  global.KhoUoM = {
    isAllowedUoM: isAllowedUoM,
    formatDualStock: formatDualStock,
    searchByUoM: searchByUoM
  };
})(typeof window !== "undefined" ? window : globalThis);
