/* ---------- Trang chuyên đề, theo dõi ---------- */
function sectRows(g){const R=sectRows0(g);if(!NVM||!NV_MONTH.includes(g))return R;return R.map(s=>({...s,items:s.items.filter(i=>!i.p||nvMatch(i.p,g))})).filter(s=>s.items.length)}
function sectRows0(g){
  const bi=byId(),A=grpAlerts(g),groups=new Map(),C=cfg();
  for(const a of A){const k=a.lv+"|"+a.t;if(!groups.has(k))groups.set(k,{lv:a.lv,t:a.t,items:[]});groups.get(k).items.push({a,p:a.pid?bi[a.pid]:null})}
  const LV={red:0,amber:1,blue:2},key=t=>{const m=t.match(/(?:lớp|tròn|đủ) (\d+)/);return t.includes("mẫu giáo")?0:m?+m[1]:999};
  const out=[...groups.values()].sort((a,b)=>LV[a.lv]-LV[b.lv]||key(a.t)-key(b.t));
  const act=P.filter(isActive);
  const extra=(t,list)=>{if(list.length)out.push({lv:"gray",t,items:list.map(p=>({a:{d:"",t},p}))})};
  const extraHo=(t,list)=>{if(list.length)out.push({lv:"gray",t,items:list.map(([ho,d])=>({a:{ho,d,t},p:null}))})};
  const hosAct=[...new Set(act.map(p=>p.maHo))].sort((a,b)=>a.localeCompare(b,"vi",{numeric:true}));
  if(g==="nvqs")extra("Danh sách nam trong diện theo dõi (17 – 27 tuổi)",act.filter(p=>p.gioiTinh==="Nam"&&yearAge(p)>=17&&yearAge(p)<=27).sort((a,b)=>yearAge(a)-yearAge(b)));
  if(g==="cutru"){const B=bienDong(CY);extra(`Sinh trong năm ${CY}`,B.sinh);extra(`Chết trong năm ${CY}`,B.chet);extra(`Chuyển đến trong năm ${CY}`,B.den);extra(`Chuyển đi trong năm ${CY}`,B.di);
    extra("Đang tạm trú",act.filter(p=>p.tinhTrang==="Tạm trú"));extra("Đã chuyển đi (tất cả)",P.filter(p=>p.tinhTrang==="Đã chuyển đi"));extra("Đã mất (tất cả)",P.filter(p=>p.tinhTrang==="Đã mất"));extra("Hồ sơ lưu trữ (nhập nhầm, trùng)",P.filter(isArch))}
  if(g==="hoc")extra("Thanh niên 18 – 20 tuổi đã nghỉ học",act.filter(p=>{const a=ageOf(p);return a>=18&&a<=20&&p.diHoc==="Đã nghỉ học"}));
  if(g==="dang"){extra("Danh sách đảng viên",act.filter(p=>p.dangVien).sort((a,b)=>((dangInfo(a)||{}).vao||0)-((dangInfo(b)||{}).vao||0)));
    extra(`Đảng viên từ ${C.tuoiMienSH} tuổi – xem xét miễn sinh hoạt nếu sức khỏe yếu`,act.filter(p=>p.dangVien&&ageOf(p)>=+C.tuoiMienSH&&p.ttDang!=="Miễn sinh hoạt"));}
  if(g==="sxkd"){const gds=[...new Set(Object.values(HH).flatMap(h=>(h.sxkd||[]).map(x=>normGD(x.giaiDoan)).filter(Boolean)))].sort((a,b)=>gdStart(b)-gdStart(a)).slice(0,3);
    for(const gd of gds)for(const cap of [...CAPSX].reverse()){const L=[];for(const ho of Object.keys(HH).sort((a,b)=>a.localeCompare(b,"vi",{numeric:true})))for(const x of (HH[ho].sxkd||[]))if(x.giaiDoan===gd&&(cap==="Khác"?!["Cấp xã","Cấp tỉnh","Cấp Trung ương"].includes(x.cap):x.cap===cap))L.push([ho,`${x.cap}, giai đoạn ${gd}`]);extraHo(`Hộ SXKD giỏi ${cap==="Khác"?"cấp khác":cap.replace("Cấp","cấp")} – giai đoạn ${gd}`,L)}}
  if(g==="cs"){
    extraHo("Hộ chưa có nước sinh hoạt hợp vệ sinh",hosAct.filter(h=>hoInfo(h).nuocSach==="Không").map(h=>[h,""]));
    extraHo("Hộ chưa có nhà tiêu hợp vệ sinh",hosAct.filter(h=>hoInfo(h).nhaTieu==="Không").map(h=>[h,""]));
    extra("Người có công với cách mạng",act.filter(p=>p.ncc));extra("Người khuyết tật",act.filter(p=>arr(p.btxh).includes("Người khuyết tật")));
    extra("Trẻ mồ côi",act.filter(p=>arr(p.btxh).includes("Trẻ mồ côi")));extra("Người có chức sắc, uy tín",act.filter(p=>arr(p.chucSac).length));
    const ys=[...new Set(Object.values(HH).flatMap(h=>(h.hoTro||[]).map(x=>+x.nam).filter(Boolean)))].sort((a,b)=>b-a).slice(0,3);
    for(const y of ys){const L=[];for(const ho of Object.keys(HH).sort((a,b)=>a.localeCompare(b,"vi",{numeric:true})))for(const x of (HH[ho].hoTro||[]))if(+x.nam===y)L.push([ho,[x.chuongTrinh,x.noiDung,x.giaTri?fmtMoney(x.giaTri):""].filter(Boolean).join(" · ")]);extraHo(`Hộ được hỗ trợ năm ${y}`,L)}}
  if(g==="ngheo"||g==="canngheo"){const NY_=NGY(),loai=g==="ngheo"?"Hộ nghèo":"Hộ cận nghèo",H=hosAct.filter(h=>hoInfo(h).phanLoai===loai),I=h=>hoInfo(h);
    extraHo(`Danh sách ${loai.toLowerCase()} năm ${NY_}`,H.map(h=>[h,["Lịch sử: "+ngHist(I(h)),arr(I(h).nguyenNhan).length?"Nguyên nhân: "+arr(I(h).nguyenNhan).join(", "):"",arr(I(h).thieuHut).length?"Thiếu hụt: "+arr(I(h).thieuHut).join(", "):""].filter(Boolean).join(" · ")]));
    const NN=[...new Set(H.flatMap(h=>arr(I(h).nguyenNhan)))];for(const n of NN)extraHo(`${loai} do ${n.toLowerCase()}`,H.filter(h=>arr(I(h).nguyenNhan).includes(n)).map(h=>[h,""]));
    extraHo(`${loai} chưa ghi nguyên nhân`,H.filter(h=>!arr(I(h).nguyenNhan).length).map(h=>[h,""]));
    const TH=[...new Set(H.flatMap(h=>arr(I(h).thieuHut)))];for(const n of TH)extraHo(`${loai} thiếu hụt ${n.toLowerCase()}`,H.filter(h=>arr(I(h).thieuHut).includes(n)).map(h=>[h,""]));
    extraHo(`${loai} ở nhà tạm, dột nát`,H.filter(h=>I(h).loaiNha==="Nhà tạm, dột nát").map(h=>[h,I(h).loaiNha]));
    extraHo(`${loai} đã được hỗ trợ`,H.filter(h=>(I(h).hoTro||[]).length).map(h=>[h,(I(h).hoTro||[]).map(x=>[x.nam,x.chuongTrinh].filter(Boolean).join(" ")).join("; ")]));
    extraHo(`${loai} từ 03 năm trở lên`,H.filter(h=>ngYears(I(h),loai)>=3).map(h=>[h,ngHist(I(h))]));
    extraHo(`${loai} mới (năm ${NY_-1} chưa thuộc diện này)`,H.filter(h=>!ngLS(I(h)).some(x=>+x.nam===NY_-1&&x.dien===loai)).map(h=>[h,ngHist(I(h))]));
    extraHo(`Tái ${g==="ngheo"?"nghèo":"cận nghèo"} (trước đây đã thoát, nay thuộc diện lại)`,H.filter(h=>{const L=ngLS(I(h));return !L.some(x=>+x.nam===NY_-1)&&L.some(x=>+x.nam<NY_-1)}).map(h=>[h,ngHist(I(h))]));
    extra(`Nhân khẩu thuộc ${loai.toLowerCase()}`,act.filter(p=>I(p.maHo).phanLoai===loai).sort((a,b)=>String(a.maHo).localeCompare(String(b.maHo),"vi",{numeric:true})))}
  if(g==="thoatngheo"){const NY_=NGY(),I=hoInfo,H=hosAct.filter(h=>I(h).phanLoai==="Hộ mới thoát nghèo");
    extraHo(`Hộ mới thoát nghèo năm ${NY_}`,H.map(h=>[h,`Năm ${NY_-1}: ${I(h).thoatTu||""} · Lịch sử: ${ngHist(I(h))}`]));
    extraHo("Thoát từ hộ nghèo",H.filter(h=>I(h).thoatTu==="Hộ nghèo").map(h=>[h,ngHist(I(h))]));
    extraHo("Thoát từ hộ cận nghèo",H.filter(h=>I(h).thoatTu==="Hộ cận nghèo").map(h=>[h,ngHist(I(h))]));
    extraHo("Hộ mới thoát nghèo đã được hỗ trợ",H.filter(h=>(I(h).hoTro||[]).length).map(h=>[h,(I(h).hoTro||[]).map(x=>[x.nam,x.chuongTrinh].filter(Boolean).join(" ")).join("; ")]));
    extraHo("Hộ đã thoát nghèo từ 02 năm trở lên (theo dõi, phòng tái nghèo)",hosAct.filter(h=>{const L=ngLS(I(h));return L.length&&!L.some(x=>+x.nam>=CY-1)}).map(h=>[h,ngHist(I(h))]));
    extra("Nhân khẩu thuộc hộ mới thoát nghèo",act.filter(p=>I(p.maHo).phanLoai==="Hộ mới thoát nghèo").sort((a,b)=>String(a.maHo).localeCompare(String(b.maHo),"vi",{numeric:true})))}
  if(g==="bhyt")extra("Chưa nhập thông tin BHYT",act.filter(p=>!p.bhytCo));
  if(g==="an"){for(const t of ANNINH.filter(x=>x!=="Khác"))extra(t,act.filter(p=>p.anTT===t));extra("Khác",act.filter(p=>p.anTT&&!ANNINH.includes(p.anTT)||p.anTT==="Khác"))}
  if(g==="net"){const I=h=>hoInfo(h),hasNet=h=>arr(I(h).internet).some(x=>x!=="Không sử dụng");
    extraHo("Hộ chưa nhập thông tin Internet, mạng di động",hosAct.filter(h=>!arr(I(h).internet).length&&!arr(I(h).diDong).length).map(h=>[h,""]));
    extraHo("Hộ không sử dụng Internet",hosAct.filter(h=>arr(I(h).internet).includes("Không sử dụng")).map(h=>[h,I(h).songNet?"Sóng Internet: "+I(h).songNet:""]));
    extraHo("Hộ có sóng di động yếu hoặc không có sóng",hosAct.filter(h=>SONG_YEU.includes(I(h).songDD)).map(h=>[h,`Sóng di động: ${I(h).songDD}; nhà mạng: ${arr(I(h).diDong).join(", ")||"—"}`]));
    extraHo("Hộ có sóng Internet yếu hoặc không có sóng",hosAct.filter(h=>SONG_YEU.includes(I(h).songNet)).map(h=>[h,`Sóng Internet: ${I(h).songNet}; nhà mạng: ${arr(I(h).internet).join(", ")||"—"}`]))}
  if(g==="ld"){extra("Đi xuất khẩu lao động",act.filter(p=>p.noiLam==="Nước ngoài (xuất khẩu lao động)"));extra("Làm việc ngoài tỉnh",act.filter(p=>p.noiLam==="Ngoài tỉnh"));
    extra("Người đã qua đào tạo nghề (đã học lớp nghề)",act.filter(p=>daNghe(p)));extra("Người 15 – 60 tuổi chưa qua đào tạo nghề (chưa học lớp nghề)",act.filter(p=>{const a=ageOf(p);return a>=15&&a<=60&&!daNghe(p)}));}
  return out;
}
function kpiRow(list){return `<div class="kpis">${list.map(([v,l])=>`<div class="kpi"><b>${v}</b><span>${l}</span></div>`).join("")}</div>`}
function topKpi(g){
  const T=stats(),act=T.act,C=cfg(),cnt=k=>ALERTS.filter(a=>a.grp===g&&a.t.includes(k)).length;
  if(g==="tho"){const m={};for(const a of ALERTS.filter(x=>x.grp==="tho")){const n=(a.t.match(/tròn (\d+)/)||[])[1];m[n]=(m[n]||0)+1}return kpiRow(Object.entries(m).sort((a,b)=>a[0]-b[0]).map(([k,v])=>[v,`tròn ${k} tuổi`]))}
  if(g==="nvqs"){const n=act.filter(p=>p.gioiTinh==="Nam");return kpiRow([[n.filter(p=>yearAge(p)===17).length,`đủ 17 tuổi năm ${CY}`],[n.filter(p=>ageOf(p)>=18&&ageOf(p)<=25).length,"nam 18 – 25 tuổi"],[n.filter(p=>p.nvqs==="Đã đăng ký").length,"đã đăng ký"],[n.filter(p=>p.nvqs==="Đang tại ngũ").length,"đang tại ngũ"],[n.filter(p=>p.nvqs==="Tạm hoãn").length,"tạm hoãn"],[n.filter(p=>p.nvqs==="Miễn").length,"miễn"]])}
  if(g==="hoc")return kpiRow([[cnt("không đi học"),"trẻ 6–14 tuổi không đi học"],[cnt("THPT"),"nghỉ học tuổi THPT"],[cnt("mẫu giáo"),`vào mẫu giáo ${NY}`],[cnt("lớp 1"),`vào lớp 1 năm ${NY}`],[cnt("lớp 6"),`vào lớp 6 năm ${NY}`],[cnt("lớp 10"),`vào lớp 10 năm ${NY}`]]);
  if(g==="dang"){const d=T.dv;return kpiRow([[d.length,"đảng viên"],[d.filter(p=>p.ttDang==="Chính thức").length,"chính thức"],[d.filter(p=>p.ttDang==="Dự bị").length,"dự bị"],[d.filter(p=>p.ttDang==="Miễn sinh hoạt").length,"miễn sinh hoạt"],[d.filter(p=>p.gioiTinh==="Nữ").length,"đảng viên nữ"],[act.filter(p=>!p.dangVien&&p.quanChung).length,"quần chúng ưu tú"]])}
  if(g==="sxkd"){const ever=Object.values(HH).filter(h=>(h.sxkd||[]).length).length,prev=periodOf(CY-5),sp=c=>Object.values(HH).filter(h=>(h.sxkd||[]).some(x=>x.giaiDoan===prev&&x.cap===c)).length;return kpiRow([[CUR_GD,"giai đoạn hiện tại"],[T.sx("Cấp Trung ương"),"cấp Trung ương"],[T.sx("Cấp tỉnh"),"cấp tỉnh"],[T.sx("Cấp xã"),"cấp xã"],[sp("Cấp xã")+sp("Cấp tỉnh")+sp("Cấp Trung ương"),`hộ đạt giai đoạn ${prev}`],[ever,"hộ từng đạt danh hiệu"]])+sxQuick()}
  if(g==="cs")return kpiRow([[`${T.pl("Hộ nghèo")} <small>${T.pct(T.pl("Hộ nghèo"),T.hos.length)}</small>`,"hộ nghèo"],[`${T.pl("Hộ cận nghèo")} <small>${T.pct(T.pl("Hộ cận nghèo"),T.hos.length)}</small>`,"hộ cận nghèo"],[T.pl("Hộ mới thoát nghèo"),"hộ mới thoát nghèo"],[act.filter(p=>p.ncc).length,"người có công"],[act.filter(p=>arr(p.btxh).includes("Người khuyết tật")).length,"người khuyết tật"],[T.hos.filter(h=>hoInfo(h).loaiNha==="Nhà tạm, dột nát").length,"hộ ở nhà tạm"]]);
  if(g==="bhyt")return bhBtn()+kpiRow([[T.bhOk,"thẻ còn hạn"],[T.pct(T.bhOk,act.length),"tỷ lệ bao phủ"],[cnt("đã hết hạn"),"thẻ hết hạn"],[cnt(`trong ${C.bhytNgay} ngày`),`hết hạn trong ${C.bhytNgay} ngày`],[act.filter(p=>p.bhytCo==="Không").length,"chưa có thẻ"],[act.filter(p=>!p.bhytCo).length,"chưa nhập"]]);
  if(g==="an"){const c=k=>act.filter(p=>p.anTT===k).length;return kpiRow([[act.filter(p=>p.anTT).length,"người có thông tin"],[c(ANNINH[0]),"có tiền án"],[c(ANNINH[1]),"có tiền sự"],[AN_CONGDONG.reduce((s,k)=>s+c(k),0),"chấp hành tại cộng đồng"],[c(ANNINH[5]),"đang tái hòa nhập"],[c(ANNINH[2]),"đang chấp hành án tù"]])}
  if(g==="net"){const H=T.hos,I=h=>hoInfo(h),n=(f,v)=>H.filter(h=>arr(I(h)[f]).includes(v)).length,use=f=>H.filter(h=>arr(I(h)[f]).some(x=>x!=="Không sử dụng")).length,weak=f=>H.filter(h=>SONG_YEU.includes(I(h)[f])).length;
    return `<div id="netTop">${kpiRow([[T.pct(use("internet"),H.length),"hộ dùng Internet"],[n("internet","VNPT"),"hộ dùng VNPT"],[n("internet","Viettel"),"hộ dùng Viettel"],[n("internet","FPT"),"hộ dùng FPT"],[weak("songNet"),"hộ sóng Internet yếu, không có"],[n("internet","Không sử dụng"),"hộ không dùng Internet"]])}
     <div style="height:12px"></div>${kpiRow([[T.pct(use("diDong"),H.length),"hộ dùng di động"],[n("diDong","Viettel"),"hộ dùng Viettel"],[n("diDong","Vinaphone"),"hộ dùng Vinaphone"],[n("diDong","Mobifone"),"hộ dùng Mobifone"],[weak("songDD"),"hộ sóng di động yếu, không có"],[H.filter(h=>!arr(I(h).internet).length&&!arr(I(h).diDong).length).length,"hộ chưa nhập"]])}</div>`+netGrid()}
  if(g==="thoatngheo"){const NY_=NGY(),H=T.hos.filter(h=>hoInfo(h).phanLoai==="Hộ mới thoát nghèo"),M=act.filter(p=>H.includes(p.maHo)),truoc=T.hos.filter(h=>ngLS(hoInfo(h)).some(x=>+x.nam===NY_-1)).length;
    return ngBtn()+kpiRow([[H.length,`hộ mới thoát nghèo năm ${NY_}`],[H.filter(h=>hoInfo(h).thoatTu==="Hộ nghèo").length,"thoát từ hộ nghèo"],[H.filter(h=>hoInfo(h).thoatTu==="Hộ cận nghèo").length,"thoát từ hộ cận nghèo"],[T.pct(H.length,truoc),`tỷ lệ thoát (trên ${truoc} hộ nghèo, cận nghèo năm ${NY_-1})`],[M.length,"nhân khẩu"]])}
  if(g==="ngheo"||g==="canngheo"){const loai=g==="ngheo"?"Hộ nghèo":"Hộ cận nghèo",H=T.hos.filter(h=>hoInfo(h).phanLoai===loai),M=act.filter(p=>H.includes(p.maHo));
    return ngBtn()+kpiRow([[H.length,loai.toLowerCase()],[T.pct(H.length,T.hos.length),"tỷ lệ trên tổng số hộ"],[M.length,"nhân khẩu"],[M.filter(p=>{const a=ageOf(p);return a>=15&&a<=60}).length,"người 15 – 60 tuổi"],[M.filter(p=>ageOf(p)!=null&&ageOf(p)<16).length,"trẻ em dưới 16 tuổi"],[M.filter(p=>p.bhytCo!=="Có").length,"người chưa có thẻ BHYT"]])}
  if(g==="cutru"){const B=bienDong(CY);return kpiRow([[B.sinh.length,`sinh năm ${CY}`],[B.chet.length,`chết năm ${CY}`],[B.den.length,`chuyển đến năm ${CY}`],[B.di.length,`chuyển đi năm ${CY}`],[B.tv.length,"đang tạm vắng"],[B.tt.length,"đang tạm trú"]])}
  if(g==="ld"){const lf=T.lf;return kpiRow([[lf.length,"lực lượng lao động"],[lf.filter(p=>p.ngheNghiep!=="Chưa có việc làm").length,"có việc làm"],[lf.filter(p=>p.ngheNghiep==="Chưa có việc làm").length,"chưa có việc làm"],[T.pct(T.trained.length,lf.length),"lao động qua đào tạo"],[act.filter(p=>p.noiLam==="Nước ngoài (xuất khẩu lao động)").length,"xuất khẩu lao động"],[act.filter(p=>p.nhuCau).length,"có nhu cầu học nghề"]])}
  return "";
}
const SECSEL={};   // danh sách đang chọn của từng trang
const secKey=s=>s.lv+"|"+s.t;
function secGroup(s){if(s.lv==="red"||s.lv==="amber")return "Cần xử lý";if(s.lv==="blue")return "Nhắc việc";if(/^Hộ (cận )?nghèo (do |chưa ghi nguyên)/.test(s.t))return "Theo nguyên nhân";if(/^Hộ (cận )?nghèo thiếu hụt/.test(s.t))return "Theo thiếu hụt";return "Danh sách"}
function secNav(g,secs,cur){const G=new Map();secs.forEach((s,i)=>{const k=secGroup(s);if(!G.has(k))G.set(k,[]);G.get(k).push(i)});
  const O=["Cần xử lý","Nhắc việc","Danh sách","Theo nguyên nhân","Theo thiếu hụt"];
  return `<nav class="sgl" aria-label="Danh sách trong trang">${O.filter(k=>G.has(k)).map(k=>`<div class="sgt">${k}</div>${G.get(k).map(i=>`<button type="button" data-act="secsel" data-g="${g}" data-i="${i}" aria-current="${i===cur}"><span>${esc(secs[i].t)}</span><b class="pill ${secs[i].lv}">${secs[i].items.length}</b></button>`).join("")}`).join("")}</nav>`}
