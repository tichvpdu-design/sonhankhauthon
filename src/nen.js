/* NỀN DỮ LIỆU: danh mục, cách tính tuổi, lớp học, mã hộ, hộ nghèo theo năm, bố mẹ.
   Giữ nguyên cách tính và tên trường của các bản 4.x để mở được sổ cũ. */
/* ---------- Danh mục (mục cuối "Khác" cho phép gõ tay) ---------- */
const DANTOC=["Mông","Hà Nhì","Dao","Giáy","Kinh","Tày","Phù Lá","Khác"];
const QUANHE=["Chủ hộ","Vợ","Chồng","Con","Con nuôi","Con dâu","Con rể","Cháu","Bố","Mẹ","Ông","Bà","Anh, chị, em","Khác"];
const NGHE=["Làm nông, lâm nghiệp","Cán bộ, công chức, viên chức","Công nhân","Lao động tự do","Buôn bán, dịch vụ","Học sinh, sinh viên","Nội trợ","Hưu trí","Chưa có việc làm","Khác"];
const HOCVAN=["Không biết chữ","Biết chữ (chưa TN tiểu học)","Tốt nghiệp tiểu học","Tốt nghiệp THCS","Tốt nghiệp THPT","Khác"];
const DAOTAO=["Chưa qua đào tạo","Sơ cấp","Trung cấp","Cao đẳng","Đại học","Thạc sĩ","Tiến sĩ","Khác"];
const HOIVIEN=["Đoàn Thanh niên","Hội Cựu chiến binh","Hội Nông dân","Hội Liên hiệp Phụ nữ","Hội Người cao tuổi","Hội Chữ thập đỏ","Hội Khuyến học","Khác"];
const TONGIAO=["Không","Phật giáo","Công giáo","Tin lành","Khác"];
const CHUCVU=["Bí thư chi bộ","Phó Bí thư chi bộ","Trưởng thôn","Phó Trưởng thôn","Trưởng ban công tác Mặt trận","Lực lượng an ninh cơ sở","Người bản số","Tổ công nghệ số cộng đồng","Chi hội trưởng Hội Phụ nữ","Chi hội trưởng Hội Nông dân","Chi hội trưởng Hội Cựu chiến binh","Bí thư Chi đoàn","Nhân viên y tế thôn bản","Khác"];
const CHUCSAC=["Thầy mo","Thầy cúng","Người có uy tín","Trưởng dòng họ","Khác"];
const ANNINH=["Có tiền án (chưa được xóa án tích)","Có tiền sự (còn trong thời hạn)","Đang chấp hành án phạt tù","Đang chấp hành án treo","Đang chấp hành án cải tạo không giam giữ","Đã chấp hành xong án phạt tù, đang tái hòa nhập","Đang bị áp dụng biện pháp giáo dục tại xã","Khác"];
const AN_CONGDONG=["Đang chấp hành án treo","Đang chấp hành án cải tạo không giam giữ","Đang bị áp dụng biện pháp giáo dục tại xã"];
// Giai đoạn: "2026 - 2030"
const periodOf=y=>{const s=2021+5*Math.floor((+y-2021)/5);return `${s} - ${s+4}`};
function normGD(v){const m=String(v||"").trim().match(/^(\d{4})\s*[-–—]\s*(\d{4})$/);return m&&+m[2]>+m[1]?`${m[1]} - ${m[2]}`:""}
const gdStart=v=>+(String(v||"").match(/\d{4}/)||[0])[0];
function migrateHH(h){if(h&&Array.isArray(h.sxkd))h.sxkd=h.sxkd.map(x=>{if(!x.giaiDoan&&x.nam)x={cap:x.cap,giaiDoan:periodOf(x.nam)};else if(x.giaiDoan)x={...x,giaiDoan:normGD(x.giaiDoan)||x.giaiDoan};delete x.nam;delete x.linhVuc;delete x.soQD;return x});return h}
const INTERNET=["VNPT","Viettel","FPT","Không sử dụng","Khác"];
const DIDONG=["Viettel","Vinaphone","Mobifone","Không sử dụng","Khác"];
const SONG=["Không có","Yếu","Bình thường","Mạnh"];
const SONG_YEU=["Không có","Yếu"];
const HOTRO=["Xây nhà tình nghĩa","Nhà đại đoàn kết","Xóa nhà tạm, nhà dột nát","Chương trình MTQG giảm nghèo bền vững","Chương trình MTQG phát triển KT-XH vùng đồng bào DTTS và miền núi","Chương trình MTQG xây dựng nông thôn mới","Hỗ trợ sinh kế (giống, vật nuôi)","Khác"];
const DIHOC=["Đang đi học","Chưa đi học","Đã nghỉ học","Khác"];
const NVQS=["Chưa đến tuổi","Chưa đăng ký","Đã đăng ký","Tạm hoãn","Miễn","Đang tại ngũ","Đã hoàn thành NVQS","Khác"];
const CUTRU=["Thường trú","Tạm trú","Tạm vắng","Đã chuyển đi","Đã mất","Lưu trữ","Khác"];
// “Lưu trữ”: hồ sơ nhập nhầm, trùng – giữ lại để không mất lịch sử, không tính vào số liệu, khôi phục được
const TTDANG=["Chính thức","Dự bị","Miễn sinh hoạt","Sinh hoạt tạm thời nơi khác","Khác"];
const DOANTHE=["Đoàn Thanh niên","Hội Liên hiệp Phụ nữ","Hội Nông dân","Hội Cựu chiến binh","Khác"];
const NCC=["Thân nhân liệt sĩ","Thương binh","Bệnh binh","Người hoạt động kháng chiến","Người hoạt động kháng chiến bị nhiễm chất độc hóa học","Người có công giúp đỡ cách mạng","Bà mẹ Việt Nam anh hùng","Khác"];
const BTXH=["Người cao tuổi hưởng trợ cấp","Người khuyết tật","Trẻ mồ côi","Người đơn thân nuôi con thuộc hộ nghèo","Khác"];
const KTDANG=["Vận động","Nghe, nói","Nhìn","Thần kinh, tâm thần","Trí tuệ","Khác"];
const KTMUC=["Nhẹ","Nặng","Đặc biệt nặng","Khác"];
const COKHONG=["Có","Không","Khác"];
const BHYTDT=["Hộ nghèo","Hộ cận nghèo","Dân tộc thiểu số vùng đặc biệt khó khăn","Trẻ em dưới 6 tuổi","Người có công","Bảo trợ xã hội","Người cao tuổi","Học sinh, sinh viên","Hộ gia đình tự đóng","Người lao động","Cán bộ, công chức, viên chức","Khác"];
const VIECLAM=["Có việc làm ổn định","Có việc làm thời vụ","Chưa có việc làm","Không tham gia lao động","Khác"];
const NOILAM=["Tại xã","Ngoài xã, trong tỉnh","Ngoài tỉnh","Nước ngoài (xuất khẩu lao động)","Khác"];
const TDNGHE=["Dưới 3 tháng","Sơ cấp","Trung cấp","Cao đẳng","Khác"];
const PLHO=["Không thuộc diện","Hộ nghèo","Hộ cận nghèo","Hộ mới thoát nghèo","Khác"];
const NGNGHEO=["Thiếu đất sản xuất","Thiếu vốn","Thiếu lao động","Ốm đau, bệnh tật","Thiếu kiến thức sản xuất","Đông người ăn theo","Khác"];
const THIEUHUT=["Việc làm","Y tế","Giáo dục","Nhà ở","Nước sạch, vệ sinh","Thông tin","Khác"];
const LOAINHA=["Kiên cố","Bán kiên cố","Nhà tạm, dột nát","Khác"];
const CAPSX=["Cấp xã","Cấp tỉnh","Cấp Trung ương","Khác"];
const LVSX=["Trồng trọt","Chăn nuôi","Dược liệu, thảo quả","Lâm nghiệp","Du lịch cộng đồng, homestay","Dịch vụ, buôn bán","Khác"];
const REL_ORDER=Object.fromEntries(QUANHE.map((q,i)=>[q,i]));
const CFG_DEF={tuoiTroCap:75,duBiThang:12,huyHieu:"30, 40, 45, 50, 55, 60, 65, 70, 75, 80, 85, 90",tuoiMienSH:70,bhytNgay:30,mdDanToc:"",mdTonGiao:"Không",mdChiBo:""};

