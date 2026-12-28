/* CÂU HỎI: mỗi thông tin là một câu hỏi bằng lời thường. Trang hồ sơ, trang sửa, các bước ghi thay đổi, lọc danh sách đều dùng chung.
   t: chu, dai, so, tien, sdt, ngay (n:1 = chỉ cần năm cũng được), mot, nhieu, co, ds (nhiều dòng), cha, nuoi, anh */
const tuoi=d=>{const a=ageOf(d);return a==null?NaN:a};
const KO=["Có","Không"];
const F={
 hoTen:{q:"Họ và tên là gì?",l:"Họ và tên",t:"chu",r:1,vd:"Ví dụ: Giàng A Páo"},
 tenKhac:{q:"Còn có tên gọi khác không?",l:"Tên gọi khác",t:"chu",h:"Để phân biệt khi trong thôn có người trùng tên. Không có thì bỏ trống."},
 gioiTinh:{q:"Nam hay nữ?",l:"Giới tính",t:"mot",o:["Nam","Nữ"],r:1},
 ngaySinh:{q:"Sinh ngày nào?",l:"Ngày sinh",t:"ngay",n:1,r:1,qk:1,h:"Không nhớ ngày, tháng thì chỉ cần ghi năm."},
 quanHe:{q:"Là gì của chủ hộ?",l:"Quan hệ với chủ hộ",t:"mot",o:QUANHE,r:1},
 _bo:{q:"Bố là ai?",l:"Bố",t:"cha",k:"bo"},
 _me:{q:"Mẹ là ai?",l:"Mẹ",t:"cha",k:"me"},
 _nuoi:{q:"Ai nhận nuôi?",l:"Người nhận nuôi",t:"nuoi",w:d=>d.quanHe==="Con nuôi"},
 danToc:{q:"Dân tộc gì?",l:"Dân tộc",t:"mot",o:DANTOC},
 tonGiao:{q:"Theo tôn giáo nào?",l:"Tôn giáo",t:"mot",o:TONGIAO},
 dienThoai:{q:"Số điện thoại là bao nhiêu?",l:"Số điện thoại",t:"sdt",vd:"Ví dụ: 0912345678"},
 sdtChinhChu:{q:"Số này có đăng ký đúng tên người đó không?",l:"Số điện thoại chính chủ",t:"co",w:d=>!!d.dienThoai},
 soDinhDanh:{q:"Số căn cước (số định danh) là bao nhiêu?",l:"Số căn cước",t:"cc",h:"Đủ 12 số, ghi trên thẻ căn cước hoặc giấy khai sinh."},
 dinhDanh2:{q:"Đã kích hoạt VNeID mức 2 chưa?",l:"VNeID mức 2",t:"co",c:["Đã kích hoạt","Chưa"]},
 _anh:{q:"Ảnh người này và ảnh căn cước",l:"Ảnh",t:"anh"},
 diHoc:{q:"Hiện có đi học không?",l:"Đi học",t:"mot",o:DIHOC,w:d=>{const a=tuoi(d);return !(a>20)||!!d.diHoc}},
 lopThucTe:{q:"Đang học lớp mấy?",l:"Lớp đang học",t:"lop",h:"Chỉ chọn khi khác với lớp máy tự tính theo tuổi.",w:d=>{const a=tuoi(d);return a>=5&&a<=20&&d.diHoc!=="Đã nghỉ học"&&d.diHoc!=="Chưa đi học"}},
 hocVan:{q:"Học hết lớp nào, cấp nào?",l:"Trình độ học vấn",t:"mot",o:HOCVAN,w:d=>!(tuoi(d)<11)},
 daoTao:{q:"Đã học nghề, học chuyên môn đến đâu?",l:"Trình độ đào tạo",t:"mot",o:DAOTAO,w:d=>!(tuoi(d)<15)},
 ngheNghiep:{q:"Đang làm nghề gì?",l:"Nghề nghiệp",t:"mot",o:NGHE,w:d=>!(tuoi(d)<15)},
 noiLam:{q:"Làm việc ở đâu?",l:"Nơi làm việc",t:"mot",o:NOILAM,w:d=>!(tuoi(d)<15)},
 nhuCau:{q:"Có muốn học nghề gì không?",l:"Muốn học nghề",t:"chu",vd:"Ví dụ: sửa xe máy, nấu ăn",w:d=>!(tuoi(d)<15)},
 lopNghe:{q:"Đã học những lớp nghề nào?",l:"Lớp nghề đã học",t:"ds",them:"Thêm một lớp nghề",w:d=>!(tuoi(d)<15),f:{nghe:{q:"Tên nghề",t:"chu"},nam:{q:"Năm học",t:"so"},trinhDo:{q:"Loại lớp",t:"chon",o:TDNGHE},donVi:{q:"Nơi dạy",t:"chu"},chungChi:{q:"Có chứng chỉ",t:"o"},coViecLam:{q:"Học xong có việc làm",t:"o"}},s:x=>[x.nghe,x.nam].filter(Boolean).join(", ")},
 bhytCo:{q:"Có thẻ bảo hiểm y tế không?",l:"Có thẻ BHYT",t:"mot",o:KO},
 bhytHan:{q:"Thẻ dùng được đến ngày nào?",l:"Hạn thẻ",t:"ngay",w:d=>d.bhytCo==="Có"},
 bhytMa:{q:"Mã số trên thẻ là gì?",l:"Mã số BHYT",t:"chu",w:d=>d.bhytCo==="Có"},
 bhytDT:{q:"Được cấp thẻ theo diện nào?",l:"Diện cấp thẻ",t:"mot",o:BHYTDT,w:d=>d.bhytCo==="Có"},
 bhytNoi:{q:"Khám bệnh ban đầu ở đâu?",l:"Nơi khám ban đầu",t:"chu",vd:"Ví dụ: Trạm Y tế xã",w:d=>d.bhytCo==="Có"},
 ncc:{q:"Có phải người có công không?",l:"Người có công",t:"mot",o:NCC,h:"Không phải thì bỏ trống."},
 nccTyLe:{q:"Tỷ lệ thương tật bao nhiêu phần trăm?",l:"Tỷ lệ tổn thương (%)",t:"so",w:d=>!!d.ncc},
 nccTroCap:{q:"Đang hưởng trợ cấp người có công không?",l:"Trợ cấp người có công",t:"mot",o:KO,w:d=>!!d.ncc},
 btxh:{q:"Có thuộc diện trợ cấp xã hội nào không?",l:"Trợ cấp xã hội",t:"nhieu",o:BTXH,h:"Chọn được nhiều ô. Không thuộc diện nào thì bỏ trống."},
 ktDang:{q:"Khuyết tật về mặt nào?",l:"Dạng khuyết tật",t:"mot",o:KTDANG,w:d=>arr(d.btxh).includes("Người khuyết tật")||!!d.ktDang},
 ktMuc:{q:"Mức độ khuyết tật thế nào?",l:"Mức khuyết tật",t:"mot",o:KTMUC,w:d=>arr(d.btxh).includes("Người khuyết tật")||!!d.ktMuc},
 nvqs:{q:"Nghĩa vụ quân sự đến đâu rồi?",l:"Nghĩa vụ quân sự",t:"mot",o:NVQS},
 doanThe:{q:"Tham gia đoàn, hội nào?",l:"Đoàn, hội",t:"nhieu",o:HOIVIEN},
 chucVu:{q:"Giữ việc gì trong thôn?",l:"Chức vụ ở thôn",t:"nhieu",o:CHUCVU},
 chucSac:{q:"Có phải người uy tín, thầy cúng, trưởng họ không?",l:"Người uy tín, chức sắc",t:"nhieu",o:CHUCSAC},
 dangVien:{q:"Có phải đảng viên không?",l:"Đảng viên",t:"co"},
 ngayVaoDang:{q:"Vào Đảng ngày nào?",l:"Ngày vào Đảng",t:"ngay",n:1,qk:1,w:d=>!!d.dangVien},
 ttDang:{q:"Đang là đảng viên chính thức hay dự bị?",l:"Tình trạng đảng viên",t:"mot",o:TTDANG,w:d=>!!d.dangVien},
 ngayChinhThuc:{q:"Thành đảng viên chính thức ngày nào?",l:"Ngày chính thức",t:"ngay",n:1,qk:1,w:d=>!!d.dangVien&&d.ttDang!=="Dự bị"},
 soTheDang:{q:"Số thẻ đảng viên là bao nhiêu?",l:"Số thẻ đảng viên",t:"chu",w:d=>!!d.dangVien},
 chiBo:{q:"Sinh hoạt ở chi bộ nào?",l:"Chi bộ",t:"chu",w:d=>!!d.dangVien},
 quanChung:{q:"Có phải quần chúng ưu tú đang được bồi dưỡng để vào Đảng không?",l:"Quần chúng ưu tú",t:"co",w:d=>!d.dangVien},
 ngayHocNhanThuc:{q:"Học lớp nhận thức về Đảng ngày nào?",l:"Ngày học lớp nhận thức",t:"ngay",n:1,qk:1,w:d=>!d.dangVien&&!!d.quanChung},
 doanTheGT:{q:"Đoàn, hội nào giới thiệu?",l:"Nơi giới thiệu",t:"mot",o:DOANTHE,w:d=>!d.dangVien&&!!d.quanChung},
 anTT:{q:"Có tiền án, tiền sự hoặc đang chấp hành án không?",l:"Tình trạng",t:"mot",o:ANNINH,h:"Không có thì bỏ trống. Chỉ ghi theo giấy tờ của cơ quan có thẩm quyền."},
 anTD:{q:"Vì hành vi gì?",l:"Hành vi",t:"chu",w:d=>!!d.anTT},
 anHP:{q:"Hình phạt hoặc biện pháp là gì?",l:"Hình phạt, biện pháp",t:"chu",w:d=>!!d.anTT},
 anQD:{q:"Số bản án, quyết định?",l:"Bản án, quyết định",t:"chu",w:d=>!!d.anTT},
 anXong:{q:"Chấp hành xong ngày nào?",l:"Ngày chấp hành xong",t:"ngay",w:d=>!!d.anTT},
 tinhTrang:{q:"Hiện đang ở thôn thế nào?",l:"Cư trú",t:"mot",o:CUTRU,r:1},
 ngayDen:{q:"Đến thôn ngày nào?",l:"Ngày chuyển đến",t:"ngay",qk:1},
 noiDen:{q:"Từ đâu chuyển đến?",l:"Chuyển đến từ",t:"chu"},
 ngayDi:{q:"Đi ngày nào?",l:"Ngày đi",t:"ngay"},
 noiDi:{q:"Đi đến đâu?",l:"Nơi đến",t:"chu",vd:"Ví dụ: Khu công nghiệp Quế Võ, Bắc Ninh"},
 ngayMat:{q:"Mất ngày nào?",l:"Ngày mất",t:"ngay",qk:1,w:d=>d.tinhTrang==="Đã mất"||!!d.ngayMat},
 ghiChu:{q:"Cần ghi thêm điều gì không?",l:"Ghi chú",t:"dai"}
};
/* Hồ sơ hộ */
const CHISO12=["Việc làm","Người phụ thuộc","Bảo hiểm y tế","Dinh dưỡng","Trình độ học của người lớn","Trẻ em đi học","Diện tích nhà ở","Chất lượng nhà ở","Nguồn nước sinh hoạt","Nhà tiêu hợp vệ sinh","Xử lý rác thải","Dịch vụ viễn thông, dịch vụ số"];
const VATNUOI=[["trau","Trâu"],["bo","Bò"],["ngua","Ngựa"],["de","Dê"],["lon","Lợn"],["giaCam","Gà, vịt, ngan"],["cho","Chó, mèo"]];
const FH={
 loaiNha:{q:"Nhà đang ở là loại nào?",l:"Loại nhà",t:"mot",o:LOAINHA},
 dienTich:{q:"Nhà rộng bao nhiêu mét vuông?",l:"Diện tích nhà (m²)",t:"so"},
 nuocSach:{q:"Có nước sinh hoạt hợp vệ sinh không?",l:"Nước hợp vệ sinh",t:"mot",o:COKHONG},
 nhaTieu:{q:"Có nhà tiêu hợp vệ sinh không?",l:"Nhà tiêu hợp vệ sinh",t:"mot",o:COKHONG},
 xuLyRac:{q:"Rác trong nhà xử lý thế nào?",l:"Xử lý rác",t:"mot",o:["Có xe thu gom","Chôn, đốt tại nhà","Vứt ra ngoài","Khác"]},
 coDien:{q:"Có điện lưới không?",l:"Điện lưới",t:"mot",o:COKHONG},
 diDong:{q:"Nhà dùng mạng điện thoại nào?",l:"Mạng điện thoại",t:"nhieu",o:DIDONG},
 songDD:{q:"Sóng điện thoại thế nào?",l:"Sóng điện thoại",t:"mot",o:SONG},
 internet:{q:"Nhà dùng Internet của hãng nào?",l:"Internet",t:"nhieu",o:INTERNET},
 songNet:{q:"Mạng Internet thế nào?",l:"Chất lượng Internet",t:"mot",o:SONG},
 ...Object.fromEntries(VATNUOI.map(([k,l])=>[k,{q:l+": bao nhiêu con?",l,t:"so",g:1}])),
 datRuong:{q:"Đất ruộng bao nhiêu?",l:"Đất ruộng",t:"chu",vd:"Ví dụ: 2000 m²"},
 datNuong:{q:"Đất nương bao nhiêu?",l:"Đất nương",t:"chu",vd:"Ví dụ: 1 ha"},
 datRung:{q:"Đất rừng bao nhiêu?",l:"Đất rừng",t:"chu",vd:"Ví dụ: 1,5 ha"},
 sxkd:{q:"Được công nhận hộ sản xuất, kinh doanh giỏi?",l:"Sản xuất, kinh doanh giỏi",t:"ds",them:"Thêm một lần được công nhận",f:{cap:{q:"Cấp công nhận",t:"chon",o:CAPSX},giaiDoan:{q:"Giai đoạn",t:"chon",o:[periodOf(CY-5),periodOf(CY)]}},s:x=>`${x.cap||""} ${x.giaiDoan||""}`.trim()},
 ngheoLS:{q:"Là hộ nghèo, cận nghèo những năm nào?",l:"Hộ nghèo, cận nghèo",t:"ds",them:"Thêm một năm",h:"Ghi theo quyết định công nhận của xã.",f:{nam:{q:"Năm",t:"so"},dien:{q:"Diện",t:"chon",o:DIENNGHEO}},s:x=>`${x.nam}: ${x.dien}`},
 chiSo12:{q:"Nhà còn thiếu những gì?",l:"Chỉ số còn thiếu",t:"nhieu",o:CHISO12,kk:1,h:"12 chỉ số của chuẩn nghèo 2026 – 2030. Chọn những mục hộ còn thiếu."},
 thieuHut:{q:"Thiếu hụt theo cách ghi cũ",l:"Thiếu hụt (cách ghi cũ)",t:"nhieu",o:THIEUHUT,w:d=>arr(d.thieuHut).length>0},
 nguyenNhan:{q:"Vì sao nhà còn khó khăn?",l:"Nguyên nhân",t:"nhieu",o:NGNGHEO},
 hoTro:{q:"Nhà đã được hỗ trợ những gì?",l:"Đã được hỗ trợ",t:"ds",them:"Thêm một lần hỗ trợ",f:{nam:{q:"Năm",t:"so"},chuongTrinh:{q:"Chương trình",t:"chon",o:HOTRO},noiDung:{q:"Được hỗ trợ gì",t:"chu"},giaTri:{q:"Số tiền (đồng)",t:"tien"}},s:x=>[x.nam,x.noiDung||x.chuongTrinh,x.giaTri?fmtMoney(x.giaTri):""].filter(Boolean).join(" – ")},
 gdvh:{q:"Đạt gia đình văn hóa những năm nào?",l:"Gia đình văn hóa",t:"nhieu",o:[3,2,1,0].map(i=>String(CY-i)),kk:1},
 ghiChu:{q:"Cần ghi thêm điều gì về hộ này?",l:"Ghi chú",t:"dai"}
};
/* Các phần của hồ sơ: [mã, tên, hình, câu hỏi] */
const PHAN=[
 ["cb","Thông tin chính","nguoi",["hoTen","tenKhac","gioiTinh","ngaySinh","quanHe","_bo","_me","_nuoi","danToc","tonGiao","dienThoai","sdtChinhChu"]],
 ["cc","Căn cước và ảnh","the",["soDinhDanh","dinhDanh2","_anh"]],
 ["bh","Thẻ bảo hiểm y tế","yte",["bhytCo","bhytHan","bhytDT","bhytMa","bhytNoi"]],
 ["hv","Học hành, việc làm","hoc",["diHoc","lopThucTe","hocVan","daoTao","ngheNghiep","noiLam","nhuCau","lopNghe"]],
 ["ct","Nơi ở, ghi chú","nha",["tinhTrang","ngayDen","noiDen","ngayDi","noiDi","ngayMat","ghiChu"]],
 ["cs","Trợ cấp, chính sách","tay",["btxh","ktDang","ktMuc","ncc","nccTyLe","nccTroCap"]],
 ["dt","Đoàn hội, việc thôn","hop",["doanThe","chucVu","chucSac"]],
 ["dg","Đảng viên","co",["dangVien","ngayVaoDang","ttDang","ngayChinhThuc","soTheDang","chiBo","quanChung","ngayHocNhanThuc","doanTheGT"]],
 ["nv","Nghĩa vụ quân sự","sao",["nvqs"],p=>p.gioiTinh==="Nam"&&!(tuoi(p)<15)||!!p.nvqs],
 ["at","An ninh (thông tin kín)","khoa",["anTT","anTD","anHP","anQD","anXong"],p=>!(tuoi(p)<14)||!!p.anTT]
];
const PHANH=[
 ["nh","Nhà ở, điện, nước","nha",["loaiNha","dienTich","nuocSach","nhaTieu","xuLyRac","coDien"]],
 ["ng","Hộ nghèo, cận nghèo","tay",["ngheoLS","chiSo12","thieuHut","nguyenNhan"]],
 ["vn","Vật nuôi, đất đai, làm ăn","trau",[...VATNUOI.map(v=>v[0]),"datRuong","datNuong","datRung","sxkd"]],
 ["mg","Điện thoại, Internet","song",["diDong","songDD","internet","songNet"]],
 ["ht","Đã được hỗ trợ","qua",["hoTro"]],
 ["gc","Gia đình văn hóa, ghi chú","but",["gdvh","ghiChu"]]
];
const phanOf=(h,id)=>(h?PHANH:PHAN).find(x=>x[0]===id);
/* Hiện giá trị thành chữ */
function chuNgay(v){return v&&v[0]==="!"?"":v||""}
function giaTri(k,o,h){const f=(h?FH:F)[k];
  if(k==="_bo"||k==="_me"){const w=k.slice(1);if(o[w+"Khong"])return"Không rõ";const q=parentsOf(o)[w];return q?q.ten:""}
  if(k==="_nuoi")return nuoiOf(o).join(", ");
  if(k==="_anh"){const c=["av","t","s"].filter(x=>imgHas(o.id,x));return c.length?c.map(x=>({av:"ảnh người",t:"mặt trước",s:"mặt sau"}[x])).join(", "):""}
  if(k==="lopThucTe")return schoolText(o);
  const v=o[k];if(v==null||v===""||v===false&&f.t!=="co")return"";
  if(f.t==="co")return v===true?(f.c?f.c[0]:"Có"):v===false?(f.c?f.c[1]:"Không"):"";
  if(f.t==="nhieu")return arr(v).join(", ");
  if(f.t==="ds")return (v||[]).map(f.s).filter(Boolean).join("; ");
  if(f.t==="sdt")return fmtPhone(v);if(f.t==="tien")return fmtMoney(v);return String(v)}