function vGroup(g){
  const mk=mgOf(g);if(mk)MSUB[mk]=g;
  const secs=sectRows(g), cfgS=SECT[g], mon=nvMonthSel(g), top=(mk?subBar(MG[mk],g,mon):mon?`<div class="nvbar">${mon}</div>`:"")+topKpi(g);
  if(!secs.length)return top+`<div class="card empty" style="margin-top:16px">Chưa có dữ liệu hoặc trường hợp nào cần theo dõi.</div>`;
  const lvName={red:"Vi phạm",amber:"Cần kiểm tra",blue:"Nhắc việc",gray:"Danh sách"};
  const cur=Math.max(0,secs.findIndex(s=>secKey(s)===SECSEL[g]));
  return top+`<div class="sg${secs.length>1?"":" one"}">${secs.length>1?secNav(g,secs,cur):""}<div class="sgr">`+[secs[cur]].map(s=>{const si=cur;
    const persons=s.items.filter(i=>i.p), hoOnly=s.items.filter(i=>!i.p);
    let tbl;
    if(persons.length){const col=cfgS.col||SECT.cs.col,noCT=g==="cutru"||persons.every(i=>(i.p.tinhTrang||"Thường trú")==="Thường trú");tbl=`<table><thead><tr><th class="num">TT</th><th>Họ và tên</th><th>Ngày sinh</th><th class="num">Tuổi</th><th>Giới tính</th><th class="c">Mã hộ</th><th>Quan hệ</th><th>${col[0]}</th>${noCT?"":"<th>Cư trú</th>"}</tr></thead><tbody>${persons.map((i,k)=>`<tr data-act="edit" data-id="${i.p.id}" class="${rowCls(i.p)}"><td class="num">${k+1}</td><td class="name">${nameHtml(i.p)}</td><td>${esc(i.p.ngaySinh)}</td><td class="num">${ageOf(i.p)??"?"}</td><td>${esc(i.p.gioiTinh||"?")}</td><td class="c">${esc(i.p.maHo)}</td><td>${esc(i.p.quanHe||"")}</td><td class="${col[2]||""}">${esc(col[1](i.a,i.p))}</td>${noCT?"":`<td>${esc(i.p.tinhTrang||"Thường trú")}</td>`}</tr>`).join("")}</tbody></table>`}
    else tbl=`<table><thead><tr><th class="num">TT</th><th class="c">Mã hộ</th><th>Chủ hộ</th><th class="num">Số người</th><th>Phân loại hộ</th><th>Chi tiết</th></tr></thead><tbody>${hoOnly.map((i,k)=>`<tr data-act="gotoho" data-ho="${esc(i.a.ho)}"><td class="num">${k+1}</td><td class="c">${esc(i.a.ho)}</td><td class="name">${esc(hoName(i.a.ho))}</td><td class="num">${P.filter(p=>p.maHo===i.a.ho&&isActive(p)).length}</td><td>${esc(hoInfo(i.a.ho).phanLoai||"")}</td><td class="wrap">${esc(i.a.d)}</td></tr>`).join("")}</tbody></table>`;
    return `<div class="sect"><div class="sect-h ${s.lv}"><span class="bar-l"></span><h3>${esc(s.t)}</h3><span class="pill ${s.lv==="gray"?"gray":s.lv}">${s.items.length}</span><span class="tag ${s.lv==="gray"?"":s.lv}">${lvName[s.lv]}</span><span class="grow"></span><span class="sacts"><button class="btn sm" data-act="prsect" data-g="${g}" data-i="${si}" title="In danh sách này">In</button><button class="btn sm" data-act="exsect" data-g="${g}" data-i="${si}" title="Xuất danh sách này ra Excel">Excel</button></span></div><div class="tw">${tbl}</div></div>`}).join("")+"</div></div>"
  +(g==="an"?`<p class="note"><b>Thông tin nhạy cảm:</b> chỉ ghi theo thông báo, văn bản của cơ quan có thẩm quyền (Công an, Tòa án, cơ quan thi hành án); không công khai, không gửi cho người không có trách nhiệm; thời hạn xóa án tích, hết thời hạn tiền sự do cơ quan chức năng xác định.</p>`:"")
  +`<p class="note">Cảnh báo dựa trên dữ liệu đã nhập và ngày ${todayStr}; dùng để trưởng thôn rà soát, không thay cho kết luận của cơ quan chức năng. Các mốc tuổi, thời hạn chỉnh ở mục Cài đặt.</p>`;
}

