/* ---------- Excel ---------- */
// [khóa, tiêu đề, kiểu] kiểu: b = đánh dấu x, a = nhiều giá trị (ngăn bởi ;)
const COLS=[["maHo","Mã hộ"],["hoTen","Họ và tên"],["tenKhac","Tên gọi khác (biệt danh)"],["ngaySinh","Ngày sinh"],["gioiTinh","Giới tính"],["danToc","Dân tộc"],["tonGiao","Tôn giáo"],["soDinhDanh","Số định danh"],["dinhDanh2","Đã kích hoạt định danh mức 2","b"],["dienThoai","Số điện thoại"],["sdtChinhChu","Số điện thoại chính chủ","b"],["quanHe","Quan hệ với chủ hộ"],["boTen","Họ tên bố (con, cháu)"],["boNs","Ngày sinh bố"],["meTen","Họ tên mẹ (con, cháu)"],["meNs","Ngày sinh mẹ"],["nuoiTen","Người nhận nuôi (con nuôi)"],["ngheNghiep","Nghề nghiệp"],["hocVan","Trình độ học vấn"],["daoTao","Trình độ đào tạo"],["diHoc","Tình trạng đi học"],["lopThucTe","Lớp thực tế"],["namHocGhi","Năm học ghi lớp"],["nvqs","Nghĩa vụ quân sự"],["tinhTrang","Tình trạng cư trú"],["ngayMat","Ngày mất"],["ngayDen","Ngày chuyển đến"],["noiDen","Chuyển đến từ"],["ngayDi","Ngày đi"],["noiDi","Nơi đến"],["ghiChu","Ghi chú"],
 ["dangVien","Đảng viên","b"],["ngayVaoDang","Ngày vào Đảng"],["ngayChinhThuc","Ngày chính thức"],["soTheDang","Số thẻ đảng viên"],["chiBo","Chi bộ sinh hoạt"],["ttDang","Tình trạng đảng viên"],
 ["quanChung","Quần chúng ưu tú","b"],["ngayHocNhanThuc","Ngày học lớp nhận thức về Đảng"],["doanTheGT","Đoàn thể giới thiệu"],["doanThe","Hội viên, đoàn viên","a"],["chucVu","Chức vụ ở thôn","a"],["chucSac","Người có chức sắc, uy tín","a"],
 ["ncc","Người có công"],["nccTyLe","Tỷ lệ tổn thương (%)"],["nccTroCap","Hưởng trợ cấp người có công"],["btxh","Bảo trợ xã hội","a"],["ktDang","Dạng khuyết tật"],["ktMuc","Mức độ khuyết tật"],
 ["bhytCo","Có thẻ BHYT"],["bhytMa","Mã số BHXH/BHYT"],["bhytDT","Đối tượng BHYT"],["bhytHan","Hạn thẻ BHYT"],["bhytNoi","Nơi KCB ban đầu"],
 ["anTT","Tiền án, tiền sự (tình trạng)"],["anTD","Tội danh, hành vi vi phạm"],["anHP","Hình phạt, biện pháp"],["anQD","Bản án, quyết định số"],["anXong","Ngày chấp hành xong"],["noiLam","Nơi làm việc"],["nhuCau","Nhu cầu học nghề"]];
const HCOLS=[["maHo","Mã hộ"],["phanLoai","Phân loại hộ"],["namRaSoat","Năm rà soát"],["nguyenNhan","Nguyên nhân nghèo","a"],["thieuHut","Chỉ số thiếu hụt","a"],["loaiNha","Loại nhà ở"],["nuocSach","Nước sinh hoạt hợp vệ sinh"],["nhaTieu","Nhà tiêu hợp vệ sinh"],["coDien","Có điện lưới"],["internet","Internet (nhà mạng)","a"],["songNet","Chất lượng sóng Internet"],["diDong","Mạng di động","a"],["songDD","Chất lượng sóng di động"],["gdvh","Năm đạt gia đình văn hóa","a"],["ghiChu","Ghi chú hộ"]];
// Cột hộ chỉ có trong tệp Excel của phần mềm Sổ tay trưởng thôn số (tên cột phải trùng với phần mềm đó).
// Phần mềm này không hiện, không xuất các cột này, chỉ đọc khi nhập để không làm mất số liệu của Sổ tay.
const HCOLS_ST=[["dienTich","Diện tích nhà ở (m2)"],["xuLyRac","Xử lý rác thải"],["chiSo12","Chỉ số thiếu hụt 2026-2030","a"],["datRuong","Đất ruộng"],["datNuong","Đất nương"],["datRung","Đất rừng"],["trau","Trâu (con)"],["bo","Bò (con)"],["ngua","Ngựa (con)"],["de","Dê (con)"],["lon","Lợn (con)"],["giaCam","Gia cầm (con)"],["cho","Chó, mèo (con)"],["gdvh","Năm đạt gia đình văn hóa","a"]];
// Thay toàn bộ sổ bằng tệp Excel: mục của Sổ tay mà tệp không có cột thì giữ theo sổ đang có. Chỉ giữ khi đúng là hộ cũ
// (cùng mã hộ và còn ít nhất 1 người trùng họ tên hoặc số định danh), để không gán nhầm sang hộ khác; bỏ qua hộ thử.
function giuCotST(out,hh){const id=p=>[p.maHo+"|"+norm(p.hoTen),p.soDinhDanh&&p.maHo+"|"+p.soDinhDanh].filter(Boolean),co=new Set(out.flatMap(id)),thu=new Set(demoHos());
  for(const ho of new Set(P.filter(p=>id(p).some(k=>co.has(k))).map(p=>p.maHo))){const cu=HH[ho];if(!cu||thu.has(ho))continue;
    for(const [k] of HCOLS_ST)if(arr(cu[k]).length){const m=hh[ho]||(hh[ho]={sxkd:[]});if(!(k in m))m[k]=cu[k]}}}