/* ---------- Trạng thái ---------- */
let P=[]; let S={thon:"",xa:"Y Tý",tinh:"Lào Cai",cfg:{...CFG_DEF},lic:{},firstUse:"",lastSeen:""};
const XA=()=>S.xa||"...", TINH=()=>S.tinh||"..."; let HH={};
const LKEY="nhankhau-thon-v1";
const TODAY=new Date(), CY=TODAY.getFullYear();
const pad=n=>String(n).padStart(2,"0");
const todayStr=`${pad(TODAY.getDate())}/${pad(TODAY.getMonth()+1)}/${CY}`;
const SY=TODAY.getMonth()>=8?CY:CY-1, NY=SY+1;
const CUR_GD=periodOf(CY);
const cfg=()=>({...CFG_DEF,...(S.cfg||{})});

/* ---------- Tiện ích ---------- */
const esc=s=>String(s==null?"":s).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
const norm=s=>String(s||"").normalize("NFD").replace(/[\u0300-\u036f]/g,"").replace(/đ/g,"d").replace(/Đ/g,"D").toLowerCase().replace(/\s+/g," ").trim();
const uid=()=>"p"+Date.now().toString(36)+Math.random().toString(36).slice(2,7);
const arr=v=>Array.isArray(v)?v:(v?String(v).split(/\s*;\s*/).filter(Boolean):[]);
function parseNS(s){
  s=String(s||"").trim(); let m=s.match(/^(\d{1,2})[\/\-.](\d{1,2})[\/\-.](\d{4})$/);
  if(m){const d=+m[1],mo=+m[2],y=+m[3];const dt=new Date(y,mo-1,d);
    if(dt.getFullYear()!==y||dt.getMonth()!==mo-1||dt.getDate()!==d)return null;return{d,m:mo,y,full:true}}
  m=s.match(/^(\d{4})$/); if(m)return{y:+m[1],full:false}; return null;
}
const fmtNS=o=>o.full?`${pad(o.d)}/${pad(o.m)}/${o.y}`:String(o.y);
const fmtMoney=v=>{const n=+String(v||"").replace(/[^\d]/g,"");return n?n.toLocaleString("de-DE")+" đồng":String(v||"")};
// Số điện thoại: lưu dạng 10–11 chữ số bắt đầu bằng 0; hiển thị dạng 0866.047.286
function normPhone(v){let s=String(v||"").replace(/[^\d+]/g,"");if(s.startsWith("+84"))s="0"+s.slice(3);else if(s.startsWith("84")&&s.length===11)s="0"+s.slice(2);return /^0\d{9,10}$/.test(s)?s:""}
const fmtPhone=v=>{const s=String(v||"");return /^0\d{9}$/.test(s)?`${s.slice(0,4)}.${s.slice(4,7)}.${s.slice(7)}`:s};
// Họ tên kèm tên gọi khác (biệt danh) để phân biệt người trùng tên
const fullName=p=>(p.hoTen||"")+(p.tenKhac?` (${p.tenKhac})`:"");
// Đã qua đào tạo nghề: đã tham gia ít nhất 1 lớp đào tạo nghề (thẻ Lao động, nghề)
const daNghe=p=>(p.lopNghe||[]).length>0;
// Không thuộc lực lượng lao động
const NGOAI_LD=["Học sinh, sinh viên","Hưu trí","Nội trợ"];
const fmtD=d=>`${pad(d.getDate())}/${pad(d.getMonth()+1)}/${d.getFullYear()}`;
function toDate(s){const o=parseNS(s);return o&&o.full?new Date(o.y,o.m-1,o.d):null}
// Số ngày giữa hai ngày theo lịch, bỏ qua giờ phút (thẻ hết hạn hôm nay vẫn còn hạn đến hết ngày)
const dayNo=d=>Date.UTC(d.getFullYear(),d.getMonth(),d.getDate())/86400000;
const dayDiff=(a,b)=>dayNo(a)-dayNo(b);
function ageOf(p){const o=parseNS(p.ngaySinh);if(!o)return null;let a=CY-o.y;
  if(o.full){const mm=TODAY.getMonth()+1;if(mm<o.m||(mm===o.m&&TODAY.getDate()<o.d))a--}return a}
