/* ---------- Lọc nâng cao: NẾU [trường] [phép so sánh] [giá trị] ---------- */
// Kiểu: t chữ · n số · d ngày · e danh mục (một giá trị) · m danh sách nhiều giá trị · b có/không
const H_=p=>hoInfo(p.maHo);
const yearsSince=s=>{const d=toDate(s);if(!d)return null;let y=TODAY.getFullYear()-d.getFullYear();if(TODAY.getMonth()<d.getMonth()||(TODAY.getMonth()===d.getMonth()&&TODAY.getDate()<d.getDate()))y--;return y};
const ADV=[
 {g:"Thông tin tính toán"},
 ["tuoi","Tuổi","n",p=>ageOf(p)],["namSinh","Năm sinh","n",p=>{const o=parseNS(p.ngaySinh);return o?o.y:null}],["thangSinh","Tháng sinh (1 – 12)","n",p=>{const o=parseNS(p.ngaySinh);return o&&o.full?o.m:null}],
 ["tuoiDang","Tuổi Đảng (năm)","n",p=>p.dangVien?yearsSince(p.ngayVaoDang):null],["lopHoc","Đang học lớp","n",p=>{const s=studying(p);return s?s.g:null}],
 ["dangHoc","Đang đi học (theo năm học)","b",p=>!!studying(p)],["soNguoiHo","Số người trong hộ (đang cư trú)","n",p=>P.filter(x=>x.maHo===p.maHo&&isActive(x)).length],
 ["daNghe","Đã qua đào tạo nghề","b",p=>daNghe(p)],["soLopNghe","Số lớp nghề đã học","n",p=>(p.lopNghe||[]).length],
 ["bhytConNgay","Thẻ BHYT còn hạn (số ngày)","n",p=>{const d=toDate(p.bhytHan);return d?dayDiff(d,TODAY):null}],["ttBhyt","Tình trạng thẻ BHYT","e",p=>BHTEXT[bhytState(p)],()=>Object.values(BHTEXT)],
 ["ttDV","Tình trạng đảng viên","e",p=>DVTEXT[dvStatus(p)]||"",()=>Object.values(DVTEXT)],["thieuTT","Thiếu thông tin bắt buộc","b",p=>missingReq(p).length>0],
 ["coCanhBao","Có cảnh báo đỏ, vàng","b",p=>ALERTS.some(a=>a.pid===p.id&&a.lv!=="blue")],
 {g:"Thông tin cá nhân"},
 ["hoTen","Họ và tên","t",p=>p.hoTen],["tenKhac","Tên gọi khác (biệt danh)","t",p=>p.tenKhac],["gioiTinh","Giới tính","e",p=>p.gioiTinh,()=>["Nam","Nữ"]],["ngaySinh","Ngày sinh","d",p=>p.ngaySinh],
 ["danToc","Dân tộc","e",p=>p.danToc,()=>DANTOC],["tonGiao","Tôn giáo","e",p=>p.tonGiao,()=>TONGIAO],["soDinhDanh","Số định danh","t",p=>p.soDinhDanh],["dinhDanh2","Đã kích hoạt định danh mức 2","b",p=>!!p.dinhDanh2],
 ["dienThoai","Số điện thoại","t",p=>p.dienThoai],["sdtChinhChu","Số điện thoại chính chủ","b",p=>!!p.sdtChinhChu],["ghiChu","Ghi chú","t",p=>p.ghiChu],
 ["coAnhDD","Có ảnh đại diện","b",p=>imgHas(p.id,"av")],["coAnhCC","Có đủ ảnh 2 mặt căn cước","b",p=>imgHas(p.id,"t")&&imgHas(p.id,"s")],
 {g:"Hộ gia đình, cư trú"},
 ["maHo","Mã hộ","t",p=>p.maHo],["chuHo","Họ tên chủ hộ","t",p=>headOf(p.maHo)],["quanHe","Quan hệ với chủ hộ","e",p=>p.quanHe,()=>QUANHE],["tinhTrang","Tình trạng cư trú","e",p=>p.tinhTrang||"Thường trú",()=>CUTRU],
 ["ngayDen","Ngày chuyển đến","d",p=>p.ngayDen],["noiDen","Chuyển đến từ","t",p=>p.noiDen],["ngayDi","Ngày đi","d",p=>p.ngayDi],["noiDi","Nơi đến","t",p=>p.noiDi],["ngayMat","Ngày mất","d",p=>p.ngayMat],
 ["boTen","Họ tên bố","t",p=>{const q=parentsOf(p).bo;return q?q.ten:""}],["meTen","Họ tên mẹ","t",p=>{const q=parentsOf(p).me;return q?q.ten:""}],
 {g:"Học tập, lao động"},
 ["diHoc","Tình trạng đi học","e",p=>p.diHoc,()=>DIHOC],["hocVan","Trình độ học vấn","e",p=>p.hocVan,()=>HOCVAN],["daoTao","Trình độ đào tạo","e",p=>p.daoTao,()=>DAOTAO],
 ["ngheNghiep","Nghề nghiệp","e",p=>p.ngheNghiep,()=>NGHE],["noiLam","Nơi làm việc","e",p=>p.noiLam,()=>NOILAM],["nhuCau","Nhu cầu học nghề","t",p=>p.nhuCau],
 ["lopNghe","Tên lớp nghề đã học","t",p=>(p.lopNghe||[]).map(x=>x.nghe).join("; ")],["nvqs","Nghĩa vụ quân sự","e",p=>p.nvqs,()=>NVQS],
 {g:"Đảng, đoàn thể, chức vụ"},
 ["dangVien","Là đảng viên","b",p=>!!p.dangVien],["ngayVaoDang","Ngày vào Đảng","d",p=>p.ngayVaoDang],["ngayChinhThuc","Ngày chính thức","d",p=>p.ngayChinhThuc],["chiBo","Chi bộ","t",p=>p.chiBo],["soTheDang","Số thẻ đảng viên","t",p=>p.soTheDang],
 ["quanChung","Quần chúng ưu tú","b",p=>!!p.quanChung],["ngayHocNhanThuc","Ngày học lớp nhận thức về Đảng","d",p=>p.ngayHocNhanThuc],
 ["doanThe","Hội viên, đoàn viên","m",p=>arr(p.doanThe),()=>HOIVIEN],["chucVu","Chức vụ ở thôn","m",p=>arr(p.chucVu),()=>CHUCVU],["chucSac","Chức sắc, uy tín","m",p=>arr(p.chucSac),()=>CHUCSAC],
 {g:"Chính sách, bảo hiểm y tế"},
 ["ncc","Người có công","e",p=>p.ncc,()=>NCC],["nccTyLe","Tỷ lệ tổn thương (%)","n",p=>p.nccTyLe===""||p.nccTyLe==null?null:+p.nccTyLe],["btxh","Bảo trợ xã hội","m",p=>arr(p.btxh),()=>BTXH],
 ["ktDang","Dạng khuyết tật","e",p=>p.ktDang,()=>KTDANG],["ktMuc","Mức độ khuyết tật","e",p=>p.ktMuc,()=>KTMUC],
 ["bhytCo","Có thẻ BHYT","e",p=>p.bhytCo,()=>["Có","Không"]],["bhytHan","Hạn thẻ BHYT","d",p=>p.bhytHan],["bhytDT","Đối tượng BHYT","e",p=>p.bhytDT,()=>BHYTDT],
 {g:"An ninh"},
 ["anTT","Tình trạng an ninh","e",p=>p.anTT,()=>ANNINH],["anTD","Tội danh, hành vi","t",p=>p.anTD],["anXong","Ngày chấp hành xong","d",p=>p.anXong],
 {g:"Hồ sơ hộ"},
 ["phanLoai","Phân loại hộ","e",p=>H_(p).phanLoai,()=>PLHO],["soNamNgheo","Số năm là hộ nghèo","n",p=>ngYears(H_(p),"Hộ nghèo")],["soNamCanNgheo","Số năm là hộ cận nghèo","n",p=>ngYears(H_(p),"Hộ cận nghèo")],["namRaSoat","Năm rà soát","n",p=>H_(p).namRaSoat?+H_(p).namRaSoat:null],["nguyenNhan","Nguyên nhân nghèo","m",p=>arr(H_(p).nguyenNhan),()=>NGNGHEO],
 ["thieuHut","Chỉ số thiếu hụt","m",p=>arr(H_(p).thieuHut),()=>THIEUHUT],["loaiNha","Loại nhà ở","e",p=>H_(p).loaiNha,()=>LOAINHA],["nuocSach","Nước sinh hoạt hợp vệ sinh","e",p=>H_(p).nuocSach,()=>COKHONG],
 ["nhaTieu","Nhà tiêu hợp vệ sinh","e",p=>H_(p).nhaTieu,()=>COKHONG],["coDien","Có điện lưới","e",p=>H_(p).coDien,()=>COKHONG],["internet","Internet (nhà mạng)","m",p=>arr(H_(p).internet),()=>INTERNET],
 ["songNet","Sóng Internet","e",p=>H_(p).songNet,()=>SONG],["diDong","Mạng di động","m",p=>arr(H_(p).diDong),()=>DIDONG],["songDD","Sóng di động","e",p=>H_(p).songDD,()=>SONG],
 ["sxkd","Hộ SXKD giỏi (số danh hiệu)","n",p=>(H_(p).sxkd||[]).length],["hoTro","Số lần hộ được hỗ trợ","n",p=>(H_(p).hoTro||[]).length],["ctHoTro","Chương trình hộ được hỗ trợ","t",p=>(H_(p).hoTro||[]).map(x=>x.chuongTrinh).join("; ")]];
