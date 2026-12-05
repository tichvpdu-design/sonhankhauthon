/* ---------- Nhật ký chỉnh sửa ---------- */
let LOG=[];let LOG_DIRTY=false;const LOG_MAX=5000;
function nowStr(){const d=new Date();return `${pad(d.getDate())}/${pad(d.getMonth()+1)}/${d.getFullYear()} ${pad(d.getHours())}:${pad(d.getMinutes())}:${pad(d.getSeconds())}`}
function logAct(act,ho,ten,ct){LOG.push({t:nowStr(),a:act,ho:ho||"",ten:ten||"",ct:ct||""});if(LOG.length>LOG_MAX)LOG=LOG.slice(-LOG_MAX);LOG_DIRTY=true}
const lv=v=>Array.isArray(v)?[...v].sort().join("; "):v===true?"x":v===false||v==null?"":String(v);
const cut=s=>{s=String(s);return s.length>60?s.slice(0,57)+"…":s};
// So sánh 2 bản ghi nhân khẩu, trả về danh sách thay đổi "Trường: cũ → mới"
function diffPerson(o,n){const out=[];for(const [k,l] of COLS){const a=lv(colVal(o,k)),b=lv(colVal(n,k));if(a!==b)out.push(`${l}: “${cut(a)}” → “${cut(b)}”`)}return out.join("; ")}
function diffHo(o,n){o=o||{};n=n||{};const out=[];for(const [k,l] of HCOLS){const a=lv(o[k]),b=lv(n[k]);if(a!==b)out.push(`${l}: “${cut(a)}” → “${cut(b)}”`)}
  const sx=h=>(h.sxkd||[]).map(x=>`${x.cap} ${x.giaiDoan}`).join("; "),ht=h=>(h.hoTro||[]).map(x=>`${x.nam} ${x.chuongTrinh}`).join("; ");
  {const a1=ngHist(o),b1=ngHist(n);if(a1!==b1)out.push(`Hộ nghèo, cận nghèo theo năm: “${a1}” → “${b1}”`)}if(sx(o)!==sx(n))out.push(`SXKD giỏi: “${cut(sx(o))}” → “${cut(sx(n))}”`);if(ht(o)!==ht(n))out.push(`Được hỗ trợ: “${cut(ht(o))}” → “${cut(ht(n))}”`);return out.join("; ")}
function logCard(){const L=LOG.slice(-30).reverse();
  return `<div class="card" id="logCard"><h3>Nhật ký chỉnh sửa <span class="muted small" style="font-weight:400">(${LOG.length} lượt)</span></h3>
   <p class="small muted">Mọi lần thêm, sửa, xóa, nhập Excel… đều được ghi lại. Toàn bộ nhật ký nằm ở sheet “Nhật ký” khi tải toàn bộ sổ hoặc tự động cập nhật file Excel.</p>
   ${L.length?`<div class="tw" style="max-height:300px"><table class="logt"><thead><tr><th>Thời gian</th><th>Thao tác</th><th>Hộ</th><th>Người</th><th>Nội dung</th></tr></thead><tbody>${L.map(x=>`<tr><td class="nw">${esc(x.t)}</td><td>${esc(x.a)}</td><td>${esc(x.ho)}</td><td>${esc(x.ten)}</td><td class="small">${esc(x.ct)}</td></tr>`).join("")}</tbody></table></div>`:`<p class="small">Chưa có thay đổi nào.</p>`}</div>`}
