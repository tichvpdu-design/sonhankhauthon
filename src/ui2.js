/* ---------- Tổng quan ---------- */
function vHome(){
  if(!P.length)return `<div class="card empty"><p style="font-size:18px;color:var(--ink);font-weight:600;margin:0">Sổ đang trống</p><p>Thêm hộ đầu tiên, hoặc nhập danh sách có sẵn từ file Excel.</p><button class="btn primary" data-act="newho">Thêm hộ mới</button> <button class="btn" data-act="go" data-r="io">Nhập từ Excel</button></div>`;
  const T=stats(),act=T.act,warnNg=ngWarn();
  const nam=act.filter(p=>p.gioiTinh==="Nam").length,nu=act.filter(p=>p.gioiTinh==="Nữ").length;
  const kids=act.filter(p=>{const a=ageOf(p);return a!=null&&a<16}).length, old=act.filter(p=>ageOf(p)>=60).length;
  const bands=[];for(let i=80;i>=0;i-=5)bands.push(i);
  const pm={},pf={};for(const p of act){const a=ageOf(p);if(a==null||a<0)continue;const b=Math.min(80,Math.floor(a/5)*5);if(p.gioiTinh==="Nam")pm[b]=(pm[b]||0)+1;else if(p.gioiTinh==="Nữ")pf[b]=(pf[b]||0)+1}
  const mx=Math.max(1,...bands.map(b=>Math.max(pm[b]||0,pf[b]||0)));
  const pyr=bands.map(b=>`<div class="l"><span class="n">${pm[b]||""}</span><span class="b" style="width:${(pm[b]||0)/mx*100}%"></span></div><div class="m">${b===80?"80+":b+"–"+(b+4)}</div><div class="r"><span class="b" style="width:${(pf[b]||0)/mx*100}%"></span><span class="n">${pf[b]||""}</span></div>`).join("");
  const cntBy=(a,f)=>{const m={};for(const p of a){const k=f(p);if(k)m[k]=(m[k]||0)+1}return Object.entries(m).sort((a,b)=>b[1]-a[1])};
  const barList=(ent,lim)=>{const m=Math.max(1,...ent.map(e=>e[1]));return ent.slice(0,lim||99).map(([k,v])=>`<div class="bar"><span>${esc(k)}</span><span class="tr"><span class="fl" style="display:block;width:${v/m*100}%"></span></span><em>${v}</em></div>`).join("")};
  const L={nt:0,mg:0};for(let i=1;i<=12;i++)L[i]=0;
  for(const p of act){const a=ageOf(p);if(a==null||a>20||p.diHoc==="Đã nghỉ học"||p.diHoc==="Chưa đi học")continue;const g=gradeInfo(p);if(!g)continue;if(g.cap==="Nhà trẻ")L.nt++;else if(g.cap==="Mầm non")L.mg++;else if(g.g>=1&&g.g<=12)L[g.g]++}
  const tieu=[1,2,3,4,5].reduce((s,i)=>s+L[i],0),thcs=[6,7,8,9].reduce((s,i)=>s+L[i],0),thpt=[10,11,12].reduce((s,i)=>s+L[i],0);
  const TK=(()=>{try{return localStorage.getItem("snk-tk")==="1"}catch(_){return false}})();
  const grpCnt=Object.keys(SECT).map(g=>{const a=ALERTS.filter(x=>x.grp===g);return[g,a.filter(x=>x.lv==="red").length,a.filter(x=>x.lv==="amber").length,a.filter(x=>x.lv==="blue").length]}).filter(x=>x[1]+x[2]+x[3]).sort((a,b)=>b[1]-a[1]||b[2]-a[2]);
  const viec=grpCnt.filter(x=>x[1]+x[2]),nhac=grpCnt.filter(x=>x[3]);
  const cd=[["Đảng viên",T.dv.length,"g:dang"],["Hộ nghèo",T.pl("Hộ nghèo")+" ("+T.pct(T.pl("Hộ nghèo"),T.hos.length)+")","g:ngheo"],["Hộ cận nghèo",T.pl("Hộ cận nghèo")+" ("+T.pct(T.pl("Hộ cận nghèo"),T.hos.length)+")","g:canngheo"],["Hộ mới thoát nghèo",T.pl("Hộ mới thoát nghèo"),"g:thoatngheo"],
    ["Bao phủ BHYT",T.pct(T.bhOk,act.length),"g:bhyt"],["Hộ dùng Internet",T.pct(T.hos.filter(h=>arr(hoInfo(h).internet).some(x=>x!=="Không sử dụng")).length,T.hos.length),"g:net"],["Định danh mức 2",T.pct(act.filter(p=>p.dinhDanh2).length,act.length),"nk"],["Lao động qua đào tạo",T.pct(T.trained.length,T.lf.length),"g:ld"],[`Hộ SXKD giỏi ${CUR_GD}`,T.sx("Cấp xã")+T.sx("Cấp tỉnh")+T.sx("Cấp Trung ương"),"g:sxkd"]];
  return (XEMTHU?xtThe():"")+warnNg+tcWarn()+`<div class="kpis">
    <div class="kpi lead"><b>${T.hos.length}</b><span>hộ đang cư trú</span></div>
    <div class="kpi"><b>${act.length}</b><span>nhân khẩu</span></div>
    <div class="kpi"><b>${nam} / ${nu}</b><span>nam / nữ</span></div>
    <div class="kpi"><b>${kids}</b><span>trẻ em dưới 16 tuổi</span></div>
    <div class="kpi"><b>${old}</b><span>người từ 60 tuổi</span></div>
    <div class="kpi"><b>${T.dv.length}</b><span>đảng viên</span></div></div>
  <div class="grid" style="margin-top:16px">
    <div class="card c7 hviec"><h3>Việc cần xử lý</h3><div class="alist vl">${viec.length?viec.map(([g,r,a])=>`<button data-act="go" data-r="g:${g}"><span class="x">${SECT[g].nav}</span>${r?`<span class="pill red">${r} vi phạm</span>`:""}${a?`<span class="pill amber">${a} cần kiểm tra</span>`:""}</button>`).join(""):`<div class="muted small">Không có việc nào cần xử lý.</div>`}</div>
      ${nhac.length?`<div class="nh"><span class="muted small">Nhắc việc trong năm</span>${nhac.map(([g,,,b])=>`<button data-act="go" data-r="g:${g}">${SECT[g].nav} <b>${b}</b></button>`).join("")}</div>`:""}</div>
    <div class="card c5 hcs"><h3>Chỉ số chính</h3><div class="alist">${cd.map(([k,v,r])=>`<button data-act="go" data-r="${r}"><span class="x">${k}</span><b style="font-variant-numeric:tabular-nums">${v}</b></button>`).join("")}</div></div>
    <div class="card c5 rongmh"><h3>Tháp dân số</h3><div class="pyr">${pyr}</div><div class="legend"><span><i style="background:var(--male)"></i>Nam</span><span><i style="background:var(--female)"></i>Nữ</span></div></div>
  </div>
  <details class="tk" id="tkBox" ${TK?"open":""}><summary>Thống kê dân số, học sinh, nghề nghiệp, trình độ</summary><div class="grid">
    <div class="card c5 hepmh"><h3>Tháp dân số</h3><div class="pyr">${pyr}</div><div class="legend"><span><i style="background:var(--male)"></i>Nam</span><span><i style="background:var(--female)"></i>Nữ</span></div></div>
    <div class="card c7"><h3><span class="grow">Học sinh năm học ${SY}–${SY+1}</span><span class="muted small" style="font-weight:400">Tiểu học ${tieu} · THCS ${thcs} · THPT ${thpt}</span></h3>
      <div class="lop"><div><b>${L.nt}</b><span>Nhà trẻ</span></div><div><b>${L.mg}</b><span>Mẫu giáo</span></div>${[1,2,3,4,5,6,7,8,9,10,11,12].map(i=>`<div><b>${L[i]}</b><span>Lớp ${i}</span></div>`).join("")}</div></div>
    <div class="card c5"><h3>Biến động cư trú</h3><div class="bars">${barList([["Tạm vắng",act.filter(p=>p.tinhTrang==="Tạm vắng").length],["Tạm trú",act.filter(p=>p.tinhTrang==="Tạm trú").length],["Đã chuyển đi",P.filter(p=>p.tinhTrang==="Đã chuyển đi").length],["Đã mất",P.filter(p=>p.tinhTrang==="Đã mất").length]])}</div>
      <h3 style="margin-top:18px">Dân tộc</h3><div class="bars">${barList(cntBy(act,p=>p.danToc||"Chưa nhập"))}</div></div>
    <div class="card c6"><h3>Nghề nghiệp (từ 15 tuổi)</h3><div class="bars">${barList(cntBy(act.filter(p=>ageOf(p)>=15),p=>p.ngheNghiep||"Chưa nhập"),8)}</div></div>
    <div class="card c6"><h3>Trình độ học vấn (từ 15 tuổi)</h3><div class="bars">${barList(cntBy(act.filter(p=>ageOf(p)>=15),p=>p.hocVan||"Chưa nhập"))}</div>
      <h3 style="margin-top:18px">Trình độ đào tạo</h3><div class="bars">${barList(cntBy(act.filter(p=>ageOf(p)>=15),p=>p.daoTao||"Chưa nhập"))}</div></div>
  </div>
  <p class="note">Lớp học tính theo năm sinh (vào lớp 1 năm đủ 6 tuổi), tự lên lớp mỗi tháng 9. Trẻ học sớm, lưu ban thì sửa “Lớp thực tế” một lần.</p></details>`;
}

