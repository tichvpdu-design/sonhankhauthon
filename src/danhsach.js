/* LẬP DANH SÁCH: chọn sẵn theo việc xã hay hỏi, xem trước, rồi in hoặc lưu ra Excel */
const COT={ten:["Họ và tên",p=>p.hoTen],khac:["Tên gọi khác",p=>p.tenKhac||""],ns:["Ngày sinh",p=>p.ngaySinh],tuoi:["Tuổi",p=>ageOf(p)??""],gt:["Nam, nữ",p=>p.gioiTinh],dt:["Dân tộc",p=>p.danToc],tg:["Tôn giáo",p=>p.tonGiao],cc:["Số căn cước",p=>p.soDinhDanh],sdt:["Điện thoại",p=>fmtPhone(p.dienThoai)],qh:["Quan hệ với chủ hộ",p=>p.quanHe],ho:["Chủ hộ",p=>hoName(p.maHo)],ma:["Mã hộ",p=>p.maHo],pl:["Diện hộ",p=>isPoor(p.maHo)?hoInfo(p.maHo).phanLoai:""],
 lop:["Lớp",p=>schoolText(p)],bome:["Bố, mẹ",p=>{const q=parentsOf(p);return [q.bo&&q.bo.ten,q.me&&q.me.ten].filter(Boolean).join(", ")}]};