const yearAge=p=>{const o=parseNS(p.ngaySinh);return o?CY-o.y:null};
const isActive=p=>!["Đã chuyển đi","Đã mất","Lưu trữ"].includes(p.tinhTrang);
const isArch=p=>p.tinhTrang==="Lưu trữ";
// 4.7: người đã chuyển đi khỏi thôn (gạch ngang tên); hộ đã chuyển đi = không còn ai cư trú, có người ghi chuyển đi
const isDi=p=>p.tinhTrang==="Đã chuyển đi";
function gradeInfo(p){
  const o=parseNS(p.ngaySinh); if(!o)return null; const t=SY-o.y;
  let g, manual=false;
  if(p.lopThucTe!==""&&p.lopThucTe!=null&&p.namHocGhi){g=+p.lopThucTe+(SY-+p.namHocGhi);manual=true}
  else g=t-5;
  if(!manual&&g<=0){ if(t>=3)return{cap:"Mầm non",label:`Mẫu giáo ${t}–${t+1} tuổi`,g:0,t}; if(t>=0)return{cap:"Nhà trẻ",label:"Nhà trẻ",g:-1,t}; return null}
  if(g>12)return{cap:"Hết tuổi phổ thông",label:"",g,t,manual};
  if(g<1)g=1;
  return{cap:g<=5?"Tiểu học":g<=9?"THCS":"THPT",label:`Lớp ${g}`,g,t,manual};
}
function schoolText(p){
  if(!isActive(p))return"";const a=ageOf(p); if(a==null||a>20)return"";
  if(p.diHoc==="Đã nghỉ học")return"Đã nghỉ học";
  const gi=gradeInfo(p); if(!gi||!gi.label)return"";
  if(p.diHoc==="Chưa đi học"&&gi.g>=1)return"Chưa đi học";
  return gi.label+(gi.g>=1?` · ${gi.cap}`:"");
}
const thonCode=n=>String(n||"").normalize("NFD").replace(/[\u0300-\u036f]/g,"").replace(/đ/g,"d").replace(/Đ/g,"D").split(/[^A-Za-z0-9]+/).filter(Boolean).map(w=>w[0].toUpperCase()+w.slice(1).toLowerCase()).join("");
const hoPrefix=()=>thonCode(S.thon);
const hoRe=()=>new RegExp("^"+hoPrefix()+"_(\\d{3,})$");
const fmtHo=n=>hoPrefix()+"_"+String(n).padStart(3,"0");
// Mã hộ mới: lấp số còn thiếu nhỏ nhất, không thiếu thì tạo số tiếp theo
function nextHo(){const re=hoRe(),used=new Set();for(const c of [...P.map(p=>p.maHo),...Object.keys(HH)]){const m=String(c||"").match(re);if(m)used.add(+m[1])}let n=1;while(used.has(n))n++;return fmtHo(n)}
function badCodes(){if(!S.thon)return[];const re=hoRe();return [...new Set(P.map(p=>p.maHo).filter(Boolean))].filter(c=>!re.test(c))}
// Đổi các mã hộ chưa đúng mẫu sang <MãThôn>_NNN, giữ số cũ nếu còn trống
function normalizeCodes(){const re=hoRe(),codes=[...new Set([...P.map(p=>p.maHo),...Object.keys(HH)])].filter(Boolean);
  const used=new Set(codes.map(c=>(String(c).match(re)||[])[1]).filter(Boolean).map(Number)),map={};
  for(const c of codes.sort((a,b)=>String(a).localeCompare(String(b),"vi",{numeric:true}))){if(re.test(c))continue;const m=String(c).match(/(\d+)\s*$/);let n=m?+m[1]:0;if(!n||used.has(n)){n=1;while(used.has(n))n++}used.add(n);map[c]=fmtHo(n)}
  P.forEach(p=>{if(map[p.maHo])p.maHo=map[p.maHo]});for(const k in map)if(HH[k]){HH[map[k]]=HH[k];delete HH[k]}return Object.keys(map).length}