/* ---------- Hộ gia đình ---------- */
function hoAlertLevel(){const m={},bi=byId();for(const a of ALERTS){if(a.lv==="blue")continue;const ho=a.ho||(a.pid&&bi[a.pid]&&bi[a.pid].maHo);if(!ho)continue;if(m[ho]!=="red")m[ho]=a.lv}return m}
function hoTags(ho){const h=hoInfo(ho),t=[];if(h.phanLoai&&h.phanLoai!=="Không thuộc diện")t.push(h.phanLoai);const s=lastSx(ho);if(s)t.push(`SXKD giỏi ${s.cap.replace("Cấp","cấp")} ${s.giaiDoan||""}`);if(h.loaiNha==="Nhà tạm, dột nát")t.push("Nhà tạm");return t}
// Hộ đã chuyển đi khỏi thôn (hoDi), hộ không còn người (hoHet) – xem core.js; tách xuống 2 mục riêng cuối danh sách hộ
const hoDiNgay=mem=>mem.filter(isDi).map(p=>p.ngayDi).filter(Boolean).sort((a,b)=>(toDate(b)||0)-(toDate(a)||0))[0]||"";
const anyHead=mem=>mem.find(p=>p.quanHe==="Chủ hộ"&&isActive(p))||mem.find(p=>p.quanHe==="Chủ hộ"&&isDi(p));
function hoLi(ho,mem,lv){const di=hoDi(mem),het=hoHet(mem),am=mem.filter(isActive),h=di?anyHead(mem):het?hetNg(mem):am.find(p=>p.quanHe==="Chủ hộ"),tg=hoTags(ho),dn=di?hoDiNgay(mem):"";
  const mm=String(ho).match(hoRe());return`<li${di?' class="hodi"':het?' class="hohet"':""}><button data-act="selho" data-ho="${esc(ho)}" aria-current="${HO.sel===ho}" title="${esc(ho)}${di?" – đã chuyển đi khỏi thôn":het?" – không còn người":""}"><span class="no ${mm?"":"bad"}">${esc(mm?mm[1]:ho)}</span><span><span class="nm" style="display:block">${h?esc(h.hoTen):"<i>Chưa có chủ hộ</i>"}</span><span class="mt">${di?`Đã chuyển đi${dn?" ngày "+esc(dn):""}`:het?esc(hetText(mem)):`${am.length} người${h&&h.danToc?" · "+esc(h.danToc):""}${tg.length?" · "+esc(tg[0]):""}`}</span></span>${!di&&lv[ho]?`<span class="dot ${lv[ho]}" title="Có cảnh báo"></span>`:"<span></span>"}</button></li>`}