const cF=k=>[F[k].l,p=>giaTri(k,p)],cH=k=>[FH[k].l,h=>giaTri(k,hoInfo(h),1)];
const CHUNG=["ten","ns","gt","dt","ho"];
const COTH={ch:["Chủ hộ",h=>hoName(h)],ma:["Mã hộ",h=>h],sn:["Số người",h=>trongHo(h).length],sdt:["Điện thoại",h=>fmtPhone(hoPhone(h))],cc:["Số căn cước chủ hộ",h=>(trongHo(h).find(p=>p.quanHe==="Chủ hộ")||{}).soDinhDanh||""]};
const T=p=>ageOf(p)??-1,co=(p,k,v)=>arr(p[k]).includes(v),nam=v=>{const o=parseNS(v);return o?o.y:0};
/* mã: [nhóm, tên, người (p) hay hộ (h), điều kiện, cột thêm, tất cả tình trạng cư trú] */
const DS={
 tat:["Người trong thôn","Tất cả người trong thôn","p",()=>1,["cc","qh"]],
 hocc:["Người trong thôn","Chủ hộ","p",p=>p.quanHe==="Chủ hộ",["cc","sdt"]],
 cutri:["Người trong thôn","Người từ 18 tuổi trở lên","p",p=>T(p)>=18,["cc"]],
 tre6:["Người trong thôn","Trẻ dưới 6 tuổi","p",p=>T(p)>=0&&T(p)<6,["bome",cF("bhytCo")]],
 tre16:["Người trong thôn","Trẻ dưới 16 tuổi","p",p=>T(p)>=0&&T(p)<16,["bome","lop"]],
 pn:["Người trong thôn","Phụ nữ 15 đến 49 tuổi","p",p=>p.gioiTinh==="Nữ"&&T(p)>=15&&T(p)<=49,["sdt"]],
 ld:["Người trong thôn","Người trong tuổi lao động (15 đến 59)","p",p=>T(p)>=15&&T(p)<60,[cF("ngheNghiep"),cF("noiLam")]],
 gia:["Người trong thôn","Người từ 60 tuổi trở lên","p",p=>T(p)>=60,["tuoi",cF("btxh")]],
 thoo:["Người trong thôn","Người được mừng thọ năm "+CY,"p",p=>{const y=yearAge(p);return y>=70&&(y%5===0||y>=100)},[["Tuổi mừng thọ",p=>yearAge(p)]]],
 sinh:["Đến, đi, sinh, mất","Trẻ sinh trong năm "+CY,"p",p=>nam(p.ngaySinh)===CY,["bome"],1],
 mat:["Đến, đi, sinh, mất","Người đã mất","p",p=>p.tinhTrang==="Đã mất",[cF("ngayMat")],1],
 den:["Đến, đi, sinh, mất","Người chuyển đến","p",p=>!!p.ngayDen,[cF("ngayDen"),cF("noiDen")],1],
 di:["Đến, đi, sinh, mất","Người đã chuyển đi","p",isDi,[cF("ngayDi"),cF("noiDi")],1],
 tru:["Đến, đi, sinh, mất","Người tạm trú","p",p=>p.tinhTrang==="Tạm trú",["cc",cF("ngayDen"),cF("noiDen")]],
 vang:["Đến, đi, sinh, mất","Người tạm vắng","p",p=>p.tinhTrang==="Tạm vắng",["sdt",cF("ngayDi"),cF("noiDi")]],
 ccno:["Căn cước, VNeID","Người chưa có số căn cước, định danh","p",p=>!p.soDinhDanh,["sdt"]],
 vnno:["Căn cước, VNeID","Người từ 14 tuổi chưa kích hoạt VNeID mức 2","p",p=>T(p)>=14&&!p.dinhDanh2,["cc","sdt"]],
 ccden:["Căn cước, VNeID","Người đến tuổi làm, đổi căn cước năm "+CY,"p",p=>[14,25,40,60].includes(yearAge(p)),[["Đủ tuổi",p=>yearAge(p)],"sdt"]],
 anhno:["Căn cước, VNeID","Người từ 14 tuổi chưa có ảnh căn cước","p",p=>T(p)>=14&&!(imgHas(p.id,"t")&&imgHas(p.id,"s")),["cc"]],
 bhco:["Bảo hiểm y tế","Người có thẻ bảo hiểm y tế còn hạn","p",p=>["con","sap"].includes(bhytState(p)),[cF("bhytMa"),cF("bhytDT"),cF("bhytHan")]],
 bhhet:["Bảo hiểm y tế","Thẻ bảo hiểm y tế hết hạn, sắp hết hạn","p",p=>["het","sap"].includes(bhytState(p)),[cF("bhytHan"),"sdt"]],
 bhno:["Bảo hiểm y tế","Người chưa có thẻ bảo hiểm y tế","p",p=>p.bhytCo==="Không",["pl","sdt"]],
 hoc:["Học hành","Trẻ đang đi học, theo lớp","p",p=>{const g=gradeInfo(p);return T(p)<=20&&g&&g.label&&!["Đã nghỉ học","Chưa đi học"].includes(p.diHoc)},["lop","bome"]],
 dau:["Học hành","Trẻ vào lớp đầu cấp năm học tới","p",p=>[3,6,11,15].includes(NY-nam(p.ngaySinh))&&p.diHoc!=="Đã nghỉ học",[["Vào",p=>({3:"Mẫu giáo",6:"Lớp 1",11:"Lớp 6",15:"Lớp 10"}[NY-nam(p.ngaySinh)])],"bome"]],
 bo:["Học hành","Người dưới 18 tuổi không đi học","p",p=>{const t=SY-nam(p.ngaySinh);return t>=6&&t<18&&["Đã nghỉ học","Chưa đi học"].includes(p.diHoc)},[cF("diHoc"),"bome"]],
 kv:["Việc làm","Người chưa có việc làm","p",p=>p.ngheNghiep==="Chưa có việc làm",["tuoi",cF("daoTao"),"sdt"]],
 xa:["Việc làm","Người đi làm xa","p",p=>["Ngoài xã, trong tỉnh","Ngoài tỉnh","Nước ngoài (xuất khẩu lao động)"].includes(p.noiLam),[cF("ngheNghiep"),cF("noiLam"),"sdt"]],
 nghe:["Việc làm","Người đã học nghề","p",daNghe,[cF("lopNghe")]],
 muon:["Việc làm","Người muốn học nghề","p",p=>!!p.nhuCau,[cF("nhuCau"),"sdt"]],
 nv:["Nghĩa vụ quân sự","Nam từ 17 đến 27 tuổi","p",p=>p.gioiTinh==="Nam"&&yearAge(p)>=17&&T(p)<=27,[cF("nvqs"),cF("hocVan"),"sdt"]],
 bt:["Trợ cấp, người có công","Người hưởng trợ cấp xã hội","p",p=>arr(p.btxh).length>0,[cF("btxh")]],
 kt:["Trợ cấp, người có công","Người khuyết tật","p",p=>co(p,"btxh","Người khuyết tật"),[cF("ktDang"),cF("ktMuc")]],
 cong:["Trợ cấp, người có công","Người có công","p",p=>!!p.ncc,[cF("ncc"),cF("nccTyLe"),cF("nccTroCap")]],
 dv:["Đảng, đoàn thể","Đảng viên","p",p=>!!p.dangVien,[cF("ngayVaoDang"),cF("ngayChinhThuc"),cF("ttDang"),cF("soTheDang")]],
 qc:["Đảng, đoàn thể","Quần chúng ưu tú","p",p=>!p.dangVien&&!!p.quanChung,[cF("ngayHocNhanThuc"),cF("doanTheGT")]],
 hoi:["Đảng, đoàn thể","Đoàn viên, hội viên","p",p=>arr(p.doanThe).length>0,[cF("doanThe")]],
 cv:["Đảng, đoàn thể","Người giữ chức vụ ở thôn","p",p=>arr(p.chucVu).length>0,[cF("chucVu"),"sdt"]],
 ut:["Đảng, đoàn thể","Người uy tín, thầy cúng, trưởng họ","p",p=>arr(p.chucSac).length>0,[cF("chucSac"),"sdt"]],
 an:["An ninh (thông tin kín)","Người có tiền án, tiền sự, chấp hành án","p",p=>!!p.anTT,[cF("anTT"),cF("anTD"),cF("anXong")]],
 hh:["Hộ gia đình","Tất cả các hộ","h",()=>1,["cc","pl"]],
 hn:["Hộ gia đình","Hộ nghèo","h",h=>hoInfo(h).phanLoai==="Hộ nghèo",[cH("chiSo12"),cH("nguyenNhan")]],
 hc:["Hộ gia đình","Hộ cận nghèo","h",h=>hoInfo(h).phanLoai==="Hộ cận nghèo",[cH("chiSo12"),cH("nguyenNhan")]],
 ht:["Hộ gia đình","Hộ mới thoát nghèo, cận nghèo","h",h=>hoInfo(h).phanLoai==="Hộ mới thoát nghèo",[cH("ngheoLS")]],
 hq:["Hộ gia đình","Hộ đã được hỗ trợ","h",h=>(hoInfo(h).hoTro||[]).length>0,[cH("hoTro")]],
 hs:["Hộ gia đình","Hộ sản xuất, kinh doanh giỏi","h",h=>(hoInfo(h).sxkd||[]).length>0,[cH("sxkd")]],
 hv:["Hộ gia đình","Hộ gia đình văn hóa năm "+CY,"h",h=>arr(hoInfo(h).gdvh).includes(String(CY)),[cH("gdvh")]],
 nt:["Nhà ở, nước, điện, mạng","Hộ ở nhà tạm, dột nát","h",h=>hoInfo(h).loaiNha==="Nhà tạm, dột nát",[cH("dienTich"),"pl"]],
 nn:["Nhà ở, nước, điện, mạng","Hộ chưa có nước hợp vệ sinh","h",h=>hoInfo(h).nuocSach==="Không",["pl"]],
 nv2:["Nhà ở, nước, điện, mạng","Hộ chưa có nhà tiêu hợp vệ sinh","h",h=>hoInfo(h).nhaTieu==="Không",["pl"]],
 nd:["Nhà ở, nước, điện, mạng","Hộ chưa có điện lưới","h",h=>hoInfo(h).coDien==="Không",["pl"]],
 ni:["Nhà ở, nước, điện, mạng","Hộ không dùng Internet hoặc sóng yếu","h",h=>{const i=hoInfo(h);return co(i,"internet","Không sử dụng")||SONG_YEU.includes(i.songNet)||SONG_YEU.includes(i.songDD)},[cH("internet"),cH("songNet"),cH("songDD")]],
 vn:["Vật nuôi","Vật nuôi của từng hộ","h",h=>VATNUOI.some(([k])=>+hoInfo(h)[k]),VATNUOI.map(([k])=>cH(k))]
};
function dsKQ(k){const [,,l,f,C,het]=DS[k];if(l==="h"){const X=[COTH.ch,COTH.ma,COTH.sn,COTH.sdt,...C.map(c=>c==="pl"?["Diện hộ",h=>isPoor(h)?hoInfo(h).phanLoai:""]:typeof c==="string"?COTH[c]:c)];return{L:hoSong().map(x=>x[0]).filter(f),cot:X,ho:1}}
  const X=[...CHUNG,...C].map(c=>typeof c==="string"?COT[c]:c);return{L:households().flatMap(x=>x[1]).filter(p=>!isArch(p)&&(het||isActive(p))&&f(p)),cot:X}}