const SXH=["Mã hộ","Cấp công nhận","Giai đoạn"];
const NGH=["Mã hộ","Năm","Diện hộ"];
const HTH=["Mã hộ","Năm","Chương trình, hình thức hỗ trợ","Nội dung hỗ trợ","Giá trị (đồng)"];
const ALIAS={dienThoai:["Số điện thoại chính chủ (cũ)"],doanThe:["Đoàn thể tham gia"],uyTin:["Người có uy tín"],boTen:["Họ tên bố (nếu là cháu)"],meTen:["Họ tên mẹ (nếu là cháu)"]};
const LNH=["Mã hộ","Họ và tên","Ngày sinh","Tên nghề","Năm học","Trình độ","Đơn vị tổ chức","Có chứng chỉ","Có việc làm sau học"];
function colVal(p,k){if(k==="nuoiTen")return p.quanHe==="Con nuôi"?nuoiOf(p).join("; "):"";
  if(/^(bo|me)(Ten|Ns)$/.test(k)){if(!needPar(p))return"";const w=k.slice(0,2);if(p[w+"Khong"])return k.endsWith("Ten")?"Không rõ":"";const q=parentsOf(p)[w];return q?(k.endsWith("Ten")?q.ten:q.ns||""):""}return p[k]}
const cellOut=(v,t)=>t==="b"?(v?"x":""):t==="a"?arr(v).join("; "):(v??"");
const cellIn=(v,t)=>{const s=String(v??"").trim();if(t==="b")return !!s&&!["0","khong","không","no"].includes(norm(s));if(t==="a")return arr(s);return s};
// wb: tệp đã dựng (XLSX) hoặc dữ liệu cả sổ của soExcel
async function saveFile(name,wb){
  if(wb.trang){toast("Đang tạo tệp Excel…");let buf;try{buf=await tepExcel(wb)}catch(e){console.error(e);toast("Không tạo được tệp Excel.");return}
    const dl=window.claude&&window.claude.use?await window.claude.use("downloads"):null,bl=new Blob([buf],{type:"application/vnd.openxmlformats-officedocument.spreadsheetml.sheet"});
    if(dl)try{await dl.save({filename:name,data:bl});toast("Đã tải "+name);return}catch(e){if(e&&e.code==="declined")return;toast("Không tải được file ("+(e&&e.code||"lỗi")+").");return}
    const a=document.createElement("a");a.href=URL.createObjectURL(bl);a.download=name;document.body.appendChild(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(a.href),60000);toast("Đã tải "+name);return}
  if(typeof XLSX==="undefined"){toast("Chưa tải được thư viện Excel, kiểm tra kết nối mạng.");return}
  const dl=window.claude&&window.claude.use?await window.claude.use("downloads"):null;
  if(!dl){try{XLSX.writeFile(wb,name);toast("Đã tải "+name)}catch(e){toast("Không tải được file.")}return}
  try{const buf=XLSX.write(wb,{type:"array",bookType:"xlsx"});await dl.save({filename:name,data:new Blob([buf])});toast("Đã tải "+name)}
  catch(e){if(e&&e.code==="declined")return;toast("Không tải được file ("+(e&&e.code||"lỗi")+").")}
}
// Định dạng: Times New Roman, kẻ khung, tiêu đề đậm nền xám; dòng chủ hộ in đậm chữ đỏ
const FONT="Times New Roman", BD={top:{style:"thin",color:{rgb:"000000"}},bottom:{style:"thin",color:{rgb:"000000"}},left:{style:"thin",color:{rgb:"000000"}},right:{style:"thin",color:{rgb:"000000"}}};
// Thư viện đổi cả mô tả kiểu thành chữ cho từng ô để tìm kiểu trùng nhau. Dùng chung vài kiểu, mỗi kiểu một tên ngắn, xuất nhanh hơn nhiều lần
const KO={};const kieu=(k,o)=>KO[k]||(KO[k]=Object.defineProperty(o(),"toJSON",{value(){return k+(this.numFmt||"")}}));
const kO=(ch,giua)=>kieu("o"+(ch?1:0)+(giua?1:0),()=>({font:{name:FONT,sz:12,bold:!!ch,color:{rgb:ch?"C00000":"000000"}},border:BD,alignment:{vertical:"top",horizontal:giua?"center":undefined}}));
function styleWS(ws,nHead,nRows,marks){
  const nc=nHead,CL=Array.from({length:nc},(_,c)=>XLSX.utils.encode_col(c)),cell=(r,c)=>{const a=CL[c]+(r+1);return ws[a]||(ws[a]={t:"s",v:""})};
  cell(0,0).s=kieu("t1",()=>({font:{name:FONT,sz:14,bold:true},alignment:{horizontal:"center"}}));
  cell(1,0).s=kieu("t2",()=>({font:{name:FONT,sz:12,italic:true},alignment:{horizontal:"center"}}));
  for(let c=0;c<nc;c++)cell(3,c).s=kieu("td",()=>({font:{name:FONT,sz:12,bold:true},fill:{patternType:"solid",fgColor:{rgb:"D9D9D9"}},alignment:{horizontal:"center",vertical:"center",wrapText:true},border:BD}));
  for(let i=0;i<nRows;i++){const ch=marks&&marks[i];for(let c=0;c<nc;c++)cell(4+i,c).s=kO(ch,c===0)}
  ws["!rows"]=[{hpt:20},{hpt:18},{hpt:8},{hpt:42}];
}
function sheetOf(title,head,rows,marks,ngay){
  const aoa=[[title],[`(Số liệu đến ngày ${ngay||todayStr})`],[],head,...rows];
  const ws=XLSX.utils.aoa_to_sheet(aoa);
  ws["!merges"]=[{s:{r:0,c:0},e:{r:0,c:Math.min(head.length-1,12)}},{s:{r:1,c:0},e:{r:1,c:Math.min(head.length-1,12)}}];
  ws["!cols"]=head.map(h=>({wch:h==="TT"?5:h==="Mã hộ"?16:/Họ và tên|Ghi chú|Họ tên/.test(h)?24:Math.max(10,Math.min(28,h.length+2))}));
  styleWS(ws,head.length,rows.length,marks);
  return ws;
}
// Cả sổ = danh sách trang tính {ten, tieuDe, cot, dong, dam (dòng in đậm), rong (độ rộng cột), danhMuc}; dungWB dựng thành tệp
function buildWB(empty){return dungWB(soExcel(empty))}
function dungWB(D){const wb=XLSX.utils.book_new();
  for(const t of D.trang){let ws;if(t.danhMuc)ws=XLSX.utils.aoa_to_sheet(t.dong);else ws=sheetOf(t.tieuDe,t.cot,t.dong,t.dam,D.ngay);if(t.rong)ws["!cols"]=t.rong.map(w=>({wch:w}));XLSX.utils.book_append_sheet(wb,ws,t.ten)}
  return wb}
