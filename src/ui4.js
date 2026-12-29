/* ---------- Thành phần biểu mẫu: chọn + "Khác" gõ tay ---------- */
function selX(name,list,val,blank){
  val=val==null?"":String(val);const other=val&&!list.includes(val);
  return `<div class="sx"><select name="${name}" data-ks="1">${blank!=null?`<option value="">${blank}</option>`:""}${list.map(x=>`<option ${x===val||(other&&x==="Khác")?"selected":""}>${esc(x)}</option>`).join("")}</select><input type="text" name="${name}__k" placeholder="Ghi cụ thể" value="${other?esc(val):""}" ${other||val==="Khác"?"":"hidden"}></div>`;
}
function multiX(name,list,vals){
  vals=arr(vals);const extra=vals.filter(v=>!list.includes(v));
  return `<div class="mx">${list.map(x=>`<label class="ck"><input type="checkbox" name="${name}" value="${esc(x)}" ${vals.includes(x)||(x==="Khác"&&extra.length)?"checked":""} ${x==="Khác"?'data-mxk="1"':""}> ${esc(x)}</label>`).join("")}<input type="text" name="${name}__k" placeholder="Ghi cụ thể" value="${esc(extra.join(", "))}" ${extra.length?"":"hidden"}></div>`;
}
function rx(f,name){const s=f.querySelector(`[name="${name}"]`);if(!s)return"";const v=String(s.value||"").trim();if(v==="Khác"){const k=f.querySelector(`[name="${name}__k"]`);return(k&&k.value.trim())||"Khác"}return v}
function rmx(f,name){const out=[];f.querySelectorAll(`input[type=checkbox][name="${name}"]:checked`).forEach(c=>{if(c.value==="Khác"){const k=f.querySelector(`[name="${name}__k"]`);const t=k&&k.value.trim();if(t)out.push(...t.split(/\s*[,;]\s*/).filter(Boolean));else out.push("Khác")}else out.push(c.value)});return out}
const fld=(label,inner,cls)=>`<label class="f ${cls||""}"><span>${label}</span>${inner}</label>`;
const inp=(name,val,ph)=>`<input type="text" name="${name}" value="${esc(val||"")}" ${ph?`placeholder="${ph}"`:""}>`;

/* ---------- Trang thông tin cá nhân: toàn màn hình, chia thẻ; mở ra ở chế độ chỉ xem, bấm “Sửa thông tin” mới sửa được ---------- */
const PTABS=[["co","Cơ bản"],["anh","Ảnh căn cước"],["dang","Đảng, hội, chức vụ"],["cs","Chính sách"],["bh","BHYT"],["ld","Lao động, nghề"],["nv","Nghĩa vụ quân sự"],["an","An ninh"]];
function lnRows(L){return L.map((x,i)=>`<div class="rowed" data-ln="${i}">
  ${fld("Tên nghề",inp("ln_ng_"+i,x.nghe,"VD: Chăn nuôi thú y"))}${fld("Năm",inp("ln_nam_"+i,x.nam,"2025"))}${fld("Trình độ",selX("ln_td_"+i,TDNGHE,x.trinhDo,"— Chọn —"))}${fld("Đơn vị tổ chức",inp("ln_dv_"+i,x.donVi))}
  <label class="ck"><input type="checkbox" name="ln_cc_${i}" ${x.chungChi?"checked":""}> Có chứng chỉ</label><label class="ck"><input type="checkbox" name="ln_vl_${i}" ${x.coViecLam?"checked":""}> Có việc làm sau học</label>
  <button type="button" class="btn sm danger" data-act="lndel" data-i="${i}">Xóa dòng</button></div>`).join("")||`<div class="muted small">Chưa có lớp nào.</div>`}
