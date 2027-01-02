/* ---------- Tạo hộ thử: DỮ LIỆU GIẢ ĐỊNH (họ tên ghép ngẫu nhiên, số định danh, điện thoại, BHYT, bản án do máy tự sinh – không phải dữ liệu thật) ---------- */
// Có đủ các tình huống như thôn thật để xem thử trang chuyên đề, cảnh báo, bộ lọc, xuất Excel
const DEMO_HO=90,DEMO_NOTE="Hộ thử – dữ liệu giả định";
// Hộ thử: có dấu demo hoặc ghi chú hộ thử (sau khi xuất, nhập Excel vẫn nhận ra)
const demoHos=()=>Object.keys(HH).filter(h=>HH[h]&&(HH[h].demo||String(HH[h].ghiChu||"").startsWith(DEMO_NOTE)));
function demoBuild(codes){
  let sd=2026;const R=()=>{sd=(sd+0x6D2B79F5)|0;let t=Math.imul(sd^(sd>>>15),1|sd);t=(t+Math.imul(t^(t>>>7),61|t))^t;return((t^(t>>>14))>>>0)/4294967296};
  const ri=(a,b)=>a+Math.floor(R()*(b-a+1)),pk=L=>L[Math.floor(R()*L.length)],ch=x=>R()<x;
  const T=new Date(CY,TODAY.getMonth(),TODAY.getDate()),doy=Math.round((T-new Date(CY,0,1))/864e5);
  const dO=(n,m)=>fmtD(new Date(CY,TODAY.getMonth()+(m||0),TODAY.getDate()+n));   // cách hôm nay n ngày, m tháng
  const nsA=a=>fmtD(a<1?new Date(CY-a,0,1+ri(0,Math.max(0,doy-1))):new Date(CY-a,TODAY.getMonth(),TODAY.getDate()-ri(0,364)));   // đúng a tuổi; trẻ dưới 1 tuổi sinh trong năm nay
  const nsY=y=>fmtD(new Date(y,0,1+ri(0,363)));                                      // ngày bất kỳ trong năm y
  const NM={"Mông":{ho:["Giàng","Thào","Sùng","Vàng","Lý","Hầu","Lù","Mua","Sần","Cháng"],nam:["A Páo","Seo Chứ","A Sử","Seo Lử","A Dình","Seo Pao","A Chảo","Văn Sử","A Lềnh","Seo Vần","A Phử","Mí Chư","A Tủa","Seo Dình","A Chứ","Văn Dế"],nu:["Thị Mỷ","Thị Dua","Thị Sung","Thị Pà","Thị Mai","Thị Chở","Thị Lan","Thị Sênh","Thị Dế","Thị Sủ","Thị Ninh","Thị Vư","Thị Súa","Thị Tráng"]},
    "Hà Nhì":{ho:["Chu","Phu","Lò","Ly","Pờ","Sừ","Tráng","Chà"],nam:["Xá Chừ","A Phìn","Chà Lự","Mý Xá","Gò Xá","Lỳ Chà","Văn Hừ","Lù Xá","Hừ Gơ","Chừ Lỳ","Phạ Sạ"],nu:["Thị Mừ","Thị Gơ","Thị Lý","Thị Chừ","Thị Pừ","Mý Sá","Thị Sợ","Thị Xá","Thị Gố","Thị Lù"]},
    "Dao":{ho:["Tẩn","Phàn","Chảo","Lý","Triệu","Đặng"],nam:["Láo San","Kiều Phây","A Lở","Văn Quẩy","Phù Sành","Chòi Pú","Lở Lìn","Kiềm Phin"],nu:["Thị Mẩy","Lở Mẩy","Thị Chạn","Thị Xuân","Thị Phây","Thị Mùi","Thị Kiều"]},
    "Giáy":{ho:["Lương","Hoàng","Vương"],nam:["Văn Thắng","Văn Phúc","Văn Lìn"],nu:["Thị Hoa","Thị Thoa","Thị Lìn"]},
    "Kinh":{ho:["Nguyễn","Trần","Phạm","Hoàng","Vũ"],nam:["Văn Hùng","Đức Anh","Quang Minh"],nu:["Thị Hương","Thu Trang","Thị Hằng","Minh Thu"]}};
  const nm=(dt,g,ho)=>`${ho||pk(NM[dt].ho)} ${pk(g==="Nam"?NM[dt].nam:NM[dt].nu)}`;
  const other=(dt,sur)=>pk(NM[dt].ho.filter(x=>x!==sur));
  const L=[],H={};let ci=0,k=0;
  const NMH={};const uname=(ho,dt,g,s)=>{const u=NMH[ho]||(NMH[ho]=new Set());let n=nm(dt,g,s);for(let i=0;i<12&&u.has(n);i++)n=nm(dt,g,s);u.add(n);return n};  // không trùng tên trong cùng hộ
  const P_=(ho,dt,q,g,a,o)=>{o=o||{};const p={id:uid()+(k++).toString(36),maHo:ho,hoTen:o.hoTen||uname(ho,dt,g,o.ho),ngaySinh:o.ya!=null?nsY(CY-o.ya):nsA(a),gioiTinh:g,quanHe:q,danToc:dt,tinhTrang:"Thường trú",...o};delete p.ho;delete p.ya;L.push(p);return p};
  // Hộ: s={h:[giới,tuổi,{…}], w:[tuổi,{…}] (vợ/chồng), k:[[giới,tuổi,{…}]] (con), hh:{…} (hồ sơ hộ; _st: N nghèo, C cận nghèo, T mới thoát, X thoát nghèo trước đó)}
  const fam=(dt,s)=>{const ho=codes[ci++],sur=pk(NM[dt].ho),[hg,ha,ho_]=s.h;
    const h=P_(ho,dt,"Chủ hộ",hg,ha,{ho:hg==="Nam"?sur:other(dt,sur),...ho_});let w=null;
    if(s.w){const [wa,wo]=s.w,wg=hg==="Nam"?"Nữ":"Nam",wdt=(wo&&wo.danToc)||dt;w=P_(ho,wdt,hg==="Nam"?"Vợ":"Chồng",wg,wa,{ho:wg==="Nam"?sur:other(wdt,sur),...wo})}
    const f={ho,dt,sur,h,w,bo:hg==="Nam"?h:(w&&w.gioiTinh==="Nam"?w:null),me:hg==="Nữ"?h:(w&&w.gioiTinh==="Nữ"?w:null)};
    H[ho]={...(s.hh||{})};f.K=(s.k||[]).map(([g,a,o])=>con(f,g,a,o));return f};
  const add=(f,q,g,a,o)=>P_(f.ho,(o&&o.danToc)||f.dt,q,g,a,{...(o&&o.ho?{}:{ho:other(f.dt,f.sur)}),...o});
  const con=(f,g,a,o)=>add(f,"Con",g,a,{ho:f.sur,...(f.bo?{boId:f.bo.id}:{boKhong:true}),...(f.me?{meId:f.me.id}:{meKhong:true}),...o});
  // Con trai, con dâu và các cháu
  const capDau=(f,sa,da,kids,so,dao)=>{const s=con(f,"Nam",sa,so),d=add(f,"Con dâu","Nữ",da,dao);return{s,d,c:kids.map(([g,a,o])=>add(f,"Cháu",g,a,{ho:f.sur,boId:s.id,meId:d.id,...o}))}};
  const kidList=(n,mx)=>{const r=[];if(mx<0)return r;let a=ri(Math.max(0,mx-6),mx);for(let i=0;i<n&&a>=0;i++){r.push([ch(.5)?"Nam":"Nữ",a]);a-=ri(2,4)}return r};
  const DV=(y,o)=>({dangVien:true,ngayVaoDang:nsY(y),ttDang:"Chính thức",...o});
  const QD=(s,y)=>`${s}/${y}/HS-ST (giả định)`;
  const B={};

  /* ===== 40 hộ có tình huống riêng ===== */
  // 1. Bí thư chi bộ: 30 năm tuổi Đảng (Huy hiệu), con trai 17 tuổi chưa đăng ký NVQS, con gái 14 tuổi làm căn cước; hộ SXKD giỏi
  B.bt=fam("Mông",{h:["Nam",52,{...DV(CY-30),chucVu:["Bí thư chi bộ"],chucSac:["Người có uy tín"],doanThe:["Hội Nông dân","Hội Cựu chiến binh"],nvqs:"Đã hoàn thành NVQS",hocVan:"Tốt nghiệp THPT",daoTao:"Trung cấp"}],
    w:[49,{...DV(CY-12),chucVu:["Chi hội trưởng Hội Phụ nữ"]}],
    k:[["Nam",21,{diHoc:"Đang đi học",ngheNghiep:"Học sinh, sinh viên",nvqs:"Tạm hoãn",ghiChu:"Sinh viên cao đẳng tại Lào Cai"}],["Nam",0,{ya:17,nvqs:"Chưa đăng ký"}],["Nữ",0,{ya:14}]],
    hh:{loaiNha:"Kiên cố",internet:["VNPT"],songNet:"Mạnh",sxkd:[{cap:"Cấp xã",giaiDoan:periodOf(CY-5)},{cap:"Cấp tỉnh",giaiDoan:CUR_GD}]}});
  // 2. Trưởng thôn làm homestay; con gái tạm vắng đi làm công nhân; giáo viên tạm trú ở nhờ
  B.tt=fam("Hà Nhì",{h:["Nam",44,{...DV(CY-16),chucVu:["Trưởng thôn","Phó Bí thư chi bộ","Tổ công nghệ số cộng đồng"],ngheNghiep:"Buôn bán, dịch vụ",daoTao:"Trung cấp",lopNghe:[{nghe:"Du lịch cộng đồng, homestay",nam:String(CY-2),trinhDo:"Dưới 3 tháng",donVi:"UBND xã",chungChi:true,coViecLam:true}]}],
    w:[40,{chucVu:["Nhân viên y tế thôn bản"],ngheNghiep:"Buôn bán, dịch vụ"}],
    k:[["Nữ",19,{tinhTrang:"Tạm vắng",diHoc:"Đã nghỉ học",ngheNghiep:"Công nhân",noiLam:"Ngoài tỉnh",ngayDi:dO(-200),noiDi:"Khu công nghiệp Quế Võ, Bắc Ninh"}],["Nam",11],["Nữ",6]],
    hh:{loaiNha:"Kiên cố",internet:["Viettel"],songNet:"Mạnh",sxkd:[{cap:"Cấp tỉnh",giaiDoan:periodOf(CY-5)}],ghiChu:"Kinh doanh homestay"}});
  add(B.tt,"Khác","Nữ",27,{danToc:"Kinh",ho:pk(NM.Kinh.ho),tinhTrang:"Tạm trú",ngheNghiep:"Cán bộ, công chức, viên chức",noiLam:"Tại xã",daoTao:"Đại học",hocVan:"Tốt nghiệp THPT",ngayDen:dO(-40),noiDen:"phường Cam Đường, tỉnh Lào Cai",ghiChu:"Giáo viên điểm trường, ở nhờ"});
  // 3. Đảng viên dự bị đã quá 12 tháng chưa chuyển chính thức
  fam("Mông",{h:["Nam",31,{dangVien:true,ngayVaoDang:dO(0,-14),ttDang:"Dự bị",chucVu:["Phó Trưởng thôn"]}],w:[28],k:[["Nam",6],["Nữ",3]]});
  // 4. Đảng viên dự bị sắp hết 12 tháng (trong 60 ngày)
  fam("Dao",{h:["Nam",27,{dangVien:true,ngayVaoDang:dO(30,-12),ttDang:"Dự bị",chucVu:["Bí thư Chi đoàn"]}],w:[24],k:[["Nữ",2]]});
  // 5. Đảng viên chưa nhập ngày vào Đảng; quần chúng ưu tú đã học lớp nhận thức; con đang tại ngũ; con 15 tuổi ghi NVQS không khớp tuổi
  fam("Mông",{h:["Nam",50,{dangVien:true,ttDang:"Chính thức",chucVu:["Trưởng ban công tác Mặt trận"]}],w:[47],
    k:[["Nữ",24,{quanChung:true,ngayHocNhanThuc:dO(-150),doanTheGT:"Đoàn Thanh niên",doanThe:["Đoàn Thanh niên","Hội Liên hiệp Phụ nữ"]}],["Nam",21,{nvqs:"Đang tại ngũ",ghiChu:`Nhập ngũ tháng 02/${CY}`}],["Nam",0,{ya:15,nvqs:"Đã đăng ký"}]]});
  // 6. Cựu chiến binh 40 năm tuổi Đảng, người hoạt động kháng chiến, miễn sinh hoạt; 3 thế hệ
  B.ccb=fam("Mông",{h:["Nam",0,{ya:78,...DV(CY-40,{ttDang:"Miễn sinh hoạt"}),ncc:"Người hoạt động kháng chiến",nccTroCap:"Có",doanThe:["Hội Cựu chiến binh","Hội Người cao tuổi"]}],w:[0,{ya:74}]});
  capDau(B.ccb,45,42,[["Nam",20],["Nữ",15],["Nam",12],["Nữ",8]],{...DV(CY-20),chucVu:["Chi hội trưởng Hội Nông dân"]});
  // 7. Thương binh 45 năm tuổi Đảng; vợ tròn 60 tuổi (đổi căn cước); con gái là quần chúng ưu tú chưa học lớp nhận thức
  fam("Hà Nhì",{h:["Nam",63,{ncc:"Thương binh",nccTyLe:"41",nccTroCap:"Có",...DV(CY-45),chucVu:["Chi hội trưởng Hội Cựu chiến binh"],doanThe:["Hội Cựu chiến binh"]}],w:[0,{ya:60}],
    k:[["Nam",30,{nvqs:"Đã hoàn thành NVQS",ngheNghiep:"Lao động tự do",lopNghe:[{nghe:"Sửa chữa máy nông nghiệp",nam:String(CY-3),trinhDo:"Sơ cấp",donVi:"Trung tâm GDNN – GDTX",chungChi:true,coViecLam:true}]}],["Nữ",26,{quanChung:true,doanTheGT:"Hội Liên hiệp Phụ nữ"}]]});
  // 8. Thân nhân liệt sĩ tròn 70 tuổi, sống cùng gia đình con trai
  B.ls=fam("Mông",{h:["Nữ",0,{ya:70,ncc:"Thân nhân liệt sĩ",nccTroCap:"Có",ghiChu:"Chồng là liệt sĩ"}],hh:{_st:"C"}});
  capDau(B.ls,46,41,[["Nam",19],["Nữ",14],["Nam",9]]);
  // 9. Hộ neo đơn 2 ông bà; ông tròn 75 tuổi nhiễm chất độc hóa học, chưa ghi nhận trợ cấp xã hội
  fam("Dao",{h:["Nam",75,{ya:75,ncc:"Người hoạt động kháng chiến bị nhiễm chất độc hóa học",nccTroCap:"Có",btxh:[]}],w:[71],hh:{_st:"C"}});
  // 10. Bệnh binh; con khuyết tật thần kinh mức nặng; con gái đã lấy chồng chuyển đi
  fam("Mông",{h:["Nam",68,{ncc:"Bệnh binh",nccTyLe:"61",nccTroCap:"Có"}],w:[66],
    k:[["Nam",35,{btxh:["Người khuyết tật"],ktDang:"Thần kinh, tâm thần",ktMuc:"Nặng",ngheNghiep:"",nvqs:"Miễn"}],["Nữ",30,{tinhTrang:"Đã chuyển đi",ngayDi:dO(-500),noiDi:"xã Trịnh Tường (lấy chồng)"}]],hh:{_st:"C"}});
  // 11. Hộ nghèo có trẻ khuyết tật chưa ghi mức độ
  fam("Hà Nhì",{h:["Nam",36],w:[33],k:[["Nam",12],["Nữ",9,{btxh:["Người khuyết tật"],ktDang:"Vận động",ktMuc:""}]],hh:{_st:"N",nguyenNhan:["Ốm đau, bệnh tật","Thiếu vốn"]}});
  // 12. Trẻ mồ côi làm chủ hộ (17 tuổi) nuôi em; nghỉ học; nhà tạm được hỗ trợ xóa nhà tạm
  {const f=fam("Hà Nhì",{h:["Nữ",17,{btxh:["Trẻ mồ côi"],diHoc:"Đã nghỉ học",ngheNghiep:"Làm nông, lâm nghiệp",ghiChu:"Bố mẹ đều đã mất"}],
    hh:{_st:"N",loaiNha:"Nhà tạm, dột nát",nguyenNhan:["Thiếu lao động","Thiếu vốn"],hoTro:[{nam:String(CY),chuongTrinh:"Xóa nhà tạm, nhà dột nát",noiDung:"Hỗ trợ làm nhà mới",giaTri:"60000000"}]}});
   add(f,"Anh, chị, em","Nam",12,{ho:f.h.hoTen.split(" ")[0],btxh:["Trẻ mồ côi"]})}
  // 13. Mẹ đơn thân hộ nghèo, chưa có thẻ BHYT; con 10 tuổi bỏ học
  fam("Mông",{h:["Nữ",34,{btxh:["Người đơn thân nuôi con thuộc hộ nghèo"],bhytCo:"Không"}],k:[["Nam",10,{diHoc:"Đã nghỉ học"}],["Nữ",7],["Nữ",4]],
    hh:{_st:"N",loaiNha:"Nhà tạm, dột nát",nguyenNhan:["Thiếu lao động","Thiếu đất sản xuất"],thieuHut:["Nhà ở","Nước sạch, vệ sinh"]}});
  // 14. Bà nuôi 2 cháu, bố mẹ cháu không sống trong hộ – hộ không có người trong độ tuổi lao động
  {const f=fam("Dao",{h:["Nữ",67],hh:{_st:"C"}}),bo=nm("Dao","Nam",f.h.hoTen.split(" ")[0]),me=nm("Dao","Nữ"),bn=nsY(CY-38),mn=nsY(CY-35);
   for(const [g,a] of [["Nữ",12],["Nam",9]])add(f,"Cháu",g,a,{ho:f.h.hoTen.split(" ")[0],boTen:bo,boNs:bn,meTen:me,meNs:mn,ghiChu:"Bố mẹ đi làm ăn xa, đã chuyển khẩu"})}
  // 15. Chủ hộ đã mất – hộ chưa có chủ hộ mới
  fam("Mông",{h:["Nam",61,{tinhTrang:"Đã mất",ngayMat:dO(-75),ghiChu:"Cần cập nhật chủ hộ mới"}],w:[58],k:[["Nam",30],["Nữ",25]],hh:{_st:"N"}});
  // 16. Hộ có 2 người cùng ghi “Chủ hộ” (em trai chưa tách hộ)
  {const f=fam("Mông",{h:["Nam",40,{chucVu:["Lực lượng an ninh cơ sở"]}],w:[37],k:[["Nam",14],["Nữ",11]]});add(f,"Chủ hộ","Nam",36,{ho:f.sur,ghiChu:"Em trai chủ hộ, chưa làm thủ tục tách hộ"})}
  // 17. Ghi “Con” nhưng lớn tuổi hơn chủ hộ
  {const f=fam("Dao",{h:["Nam",33],w:[30],k:[["Nam",8]]});add(f,"Con","Nam",35,{ho:f.sur,boKhong:true,meKhong:true,ghiChu:"Kiểm tra lại quan hệ (có thể là anh trai chủ hộ)"})}
  // 18. Nghi tảo hôn: con dâu 17 tuổi sinh con lúc 16, con trai 19 tuổi; cháu chưa có thẻ BHYT
  {const f=fam("Mông",{h:["Nam",48],w:[45],k:[["Nữ",13]],hh:{_st:"N"}});const s=con(f,"Nam",19,{nvqs:"Chưa đăng ký",diHoc:"Đã nghỉ học",ngheNghiep:"Làm nông, lâm nghiệp"});
   const d=add(f,"Con dâu","Nữ",17,{diHoc:"Đã nghỉ học",ngayDen:dO(-420),noiDen:"xã A Mú Sung"});add(f,"Cháu","Nam",0,{ho:f.sur,ngaySinh:dO(-200),boId:s.id,meId:d.id,bhytCo:"Không"})}
  // 19. Chủ hộ 19 tuổi đã có vợ (nghi tảo hôn)
  fam("Hà Nhì",{h:["Nam",19,{nvqs:"Đã đăng ký",ghiChu:"Tách hộ từ hộ bố mẹ"}],w:[18]});
  // 20. Ở rể: con rể 19 tuổi (nghi tảo hôn)
  {const f=fam("Mông",{h:["Nam",50],w:[47],k:[["Nữ",20],["Nam",16],["Nữ",12]]});add(f,"Con rể","Nam",19,{ngayDen:dO(-100),noiDen:"thôn khác trong xã",nvqs:"Đã đăng ký"})}
  // 21. Chủ hộ tạm vắng đi làm công nhân (đảng viên sinh hoạt tạm thời nơi khác); em trai đi xuất khẩu lao động
  {const f=fam("Mông",{h:["Nam",38,{tinhTrang:"Tạm vắng",ngheNghiep:"Công nhân",noiLam:"Ngoài tỉnh",ngayDi:dO(-150),noiDi:"Bắc Ninh",...DV(CY-8,{ttDang:"Sinh hoạt tạm thời nơi khác"})}],w:[36],k:[["Nữ",15],["Nam",11],["Nữ",7]],hh:{_st:"C"}});
   add(f,"Anh, chị, em","Nam",29,{ho:f.sur,tinhTrang:"Tạm vắng",ngheNghiep:"Lao động tự do",noiLam:"Nước ngoài (xuất khẩu lao động)",ngayDi:dO(-400),noiDi:"Hàn Quốc",nvqs:"Đã hoàn thành NVQS"})}
  // 22. Người đang chấp hành án treo nhưng tạm vắng
  fam("Dao",{h:["Nam",52],w:[50],k:[["Nam",29,{anTT:"Đang chấp hành án treo",anTD:"Trộm cắp tài sản",anHP:"09 tháng tù cho hưởng án treo, thử thách 18 tháng",anQD:QD("21",CY-1),tinhTrang:"Tạm vắng",ngayDi:dO(-30),noiDi:"phường Lào Cai",nvqs:"Đã hoàn thành NVQS"}],["Nữ",22]],hh:{_st:"X"}});
  // 23. Chấp hành xong án phạt tù trong 12 tháng gần đây, chưa có việc làm, có nhu cầu học nghề
  fam("Mông",{h:["Nam",35,{anTT:"Đã chấp hành xong án phạt tù, đang tái hòa nhập",anTD:"Vận chuyển trái phép hàng hóa qua biên giới",anHP:"02 năm tù",anQD:QD("05",CY-3),anXong:dO(-120),ngheNghiep:"Chưa có việc làm",nhuCau:"Sửa chữa xe máy"}],w:[32],k:[["Nữ",10],["Nam",7]],hh:{_st:"N"}});
  // 24. Cải tạo không giam giữ; con có tiền sự chưa ghi hành vi; con đang bị giáo dục tại xã
  fam("Hà Nhì",{h:["Nam",46,{anTT:"Đang chấp hành án cải tạo không giam giữ",anTD:"Vi phạm quy định về khai thác, bảo vệ rừng",anHP:"12 tháng cải tạo không giam giữ",anQD:QD("12",CY)}],w:[43],
    k:[["Nam",24,{anTT:"Có tiền sự (còn trong thời hạn)",anTD:""}],["Nam",22,{anTT:"Đang bị áp dụng biện pháp giáo dục tại xã",anTD:"Gây rối trật tự công cộng",anQD:"Quyết định số 15/QĐ-UBND (giả định)"}],["Nữ",17]]});
  // 25. BHYT: thẻ đã hết hạn, sắp hết hạn, chưa nhập hạn; trẻ 3 tuổi chưa có thẻ
  fam("Mông",{h:["Nam",41,{bhytHan:dO(-20)}],w:[38,{bhytHan:dO(15)}],k:[["Nam",16,{bhytHan:""}],["Nam",9],["Nữ",3,{bhytCo:"Không"}]],hh:{_st:"C"}});
  // 26. Thầy cúng, trưởng dòng họ; mẹ tròn 95 tuổi
  {const f=fam("Hà Nhì",{h:["Nam",66,{chucSac:["Thầy cúng","Trưởng dòng họ"]}],w:[63]});capDau(f,35,31,[["Nam",10],["Nữ",6],["Nam",2]]);add(f,"Mẹ","Nữ",0,{ya:95})}
  // 27. Thầy mo, người có uy tín tròn 80 tuổi; 3 thế hệ
  {const f=fam("Mông",{h:["Nam",0,{ya:80,chucSac:["Thầy mo","Người có uy tín"]}],w:[0,{ya:76}]});capDau(f,50,47,[["Nữ",22],["Nam",18]])}
  // 28. Sống cùng bố tròn 70 tuổi và mẹ
  {const f=fam("Mông",{h:["Nam",35],w:[32],k:[["Nam",12],["Nữ",8],["Nam",4]]});add(f,"Bố","Nam",0,{ya:70,ho:f.sur});add(f,"Mẹ","Nữ",66)}
  // 29. Sống cùng bà tròn 85 tuổi và ông tròn 90 tuổi (55 năm tuổi Đảng)
  {const f=fam("Dao",{h:["Nam",28],w:[25],k:[["Nam",5],["Nữ",2]]});add(f,"Bà","Nữ",0,{ya:85});add(f,"Ông","Nam",0,{ya:90,ho:f.sur,...DV(CY-55,{ttDang:"Miễn sinh hoạt"})})}
  // 30. Con nuôi
  {const f=fam("Hà Nhì",{h:["Nam",45],w:[42],k:[["Nam",18]]});add(f,"Con nuôi","Nữ",8,{ho:f.sur,nuoi1Id:f.h.id,nuoi2Id:f.w.id})}
  // 31, 32. Có thể trùng người: con gái đã lấy chồng sang hộ khác nhưng chưa xóa ở hộ bố mẹ
  {const f=fam("Mông",{h:["Nam",49],w:[46],k:[["Nam",17]]});const c=con(f,"Nữ",21);
   const g=fam("Mông",{h:["Nam",24],w:[21,{hoTen:c.hoTen,ngaySinh:c.ngaySinh,ngayDen:dO(-90),noiDen:"Cùng thôn"}]});c.ghiChu="Đã lấy chồng, chưa cập nhật";}
  // 33, 34. Hai người trùng họ tên, cùng năm sinh – phân biệt bằng tên gọi khác (không báo trùng)
  fam("Mông",{h:["Nam",0,{hoTen:"Giàng A Páo",ngaySinh:String(CY-46),tenKhac:"Páo Lớn"}],w:[44],k:[["Nữ",20],["Nam",16]]});
  fam("Mông",{h:["Nam",0,{hoTen:"Giàng A Páo",ngaySinh:String(CY-46),tenKhac:"Páo Đầu Bản"}],w:[40],k:[["Nam",13],["Nữ",9]]});
  // 35. Dữ liệu nhập sai: điện thoại sai, số định danh thiếu số và trùng, ngày sinh không có thật, thiếu tôn giáo, thiếu bố mẹ
  B.sai=fam("Mông",{h:["Nam",39,{dienThoai:"09123456"}],w:[36,{soDinhDanh:"01030300456"}],k:[["Nam",0,{ngaySinh:`31/02/${CY-14}`}],["Nữ",10,{tonGiao:""}],["Nữ",6,{boId:"",meId:""}]]});
  // 36. Hộ mới thoát nghèo, được hỗ trợ sinh kế, nhà đại đoàn kết; danh hiệu SXKD ghi sai giai đoạn
  fam("Hà Nhì",{h:["Nam",42],w:[40],k:[["Nữ",17],["Nam",13]],hh:{_st:"T",sxkd:[{cap:"Cấp xã",giaiDoan:String(CY-3)}],
    hoTro:[{nam:String(CY-2),chuongTrinh:"Chương trình MTQG giảm nghèo bền vững",noiDung:"Hỗ trợ 02 con bò sinh sản",giaTri:"30000000"},{nam:String(CY-1),chuongTrinh:"Nhà đại đoàn kết",noiDung:"Hỗ trợ làm nhà",giaTri:"50000000"}]}});
  // 37. Lao động trên 35 tuổi và thanh niên chưa có việc làm; con gái nghỉ học ở độ tuổi THPT
  fam("Dao",{h:["Nam",44,{ngheNghiep:"Chưa có việc làm",nhuCau:"Trồng dược liệu"}],w:[40,{lopNghe:[{nghe:"Thêu thổ cẩm",nam:String(CY-1),trinhDo:"Dưới 3 tháng",donVi:"Hội Liên hiệp Phụ nữ xã",chungChi:true,coViecLam:true}]}],
    k:[["Nam",20,{ngheNghiep:"Chưa có việc làm",nhuCau:"Lái xe ô tô",nvqs:"Đã đăng ký"}],["Nữ",17,{diHoc:"Đã nghỉ học",ngheNghiep:"Làm nông, lâm nghiệp"}]],hh:{_st:"N"}});
  // 38. Theo đạo Tin lành; con học chậm 1 lớp (đã chọn lớp thực tế)
  fam("Mông",{h:["Nam",37],w:[34],k:[["Nam",0,{ngaySinh:nsY(SY-10),diHoc:"Đang đi học",lopThucTe:4,namHocGhi:SY}],["Nữ",6]],hh:{_tg:"Tin lành"}});
  // 39. Vợ chồng công chức, viên chức (vợ người Giáy)
  fam("Mông",{h:["Nam",33,{ngheNghiep:"Cán bộ, công chức, viên chức",noiLam:"Tại xã",daoTao:"Đại học",hocVan:"Tốt nghiệp THPT",...DV(CY-6),ghiChu:"Công chức UBND xã"}],
    w:[30,{danToc:"Giáy",ngheNghiep:"Cán bộ, công chức, viên chức",noiLam:"Tại xã",daoTao:"Cao đẳng",hocVan:"Tốt nghiệp THPT",ghiChu:"Giáo viên mầm non"}],k:[["Nữ",7],["Nam",4]],hh:{loaiNha:"Kiên cố",internet:["FPT"],songNet:"Mạnh"}});
  // 40. Cán bộ hưu trí
  fam("Hà Nhì",{h:["Nam",64,{ngheNghiep:"Hưu trí",...DV(CY-35),doanThe:["Hội Người cao tuổi","Hội Cựu chiến binh"]}],w:[61],k:[["Nữ",28]],hh:{loaiNha:"Kiên cố"}});

  /* ===== Các hộ còn lại: sinh ngẫu nhiên theo cơ cấu thôn vùng cao ===== */
  while(ci<codes.length){const dt=pk(["Mông","Mông","Mông","Mông","Mông","Mông","Hà Nhì","Hà Nhì","Hà Nhì","Dao","Dao"]),r=R(),x=R();
    const hh={_g:1,_st:x<.2?"N":x<.36?"C":x<.45?"T":x<.5?"X":"",_tg:dt==="Mông"&&ch(.1)?"Tin lành":""};let f;
    if(r<.42){const ha=ri(24,58),wa=Math.max(19,ha-ri(0,6));f=fam(dt,{h:["Nam",ha],w:[wa],k:kidList(ri(1,5),Math.min(wa-19,ha-21)),hh})}
    else if(r<.62){const ha=ri(55,72),wa=ha-ri(0,6);f=fam(dt,{h:["Nam",ha],w:[wa],k:ch(.35)?[[ch(.5)?"Nam":"Nữ",ri(18,22)]]:[],hh});const sa=ri(24,Math.min(38,wa-20)),da=Math.max(19,sa-ri(0,5));capDau(f,sa,da,kidList(ri(1,4),Math.min(da-19,sa-21)))}
    else if(r<.74){const ha=ri(30,50),wa=Math.max(19,ha-ri(0,5));f=fam(dt,{h:["Nam",ha],w:[wa],k:kidList(ri(1,4),Math.min(wa-19,ha-21)),hh});if(ch(.7))add(f,"Mẹ","Nữ",ha+ri(20,30));else add(f,"Bố","Nam",ha+ri(22,32),{ho:f.sur})}
    else if(r<.84){const ha=ri(38,66);f=fam(dt,{h:["Nữ",ha,{ghiChu:"Chồng đã mất"}],k:kidList(ri(1,4),Math.min(ha-19,30)),hh})}
    else if(r<.9){const ha=ri(62,82),hg=ch(.5)?"Nam":"Nữ";f=fam(dt,{h:[hg,ha],w:ch(.5)?[hg==="Nam"?ha-ri(0,5):ha+ri(0,5)]:null,hh})}
    else{const ha=ri(21,27),wa=ri(19,ha);f=fam(dt,{h:["Nam",ha,{ghiChu:"Tách hộ từ hộ bố mẹ"}],w:[wa],k:wa>=20&&ha>=22?[[ch(.5)?"Nam":"Nữ",ri(0,1)]]:[],hh})}}

  /* ===== Bổ sung các trường còn lại theo độ tuổi, hoàn cảnh ===== */
  const def=(p,f,v)=>{if(p[f]===undefined)p[f]=typeof v==="function"?v():v};
  const BHH=`31/12/${TODAY.getMonth()<=10?CY:CY+1}`,MA={"Hộ nghèo":"HN","Hộ cận nghèo":"CN","Trẻ em dưới 6 tuổi":"TE","Người có công":"CC","Cán bộ, công chức, viên chức":"HC","Học sinh, sinh viên":"HS"};
  const NGHEHOC=[["Trồng, chăm sóc thảo quả, dược liệu","Trung tâm GDNN – GDTX"],["Chăn nuôi, thú y","Trung tâm GDNN – GDTX"],["Thêu thổ cẩm","Hội Liên hiệp Phụ nữ xã"],["Du lịch cộng đồng, homestay","UBND xã"],["May công nghiệp","Doanh nghiệp tuyển dụng"],["Sửa chữa xe máy","Trung tâm GDNN – GDTX"]];
  let sq=1,sp=1,sb=1;
  for(const p of L){const h=H[p.maHo]||{},a=ageOf(p),ya=yearAge(p);def(p,"tonGiao",h._tg||"Không");p.capNhat=todayStr;if(a==null||a<0)continue;
    if(h._g&&p.quanHe==="Con"&&a>=18&&a<=30&&p.tinhTrang==="Thường trú"&&ch(.15)){p.tinhTrang="Tạm vắng";p.ngheNghiep="Công nhân";p.noiLam="Ngoài tỉnh";p.ngayDi=dO(-ri(30,700));p.noiDi=pk(["Bắc Ninh","Bắc Giang","Thái Nguyên","Hà Nội","Bình Dương"])}
    const live=isActive(p);
    def(p,"diHoc",a>=3&&a<=20?((a<=17&&!(a>=15&&ch(.08)))||(a>=18&&ch(.15))?"Đang đi học":"Đã nghỉ học"):(a>20&&a<=22&&ch(.12)?"Đang đi học":""));
    const hoc=p.diHoc==="Đang đi học";
    if(a>=15&&!hoc)def(p,"hocVan",()=>pk(a>=60?["Không biết chữ","Không biết chữ","Biết chữ (chưa TN tiểu học)","Tốt nghiệp tiểu học"]:a>=40?["Biết chữ (chưa TN tiểu học)","Tốt nghiệp tiểu học","Tốt nghiệp THCS"]:["Tốt nghiệp THCS","Tốt nghiệp THCS","Tốt nghiệp THPT","Tốt nghiệp tiểu học"]));
    if(a>=18)def(p,"daoTao",()=>ch(.85)?"Chưa qua đào tạo":pk(["Sơ cấp","Trung cấp","Cao đẳng"]));
    if(a>=15)def(p,"ngheNghiep",()=>hoc?"Học sinh, sinh viên":a>=70?"":a>=60?"Làm nông, lâm nghiệp":h._g&&ch(.03)?"Chưa có việc làm":pk(["Làm nông, lâm nghiệp","Làm nông, lâm nghiệp","Làm nông, lâm nghiệp","Làm nông, lâm nghiệp","Làm nông, lâm nghiệp","Làm nông, lâm nghiệp","Lao động tự do","Buôn bán, dịch vụ",p.gioiTinh==="Nữ"?"Nội trợ":"Làm nông, lâm nghiệp"]));
    if(p.ngheNghiep==="Chưa có việc làm")def(p,"nhuCau",()=>pk(NGHEHOC)[0]);
    if(a>=15&&p.ngheNghiep&&!["Học sinh, sinh viên","Chưa có việc làm","Nội trợ","Hưu trí"].includes(p.ngheNghiep))def(p,"noiLam","Tại xã");
    if(a>=18&&a<=45&&live&&h._g&&ch(.12)){const [ng,dv]=pk(NGHEHOC),c=ch(.7);def(p,"lopNghe",[{nghe:ng,nam:String(CY-ri(0,4)),trinhDo:pk(["Dưới 3 tháng","Dưới 3 tháng","Sơ cấp"]),donVi:dv,chungChi:c,coViecLam:c&&ch(.6)}])}
    if(p.gioiTinh==="Nam"&&a>=15&&a<=35)def(p,"nvqs",()=>ya<17?"Chưa đến tuổi":ya===17?(ch(.6)?"Đã đăng ký":"Chưa đăng ký"):a<=25?(p.ngheNghiep==="Học sinh, sinh viên"?"Tạm hoãn":"Đã đăng ký"):pk(["Đã hoàn thành NVQS","Đã đăng ký","Đã đăng ký","Miễn"]));
    def(p,"doanThe",()=>{const d=[];if(a>=16&&a<=30&&ch(.7))d.push("Đoàn Thanh niên");if(p.gioiTinh==="Nữ"&&a>=18&&ch(.8))d.push("Hội Liên hiệp Phụ nữ");if(["Chủ hộ","Vợ","Chồng"].includes(p.quanHe)&&a>=18&&a<60&&ch(.7))d.push("Hội Nông dân");if(a>=60&&ch(.85))d.push("Hội Người cao tuổi");return d});
    if(h._g&&p.quanHe==="Chủ hộ"&&p.gioiTinh==="Nam"&&a>=30&&a<=65&&ch(.2)){Object.assign(p,DV(ri(Math.max(CY-a+20,CY-40),CY-3)))}
    if(a>=14)def(p,"soDinhDanh",()=>{if(!ch(.94))return "";const o=parseNS(p.ngaySinh);return "010"+((p.gioiTinh==="Nam"?0:1)+(o.y>=2000?2:0))+String(o.y%100).padStart(2,"0")+String(100000+(sq++)*37%900000)});
    if(p.soDinhDanh&&a>=15)def(p,"dinhDanh2",ch(.65));
    if(a>=16&&live&&(p.quanHe==="Chủ hộ"||(a<=50&&ch(.45))))def(p,"dienThoai",()=>"0"+pk(["86","96","97","98","35","33","39","38","32","91","94","88"])+String(1000000+((sp++)*7919)%9000000));
    if(p.dienThoai&&/^0\d{9}$/.test(p.dienThoai))def(p,"sdtChinhChu",ch(.85));
    if(!live)continue;
    def(p,"bhytCo","Có");
    if(p.bhytCo==="Có"){def(p,"bhytHan",BHH);def(p,"bhytDT",()=>h._st==="N"?"Hộ nghèo":h._st==="C"?"Hộ cận nghèo":a<6?"Trẻ em dưới 6 tuổi":p.ncc?"Người có công":p.ngheNghiep==="Cán bộ, công chức, viên chức"?"Cán bộ, công chức, viên chức":"Dân tộc thiểu số vùng đặc biệt khó khăn");
      def(p,"bhytMa",()=>(MA[p.bhytDT]||"DT")+"410"+String(1000000000+((sb++)*7907)%9000000000));def(p,"bhytNoi","Trạm Y tế xã "+XA())}
    if(a>=75)def(p,"btxh",["Người cao tuổi hưởng trợ cấp"]);
    if(p.dangVien){def(p,"chiBo",cfg().mdChiBo||"Chi bộ thôn "+S.thon);def(p,"soTheDang",()=>"0"+String(10000000+((sq++)*4111)%90000000));
      if(p.ttDang!=="Dự bị"){const v=toDate(p.ngayVaoDang);if(v)def(p,"ngayChinhThuc",fmtD(new Date(v.getFullYear()+1,v.getMonth(),v.getDate())))}}
  }
  // Trùng số định danh (lỗi nhập liệu): chủ hộ số 35 trùng với Bí thư chi bộ
  if(!B.bt.h.soDinhDanh)B.bt.h.soDinhDanh="010072"+String(100000+(sq++)*37%900000);B.sai.h.soDinhDanh=B.bt.h.soDinhDanh;

  /* ===== Hồ sơ hộ ===== */
  for(const ho in H){const h=H[ho],st=h._st,L2=[];
    if(st==="N"){for(let y=CY-ri(0,5);y<=CY;y++)L2.push({nam:String(y),dien:y<CY&&ch(.2)?"Hộ cận nghèo":"Hộ nghèo"})}
    else if(st==="C"){if(ch(.5))L2.push({nam:String(CY-1),dien:"Hộ nghèo"});L2.push({nam:String(CY),dien:"Hộ cận nghèo"})}
    else if(st==="T"){for(let y=CY-ri(1,4);y<=CY-1;y++)L2.push({nam:String(y),dien:y===CY-1&&ch(.4)?"Hộ cận nghèo":"Hộ nghèo"})}
    else if(st==="X"){for(let y=CY-ri(3,6);y<=CY-2;y++)L2.push({nam:String(y),dien:"Hộ nghèo"})}
    h.ngheoLS=L2;if(!L2.length)h.phanLoai="Không thuộc diện";
    if(st==="N"||st==="C"){def(h,"nguyenNhan",()=>[...new Set([pk(NGNGHEO.slice(0,-1)),pk(NGNGHEO.slice(0,-1))])]);def(h,"thieuHut",()=>[...new Set([pk(THIEUHUT.slice(0,-1)),pk(THIEUHUT.slice(0,-1))])])}
    def(h,"loaiNha",()=>st==="N"?pk(["Bán kiên cố","Bán kiên cố","Nhà tạm, dột nát"]):pk(["Kiên cố","Bán kiên cố","Bán kiên cố"]));
    def(h,"nuocSach",()=>ch(.85)?"Có":"Không");def(h,"nhaTieu",()=>ch(.7)?"Có":"Không");def(h,"coDien",()=>ch(.96)?"Có":"Không");
    def(h,"internet",()=>ch(.5)?[pk(["VNPT","Viettel","Viettel","FPT"])]:["Không sử dụng"]);
    def(h,"diDong",()=>ch(.94)?(ch(.3)?["Viettel","Vinaphone"]:[pk(["Viettel","Viettel","Vinaphone","Mobifone"])]):["Không sử dụng"]);
    if(!h.internet.includes("Không sử dụng"))def(h,"songNet",()=>pk(["Mạnh","Bình thường","Bình thường","Yếu"]));
    def(h,"songDD",()=>pk(["Mạnh","Bình thường","Bình thường","Yếu","Không có"]));
    def(h,"sxkd",()=>!st&&ch(.1)?[{cap:"Cấp xã",giaiDoan:CUR_GD}]:[]);
    def(h,"hoTro",()=>st==="N"&&ch(.45)?[{nam:String(CY-ri(0,2)),chuongTrinh:"Hỗ trợ sinh kế (giống, vật nuôi)",noiDung:pk(["01 con bò sinh sản","Giống thảo quả","05 con lợn giống"]),giaTri:pk(["15000000","20000000","8000000"])}]:st==="T"&&ch(.5)?[{nam:String(CY-1),chuongTrinh:"Chương trình MTQG giảm nghèo bền vững",noiDung:"Hỗ trợ phát triển sản xuất",giaTri:"10000000"}]:[]);
    h.demo=1;h.ghiChu=DEMO_NOTE+(h.ghiChu?". "+h.ghiChu:"");delete h._st;delete h._tg;delete h._g}
  return{L,H};
}
async function makeDemo(){
  if(!(await ensureThon()))return;
  const re=hoRe(),used=new Set();for(const c of [...P.map(p=>p.maHo),...Object.keys(HH)]){const m=String(c||"").match(re);if(m)used.add(+m[1])}
  const codes=[];for(let n=1;codes.length<DEMO_HO;n++)if(!used.has(n))codes.push(fmtHo(n));
  const {L,H}=demoBuild(codes);
  P=P.concat(L);Object.assign(HH,H);refreshPL();
  logAct(`Tạo ${DEMO_HO} hộ thử`,"","",`${DEMO_HO} hộ, ${L.length} nhân khẩu – dữ liệu giả định`);
  persist(L.map(p=>p.id));persistHH();toast(`Đã thêm ${DEMO_HO} hộ thử (${L.length} người, dữ liệu giả định). Xem xong vào Nhập, xuất dữ liệu → Xóa hộ thử.`);route="ho";HO.sel=codes[0];render();
}
/* ---------- Sự kiện ---------- */
window.addEventListener("resize",()=>{if(route==="ho")fitActs()});
if(document.fonts&&document.fonts.ready)document.fonts.ready.then(fitActs);
// Trang chủ nhớ trạng thái mở phần thống kê; bấm ra ngoài hoặc chọn xong thì đóng “Thao tác khác”
document.addEventListener("toggle",e=>{if(e.target.id==="tkBox")try{localStorage.setItem("snk-tk",e.target.open?"1":"0")}catch(_){}},true);
document.addEventListener("click",e=>{document.querySelectorAll("details.hmore[open]").forEach(d=>{if(!e.target.closest("details.hmore>summary"))d.open=false})});
document.addEventListener("click",async e=>{
  const b=e.target.closest("[data-act]"); if(!b)return; const a=b.dataset.act;
  if(a==="bg"){if(e.target===b)pfBack();return}
  if(a==="menu"){document.body.classList.toggle("nav-open");return}
  if(a==="go")go(b.dataset.r);
  else if(a==="hd")hdMo(b.dataset.k);
  else if(a==="xtlai")location.reload();
  else if(a==="hdanh"){const i=b.querySelector("img");imgView(i.alt.replace("Ảnh minh họa: ",""),i.src)}
  else if(a==="selho"){HO.sel=b.dataset.ho;render()}
  else if(a==="gotoho"){HO.sel=b.dataset.ho;go("ho")}
  else if(a==="sort"){const k=b.dataset.k;if(NK.sort===k)NK.dir*=-1;else{NK.sort=k;NK.dir=1}nkRefresh()}
  else if(a==="pg"){NK.page+=+b.dataset.d;nkRefresh()}
  else if(a==="exnk")exportNK();
  else if(a==="exsect")exportSect(b.dataset.g,b.dataset.i);
  else if(a==="prsect")exportSect(b.dataset.g,b.dataset.i,true);
  else if(a==="prnk")exportNK(true);
  else if(a==="prall"){const n=households().filter(([,m])=>m.some(isActive)).length;if(n>20&&!(await ask("In toàn bộ sổ?",`<p>Sẽ in <b>${n} phiếu hộ</b>, mỗi hộ một trang khổ A4 ngang. Có thể chọn máy in hoặc “Lưu dưới dạng PDF” trong hộp in.</p>`,[{t:"Hủy",v:0},{t:"In",v:1,cls:"primary"}])))return;printAllHo()}
  else if(a==="newho"){if(!guardEdit())return;if(!guardNewHo(1))return;if(await ensureThon()){render();openPerson(null)}}
  else if(a==="normcode"){if(!guardEdit())return;const n=badCodes().length;const r=await ask("Chuẩn hóa mã hộ",`${n} hộ có mã chưa đúng mẫu sẽ được đổi sang dạng ${esc(fmtHo(1))}, giữ nguyên số thứ tự nếu còn trống (nếu trùng thì lấy số còn thiếu). Nên tải toàn bộ sổ ra Excel trước.`,[{t:"Hủy",v:0},{t:"Chuẩn hóa",v:1,cls:"primary"}]);
    if(r){const k=normalizeCodes();logAct("Chuẩn hóa mã hộ","","",`Đổi mã ${k} hộ`);HO.sel=null;persist([],true);toast(`Đã đổi mã ${k} hộ`);render()}}
  else if(a==="addmem"){if(!guardEdit())return;openPerson(null,b.dataset.ho)}
  else if(a==="edho")openHousehold(b.dataset.ho);
  else if(a==="edit"){const p=P.find(x=>x.id===b.dataset.id);if(p)openPerson(p)}
  else if(a==="ptab")setTab(document.getElementById("pf"),b.dataset.k);
  else if(a==="lnadd"||a==="lndel"){const f=document.getElementById("pf");const L=readLn(f);if(a==="lnadd")L.push({nam:String(CY)});else L.splice(+b.dataset.i,1);document.getElementById("lnBox").innerHTML=lnRows(L)}
  else if(a==="htadd"||a==="htdel"){const f=document.getElementById("hf");const L=readHt(f);if(a==="htadd")L.push({nam:String(CY)});else L.splice(+b.dataset.i,1);document.getElementById("htBox").innerHTML=htRows(L)}
  else if(a==="nkclear"){const s=NK.sort,d=NK.dir;Object.assign(NK,JSON.parse(JSON.stringify(NK0)),{sort:s,dir:d});NK.F=emptyF();NK.adv={open:false,mode:"and",rows:[]};render()}
  else if(a==="msopen"){const box=b.closest(".ms"),pn=box.querySelector(".msp"),wasOpen=!pn.hidden;document.querySelectorAll(".msp").forEach(x=>x.hidden=true);pn.hidden=wasOpen;if(!wasOpen)fillCounts(box.dataset.ms)}
  else if(a==="tachho"||a==="chuyenkhau"){if(!guardEdit())return;if(a==="tachho"&&!guardNewHo(1))return;const pf=document.getElementById("pf");openMove(P.find(p=>p.id===pf._p.id)||pf._p,a==="tachho"?"tach":"chuyen")}
  else if(a==="mvsave"){if(!guardEdit())return;const r=moveSave();if(r){persist(r.ids,false);if(r.tach)persistHH();closeLayer();HO.sel=r.to;route="ho";toast(r.tach?`Đã tách thành hộ mới ${r.to}`:`Đã chuyển khẩu sang hộ ${r.to}`);render()}}
  else if(a==="quickho"){if(!guardEdit())return;openQuick(b.dataset.ho,false)}
  else if(a==="quicknew"){if(!guardEdit())return;if(!guardNewHo(1))return;if(await ensureThon()){render();openQuick(nextHo(),true)}}
  else if(a==="qadd"){const body=document.getElementById("qbody"),f=document.getElementById("qf");body.insertAdjacentHTML("beforeend",qRow({},f._n));f._n++}
  else if(a==="qsave"){if(!guardEdit())return;const f=document.getElementById("qf"),ho=f._ho;if(!P.some(x=>x.maHo===ho)&&!guardNewHo(1))return;const ids=quickSave();if(ids){persist(ids,false);closeLayer();HO.sel=ho;toast(`Đã lưu ${ids.length} người của hộ ${ho}`);if(route!=="ho")route="ho";render()}}
  else if(a==="secsel"){const g=b.dataset.g,s=sectRows(g)[+b.dataset.i];if(s){const m=document.getElementById("main"),y=m.scrollTop,n=document.querySelector(".sgl"),ny=n?n.scrollTop:0;SECSEL[g]=secKey(s);render();m.scrollTop=y;const n2=document.querySelector(".sgl");if(n2)n2.scrollTop=ny}}
  else if(a==="ftoggle"){NK.fopen=!NK.fopen;const bx=document.getElementById("fBox");if(bx)bx.hidden=!NK.fopen;const fb=document.getElementById("fBtn");if(fb)fb.outerHTML=fBtnHtml()}
  else if(a==="fgtab"){NK.fg=b.dataset.g;document.querySelectorAll("[data-act=fgtab]").forEach(x=>x.setAttribute("aria-selected",x.dataset.g===NK.fg));document.querySelectorAll("[data-fg]").forEach(x=>x.hidden=x.dataset.fg!==NK.fg)}
  else if(a==="advtoggle"){NK.adv.open=!NK.adv.open;const bx=document.getElementById("advBox");if(bx)bx.hidden=!NK.adv.open;advBtn()}
  else if(a==="advadd"){clearTimeout(window.__advT);advSync();NK.adv.open=true;NK.adv.rows.push({f:"tuoi",op:"gt",v:"",v2:""});advRerender();const s=document.querySelectorAll(".advf");if(s.length)s[s.length-1].focus()}
  else if(a==="advdel"){clearTimeout(window.__advT);advSync();NK.adv.rows.splice(+b.dataset.i,1);advRerender()}
  else if(a==="qf"){const [,st]=QF[+b.dataset.i];applyState(st);render()}
  else if(a==="qfs"){const x=(S.savedF||[])[+b.dataset.i];if(x){applyState(x.st);render()}}
  else if(a==="qfdel"){const L=[...(S.savedF||[])];const x=L[+b.dataset.i];if(x&&await ask("Xóa bộ lọc đã lưu?",`Xóa “${esc(x.n)}”?`,[{t:"Hủy",v:0},{t:"Xóa",v:1,cls:"primary"}])){L.splice(+b.dataset.i,1);S.savedF=L;persistSettings();render()}}
  else if(a==="qfsave"){const n=await askText("Lưu bộ lọc","Đặt tên cho bộ lọc này (VD: Danh sách gọi khám NVQS):","",nkChipList().map(c=>c[2]).join("; ").slice(0,60));if(n){S.savedF=[...(S.savedF||[]),{n,st:{tu:NK.tu,den:NK.den,F:JSON.parse(JSON.stringify(NK.F)),adv:{mode:NK.adv.mode,rows:JSON.parse(JSON.stringify(advActive()))}}}];persistSettings();toast("Đã lưu bộ lọc “"+n+"”");render()}}
  else if(a==="colreset"){S.nkCols=[...COL_DEF];persistSettings();render()}
  else if(a==="msclose"){b.closest(".msp").hidden=true}
  else if(a==="msclr"){NK.F[b.dataset.k]=[];NK.page=0;nkRefresh()}
  else if(a==="nkchip"){const k=b.dataset.k,v=b.dataset.v;if(k==="q"){NK.q="";const el=document.getElementById("nkq");if(el)el.value=""}else if(k==="adv"){NK.adv.rows.splice(+v,1);const r=document.getElementById("advRows");if(r)r.innerHTML=NK.adv.rows.map(advRowHtml).join("");advBtn()}else if(k==="age"){NK.tu="";NK.den="";for(const id of ["nkTu","nkDen"]){const el=document.getElementById(id);if(el)el.value=""}}else NK.F[k]=NK.F[k].filter(x=>x!==v);NK.page=0;nkRefresh()}
  else if(a==="ngyear"){if(!guardEdit())return;openNgYear(CY)}
  else if(a==="ngysave"){if(!guardEdit())return;const y=document.getElementById("ngf")._y,n=ngYearSave();persistHH();closeLayer();toast(n?`Đã cập nhật ${n} hộ, danh sách năm ${y}`:`Đã xác nhận danh sách năm ${y} (không có hộ thay đổi)`);render()}
  else if(a==="ngcopy"){let n=0;document.querySelectorAll("#ngf select[data-h]").forEach(s=>{if(!s.value&&s.dataset.prev){s.value=s.dataset.prev;n++}});toast(n?`Đã chép ${n} hộ từ năm trước – sửa các hộ thay đổi rồi bấm Lưu`:"Không có hộ nào để chép")}
  else if(a==="theme")toggleTheme();
  else if(a==="hodi"){if(!guardEdit())return;const ho=b.dataset.ho,hd=headOf(ho),r=await hoDiDlg(ho);if(!r)return;const names=[],ids=[...r.ids];
    for(const id of r.ids){const k=P.findIndex(p=>p.id===id);if(k<0)continue;const o=P[k];P[k]={...o,tinhTrang:"Đã chuyển đi",ngayDi:r.ngay,noiDi:r.noi,capNhat:todayStr};names.push(o.hoTen)}
    if(r.chu){const k=P.findIndex(p=>p.id===r.chu);if(k>=0){logAct("Đổi chủ hộ",ho,P[k].hoTen,`${P[k].quanHe} → Chủ hộ (chủ hộ cũ ${hd} chuyển đi khỏi thôn)`);P[k]={...P[k],quanHe:"Chủ hộ",capNhat:todayStr};ids.push(r.chu)}}
    const all=!P.some(p=>p.maHo===ho&&isActive(p));
    logAct(all?"Hộ chuyển đi khỏi thôn":"Chuyển đi khỏi thôn",ho,hd,`Ngày ${r.ngay}${r.noi?", đến "+r.noi:""}: ${names.join("; ")}`);persist(ids);
    if(all){const nx=households().find(([k,m])=>k!==ho&&m.some(isActive));HO.sel=nx?nx[0]:ho;HO.showDi=false;toast(`Hộ ${ho} đã chuyển đi khỏi thôn – xem lại ở mục “Hộ đã chuyển đi” cuối danh sách hộ`)}
    else toast(`Đã ghi chuyển đi ${names.length} người${r.chu?" – nên kiểm tra lại quan hệ với chủ hộ mới":""}`);render()}
  else if(a==="hodishow"){const k=b.dataset.k;HO[k]=!HO[k];const u=document.getElementById("holistul");if(u)u.innerHTML=hoItems()}
  else if(a==="hoprint")printHo(b.dataset.ho);
  else if(a==="hoxl")exportHo(b.dataset.ho);
  else if(a==="hotach"||a==="hochuyen"){if(!guardEdit())return;const m=a==="hotach"?"tach":"chuyen";if(m==="tach"&&!guardNewHo(1))return;const p=await pickMem(b.dataset.ho,m);if(p)openMove(p,m)}
  else if(a==="setdi"){const f=document.getElementById("pf"),s=f&&f.querySelector('[name="tinhTrang"]');if(s){s.value="Đã chuyển đi";s.dispatchEvent(new Event("change",{bubbles:true}));const d=f.querySelector('[name="ngayDi"]');if(d){d.focus();d.select()}toast("Nhập ngày chuyển đi (bắt buộc), nơi đến rồi bấm Lưu")}}
  else if(a==="archive"){if(!guardEdit())return;const f=document.getElementById("pf"),p=P.find(x=>x.id===f._p.id);if(!p)return;
    const r=await askText("Lưu trữ hồ sơ",`Hồ sơ <b>${esc(p.hoTen)}</b> (hộ ${esc(p.maHo)}) sẽ được giữ lại trong sổ nhưng không tính vào số liệu, cảnh báo. Ghi lý do (VD: nhập trùng với hộ ${esc(p.maHo)}, nhập nhầm):`,"Lý do lưu trữ","");
    if(r){const i=P.findIndex(x=>x.id===p.id);P[i]={...p,tinhTrang:"Lưu trữ",ghiChu:[p.ghiChu,`Lưu trữ ngày ${todayStr}: ${r}`].filter(Boolean).join("; "),capNhat:todayStr};logAct("Lưu trữ hồ sơ",p.maHo,p.hoTen,`Lý do: ${r}`);persist([p.id]);closeLayer();toast(p.quanHe==="Chủ hộ"&&P.some(x=>x.maHo===p.maHo&&isActive(x))?"Đã lưu trữ – hộ cần chọn chủ hộ mới":"Đã lưu trữ hồ sơ");render()}}
  else if(a==="demodel"){if(!guardEdit())return;const D=new Set(demoHos()),n=P.filter(p=>D.has(p.maHo)).length;if(!D.size)return;
    const r=await ask(`Xóa ${D.size} hộ thử?`,`<p>Chỉ xóa ${D.size} hộ thử (${n} người, dữ liệu giả định – nhận biết qua ghi chú “${DEMO_NOTE}”). Dữ liệu thật không bị ảnh hưởng.</p>${TC.gop.some(g=>Object.keys(g.ds).some(h=>D.has(h)))?"<p>Tiền đóng góp đã ghi cho hộ thử ở mục <b>Thu, chi của thôn</b> cũng bị xóa. Các khoản thu, chi khác trong sổ quỹ giữ nguyên.</p>":""}`,[{t:"Hủy",v:0},{t:"Xóa hộ thử",v:1,cls:"primary"}]);
    if(r){await imgDelPeople(P.filter(p=>D.has(p.maHo)).map(p=>p.id));P=P.filter(p=>!D.has(p.maHo));for(const h of D)delete HH[h];tcXoaHo(D);if(HO.sel&&D.has(HO.sel))HO.sel=null;delete S.ngNam;persistSettings();logAct("Xóa hộ thử","","",`${D.size} hộ, ${n} người (dữ liệu giả định)`);persist([],true);toast(`Đã xóa ${D.size} hộ thử`);render()}}
  else if(a==="bhytgh"){if(!guardEdit())return;openBhytBulk()}
  else if(a==="bhytghsave"){if(!guardEdit())return;const ids=bhytBulkSave();if(ids){if(!ids.length){toast("Chưa chọn người nào");return}persist(ids);closeLayer();toast(`Đã gia hạn thẻ BHYT cho ${ids.length} người`);render()}}
  else if(a==="ngadd"||a==="ngdel"){const f=document.getElementById("hf");const L=readNg(f);if(a==="ngadd"){const ys=L.map(x=>+x.nam),y=ys.length?Math.max(...ys)+1:CY;L.push({nam:String(y),dien:L.length?L[L.length-1].dien:"Hộ nghèo"})}else L.splice(+b.dataset.i,1);document.getElementById("ngBox").innerHTML=ngRows(L);document.getElementById("plNow").innerHTML=ngNowText(L)}
  else if(a==="sxadd"||a==="sxdel"){const f=document.getElementById("hf");const L=readSx(f);if(a==="sxadd")L.push({giaiDoan:CUR_GD});else L.splice(+b.dataset.i,1);document.getElementById("sxBox").innerHTML=sxRows(L)}
  else if(a==="close")closeLayer();
  else if(a==="pback")await pfBack();
  else if(a==="pedit"){if(!guardEdit())return;pfLock(document.getElementById("pf"),false)}
  else if(a==="pcancel"){const f=document.getElementById("pf");if(await pfLeave(f)&&f.isConnected){const p=P.find(x=>x.id===f._p.id);p?openPerson(p,null,pfTab(f)):closeLayer()}}
  else if(a==="save"){if(!guardEdit())return;{const f0=document.getElementById("pf");if(f0&&f0._imgP)await f0._imgP}const np=readForm();if(!np){document.getElementById("perr").scrollIntoView({block:"center"});return}const f=document.getElementById("pf");{const them=hoCount(P.filter(x=>x.id!==np.id).concat([np]))-hoCount();if(them>0&&!guardNewHo(them))return}   // bản dùng thử: chỉ chặn khi số hộ tăng
    const conNg=()=>P.some(x=>x.maHo===np.maHo&&isActive(x)),truoc=conNg();
    if(np.quanHe==="Chủ hộ"&&isActive(np)){const other=P.find(x=>x.id!==np.id&&x.maHo===np.maHo&&x.quanHe==="Chủ hộ"&&isActive(x));
      if(other){const r=await ask("Hộ đã có chủ hộ",`Hộ ${esc(np.maHo)} đang có chủ hộ là ${esc(other.hoTen)}. Vẫn lưu?`,[{t:"Quay lại",v:0},{t:"Vẫn lưu",v:1,cls:"primary"}]);if(!r)return}}
    {const old=P.find(x=>x.id===np.id);if(f._new||!old)logAct("Thêm người",np.maHo,np.hoTen,`Quan hệ: ${np.quanHe}; ngày sinh ${np.ngaySinh}`);else{const d=diffPerson(old,np);if(d)logAct("Sửa thông tin",np.maHo,np.hoTen,d)}}
    if(f._new)P.push(np);else P[P.findIndex(x=>x.id===np.id)]=np;
    if(f._new&&np.quanHe==="Chủ hộ"&&route!=="nk")HO.sel=np.maHo;
    persist([np.id]);const okA=await imgSave(f._img,np),tab=pfTab(f);closeLayer();if(!f._new)openPerson(P.find(x=>x.id===np.id),null,tab);toast(f._new?"Đã thêm "+np.hoTen:truoc&&!conNg()&&isMat(np)?`Đã lưu. Hộ ${np.maHo} không còn người, xem lại ở cuối danh sách hộ`:"Đã lưu thay đổi");render();
    if(!okA)ask("Ảnh chưa lưu được","<p>Thông tin đã lưu nhưng có ảnh <b>chưa ghi được</b>, thường do ổ đĩa hoặc bộ nhớ trình duyệt đã đầy. Giải phóng bớt dung lượng rồi chọn lại ảnh.</p>",[{t:"Đóng",v:0}])}
  else if(a==="anhxem"||a==="anhxoay"||a==="anhxoa")await imgAct(a,b.dataset.k);
  else if(a==="avbo")await avBo();
  else if(a==="hoanh"){const p=P.find(x=>x.id===b.dataset.id),v=p&&IMG.av.get(p.id);if(v)imgView("Ảnh đại diện – "+p.hoTen,v)}
  else if(a==="anhxuat")await imgExport();
  else if(a==="anhdon"){if(!guardEdit())return;await imgClean()}
  else if(a==="sxquick"){if(!guardEdit())return;const ho=document.getElementById("qsHo").value,cap=rx(document.getElementById("view"),"qsCap"),gd=normGD(document.getElementById("qsGd").value);
    if(!ho){toast("Chưa chọn hộ");return}if(!gd){toast("Giai đoạn ghi dạng năm - năm, VD: 2026 - 2030");return}
    const h=HH[ho]||(HH[ho]={});h.sxkd=h.sxkd||[];if(h.sxkd.some(x=>x.cap===cap&&x.giaiDoan===gd)){toast("Hộ đã có danh hiệu này");return}
    h.sxkd.push({cap,giaiDoan:gd});logAct("Thêm danh hiệu SXKD giỏi",ho,headOf(ho),`${cap}, giai đoạn ${gd}`);persistHH();toast(`Đã ghi nhận hộ ${ho}: ${cap}, giai đoạn ${gd}`);render()}
  else if(a==="saveho"){if(!guardEdit())return;const f=document.getElementById("hf");const bad=readSx(f).filter(x=>!normGD(x.giaiDoan));if(bad.length){toast("Giai đoạn ghi dạng năm - năm, VD: 2026 - 2030");return}{const nh=readHo(),d=diffHo(HH[f._ho],nh);if(d)logAct("Sửa hồ sơ hộ",f._ho,hoName(f._ho),d);HH[f._ho]=mergeHo(HH[f._ho],nh)}persistHH();closeLayer();toast("Đã lưu hồ sơ hộ "+f._ho);render()}
  else if(a==="del"){if(!guardEdit())return;const p=document.getElementById("pf")._p;const r=await ask("Xóa khỏi sổ?",`${esc(p.hoTen)} sẽ bị xóa hẳn. Nếu người này chuyển đi hoặc đã mất, nên đổi tình trạng cư trú thay vì xóa.`,[{t:"Hủy",v:0},{t:"Xóa",v:1,cls:"primary"}]);
    if(r){logAct("Xóa người",p.maHo,p.hoTen,`Quan hệ: ${p.quanHe}; ngày sinh ${p.ngaySinh}`);await imgDelPeople([p.id]);P=P.filter(x=>x.id!==p.id);if(!P.some(x=>x.maHo===p.maHo)&&HH[p.maHo]){delete HH[p.maHo];persistHH()}persist([p.id]);closeLayer();toast("Đã xóa");render()}}
  else if(a==="savethon"){const t=document.getElementById("thon").value.trim();if(!t){toast("Chưa nhập tên thôn");return}const nx=document.getElementById("xa").value.trim();if(LIC().state==="active"&&(thonCode(t)!==thonCode(S.thon)||thonCode(nx)!==thonCode(S.xa))){const r=await ask("Đổi tên thôn, xã?","Mã kích hoạt hiện tại gắn với tên thôn, xã cũ. Đổi tên thì mã mất hiệu lực, ứng dụng chuyển về dùng thử hoặc chỉ xem cho đến khi nhập mã mới.",[{t:"Hủy",v:0},{t:"Vẫn đổi",v:1,cls:"primary"}]);if(!r)return}{const nt=[t,document.getElementById("xa").value.trim(),document.getElementById("tinh").value.trim()],ot=[S.thon,S.xa,S.tinh];if(nt.join("|")!==ot.join("|"))logAct("Đổi thông tin thôn, xã, tỉnh","","",`“${ot.join(", ")}” → “${nt.join(", ")}”`)}S.thon=t;S.xa=document.getElementById("xa").value.trim();S.tinh=document.getElementById("tinh").value.trim();persistSettings();toast("Đã lưu thông tin, mã thôn: "+hoPrefix());render();
    const n=badCodes().length;if(n){const r=await ask("Đổi mã hộ theo tên thôn?",`Có ${n} hộ đang dùng mã khác mẫu ${esc(fmtHo(1))}. Đổi toàn bộ sang mã mới, giữ nguyên số thứ tự?`,[{t:"Để sau",v:0},{t:"Đổi mã",v:1,cls:"primary"}]);if(r){const k=normalizeCodes();HO.sel=null;persist([],true);toast(`Đã đổi mã ${k} hộ`);render()}}}
  else if(a==="savecfg"){const c={...cfg()};document.querySelectorAll("[data-cfg]").forEach(i=>{const k=i.dataset.cfg,v=i.value.trim();c[k]=(k==="huyHieu"||k.startsWith("md"))?v:(isNaN(+v)||v===""?CFG_DEF[k]:+v)});logAct("Đổi cài đặt","","",Object.keys(c).filter(k=>String(c[k])!==String(cfg()[k])).map(k=>`${k}: ${cfg()[k]} → ${c[k]}`).join("; "));S.cfg=c;persistSettings();toast("Đã lưu cài đặt");render()}
  else if(a==="resetcfg"){S.cfg={...CFG_DEF};persistSettings();toast("Đã khôi phục mặc định");render()}
  else if(a==="licgo"){const v=document.getElementById("licIn").value;if(!S.thon){toast("Nhập tên thôn trước khi kích hoạt");return}const r=licCheck(v,S.thon,S.xa);
    if(!r){await ask("Mã kích hoạt không đúng",`<p>Mã không khớp với thôn <b>${esc(S.thon)}</b>, xã <b>${esc(S.xa)}</b>.</p><p>Kiểm tra lại tên thôn, xã (phải đúng như khi xin mã) và từng ký tự của mã.</p>`,[{t:"Đóng",v:0}]);return}
    logAct("Kích hoạt bản quyền","","",`Thôn ${S.thon}, xã ${S.xa}`);S.lic={code:normCode(v),ngay:todayStr};LICEDIT=false;persistSettings();toast(r.exp&&r.exp<new Date(CY,TODAY.getMonth(),TODAY.getDate())?"Mã đúng nhưng đã hết hạn":"Đã kích hoạt cho thôn "+S.thon);render()}
  else if(a==="licnew"){LICEDIT=true;render();const t=document.getElementById("licIn");if(t)t.focus()}
  else if(a==="licnewcancel"){LICEDIT=false;render()}
  else if(a==="licdel"){const r=await ask("Gỡ mã kích hoạt?","Ứng dụng sẽ quay về chế độ dùng thử (nếu còn) hoặc chỉ xem.",[{t:"Hủy",v:0},{t:"Gỡ mã",v:1,cls:"primary"}]);if(r){logAct("Gỡ mã kích hoạt","","","");S.lic={};persistSettings();render()}}
  else if(a==="xlpick")xlPick();
  else if(a==="xlresume")xlResume();
  else if(a==="xlstop")xlStop();
  else if(a==="xlnow")xlWrite();
  else if(a==="export")doExport();
  else if(a==="template")doTemplate();
  else if(a==="demo"){if(!guardEdit())return;
    if(LIC().state!=="active"&&!TRIAL_TIME&&hoCount()+DEMO_HO>TRIAL_HO){ask("Không đủ chỗ cho hộ thử",`<p>Chưa kích hoạt, ứng dụng chỉ quản lý tối đa <b>${TRIAL_HO} hộ</b>. Sổ đang có ${hoCount()} hộ nên không thêm được ${DEMO_HO} hộ thử.</p><p>Muốn xem hộ thử: tải sổ ra Excel để lưu, xóa toàn bộ rồi tạo lại; hoặc nhập mã kích hoạt.</p>${LIC_CONTACT}`,[{t:"Đóng",v:0}]);return}
    const r=await ask(`Tạo ${DEMO_HO} hộ thử?`,`<p>Thêm ${DEMO_HO} hộ, khoảng 400 nhân khẩu <b>giả định</b> (họ tên, số định danh, điện thoại do máy tự sinh) có đủ các tình huống thường gặp ở thôn: hộ nghèo, cận nghèo, mới thoát nghèo; đảng viên, quần chúng ưu tú; người có công, bảo trợ xã hội; NVQS, học tập, BHYT; tảo hôn, tạm vắng, tạm trú; an ninh, trật tự; một số dữ liệu nhập sai để thử chức năng rà soát.</p><p>${P.length?"Sổ đang có dữ liệu, hộ thử sẽ thêm vào cùng. ":""}Xem xong, vào <b>Nhập, xuất dữ liệu → Xóa hộ thử</b>: chỉ xóa đúng các hộ thử, không ảnh hưởng dữ liệu thật.</p>`,[{t:"Hủy",v:0},{t:"Tạo hộ thử",v:1,cls:"primary"}]);if(r)makeDemo()}
  else if(a==="wipe"){if(!guardEdit())return;const r=await ask("Xóa toàn bộ sổ?",`Toàn bộ ${P.length} người và hồ sơ hộ sẽ bị xóa, không khôi phục được. Nên tải toàn bộ sổ ra Excel trước.`,[{t:"Hủy",v:0},{t:"Xóa toàn bộ",v:1,cls:"primary"}]);
    if(r){logAct("Xóa toàn bộ sổ","","",`Xóa ${P.length} người, ${Object.keys(HH).length} hồ sơ hộ`);await imgDelPeople(P.map(p=>p.id));P=[];HH={};HO.sel=null;delete S.ngNam;persistSettings();persist([],true);toast("Đã xóa toàn bộ");render()}}
});
document.addEventListener("change",e=>{
  const t=e.target;
  if(t.id==="imp"&&t.files[0]){if(!guardEdit()){t.value="";return}doImport(t.files[0]);t.value="";return}
  if(t.dataset&&t.dataset.anh){const f=document.getElementById("pf");if(f)f._imgP=imgPick(t);return}
  if(t.dataset&&t.dataset.avdoi){avDoi(t);return}
  if(t.id==="anhNhap"&&t.files[0]){const fl=t.files[0];t.value="";if(guardEdit())imgImport(fl);return}
  if(t.dataset&&t.dataset.net){if(!guardEdit()){render();return}netChange(t);return}
  if(t.id==="netEmpty"){netFilter();return}
  if(t.dataset&&t.dataset.ks){const k=t.parentElement.querySelector("input[type=text]");if(k){k.hidden=t.value!=="Khác";if(!k.hidden)k.focus()}}
  if(t.dataset&&t.dataset.bhg!=null){document.querySelectorAll(`#bhf input[name=bhp][data-g="${t.dataset.bhg}"]`).forEach(x=>x.checked=t.checked);return}
  if(t.dataset&&t.dataset.mxk){const k=t.closest(".mx").querySelector("input[type=text]");if(k){k.hidden=!t.checked;if(t.checked)k.focus()}}
  if(t.dataset&&t.dataset.msk){const k=t.dataset.msk,V=NK.F[k];NK.F[k]=t.checked?[...new Set([...V,t.value])]:V.filter(x=>x!==t.value);NK.page=0;nkRefresh();return}
  if(t.id==="nvMonth"){NVM=t.value;render();return}
  if(t.id==="ngY"){openNgYear(+t.value);return}
  if(t.dataset&&t.dataset.adv){if(t.tagName==="INPUT"&&(t.dataset.adv==="v"||t.dataset.adv==="v2"))return;advChange(t);return}
  if(t.dataset&&t.dataset.colk){const C=new Set(S.nkCols||COL_DEF);t.checked?C.add(t.dataset.colk):C.delete(t.dataset.colk);S.nkCols=Object.keys(COLX).filter(k=>C.has(k));persistSettings();nkRefresh();return}
});
document.addEventListener("input",e=>{if(e.target.id==="hdq"){HDS.q=e.target.value;document.getElementById("hdl").innerHTML=hdMenu();return}if(e.target.id==="ngQ"){const q=norm(e.target.value);document.querySelectorAll("#ngf tr[data-ngh]").forEach(r=>r.hidden=q&&!norm(r.textContent).includes(q))}if(e.target.name&&/^ng_(nam|dien)_/.test(e.target.name)){const f=document.getElementById("hf");if(f)document.getElementById("plNow").innerHTML=ngNowText(readNg(f))}if(e.target.id==="netQ")netFilter();if(e.target.id==="mvQ")mvFilter();const t=e.target;if(t.dataset&&(t.dataset.adv==="v"||t.dataset.adv==="v2")&&t.tagName==="INPUT"){clearTimeout(window.__advT);window.__advT=setTimeout(()=>advChange(t),250)}});
document.addEventListener("toggle",e=>{const d=e.target;if(d.classList&&d.classList.contains("fgr")){d.open?NKG.add(d.dataset.g):NKG.delete(d.dataset.g)}},true);
document.addEventListener("mousedown",e=>{if(!e.target.closest(".ms"))document.querySelectorAll(".msp:not([hidden])").forEach(x=>x.hidden=true)});
document.addEventListener("keydown",e=>{if(e.key==="Escape"){if(document.querySelector(".dlgwrap"))return;if(document.getElementById("layer").innerHTML)pfBack();document.body.classList.remove("nav-open")}});
document.addEventListener("click",e=>{if(document.body.classList.contains("nav-open")&&!e.target.closest("aside.side")&&!e.target.closest(".menu-btn")&&!e.target.closest("[data-act=menu]"))document.body.classList.remove("nav-open")});

if(XEMTHU){xtNap();xtLui()}else loadLocal(); if(!S.firstUse){S.firstUse=todayStr;saveLocal()} render(); decoWatch(); initStore(); xlInit(); imgInit();
if(LOADFAIL)setTimeout(()=>ask("Không đọc được dữ liệu đã lưu",`<p>Dữ liệu sổ đã lưu trên máy này không đọc được (${esc(LOADFAIL)}). Để <b>không ghi đè mất dữ liệu cũ</b>, ứng dụng tạm dừng lưu thay đổi.</p><p>Đóng ứng dụng, mở lại; nếu vẫn báo, không nhập thêm dữ liệu, nhập lại từ file Excel sao lưu gần nhất hoặc liên hệ tác giả để được hỗ trợ.</p>${LIC_CONTACT}`,[{t:"Đóng",v:0}]),400);
})();
</script>
</body>
</html>