/* ---------- Nhập, xuất & Cài đặt ---------- */
function vData(){
  return `<div class="io">
  <div class="card"><h3>Xuất Excel, in sổ</h3><p class="small muted">Tải toàn bộ sổ (nhân khẩu, hồ sơ hộ, hộ SXKD giỏi, lớp học nghề) để lưu dự phòng hoặc gửi xã tổng hợp; in toàn bộ sổ thành phiếu từng hộ (mỗi hộ một trang). File mẫu trống dùng để nhập liệu trực tiếp trên Excel.</p>
   <div class="bar2"><button class="btn primary" data-act="export" ${P.length?"":"disabled"}>Tải toàn bộ sổ (Excel)</button><button class="btn" data-act="prall" ${P.length?"":"disabled"}>In toàn bộ sổ</button><button class="btn" data-act="template">Tải file mẫu trống</button></div></div>
  <div class="card"><h3>Nhập từ Excel</h3><p class="small muted">Dùng file theo mẫu (sheet nhân khẩu có cột “Họ và tên”, “Ngày sinh”; các sheet Hồ sơ hộ, Hộ SXKD giỏi, Lớp học nghề nếu có). Ngày ghi dd/mm/yyyy.</p>
   <label class="btn" style="display:inline-flex;align-items:center">Chọn file Excel<input type="file" id="imp" accept=".xlsx,.xls" style="display:none"></label></div>
  ${IMG.ok?imgCard():""}
  ${xlCard()}
  <div class="card"><h3>Nơi lưu dữ liệu, hộ thử</h3><p class="small muted">${store.mode==="db"?"Dữ liệu lưu riêng trên tài khoản Claude của người đang dùng. Người khác mở đường link này sẽ có sổ riêng, không thấy dữ liệu của anh.":window.snkDesktop?"Dữ liệu lưu trên máy này, tự sao lưu mỗi ngày. Vào menu Tệp để sao lưu ra USB, khôi phục hoặc mở thư mục dữ liệu.":"Dữ liệu chỉ lưu trong trình duyệt của máy này. Nên tải toàn bộ sổ ra Excel định kỳ để dự phòng."}</p>
   <button class="btn" data-act="demo">Tạo ${DEMO_HO} hộ thử</button> ${demoHos().length?`<button class="btn danger" data-act="demodel">Xóa ${demoHos().length} hộ thử</button>`:""}</div></div>`;
}
const CFGF=[["tuoiTroCap","Tuổi được hưởng trợ cấp xã hội người cao tuổi","Dùng cho cảnh báo “chưa ghi nhận hưởng trợ cấp”. Kiểm tra theo quy định hiện hành."],
 ["duBiThang","Thời gian dự bị (tháng)","Tính từ ngày vào Đảng."],["huyHieu","Các mốc năm tuổi Đảng xét tặng Huy hiệu","Cách nhau bằng dấu phẩy."],
 ["tuoiMienSH","Tuổi đảng viên đưa vào danh sách xem xét miễn sinh hoạt",""],["bhytNgay","Báo trước khi thẻ BHYT hết hạn (ngày)",""],
 ["mdDanToc","Dân tộc mặc định khi thêm người mới","VD: Mông. Để trống nếu thôn có nhiều dân tộc."],["mdTonGiao","Tôn giáo mặc định khi thêm người mới","VD: Không."],["mdChiBo","Tên chi bộ mặc định cho đảng viên","Để trống thì dùng “Chi bộ thôn <tên thôn>”."]];