function readLn(f){return [...f.querySelectorAll("[data-ln]")].map(r=>{const i=r.dataset.ln;return{nghe:(f[`ln_ng_${i}`].value||"").trim(),nam:(f[`ln_nam_${i}`].value||"").trim(),trinhDo:rx(f,"ln_td_"+i),donVi:(f[`ln_dv_${i}`].value||"").trim(),chungChi:f[`ln_cc_${i}`].checked,coViecLam:f[`ln_vl_${i}`].checked}}).filter(x=>x.nghe)}
function openPerson(p,presetHo,tab){
  const isNew=!p;
  p=p?{...p}:{id:uid(),maHo:presetHo||nextHo(),quanHe:presetHo?"Con":"Chủ hộ",tinhTrang:"Thường trú",danToc:presetHo?((P.find(x=>x.maHo===presetHo)||{}).danToc||cfg().mdDanToc||""):(cfg().mdDanToc||""),tonGiao:cfg().mdTonGiao||"",hoTen:"",ngaySinh:"",gioiTinh:""};
  const gi=gradeInfo(p);
  document.getElementById("layer").innerHTML=`<div class="overlay" data-act="bg"><div class="drawer pfull" role="dialog" aria-modal="true" aria-labelledby="dtitle">
  <div class="drawer-top"><div class="drawer-h"><button type="button" class="btn" data-act="pback" id="pback">Quay lại</button><span id="pavn"></span><h3 id="dtitle"><span id="dname">${isNew?"Thêm nhân khẩu":esc(p.hoTen)}</span><span class="dsub" id="dsub"></span></h3><span class="pacts" id="pacts"></span></div>
  <div class="dtabs" role="tablist">${PTABS.map(([k,l],i)=>`<button type="button" role="tab" data-act="ptab" data-k="${k}" aria-selected="${i===0}">${l}</button>`).join("")}</div></div>
  <form class="drawer-b" id="pf" autocomplete="off" onsubmit="return false">
   <div class="live" id="live"></div>
   <div class="cobox" data-tab="co"><div class="pav" id="pav"></div><fieldset data-tab="co"><legend>Thông tin cơ bản</legend><div class="fg">
    ${fld("Họ và tên *",inp("hoTen",p.hoTen))}${fld("Tên gọi khác (biệt danh)",inp("tenKhac",p.tenKhac,"VD: Páo Lớn, Páo Đầu Bản – không bắt buộc"))}
    ${fld("Ngày sinh *",inp("ngaySinh",p.ngaySinh,"dd/mm/yyyy hoặc năm sinh"))}
    <div class="f"><span>Giới tính *</span><div class="seg">${["Nam","Nữ"].map(g=>`<label><input type="radio" name="gioiTinh" value="${g}" ${p.gioiTinh===g?"checked":""}><span>${g}</span></label>`).join("")}</div></div>
    ${fld("Dân tộc *",selX("danToc",DANTOC,p.danToc,"— Chọn —"))}${fld("Tôn giáo *",selX("tonGiao",TONGIAO,p.tonGiao,"— Chọn —"))}<div class="f"><span>Số định danh cá nhân</span><div class="ddrow">${inp("soDinhDanh",p.soDinhDanh,"12 chữ số")}<label class="ck"><input type="checkbox" name="dinhDanh2" ${p.dinhDanh2?"checked":""}> Đã kích hoạt định danh mức độ 2</label></div></div><div class="f"><span>Số điện thoại</span><div class="ddrow"><input type="text" name="dienThoai" value="${esc(p.dienThoai||"")}" inputmode="tel" placeholder="VD: 0866047286"><label class="ck"><input type="checkbox" name="sdtChinhChu" ${p.sdtChinhChu?"checked":""}> Chính chủ</label></div></div></div></fieldset></div>
   <fieldset data-tab="anh"><legend>Ảnh căn cước</legend>${IMG.ok?`<div class="anrow"><div class="cc" data-anhbox="t"></div><div class="cc" data-anhbox="s"></div></div>
    <div class="hint">Căn cước: chụp thẳng, đủ sáng, thấy rõ 4 góc thẻ. Ảnh được ghi khi bấm Lưu. Ảnh căn cước là dữ liệu cá nhân, chỉ chụp khi người đó đồng ý và cần cho công việc; không gửi cho người không có trách nhiệm.</div>`:`<div class="hint" style="clear:both">Trình duyệt này không cho lưu ảnh. Hãy dùng bản cài trên máy hoặc mở bằng Chrome, Edge (không ở chế độ ẩn danh).</div>`}</fieldset>
   <fieldset data-tab="co"><legend>Hộ gia đình, cư trú</legend><div class="fg">
    ${fld("Mã hộ (tự cấp)",`<input type="text" name="maHo" value="${esc(p.maHo||"")}" readonly tabindex="-1" class="ro" placeholder="Tự cấp khi lưu"><div class="hint">${isNew?(presetHo?"Thêm vào hộ này.":"Hộ mới, phần mềm tự cấp mã."):p.maHo?"Không sửa được. Đổi hộ thì dùng Tách hộ hoặc Chuyển sang hộ khác ở cuối trang.":"Chưa có mã. Bấm Lưu sẽ thành hộ mới; nếu thuộc hộ đã có thì dùng Chuyển sang hộ khác ở cuối trang."}</div>`)}
    ${fld("Chủ hộ",`<input type="text" id="chuHoView" readonly tabindex="-1" class="ro">`)}
    ${fld("Quan hệ với chủ hộ *",selX("quanHe",QUANHE,p.quanHe,"— Chọn —"))}${fld("Tình trạng cư trú",selX("tinhTrang",CUTRU,p.tinhTrang||"Thường trú"))}
    <div id="gMat">${fld("Ngày mất",inp("ngayMat",p.ngayMat,"dd/mm/yyyy"))}</div></div>
    <div class="bdg"><div class="bdt">Biến động <span class="muted small">(không bắt buộc – dùng cho báo cáo biến động dân số)</span></div><div class="fg">
     ${fld("Ngày chuyển đến thôn",inp("ngayDen",p.ngayDen,"dd/mm/yyyy"))}${fld("Chuyển đến từ",inp("noiDen",p.noiDen,"VD: xã A Mú Sung"))}</div>
     <div id="gDi" class="fg">${fld('<span id="lbDi">Ngày đi</span>',inp("ngayDi",p.ngayDi,"dd/mm/yyyy"))}${fld("Nơi đến",inp("noiDi",p.noiDi,"VD: Bắc Ninh"))}</div></div>
    <div id="gCha" class="chabox"><div class="cht" id="chaT">Bố, mẹ *</div><div class="fg">
     <div>${fld("Bố *",`<select name="boSel"></select>`)}<div class="fg2" id="boOut">${fld("Họ tên bố",inp("boTen",p.boId?"":p.boTen))}${fld("Ngày sinh bố",inp("boNs",p.boId?"":p.boNs,"dd/mm/yyyy hoặc năm"))}</div></div>
     <div>${fld("Mẹ *",`<select name="meSel"></select>`)}<div class="fg2" id="meOut">${fld("Họ tên mẹ",inp("meTen",p.meId?"":p.meTen))}${fld("Ngày sinh mẹ",inp("meNs",p.meId?"":p.meNs,"dd/mm/yyyy hoặc năm"))}</div></div></div></div>
    <div id="gNuoi" class="chabox"><div class="cht">Người nhận nuôi * <span class="muted small">(con nuôi không cần ghi bố, mẹ đẻ)</span></div><div class="fg">
     <div>${fld("Người nhận nuôi *",`<select name="nuoi1Sel"></select>`)}<div id="nuoi1Out">${fld("Họ tên người nhận nuôi",inp("nuoi1Ten",p.nuoi1Id?"":p.nuoi1Ten))}</div></div>
     <div>${fld("Người nhận nuôi thứ hai (nếu có)",`<select name="nuoi2Sel"></select>`)}<div id="nuoi2Out">${fld("Họ tên",inp("nuoi2Ten",p.nuoi2Id?"":p.nuoi2Ten))}</div></div></div></div></fieldset>
   <fieldset data-tab="co" id="fsHoc"><legend>Đi học</legend><div class="fg">
    ${fld("Tình trạng đi học",selX("diHoc",DIHOC,p.diHoc,"— Chọn —"))}${fld("Đang học lớp",`<select name="lop" id="lopSel"></select>`)}</div>
    <div class="hint">Để “Theo độ tuổi” nếu trẻ học đúng tuổi. Chỉ chọn lớp khi trẻ học sớm hoặc lưu ban; từ năm học sau hệ thống tự lên lớp.</div></fieldset>
   <fieldset data-tab="co"><legend>Trình độ</legend><div class="fg">
    <div id="gHV">${fld("Trình độ học vấn",selX("hocVan",HOCVAN,p.hocVan,"— Chọn —"))}</div>${fld("Trình độ đào tạo",selX("daoTao",DAOTAO,p.daoTao,"— Chọn —"))}</div></fieldset>
   <fieldset data-tab="co"><legend>Ghi chú</legend><div class="gc"><label class="f"><textarea name="ghiChu" placeholder="VD: tạm vắng đi làm ở Bắc Ninh">${esc(p.ghiChu||"")}</textarea></label>
    </div></fieldset>

   <fieldset data-tab="dang"><legend>Đảng viên</legend>
    <label class="ck big"><input type="checkbox" name="dangVien" data-tg="1" ${p.dangVien?"checked":""}> Là đảng viên</label>
    <div class="fg" id="gDang">${fld("Ngày vào Đảng",inp("ngayVaoDang",p.ngayVaoDang,"dd/mm/yyyy"))}${fld("Ngày chính thức",inp("ngayChinhThuc",p.ngayChinhThuc,"dd/mm/yyyy"))}
     ${fld("Số thẻ đảng viên",inp("soTheDang",p.soTheDang))}${fld("Chi bộ sinh hoạt",inp("chiBo",p.chiBo||(p.dangVien?"":(cfg().mdChiBo||(S.thon?"Chi bộ thôn "+S.thon:""))),"Chi bộ thôn ..."))}${fld("Tình trạng",selX("ttDang",TTDANG,p.ttDang,"— Chọn —"))}</div></fieldset>
   <fieldset data-tab="dang" id="fsQC"><legend>Đối tượng phát triển đảng</legend>
    <label class="ck big"><input type="checkbox" name="quanChung" data-tg="1" ${p.quanChung?"checked":""}> Quần chúng ưu tú (đối tượng kết nạp)</label>
    <div class="fg" id="gQC">${fld("Ngày học lớp bồi dưỡng nhận thức về Đảng",inp("ngayHocNhanThuc",p.ngayHocNhanThuc,"dd/mm/yyyy"))}${fld("Đoàn thể giới thiệu",selX("doanTheGT",DOANTHE,p.doanTheGT,"— Chọn —"))}</div></fieldset>
   <fieldset data-tab="dang"><legend>Hội viên, đoàn viên</legend>${multiX("doanThe",HOIVIEN,p.doanThe)}</fieldset>
   <fieldset data-tab="dang"><legend>Chức vụ ở thôn</legend>${multiX("chucVu",CHUCVU,p.chucVu)}</fieldset>
   <fieldset data-tab="dang"><legend>Người có chức sắc, uy tín</legend>${multiX("chucSac",CHUCSAC,p.chucSac)}<div class="hint">Người có uy tín trong đồng bào dân tộc thiểu số chọn “Người có uy tín”.</div></fieldset>

   <fieldset data-tab="cs"><legend>Người có công với cách mạng</legend><div class="fg">
    ${fld("Diện người có công",selX("ncc",NCC,p.ncc,"Không thuộc diện"))}${fld("Tỷ lệ tổn thương cơ thể (%)",inp("nccTyLe",p.nccTyLe))}${fld("Đang hưởng trợ cấp",selX("nccTroCap",COKHONG,p.nccTroCap,"— Chọn —"))}</div></fieldset>
   <fieldset data-tab="cs"><legend>Bảo trợ xã hội</legend><div class="f"><span>Diện hưởng</span>${multiX("btxh",BTXH,p.btxh)}</div>
    <div class="fg" id="gKT">${fld("Dạng khuyết tật",selX("ktDang",KTDANG,p.ktDang,"— Chọn —"))}${fld("Mức độ khuyết tật",selX("ktMuc",KTMUC,p.ktMuc,"— Chọn —"))}</div>
    <div class="hint">Phân loại hộ nghèo, cận nghèo, nhà ở, nước sạch nhập ở “Hồ sơ hộ” (trang Hộ gia đình).</div></fieldset>

   <fieldset data-tab="bh"><legend>Bảo hiểm y tế</legend><div class="fg">
    ${fld("Có thẻ BHYT",selX("bhytCo",COKHONG,p.bhytCo,"— Chưa nhập —"))}<div></div>
    <div id="gBH" class="fg full" style="grid-column:1/-1;padding:0">${fld("Mã số BHXH/BHYT",inp("bhytMa",p.bhytMa))}${fld("Hạn thẻ (đến ngày)",inp("bhytHan",p.bhytHan,"dd/mm/yyyy"))}
     ${fld("Nhóm đối tượng",selX("bhytDT",BHYTDT,p.bhytDT,"— Chọn —"))}${fld("Nơi khám chữa bệnh ban đầu",inp("bhytNoi",p.bhytNoi,"VD: Trạm Y tế xã "+XA()))}</div></div></fieldset>

   <fieldset data-tab="ld" id="fsLD"><legend>Công việc</legend><div class="fg">
    ${fld("Nghề nghiệp",selX("ngheNghiep",NGHE,p.ngheNghiep,"— Chọn —"))}<div id="gNoiLam">${fld("Nơi làm việc",selX("noiLam",NOILAM,p.noiLam,"— Chọn —"))}</div>
    <div id="gNhuCau" class="full" style="grid-column:1/-1">${fld("Nhu cầu học nghề (nghề muốn học)",inp("nhuCau",p.nhuCau,"VD: May công nghiệp, sửa chữa xe máy… – để trống nếu không có nhu cầu"))}</div></div></fieldset>
   <fieldset data-tab="nv"><legend>Nghĩa vụ quân sự</legend><div id="fsNV"><div class="fg">${fld("Tình trạng nghĩa vụ quân sự",selX("nvqs",NVQS,p.nvqs,"— Chọn —"))}</div></div><div class="muted small" id="nvNote" hidden>Theo dõi nghĩa vụ quân sự áp dụng với nam từ 15 tuổi.</div></fieldset>
   <fieldset data-tab="ld" id="fsLN"><legend>Lớp đào tạo nghề đã tham gia</legend><div id="lnBox"></div><button type="button" class="btn sm" data-act="lnadd" style="margin-top:8px">Thêm lớp</button></fieldset>
   <fieldset data-tab="an"><legend>Tiền án, tiền sự</legend>
    <div class="warnbox">Thông tin nhạy cảm. Chỉ ghi theo thông báo, văn bản của cơ quan có thẩm quyền (Công an, Tòa án, cơ quan thi hành án); không công khai.</div>
    <div class="fg">${fld("Tình trạng",selX("anTT",ANNINH,p.anTT,"Không có"),"full")}
     <div id="gAN" class="fg full" style="grid-column:1/-1;padding:0">${fld("Tội danh, hành vi vi phạm",inp("anTD",p.anTD),"full")}${fld("Hình phạt, biện pháp",inp("anHP",p.anHP,"VD: 02 năm tù, 01 năm án treo"))}${fld("Bản án, quyết định số",inp("anQD",p.anQD,"VD: 15/2024/HS-ST ngày ..."))}
     ${fld("Ngày chấp hành xong (nếu có)",inp("anXong",p.anXong,"dd/mm/yyyy"))}</div></div></fieldset>
   <div class="muted small" data-tab="ld" id="ldNote" hidden>Nơi làm việc, lớp đào tạo nghề áp dụng cho người từ 15 tuổi.</div>
   <div class="err" id="perr"></div>
   ${isNew||!isActive(p)?"":`<div data-tab="co" class="mvbox"><b>Tách hộ, chuyển khẩu</b><p class="hint">Tách hộ: người này làm chủ hộ của hộ mới, chọn thêm thành viên đi cùng. Chuyển khẩu: chuyển sang một hộ khác đã có trong thôn. Các thay đổi chưa lưu ở biểu mẫu không được tính.</p><button type="button" class="btn" data-act="tachho">Tách hộ</button> <button type="button" class="btn" data-act="chuyenkhau">Chuyển sang hộ khác</button></div>`}
   ${isNew?"":`<div data-tab="co" class="mvbox"><b>Chuyển đi, lưu trữ hồ sơ</b><p class="hint">Sổ không xóa nhân khẩu để giữ lịch sử. Người chuyển đi, đã mất: đổi “Tình trạng cư trú” (bấm “Ghi chuyển đi” rồi nhập ngày đi, nơi đến). Hồ sơ nhập nhầm, trùng: bấm “Lưu trữ hồ sơ” – hồ sơ được giữ lại, không tính vào số liệu; muốn khôi phục, đổi lại tình trạng cư trú.</p>${isArch(p)?`<p class="small"><b>Hồ sơ đang lưu trữ.</b> Đổi “Tình trạng cư trú” rồi bấm Lưu để khôi phục.</p>`:`<button type="button" class="btn" data-act="setdi">Ghi chuyển đi</button> <button type="button" class="btn" data-act="archive">Lưu trữ hồ sơ (nhập nhầm, trùng)</button>`}</div>`}
  </form></div></div>`;
  const f=document.getElementById("pf"); f._p=p; f._new=isNew; f._img={}; f._imgOld={av:IMG.av.get(p.id)}; if(IMG.ok)imgForm(f);else avTo(f);
  document.getElementById("lnBox").innerHTML=lnRows(p.lopNghe||[]);
  const curLop=gi&&gi.manual&&gi.g>=1&&gi.g<=12?String(gi.g):"";
  f._update=()=>{
    const tmp={...p,ngaySinh:f.ngaySinh.value,gioiTinh:(f.querySelector('[name=gioiTinh]:checked')||{}).value,lopThucTe:"",namHocGhi:""};
    const a=ageOf(tmp), g=gradeInfo(tmp), sel=document.getElementById("lopSel"); const keep=sel.dataset.ready?sel.value:curLop;
    sel.innerHTML=`<option value="">Theo độ tuổi${g&&g.label?` (${g.label})`:""}</option>`+Array.from({length:12},(_,i)=>`<option value="${i+1}" ${String(i+1)===keep?"selected":""}>Lớp ${i+1}</option>`).join("");
    sel.dataset.ready="1";
    {const dang=rx(f,"diHoc")==="Đang đi học";sel.disabled=!dang;if(!dang)sel.value="";sel.title=dang?"":"Chỉ chọn được khi Tình trạng đi học là “Đang đi học”"}
    document.getElementById("fsHoc").hidden=!(a!=null&&a>=2&&a<=20);document.getElementById("gHV").hidden=!document.getElementById("fsHoc").hidden&&rx(f,"diHoc")==="Đang đi học";
    {const nv=tmp.gioiTinh==="Nam"&&a!=null&&a>=15;document.getElementById("fsNV").hidden=!nv;document.getElementById("nvNote").hidden=nv;
     const show={ld:a==null||a>=15,nv:tmp.gioiTinh==="Nam"&&(a==null||(a>=15&&a<=35)||!!p.nvqs),dang:a==null||a>=16||!!p.dangVien,an:a==null||a>=14||!!p.anTT};
     const dr=f.closest(".drawer");for(const k in show){const b=dr.querySelector(`.dtabs [data-k="${k}"]`);if(b){b.hidden=!show[k];if(!show[k]&&b.getAttribute("aria-selected")==="true")setTab(f,"co")}}}
    {const mh=f.maHo.value.trim(),hd=P.filter(x=>x.maHo===mh&&x.quanHe==="Chủ hộ"&&x.id!==p.id),self=rx(f,"quanHe")==="Chủ hộ";
     const txt=!mh?"Chưa có mã hộ":self?`${f.hoTen.value.trim()||"(người đang sửa)"} – chính người này`:hd.length?hd.map(x=>x.hoTen+(isActive(x)?"":" (đã "+(x.tinhTrang==="Đã mất"?"mất":"chuyển đi")+")")).join(", "):(P.some(x=>x.maHo===mh&&x.id!==p.id)?"Hộ chưa có chủ hộ":"Hộ mới (chưa có thành viên)");
     document.getElementById("chuHoView").value=txt;document.getElementById("dsub").textContent=mh?`Hộ ${mh} – chủ hộ: ${txt}`:""}
    {const ct=f.ngayChinhThuc&&f.ngayChinhThuc.value.trim(),ts=f.querySelector('[name="ttDang"]');if(ts&&f.dangVien&&f.dangVien.checked){if(ct&&parseNS(ct)&&["Dự bị",""].includes(ts.value))ts.value="Chính thức";else if(!ct&&!ts.value&&f.ngayVaoDang.value.trim())ts.value="Dự bị"}}{const tt=rx(f,"tinhTrang");document.getElementById("gMat").hidden=tt!=="Đã mất";document.getElementById("gDi").hidden=!["Tạm vắng","Đã chuyển đi"].includes(tt);document.getElementById("lbDi").textContent=tt==="Đã chuyển đi"?"Ngày chuyển đi *":"Ngày đi"}
    const qh=rx(f,"quanHe"),isCha=qh==="Cháu"||qh==="Con",isNuoi=qh==="Con nuôi";document.getElementById("gCha").hidden=!isCha;document.getElementById("gNuoi").hidden=!isNuoi;
    const M=P.filter(x=>x.maHo===f.maHo.value.trim()&&x.id!==p.id);
    if(isCha){document.getElementById("chaT").innerHTML=qh==="Cháu"?`Bố, mẹ của cháu * <span class="muted small">(con, con dâu, con rể của chủ hộ) – dùng để phát hiện sinh con khi chưa đủ tuổi</span>`:`Bố, mẹ * <span class="muted small">(chủ hộ, vợ hoặc chồng của chủ hộ)</span>`;
      const inf=qh==="Con"?(()=>{const keep=P;const f2=inferCon({...p,maHo:f.maHo.value.trim()});return f2})():{};
      for(const [k,g] of [["bo","Nam"],["me","Nữ"]]){const s=f[k+"Sel"],cur=s.dataset.ready&&s.dataset.qh===qh?s.value:(p[k+"Khong"]?"_khong":p[k+"Id"]||(p[k+"Ten"]?"_ngoai":(inf[k]?inf[k].id:"")));
        const opts=M.filter(x=>PAR_REL[qh][k].includes(x.quanHe)&&x.gioiTinh===g);
        s.innerHTML=`<option value="">— Chọn —</option>${opts.map(x=>`<option value="${x.id}" ${cur===x.id?"selected":""}>${esc(x.hoTen)} (${esc(x.quanHe)}, sinh ${esc(x.ngaySinh)})</option>`).join("")}<option value="_ngoai" ${cur==="_ngoai"?"selected":""}>Không sống trong hộ – ghi tay</option><option value="_khong" ${cur==="_khong"?"selected":""}>Không rõ, không có (ghi lý do ở Ghi chú)</option>`;
        if(cur&&!cur.startsWith("_")&&!opts.some(x=>x.id===cur))s.value="";s.dataset.ready="1";s.dataset.qh=qh;document.getElementById(k+"Out").hidden=s.value!=="_ngoai"}}
    if(isNuoi){const opts=M.filter(x=>ageOf(x)==null||ageOf(x)>=18);
      for(const i of [1,2]){const s=f["nuoi"+i+"Sel"],cur=s.dataset.ready?s.value:(p["nuoi"+i+"Id"]||(p["nuoi"+i+"Ten"]?"_ngoai":(i===1?(M.find(x=>x.quanHe==="Chủ hộ")||{}).id||"":"")));
        s.innerHTML=`<option value="">${i===1?"— Chọn —":"— Không có —"}</option>${opts.map(x=>`<option value="${x.id}" ${cur===x.id?"selected":""}>${esc(x.hoTen)} (${esc(x.quanHe)})</option>`).join("")}<option value="_ngoai" ${cur==="_ngoai"?"selected":""}>Không sống trong hộ – ghi tay</option>`;
        if(cur&&cur!=="_ngoai"&&!opts.some(x=>x.id===cur))s.value="";s.dataset.ready="1";document.getElementById("nuoi"+i+"Out").hidden=s.value!=="_ngoai"}}
    document.getElementById("gDang").hidden=!f.dangVien.checked;
    document.getElementById("fsQC").hidden=f.dangVien.checked;document.getElementById("gQC").hidden=!f.quanChung.checked;
    document.getElementById("gKT").hidden=!rmx(f,"btxh").includes("Người khuyết tật");
    document.getElementById("gBH").hidden=rx(f,"bhytCo")!=="Có";
    document.getElementById("gAN").hidden=!rx(f,"anTT");
    const ld=a!=null&&a>=15;document.getElementById("fsLN").hidden=!ld;document.getElementById("ldNote").hidden=ld;document.getElementById("gNoiLam").hidden=!ld;document.getElementById("gNhuCau").hidden=rx(f,"ngheNghiep")!=="Chưa có việc làm";
    const live=document.getElementById("live");
    if(a==null)live.textContent="Nhập ngày sinh để hệ thống tính tuổi, lớp học và các mốc cần nhắc.";
    else{let s=`${a} tuổi`;if(g&&g.label&&a<=20)s+=` · theo độ tuổi: ${g.label}${g.g>=1?" – "+g.cap:""}`;if(tmp.gioiTinh==="Nam"&&a>=17&&a<=25)s+=" · trong diện theo dõi NVQS";if(a>=60)s+=" · người cao tuổi";if(f.dangVien.checked)s+=" · đảng viên";if(isCha){for(const [k,lb] of [["bo","bố"],["me","mẹ"]]){const v=f[k+"Sel"].value;if(v==="_khong")continue;const ns0=0,ns=v==="_ngoai"?f[k+"Ns"].value:(v?(P.find(x=>x.id===v)||{}).ngaySinh:"");const ab=ageAt(ns,f.ngaySinh.value);if(ab!=null)s+=` · ${lb} sinh ${qh==="Cháu"?"cháu":"con"} lúc ${ab} tuổi`+((k==="me"&&ab<18)||(k==="bo"&&ab<20)?" (nghi tảo hôn)":"")}}if(isPoor(f.maHo.value))s+=" · thuộc "+hoInfo(f.maHo.value).phanLoai.toLowerCase();live.textContent=s}
  };
  f._prevTT=p.tinhTrang&&p.tinhTrang!=="Đã mất"?p.tinhTrang:"Thường trú";
  f.addEventListener("change",e=>{const s=f.querySelector('[name="tinhTrang"]'),k=f.querySelector('[name="tinhTrang__k"]');
},true);
  setTab(f,"co");
  f.addEventListener("input",f._update);f.addEventListener("change",f._update);f._update();
  if(tab){const b=f.closest(".drawer").querySelector(`.dtabs [data-k="${tab}"]`);if(b&&!b.hidden)setTab(f,tab)}
  pfLock(f,!isNew);
  setTimeout(()=>{if(isNew)f.hoTen.focus();else{const b=document.getElementById("pback");if(b)b.focus({preventScroll:true})}},50);
}
// Khóa, mở khóa trang thông tin cá nhân. Khối ảnh không khóa cả khối để vẫn bấm xem ảnh lớn được; các nút đổi ảnh bị ẩn và chặn ở imgPick, imgAct
function pfLock(f,on){f._lock=on;f.classList.toggle("locked",on);f.querySelectorAll("fieldset").forEach(x=>{if(x.dataset.tab!=="anh")x.disabled=on});
  document.getElementById("pacts").innerHTML=on?`<button type="button" class="btn primary" data-act="pedit">Sửa thông tin</button>`:`${f._new?"":`<button type="button" class="btn" data-act="pcancel">Hủy sửa</button>`}<button type="button" class="btn primary" data-act="save">Lưu</button>`;
  f._snap=pfSnap(f)}
