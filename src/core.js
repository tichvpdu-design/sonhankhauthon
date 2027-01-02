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
const SHARDS=10, LKEY="nhankhau-thon-v1";
const store={mode:"local",db:null,base:null,queue:Promise.resolve()};
const TODAY=new Date(), CY=TODAY.getFullYear();
const pad=n=>String(n).padStart(2,"0");
const todayStr=`${pad(TODAY.getDate())}/${pad(TODAY.getMonth()+1)}/${CY}`;
const SY=TODAY.getMonth()>=8?CY:CY-1, NY=SY+1;
const CUR_GD=periodOf(CY);
const cfg=()=>({...CFG_DEF,...(S.cfg||{})});

/* ---------- Tiện ích ---------- */
const esc=s=>String(s==null?"":s).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
// Nhớ lại kết quả theo chữ đầu vào: một lần vẽ trang phải bỏ dấu, đọc ngày hàng chục nghìn lần với cùng dữ liệu
const nho=f=>{const m=new Map();return s=>{if(typeof s!=="string"||s.length>200)return f(s);let v=m.get(s);if(v===undefined){if(m.size>30000)m.clear();m.set(s,v=f(s))}return v}};
// So sánh theo thứ tự tiếng Việt, số trong mã hộ xếp theo giá trị
const ssVN=new Intl.Collator("vi",{numeric:true}).compare;
const norm=nho(s=>String(s||"").normalize("NFD").replace(/[\u0300-\u036f]/g,"").replace(/đ/g,"d").replace(/Đ/g,"D").toLowerCase().replace(/\s+/g," ").trim());
const uid=()=>"p"+Date.now().toString(36)+Math.random().toString(36).slice(2,7);
const shardOf=id=>{let h=0;for(const c of id)h=(h*31+c.charCodeAt(0))>>>0;return h%SHARDS};
const arr=v=>Array.isArray(v)?v:(v?String(v).split(/\s*;\s*/).filter(Boolean):[]);
const parseNS=nho(s=>{
  s=String(s||"").trim(); let m=s.match(/^(\d{1,2})[\/\-.](\d{1,2})[\/\-.](\d{4})$/);
  if(m){const d=+m[1],mo=+m[2],y=+m[3];const dt=new Date(y,mo-1,d);
    if(dt.getFullYear()!==y||dt.getMonth()!==mo-1||dt.getDate()!==d)return null;return Object.freeze({d,m:mo,y,full:true})}
  m=s.match(/^(\d{4})$/); if(m)return Object.freeze({y:+m[1],full:false}); return null;
});
const fmtNS=o=>o.full?`${pad(o.d)}/${pad(o.m)}/${o.y}`:String(o.y);
const fmtMoney=v=>{const n=+String(v||"").replace(/[^\d]/g,"");return n?n.toLocaleString("de-DE")+" đồng":String(v||"")};
// Số điện thoại: lưu dạng 10–11 chữ số bắt đầu bằng 0; hiển thị dạng 0866.047.286
function normPhone(v){let s=String(v||"").replace(/[^\d+]/g,"");if(s.startsWith("+84"))s="0"+s.slice(3);else if(s.startsWith("84")&&s.length===11)s="0"+s.slice(2);return /^0\d{9,10}$/.test(s)?s:""}
const fmtPhone=v=>{const s=String(v||"");return /^0\d{9}$/.test(s)?`${s.slice(0,4)}.${s.slice(4,7)}.${s.slice(7)}`:s};
// Họ tên kèm tên gọi khác (biệt danh) để phân biệt người trùng tên
const nameHtml=p=>esc(p.hoTen||"(chưa có tên)")+(p.tenKhac?` <span class="nick">(${esc(p.tenKhac)})</span>`:"");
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
// 4.7: người đã chuyển đi khỏi thôn (gạch ngang tên)
const isDi=p=>p.tinhTrang==="Đã chuyển đi", isMat=p=>p.tinhTrang==="Đã mất";
// Hộ không còn ai cư trú, chia theo việc xảy ra sau cùng (mem: mọi người của hộ, kể cả đã đi, đã mất):
//  hoDi  – hộ đã chuyển đi khỏi thôn;
//  hoHet – hộ không còn người: người ở lại sau cùng đã mất (VD người neo đơn), hoặc chỉ còn hồ sơ lưu trữ.
// Thiếu ngày thì xét chủ hộ: chủ hộ chuyển đi là hộ chuyển đi.
const ngSo=s=>{const o=parseNS(s);return o?o.y*1e4+(o.full?o.m*100+o.d:9999):0};
function hoDi(mem){if(mem.some(isActive))return false;const D=mem.filter(isDi),M=mem.filter(isMat);if(!D.length||!M.length)return D.length>0;
  const d=Math.max(...D.map(p=>ngSo(p.ngayDi))),m=Math.max(...M.map(p=>ngSo(p.ngayMat)));return d&&m?d>m:D.some(p=>p.quanHe==="Chủ hộ")}