// Thông tin tác giả: chỉ hiện ở trang Cài đặt (hộp hỏi về mã kích hoạt vẫn ghi số liên hệ, xem LIC_CONTACT)
function tgCard(){const v=window.snkDesktop&&window.snkDesktop.info?window.snkDesktop.info().version:"",r=(a,b)=>`<div><span>${a}</span><b>${b}</b></div>`;
  return `<div class="card tgcard" style="grid-column:1/-1"><h3>Tác giả, hỗ trợ</h3><div class="facts tgf">${r("Tác giả","Giàng Văn Tịch")}${r("Đơn vị","Ban Xây dựng Đảng, Đảng ủy xã Y Tý, tỉnh Lào Cai")}${r("Điện thoại, Zalo","0866 047 286")}${v?r("Phiên bản",esc(v)):""}</div><p class="small muted" style="margin:12px 0 0">Liên hệ khi cần mã kích hoạt, hướng dẫn sử dụng hoặc báo lỗi. © 2026 Giàng Văn Tịch.</p></div>`}
function vSet(){const C=cfg();return setBar()+`<div class="io io2">
  <div class="card"><h3>Thông tin thôn, xã, tỉnh</h3><div class="fg3"><label class="f" style="margin-top:0"><span>Tên thôn</span><input type="text" id="thon" value="${esc(S.thon)}" placeholder="VD: Choản Thèn"></label><label class="f" style="margin-top:0"><span>Tên xã</span><input type="text" id="xa" value="${esc(S.xa||"")}" placeholder="VD: Y Tý"></label><label class="f" style="margin-top:0"><span>Tên tỉnh</span><input type="text" id="tinh" value="${esc(S.tinh||"")}" placeholder="VD: Lào Cai"></label></div>
   <p class="small muted" style="margin:8px 0 0">${S.thon?`Mã thôn: <b>${esc(hoPrefix())}</b> · mã hộ có dạng <b>${esc(fmtHo(1))}</b>. Mã hộ mới tiếp theo: <b>${esc(nextHo())}</b> (tự lấp số còn thiếu).`:"Mã thôn được tạo tự động từ tên thôn (bỏ dấu, viết liền), dùng làm phần đầu của mã hộ để không trùng khi xã tổng hợp 10 thôn."}</p>
   <div style="margin-top:12px;display:flex;gap:8px;flex-wrap:wrap"><button class="btn" data-act="savethon">Lưu thông tin</button>${badCodes().length?`<button class="btn primary" data-act="normcode">Chuẩn hóa mã hộ (${badCodes().length} hộ chưa đúng mẫu)</button>`:""}</div></div>
  ${licCard()}
  <div class="card" style="grid-column:1/-1"><h3>Mốc tuổi, thời hạn, giá trị mặc định</h3><div class="cfgg">
  ${CFGF.map(([k,l,h])=>`<label class="f"><span>${l}</span><input type="text" data-cfg="${k}" value="${esc(C[k])}">${h?`<div class="hint">${h}</div>`:""}</label>`).join("")}</div>
  <div style="margin-top:14px;display:flex;gap:8px"><button class="btn primary" data-act="savecfg">Lưu cài đặt</button><button class="btn" data-act="resetcfg">Khôi phục mặc định</button></div></div>
  ${tgCard()}</div>`}