const DSNHOM=[...new Set(Object.values(DS).map(x=>x[0]))];
PG.ds={t:"Lập danh sách",v:()=>`<p class="dan">Chọn danh sách cần lập. Danh sách hiện ra để xem trước, sau đó in hoặc lưu ra Excel.</p><button class="viecw rong" data-a="go" data-v="loc">${hinh("tim")}<span><b>Tự chọn điều kiện</b><small>Khi danh sách cần lập không có ở dưới</small></span></button><div class="dsn">${DSNHOM.map(g=>`<section class="khoi"><h2>${g}</h2>${Object.keys(DS).filter(k=>DS[k][0]===g).map(k=>`<button class="dong1" data-a="moDS" data-v="${k}"><span>${DS[k][1]}</span><b>${dsKQ(k).L.length}</b></button>`).join("")}</section>`).join("")}</div>`};
function bangXem(R,mo){const n=mo||100;return R.L.length?`<div class="cuon"><table><thead><tr><th>TT</th>${R.cot.map(c=>`<th>${esc(c[0])}</th>`).join("")}</tr></thead><tbody>${R.L.slice(0,n).map((x,i)=>`<tr data-a="${R.ho?"moHo":"moNguoi"}" data-v="${esc(R.ho?x:x.id)}"><td>${i+1}</td>${R.cot.map((c,j)=>`<td>${j?esc(c[1](x)??""):`<button class="lien">${esc(c[1](x)||"(chưa có tên)")}</button>`}</td>`).join("")}</tr>`).join("")}</tbody></table></div>${R.L.length>n?`<button class="nut rong" data-a="themNua">Xem thêm ${R.L.length-n} dòng nữa</button>`:""}`:`<div class="trong"><h2>Không có ai trong danh sách này</h2><p>Có thể sổ chưa ghi thông tin đó.</p></div>`}
const nutDS=n=>`<div class="nuts"><button class="nut primary" data-a="inDS" ${n?"":"disabled"}>${hinh("in")}In danh sách</button><button class="nut" data-a="excelDS" ${n?"":"disabled"}>${hinh("excel")}Lưu ra Excel</button></div>`;
PG.ds1={t:s=>DS[s.k][1],v(s){const R=dsKQ(s.k);return `<div class="chi"><p class="to2"><b>${R.L.length}</b> ${R.ho?"hộ":"người"}</p>${nutDS(R.L.length)}</div>${bangXem(R,s.mo)}`}};
/* ----- Tự chọn điều kiện: tuổi, nam nữ và bất cứ thông tin nào trong hồ sơ ----- */
const TRUONGLOC=()=>[...PHAN.flatMap(x=>x[3]).filter(k=>k[0]!=="_"&&k!=="hoTen").map(k=>["p."+k,F[k].l]),...PHANH.flatMap(x=>x[3]).filter(k=>k!=="ghiChu").map(k=>["h."+k,FH[k].l+" (của hộ)"])];
const gtLoc=(p,k)=>{const h=k[0]==="h",c=k.slice(2),f=(h?FH:F)[c],o=h?hoInfo(p.maHo):p;return f.t==="nhieu"?arr(o[c]):[giaTri(c,o,h)].filter(Boolean)};
function locKQ(s){const d=s.l;d.tu=String(s.tu||"").replace(/\D/g,"");d.den=String(s.den||"").replace(/\D/g,"");const L=households().flatMap(x=>x[1]).filter(p=>!isArch(p)&&isActive(p)&&(!d.tu||T(p)>=+d.tu)&&(!d.den||T(p)>=0&&T(p)<=+d.den)&&(!d.gt||p.gioiTinh===d.gt)&&d.dk.every(x=>!x.k||!x.v||(x.v==="__co"?gtLoc(p,x.k).length>0:x.v==="__ko"?!gtLoc(p,x.k).length:gtLoc(p,x.k).includes(x.v))));
  return{L,cot:[...CHUNG.map(c=>COT[c]),...d.dk.filter((x,i)=>x.k&&!["p.danToc","p.gioiTinh","p.ngaySinh"].includes(x.k)&&d.dk.findIndex(y=>y.k===x.k)===i).map(x=>[(TRUONGLOC().find(y=>y[0]===x.k)||[])[1],p=>gtLoc(p,x.k).join(", ")])]}}
