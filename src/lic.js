/* ---------- Mã kích hoạt theo thôn ---------- */
// Chữ ký số hai khóa (Ed25519): ứng dụng chỉ giữ khóa công khai để kiểm tra; khóa bí mật chỉ nằm trong công cụ tạo mã của tác giả
const B32="ABCDEFGHJKLMNPQRSTUVWXYZ23456789", LIC_PUB="bO/atqipp8EhJshpIJ6kRD9MBIk2jGCc3+5XIZLErMs=", TRIAL_HO=XEMTHU?XT_HO+XT_THEM:100;
const b64u=s=>Uint8Array.from(atob(s),c=>c.charCodeAt(0));
function b32dec(s){const out=[];let v=0,bits=0;for(const ch of s){const k=B32.indexOf(ch);if(k<0)return null;v=(v<<5)|k;bits+=5;if(bits>=8){out.push((v>>>(bits-8))&255);bits-=8}}return new Uint8Array(out)}
const normCode=c=>String(c||"").toUpperCase().replace(/[^0-9A-Z]/g,"").replace(/^SNK/,"");
const licMsg=(thon,xa,exp)=>new TextEncoder().encode(`SNK|${thonCode(thon)}|${thonCode(xa)}|${exp}`);
function licCheck(code,thon,xa){const c=normCode(code);if(c.length<109)return null;const exp=c.slice(0,6);if(!/^\d{6}$/.test(exp))return null;
  const sig=b32dec(c.slice(6,109));if(!sig||sig.length<64||!window.nacl)return null;let ok=false;
  try{ok=window.nacl.sign.detached.verify(licMsg(thon,xa,exp),sig.slice(0,64),b64u(LIC_PUB))}catch(e){ok=false}if(!ok)return null;
  if(exp==="000000")return{exp:null};const y=2000+ +exp.slice(0,2),m=+exp.slice(2,4),d=+exp.slice(4,6),dt=new Date(y,m-1,d);if(dt.getMonth()!==m-1)return null;return{exp:dt}}
const fmtCode=c=>{const n=normCode(c);return n.length>=109?"SNK-"+n.slice(0,6)+"-"+n.slice(6,109).match(/.{1,6}/g).join("-"):c};
// Ngày dùng để xét hạn = ngày lớn nhất từng mở ứng dụng (chống chỉnh lùi đồng hồ máy)
const isoD=d=>`${d.getFullYear()}-${pad(d.getMonth()+1)}-${pad(d.getDate())}`;
const todayISO=isoD(TODAY);
function effDate(){const t=new Date(CY,TODAY.getMonth(),TODAY.getDate());if(S.lastSeen&&/^\d{4}-\d{2}-\d{2}$/.test(S.lastSeen)){const [y,m,d]=S.lastSeen.split("-").map(Number),ls=new Date(y,m-1,d);if(ls>t)return{d:ls,back:true}}return{d:t,back:false}}
function noteSeen(){let ch=false;if(!S.lastSeen||todayISO>S.lastSeen){S.lastSeen=todayISO;ch=true}if(TRIAL_TIME&&!S.trialStart){S.trialStart=todayISO;ch=true}if(ch)persistSettings()}
// Số hộ tính vào mức dùng thử: không tính hồ sơ lưu trữ, hộ không còn người
function hoCount(L){const m={};for(const p of L||P){const k=String(p.maHo||"").trim();if(k&&!isArch(p))(m[k]=m[k]||[]).push(p)}return Object.values(m).filter(x=>!hoHet(x)).length}
// Dùng thử theo số hộ (TRIAL_HO). Bản dùng thử theo thời gian (TRIAL_TIME ngày) không còn phát hành sau 4.9.3, để 0
const TRIAL_TIME=0;
const isoToDate=s=>{const m=/^(\d{4})-(\d{2})-(\d{2})$/.exec(s||"");return m?new Date(+m[1],+m[2]-1,+m[3]):null};
function trialInfo(){if(!TRIAL_TIME)return null;const st=isoToDate(S.trialStart)||new Date(CY,TODAY.getMonth(),TODAY.getDate());const end=new Date(st.getFullYear(),st.getMonth(),st.getDate()+TRIAL_TIME-1);const left=dayDiff(end,effDate().d)+1;return{st,end,left}}
const hoLimited=()=>{const s=LIC().state;return s!=="active"&&!(TRIAL_TIME&&s==="trial")};
// Trạng thái bản quyền: active / expired / trial (chưa kích hoạt, tối đa TRIAL_HO hộ) / trialFull
function LIC(){const L=S.lic||{},E=effDate(),backNote=E.back?` (ngày máy tính đang lùi so với lần mở trước ${fmtD(E.d)})`:"";
  if(L.code){const r=licCheck(L.code,S.thon,S.xa);
    if(r){if(!r.exp||E.d<=r.exp)return{state:"active",edit:true,text:`Đã kích hoạt: thôn ${S.thon}${r.exp?` · đến ${fmtD(r.exp)}`:" · vô thời hạn"}`,exp:r.exp};
      return{state:"expired",edit:false,text:`Mã kích hoạt hết hạn ngày ${fmtD(r.exp)}${backNote} – chỉ xem`,exp:r.exp}}}
  const bad0=L.code?" (mã đã nhập không khớp tên thôn, xã)":"";
  if(TRIAL_TIME){const t=trialInfo();if(t.left>0)return{state:"trial",edit:true,text:`Bản dùng thử: còn ${t.left} ngày (đến hết ${fmtD(t.end)})${bad0}`,left:t.left};
    return{state:"trialEnd",edit:false,text:`Hết ${TRIAL_TIME} ngày dùng thử (từ ${fmtD(t.st)})${bad0} – chỉ xem`}}
  if(XEMTHU)return{state:"trial",edit:true,text:"Bản xem thử, dữ liệu giả định",left:1};
  const n=hoCount(),bad=L.code?" (mã đã nhập không khớp tên thôn, xã)":"";
  if(n<=TRIAL_HO)return{state:"trial",edit:true,text:`Dùng thử: tối đa ${TRIAL_HO} hộ, đang có ${n} hộ${bad}`,left:TRIAL_HO-n};
  return{state:"trialFull",edit:false,text:`Bản dùng thử chỉ quản lý tối đa ${TRIAL_HO} hộ (đang có ${n} hộ)${bad} – chỉ xem`}}