/* ---------- In: dùng chung cho mọi danh sách có xuất Excel ---------- */
// Mở hộp in của trình duyệt với một trang A4 (khổ ngang khi nhiều cột); in xong tự dọn
function printHtml(docTitle,body,landscape){
  const css=`@page{size:A4 ${landscape?"landscape":"portrait"};margin:12mm}*{box-sizing:border-box}body{font-family:"Be Vietnam Pro","Times New Roman",Arial,sans-serif;font-size:11pt;color:#000;margin:0}
   .hd{display:flex;justify-content:space-between;text-align:center;font-size:10.5pt}.hd b{display:block}.hd .l,.hd .r{width:48%}h1{text-align:center;font-size:14.5pt;margin:14px 0 2px;text-transform:uppercase}.sub{text-align:center;margin:0 0 10px;font-style:italic}
   .info{display:grid;grid-template-columns:1fr 1fr;gap:2px 24px;margin:0 0 10px;font-size:10.5pt}.info b{font-weight:600}table{border-collapse:collapse;width:100%;font-size:9.5pt}thead{display:table-header-group}tr{page-break-inside:avoid}
   th,td{border:1px solid #444;padding:3px 5px;vertical-align:top;text-align:left}th{background:#eee;text-align:center}td.c{text-align:center}tr.mk td{font-weight:700}.note{font-size:9.5pt;font-style:italic;margin:8px 0 0}
   .date{text-align:right;margin:12px 0 0;font-style:italic}.sign{display:flex;justify-content:space-around;margin-top:14px;text-align:center;page-break-inside:avoid}.sign div{width:40%}.sign i{display:block;margin-bottom:56px;font-size:10pt}.pb{page-break-after:always}`;
  const html=`<!DOCTYPE html><html lang="vi"><head><meta charset="utf-8"><title>${esc(docTitle)}</title><style>${css}</style></head><body>${body}</body></html>`;
  const fr=document.createElement("iframe");fr.setAttribute("aria-hidden","true");fr.style.cssText="position:fixed;right:0;bottom:0;width:0;height:0;border:0";document.body.appendChild(fr);
  const w=fr.contentWindow;w.document.open();w.document.write(html);w.document.close();
  setTimeout(()=>{try{w.focus();w.print()}catch(e){toast("Không mở được hộp in")}setTimeout(()=>fr.remove(),2000)},300)}