const AF=Object.fromEntries(ADV.filter(Array.isArray).map(a=>[a[0],{k:a[0],l:a[1],t:a[2],get:a[3],opts:a[4]}]));
const OPS={t:[["has","chứa"],["nhas","không chứa"],["eq","bằng"],["sw","bắt đầu bằng"],["empty","để trống"],["any","có ghi"]],
 n:[["gt","> lớn hơn"],["ge","≥ từ … trở lên"],["lt","< nhỏ hơn"],["le","≤ đến … trở xuống"],["eq","= bằng"],["ne","≠ khác"],["bw","trong khoảng"],["empty","để trống"],["any","có giá trị"]],
 d:[["before","trước ngày"],["after","sau ngày"],["bw","trong khoảng"],["year","trong năm"],["month","trong tháng"],["empty","để trống"],["any","có ghi"]],
 e:[["eq","là"],["ne","không phải"],["in","là một trong"],["empty","để trống"],["any","có ghi"]],
 m:[["has","có"],["nhas","không có"],["empty","để trống"],["any","có ít nhất 1"]],
 b:[["yes","Có"],["no","Không"]]};
const NOVAL=["empty","any","yes","no"];
if(!NK.adv)NK.adv={open:false,mode:"and",rows:[]};
function advOptions(f){const base=f.opts?f.opts().filter(x=>x!=="Khác"):[];const seen=new Set(base);const extra=new Map();
  for(const p of P){let v=f.get(p);for(const x of (Array.isArray(v)?v:[v])){if(x&&!seen.has(x))extra.set(x,(extra.get(x)||0)+1)}}
  return [...base,...[...extra.entries()].sort((a,b)=>b[1]-a[1]).map(e=>e[0])]}