const hoHet=mem=>!mem.some(isActive)&&!hoDi(mem);
// Người đại diện để gọi tên hộ không còn người: chủ hộ mất sau cùng, không có thì người mất sau cùng
const hetNg=mem=>{const M=mem.filter(isMat).sort((a,b)=>ngSo(b.ngayMat)-ngSo(a.ngayMat));return M.find(p=>p.quanHe==="Chủ hộ")||M[0]||mem[0]};
const hetText=mem=>{const M=mem.filter(isMat).sort((a,b)=>ngSo(b.ngayMat)-ngSo(a.ngayMat));return M.length?`Đã mất${M[0].ngayMat?" ngày "+M[0].ngayMat:""}`:"Chỉ còn hồ sơ lưu trữ"};
const rowCls=p=>[isActive(p)?"":"off",isDi(p)?"moved":"",isArch(p)?"arch":"",p.quanHe==="Chủ hộ"?"chuho":""].filter(Boolean).join(" ");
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
function nextHo(){const re=hoRe(),used=new Set();for(const c of [...P.map(p=>p.maHo),...Object.keys(HH),...tcMaHo()]){const m=String(c||"").match(re);if(m)used.add(+m[1])}let n=1;while(used.has(n))n++;return fmtHo(n)}
function badCodes(){if(!S.thon)return[];const re=hoRe();return [...new Set(P.map(p=>p.maHo).filter(Boolean))].filter(c=>!re.test(c))}
// Đổi các mã hộ chưa đúng mẫu sang <MãThôn>_NNN, giữ số cũ nếu còn trống
function normalizeCodes(){const re=hoRe(),codes=[...new Set([...P.map(p=>p.maHo),...Object.keys(HH)])].filter(Boolean);
  const used=new Set(codes.map(c=>(String(c).match(re)||[])[1]).filter(Boolean).map(Number)),map={};
  for(const c of codes.sort((a,b)=>ssVN(String(a),String(b)))){if(re.test(c))continue;const m=String(c).match(/(\d+)\s*$/);let n=m?+m[1]:0;if(!n||used.has(n)){n=1;while(used.has(n))n++}used.add(n);map[c]=fmtHo(n)}
  P.forEach(p=>{if(map[p.maHo])p.maHo=map[p.maHo]});for(const k in map)if(HH[k]){HH[map[k]]=HH[k];delete HH[k]}tcDoiMa(map);return Object.keys(map).length}
// Tra người theo mã; tự kiểm tra lại khi sổ thay đổi
const PIX={a:null,m:null};
function pById(id){if(!id)return undefined;if(PIX.a===P){const p=P[PIX.m.get(id)];if(p&&p.id===id)return p}
  const k=P.findIndex(p=>p.id===id);if(k<0)return undefined;PIX.a=P;PIX.m=new Map(P.map((p,i)=>[p.id,i]));return P[k]}
// Tra người cùng hộ. nhoHo(fn): trong lúc chạy fn (chỉ đọc, không sửa sổ) thì nhớ sẵn danh sách từng hộ, không phải dò lại cả sổ
let HOX=null;
function nhoHo(fn){if(HOX&&HOX.P===P)return fn();const cu=HOX,m=new Map();for(const p of P){const L=m.get(p.maHo);L?L.push(p):m.set(p.maHo,[p])}
  HOX={P,m,ds:null};try{return fn()}finally{HOX=cu}}