const prHead=()=>`<div class="hd"><div class="l">UBND XÃ ${esc(XA().toUpperCase())}<b>THÔN ${esc((S.thon||"...").toUpperCase())}</b></div><div class="r"><b>CỘNG HÒA XÃ HỘI CHỦ NGHĨA VIỆT NAM</b><u>Độc lập - Tự do - Hạnh phúc</u></div></div>`;
const prDate=()=>`<p class="date">${esc(XA())}, ngày ${pad(TODAY.getDate())} tháng ${pad(TODAY.getMonth()+1)} năm ${CY}</p>`;
const prSign=(a,b,an)=>`<div class="sign"><div><b>${a}</b><i>(Ký, ghi rõ họ tên)</i>${esc(an||"")}</div><div><b>${b}</b><i>(Ký, ghi rõ họ tên)</i></div></div>`;
const prTable=(heads,rows,marks)=>`<table><thead><tr>${heads.map(h=>`<th>${esc(h)}</th>`).join("")}</tr></thead><tbody>${rows.map((r,i)=>`<tr${marks&&marks[i]?' class="mk"':""}>${r.map((v,j)=>`<td${heads[j]==="TT"||/^(Tuổi|Giới tính|Mã hộ|Số người)$/.test(heads[j])?' class="c"':""}>${esc(v??"")}</td>`).join("")}</tr>`).join("")}</tbody></table>`;
function printTable(title,heads,rows,marks,opt){opt=opt||{};
  printHtml(title,`${prHead()}<h1>${esc(title)}</h1><p class="sub">${esc(opt.sub||`(Số liệu đến ngày ${todayStr})`)}</p>${prTable(heads,rows,marks)}${opt.note?`<p class="note">${esc(opt.note)}</p>`:""}${prDate()}${prSign("NGƯỜI LẬP BIỂU","TRƯỞNG THÔN")}`,heads.length>7);
  logAct("In danh sách","","",`${title} (${rows.length} dòng)`)}