const dnum=s=>{const d=toDate(s);return d?d.getTime():null};
function advTest(p,r){const f=AF[r.f];if(!f)return true;const v=f.get(p),op=r.op;
  const emp=v==null||v===""||(Array.isArray(v)&&!v.length);
  if(op==="empty")return emp;if(op==="any")return !emp;
  if(f.t==="b")return op==="yes"?!!v:!v;
  if(f.t==="t"){const a=norm(v),b=norm(r.v);if(op==="has")return a.includes(b);if(op==="nhas")return !a.includes(b);if(op==="eq")return a===b;if(op==="sw")return a.startsWith(b)}
  if(f.t==="n"){if(emp)return false;const x=+v,a=+r.v,b=+r.v2;if(r.v===""&&op!=="bw")return true;
    return op==="gt"?x>a:op==="ge"?x>=a:op==="lt"?x<a:op==="le"?x<=a:op==="eq"?x===a:op==="ne"?x!==a:op==="bw"?(r.v===""||x>=a)&&(r.v2===""||x<=b):true}
  if(f.t==="d"){if(op==="year"){const o=parseNS(v);return !!o&&o.y===+r.v}if(op==="month"){const o=parseNS(v);return !!o&&o.full&&o.m===+r.v}
    const x=dnum(v);if(x==null)return false;const a=dnum(r.v),b=dnum(r.v2);
    return op==="before"?(a==null||x<a):op==="after"?(a==null||x>a):op==="bw"?(a==null||x>=a)&&(b==null||x<=b):true}
  if(f.t==="e"){const L=Array.isArray(r.v)?r.v:[r.v];if(op==="eq")return r.v===""||v===r.v;if(op==="ne")return v!==r.v;if(op==="in")return !L.length||L.includes(v)}
  if(f.t==="m"){const L=arr(v);if(op==="has")return r.v===""||L.includes(r.v);if(op==="nhas")return !L.includes(r.v)}
  return true}