function households(){
  const m=new Map();
  for(const p of P){const k=String(p.maHo||"").trim()||"(chưa có mã hộ)";if(!m.has(k))m.set(k,[]);m.get(k).push(p)}
  for(const a of m.values())a.sort((a,b)=>(REL_ORDER[a.quanHe]??99)-(REL_ORDER[b.quanHe]??99)||(yearAge(b)||0)-(yearAge(a)||0));
  return [...m.entries()].sort((a,b)=>a[0].localeCompare(b[0],"vi",{numeric:true}));
}
const hoInfo=ho=>HH[ho]||{};
// Lịch sử hộ nghèo, cận nghèo theo năm → phân loại của năm hiện tại
const DIENNGHEO=["Hộ nghèo","Hộ cận nghèo"];
const ngLS=h=>(h&&Array.isArray(h.ngheoLS)?h.ngheoLS:[]).filter(x=>x&&/^\d{4}$/.test(String(x.nam))&&DIENNGHEO.includes(x.dien));
// Năm danh sách hộ nghèo, cận nghèo của thôn đang dùng (S.ngNam = năm mới nhất thôn đã xác nhận danh sách).
// Sang năm mới mà thôn chưa cập nhật danh sách năm nay thì tạm giữ kết quả năm trước, không tự tính là thoát nghèo.
const NGY=()=>{const n=+S.ngNam||0;return n&&n<CY?n:CY};
// Năm xét của từng hộ: hộ đã có dòng của năm mới hơn (bổ sung trong năm) thì dùng năm đó
const ngRefY=h=>{const r=NGY();if(r>=CY)return CY;const ys=ngLS(h).map(x=>+x.nam).filter(y=>y>r&&y<=CY);return ys.length?Math.max(...ys):r};
function ngMaxY(){let m=0;for(const k in HH)for(const x of ngLS(HH[k]))if(+x.nam<=CY&&+x.nam>m)m=+x.nam;return m}
function plOf(h){const L=ngLS(h),R=ngRefY(h),at=y=>L.find(x=>+x.nam===y);const cur=at(R);if(cur)return cur.dien;if(at(R-1))return "Hộ mới thoát nghèo";if(L.length)return "Không thuộc diện";return h&&h.phanLoai==="Không thuộc diện"?"Không thuộc diện":""}
function migrateNg(h){if(!h||Array.isArray(h.ngheoLS))return;h.ngheoLS=[];if(DIENNGHEO.includes(h.phanLoai))h.ngheoLS.push({nam:String(CY),dien:h.phanLoai});else if(h.phanLoai==="Hộ mới thoát nghèo")h.ngheoLS.push({nam:String(CY-1),dien:"Hộ nghèo"})}
function refreshPL(){if(!S.ngNam){const m=ngMaxY();if(m){S.ngNam=String(m);persistSettings()}}for(const k in HH){const h=HH[k];if(!h)continue;migrateNg(h);const L=ngLS(h);h.phanLoai=plOf(h);h.namRaSoat=L.length?String(Math.max(...L.map(x=>+x.nam))):(h.namRaSoat||"");const prev=L.find(x=>+x.nam===ngRefY(h)-1);h.thoatTu=h.phanLoai==="Hộ mới thoát nghèo"&&prev?prev.dien:""}}
const ngHist=h=>ngLS(h).slice().sort((a,b)=>a.nam-b.nam).map(x=>`${x.nam}: ${x.dien==="Hộ nghèo"?"nghèo":"cận nghèo"}`).join("; ");
const ngYears=(h,d)=>ngLS(h).filter(x=>x.dien===d).length;
const isPoor=ho=>["Hộ nghèo","Hộ cận nghèo"].includes(hoInfo(ho).phanLoai);
function dangInfo(p){const v=toDate(p.ngayVaoDang)||(parseNS(p.ngayVaoDang)?new Date(parseNS(p.ngayVaoDang).y,0,1):null);return v?{vao:v,tuoi:CY-v.getFullYear()}:null}