const soExcel=(empty,kem)=>nhoHo(()=>soTrang(empty,kem||[]));
// Thông tin chọn kèm khi tải cả sổ: luôn thêm vào CUỐI trang để tên và thứ tự cột của sổ không đổi, nhập lại vẫn đúng.
// Không đặt tên cột là “Phân loại hộ” ở trang Nhân khẩu: khi nhập, trang đầu tiên có “Mã hộ” và “Phân loại hộ” được hiểu là Hồ sơ hộ
const KEMN=()=>[["sdtHo","Điện thoại chủ hộ",p=>fmtPhone(hoPhone(p.maHo))],["sdtPH","Điện thoại phụ huynh",p=>needPar(p)||p.quanHe==="Con nuôi"?fmtPhone(sdtPH(p)):""],["vc","Vợ hoặc chồng",voChong],["soNguoiHo","Số người trong hộ",p=>nguoiO(p.maHo).length],["dienHo","Hộ thuộc diện",p=>hoInfo(p.maHo).phanLoai]];
const KEMH=()=>XUH()[0][1].map(([k,l,f])=>["h_"+k,l,f]);
function soTrang(empty,kem){
  const cN=KEMN().filter(c=>kem.includes(c[0])),cH=KEMH().filter(c=>kem.includes(c[0]));
  const CH=empty?[]:["Chủ hộ"],TR=[],them=(tieuDe,cot,dong,dam,ten,rong)=>TR.push({ten,tieuDe,cot,dong,dam,rong}),thon=(S.thon||"...").toUpperCase();
  const sorted=empty?[]:households().flatMap(([,m])=>m);
  them(`DANH SÁCH NHÂN KHẨU THÔN ${thon}, XÃ ${XA().toUpperCase()}`,["TT",...COLS.map(c=>c[1]),...(empty?[]:["Tuổi","Lớp năm học "+SY+"–"+(SY+1),"Chủ hộ",...cN.map(c=>c[1])])],
    sorted.map((p,i)=>[i+1,...COLS.map(([k,,t])=>cellOut(colVal(p,k),t)),ageOf(p)??"",schoolText(p),hoName(p.maHo),...cN.map(c=>gt(c[2](p)))]),sorted.map(p=>p.quanHe==="Chủ hộ"),"Nhân khẩu");
  const hk=empty?[]:[...new Set([...households().map(h=>h[0]),...Object.keys(HH)])].sort((a,b)=>ssVN(a,b));
  them(`HỒ SƠ HỘ GIA ĐÌNH THÔN ${thon}`,["TT",...HCOLS.map(c=>c[1]),...(empty?[]:["Chủ hộ",...cH.map(c=>c[1])])],hk.map((h,i)=>[i+1,...HCOLS.map(([k,,t])=>k==="maHo"?h:cellOut(hoInfo(h)[k],t)),hoName(h),...cH.map(c=>gt(c[2](h)))]),null,"Hồ sơ hộ");
  const sx=empty?[]:hk.flatMap(h=>(hoInfo(h).sxkd||[]).map(x=>[h,x.cap,x.giaiDoan]));
  them(`HỘ SẢN XUẤT, KINH DOANH GIỎI THÔN ${thon}`,["TT",...SXH,...CH],sx.map((r,i)=>[i+1,...r,hoName(r[0])]),null,"Hộ SXKD giỏi");
  const ngr=empty?[]:hk.flatMap(h=>ngLS(hoInfo(h)).slice().sort((a,b)=>a.nam-b.nam).map(x=>[h,+x.nam,x.dien]));
  them(`HỘ NGHÈO, CẬN NGHÈO THEO NĂM THÔN ${thon}`,["TT",...NGH,...CH],ngr.map((r,i)=>[i+1,...r,hoName(r[0])]),null,"Hộ nghèo theo năm");
  const ht=empty?[]:hk.flatMap(h=>(hoInfo(h).hoTro||[]).map(x=>[h,x.nam,x.chuongTrinh,x.noiDung,x.giaTri?+x.giaTri:""]));
  them(`HỘ ĐƯỢC HỖ TRỢ THÔN ${thon}`,["TT",...HTH,...CH],ht.map((r,i)=>[i+1,...r,hoName(r[0])]),null,"Được hỗ trợ");
  const lnp=empty?[]:sorted.flatMap(p=>(p.lopNghe||[]).map(x=>[p,x])),ln=lnp.map(([p,x])=>[p.maHo,p.hoTen,p.ngaySinh,x.nghe,x.nam,x.trinhDo,x.donVi,x.chungChi?"x":"",x.coViecLam?"x":""]);
  them(`NGƯỜI THAM GIA LỚP ĐÀO TẠO NGHỀ THÔN ${thon}`,["TT",...LNH,...CH],ln.map((r,i)=>[i+1,...r,hoName(r[0])]),lnp.map(([p])=>p.quanHe==="Chủ hộ"),"Lớp học nghề");
  if(!empty&&!kem.includes("-nhatky"))them(`NHẬT KÝ CẬP NHẬT SỔ NHÂN KHẨU THÔN ${thon}`,["TT","Thời gian","Thao tác","Mã hộ","Họ tên","Nội dung thay đổi"],[...LOG].reverse().map((r,i)=>[i+1,r.t,r.a,r.ho,r.ten,r.ct]),null,"Nhật ký",[5,20,24,16,22,90]);
  if(empty){const lists=[["Dân tộc",DANTOC],["Nghề nghiệp",NGHE],["Quan hệ với chủ hộ",QUANHE],["Trình độ học vấn",HOCVAN],["Trình độ đào tạo",DAOTAO],["Tình trạng đi học",DIHOC],["Nghĩa vụ quân sự",NVQS],["Tình trạng cư trú",CUTRU],["Tình trạng đảng viên",TTDANG],["Đoàn thể",DOANTHE],["Người có công",NCC],["Bảo trợ xã hội",BTXH],["Đối tượng BHYT",BHYTDT],["Tình trạng việc làm",VIECLAM],["Nơi làm việc",NOILAM],["Phân loại hộ",PLHO],["Loại nhà ở",LOAINHA],["Cấp công nhận SXKD",CAPSX],["Tôn giáo",TONGIAO],["Hội viên, đoàn viên",HOIVIEN],["Chức vụ ở thôn",CHUCVU],["Chức sắc, uy tín",CHUCSAC],["Chương trình hỗ trợ",HOTRO],["Tiền án, tiền sự",ANNINH],["Internet (nhà mạng)",INTERNET],["Mạng di động",DIDONG],["Chất lượng sóng",SONG]];
    const n=Math.max(...lists.map(l=>l[1].length));TR.push({ten:"Danh mục",danhMuc:true,rong:lists.map(()=>26),dong:[["DANH MỤC (mục “Khác” được ghi cụ thể bằng chữ; nhiều giá trị ngăn cách bằng dấu chấm phẩy)"],[],lists.map(l=>l[0]),...Array.from({length:n},(_,i)=>lists.map(l=>l[1][i]||""))]})}
  return{trang:TR,ngay:todayStr};
}
// Dựng tệp cả sổ ở luồng riêng (Worker) để cửa sổ không đứng trong lúc chờ; máy không cho chạy luồng riêng thì dựng ngay tại đây.
// Luồng riêng dùng đúng các hàm dựng tệp ở trên, xong việc thì đóng để trả bộ nhớ
function tepExcel(D){const tai=()=>XLSX.write(dungWB(D),{type:"array",bookType:"xlsx"});
  const lib=document.getElementById("xlsxjs");if(!lib||typeof Worker==="undefined")return Promise.resolve().then(tai);
  return new Promise((ok,loi)=>{let w=null,u="",xong=false;const het=f=>{if(xong)return;xong=true;clearTimeout(h);if(w)w.terminate();if(u)URL.revokeObjectURL(u);try{ok(f())}catch(e){loi(e)}},h=setTimeout(()=>het(tai),180000);
    try{u=URL.createObjectURL(new Blob([lib.textContent,`\n;const FONT=${JSON.stringify(FONT)},BD=${JSON.stringify(BD)},KO={};const kieu=${kieu};const kO=${kO};${styleWS}\n${sheetOf}\n${dungWB}\nonmessage=e=>{const b=XLSX.write(dungWB(e.data),{type:"array",bookType:"xlsx"});postMessage(b,[b])}`],{type:"text/javascript"}));
      w=new Worker(u);w.onmessage=e=>het(()=>e.data);w.onerror=e=>{e.preventDefault&&e.preventDefault();console.warn("Dựng Excel tại cửa sổ chính:",e.message||"");het(tai)};w.postMessage(D)}catch(e){console.warn(e);het(tai)}})}