function advReady(r){const f=AF[r.f];if(!f)return false;if(NOVAL.includes(r.op))return true;if(r.op==="bw")return r.v!==""||r.v2!=="";if(r.op==="in")return Array.isArray(r.v)&&r.v.length>0;return r.v!==""&&r.v!=null}
function advActive(){return NK.adv.rows.filter(advReady)}
function advPass(p){const R=advActive();if(!R.length)return true;return NK.adv.mode==="or"?R.some(r=>advTest(p,r)):R.every(r=>advTest(p,r))}
const OPTXT={gt:v=>"lớn hơn "+v,ge:v=>"từ "+v+" trở lên",lt:v=>"nhỏ hơn "+v,le:v=>"từ "+v+" trở xuống",eq:v=>"bằng "+v,ne:v=>"khác "+v,has:v=>"chứa “"+v+"”",nhas:v=>"không chứa “"+v+"”",sw:v=>"bắt đầu bằng “"+v+"”",before:v=>"trước ngày "+v,after:v=>"sau ngày "+v};
function advText(r){const f=AF[r.f],o=(OPS[f.t].find(x=>x[0]===r.op)||["",""])[1].replace(/^[^a-zA-ZÀ-ỹ]+ /,"");
  if(f.t==="e"&&r.op==="eq")return `${f.l}: ${r.v}`;if(f.t==="e"&&r.op==="ne")return `${f.l} không phải ${r.v}`;
  if(f.t==="m"&&r.op==="has")return `${f.l} có ${r.v}`;if(f.t==="m"&&r.op==="nhas")return `${f.l} không có ${r.v}`;
  if(OPTXT[r.op]&&!NOVAL.includes(r.op))return `${f.l} ${OPTXT[r.op](r.v)}`;
  if(NOVAL.includes(r.op))return `${f.l} ${f.t==="b"?"– "+o.toLowerCase():o}`;
  if(r.op==="bw")return `${f.l} từ ${r.v||"…"} đến ${r.v2||"…"}`;if(r.op==="in")return `${f.l} là một trong: ${(r.v||[]).join(", ")}`;
  if(r.op==="month")return `${f.l} trong tháng ${r.v}`;if(r.op==="year")return `${f.l} trong năm ${r.v}`;
  return `${f.l} ${o} ${r.v}`}
