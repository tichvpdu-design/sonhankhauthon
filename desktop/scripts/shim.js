/* Sổ tay trưởng thôn số – bản cài trên máy: localStorage được thay bằng tệp dữ liệu trên ổ đĩa.
   - Đọc, ghi qua bộ nhớ trong (M) và tệp DuLieu\data.json, không còn giới hạn 5–10 MB của trình duyệt.
   - Vẫn chép sang localStorage thật (nếu còn chỗ) để phòng hờ.
   Chạy trước mọi mã của ứng dụng. Mở bằng trình duyệt (không có snkDesktop) thì không làm gì. */
(function () {
  var D = window.snkDesktop;
  if (!D) return;
  var ls;
  try { ls = window.localStorage; } catch (e) { return; }
  var SP = Storage.prototype;
  var oSet = SP.setItem, oGet = SP.getItem, oRem = SP.removeItem, oClr = SP.clear, oKey = SP.key;
  var lenDesc = Object.getOwnPropertyDescriptor(SP, 'length');
  var oLen = function (s) { return lenDesc.get.call(s); };
  function realAll() {
    var o = {};
    for (var i = 0, n = oLen(ls); i < n; i++) { var k = oKey.call(ls, i); o[k] = oGet.call(ls, k); }
    return o;
  }
  function mirror(k, v) { try { oSet.call(ls, k, v); } catch (e) { /* đầy bộ nhớ trình duyệt: bỏ qua, tệp vẫn lưu */ } }

  var M = Object.create(null);
  var saved = D.loadAll() || {};
  if (Object.keys(saved).length) {
    // Tệp trên máy là bản gốc
    Object.keys(saved).forEach(function (k) { M[k] = String(saved[k]); });
    try { oClr.call(ls); } catch (e) {}
    Object.keys(M).forEach(function (k) { mirror(k, M[k]); });
  } else {
    // Lần đầu: chuyển dữ liệu đang có trong localStorage sang tệp
    var r = realAll();
    Object.keys(r).forEach(function (k) { M[k] = r[k]; });
    if (Object.keys(M).length) D.sync(Object.assign({}, M));
  }

  SP.getItem = function (k) {
    if (this !== ls) return oGet.apply(this, arguments);
    k = String(k); return k in M ? M[k] : null;
  };
  SP.setItem = function (k, v) {
    if (this !== ls) return oSet.apply(this, arguments);
    k = String(k); v = String(v);
    M[k] = v; D.set(k, v); mirror(k, v);
  };
  SP.removeItem = function (k) {
    if (this !== ls) return oRem.apply(this, arguments);
    k = String(k); delete M[k]; D.remove(k);
    try { oRem.call(ls, k); } catch (e) {}
  };
  SP.clear = function () {
    if (this !== ls) return oClr.apply(this, arguments);
    M = Object.create(null); D.clear();
    try { oClr.call(ls); } catch (e) {}
  };
  SP.key = function (i) {
    if (this !== ls) return oKey.apply(this, arguments);
    var ks = Object.keys(M); return i >= 0 && i < ks.length ? ks[i] : null;
  };
  Object.defineProperty(SP, 'length', {
    configurable: true, enumerable: true,
    get: function () { return this === ls ? Object.keys(M).length : oLen(this); }
  });

  // Đối chiếu định kỳ và khi đóng (gộp cả khóa ghi kiểu localStorage.x = v)
  window.__snkSnap = function () {
    var r = realAll();
    Object.keys(r).forEach(function (k) { if (!(k in M)) M[k] = r[k]; });
    D.sync(Object.assign({}, M));
  };
  window.addEventListener('pagehide', window.__snkSnap);
  window.addEventListener('beforeunload', window.__snkSnap);
  setInterval(window.__snkSnap, 30000);
})();