async function doExport(){const nk=["nhatky","Trang Nhật ký chỉnh sửa"],N=[["Thêm vào trang Nhân khẩu",KEMN()],["Thêm vào trang Hồ sơ hộ",KEMH().map(([k,l,f])=>[k,l+" (hồ sơ hộ)",f])],["Trang khác",[nk]]];
  const K=await chonXuat({khoa:"caso",ten:"Toàn bộ sổ",co:[],nhom:N,goiY:["sdtHo","sdtPH","vc","h_sdtHo","h_soNguoi","nhatky"],nut:"Tải toàn bộ sổ",ghi:"Tệp này dùng để lưu dự phòng và nhập lại được, nên luôn có đủ mọi cột của sổ, cột bố, mẹ và cột Chủ hộ ở từng trang. Tích thêm thông tin muốn kèm:"});
  if(K)await saveFile(`SoNhanKhau_${hoPrefix()||"Thon"}_${todayStr.replace(/\//g,"-")}.xlsx`,soExcel(false,K.includes("nhatky")?K:[...K,"-nhatky"]))}
async function doTemplate(){await saveFile("Mau_NhanKhau_Thon.xlsx",buildWB(true))}
function findTable(wb,need){for(const sn of wb.SheetNames){const rr=XLSX.utils.sheet_to_json(wb.Sheets[sn],{header:1,defval:"",raw:true});const i=rr.findIndex(r=>need.every(n=>r.some(c=>norm(c)===norm(n))));if(i>=0)return{rows:rr.slice(i+1),hdr:rr[i].map(norm)}}return null}
const dateCell=v=>{if(typeof v==="number"&&v>3000){const d=XLSX.SSF.parse_date_code(v);return`${pad(d.d)}/${pad(d.m)}/${d.y}`}return String(v??"").trim()};
async function doImport(file){
  if(typeof XLSX==="undefined"){toast("Chưa tải được thư viện Excel.");return}
  if(!(await ensureThon()))return;
  let wb;try{wb=XLSX.read(await file.arrayBuffer(),{type:"array"})}catch(e){toast("Không đọc được file này.");return}
  const T=findTable(wb,["Họ và tên","Ngày sinh","Quan hệ với chủ hộ"]);
  if(!T){await ask("Không tìm thấy bảng nhân khẩu","Hãy dùng file mẫu của ứng dụng (dòng tiêu đề phải có các cột “Họ và tên”, “Ngày sinh”, “Quan hệ với chủ hộ”).",[{t:"Đóng",v:1}]);return}
  const idx={};COLS.forEach(([k,l])=>{let i=T.hdr.indexOf(norm(l));if(i<0)for(const al of (ALIAS[k]||[])){i=T.hdr.indexOf(norm(al));if(i>=0)break}if(i>=0)idx[k]=i});
  {const i=T.hdr.indexOf(norm("Người có uy tín"));if(i>=0)idx._uyTin=i}
  for(const [k,l] of [["_viecLam","Tình trạng việc làm"],["_tenNghe","Tên nghề"]]){const i=T.hdr.indexOf(norm(l));if(i>=0)idx[k]=i}
  const out=[];let bad=0;
  for(const r of T.rows){const name=String(r[idx.hoTen]??"").trim();if(!name)continue;
    const p={id:uid(),tinhTrang:"Thường trú"};
    for(const [k,,t] of COLS){if(idx[k]==null)continue;let v=r[idx[k]];
      if(["ngaySinh","boNs","meNs","ngayMat","ngayDen","ngayDi","ngayVaoDang","ngayChinhThuc","ngayHocNhanThuc","bhytHan","anXong"].includes(k)){v=dateCell(v);if(k==="ngaySinh"){const o=parseNS(v);if(o)v=fmtNS(o);else bad++}}
      else v=cellIn(v,t);
      if(k==="maHo"&&/^\d+$/.test(v))v=fmtHo(+v);
      if(k==="soDinhDanh"&&typeof r[idx[k]]==="number")v=String(r[idx[k]]);
      if(k==="dienThoai"&&v!==""){const raw=typeof r[idx[k]]==="number"?"0"+String(r[idx[k]]):String(v);v=normPhone(raw)||raw}
      p[k]=v}
    if(idx._uyTin!=null)p.uyTin=cellIn(r[idx._uyTin],"b");
    if(idx._viecLam!=null)p.viecLam=String(r[idx._viecLam]??"").trim();if(idx._tenNghe!=null)p.tenNghe=String(r[idx._tenNghe]??"").trim();
    if(p.nuoiTen){const L=arr(p.nuoiTen);if(L[0])p.nuoi1Ten=L[0];if(L[1])p.nuoi2Ten=L[1]}delete p.nuoiTen;
    if(!p.tinhTrang)p.tinhTrang="Thường trú";p.lopNghe=[];out.push(migrate(p))}
  if(!out.length){toast("File không có dòng dữ liệu nào.");return}
  resolveParents(out);
  const hh={},Hs=findTable(wb,["Mã hộ","Phân loại hộ"]);
  if(Hs){const hi={},HC=[...HCOLS,...HCOLS_ST];HC.forEach(([k,l])=>{const i=Hs.hdr.indexOf(norm(l));if(i>=0)hi[k]=i});
    for(const r of Hs.rows){let ho=String(r[hi.maHo]??"").trim();if(!ho)continue;if(/^\d+$/.test(ho))ho=fmtHo(+ho);const h={};for(const [k,,t] of HC)if(k!=="maHo"&&hi[k]!=null)h[k]=cellIn(r[hi[k]],t);h.sxkd=[];hh[ho]=h}}
  const Sx=findTable(wb,["Mã hộ","Cấp công nhận"]);let nsx=0;
  if(Sx){const g=n=>Sx.hdr.indexOf(norm(n));for(const r of Sx.rows){let ho=String(r[g("Mã hộ")]??"").trim();if(!ho)continue;if(/^\d+$/.test(ho))ho=fmtHo(+ho);
    let gd=g("Giai đoạn")>=0?String(r[g("Giai đoạn")]??"").trim():"";if(!gd&&g("Năm")>=0&&/^\d{4}$/.test(String(r[g("Năm")]).trim()))gd=periodOf(String(r[g("Năm")]).trim());
    (hh[ho]||(hh[ho]={sxkd:[]})).sxkd=(hh[ho].sxkd||[]).concat([{cap:String(r[g("Cấp công nhận")]??"").trim(),giaiDoan:normGD(gd)||gd}]);nsx++}}
  const Ng=findTable(wb,NGH);let nng=0;
  if(Ng){const g=n=>Ng.hdr.indexOf(norm(n));for(const k in hh)hh[k].ngheoLS=[];for(const r of Ng.rows){let ho=String(r[g("Mã hộ")]??"").trim();if(!ho)continue;if(/^\d+$/.test(ho))ho=fmtHo(+ho);const y=String(r[g("Năm")]??"").trim(),d=String(r[g("Diện hộ")]??"").trim();if(!/^\d{4}$/.test(y)||!DIENNGHEO.includes(d))continue;
    const o=hh[ho]||(hh[ho]={sxkd:[]});o.ngheoLS=(o.ngheoLS||[]).filter(z=>z.nam!==y).concat([{nam:y,dien:d}]);nng++}}
  const Ht=findTable(wb,["Mã hộ","Chương trình, hình thức hỗ trợ"]);let nht=0;
  if(Ht){const g=n=>Ht.hdr.indexOf(norm(n));for(const r of Ht.rows){let ho=String(r[g("Mã hộ")]??"").trim();if(!ho)continue;if(/^\d+$/.test(ho))ho=fmtHo(+ho);(hh[ho]||(hh[ho]={sxkd:[]})).hoTro=(hh[ho].hoTro||[]).concat([{nam:String(r[g("Năm")]??"").trim(),chuongTrinh:String(r[g("Chương trình, hình thức hỗ trợ")]??"").trim(),noiDung:String(r[g("Nội dung hỗ trợ")]??"").trim(),giaTri:String(r[g("Giá trị (đồng)")]??"").replace(/[^\d]/g,"")}]);nht++}}
  const Ln=findTable(wb,["Tên nghề","Đơn vị tổ chức"]);let nln=0;
  if(Ln){const g=n=>Ln.hdr.indexOf(norm(n));for(const r of Ln.rows){let ho=String(r[g("Mã hộ")]??"").trim();if(/^\d+$/.test(ho))ho=fmtHo(+ho);const nm=norm(r[g("Họ và tên")]),ns=parseNS(dateCell(r[g("Ngày sinh")]));
    const p=out.find(x=>x.maHo===ho&&norm(x.hoTen)===nm&&(!ns||x.ngaySinh===fmtNS(ns)));if(!p)continue;
    p.lopNghe.push({nghe:String(r[g("Tên nghề")]??"").trim(),nam:String(r[g("Năm học")]??"").trim(),trinhDo:String(r[g("Trình độ")]??"").trim(),donVi:String(r[g("Đơn vị tổ chức")]??"").trim(),chungChi:cellIn(r[g("Có chứng chỉ")],"b"),coViecLam:cellIn(r[g("Có việc làm sau học")],"b")});nln++}}
  const nh=Object.keys(hh).length, re=hoRe(), lech=[...new Set(out.map(p=>p.maHo).filter(c=>c&&!re.test(c)))];
  const mode=await ask(`Đọc được ${out.length} người`,`<p>${nh?`${nh} hồ sơ hộ, `:""}${nsx?`${nsx} danh hiệu hộ SXKD giỏi, `:""}${nht?`${nht} lượt được hỗ trợ, `:""}${nln?`${nln} lượt học nghề.`:""}</p>${bad?`<p>${bad} dòng có ngày sinh chưa đúng, sẽ hiện ở mục “Rà soát dữ liệu” để sửa.</p>`:""}${lech.length?`<p>${lech.length} hộ có mã chưa đúng mẫu ${esc(hoPrefix())}_số (VD: ${esc(lech[0])}). Sau khi nhập, vào “Cài đặt” bấm “Chuẩn hóa mã hộ”.</p>`:""}${P.length?`<p>Sổ hiện có ${P.length} người. Anh muốn thay toàn bộ hay thêm vào?</p>`:""}`,
    P.length?[{t:"Hủy",v:null},{t:"Thêm vào",v:"add"},{t:"Thay toàn bộ",v:"replace",cls:"primary"}]:[{t:"Hủy",v:null},{t:"Nhập",v:"replace",cls:"primary"}]);
  if(!mode)return;
  if(hoLimited()){const nNew=hoCount(mode==="replace"?out:P.concat(out));
    if(nNew>TRIAL_HO){await ask("Bản dùng thử không nhập được file này",`<p>File có ${new Set(out.map(p=>p.maHo)).size} hộ; sau khi nhập sổ sẽ có <b>${nNew} hộ</b>, vượt mức ${TRIAL_HO} hộ của bản dùng thử.</p><p>Vào <b>Cài đặt → Kích hoạt bản quyền</b> nhập mã kích hoạt rồi nhập lại file.</p>${LIC_CONTACT}`,[{t:"Đóng",v:0}]);return}}
  logAct("Nhập Excel","","",`${mode==="replace"?"Thay toàn bộ":"Thêm vào"}: ${out.length} người, ${Object.keys(hh).length} hồ sơ hộ (tệp ${file&&file.name||""})`);
  if(mode==="replace"){imgKeepIds(P,out);giuCotST(out,hh);P=out;HH=hh}else{P=P.concat(out);for(const k in hh)for(const [c] of HCOLS_ST)if(!arr(hh[k][c]).length)delete hh[k][c];   // ô trống trong tệp không xóa số đang có
    for(const k in hh)HH[k]={...(HH[k]||{}),...hh[k],ngheoLS:hh[k].ngheoLS||(HH[k]||{}).ngheoLS,sxkd:[...((HH[k]||{}).sxkd||[]),...(hh[k].sxkd||[])],hoTro:[...((HH[k]||{}).hoTro||[]),...(hh[k].hoTro||[])]}}
  for(const k in HH)if(HH[k]&&HH[k].ngheoLS===undefined)delete HH[k].ngheoLS;refreshPL();
  persist([],true);toast(`Đã nhập ${out.length} người.`);route="ho";render();
}

