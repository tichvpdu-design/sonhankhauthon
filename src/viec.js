/* VIỆC CẦN LÀM: máy tự soát sổ rồi nhắc bằng lời thường, bấm vào là đến đúng chỗ cần ghi.
   lv: 1 làm ngay · 2 nên làm sớm · 3 để biết trước · 4 bổ sung sổ cho đủ */
const VLV={1:["Làm ngay","Việc quan trọng hoặc đã quá hạn"],2:["Nên làm sớm","Việc cần nhắc, cần báo cho gia đình"],3:["Để biết trước","Việc sắp đến trong năm nay"],4:["Ghi thêm vào sổ cho đủ","Thông tin còn thiếu hoặc ghi chưa đúng"]};
/* mã: [mức, tên việc, cần làm gì, phần hồ sơ mở ra] */
const VD={
 bhhet:[1,"Thẻ bảo hiểm y tế đã hết hạn","Báo gia đình gia hạn. Có thẻ mới thì ghi lại ngày hết hạn.","bh"],
 bh6:[1,"Trẻ dưới 6 tuổi chưa có thẻ bảo hiểm y tế","Trẻ dưới 6 tuổi được cấp thẻ. Nhắc gia đình ra xã làm thủ tục.","bh"],
 bohoc:[1,"Trẻ tuổi học cấp 1, cấp 2 không đi học","Đến nhà vận động, báo nhà trường và xã.","hv"],
 tao:[1,"Có dấu hiệu tảo hôn","Nữ phải đủ 18 tuổi, nam đủ 20 tuổi mới được kết hôn. Xem lại ngày sinh; nếu đúng thì báo xã.","cb"],
 chu0:[1,"Hộ chưa có chủ hộ","Chọn một người trong nhà làm chủ hộ.","!chuho"],
 chu2:[1,"Hộ có hai chủ hộ","Mỗi hộ chỉ có một chủ hộ. Chọn lại cho đúng.","!chuho"],
 xaqua:[1,"Việc xã giao đã quá hạn","Làm xong thì vào Sổ việc thôn đánh dấu đã xong.","!viec"],
 xasap:[2,"Việc xã giao sắp đến hạn","Còn không quá 7 ngày.","!viec"],
 ngheo:[2,"Đến kỳ rà soát hộ nghèo, hộ cận nghèo","Cuối năm rà soát theo hướng dẫn của xã. Có quyết định của xã thì ghi danh sách năm nay vào sổ.","!ngheo"],
 nv17:[2,"Nam đủ 17 tuổi trong năm: đăng ký nghĩa vụ quân sự","Nhắc ra xã đăng ký lần đầu, rồi ghi lại.","nv"],
 nv:[2,"Nam 18 đến 25 tuổi chưa ghi đăng ký nghĩa vụ quân sự","Hỏi lại gia đình, rồi ghi tình trạng.","nv"],
 dbqua:[2,"Đảng viên dự bị đã hết thời gian dự bị","Báo chi bộ làm thủ tục chuyển chính thức.","dg"],
 tc:[2,"Người đủ tuổi nhận trợ cấp mà sổ chưa ghi","Hỏi gia đình đã nhận trợ cấp chưa. Chưa thì hướng dẫn ra xã làm hồ sơ.","cs"],
 bhsap:[2,"Thẻ bảo hiểm y tế sắp hết hạn","Nhắc gia đình gia hạn sớm.","bh"],
 bhchua:[2,"Người chưa có thẻ bảo hiểm y tế","Vận động tham gia. Hộ nghèo thì báo xã để được cấp thẻ.","bh"],
 nhatam:[2,"Hộ đang ở nhà tạm, nhà dột nát","Báo xã để đưa vào danh sách xét hỗ trợ nhà ở.","!ho:nh"],
 neo:[2,"Hộ chỉ có người từ 60 tuổi trở lên","Thường xuyên thăm hỏi, nhất là khi rét, mưa bão.","!ho"],
 kold:[2,"Hộ không có người trong tuổi lao động","Xem gia đình có thuộc diện được giúp đỡ không.","!ho"],
 nghihoc:[2,"Nghỉ học khi đang tuổi học cấp 3","Vận động đi học lại hoặc đi học nghề.","hv"],
 anvang:[2,"Đang chấp hành án tại cộng đồng nhưng vắng mặt","Hỏi rõ đi đâu và báo công an xã.","at"],
 ldtn:[2,"Người 15 đến 35 tuổi chưa có việc làm","Giới thiệu lớp nghề, việc làm khi xã có thông báo.","hv"],
 c14:[3,"Năm nay đủ 14 tuổi: làm thẻ căn cước","Nhắc gia đình đưa ra công an xã.","cc"],
 cdoi:[3,"Năm nay đến tuổi đổi thẻ căn cước (25, 40, 60 tuổi)","Nhắc đi đổi thẻ, rồi ghi lại.","cc"],
 tho:[3,"Năm nay được mừng thọ","Lập danh sách gửi Hội Người cao tuổi và xã.","cb"],
 ts:[3,"Năm học tới vào lớp đầu cấp","Mẫu giáo 3 tuổi, lớp 1, lớp 6, lớp 10. Nhắc gia đình chuẩn bị giấy tờ.","hv"],
 dbsap:[3,"Đảng viên dự bị sắp hết thời gian dự bị","Còn không quá 60 ngày. Báo chi bộ chuẩn bị hồ sơ.","dg"],
 huy:[3,"Năm nay đủ năm tuổi Đảng để xét Huy hiệu Đảng","Báo chi bộ lập danh sách.","dg"],
 qc:[3,"Quần chúng ưu tú đang bồi dưỡng để vào Đảng","Theo dõi, giúp đỡ cùng chi bộ.","dg"],
 nhucau:[3,"Người muốn học nghề","Khi xã mở lớp thì báo cho họ.","hv"],
 anxong:[3,"Mới chấp hành xong án tù trong 12 tháng","Thăm hỏi, giúp đỡ hòa nhập.","at"],
 vang:[3,"Người đang tạm vắng","Khi về thì vào Ghi thay đổi, chọn Đi xa đã trở về.","ct"],
 thieu:[4,"Người còn thiếu thông tin chính","Bấm Ghi thêm để bổ sung phần còn thiếu.","cb"],
 ccthieu:[4,"Người chưa ghi số căn cước, số định danh","Hỏi gia đình, xem trên thẻ hoặc giấy khai sinh rồi ghi vào.","cc"],
 ccsai:[4,"Số căn cước ghi sai hoặc trùng người khác","Xem lại thẻ và ghi đúng 12 số.","cc"],
 ngaysai:[4,"Ngày sinh cần xem lại","Ngày sinh chưa đúng, hoặc tuổi quá lớn.","cb"],
 trung:[4,"Có thể ghi trùng một người hai lần","Nếu đúng là một người, vào Ghi thay đổi, chọn Ghi nhầm, ghi trùng. Nếu là hai người thì ghi thêm tên gọi khác.","cb"],
 sdt:[4,"Số điện thoại ghi chưa đúng","Số điện thoại có 10 số, bắt đầu bằng số 0.","cb"],
 bhtrong:[4,"Người chưa ghi có thẻ bảo hiểm y tế hay không","Hỏi gia đình rồi ghi.","bh"],
 bhhan:[4,"Có thẻ bảo hiểm y tế nhưng chưa ghi ngày hết hạn","Ngày hết hạn xem trên thẻ hoặc trên VNeID.","bh"],
 ngaydi:[4,"Đã chuyển đi nhưng chưa ghi ngày đi","Ghi thêm ngày đi.","ct"],
 kt:[4,"Người khuyết tật chưa ghi mức độ","Xem giấy xác nhận khuyết tật rồi ghi.","cs"],
 dvngay:[4,"Đảng viên chưa ghi ngày vào Đảng","Xem thẻ đảng viên rồi ghi.","dg"],
 nvsai:[4,"Nghĩa vụ quân sự ghi không khớp với tuổi","Xem lại ngày sinh hoặc tình trạng đã ghi.","nv"],
 antd:[4,"Thông tin an ninh chưa ghi rõ hành vi","Ghi theo giấy tờ của cơ quan có thẩm quyền.","at"],
 tuoicon:[4,"Tuổi hoặc quan hệ trong nhà chưa hợp lý","Con lớn tuổi hơn chủ hộ, hoặc chủ hộ dưới 18 tuổi.","cb"],
 maho:[4,"Mã hộ chưa đúng mẫu","Vào Cài đặt, bấm Sửa mã hộ cho đúng mẫu.","!cai"]
};
function viecs(){if(VIEC_)return VIEC_;const G={},C=cfg(),ID=Object.fromEntries(P.map(x=>[x.id,x]));
  const add=(m,o)=>{const kh=`${m}|${o.pid||o.ho||o.vid||""}`;if((V.bo||{})[kh]===CY)return;(G[m]||(G[m]=[])).push({...o,kh})};
  const ng=(m,p,x)=>add(m,{pid:p.id,ho:p.maHo,x});
  const seen=new Map(),ids=new Map();
  for(const p of P){if(isArch(p))continue;const o=parseNS(p.ngaySinh),a=ageOf(p),act=isActive(p);
    if(isDi(p)&&!(parseNS(p.ngayDi)||{}).full)ng("ngaydi",p);
    if(p.dienThoai&&!normPhone(p.dienThoai))ng("sdt",p,p.dienThoai);
    const s=String(p.soDinhDanh||"").replace(/\s/g,"");if(s){if(!/^\d{12}$/.test(s))ng("ccsai",p,"đang ghi "+s);else if(ids.has(s))ng("ccsai",p,"trùng với "+ids.get(s));else ids.set(s,p.hoTen)}
    if(p.hoTen&&o){const k=norm(p.hoTen)+"|"+fmtNS(o),t=seen.get(k);if(t&&!(t.tenKhac&&p.tenKhac&&norm(t.tenKhac)!==norm(p.tenKhac)))ng("trung",p,`cùng tên, cùng ngày sinh với người ở hộ ${hoName(t.maHo)}`);else if(!t)seen.set(k,p)}
    if(o&&(a<0||a>110)||p.ngaySinh&&!o)ng("ngaysai",p,"đang ghi "+p.ngaySinh);
    if(!act)continue;
    const th=[!p.hoTen&&"họ tên",!p.ngaySinh&&"ngày sinh",!p.gioiTinh&&"giới tính",...missingReq(p)].filter(Boolean);if(th.length)ng("thieu",p,"thiếu "+th.join(", "));
    if(!s)ng("ccthieu",p);
    if(!p.bhytCo&&!(a!=null&&a<6))ng("bhtrong",p);
    if(p.dangVien&&!dangInfo(p))ng("dvngay",p);
    if(p.tinhTrang==="Tạm vắng")ng("vang",p,p.noiDi||"");
    if(p.anTT){if(AN_CONGDONG.includes(p.anTT)&&p.tinhTrang==="Tạm vắng")ng("anvang",p);const x=toDate(p.anXong);if(/hòa nhập/.test(p.anTT)&&x&&dayDiff(TODAY,x)>=0&&dayDiff(TODAY,x)<=365)ng("anxong",p,"xong ngày "+fmtD(x));if(!p.anTD)ng("antd",p)}
    if(arr(p.btxh).includes("Người khuyết tật")&&!p.ktMuc)ng("kt",p);
    if(!p.dangVien&&p.quanChung)ng("qc",p,p.ngayHocNhanThuc?"đã học lớp nhận thức về Đảng":"chưa học lớp nhận thức về Đảng");
    if(a==null)continue;const ya=yearAge(p),t=a+" tuổi";
    if(p.gioiTinh==="Nam"){const xong=["Đã đăng ký","Đang tại ngũ","Đã hoàn thành NVQS","Miễn","Tạm hoãn"].includes(p.nvqs);if(ya===17&&!xong)ng("nv17",p);else if(a>=18&&a<=25&&!xong)ng("nv",p,t);if(ya<17&&p.nvqs&&!["Chưa đến tuổi","Chưa đăng ký"].includes(p.nvqs))ng("nvsai",p,`${t}, đang ghi “${p.nvqs}”`)}
    if(a<=20){const g=gradeInfo(p),kd=p.diHoc==="Đã nghỉ học"||p.diHoc==="Chưa đi học";if(g&&g.t>=6&&g.t<=14&&kd)ng("bohoc",p,t+(isPoor(p.maHo)?", "+hoInfo(p.maHo).phanLoai.toLowerCase():""));else if(g&&g.t>=15&&g.t<=17&&p.diHoc==="Đã nghỉ học")ng("nghihoc",p,t);
      const m={3:"vào mẫu giáo",6:"vào lớp 1",11:"vào lớp 6",15:"vào lớp 10"}[NY-o.y];if(m&&!(g&&g.manual)&&p.diHoc!=="Đã nghỉ học")ng("ts",p,m)}
    if(ya===14)ng("c14",p);else if([25,40,60].includes(ya))ng("cdoi",p,`đủ ${ya} tuổi`);
    const vo=p.quanHe==="Vợ"||p.quanHe==="Con dâu",ch=p.quanHe==="Chồng"||p.quanHe==="Con rể";
    if(vo&&a<18||ch&&a<20)ng("tao",p,`${t}, đang ghi là ${p.quanHe.toLowerCase()}`);
    if(p.quanHe==="Chủ hộ"&&a<20&&(p.gioiTinh==="Nam"||a<18)&&P.some(q=>q.maHo===p.maHo&&isActive(q)&&(q.quanHe==="Vợ"||q.quanHe==="Chồng")))ng("tao",p,`chủ hộ mới ${t} đã có vợ hoặc chồng`);
    if(a<18){const q=parentsOf(p,ID);for(const [k,l,c] of [["me",18,"mẹ"],["bo",20,"bố"]]){const x=q[k];if(!x)continue;const b=ageAt(x.ns,p.ngaySinh);if(b!=null&&b>=10&&b<l)add("tao",{pid:x.id||p.id,ho:p.maHo,x:`${x.ten} làm ${c} của ${p.hoTen} khi mới ${b} tuổi`})}}
    if(ya>=70&&ya<=110&&(ya%5===0||ya>=100))ng("tho",p,`tròn ${ya} tuổi`);
    if(p.dangVien){const di=dangInfo(p);if(di){if(p.ttDang==="Dự bị"){const v=toDate(p.ngayVaoDang);if(v){const h=new Date(v);h.setMonth(h.getMonth()+(+C.duBiThang||12));const n=dayDiff(h,TODAY);if(n<0)ng("dbqua",p,"hết dự bị ngày "+fmtD(h));else if(n<=60)ng("dbsap",p,"hết dự bị ngày "+fmtD(h))}}else if(String(C.huyHieu).split(/\D+/).filter(Boolean).map(Number).includes(di.tuoi))ng("huy",p,di.tuoi+" năm tuổi Đảng")}}
    if(a>=+C.tuoiTroCap&&!arr(p.btxh).includes("Người cao tuổi hưởng trợ cấp"))ng("tc",p,t);
    const st=bhytState(p);if(st==="het")ng("bhhet",p,"hết hạn "+p.bhytHan);else if(st==="sap")ng("bhsap",p,"hết hạn "+p.bhytHan);else if(p.bhytCo==="Có"&&!toDate(p.bhytHan))ng("bhhan",p);else if(p.bhytCo!=="Có"&&a<6)ng("bh6",p,t+(p.bhytCo?"":", sổ chưa ghi"));else if(p.bhytCo==="Không")ng("bhchua",p,t+(isPoor(p.maHo)?", "+hoInfo(p.maHo).phanLoai.toLowerCase():""));
    if(a>=15&&a<=35&&p.ngheNghiep==="Chưa có việc làm")ng("ldtn",p,t);
    if(p.nhuCau)ng("nhucau",p,p.nhuCau);
  }
  let ma=0;for(const [ho,M] of hoSong()){const hd=M.filter(p=>p.quanHe==="Chủ hộ"),A=M.map(ageOf).filter(a=>a!=null);
    if(!hoRe().test(ho))ma++;
    if(!hd.length)add("chu0",{ho,x:M.length+" người"});if(hd.length>1)add("chu2",{ho,x:hd.map(x=>x.hoTen).join(", ")});
    if(hd.length===1){const h=ageOf(hd[0]);if(h!=null&&h<18)ng("tuoicon",hd[0],`chủ hộ mới ${h} tuổi`);for(const c of M)if(c.quanHe==="Con"&&h!=null&&ageOf(c)!=null&&ageOf(c)>=h)ng("tuoicon",c,`là con nhưng ${ageOf(c)} tuổi, chủ hộ ${h} tuổi`)}
    if(A.length===M.length&&A.every(a=>a>=60))add("neo",{ho,x:M.length+" người"});else if(A.length===M.length&&!A.some(a=>a>=15&&a<=59))add("kold",{ho,x:M.length+" người"});
    if(hoInfo(ho).loaiNha==="Nhà tạm, dột nát")add("nhatam",{ho,x:hoInfo(ho).phanLoai||""})}
  if(ma)add("maho",{x:ma+" hộ"});
  if(TODAY.getMonth()>=8&&+S.ngNam<CY&&P.length)add("ngheo",{x:"Danh sách trong sổ là của năm "+(S.ngNam||"trước")});
  for(const v of V.viec||[])if(!v.xong){const h=toDate(v.han);if(!h)continue;const n=dayDiff(h,TODAY);if(n<0)add("xaqua",{vid:v.id,t:v.ten,x:"hạn "+v.han});else if(n<=7)add("xasap",{vid:v.id,t:v.ten,x:"hạn "+v.han})}
  return VIEC_=Object.keys(VD).filter(m=>G[m]).map(m=>({m,lv:VD[m][0],t:VD[m][1],h:VD[m][2],s:VD[m][3],L:G[m]}))}