const cungHo=ho=>HOX&&HOX.P===P?HOX.m.get(ho)||[]:P.filter(p=>p.maHo===ho);
const nguoiO=ho=>cungHo(ho).filter(isActive);
function households(){if(!(HOX&&HOX.P===P))return dsHo();return HOX.ds||(HOX.ds=dsHo())}
function dsHo(){
  const m=new Map();
  for(const p of P){const k=String(p.maHo||"").trim()||"(chưa có mã hộ)";if(!m.has(k))m.set(k,[]);m.get(k).push(p)}
  for(const a of m.values())a.sort((a,b)=>(REL_ORDER[a.quanHe]??99)-(REL_ORDER[b.quanHe]??99)||(yearAge(b)||0)-(yearAge(a)||0));
  return [...m.entries()].sort((a,b)=>ssVN(a[0],b[0]));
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
function inferCon(p){const M=cungHo(p.maHo).filter(x=>x.id!==p.id),hd=M.filter(x=>x.quanHe==="Chủ hộ"),vo=M.filter(x=>x.quanHe==="Vợ"),ch=M.filter(x=>x.quanHe==="Chồng");if(hd.length!==1)return{};const h=hd[0];
  return{bo:h.gioiTinh==="Nam"?h:(ch.length===1?ch[0]:null),me:h.gioiTinh==="Nữ"?h:(vo.length===1?vo[0]:null)}}
function parentsOf(p){if(!needPar(p))return{};
  const one=k=>{if(p[k+"Khong"])return null;const q=pById(p[k+"Id"]);return q?{id:q.id,ten:q.hoTen,ns:q.ngaySinh}:(p[k+"Ten"]?{ten:p[k+"Ten"],ns:p[k+"Ns"]}:null)};
  if(p.quanHe==="Con"&&!hasPar(p,"bo")&&!hasPar(p,"me")){const f=inferCon(p);return{bo:f.bo&&{id:f.bo.id,ten:f.bo.hoTen,ns:f.bo.ngaySinh},me:f.me&&{id:f.me.id,ten:f.me.hoTen,ns:f.me.ngaySinh},inferred:true}}
  return{bo:one("bo"),me:one("me")}}
function nuoiOf(p){return [1,2].map(i=>{const q=pById(p["nuoi"+i+"Id"]);return q?q.hoTen:p["nuoi"+i+"Ten"]}).filter(Boolean)}
const KHONGRO=["khong ro","khong co","khong xac dinh"];
// Nhập Excel, mở dữ liệu cũ: liên kết tên bố, mẹ, người nhận nuôi với thành viên trong hộ; con chưa ghi thì lấy chủ hộ và vợ/chồng
function resolveParents(list){const keep=P;P=list;try{for(const p of list){
  if(!needPar(p))for(const k of ["boTen","boNs","meTen","meNs","boId","meId","boKhong","meKhong"])delete p[k];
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

/* ---------- Lưu trữ ---------- */
// Số điện thoại liên hệ của hộ: dùng số của chủ hộ (bỏ ô riêng ở hồ sơ hộ)
function migrateHoPhone(){for(const ho in HH){const h=HH[ho];if(!h||!h.sdt)continue;const cs=P.find(x=>x.maHo===ho&&x.quanHe==="Chủ hộ");const n=normPhone(h.sdt);if(cs&&!cs.dienThoai&&n)cs.dienThoai=n;delete h.sdt}}
const hoPhone=ho=>{const cs=cungHo(ho).find(x=>x.quanHe==="Chủ hộ"&&isActive(x));return cs&&cs.dienThoai?cs.dienThoai:""};
// Lưu gọn: bỏ các ô trống để tiết kiệm bộ nhớ trình duyệt (khoảng 5 triệu ký tự)
const compact=o=>{const r={};for(const k in o){const v=o[k];if(v===""||v==null||v===false||(Array.isArray(v)&&!v.length))continue;r[k]=v}return r};
// Chữ ghi ra ổ đĩa: {S,P,HH,LOG}. Nhật ký có hàng nghìn dòng không đổi nên giữ lại chữ của từng dòng đã ghi
const LOGJ=new WeakMap();
const logChu=x=>{if(!x||typeof x!=="object")return JSON.stringify(x)||"null";let s=LOGJ.get(x);if(s===undefined)LOGJ.set(x,s=JSON.stringify(x));return s};
const chuLuu=()=>`{"S":${JSON.stringify(S)},"P":${JSON.stringify(P.map(compact))},"HH":${JSON.stringify(HH)},"LOG":[${LOG.map(logChu).join(",")}]}`;
let QUOTA_WARNED=false,LOADFAIL="";
// Không đọc được dữ liệu đã lưu thì không ghi gì vào trình duyệt, tránh ghi đè mất dữ liệu cũ
function saveLocal(){if(LOADFAIL)return;try{localStorage.setItem(LKEY,chuLuu());QUOTA_WARNED=false}catch(e){if(!QUOTA_WARNED){QUOTA_WARNED=true;setTimeout(()=>ask("Bộ nhớ trình duyệt đã đầy","<p>Thay đổi vừa rồi <b>chưa lưu được</b> vào trình duyệt. Hãy vào <b>Nhập, xuất dữ liệu → Tải toàn bộ sổ</b> để lưu ra Excel ngay, rồi liên hệ tác giả để được hỗ trợ.</p>",[{t:"Đóng",v:0}]),50)}}if(LOG_DIRTY&&store.mode==="db"){LOG_DIRTY=false;enqueue(()=>store.db.doc(`${store.base}/log`).set({v:1,items:LOG.slice(-1500)}))}xlAuto();imgTenHen()}
// Chuyển dữ liệu phiên bản cũ sang trường mới
function migrate(p){if(p.ngheNghiep){const a=ageOf(p);if(a!=null&&a<15)p.ngheNghiep=""}if(p.ngheNghiep==="Trẻ em chưa đi học")p.ngheNghiep="";if(p.ngheNghiep==="Đi làm ăn xa"){p.ngheNghiep="Lao động tự do";if(!p.noiLam)p.noiLam="Ngoài tỉnh"}if(p.daChet&&p.tinhTrang!=="Đã mất")p.tinhTrang="Đã mất";delete p.daChet;if(p.viecLam==="Chưa có việc làm")p.ngheNghiep="Chưa có việc làm";if(p.tenNghe&&(!p.ngheNghiep||p.ngheNghiep==="Khác"))p.ngheNghiep=p.tenNghe;delete p.viecLam;delete p.coNghe;delete p.tenNghe;if(p.uyTin){p.chucSac=[...new Set([...arr(p.chucSac),"Người có uy tín"])]}delete p.uyTin;if(p.daoTao==="Sơ cấp, chứng chỉ nghề")p.daoTao="Sơ cấp";return p}
function loadLocal(){try{const r=localStorage.getItem(LKEY);if(r){const o=JSON.parse(r);P=Array.isArray(o.P)?resolveParents(o.P.map(migrate)):[];S={...S,...(o.S||{})};HH=o.HH||{};LOG=Array.isArray(o.LOG)?o.LOG:[];for(const k in HH)migrateHH(HH[k]);migrateHoPhone();refreshPL()}}catch(e){console.error(e);try{if(localStorage.getItem(LKEY))LOADFAIL=String(e&&e.message||e)}catch(_){}}}
function enqueue(fn){store.queue=store.queue.then(fn).catch(e=>{console.error(e);toast("Chưa lưu được lên tài khoản, dữ liệu vẫn còn trên máy này.")});return store.queue}
function persist(ids,all){
  saveLocal(); if(store.mode!=="db")return;
  const shards=all?[...Array(SHARDS).keys()]:[...new Set(ids.map(shardOf))];
  for(const n of shards)enqueue(()=>store.db.doc(`${store.base}/shard_${n}`).set({v:1,people:P.filter(p=>shardOf(p.id)===n)}));
  if(all)persistHH();
}
function persistHH(){saveLocal();if(store.mode==="db")enqueue(()=>store.db.doc(`${store.base}/households`).set({v:1,hos:HH}))}
function persistSettings(){saveLocal();if(store.mode==="db")enqueue(()=>store.db.doc(`${store.base}/settings`).set({...S}))}
async function initStore(){if(XEMTHU)return;
  try{
    if(!window.claude||!window.claude.use)throw 0;
    const [db,user]=await Promise.all([window.claude.use("db"),window.claude.use("user")]);
    if(!db||!user)throw 0; const id=await user.id(); if(!id)throw 0;
    store.db=db; store.base="data/users/"+id;
    const docs=await Promise.all([...Array(SHARDS).keys()].map(n=>db.doc(`${store.base}/shard_${n}`).get()).concat([db.doc(`${store.base}/settings`).get(),db.doc(`${store.base}/households`).get(),db.doc(`${store.base}/log`).get()]));
    const remote=[];let any=false;
    for(let i=0;i<SHARDS;i++){if(docs[i].exists){any=true;remote.push(...((docs[i].data().people)||[]))}}
    store.mode="db";
    if(any){P=resolveParents(remote.map(migrate)); if(docs[SHARDS].exists)S={...S,...docs[SHARDS].data()}; if(docs[SHARDS+1].exists){HH=docs[SHARDS+1].data().hos||{};for(const k in HH)migrateHH(HH[k]);migrateHoPhone();refreshPL()} if(docs[SHARDS+2]&&docs[SHARDS+2].exists){const it=docs[SHARDS+2].data().items||[];if(it.length>LOG.length)LOG=it} saveLocal()}
    else if(P.length){persist([],true);persistSettings()}
    else if(docs[SHARDS].exists){S={...S,...docs[SHARDS].data()}}
  }catch(e){store.mode="local"}
  render();
}

/* ---------- Cảnh báo ---------- */
function computeAlerts(){return nhoHo(tinhCB)}
function tinhCB(){
  const A=[], C=cfg(); const add=(lv,grp,t,d,pid,ho,x)=>A.push({lv,grp,t,d,pid,ho,x});
  const act=P.filter(isActive);
  const seen=new Map(), ids=new Map();
  for(const p of P){if(isArch(p))continue;
    const nm=p.hoTen||"(chưa có tên)";
    if(!p.hoTen)add("amber","data","Thiếu họ tên",`Hộ ${p.maHo||"?"}`,p.id);
    const o=parseNS(p.ngaySinh);
    if(!o)add("amber","data","Ngày sinh chưa đúng",`${nm} – nhập dd/mm/yyyy hoặc năm sinh`,p.id);
    else{const a=ageOf(p);if(a<0)add("red","data","Ngày sinh ở tương lai",nm,p.id);else if(a>110)add("red","data","Tuổi trên 110, kiểm tra lại ngày sinh",nm,p.id)}
    if(!p.gioiTinh)add("amber","data","Thiếu giới tính",nm,p.id);
    if(p.dienThoai&&!/^0\d{9,10}$/.test(String(p.dienThoai)))add("amber","data","Số điện thoại chưa đúng định dạng",`${nm}, hộ ${p.maHo} – “${p.dienThoai}”`,p.id);
    if(isDi(p)&&!(parseNS(p.ngayDi)||{}).full)add("amber","data","Đã chuyển đi nhưng chưa ghi ngày chuyển đi",`${nm}, hộ ${p.maHo||"?"} – nhập ngày đi (dd/mm/yyyy)`,p.id);
    if(isActive(p)){const ms=missingReq(p);if(ms.length)add("amber","data","Thiếu thông tin bắt buộc",`${nm}, hộ ${p.maHo||"?"} – thiếu ${ms.join(", ")}`,p.id)}
    if(p.hoTen&&o){const k=norm(p.hoTen)+"|"+fmtNS(o),s=seen.get(k);if(s&&!(s.nick&&p.tenKhac&&norm(s.nick)!==norm(p.tenKhac)))add("amber","data","Có thể trùng người",`${nm}, sinh ${fmtNS(o)} – xuất hiện ở hộ ${s.ho} và hộ ${p.maHo}; nếu là hai người khác nhau, ghi tên gọi khác để phân biệt`,p.id);else if(!s)seen.set(k,{ho:p.maHo,nick:p.tenKhac})}
    if(p.soDinhDanh){const s=String(p.soDinhDanh).replace(/\s/g,"");
      if(!/^\d{12}$/.test(s))add("amber","data","Số định danh không đủ 12 chữ số",nm,p.id);
      else if(ids.has(s))add("red","data","Trùng số định danh",`${nm} và ${ids.get(s)}`,p.id);else ids.set(s,nm)}
  }
  const H=households();
  for(const [ho,mem] of H){
    if(S.thon&&ho!=="(chưa có mã hộ)"&&!hoRe().test(ho))add("amber","data",`Mã hộ chưa đúng mẫu ${hoPrefix()}_số thứ tự`,`Hộ ${ho} (${mem.length} người) – dùng “Chuẩn hóa mã hộ” ở mục Nhập, xuất dữ liệu`,null,ho);
    if(ho==="(chưa có mã hộ)")add("amber","data","Nhân khẩu chưa có mã hộ",`${mem.length} người`,null,ho);
    const am=mem.filter(isActive); if(!am.length)continue;
    const heads=am.filter(p=>p.quanHe==="Chủ hộ");
    if(!heads.length)add("red","ho","Hộ chưa có chủ hộ",`Hộ ${ho} (${am.length} người)`,null,ho);
    if(heads.length>1)add("red","ho","Hộ có nhiều chủ hộ",`Hộ ${ho}: ${heads.map(h=>h.hoTen).join(", ")}`,null,ho);
    if(heads.length===1){const h=heads[0],ha=ageOf(h);
      if(ha!=null&&ha<18)add("amber","ho","Chủ hộ chưa đủ 18 tuổi",`${h.hoTen} (${ha} tuổi), hộ ${ho}`,h.id);
      for(const c of am)if(c.quanHe==="Con"){const ca=ageOf(c);if(ha!=null&&ca!=null&&ca>=ha)add("amber","ho","Con lớn tuổi hơn chủ hộ",`${c.hoTen}, hộ ${ho} – kiểm tra quan hệ`,c.id)}}
    // Chính sách – cấp hộ
    const ages=am.map(ageOf).filter(a=>a!=null), hi=hoInfo(ho);
    if(ages.length&&ages.every(a=>a>=60))add("amber","cs","Hộ neo đơn: chỉ có người cao tuổi",`Hộ ${ho} (${am.length} người)`,null,ho);
    else if(ages.length&&!ages.some(a=>a>=15&&a<=59))add("amber","cs","Hộ không có người trong độ tuổi lao động",`Hộ ${ho} (${am.length} người)`,null,ho);
    if(isPoor(ho)){
      const kid=am.filter(p=>{const g=gradeInfo(p);return g&&g.t>=6&&g.t<=14&&["Đã nghỉ học","Chưa đi học"].includes(p.diHoc)});
      if(kid.length)add("red","cs",`${hi.phanLoai} có trẻ không đi học`,`Hộ ${ho}: ${kid.map(k=>k.hoTen).join(", ")}`,null,ho);
      const nb=am.filter(p=>p.bhytCo==="Không");
      if(nb.length)add("amber","cs",`${hi.phanLoai} có người chưa có thẻ BHYT`,`Hộ ${ho}: ${nb.length} người`,null,ho);
    }
    if(hi.loaiNha==="Nhà tạm, dột nát")add("amber","cs","Hộ đang ở nhà tạm, dột nát",`Hộ ${ho}${hi.phanLoai&&hi.phanLoai!=="Không thuộc diện"?" – "+hi.phanLoai:""}`,null,ho);
  }
  // SXKD giỏi – kiểm tra định dạng giai đoạn
  for(const ho in HH)for(const x of (HH[ho].sxkd||[]))if(!normGD(x.giaiDoan))add("amber","sxkd","Giai đoạn chưa đúng định dạng (VD: 2026 - 2030)",`Hộ ${ho}: ${x.cap||"?"} – “${x.giaiDoan||"trống"}”`,null,ho);
  const moc=String(C.huyHieu).split(/[^\d]+/).filter(Boolean).map(Number);
  for(const p of act){
    const a=ageOf(p), ya=yearAge(p), nm=p.hoTen||"(chưa có tên)"; if(a==null)continue;
    if(p.gioiTinh==="Nam"){
      const done=["Đã đăng ký","Đang tại ngũ","Đã hoàn thành NVQS","Miễn","Tạm hoãn"].includes(p.nvqs);
      if(ya===17&&!done)add("amber","nvqs","Năm nay đủ 17 tuổi – đăng ký NVQS lần đầu",`${nm}, hộ ${p.maHo}`,p.id);
      else if(a>=18&&a<=25&&!done)add("amber","nvqs","Trong độ tuổi gọi nhập ngũ, chưa ghi nhận đăng ký NVQS",`${nm} (${a} tuổi), hộ ${p.maHo}`,p.id);
      if(ya<17&&p.nvqs&&!["Chưa đến tuổi","Chưa đăng ký"].includes(p.nvqs))add("amber","nvqs","Tình trạng NVQS không khớp tuổi",`${nm} (${a} tuổi)`,p.id);
    }
    if(a<=20){
      const gi=gradeInfo(p);
      if(gi&&gi.t>=6&&gi.t<=14&&(p.diHoc==="Đã nghỉ học"||p.diHoc==="Chưa đi học"))add("red","hoc","Trong độ tuổi tiểu học, THCS nhưng không đi học",`${nm} (${a} tuổi), hộ ${p.maHo} – ${p.diHoc.toLowerCase()}`,p.id);
      else if(gi&&gi.t>=15&&gi.t<=17&&p.diHoc==="Đã nghỉ học")add("amber","hoc","Nghỉ học ở độ tuổi THPT",`${nm} (${a} tuổi), hộ ${p.maHo}`,p.id);
      const o=parseNS(p.ngaySinh); const tN=NY-o.y;
      const map={3:"vào mẫu giáo (3 tuổi)",6:"vào lớp 1",11:"vào lớp 6",15:"vào lớp 10"};
      if(map[tN]&&!(gi&&gi.manual)&&p.diHoc!=="Đã nghỉ học")add("blue","hoc",`Tuyển sinh năm học ${NY}–${NY+1}: ${map[tN]}`,`${nm}, sinh ${fmtNS(o)}, hộ ${p.maHo}`,p.id);
    }
    if([14,25,40,60].includes(ya))add("blue","cccd",ya===14?"Năm nay đủ 14 tuổi – làm thẻ căn cước":`Năm nay đủ ${ya} tuổi – đến mốc đổi thẻ căn cước`,`${nm}, hộ ${p.maHo}`,p.id);
    if((p.quanHe==="Vợ"||p.quanHe==="Con dâu")&&a<18)add("red","hn","Nghi tảo hôn: người vợ chưa đủ 18 tuổi",`${nm} (${a} tuổi), hộ ${p.maHo}`,p.id);
    if((p.quanHe==="Chồng"||p.quanHe==="Con rể")&&a<20)add("red","hn","Nghi tảo hôn: người chồng chưa đủ 20 tuổi",`${nm} (${a} tuổi), hộ ${p.maHo}`,p.id);
    if(p.quanHe==="Chủ hộ"&&a<20){const sp=nguoiO(p.maHo).find(q=>q.quanHe==="Vợ"||q.quanHe==="Chồng");
      if(sp&&((p.gioiTinh==="Nam"&&a<20)||(p.gioiTinh==="Nữ"&&a<18)))add("red","hn","Nghi tảo hôn: chủ hộ chưa đủ tuổi kết hôn",`${nm} (${a} tuổi), hộ ${p.maHo}`,p.id)}
    // Sinh con khi chưa đủ tuổi – nghi tảo hôn (xét trẻ dưới 18 tuổi)
    if(a<18&&(p.quanHe==="Cháu"||p.quanHe==="Con")){const par=parentsOf(p);
      for(const [k,lim,t] of [["me",18,"Mẹ sinh con khi chưa đủ 18 tuổi – nghi tảo hôn"],["bo",20,"Bố có con khi chưa đủ 20 tuổi – nghi tảo hôn"]]){const x=par[k];if(!x)continue;const ab=ageAt(x.ns,p.ngaySinh);
        if(ab!=null&&ab>=10&&ab<lim)add("red","hn",t,`${x.ten} sinh ${nm} (${p.ngaySinh}) khi ${ab} tuổi, hộ ${p.maHo}${par.inferred?" – suy ra theo quan hệ trong hộ":""}`,x.id||p.id)}}
    if(ya>=70&&ya<=110&&(ya%5===0||ya>=100))add("blue","tho",`Năm nay tròn ${ya} tuổi – mừng thọ`,`${nm}, hộ ${p.maHo}`,p.id);
    if(p.tinhTrang==="Tạm vắng")add("blue","cutru","Đang tạm vắng",`${nm}, hộ ${p.maHo}${p.ghiChu?" – "+p.ghiChu:""}`,p.id);
    // Đảng viên
    if(p.dangVien){const di=dangInfo(p);
      if(!di)add("amber","dang","Đảng viên chưa nhập ngày vào Đảng",`${nm}, hộ ${p.maHo}`,p.id);
      else{
        if(p.ttDang==="Dự bị"){const vao=toDate(p.ngayVaoDang);if(vao){const due=new Date(vao);due.setMonth(due.getMonth()+(+C.duBiThang||12));const dd=dayDiff(due,TODAY);
          if(dd<0)add("amber","dang","Đã hết thời gian dự bị, chưa ghi nhận chuyển chính thức",`${nm} – vào Đảng ${fmtD(vao)}, hết dự bị ${fmtD(due)}`,p.id);
          else if(dd<=60)add("blue","dang","Sắp hết thời gian dự bị (trong 60 ngày) – chuẩn bị hồ sơ chuyển chính thức",`${nm} – hết dự bị ${fmtD(due)}`,p.id)}}
        else if(moc.includes(di.tuoi))add("blue","dang",`Năm nay đủ ${di.tuoi} năm tuổi Đảng – xét tặng Huy hiệu Đảng`,`${nm}, vào Đảng ${p.ngayVaoDang}`,p.id);
      }}
    else if(p.quanChung){const hn=toDate(p.ngayHocNhanThuc);
      if(hn)add("blue","dang","Quần chúng ưu tú đã học lớp nhận thức về Đảng, chưa kết nạp",`${nm} – học ngày ${fmtD(hn)} (${Math.max(0,Math.floor(dayDiff(TODAY,hn)/30.4))} tháng)`,p.id);
      else add("blue","dang","Quần chúng ưu tú chưa học lớp nhận thức về Đảng",`${nm}, hộ ${p.maHo}`,p.id)}
    // Chính sách – cá nhân
    const bx=arr(p.btxh);
    if(a>=+C.tuoiTroCap&&!bx.includes("Người cao tuổi hưởng trợ cấp"))add("amber","cs",`Đủ ${C.tuoiTroCap} tuổi, chưa ghi nhận hưởng trợ cấp xã hội`,`${nm} (${a} tuổi), hộ ${p.maHo}`,p.id);
    if(bx.includes("Người khuyết tật")&&!p.ktMuc)add("amber","cs","Người khuyết tật chưa ghi mức độ khuyết tật",`${nm}, hộ ${p.maHo}`,p.id);
    // BHYT
    if(p.bhytCo==="Có"){const h=toDate(p.bhytHan);
      if(!h)add("amber","bhyt","Có thẻ BHYT nhưng chưa nhập hạn thẻ",`${nm}, hộ ${p.maHo}`,p.id);
      else{const dd=dayDiff(h,TODAY);if(dd<0)add("red","bhyt","Thẻ BHYT đã hết hạn",`${nm} – hết hạn ${fmtD(h)}`,p.id);else if(dd<=+C.bhytNgay)add("amber","bhyt",`Thẻ BHYT hết hạn trong ${C.bhytNgay} ngày tới`,`${nm} – hết hạn ${fmtD(h)}`,p.id)}}
    else if(p.bhytCo==="Không"){if(a<6)add("red","bhyt","Trẻ dưới 6 tuổi chưa có thẻ BHYT",`${nm} (${a} tuổi), hộ ${p.maHo}`,p.id);else add("amber","bhyt","Chưa có thẻ BHYT",`${nm} (${a} tuổi), hộ ${p.maHo}`,p.id)}
    // An ninh, trật tự
    if(p.anTT){
      if(AN_CONGDONG.includes(p.anTT)&&p.tinhTrang==="Tạm vắng")add("amber","an","Đang chấp hành án, biện pháp tại cộng đồng nhưng đang tạm vắng",`${nm}, hộ ${p.maHo} – ${p.anTT.toLowerCase()}`,p.id);
      const xong=toDate(p.anXong);
      if(p.anTT==="Đã chấp hành xong án phạt tù, đang tái hòa nhập"&&xong&&dayDiff(TODAY,xong)>=0&&dayDiff(TODAY,xong)<=365)add("blue","an","Chấp hành xong án phạt tù trong 12 tháng gần đây – theo dõi, giúp đỡ tái hòa nhập",`${nm} – chấp hành xong ${fmtD(xong)}`,p.id);
      if(!p.anTD)add("amber","an","Có thông tin an ninh nhưng chưa ghi tội danh, hành vi",`${nm}, hộ ${p.maHo}`,p.id);
    }
    // Lao động
    if(a>=15){
      if(p.ngheNghiep==="Chưa có việc làm")add(a<=35?"amber":"blue","ld",a<=35?"Thanh niên 15 – 35 tuổi chưa có việc làm":"Lao động trên 35 tuổi chưa có việc làm",`${nm} (${a} tuổi), hộ ${p.maHo}`,p.id);
      if(p.nhuCau)add("blue","ld","Có nhu cầu học nghề",`${nm}: ${p.nhuCau}`,p.id);
    }
  }
  const ord={red:0,amber:1,blue:2}; A.sort((x,y)=>ord[x.lv]-ord[y.lv]);
  return A;
}
