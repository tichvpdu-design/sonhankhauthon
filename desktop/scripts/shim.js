/* Sổ tay cán bộ thôn – bản cài trên máy: localStorage được thay bằng tệp dữ liệu trên ổ đĩa.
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
  function khoaThat() { var a = []; for (var i = 0, n = oLen(ls); i < n; i++) a.push(oKey.call(ls, i)); return a; }
  function realAll() {
    var o = {};
    for (var i = 0, n = oLen(ls); i < n; i++) { var k = oKey.call(ls, i); o[k] = oGet.call(ls, k); }
    return o;
  }
  // Bản chép phòng hờ trong localStorage thật: gom lại, nhiều nhất 15 giây chép một lần, chỉ chép khóa có thay đổi
  var cho = Object.create(null), hen = null;
  function guong() {
    clearTimeout(hen); hen = null;
    Object.keys(cho).forEach(function (k) {
      delete cho[k];
      try { if (k in M && oGet.call(ls, k) !== M[k]) oSet.call(ls, k, M[k]); } catch (e) { /* đầy bộ nhớ trình duyệt: bỏ qua, tệp vẫn lưu */ }
    });
  }
  function mirror(k) { cho[k] = 1; if (!hen) hen = setTimeout(guong, 15000); }

  var M = Object.create(null);
  var saved = D.loadAll() || {};
  if (Object.keys(saved).length) {
    // Tệp trên máy là bản gốc
    Object.keys(saved).forEach(function (k) { M[k] = String(saved[k]); });
    khoaThat().forEach(function (k) { if (!(k in M)) try { oRem.call(ls, k); } catch (e) {} });
    Object.keys(M).forEach(mirror);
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
    if (M[k] === v) return;
    M[k] = v; D.set(k, v); mirror(k);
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

  // Định kỳ: chỉ tìm khóa ghi kiểu localStorage.x = v, không gửi lại cả sổ
  function timSot() {
    khoaThat().forEach(function (k) { if (!(k in M)) { M[k] = oGet.call(ls, k); D.set(k, M[k]); } });
  }
  // Khi đóng: đối chiếu toàn bộ lần cuối
  window.__snkSnap = function () { timSot(); guong(); D.sync(Object.assign({}, M)); };
  window.addEventListener('pagehide', window.__snkSnap);
  window.addEventListener('beforeunload', window.__snkSnap);
  setInterval(timSot, 30000);
})();