// Tuổi của bố/mẹ tại thời điểm sinh con
function ageAt(pns,cns){const a=parseNS(pns),b=parseNS(cns);if(!a||!b)return null;let n=b.y-a.y;if(a.full&&b.full&&(b.m<a.m||(b.m===a.m&&b.d<a.d)))n--;return n}
// Ai được chọn làm bố, mẹ: Cháu -> con, con rể/con dâu; Con -> chủ hộ, chồng/vợ
const PAR_REL={"Cháu":{bo:["Con","Con rể"],me:["Con","Con dâu"]},"Con":{bo:["Chủ hộ","Chồng"],me:["Chủ hộ","Vợ"]}};
const needPar=p=>p.quanHe==="Con"||p.quanHe==="Cháu";
const hasPar=(p,k)=>!!(p[k+"Id"]||p[k+"Ten"]||p[k+"Khong"]);
// Bố, mẹ của con, cháu: theo trường đã ghi; con chưa ghi thì suy ra từ chủ hộ và vợ/chồng
function inferCon(p){const M=P.filter(x=>x.maHo===p.maHo&&x.id!==p.id),hd=M.filter(x=>x.quanHe==="Chủ hộ"),vo=M.filter(x=>x.quanHe==="Vợ"),ch=M.filter(x=>x.quanHe==="Chồng");if(hd.length!==1)return{};const h=hd[0];
  return{bo:h.gioiTinh==="Nam"?h:(ch.length===1?ch[0]:null),me:h.gioiTinh==="Nữ"?h:(vo.length===1?vo[0]:null)}}