const locTen=s=>{const d=s.l;return ["Danh sách",d.gt?d.gt.toLowerCase():"người",d.tu&&"từ "+d.tu+" tuổi",d.den&&"đến "+d.den+" tuổi",...d.dk.filter(x=>x.k&&x.v).map(x=>`${(TRUONGLOC().find(y=>y[0]===x.k)||[])[1].replace(/^./,c=>c.toLowerCase()).replace(/^vN/,"VN").replace(/^bH/,"BH")}: ${x.v==="__co"?"có ghi":x.v==="__ko"?"chưa ghi":x.v}`)].filter(Boolean).join(", ").replace("Danh sách, ","Danh sách ")};
PG.loc={t:"Tự chọn điều kiện",v(s){s.l||(s.l={tu:"",den:"",gt:"",dk:[{k:"",v:""}]});const d=s.l,TL=TRUONGLOC();
  return `<div class="locb"><div class="locd"><b>Tuổi</b><label>từ <input class="ngan" type="text" inputmode="numeric" data-tim="tu" value="${esc(s.tu||"")}" aria-label="Từ tuổi"></label><label>đến <input class="ngan" type="text" inputmode="numeric" data-tim="den" value="${esc(s.den||"")}" aria-label="Đến tuổi"></label><b>Nam, nữ</b><select data-doi="doiLoc" data-c="gt" aria-label="Nam, nữ"><option value="">Cả hai</option>${["Nam","Nữ"].map(x=>`<option ${x===d.gt?"selected":""}>${x}</option>`).join("")}</select></div>
  ${d.dk.map((x,i)=>{const O=x.k?[...new Set(P.filter(isActive).flatMap(p=>gtLoc(p,x.k)))].sort((a,b)=>a.localeCompare(b,"vi",{numeric:true})):[];return `<div class="locd"><b>${i?"và có":"Có"}</b><select data-doi="doiLoc" data-c="k" data-i="${i}" aria-label="Thông tin"><option value="">— Chọn thông tin —</option>${TL.map(([k,l])=>`<option value="${k}" ${k===x.k?"selected":""}>${esc(l)}</option>`).join("")}</select>${x.k?`<b>là</b><select data-doi="doiLoc" data-c="v" data-i="${i}" aria-label="Giá trị"><option value="">— Bất kỳ —</option><option value="__co" ${x.v==="__co"?"selected":""}>(đã ghi)</option><option value="__ko" ${x.v==="__ko"?"selected":""}>(chưa ghi)</option>${O.slice(0,300).map(o=>`<option value="${esc(o)}" ${o===x.v?"selected":""}>${esc(o)}</option>`).join("")}</select>`:""}</div>`}).join("")}${d.dk.length<4?'<button class="nut nho" data-a="themLoc">+ Thêm điều kiện</button>':""}</div>
  <div id="kq">${locHien(s)}</div>`},tim(s){document.getElementById("kq").innerHTML=locHien(s)}};