/* Bố mẹ, người nuôi: đổi giữa cách lưu và cách hiện trong biểu mẫu */
const chaVao=(p,w)=>p[w+"Khong"]?"kr":p[w+"Id"]&&P.some(x=>x.id===p[w+"Id"])?"id:"+p[w+"Id"]:p[w+"Ten"]?"ten:"+p[w+"Ten"]:"";
function chaRa(p,w,v){const cu=p[w+"Ten"],ns=p[w+"Ns"];for(const s of ["Id","Ten","Ns","Khong"])delete p[w+s];if(!v)return;if(v==="kr")p[w+"Khong"]=true;else if(v.startsWith("id:"))p[w+"Id"]=v.slice(3);else{const t=v.slice(4).trim();if(t){p[w+"Ten"]=t;if(ns&&cu===t)p[w+"Ns"]=ns}}}
const nuoiVao=p=>[1,2].map(i=>p["nuoi"+i+"Id"]&&P.some(x=>x.id===p["nuoi"+i+"Id"])?"id:"+p["nuoi"+i+"Id"]:p["nuoi"+i+"Ten"]?"ten:"+p["nuoi"+i+"Ten"]:"").filter(Boolean);
function nuoiRa(p,L){for(const i of [1,2]){delete p["nuoi"+i+"Id"];delete p["nuoi"+i+"Ten"];const v=(L||[])[i-1];if(!v)continue;if(v.startsWith("id:"))p["nuoi"+i+"Id"]=v.slice(3);else if(v.slice(4).trim())p["nuoi"+i+"Ten"]=v.slice(4).trim()}}