function parentsOf(p,ID){ID=ID||Object.fromEntries(P.map(x=>[x.id,x]));if(!needPar(p)&&!hasPar(p,"bo")&&!hasPar(p,"me"))return{};
  const one=k=>p[k+"Khong"]?null:p[k+"Id"]&&ID[p[k+"Id"]]?{id:p[k+"Id"],ten:ID[p[k+"Id"]].hoTen,ns:ID[p[k+"Id"]].ngaySinh}:(p[k+"Ten"]?{ten:p[k+"Ten"],ns:p[k+"Ns"]}:null);
  if(p.quanHe==="Con"&&!hasPar(p,"bo")&&!hasPar(p,"me")){const f=inferCon(p);return{bo:f.bo&&{id:f.bo.id,ten:f.bo.hoTen,ns:f.bo.ngaySinh},me:f.me&&{id:f.me.id,ten:f.me.hoTen,ns:f.me.ngaySinh},inferred:true}}
  return{bo:one("bo"),me:one("me")}}
function nuoiOf(p,ID){ID=ID||Object.fromEntries(P.map(x=>[x.id,x]));return [1,2].map(i=>p["nuoi"+i+"Id"]&&ID[p["nuoi"+i+"Id"]]?ID[p["nuoi"+i+"Id"]].hoTen:p["nuoi"+i+"Ten"]).filter(Boolean)}
const KHONGRO=["khong ro","khong co","khong xac dinh"];
// Nhập Excel, mở dữ liệu cũ: liên kết tên bố, mẹ, người nhận nuôi với thành viên trong hộ; con chưa ghi thì lấy chủ hộ và vợ/chồng
function resolveParents(list){const keep=P;P=list;try{for(const p of list){
  if(p.quanHe!=="Con nuôi")for(const k of ["nuoi1Id","nuoi1Ten","nuoi2Id","nuoi2Ten"])delete p[k];
  if(needPar(p)){const R=PAR_REL[p.quanHe];
    for(const [k,g] of [["bo","Nam"],["me","Nữ"]]){const ten=p[k+"Ten"];if(!ten||p[k+"Id"])continue;if(KHONGRO.includes(norm(ten))){p[k+"Khong"]=true;delete p[k+"Ten"];delete p[k+"Ns"];continue}const ns=parseNS(p[k+"Ns"]);
      const m=list.filter(x=>x.maHo===p.maHo&&x.id!==p.id&&norm(x.hoTen)===norm(ten)&&R[k].includes(x.quanHe)&&x.gioiTinh===g&&(!ns||x.ngaySinh===fmtNS(ns)));
      if(m.length===1){p[k+"Id"]=m[0].id;delete p[k+"Ten"];delete p[k+"Ns"]}}
    if(p.quanHe==="Con"&&!hasPar(p,"bo")&&!hasPar(p,"me")){const f=inferCon(p);if(f.bo)p.boId=f.bo.id;if(f.me)p.meId=f.me.id}}
  if(p.quanHe==="Con nuoi"||p.quanHe==="Con nuôi"){for(const i of [1,2]){const ten=p["nuoi"+i+"Ten"];if(!ten||p["nuoi"+i+"Id"])continue;let m=list.filter(x=>x.maHo===p.maHo&&x.id!==p.id&&norm(x.hoTen)===norm(ten));if(m.length>1)m=m.filter(x=>["Chủ hộ","Vợ","Chồng"].includes(x.quanHe));if(m.length===1){p["nuoi"+i+"Id"]=m[0].id;delete p["nuoi"+i+"Ten"]}}}
}}finally{P=keep}return list}
// Thông tin bắt buộc còn thiếu (ngoài họ tên, ngày sinh, giới tính đã có cảnh báo riêng)
function missingReq(p){const m=[];if(!p.danToc)m.push("dân tộc");if(!p.tonGiao)m.push("tôn giáo");if(!p.quanHe)m.push("quan hệ với chủ hộ");
  if(needPar(p)){if(!hasPar(p,"bo"))m.push("bố");if(!hasPar(p,"me"))m.push("mẹ")}
  if(p.quanHe==="Con nuôi"&&!(p.nuoi1Id||p.nuoi1Ten))m.push("người nhận nuôi");return m}