const pfSnap=f=>JSON.stringify([...f.querySelectorAll("input[name],select[name],textarea[name],#lopSel")].map(x=>x.type==="checkbox"||x.type==="radio"?x.checked:x.value));
const pfDirty=f=>!f._lock&&(Object.keys(f._img).length>0||pfSnap(f)!==f._snap);
const pfTab=f=>{const b=f.closest(".drawer").querySelector('.dtabs [aria-selected="true"]');return b?b.dataset.k:"co"};
// Hỏi trước khi bỏ thay đổi chưa lưu; trả về true nếu được rời đi
async function pfLeave(f){if(f._imgP)await f._imgP;if(!pfDirty(f))return true;return !!(await ask("Bỏ các thay đổi chưa lưu?",f._new?"Thông tin vừa nhập cho người mới sẽ không được lưu.":"Các thông tin vừa sửa sẽ không được lưu.",[{t:"Tiếp tục sửa",v:0},{t:"Bỏ thay đổi",v:1,cls:"primary"}]))}
async function pfBack(){const f=document.getElementById("pf");if(!f){closeLayer();return}if(await pfLeave(f)&&f.isConnected)closeLayer()}
function setTab(f,k){f.closest(".drawer").classList.toggle("tabco",k==="co");f.closest(".drawer").querySelectorAll(".dtabs button").forEach(b=>b.setAttribute("aria-selected",b.dataset.k===k));f.querySelectorAll("[data-tab]").forEach(el=>el.classList.toggle("offtab",el.dataset.tab!==k))}
const v_=(f,n)=>String(f[n]&&f[n].value||"").trim();
function readForm(){
  const f=document.getElementById("pf"),p=f._p,v=n=>(f[n]&&f[n].value!=null?String(f[n].value).trim():"");
  const o=parseNS(v("ngaySinh")),g=(f.querySelector('[name=gioiTinh]:checked')||{}).value||"";
  const err=[];if(!v("hoTen"))err.push("họ và tên");if(!o)err.push("ngày sinh (dd/mm/yyyy hoặc năm sinh)");if(!g)err.push("giới tính");
  if(!rx(f,"danToc"))err.push("dân tộc");if(!rx(f,"tonGiao"))err.push("tôn giáo");
  if(rx(f,"tinhTrang")==="Đã chuyển đi"){const d=parseNS(v("ngayDi"));if(!v("ngayDi"))err.push("ngày chuyển đi (bắt buộc khi đã chuyển đi)");else if(d&&!d.full)err.push("ngày chuyển đi ghi đủ ngày, tháng, năm (dd/mm/yyyy)");else if(d&&toDate(v("ngayDi"))>TODAY)err.push("ngày chuyển đi không được ở tương lai")}const sdd=v("soDinhDanh").replace(/\s/g,"");if(sdd&&!/^\d{12}$/.test(sdd))err.push("số định danh phải đủ 12 chữ số");
  const dt=normPhone(v("dienThoai"));if(v("dienThoai")&&!dt)err.push("số điện thoại chưa đúng (10 chữ số, bắt đầu bằng 0)");
  const qh=rx(f,"quanHe");if(!qh)err.push("quan hệ với chủ hộ");
  if(qh==="Con"||qh==="Cháu")for(const [k,l] of [["bo","bố"],["me","mẹ"]]){const s=f[k+"Sel"].value;if(!s)err.push(l);else if(s==="_ngoai"&&!v(k+"Ten"))err.push("họ tên "+l)}
  if(qh==="Con nuôi"){const s=f.nuoi1Sel.value;if(!s||(s==="_ngoai"&&!v("nuoi1Ten")))err.push("người nhận nuôi")}
  if(o&&ageOf({ngaySinh:fmtNS(o)})<0)err.push("ngày sinh không được ở tương lai");
  for(const [n,l] of [["boNs","ngày sinh bố"],["meNs","ngày sinh mẹ"],["ngayMat","ngày mất"],["ngayDen","ngày chuyển đến"],["ngayDi","ngày đi"],["ngayVaoDang","ngày vào Đảng"],["ngayChinhThuc","ngày chính thức"],["ngayHocNhanThuc","ngày học lớp nhận thức"],["bhytHan","hạn thẻ BHYT"],["anXong","ngày chấp hành xong"]])if(v(n)&&!parseNS(v(n)))err.push(l+" (dd/mm/yyyy)");
  if(err.length){document.getElementById("perr").textContent="Cần nhập, sửa: "+err.join(", ")+".";setTab(f,err.some(e=>e.includes("Đảng")||e.includes("nhận thức"))?"dang":err.some(e=>e.includes("BHYT"))?"bh":err.some(e=>e.includes("chấp hành"))?"an":"co");return null}
  const lop=document.getElementById("lopSel").value,hocShown=!document.getElementById("fsHoc").hidden,nvShown=!document.getElementById("fsNV").hidden,dv=f.dangVien.checked;
  return {...p,hoTen:v("hoTen").replace(/\s+/g," "),tenKhac:v("tenKhac").replace(/\s+/g," "),ngaySinh:fmtNS(o),gioiTinh:g,danToc:rx(f,"danToc"),soDinhDanh:v("soDinhDanh").replace(/\s/g,""),dienThoai:normPhone(v("dienThoai")),sdtChinhChu:!!normPhone(v("dienThoai"))&&f.sdtChinhChu.checked,dinhDanh2:f.dinhDanh2.checked,
    maHo:p.maHo||nextHo(),quanHe:rx(f,"quanHe"),diHoc:hocShown?rx(f,"diHoc"):(p.diHoc||""),lopThucTe:hocShown&&lop&&rx(f,"diHoc")==="Đang đi học"?+lop:"",namHocGhi:hocShown&&lop&&rx(f,"diHoc")==="Đang đi học"?SY:"",
    hocVan:rx(f,"hocVan"),daoTao:rx(f,"daoTao"),ngheNghiep:(ageOf({ngaySinh:fmtNS(o)})??99)>=15?rx(f,"ngheNghiep"):"",nvqs:nvShown?rx(f,"nvqs"):(p.nvqs||""),tinhTrang:rx(f,"tinhTrang"),ngayMat:rx(f,"tinhTrang")==="Đã mất"?v("ngayMat"):"",ngayDen:v("ngayDen"),noiDen:v("noiDen"),ngayDi:["Tạm vắng","Đã chuyển đi"].includes(rx(f,"tinhTrang"))?v("ngayDi"):"",noiDi:["Tạm vắng","Đã chuyển đi"].includes(rx(f,"tinhTrang"))?v("noiDi"):"",ghiChu:v("ghiChu"),
    dangVien:dv,ngayVaoDang:dv?v("ngayVaoDang"):"",ngayChinhThuc:dv?v("ngayChinhThuc"):"",soTheDang:dv?v("soTheDang"):"",chiBo:dv?v("chiBo"):"",ttDang:dv?((v("ngayChinhThuc")&&["Dự bị",""].includes(rx(f,"ttDang")))?"Chính thức":rx(f,"ttDang")):"",
    quanChung:!dv&&f.quanChung.checked,ngayHocNhanThuc:!dv&&f.quanChung.checked?v("ngayHocNhanThuc"):"",doanTheGT:!dv&&f.quanChung.checked?rx(f,"doanTheGT"):"",
    doanThe:rmx(f,"doanThe"),chucVu:rmx(f,"chucVu"),chucSac:rmx(f,"chucSac"),tonGiao:rx(f,"tonGiao"),ncc:rx(f,"ncc"),nccTyLe:v("nccTyLe"),nccTroCap:rx(f,"nccTroCap"),btxh:rmx(f,"btxh"),
    ktDang:rmx(f,"btxh").includes("Người khuyết tật")?rx(f,"ktDang"):"",ktMuc:rmx(f,"btxh").includes("Người khuyết tật")?rx(f,"ktMuc"):"",
    bhytCo:rx(f,"bhytCo"),bhytMa:v("bhytMa"),bhytHan:v("bhytHan"),bhytDT:rx(f,"bhytDT"),bhytNoi:v("bhytNoi"),
    ...(()=>{const qh=rx(f,"quanHe"),o={boId:"",boTen:"",boNs:"",boKhong:false,meId:"",meTen:"",meNs:"",meKhong:false,nuoi1Id:"",nuoi1Ten:"",nuoi2Id:"",nuoi2Ten:""};
      if(qh==="Con"||qh==="Cháu")for(const k of ["bo","me"]){const s=f[k+"Sel"].value;if(s==="_khong")o[k+"Khong"]=true;else if(s==="_ngoai"){o[k+"Ten"]=v_(f,k+"Ten");const n=parseNS(v_(f,k+"Ns"));o[k+"Ns"]=n?fmtNS(n):v_(f,k+"Ns")}else o[k+"Id"]=s}
      if(qh==="Con nuôi")for(const i of [1,2]){const s=f["nuoi"+i+"Sel"].value;if(s==="_ngoai")o["nuoi"+i+"Ten"]=v_(f,"nuoi"+i+"Ten");else o["nuoi"+i+"Id"]=s}
      return o})(),
    anTT:rx(f,"anTT"),anTD:rx(f,"anTT")?v("anTD"):"",anHP:rx(f,"anTT")?v("anHP"):"",anQD:rx(f,"anTT")?v("anQD"):"",anXong:rx(f,"anTT")?v("anXong"):"",viecLam:"",coNghe:"",tenNghe:"",noiLam:rx(f,"noiLam"),nhuCau:rx(f,"ngheNghiep")==="Chưa có việc làm"?v("nhuCau"):"",lopNghe:readLn(f),daoTaoNghe:"",capNhat:todayStr};
}