const viecCua=pid=>viecs().filter(g=>g.lv<4||["ccsai","ngaysai","trung"].includes(g.m)).flatMap(g=>g.L.filter(x=>x.pid===pid).map(x=>({g,x})));
const viecDem=()=>viecs().filter(g=>g.lv<=2).length;
function viecHang(g){return `<button class="hang" data-a="moViec" data-v="${g.m}"><b class="so l${g.lv}">${g.L.length}</b><span class="ten"><b>${esc(g.t)}</b><small>${esc(g.h)}</small></span><i class="di">Xem</i></button>`}
PG.viec={t:"Việc cần làm",v(){const V_=viecs();if(!V_.length)return `<div class="trong">${hinh("xong")}<h2>Không có việc nào phải làm</h2><p>Sổ đã đủ. Khi có việc mới, máy sẽ nhắc ở đây.</p></div>`;
  return Object.keys(VLV).map(l=>{const L=V_.filter(g=>g.lv==l);return L.length?`<section class="khoi"><h2 class="tlv l${l}">${VLV[l][0]} <small>${VLV[l][1]}</small></h2><div class="hangs">${L.map(viecHang).join("")}</div></section>`:""}).join("")}};
PG.viec1={t:s=>VD[s.m][1],v(s){const g=viecs().find(x=>x.m===s.m);if(!g)return `<div class="trong">${hinh("xong")}<h2>Đã xong việc này</h2><p>Không còn ai trong danh sách.</p><button class="nut primary" data-a="lui">Quay lại</button></div>`;
  const bh=["bhhet","bhsap","bhhan"].includes(g.m),mo=s.mo||60;return `<div class="chi"><p>${esc(g.h)}</p><div class="nuts">${bh?`<button class="nut primary" data-a="wz" data-v="bhyt" data-m="${g.m}">Gia hạn cho nhiều người một lúc</button>`:""}${g.L.some(x=>x.pid||x.ho)?`<button class="nut" data-a="inViec">${hinh("in")}In danh sách</button>`:""}</div></div>
  <div class="hangs">${g.L.slice(0,mo).map((x,i)=>{const p=x.pid&&P.find(q=>q.id===x.pid);const t=p?fullName(p)||"(chưa có tên)":x.vid?x.t:x.ho?"Hộ "+hoName(x.ho):x.x;return `<div class="hang dung">${p?mat(p):""}<span class="ten"><b>${esc(t)}</b><small>${esc([x.t||!p&&!x.ho?"":p?x.x:x.x,p?"Hộ "+hoName(x.ho):x.ho?x.ho:"",p&&p.dienThoai?fmtPhone(p.dienThoai):""].filter(Boolean).join(" · "))}</small></span><button class="nut primary" data-a="lamViec" data-i="${i}">${g.lv===4?"Ghi thêm":g.s[0]==="!"?"Mở ra":"Ghi lại"}</button>${g.lv<4&&!x.vid&&x.pid?`<button class="nut" data-a="boViec" data-i="${i}">Đã xử lý, thôi nhắc</button>`:""}</div>`}).join("")}</div>${g.L.length>mo?`<button class="nut rong" data-a="themNua">Xem thêm ${g.L.length-mo} dòng nữa</button>`:""}`}};