async function exportRows(title,heads,rows,fname,marks,opt){
  if(opt&&opt.print){printTable(title,heads,rows,marks,opt);return}
  if(typeof XLSX==="undefined"){toast("Chưa tải được thư viện Excel.");return}opt=opt||{};
  const aoa=[[title],[opt.sub||`(Số liệu đến ngày ${todayStr})`],[],heads,...rows];
  const ws=XLSX.utils.aoa_to_sheet(aoa);ws["!merges"]=[{s:{r:0,c:0},e:{r:0,c:heads.length-1}},{s:{r:1,c:0},e:{r:1,c:heads.length-1}}];
  ws["!cols"]=heads.map((h,j)=>{const m=rows.reduce((s,r)=>Math.max(s,String(r[j]??"").length),0);return{wch:h==="TT"?5:Math.min(45,Math.max(8,Math.ceil(h.length*0.6)+2,m+2))}});styleWS(ws,heads.length,rows.length,marks);
  if(opt.note){const r=4+rows.length+1,ad=XLSX.utils.encode_cell({r,c:0});ws[ad]={t:"s",v:opt.note,s:{font:{name:FONT,sz:12,italic:true},alignment:{wrapText:true,vertical:"top"}}};
    ws["!merges"].push({s:{r,c:0},e:{r,c:heads.length-1}});ws["!rows"]=ws["!rows"]||[];ws["!rows"][r]={hpt:Math.min(160,18*Math.ceil(opt.note.length/Math.max(60,heads.length*12)))+6};
    const rg=XLSX.utils.decode_range(ws["!ref"]);rg.e.r=Math.max(rg.e.r,r);ws["!ref"]=XLSX.utils.encode_range(rg)}
  const wb=XLSX.utils.book_new();XLSX.utils.book_append_sheet(wb,ws,"Danh sách");await saveFile(fname,wb);
}
const slug=s=>norm(s).replace(/[^a-z0-9]+/g,"_").replace(/^_|_$/g,"").slice(0,40);
function exportSect(g,i,pr){const O={print:!!pr};
  const s=sectRows(g)[+i];const ps=s.items.filter(x=>x.p),col=SECT[g].col||SECT.cs.col;
  const T=s.t.toUpperCase()+(S.thon?` – THÔN ${S.thon.toUpperCase()}`:""), fn=`${slug(s.t)}_${todayStr.replace(/\//g,"-")}.xlsx`;
  if(ps.length){const heads=["TT","Họ và tên","Ngày sinh","Tuổi","Giới tính","Mã hộ","Quan hệ với chủ hộ","Chủ hộ",col[0]].filter((h,k,a)=>a.indexOf(h)===k);
    exportRows(T,heads,ps.map((x,k)=>{const r=[k+1,fullName(x.p),x.p.ngaySinh,ageOf(x.p)??"",x.p.gioiTinh,x.p.maHo,x.p.quanHe,headOf(x.p.maHo)];if(col[0]!=="Chủ hộ")r.push(col[1](x.a,x.p));return r}),fn,ps.map(x=>x.p.quanHe==="Chủ hộ"),O)}
  else exportRows(T,["TT","Mã hộ","Chủ hộ","Số người","Phân loại hộ","Chi tiết"],s.items.map((x,k)=>[k+1,x.a.ho,hoName(x.a.ho),P.filter(p=>p.maHo===x.a.ho&&isActive(p)).length,hoInfo(x.a.ho).phanLoai||"",x.a.d]),fn,null,O);
}