/* ---------- Hồ sơ hộ ---------- */
function ngRows(L){return L.length?L.map((x,i)=>`<div class="rowed ng2" data-ngr="${i}">${fld("Năm",inp("ng_nam_"+i,x.nam,String(CY)))}${fld("Thuộc diện",`<select name="ng_dien_${i}">${DIENNGHEO.map(d=>`<option ${d===x.dien?"selected":""}>${d}</option>`).join("")}</select>`)}<button type="button" class="btn sm danger" data-act="ngdel" data-i="${i}">Xóa dòng</button></div>`).join(""):`<div class="muted small">Chưa có năm nào thuộc diện hộ nghèo, cận nghèo.</div>`}
function readNg(f){const m=new Map();for(const r of f.querySelectorAll("[data-ngr]")){const i=r.dataset.ngr,y=(f["ng_nam_"+i].value||"").trim(),d=f["ng_dien_"+i].value;if(/^\d{4}$/.test(y)&&DIENNGHEO.includes(d))m.set(y,d)}return [...m.entries()].sort((a,b)=>a[0]-b[0]).map(([nam,dien])=>({nam,dien}))}
function ngNowText(L){const f=document.getElementById("hf"),p=plOf({ngheoLS:L,phanLoai:f?hoInfo(f._ho).phanLoai:""}),R=ngRefY({ngheoLS:L});return `Phân loại năm ${CY}${R<CY?` (tạm theo danh sách năm ${R}, chưa cập nhật năm ${CY})`:""}: <b>${esc(p||"Chưa rà soát")}</b>${p==="Hộ mới thoát nghèo"?` (năm ${R-1}: ${esc((L.find(x=>+x.nam===R-1)||{}).dien||"")})`:""}`}
function sxRows(L){return L.map((x,i)=>`<div class="rowed sx2" data-sxr="${i}">${fld("Cấp công nhận",selX("sx_cap_"+i,CAPSX,x.cap,"— Chọn —"))}${fld("Giai đoạn",inp("sx_gd_"+i,x.giaiDoan,"VD: 2026 - 2030"))}<button type="button" class="btn sm danger" data-act="sxdel" data-i="${i}">Xóa dòng</button></div>`).join("")||`<div class="muted small">Chưa có danh hiệu nào.</div>`}
function readSx(f){return [...f.querySelectorAll("[data-sxr]")].map(r=>{const i=r.dataset.sxr,g=(f[`sx_gd_${i}`].value||"").trim();return{cap:rx(f,"sx_cap_"+i),giaiDoan:normGD(g)||g}}).filter(x=>x.cap)}
function htRows(L){return L.map((x,i)=>`<div class="rowed ht" data-htr="${i}">${fld("Năm",inp("ht_nam_"+i,x.nam,String(CY)))}${fld("Chương trình, hình thức",selX("ht_ct_"+i,HOTRO,x.chuongTrinh,"— Chọn —"))}${fld("Nội dung hỗ trợ",inp("ht_nd_"+i,x.noiDung,"VD: 40 triệu xây nhà; 02 con bò"))}${fld("Giá trị (đồng)",inp("ht_gt_"+i,x.giaTri,"VD: 40000000"))}<button type="button" class="btn sm danger" data-act="htdel" data-i="${i}">Xóa dòng</button></div>`).join("")||`<div class="muted small">Chưa có lần hỗ trợ nào.</div>`}
function readHt(f){return [...f.querySelectorAll("[data-htr]")].map(r=>{const i=r.dataset.htr;return{nam:(f[`ht_nam_${i}`].value||"").trim(),chuongTrinh:rx(f,"ht_ct_"+i),noiDung:(f[`ht_nd_${i}`].value||"").trim(),giaTri:(f[`ht_gt_${i}`].value||"").replace(/[^\d]/g,"")}}).filter(x=>x.chuongTrinh||x.noiDung)}
// Các năm để tích gia đình văn hóa: 5 năm gần nhất, thêm năm cũ hơn đã ghi. Trường gdvh dùng chung với Sổ tay trưởng thôn số: mảng các năm
const gdvhNams=h=>[...new Set([...arr(h.gdvh).map(String),...[4,3,2,1,0].map(i=>String(CY-i))])].sort();
function openHousehold(ho){
  const h={...hoInfo(ho)};
  document.getElementById("layer").innerHTML=`<div class="overlay" data-act="bg"><div class="drawer" role="dialog" aria-modal="true" aria-labelledby="htitle">
  <div class="drawer-h"><h3 id="htitle">Hồ sơ hộ số ${esc(ho)} – ${esc(hoName(ho))}</h3><button class="btn" data-act="close">Hủy</button><button class="btn primary" data-act="saveho">Lưu</button></div>
  <form class="drawer-b" id="hf" autocomplete="off" onsubmit="return false">
   <fieldset><legend>Hộ nghèo, cận nghèo theo năm</legend>
    <div class="plnow" id="plNow"></div>
    <p class="hint">Mỗi năm thuộc diện thêm 01 dòng (bấm “+ Thêm năm”). Năm nay không có dòng nhưng năm ngoái có thì tự tính là <b>hộ mới thoát nghèo</b>; sau 01 năm nữa không có dòng mới thì không còn là hộ mới thoát nghèo.</p>
    <div id="ngBox"></div><button type="button" class="btn sm" data-act="ngadd" style="margin:6px 0 10px">+ Thêm năm</button>
    <div class="f"><span>Nguyên nhân nghèo, cận nghèo</span>${multiX("nguyenNhan",NGNGHEO,h.nguyenNhan)}</div>
    <div class="f"><span>Chỉ số thiếu hụt dịch vụ xã hội cơ bản</span>${multiX("thieuHut",THIEUHUT,h.thieuHut)}</div></fieldset>
   <fieldset><legend>Điều kiện sống</legend><div class="fg">${fld("Loại nhà ở",selX("loaiNha",LOAINHA,h.loaiNha,"— Chọn —"))}${fld("Điện thoại liên hệ (của chủ hộ)",`<input type="text" readonly class="ro" tabindex="-1" value="${esc(hoPhone(ho)||"Chưa có – nhập ở biểu mẫu chủ hộ")}">`)}
    ${fld("Nước sinh hoạt hợp vệ sinh",selX("nuocSach",COKHONG,h.nuocSach,"— Chọn —"))}${fld("Nhà tiêu hợp vệ sinh",selX("nhaTieu",COKHONG,h.nhaTieu,"— Chọn —"))}${fld("Có điện lưới",selX("coDien",COKHONG,h.coDien,"— Chọn —"))}</div></fieldset>
   <fieldset><legend>Internet, mạng di động</legend>
    <div class="f"><span>Internet gia đình đang sử dụng</span>${multiX("internet",INTERNET,h.internet)}</div>
    <div class="f"><span>Mạng di động gia đình đang sử dụng</span>${multiX("diDong",DIDONG,h.diDong)}</div>
    <div class="fg">${fld("Chất lượng sóng Internet",selX("songNet",SONG,h.songNet,"— Chọn —"))}${fld("Chất lượng sóng di động",selX("songDD",SONG,h.songDD,"— Chọn —"))}</div></fieldset>
   <fieldset><legend>Gia đình văn hóa</legend><div class="f"><span>Tích vào những năm hộ được công nhận</span>${multiX("gdvh",gdvhNams(h),arr(h.gdvh).map(String))}</div></fieldset>
   <fieldset><legend>Hộ sản xuất, kinh doanh giỏi</legend><div id="sxBox"></div><button type="button" class="btn sm" data-act="sxadd" style="margin-top:8px">Thêm danh hiệu</button></fieldset>
   <fieldset><legend>Được hỗ trợ (nhà ở, chương trình mục tiêu quốc gia…)</legend><div id="htBox"></div><button type="button" class="btn sm" data-act="htadd" style="margin-top:8px">Thêm lần được hỗ trợ</button></fieldset>
   <fieldset><legend>Ghi chú</legend><label class="f" style="clear:both"><textarea name="ghiChuHo">${esc(h.ghiChu||"")}</textarea></label></fieldset>
  </form></div></div>`;
  const f=document.getElementById("hf");f._ho=ho;document.getElementById("sxBox").innerHTML=sxRows(h.sxkd||[]);{const hb=document.getElementById("ngBox");if(hb){migrateNg(h);hb.innerHTML=ngRows(ngLS(h).slice().sort((a,b)=>a.nam-b.nam));document.getElementById("plNow").innerHTML=ngNowText(ngLS(h))}}document.getElementById("htBox").innerHTML=htRows(h.hoTro||[]);
}
// Lưu hồ sơ hộ: giữ các trường không có trên biểu mẫu này, do phần mềm Sổ tay trưởng thôn số ghi
// (dienTich, xuLyRac, chiSo12, datRuong, datNuong, datRung, trau, bo, ngua, de, lon, giaCam, cho).
// Riêng dấu demo phải bỏ: hộ thử đã sửa thành hộ thật mà còn dấu này thì nút Xóa hộ thử sẽ xóa cả hộ.
function mergeHo(cu,moi){const {demo,...giu}=cu||{};return{...giu,...moi}}
function readHo(){const f=document.getElementById("hf");const cu=hoInfo(f._ho),ngL=readNg(f),plv=plOf({ngheoLS:ngL,phanLoai:cu.phanLoai}),truoc=ngL.find(x=>+x.nam===ngRefY({ngheoLS:ngL})-1);return{ngheoLS:ngL,phanLoai:plv,thoatTu:plv==="Hộ mới thoát nghèo"&&truoc?truoc.dien:"",namRaSoat:ngL.length?ngL[ngL.length-1].nam:ngLS(cu).length?"":cu.namRaSoat||"",nguyenNhan:rmx(f,"nguyenNhan"),thieuHut:rmx(f,"thieuHut"),loaiNha:rx(f,"loaiNha"),nuocSach:rx(f,"nuocSach"),nhaTieu:rx(f,"nhaTieu"),coDien:rx(f,"coDien"),internet:(L=>L.includes("Không sử dụng")&&L.length>1?L.filter(x=>x!=="Không sử dụng"):L)(rmx(f,"internet")),diDong:(L=>L.includes("Không sử dụng")&&L.length>1?L.filter(x=>x!=="Không sử dụng"):L)(rmx(f,"diDong")),songNet:rx(f,"songNet"),songDD:rx(f,"songDD"),gdvh:rmx(f,"gdvh"),sxkd:readSx(f),hoTro:readHt(f),ghiChu:f.ghiChuHo.value.trim()}}