/* ---------- Tự động cập nhật file Excel (bản cài trên máy, Chrome/Edge) ---------- */
const XL={handle:null,state:"off",last:"",err:"",timer:null,busy:false};
const xlSupported=()=>typeof window.showSaveFilePicker==="function"&&window.self===window.top;
function idb(){return new Promise((res,rej)=>{const r=indexedDB.open("nhankhau-fs",1);r.onupgradeneeded=()=>r.result.createObjectStore("h");r.onsuccess=()=>res(r.result);r.onerror=()=>rej(r.error)})}
async function idbSet(v){try{const d=await idb();await new Promise((res,rej)=>{const t=d.transaction("h","readwrite");v==null?t.objectStore("h").delete("xlsx"):t.objectStore("h").put(v,"xlsx");t.oncomplete=res;t.onerror=()=>rej(t.error)})}catch(e){}}
async function idbGet(){try{const d=await idb();return await new Promise(res=>{const r=d.transaction("h").objectStore("h").get("xlsx");r.onsuccess=()=>res(r.result||null);r.onerror=()=>res(null)})}catch(e){return null}}
async function xlInit(){if(XEMTHU||!xlSupported())return;const h=await idbGet();if(!h)return;XL.handle=h;
  try{const p=h.queryPermission?await h.queryPermission({mode:"readwrite"}):"granted";XL.state=p==="granted"?"on":"perm"}catch(e){XL.state="perm"}renderSide();let no=null;try{no=localStorage.getItem(XL_NO)}catch(_){}if(no)xlAuto()}