function hoItems(){return nhoHo(hoDs)}
function hoDs(){
  const lv=hoAlertLevel(),q=norm(HO.q);
  const H=households().filter(([ho,mem])=>!q||norm(ho).includes(q)||mem.some(p=>norm(p.hoTen).includes(q)||norm(p.tenKhac).includes(q)));
  if(!H.length)return`<li class="empty small">Không tìm thấy hộ.</li>`;
  const on=H.filter(([,m])=>m.some(isActive)),di=H.filter(([,m])=>hoDi(m)),het=H.filter(([,m])=>hoHet(m));
  const nhom=(L,k,t)=>{if(!L.length)return"";const open=HO[k]||!!q||L.some(([h])=>h===HO.sel);return `<li class="hodih"><button type="button" data-act="hodishow" data-k="${k}" aria-expanded="${open}">${t} (${L.length}) ${open?"▴":"▾"}</button></li>`+(open?L.map(([ho,mem])=>hoLi(ho,mem,lv)).join(""):"")};
  return (on.length?on.map(([ho,mem])=>hoLi(ho,mem,lv)).join(""):`<li class="empty small">Không có hộ đang cư trú khớp tìm kiếm.</li>`)
   +nhom(het,"showHet","Hộ không còn người")+nhom(di,"showDi","Hộ đã chuyển đi khỏi thôn");
}
function vHo(){
  const H=households(); if(!H.length)return`<div class="card empty">Chưa có hộ nào. <button class="btn primary" data-act="newho">Thêm hộ mới</button></div>`;
  if(!HO.sel||!H.some(([k])=>k===HO.sel))HO.sel=(H.find(([,m])=>m.some(isActive))||H[0])[0];
  const mem=H.find(([k])=>k===HO.sel)[1], am=mem.filter(isActive), h=am.find(p=>p.quanHe==="Chủ hộ"), hi=hoInfo(HO.sel);
  const ids=new Set(mem.map(p=>p.id)); const al=ALERTS.filter(a=>(a.pid&&ids.has(a.pid))||a.ho===HO.sel);
  const tg=hoTags(HO.sel);
  const cL=mem.some(p=>schoolText(p)),cC=mem.some(p=>p.ncc||arr(p.btxh).length),cT=mem.some(p=>p.tinhTrang&&p.tinhTrang!=="Thường trú");   // chỉ hiện cột có thông tin
  const sx=(hi.sxkd||[]).filter(x=>x.cap).sort((a,b)=>gdStart(b.giaiDoan)-gdStart(a.giaiDoan));
  return `<div class="md"><div class="holist"><div class="hd"><input id="hoq" type="search" placeholder="Tìm mã hộ hoặc tên thành viên" value="${esc(HO.q)}"></div><ul id="holistul">${hoItems()}</ul></div>
  <div class="reg">${hoHead(HO.sel,h,am,tg,mem)}
   <div class="facts"><div><b>${am.length}</b><span>người đang cư trú</span></div><div><b>${am.filter(p=>p.dangVien).length}</b><span>đảng viên</span></div><div><b>${am.filter(p=>p.bhytCo==="Có").length}/${am.length}</b><span>có thẻ BHYT</span></div><div><b>${esc(hi.loaiNha||"—")}</b><span>nhà ở</span></div><div><b>${esc(hoPhone(HO.sel)||"—")}</b><span>điện thoại chủ hộ</span></div></div>
   ${al.length?(()=>{const row=a=>`<div><span class="tag ${a.lv}">${a.lv==="red"?"Vi phạm":a.lv==="amber"?"Kiểm tra":"Nhắc việc"}</span> ${esc(a.t)} – <span class="muted">${esc(a.d)}</span></div>`,x=al.filter(a=>a.lv!=="blue"),y=al.filter(a=>a.lv==="blue");return `<div class="alerts">${x.map(row).join("")}${y.length?`<details><summary>${y.length} nhắc việc trong năm</summary>${y.map(row).join("")}</details>`:""}</div>`})():""}
   <div style="overflow-x:auto"><table><thead><tr><th>Quan hệ</th><th>Họ và tên</th><th>Ngày sinh</th><th class="num">Tuổi</th><th>Giới tính</th><th>Nghề nghiệp</th>${cL?"<th>Lớp, đi học</th>":""}<th>BHYT</th>${cC?"<th>Diện chính sách</th>":""}${cT?"<th>Cư trú</th>":""}</tr></thead>
   <tbody>${mem.map(p=>`<tr data-act="edit" data-id="${p.id}" class="${rowCls(p)}"><td>${esc(p.quanHe)}${needPar(p)?(()=>{const q=parentsOf(p);const n=[q.bo&&q.bo.ten,q.me&&q.me.ten].filter(Boolean);const miss=!hasPar(p,"bo")||!hasPar(p,"me");return (p.quanHe==="Cháu"&&n.length?`<div class="small muted">con của ${esc(n.join(", "))}</div>`:"")+(miss?`<div class="small" style="color:var(--amber)">chưa ghi đủ bố, mẹ</div>`:"")})():p.quanHe==="Con nuôi"?(()=>{const n=nuoiOf(p);return n.length?`<div class="small muted">nhận nuôi: ${esc(n.join(", "))}</div>`:`<div class="small" style="color:var(--amber)">chưa ghi người nhận nuôi</div>`})():""}</td><td class="name">${avHtml(p)}${nameHtml(p)}${p.dangVien?' <span class="tag red">ĐV</span>':""}</td><td>${esc(p.ngaySinh)}</td><td class="num">${ageOf(p)??"?"}</td><td>${esc(p.gioiTinh||"?")}</td><td class="w">${esc(p.ngheNghiep||"")}</td>${cL?`<td>${esc(schoolText(p))}</td>`:""}<td>${esc(p.bhytCo==="Có"?(p.bhytHan||"Có"):p.bhytCo||"")}</td>${cC?`<td class="w">${esc([p.ncc,arr(p.btxh).join(", ")].filter(Boolean).join("; "))}</td>`:""}${cT?`<td>${esc(p.tinhTrang||"Thường trú")}</td>`:""}</tr>`).join("")}</tbody></table></div>
   <div class="hoinfo"><span>${!am.length&&ngHist(hi)?`<b>Hộ nghèo, cận nghèo theo năm:</b> ${esc(ngHist(hi))}`:`<b>Phân loại:</b> ${esc(hi.phanLoai||"Chưa nhập")}${hi.namRaSoat?" (rà soát "+esc(hi.namRaSoat)+")":""}`}</span>${arr(hi.nguyenNhan).length?`<span><b>Nguyên nhân:</b> ${esc(arr(hi.nguyenNhan).join(", "))}</span>`:""}${arr(hi.thieuHut).length?`<span><b>Thiếu hụt:</b> ${esc(arr(hi.thieuHut).join(", "))}</span>`:""}
    <span><b>Nước hợp vệ sinh:</b> ${esc(hi.nuocSach||"—")} · <b>Nhà tiêu HVS:</b> ${esc(hi.nhaTieu||"—")} · <b>Điện:</b> ${esc(hi.coDien||"—")}</span>${sx.length?`<span><b>SXKD giỏi:</b> ${sx.map(x=>esc(x.cap+" ("+(x.giaiDoan||"?")+")")).join("; ")}</span>`:""}${arr(hi.gdvh).length?`<span><b>Gia đình văn hóa:</b> ${esc(arr(hi.gdvh).map(String).sort().join(", "))}</span>`:""}<span><b>Internet:</b> ${esc(arr(hi.internet).join(", ")||"Chưa nhập")}${hi.songNet?" (sóng "+esc(hi.songNet.toLowerCase())+")":""} · <b>Di động:</b> ${esc(arr(hi.diDong).join(", ")||"Chưa nhập")}${hi.songDD?" (sóng "+esc(hi.songDD.toLowerCase())+")":""}</span>${(hi.hoTro||[]).length?`<span><b>Được hỗ trợ:</b> ${hi.hoTro.map(x=>esc([x.nam,x.chuongTrinh,x.noiDung,x.giaTri?fmtMoney(x.giaTri):""].filter(Boolean).join(" – "))).join("; ")}</span>`:""}${tcHoLine(HO.sel)}</div>
   </div></div>`;
}
/* ---------- Đầu trang hộ: tiêu đề, nhãn, thanh chức năng (không có xóa hộ) ---------- */
const HOI={
 edit:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 20h4L19 9l-4-4L4 16z"/><path d="M13.5 6.5l4 4"/></svg>',
 add:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><path d="M12 5v14M5 12h14"/></svg>',
 quick:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><path d="M8 6h12M8 12h12M8 18h12"/><circle cx="4" cy="6" r="1"/><circle cx="4" cy="12" r="1"/><circle cx="4" cy="18" r="1"/></svg>',
 print:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round" aria-hidden="true"><path d="M7 9V3h10v6"/><rect x="3" y="9" width="18" height="8" rx="2"/><path d="M7 14h10v7H7z"/></svg>',
 xl:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 4v11M7 10l5 5 5-5M5 20h14"/></svg>',
 tach:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M6 3v5c0 3 2 4 6 5"/><path d="M18 3v5c0 3-2 4-6 5v8"/></svg>',
 chuyen:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 12h15M13 6l6 6-6 6"/></svg>',
 out:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M15 4h4v16h-4M10 8l-4 4 4 4M6 12h10"/></svg>'};
const hcCls=t=>/^Hộ nghèo/.test(t)?"red":/cận nghèo|Nhà tạm/.test(t)?"amber":/thoát nghèo/.test(t)?"green":/SXKD/.test(t)?"violet":"";
// Các nút ở trang hộ: ưu tiên hiện đủ trên một hàng; hết chỗ thì nút cuối chuyển vào “Thao tác khác”
function fitActs(){const R=document.querySelector(".hhacts"),D=R&&R.querySelector(".hmore");if(!D)return;const M=D.querySelector(".morep");
  while(M.firstChild)R.insertBefore(M.firstChild,D);D.hidden=true;D.open=false;R.classList.remove("gon");R.classList.add("do");
  const full=()=>R.scrollWidth>R.clientWidth+1;
  if(full())R.classList.add("gon");   // nút gọn: biểu tượng trên, chữ dưới
  if(full()){D.hidden=false;while(full()&&D.previousElementSibling&&R.children.length>2)M.prepend(D.previousElementSibling)}
  R.classList.remove("do")}
function hoHead(ho,h,am,tg,mem){const e=esc(ho),B=(act,ic,t,cls)=>`<button class="btn${cls?" "+cls:""}" data-act="${act}" data-ho="${e}">${HOI[ic]}<span>${t}</span></button>`;
  const di=hoDi(mem||[]),het=!di&&!am.length,hh=di?anyHead(mem):het?hetNg(mem):h,av=hh&&IMG.av.get(hh.id),dn=di?hoDiNgay(mem):"",noi=di?((mem.find(p=>isDi(p)&&p.noiDi)||{}).noiDi||""):"";
  return `<div class="hohead${di?" isdi":het?" ishet":""}"><div class="hhtop">${av?`<button type="button" class="hhic co" data-act="hoanh" data-id="${esc(hh.id)}" title="Xem ảnh lớn"><img src="${av}" alt="Ảnh ${esc(hh.hoTen)}"></button>`:`<div class="hhic">${ICON.ho}</div>`}<div class="hhx"><h2>Hộ ${esc(hh?hh.hoTen:"(chưa có chủ hộ)")}</h2>
   <div class="hhchips"><span class="hc brand">Mã hộ ${e}</span>${di?`<span class="hc red">Đã chuyển đi khỏi thôn${dn?" ngày "+esc(dn):""}${noi?" – đến "+esc(noi):""}</span>`:het?`<span class="hc">Không còn người</span><span class="hc">${esc(hetText(mem))}</span>`:`<span class="hc">${am.length} người</span>${tg.map(t=>`<span class="hc ${hcCls(t)}">${esc(t)}</span>`).join("")}${hh?avNut(hh.id,av?"Đổi ảnh chủ hộ":"Thêm ảnh chủ hộ"):""}`}</div></div></div>
   <div class="hhacts">${het?`${B("edho","edit","Sửa hồ sơ hộ")}<span class="dinote small muted">Hộ không còn ai cư trú, giữ lại để tra cứu, không tính vào số liệu của thôn. Ghi nhầm thì bấm tên người bên dưới, đổi “Tình trạng cư trú”.</span>`:di?`${B("edho","edit","Sửa hồ sơ hộ")}<span class="dinote small muted">Hộ không còn trong danh sách thôn. Muốn ghi lại là đang cư trú: bấm từng người bên dưới, đổi “Tình trạng cư trú”.</span>`
    :`${B("addmem","add","Thêm người")}${B("edho","edit","Sửa hồ sơ hộ")}${B("hoprint","print","In phiếu hộ")}${B("quickho","quick","Nhập nhanh")}${B("hoxl","xl","Phiếu Excel")}${B("hotach","tach","Tách hộ")}${B("hochuyen","chuyen","Chuyển khẩu")}${B("hodi","out","Chuyển đi","danger")}<details class="hmore" hidden><summary class="btn">Thao tác khác ▾</summary><div class="morep"></div></details>`}</div></div>`}
// Ghi chuyển đi khỏi thôn cho cả hộ hoặc một số người (bắt buộc ngày chuyển đi)
function hoDiDlg(ho){return new Promise(res=>{
  const L0=P.filter(p=>p.maHo===ho&&isActive(p)).sort((a,b)=>(REL_ORDER[a.quanHe]??99)-(REL_ORDER[b.quanHe]??99)||(yearAge(b)||0)-(yearAge(a)||0));
  if(!L0.length){toast("Hộ không còn ai đang cư trú");res(null);return}
  const W=document.createElement("div");W.className="dlgwrap";
  W.innerHTML=`<div class="dlg pickm" role="dialog" aria-modal="true" aria-labelledby="hdT"><h3 id="hdT">Chuyển đi khỏi thôn – hộ ${esc(ho)}</h3>
   <div class="small muted">Dùng khi cả hộ hoặc một số người chuyển hẳn đi nơi khác, ra khỏi thôn. Người chuyển đi vẫn giữ trong sổ để tra cứu (tên gạch ngang), không tính vào số liệu của thôn. Chuyển sang hộ khác trong thôn thì dùng “Chuyển khẩu”.</div>
   <div class="pml">${L0.map(p=>`<label class="pmi"><input type="checkbox" name="hd" value="${esc(p.id)}" checked><span class="nm">${nameHtml(p)}</span><span class="mt">${esc(p.quanHe)} · ${ageOf(p)??"?"} tuổi</span></label>`).join("")}</div>
   <div class="fg">${fld("Ngày chuyển đi *",`<input type="text" name="hdNgay" placeholder="dd/mm/yyyy" inputmode="numeric" autocomplete="off">`)}${fld("Nơi chuyển đến",`<input type="text" name="hdNoi" placeholder="VD: xã A Mú Sung, tỉnh Lào Cai" autocomplete="off">`)}</div>
   <div id="hdHead" hidden>${fld("Chủ hộ mới của những người ở lại *",`<select name="hdChu"></select>`)}</div>
   <div class="err" id="hdErr"></div>
   <div class="acts"><button class="btn" data-i="0">Hủy</button><button class="btn primary" data-i="1">Ghi chuyển đi</button></div></div>`;
  const q=s=>W.querySelector(s),sel=()=>[...W.querySelectorAll("input[name=hd]:checked")].map(c=>c.value);
  const upd=()=>{const S0=new Set(sel()),stay=L0.filter(p=>!S0.has(p.id)),head=L0.find(p=>p.quanHe==="Chủ hộ"),need=!!head&&S0.has(head.id)&&stay.length>0,box=q("#hdHead"),s=q("[name=hdChu]"),cur=s.value;
    box.hidden=!need;s.innerHTML=`<option value="">— Chọn —</option>`+stay.map(p=>`<option value="${esc(p.id)}" ${p.id===cur?"selected":""}>${esc(p.hoTen)} (${esc(p.quanHe)}, ${ageOf(p)??"?"} tuổi)</option>`).join("");q(".btn.primary").textContent=stay.length?`Ghi chuyển đi (${S0.size} người)`:"Ghi chuyển đi cả hộ"};
  const done=v=>{W.remove();res(v)};
  W.addEventListener("change",upd);
  W.addEventListener("click",e=>{e.stopPropagation();const b=e.target.closest("[data-i]");if(!b){if(e.target===W)done(null);return}if(b.dataset.i!=="1"){done(null);return}
    const ids=sel(),ng=q("[name=hdNgay]").value.trim(),o=parseNS(ng),err=[],box=q("#hdHead"),chu=box.hidden?"":q("[name=hdChu]").value;
    if(!ids.length)err.push("chưa chọn người chuyển đi");
    if(!ng)err.push("chưa nhập ngày chuyển đi");else if(!o||!o.full)err.push("ngày chuyển đi ghi đủ dạng dd/mm/yyyy");else if(toDate(fmtNS(o))>TODAY)err.push("ngày chuyển đi không được ở tương lai");
    if(!box.hidden&&!chu)err.push("chưa chọn chủ hộ mới cho những người ở lại");
    if(err.length){q("#hdErr").textContent="Cần sửa: "+err.join("; ")+".";if(!ng||!o)q("[name=hdNgay]").focus();return}
    done({ids,ngay:fmtNS(o),noi:q("[name=hdNoi]").value.trim().replace(/\s+/g," "),chu})});
  document.body.appendChild(W);upd();q("[name=hdNgay]").focus()})}
// Chọn thành viên để tách hộ, chuyển khẩu từ trang hộ
function pickMem(ho,mode){return new Promise(res=>{const tach=mode==="tach";
  const L0=P.filter(p=>p.maHo===ho&&isActive(p)&&!(tach&&p.quanHe==="Chủ hộ")).sort((a,b)=>(REL_ORDER[a.quanHe]??99)-(REL_ORDER[b.quanHe]??99)||(yearAge(b)||0)-(yearAge(a)||0));
  if(!L0.length){toast(tach?"Hộ không còn thành viên nào ngoài chủ hộ để tách":"Hộ không có thành viên đang cư trú");res(null);return}
  const W=document.createElement("div");W.className="dlgwrap";
  W.innerHTML=`<div class="dlg pickm" role="dialog" aria-modal="true"><h3>${tach?"Tách hộ":"Chuyển khẩu"} – hộ ${esc(ho)}</h3><div class="small muted">${tach?"Chọn người làm <b>chủ hộ mới</b>; bước sau chọn thêm thành viên đi cùng.":"Chọn người chuyển đi; bước sau chọn hộ chuyển đến và thành viên đi cùng."}</div>
   <div class="pml">${L0.map((p,i)=>`<label class="pmi"><input type="radio" name="pm" value="${esc(p.id)}" ${i===0?"checked":""}><span class="nm">${nameHtml(p)}</span><span class="mt">${esc(p.quanHe)} · ${ageOf(p)??"?"} tuổi</span></label>`).join("")}</div>
   <div class="acts"><button class="btn" data-i="0">Hủy</button><button class="btn primary" data-i="1">Tiếp tục</button></div></div>`;
  const done=v=>{W.remove();res(v)};
  W.addEventListener("click",e=>{e.stopPropagation();const b=e.target.closest("[data-i]");if(b){if(b.dataset.i==="1"){const r=W.querySelector("input[name=pm]:checked");done(r?P.find(p=>p.id===r.value)||null:null)}else done(null)}else if(e.target===W)done(null)});
  document.body.appendChild(W);W.querySelector(".btn.primary").focus()})}
// Dữ liệu phiếu hộ: dùng chung cho in và xuất Excel (không gồm thông tin an ninh, trật tự)
function hoSheet(ho){const hi=hoInfo(ho),M=nguoiO(ho).sort((a,b)=>(REL_ORDER[a.quanHe]??99)-(REL_ORDER[b.quanHe]??99)||(yearAge(b)||0)-(yearAge(a)||0));
  const heads=["TT","Họ và tên","Tên gọi khác","Ngày sinh","Giới tính","Quan hệ với chủ hộ","Dân tộc","Tôn giáo","Số định danh","Nghề nghiệp","Trình độ học vấn","Đảng viên","Thẻ BHYT","Cư trú"];
  const rows=M.map((p,k)=>[k+1,p.hoTen||"",p.tenKhac||"",p.ngaySinh||"",p.gioiTinh||"",p.quanHe||"",p.danToc||"",p.tonGiao||"",p.soDinhDanh||"",p.ngheNghiep||(p.diHoc==="Đang đi học"?"Học sinh":""),p.hocVan||"",p.dangVien?(p.ttDang||"Có"):"",p.bhytCo==="Có"?("Có"+(p.bhytHan?", hạn "+p.bhytHan:"")):(p.bhytCo||""),p.tinhTrang||"Thường trú"]);
  const sx=(hi.sxkd||[]).filter(x=>x.cap).map(x=>`${x.cap} (${x.giaiDoan||"?"})`).join("; ");
  const info=[["Mã hộ",ho],["Chủ hộ",headOf(ho)||"(chưa có)"],["Điện thoại",fmtPhone(hoPhone(ho))||"—"],["Số người đang cư trú",String(M.length)],["Phân loại hộ",(hi.phanLoai||"Chưa nhập")+(hi.namRaSoat?` (rà soát ${hi.namRaSoat})`:"")],
   ["Nguyên nhân nghèo",arr(hi.nguyenNhan).join(", ")],["Nhà ở",hi.loaiNha||"—"],["Nước hợp vệ sinh, nhà tiêu, điện",`${hi.nuocSach||"—"}, ${hi.nhaTieu||"—"}, ${hi.coDien||"—"}`],["Internet, di động",`${arr(hi.internet).join(", ")||"—"}; ${arr(hi.diDong).join(", ")||"—"}`],["Gia đình văn hóa",arr(hi.gdvh).map(String).sort().join(", ")],["Hộ SXKD giỏi",sx],
   ["Được hỗ trợ",(hi.hoTro||[]).map(x=>[x.nam,x.chuongTrinh,x.noiDung,x.giaTri?fmtMoney(x.giaTri):""].filter(Boolean).join(" – ")).join("; ")]].filter(x=>x[1]);
  return{heads,rows,info,M}}
function exportHo(ho){const D=hoSheet(ho),c=CONG();
  return xuatNguoi(D.M.map(p=>({p,a:{}})),{khoa:"phieuho",ten:`Phiếu hộ ${ho} – ${hoName(ho)}`,tieuDe:`PHIẾU THÔNG TIN HỘ GIA ĐÌNH – HỘ ${hoName(ho).toUpperCase()}`,tep:`PhieuHo_${ho}_${todayStr.replace(/\//g,"-")}.xlsx`,co:c,
    goiY:["bo","me","dienThoai","danToc","tonGiao","soDinhDanh","tinhTrang","hocVan","ngheNghiep","bhytCo","bhytHan","dang"],opt:{sub:`Thôn ${S.thon||"..."}, xã ${XA()}, tỉnh ${TINH()} · số liệu đến ngày ${todayStr}`,note:D.info.map(([k,v])=>`${k}: ${v}`).join(" · ")}})}
// Một phiếu hộ (dùng cho in từng hộ và in toàn bộ sổ)
function hoPage(ho){const D=hoSheet(ho);return `${prHead()}<h1>Phiếu thông tin hộ gia đình</h1><p class="sub">Số liệu đến ngày ${todayStr}</p>
   <div class="info">${D.info.map(([k,v])=>`<div><b>${esc(k)}:</b> ${esc(v)}</div>`).join("")}</div>${prTable(D.heads,D.rows,D.M.map(p=>p.quanHe==="Chủ hộ"))}${prDate()}${prSign("CHỦ HỘ","TRƯỞNG THÔN",headOf(ho))}`}
function printHo(ho){printHtml(`Phiếu hộ ${ho}`,hoPage(ho),true);logAct("In phiếu hộ",ho,headOf(ho),"")}
function printAllHo(){const H=households().filter(([,m])=>m.some(isActive)).map(([k])=>k);if(!H.length){toast("Sổ chưa có hộ nào");return}
  printHtml(`Sổ nhân khẩu thôn ${S.thon||""}`,H.map((h,i)=>`<div${i<H.length-1?' class="pb"':""}>${hoPage(h)}</div>`).join(""),true);logAct("In toàn bộ sổ","","",`${H.length} phiếu hộ`)}