function closeLayer(){document.getElementById("layer").innerHTML=""}
function ask(title,msg,btns){return new Promise(res=>{
  const L=document.createElement("div");L.className="dlgwrap";
  L.innerHTML=`<div class="dlg" role="alertdialog" aria-modal="true"><h3>${esc(title)}</h3><div class="small">${msg}</div><div class="acts">${btns.map((b,i)=>`<button class="btn ${b.cls||""}" data-i="${i}">${esc(b.t)}</button>`).join("")}</div></div>`;
  L.addEventListener("click",e=>{e.stopPropagation();const b=e.target.closest("[data-i]");if(b){L.remove();res(btns[+b.dataset.i].v)}else if(e.target===L){L.remove();res(null)}});
  document.body.appendChild(L);L.querySelector(".btn:last-child").focus();
})}
let tt;function toast(m){let t=document.querySelector(".toast");if(!t){t=document.createElement("div");t.className="toast";t.setAttribute("role","status");document.body.appendChild(t)}t.textContent=m;clearTimeout(tt);tt=setTimeout(()=>t.remove(),2800)}

function askText(title,msg,ph,val,hintFn){return new Promise(res=>{
  const L=document.createElement("div");L.className="dlgwrap";
  L.innerHTML=`<div class="dlg" role="dialog" aria-modal="true"><h3>${esc(title)}</h3><div class="small">${msg}</div><input type="text" id="askIn" value="${esc(val||"")}" placeholder="${esc(ph||"")}" style="width:100%;margin-top:12px;padding:9px 10px;border-radius:8px;border:1px solid var(--line);background:var(--surface2)"><div class="small muted" id="askHint" style="margin-top:6px"></div><div class="acts"><button class="btn" data-i="0">Hủy</button><button class="btn primary" data-i="1">Lưu</button></div></div>`;
  const inp=L.querySelector("#askIn"),hint=L.querySelector("#askHint"),upd=()=>{hint.textContent=hintFn?hintFn(inp.value):""};
  inp.addEventListener("input",upd);upd();
  const done=v=>{L.remove();res(v)};
  L.addEventListener("click",e=>{e.stopPropagation();const b=e.target.closest("[data-i]");if(b)done(b.dataset.i==="1"&&inp.value.trim()?inp.value.trim():null);else if(e.target===L)done(null)});
  inp.addEventListener("keydown",e=>{if(e.key==="Enter")done(inp.value.trim()||null)});
  document.body.appendChild(L);inp.focus();
})}
async function ensureThon(){if(S.thon)return true;const t=await askText("Nhập tên thôn trước","Tên thôn dùng để tạo mã hộ riêng của thôn, tránh trùng mã khi xã tổng hợp các thôn.","VD: Choản Thèn","",v=>{const c=thonCode(v);return c?`Mã hộ sẽ có dạng ${c}_001`:""});if(!t)return false;S.thon=t;persistSettings();return true}