async function xlPick(){
  try{const h=await window.showSaveFilePicker({suggestedName:`SoNhanKhau_${hoPrefix()||"Thon"}.xlsx`,types:[{description:"Tệp Excel",accept:{"application/vnd.openxmlformats-officedocument.spreadsheetml.sheet":[".xlsx"]}}]});
    XL.handle=h;XL.state="on";await idbSet(h);await xlWrite();render()}
  catch(e){if(e&&e.name==="AbortError")return;toast("Không chọn được nơi lưu file ("+(e&&e.name||"lỗi")+").")}}
async function xlResume(){if(!XL.handle)return;try{const p=await XL.handle.requestPermission({mode:"readwrite"});if(p==="granted"){XL.state="on";await xlWrite()}else toast("Chưa được cấp quyền ghi file Excel.")}catch(e){toast("Chưa được cấp quyền ghi file Excel.")}render()}
async function xlStop(){XL.handle=null;XL.state="off";XL.last="";XL.err="";await idbSet(null);toast("Đã ngừng tự động cập nhật file Excel");render()}
// Dựng lại cả tệp Excel tốn sức máy nên chờ nghỉ tay XL_CHO giây mới ghi. Đóng ứng dụng trước lúc đó thì lần mở sau ghi bù (dấu XL_NO)
const XL_CHO=15,XL_NO="snk-xl-cho";
const xlNo=v=>{try{v?localStorage.setItem(XL_NO,"1"):localStorage.removeItem(XL_NO)}catch(_){}};
function xlAuto(){if(!XL.handle||XL.state==="off")return;if(!XL.no){XL.no=true;xlNo(true)}if(XL.state!=="on")return;clearTimeout(XL.timer);XL.timer=setTimeout(xlWrite,XL_CHO*1000)}
async function xlWrite(){if(!XL.handle||XL.busy){if(XL.busy)xlAuto();return}clearTimeout(XL.timer);XL.busy=true;XL.no=false;
  try{const buf=await tepExcel(soExcel(false));const w=await XL.handle.createWritable();await w.write(new Blob([buf]));await w.close();
    const d=new Date();XL.last=`${pad(d.getHours())}:${pad(d.getMinutes())}:${pad(d.getSeconds())} ${pad(d.getDate())}/${pad(d.getMonth()+1)}`;XL.err="";XL.state="on";if(!XL.no)xlNo(false)}
  catch(e){XL.no=true;if(e&&(e.name==="NotAllowedError"||e.name==="SecurityError")){XL.state="perm";XL.err=""}else{XL.err="Không ghi được file Excel. Nếu file đang mở trong Excel, hãy đóng file rồi bấm “Ghi ngay”.";toast(XL.err)}}
  finally{XL.busy=false;renderSide();const c=document.getElementById("xlCard");if(c)c.outerHTML=xlCard()}}