const LIC_CONTACT=`<p>Liên hệ tác giả Giàng Văn Tịch – ĐT, Zalo: 0866047286 để nhận mã kích hoạt (gửi đúng tên thôn, tên xã).</p>`;
// Kiểm tra khi thêm hộ mới (bản dùng thử)
function guardNewHo(add){const Lc=LIC();if(Lc.state==="active")return true;if(TRIAL_TIME)return guardEdit();const n=hoCount();if(n+(add||1)<=TRIAL_HO)return true;
  if(XEMTHU){ask("Đã thêm đủ hộ để xem thử",`<p>Bản xem thử thêm được tối đa ${XT_THEM} hộ. Tải lại trang để làm lại từ đầu, hoặc tải bản cài trên máy tính để dùng thật.</p>`,[{t:"Đóng",v:0}]);return false}
  ask("Bản dùng thử đã đủ số hộ",`<p>Chưa kích hoạt, ứng dụng chỉ quản lý tối đa <b>${TRIAL_HO} hộ</b> (đang có ${n} hộ).</p><p>Để quản lý toàn bộ thôn, vào <b>Cài đặt → Kích hoạt bản quyền</b> nhập mã kích hoạt.</p>${LIC_CONTACT}`,[{t:"Đóng",v:0}]);return false}
function guardEdit(){const L=LIC();if(L.edit)return true;
  ask("Ứng dụng đang ở chế độ chỉ xem",`<p>${esc(L.text)}.</p><p>Anh vẫn xem, tra cứu và xuất Excel được. Để thêm, sửa dữ liệu, vào <b>Cài đặt → Kích hoạt bản quyền</b> nhập mã kích hoạt.</p>${LIC_CONTACT}`,[{t:"Đóng",v:0}]);return false}
let LICEDIT=false;
const licMask=c=>{const f=fmtCode(c);return f.length>24?f.slice(0,14)+"•••••••"+f.slice(-4):f};
function licCard(){if(XEMTHU)return xtTaiThe();const L=LIC(),c=S.lic&&S.lic.code,showMask=c&&L.state==="active"&&!LICEDIT;
  return `<div class="card" id="licCard"><h3>Kích hoạt bản quyền</h3>
   <p class="small"><span class="lic ${L.state}">${esc(L.text)}</span></p>
   <p class="small muted">Mã kích hoạt cấp riêng cho từng thôn, gắn với tên thôn <b>${esc(S.thon||"(chưa nhập)")}</b> và tên xã <b>${esc(S.xa||"(chưa nhập)")}</b>; đổi tên thôn, xã thì phải xin mã mới. ${TRIAL_TIME?`Bản dùng thử ${TRIAL_TIME} ngày (không giới hạn số hộ); hết hạn dùng thử hoặc mã hết hạn`:`Chưa có mã được dùng thử tối đa ${TRIAL_HO} hộ; quá ${TRIAL_HO} hộ hoặc mã hết hạn`}, ứng dụng chuyển sang chỉ xem (vẫn xuất được Excel, không mất dữ liệu). Hạn dùng tính theo ngày lớn nhất từng mở ứng dụng, chỉnh lùi ngày giờ máy tính không kéo dài được hạn.</p>
   ${showMask?`<div class="licmask">Mã đang dùng: <code>${esc(licMask(c))}</code></div>
   <div class="qrow2" style="margin-top:8px"><button class="btn" data-act="licnew">Nhập mã mới</button><button class="btn" data-act="licdel">Gỡ mã</button></div>`
   :`${c?`<p class="small muted">Mã hiện có: <code>${esc(licMask(c))}</code>${L.state==="active"?"":" (hết hạn hoặc không khớp tên thôn, xã)"}</p>`:""}<textarea id="licIn" class="licta" rows="3" placeholder="Dán mã kích hoạt nhận qua Zalo (bắt đầu bằng SNK-…)"></textarea>
   <div class="qrow2" style="margin-top:8px"><button class="btn primary" data-act="licgo">Kích hoạt</button>${c&&L.state==="active"?'<button class="btn" data-act="licnewcancel">Hủy</button>':""}${c?'<button class="btn" data-act="licdel">Gỡ mã</button>':""}</div>`}
   <p class="small muted" style="margin-top:8px">Nhận mã: liên hệ tác giả, xem mục <a href="#" data-act="go" data-r="lh">Liên hệ hỗ trợ</a>.</p></div>`}