function locHien(s){const R=locKQ(s);return `<div class="chi"><p class="to2"><b>${R.L.length}</b> người</p>${nutDS(R.L.length)}</div>${bangXem(R,s.mo)}`}
function dsHien(){const s=cur();return s.p==="loc"?[locTen(s),locKQ(s)]:["Danh sách "+DS[s.k][1].toLowerCase().replace("tất cả ","").replace(/vneid/g,"VNeID"),dsKQ(s.k)]}
Object.assign(LAM,{moDS:(b,x)=>nav("ds1",{k:x.v}),
 doiLoc(t){const s=cur(),D=t.dataset;if(D.i!=null){const r=s.l.dk[+D.i];r[D.c]=t.value;if(D.c==="k")r.v=""}else s.l[D.c]=t.value;s.mo=0;veLai()},
 themLoc(){cur().l.dk.push({k:"",v:""});draw()},
 inDS(){const [t,R]=dsHien();inBang(t,["TT",...R.cot.map(c=>c[0])],R.L.map((x,i)=>[i+1,...R.cot.map(c=>c[1](x)??"")]))},
 async excelDS(){const [t,R]=dsHien();const wb=XLSX.utils.book_new();XLSX.utils.book_append_sheet(wb,sheetOf(`${t.toUpperCase()} – THÔN ${S.thon.toUpperCase()}, XÃ ${XA().toUpperCase()}`,["TT",...R.cot.map(c=>c[0])],R.L.map((x,i)=>[i+1,...R.cot.map(c=>c[1](x)??"")])),"Danh sách");await saveFile(`${norm(t).replace(/[^a-z0-9]+/g,"_").slice(0,60)}.xlsx`,wb)}});