function xlCard(){
  if(!xlSupported())return `<div class="card" id="xlCard"><h3>Tự động cập nhật file Excel</h3><p class="small muted">Chức năng này chỉ dùng được ở ứng dụng cài trên máy tính Windows. Ở đây anh dùng nút “Tải toàn bộ sổ” để lấy file Excel.</p></div>`;
  const nm=XL.handle&&XL.handle.name?esc(XL.handle.name):"";
  if(XL.state==="off")return `<div class="card" id="xlCard"><h3>Tự động cập nhật file Excel</h3><p class="small muted">Chọn một file Excel trên máy (VD: D:\\QuanLyThon\\SoNhanKhau_${esc(hoPrefix()||"Thon")}.xlsx). Sau đó, mỗi khi anh sửa xong và nghỉ tay khoảng 15 giây, ứng dụng tự ghi toàn bộ sổ vào file này.</p><button class="btn primary" data-act="xlpick">Chọn nơi lưu file Excel</button></div>`;
  if(XL.state==="perm")return `<div class="card" id="xlCard"><h3>Tự động cập nhật file Excel</h3><p class="small">Đang liên kết với <b>${nm}</b>. Trình duyệt cần anh cho phép lại sau mỗi lần mở ứng dụng.</p><button class="btn primary" data-act="xlresume">Cho phép ghi tiếp vào ${nm}</button> <button class="btn" data-act="xlstop">Ngừng tự động</button></div>`;
  return `<div class="card" id="xlCard"><h3>Tự động cập nhật file Excel</h3><p class="small">Đang tự động ghi vào <b>${nm}</b>${XL.last?` · lần ghi gần nhất: ${XL.last}`:""}.</p>${XL.err?`<p class="small" style="color:var(--red)">${esc(XL.err)}</p>`:""}<p class="small muted">Khi cần mở xem file trong Excel, nên đóng lại trước khi nhập tiếp; nếu file đang mở, ứng dụng không ghi được và sẽ báo.</p>
   <button class="btn" data-act="xlnow">Ghi ngay</button> <button class="btn" data-act="xlpick">Đổi file</button> <button class="btn" data-act="xlstop">Ngừng tự động</button></div>`;
}