function advField(r,i){return `<select data-adv="f" data-i="${i}" aria-label="Trường thông tin">${ADV.map(a=>Array.isArray(a)?`<option value="${a[0]}" ${a[0]===r.f?"selected":""}>${esc(a[1])}</option>`:"").join("").replace(/^/,"")}</select>`.replace(/(<option value="[^"]*")/,"$1")}
function advFieldSel(r,i){let h="",open=false;for(const a of ADV){if(!Array.isArray(a)){if(open)h+="</optgroup>";h+=`<optgroup label="${esc(a.g)}">`;open=true}else h+=`<option value="${a[0]}" ${a[0]===r.f?"selected":""}>${esc(a[1])}</option>`}if(open)h+="</optgroup>";return `<select class="advf" data-adv="f" data-i="${i}" aria-label="Trường thông tin">${h}</select>`}
function advValue(r,i){const f=AF[r.f];if(NOVAL.includes(r.op))return `<span class="advnv"></span>`;
  const inp=(k,val,ph,type)=>`<input type="${type||"text"}" data-adv="${k}" data-i="${i}" value="${esc(val??"")}" placeholder="${ph||""}">`;
  if(f.t==="n")return r.op==="bw"?`<span class="advbw">${inp("v",r.v,"từ","number")}${inp("v2",r.v2,"đến","number")}</span>`:inp("v",r.v,"giá trị","number");
  if(f.t==="d"){if(r.op==="year")return inp("v",r.v,"VD: 2026","number");if(r.op==="month")return `<select data-adv="v" data-i="${i}"><option value=""></option>${Array.from({length:12},(_,k)=>`<option value="${k+1}" ${+r.v===k+1?"selected":""}>Tháng ${k+1}</option>`).join("")}</select>`;
    return r.op==="bw"?`<span class="advbw">${inp("v",r.v,"từ dd/mm/yyyy")}${inp("v2",r.v2,"đến dd/mm/yyyy")}</span>`:inp("v",r.v,"dd/mm/yyyy")}
  if(f.t==="e"||f.t==="m"){const O=advOptions(f);if(r.op==="in"){const V=Array.isArray(r.v)?r.v:[];return `<select multiple size="4" data-adv="vm" data-i="${i}" class="advmul">${O.map(x=>`<option ${V.includes(x)?"selected":""}>${esc(x)}</option>`).join("")}</select>`}
    return `<select data-adv="v" data-i="${i}"><option value="">— Chọn —</option>${O.map(x=>`<option ${x===r.v?"selected":""}>${esc(x)}</option>`).join("")}</select>`}
  return inp("v",r.v,"nhập chữ cần tìm")}
function advRowHtml(r,i){const f=AF[r.f];return `<div class="advrow" data-row="${i}"><span class="advif">${i===0?"NẾU":NK.adv.mode==="or"?"HOẶC":"VÀ"}</span>${advFieldSel(r,i)}
  <select class="advop" data-adv="op" data-i="${i}" aria-label="Phép so sánh">${OPS[f.t].map(([k,l])=>`<option value="${k}" ${k===r.op?"selected":""}>${l}</option>`).join("")}</select>
  <span class="advv">${advValue(r,i)}</span><button type="button" class="advx" data-act="advdel" data-i="${i}" title="Xóa điều kiện" aria-label="Xóa điều kiện">×</button></div>`}
function advPanel(){const A=NK.adv;
  return `<div class="advp" id="advBox" ${A.open?"":"hidden"}><div class="advh"><b>Lọc nâng cao</b><span class="muted small">Thỏa mãn</span>
   <select data-adv="mode"><option value="and" ${A.mode!=="or"?"selected":""}>tất cả điều kiện (VÀ)</option><option value="or" ${A.mode==="or"?"selected":""}>một trong các điều kiện (HOẶC)</option></select>
   <button type="button" class="btn sm" data-act="advtoggle">Thu gọn</button></div>
   <div id="advRows">${A.rows.length?A.rows.map(advRowHtml).join(""):`<p class="muted small" style="margin:2px 0">Chưa có điều kiện – bấm “+ Thêm điều kiện”, chọn trường bất kỳ, phép so sánh, giá trị.</p>`}</div>
   <button type="button" class="btn sm primary" data-act="advadd">+ Thêm điều kiện</button></div>`}
// Đồng bộ giá trị đang gõ vào ô (chưa kịp cập nhật) trước khi vẽ lại các dòng điều kiện
function advSync(){document.querySelectorAll('#advRows input[data-adv="v"],#advRows input[data-adv="v2"]').forEach(t=>{const r=NK.adv.rows[+t.dataset.i];if(r)r[t.dataset.adv]=t.value})}
function advRerender(){advSync();const b=document.getElementById("advRows");if(b)b.innerHTML=NK.adv.rows.length?NK.adv.rows.map(advRowHtml).join(""):"";advBtn();NK.page=0;nkRefresh()}
const advLabel=()=>{const n=advActive().length;return `<svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="M3 5h18l-7 8v6l-4 2v-8z"/></svg> Nâng cao${n?` (${n})`:""} ${NK.adv.open?"▴":"▾"}`};
function advBtnHtml(){const n=advActive().length;return `<button type="button" class="btn sm advbtn${n||NK.adv.open?" on":""}" data-act="advtoggle" aria-expanded="${NK.adv.open}">${advLabel()}</button>`}
function advBtn(){const b=document.querySelector('.advbtn');if(b){b.innerHTML=advLabel();b.classList.toggle("on",advActive().length>0||NK.adv.open);b.setAttribute("aria-expanded",NK.adv.open)}}
function advChange(t){const A=NK.adv,i=+t.dataset.i,k=t.dataset.adv;
  if(k==="mode"){A.mode=t.value;advRerender();return}
  const r=A.rows[i];if(!r)return;
  if(k==="f"){const f=AF[t.value];A.rows[i]={f:t.value,op:OPS[f.t][0][0],v:"",v2:""};advRerender();return}
  if(k==="op"){const old=r.op;r.op=t.value;if(t.value==="in"&&!Array.isArray(r.v))r.v=r.v?[r.v]:[];else if(old==="in"&&t.value!=="in")r.v="";advRerender();return}
  if(k==="vm"){r.v=[...t.selectedOptions].map(o=>o.value)}else{if(r[k]===t.value)return;r[k]=t.value}
  NK.page=0;nkRefresh();advBtn()}

/* ---------- Cập nhật danh sách hộ nghèo, cận nghèo theo năm (nhập nhanh cả thôn) ---------- */
// Cảnh báo khi sang năm mới chưa cập nhật danh sách hộ nghèo, cận nghèo
function ngWarn(){const y=NGY();return y<CY&&ngMaxY()?`<div class="warnbox"><b>Chưa cập nhật danh sách hộ nghèo, cận nghèo năm ${CY}.</b> Phân loại hộ đang tạm giữ theo kết quả năm ${y}. Khi có kết quả rà soát, vào trang Hộ nghèo, bấm “Cập nhật danh sách hộ nghèo, cận nghèo theo năm”, chọn năm ${CY}, nhập rồi Lưu (kể cả khi không có hộ nào thay đổi).</div>`:""}
function ngBtn(){return ngWarn()+`<div class="ngbar"><button class="btn" data-act="ngyear">Cập nhật danh sách hộ nghèo, cận nghèo theo năm</button><span class="muted small">Nhập kết quả rà soát của cả thôn trên một bảng; phân loại năm ${NGY()} tự tính theo lịch sử.</span></div>`}
// Không liệt kê hộ không còn ai cư trú; kết quả các năm đã ghi của hộ đó vẫn giữ (sửa ở hồ sơ hộ)
function openNgYear(y){y=+y||CY;const co=new Set(P.filter(isActive).map(p=>p.maHo)),rong=new Set(P.map(p=>p.maHo).filter(h=>!co.has(h))),hos=[...new Set([...Object.keys(HH),...co])].filter(h=>h&&!rong.has(h)).sort((a,b)=>a.localeCompare(b,"vi",{numeric:true}));
  const at=(h,yy)=>(ngLS(hoInfo(h)).find(x=>+x.nam===yy)||{}).dien||"";
  document.getElementById("layer").innerHTML=`<div class="overlay" data-act="bg"><div class="drawer wide" role="dialog" aria-modal="true" aria-labelledby="ngt">
   <div class="drawer-h"><h3 id="ngt">Danh sách hộ nghèo, cận nghèo năm <input type="number" id="ngY" value="${y}" style="width:90px"><span class="dsub">Chọn diện của từng hộ trong năm ${y}; để trống là không thuộc diện. Cột năm ${y-1} để đối chiếu.</span></h3><button class="btn" data-act="ngcopy" title="Điền diện của năm ${y-1} vào các hộ chưa chọn, sau đó chỉ sửa những hộ thay đổi">Chép diện năm ${y-1}</button><button class="btn" data-act="close">Hủy</button><button class="btn primary" data-act="ngysave">Lưu</button></div>
   <form class="drawer-b" id="ngf" onsubmit="return false"><input type="search" id="ngQ" placeholder="Tìm mã hộ, tên chủ hộ" style="width:100%;margin-bottom:8px;padding:7px 10px;border:1px solid var(--line);border-radius:8px">
   <div class="tw"><table class="qgrid"><thead><tr><th class="num">TT</th><th>Mã hộ</th><th>Chủ hộ</th><th>Năm ${y-1}</th><th>Năm ${y}</th></tr></thead><tbody>${hos.map((h,i)=>`<tr data-ngh="${esc(h)}"><td class="num">${i+1}</td><td>${esc(h)}</td><td class="name">${esc(headOf(h)||"")}</td><td>${esc(at(h,y-1)||"—")}</td><td><select name="ngy_${i}" data-h="${esc(h)}" data-prev="${esc(at(h,y-1))}"><option value=""></option>${DIENNGHEO.map(d=>`<option ${at(h,y)===d?"selected":""}>${d}</option>`).join("")}</select></td></tr>`).join("")}</tbody></table></div></form></div></div>`;
  document.getElementById("ngf")._y=y}
function ngYearSave(){const f=document.getElementById("ngf"),y=f._y,ch=[];
  f.querySelectorAll("select[data-h]").forEach(s=>{const h=s.dataset.h,v=s.value,o=HH[h]||(HH[h]={});migrateNg(o);const L=o.ngheoLS.filter(x=>+x.nam!==y),old=(o.ngheoLS.find(x=>+x.nam===y)||{}).dien||"";if(v)L.push({nam:String(y),dien:v});if(old!==v){o.ngheoLS=L.sort((a,b)=>a.nam-b.nam);ch.push(`${h}: ${old||"—"} → ${v||"—"}`)}});
  if(ch.length)logAct(`Cập nhật hộ nghèo, cận nghèo năm ${y}`,"","",ch.join("; "));
  if(y<=CY+1&&y>(+S.ngNam||0)){if(!ch.length)logAct(`Xác nhận danh sách hộ nghèo, cận nghèo năm ${y}`,"","","Không có hộ thay đổi");S.ngNam=String(y);persistSettings()}
  refreshPL();return ch.length}
/* ---------- Gia hạn thẻ BHYT hàng loạt ---------- */
function bhBtn(){return `<div class="ngbar"><button class="btn" data-act="bhytgh">Gia hạn thẻ BHYT hàng loạt</button><span class="muted small">Ghi hạn thẻ mới cho nhiều người cùng lúc khi có thẻ, danh sách cấp thẻ mới của cơ quan BHXH.</span></div>`}
function bhNote(p){const pl=hoInfo(p.maHo).phanLoai,a=ageOf(p);
  if(["Hộ nghèo","Hộ cận nghèo"].includes(p.bhytDT)&&pl!==p.bhytDT)return `Hộ hiện là “${pl||"chưa phân loại"}” – kiểm tra lại diện cấp thẻ`;
  if(p.bhytDT==="Trẻ em dưới 6 tuổi"&&a!=null&&a>=6)return "Đã đủ 6 tuổi – kiểm tra lại nhóm đối tượng";return ""}
function openBhytBulk(){const C=cfg(),lim=new Date(CY,TODAY.getMonth(),TODAY.getDate()+(+C.bhytNgay||30));
  const L=P.filter(p=>isActive(p)&&p.bhytCo==="Có"&&toDate(p.bhytHan)&&toDate(p.bhytHan)<=lim).sort((a,b)=>String(a.maHo).localeCompare(String(b.maHo),"vi",{numeric:true}));
  const M=new Map();for(const p of L){if(!M.has(p.bhytHan))M.set(p.bhytHan,[]);M.get(p.bhytHan).push(p)}
  const G=[...M.entries()].sort((a,b)=>toDate(a[0])-toDate(b[0])),nx=s=>{const d=toDate(s);return fmtD(new Date(d.getFullYear()+1,d.getMonth(),d.getDate()))};
  document.getElementById("layer").innerHTML=`<div class="overlay" data-act="bg"><div class="drawer wide" role="dialog" aria-modal="true" aria-labelledby="bht">
   <div class="drawer-h"><h3 id="bht">Gia hạn thẻ BHYT hàng loạt<span class="dsub">Người có thẻ đã hết hạn hoặc hết hạn trong ${esc(C.bhytNgay)} ngày tới, nhóm theo hạn thẻ</span></h3><button class="btn" data-act="close">Hủy</button><button class="btn primary" data-act="bhytghsave">Lưu</button></div>
   <form class="drawer-b" id="bhf" autocomplete="off" onsubmit="return false">
   <div class="warnbox">Chỉ gia hạn khi đã nhận thẻ hoặc danh sách cấp thẻ mới của cơ quan BHXH. Người có ghi chú màu vàng (hộ đã thoát nghèo, cận nghèo; trẻ đã đủ 6 tuổi) mặc định không chọn – kiểm tra rồi sửa nhóm đối tượng ở biểu mẫu từng người.</div>
   ${G.length?G.map(([h,ps],gi)=>`<div class="bhg"><div class="bhh"><label class="ck"><input type="checkbox" data-bhg="${gi}" checked> <b>Hạn hiện tại ${esc(h)}</b> – ${ps.length} người</label><label class="small">Hạn mới (đến ngày) <input type="text" name="bh_new_${gi}" value="${esc(nx(h))}" placeholder="dd/mm/yyyy"></label></div>
    <div class="tw"><table><thead><tr><th></th><th>Họ và tên</th><th class="c">Mã hộ</th><th class="num">Tuổi</th><th>Nhóm đối tượng</th><th>Cần lưu ý</th></tr></thead><tbody>${ps.map(p=>{const n=bhNote(p);return `<tr><td><input type="checkbox" name="bhp" value="${esc(p.id)}" data-g="${gi}" ${n?"":"checked"}></td><td class="name">${nameHtml(p)}</td><td class="c">${esc(p.maHo)}</td><td class="num">${ageOf(p)??"?"}</td><td>${esc(p.bhytDT||"—")}</td><td class="warn">${esc(n)}</td></tr>`}).join("")}</tbody></table></div></div>`).join(""):`<p class="muted">Không có thẻ nào đã hết hạn hoặc sắp hết hạn.</p>`}
   </form></div></div>`;
  document.getElementById("bhf")._G=G}
function bhytBulkSave(){const f=document.getElementById("bhf"),G=f._G||[],job=[],bad=[];
  G.forEach(([h,ps],gi)=>{const sel=ps.filter(p=>{const c=f.querySelector(`input[name=bhp][value="${p.id}"]`);return c&&c.checked});if(!sel.length)return;
    const v=(f["bh_new_"+gi].value||"").trim(),o=parseNS(v);if(!o||!o.full||toDate(fmtNS(o))<=toDate(h)){bad.push(h);return}job.push([h,fmtNS(o),sel])});
  if(bad.length){toast(`Hạn mới phải ghi dd/mm/yyyy và sau hạn cũ (nhóm hạn ${bad.join(", ")})`);return null}
  const ids=[],log=[];for(const [h,nd,sel] of job){for(const p of sel){const i=P.findIndex(x=>x.id===p.id);if(i<0)continue;P[i]={...P[i],bhytHan:nd,capNhat:todayStr};ids.push(p.id)}log.push(`${sel.length} người: ${h} → ${nd}`)}
  if(ids.length)logAct("Gia hạn thẻ BHYT hàng loạt","","",log.join("; "));return ids}