Object.assign(LAM,{moViec:(b,x)=>nav("viec1",{m:x.v}),themNua(){const s=cur();s.mo=(s.mo||60)+100;const y=scrollY;draw();scrollTo(0,y)},
 lamViec(b,x){const g=viecs().find(v=>v.m===cur().m),o=g.L[+x.i],s=g.s;if(s==="!chuho")return LAM.wz(null,{v:"chuho",ho:o.ho});if(s==="!viec")return nav("so1",{k:"viec"});if(s==="!ngheo")return LAM.moNgheo();if(s==="!cai")return nav("cai");if(s==="!ho")return nav("ho1",{ho:o.ho});if(s==="!ho:nh")return LAM.sua(null,{kd:"h",id:o.ho,ph:"nh"});return LAM.sua(null,{kd:"p",id:o.pid,ph:s})},
 boViec(b,x){const o=viecs().find(v=>v.m===cur().m).L[+x.i];if(ghi("Thôi nhắc việc",o.ho,(P.find(p=>p.id===o.pid)||{}).hoTen,VD[cur().m][1],()=>{V.bo={...(V.bo||{}),[o.kh]:CY}})){draw();toast("Đã cất việc này, năm nay không nhắc nữa",1)}},
 inViec(){const g=viecs().find(v=>v.m===cur().m);inBang(g.t,["TT","Họ và tên","Ngày sinh","Hộ","Điện thoại","Ghi chú"],g.L.map((x,i)=>{const p=P.find(q=>q.id===x.pid)||{};return[i+1,p.hoTen||hoName(x.ho),p.ngaySinh||"",x.ho?hoName(x.ho):"",fmtPhone(p.dienThoai||(x.ho?hoPhone(x.ho):"")),x.x||""]}))}});
function bhytState(p){if(!p.bhytCo)return"_trong";if(p.bhytCo!=="Có")return"chua";const d=toDate(p.bhytHan);if(!d)return"con";const n=dayDiff(d,TODAY);return n<0?"het":n<=(+cfg().bhytNgay||30)?"sap":"con"}
