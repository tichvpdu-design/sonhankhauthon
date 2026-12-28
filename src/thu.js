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
  const nsA=a=>fmtD(new Date(CY-a,0,1+ri(0,Math.max(0,doy-1))));                    // đủ đúng a tuổi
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