function migrateHoPhone(){for(const ho in HH){const h=HH[ho];if(!h||!h.sdt)continue;const cs=P.find(x=>x.maHo===ho&&x.quanHe==="Chủ hộ");const n=normPhone(h.sdt);if(cs&&!cs.dienThoai&&n)cs.dienThoai=n;delete h.sdt}}
const hoPhone=ho=>{const cs=P.find(x=>x.maHo===ho&&x.quanHe==="Chủ hộ"&&isActive(x));return cs&&cs.dienThoai?cs.dienThoai:""};
const compact=o=>{const r={};for(const k in o){const v=o[k];if(v===""||v==null||v===false||(Array.isArray(v)&&!v.length))continue;r[k]=v}return r};
function migrate(p){if(p.ngheNghiep){const a=ageOf(p);if(a!=null&&a<15)p.ngheNghiep=""}if(p.ngheNghiep==="Trẻ em chưa đi học")p.ngheNghiep="";if(p.ngheNghiep==="Đi làm ăn xa"){p.ngheNghiep="Lao động tự do";if(!p.noiLam)p.noiLam="Ngoài tỉnh"}if(p.daChet&&p.tinhTrang!=="Đã mất")p.tinhTrang="Đã mất";delete p.daChet;if(p.viecLam==="Chưa có việc làm")p.ngheNghiep="Chưa có việc làm";if(p.tenNghe&&(!p.ngheNghiep||p.ngheNghiep==="Khác"))p.ngheNghiep=p.tenNghe;delete p.viecLam;delete p.coNghe;delete p.tenNghe;if(p.uyTin){p.chucSac=[...new Set([...arr(p.chucSac),"Người có uy tín"])]}delete p.uyTin;if(p.daoTao==="Sơ cấp, chứng chỉ nghề")p.daoTao="Sơ cấp";return p}
function headOf(ho){const h=P.find(p=>p.maHo===ho&&p.quanHe==="Chủ hộ"&&isActive(p));return h?h.hoTen:"—"}