function sxQuick(){const H=households().filter(([,m])=>m.some(isActive));
  return `<div class="card quick"><h3>Ghi nhận hộ sản xuất, kinh doanh giỏi</h3><div class="qrow">
   <label class="f"><span>Hộ</span><select id="qsHo"><option value="">— Chọn hộ —</option>${H.map(([ho])=>`<option value="${esc(ho)}">${esc(ho)} – ${esc(headOf(ho))}</option>`).join("")}</select></label>
   <label class="f"><span>Cấp công nhận</span>${selX("qsCap",CAPSX,"Cấp xã")}</label>
   <label class="f"><span>Giai đoạn</span><input type="text" id="qsGd" value="${esc(CUR_GD)}" placeholder="VD: 2026 - 2030"></label>
   <button class="btn primary" data-act="sxquick">Thêm</button></div>
   <div class="hint">Mỗi hộ có thể có nhiều dòng (nhiều cấp, nhiều giai đoạn). Sửa, xóa: bấm vào hộ trong danh sách bên dưới → nút Hồ sơ hộ.</div></div>`}

// Bảng nhập nhanh Internet, di động cho từng hộ
function netGrid(){const H=households().filter(([,m])=>m.some(isActive));
  const ck=(ho,f,v,on)=>`<label class="ck"><input type="checkbox" data-net="${esc(ho)}|${f}|${esc(v)}" ${on?"checked":""}> ${esc(v==="Không sử dụng"?"Không":v)}</label>`;
  const sl=(ho,f,cur)=>`<select data-net="${esc(ho)}|${f}"><option value="">—</option>${SONG.map(s=>`<option ${s===cur?"selected":""}>${s}</option>`).join("")}</select>`;
  return `<div class="card quick"><h3><span class="grow">Nhập nhanh theo từng hộ</span><input type="search" id="netQ" placeholder="Tìm mã hộ, chủ hộ" style="padding:6px 10px;border-radius:8px;border:1px solid var(--line);background:var(--surface2);font-weight:400"><label class="ck" style="font-weight:400"><input type="checkbox" id="netEmpty"> Chỉ hộ chưa nhập</label></h3>
   <div class="hint" style="margin:-6px 0 8px">Tích, chọn trực tiếp trong bảng; ứng dụng tự lưu. “Không” là gia đình không sử dụng. Nhà mạng khác ghi ở Hồ sơ hộ (mục “Khác”).</div>
   <div class="tw" style="max-height:440px"><table class="netg"><thead><tr><th class="c">Mã hộ</th><th>Chủ hộ</th><th>Internet đang dùng</th><th>Sóng Internet</th><th>Mạng di động</th><th>Sóng di động</th></tr></thead><tbody>
   ${H.map(([ho])=>{const i=hoInfo(ho),a=arr(i.internet),d=arr(i.diDong);const mm=String(ho).match(hoRe());return `<tr data-netrow="${esc(norm(ho+" "+headOf(ho)))}" data-empty="${!a.length&&!d.length}"><td class="c" title="${esc(ho)}">${esc(mm?mm[1]:ho)}</td><td class="name">${esc(headOf(ho))}</td><td class="nw">${["VNPT","Viettel","FPT","Không sử dụng"].map(v=>ck(ho,"internet",v,a.includes(v))).join(" ")}${(k=>k.length?` <span class="tag" title="${esc(k.join(", "))}">+${k.length} khác</span>`:"")(a.filter(x=>!INTERNET.includes(x)))}</td><td>${sl(ho,"songNet",i.songNet)}</td><td class="nw">${["Viettel","Vinaphone","Mobifone","Không sử dụng"].map(v=>ck(ho,"diDong",v,d.includes(v))).join(" ")}${(k=>k.length?` <span class="tag" title="${esc(k.join(", "))}">+${k.length} khác</span>`:"")(d.filter(x=>!DIDONG.includes(x)))}</td><td>${sl(ho,"songDD",i.songDD)}</td></tr>`}).join("")}
   </tbody></table></div></div>`}
function netFilter(){const q=norm((document.getElementById("netQ")||{}).value||""),e=(document.getElementById("netEmpty")||{}).checked;document.querySelectorAll("[data-netrow]").forEach(r=>{r.hidden=(q&&!r.dataset.netrow.includes(q))||(e&&r.dataset.empty!=="true")})}
function netChange(el){const [ho,f,v]=el.dataset.net.split("|");const h=HH[ho]||(HH[ho]={});
  if(f==="songNet"||f==="songDD")h[f]=el.value;
  else{let L=arr(h[f]);if(el.checked){if(v==="Không sử dụng")L=["Không sử dụng"];else L=[...L.filter(x=>x!=="Không sử dụng"),v]}else L=L.filter(x=>x!==v);h[f]=[...new Set(L)];
    const row=el.closest("tr");row.querySelectorAll(`[data-net^="${CSS.escape(ho)}|${f}|"]`).forEach(c=>{c.checked=h[f].includes(c.dataset.net.split("|")[2])});row.dataset.empty=String(!arr(h.internet).length&&!arr(h.diDong).length)}
  logAct("Sửa Internet, di động",ho,headOf(ho),f==="songNet"||f==="songDD"?`${f==="songNet"?"Sóng Internet":"Sóng di động"}: ${el.value||"(trống)"}`:`${f==="internet"?"Internet":"Di động"}: ${arr(h[f]).join(", ")||"(trống)"}`);
  persistHH();const t=document.getElementById("netTop");if(t){const tmp=document.createElement("div");tmp.innerHTML=topKpi("net");const nt=tmp.querySelector("#netTop");if(nt)t.innerHTML=nt.innerHTML}renderSide()}

// Cảnh báo của từng trang; 2 trang Hộ nghèo, Hộ cận nghèo lấy các cảnh báo liên quan đến hộ nghèo, cận nghèo
function grpAlerts(g){if(g!=="ngheo"&&g!=="canngheo")return ALERTS.filter(a=>a.grp===g);const loai=g==="ngheo"?"Hộ nghèo":"Hộ cận nghèo",bi=byId();
  return ALERTS.filter(a=>/nghèo/i.test(a.t)&&(()=>{const ho=a.ho||(a.pid&&bi[a.pid]?bi[a.pid].maHo:"");return ho&&hoInfo(ho).phanLoai===loai})())}
