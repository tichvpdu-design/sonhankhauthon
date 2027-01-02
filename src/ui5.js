/* ---------- Nhân khẩu: danh sách, bộ lọc 4 nhóm, cột hiển thị ---------- */
// Đang đi học: trả về {cap, g} theo năm học hiện tại
function studying(p){if(!isActive(p))return null;const a=ageOf(p);if(a==null||a>20||["Đã nghỉ học","Chưa đi học"].includes(p.diHoc))return null;const g=gradeInfo(p);if(!g||!g.label)return null;return{cap:g.cap,g:g.g}}
// Tình trạng đảng viên: dự bị / chính thức tự tính theo ngày chính thức
function dvStatus(p){if(!p.dangVien)return p.quanChung?"qc":"";if(p.ttDang==="Miễn sinh hoạt")return"mien";if(p.ngayChinhThuc||p.ttDang==="Chính thức")return"ct";return"db"}
const DVTEXT={db:"Đảng viên dự bị",ct:"Đảng viên chính thức",mien:"Miễn sinh hoạt",qc:"Quần chúng ưu tú"};
// Tình trạng thẻ BHYT
function bhytState(p){if(!p.bhytCo)return"_trong";if(p.bhytCo!=="Có")return"chua";const d=toDate(p.bhytHan);if(!d)return"con";const n=dayDiff(d,TODAY);if(n<0)return"het";if(n<=(+cfg().bhytNgay||30))return"sap";return"con"}
const BHTEXT={con:"Có thẻ còn hạn",sap:"Thẻ sắp hết hạn",het:"Thẻ đã hết hạn",chua:"Chưa có thẻ",_trong:"Chưa nhập"};
const kh=(L,v,x)=>v==="_trong"?!x:v==="Khác"?!!x&&(!L.includes(x)||x==="Khác"):x===v;

// Danh mục cột có thể hiển thị (khóa → tên cột, giá trị)
const COLX={
 ngheNghiep:["Nghề nghiệp",p=>p.ngheNghiep],noiLam:["Nơi làm việc",p=>p.noiLam],nhuCau:["Nhu cầu học nghề",p=>p.nhuCau],
 lopNghe:["Lớp nghề đã học",p=>(p.lopNghe||[]).map(x=>[x.nghe,x.nam].filter(Boolean).join(" ")).join("; ")],daoTaoNghe:["Đào tạo nghề",p=>daNghe(p)?"Đã qua":"Chưa qua"],
 hocVan:["Học vấn",p=>p.hocVan],lop:["Lớp, đi học",p=>schoolText(p)],daoTao:["Trình độ đào tạo",p=>p.daoTao],
 tinhTrang:["Cư trú",p=>p.tinhTrang||"Thường trú"],ngayDen:["Ngày chuyển đến",p=>p.ngayDen],noiDen:["Chuyển đến từ",p=>p.noiDen],ngayDi:["Ngày đi",p=>p.ngayDi],noiDi:["Nơi đến",p=>p.noiDi],ngayMat:["Ngày mất",p=>p.ngayMat],
 danToc:["Dân tộc",p=>p.danToc],tonGiao:["Tôn giáo",p=>p.tonGiao],soDinhDanh:["Số định danh",p=>p.soDinhDanh],dienThoai:["Số điện thoại",p=>p.dienThoai],dinhDanh2:["Định danh mức 2",p=>p.dinhDanh2?"Đã kích hoạt":"Chưa kích hoạt"],
 dang:["Đảng viên",p=>DVTEXT[dvStatus(p)]||""],ngayVaoDang:["Ngày vào Đảng",p=>p.ngayVaoDang],ngayChinhThuc:["Ngày chính thức",p=>p.ngayChinhThuc],chiBo:["Chi bộ",p=>p.chiBo],ngayHocNhanThuc:["Ngày học lớp nhận thức",p=>p.ngayHocNhanThuc],
 doanThe:["Hội viên, đoàn viên",p=>arr(p.doanThe).join("; ")],chucVu:["Chức vụ ở thôn",p=>arr(p.chucVu).join("; ")],chucSac:["Chức sắc, uy tín",p=>arr(p.chucSac).join("; ")],
 loaiHo:["Phân loại hộ",p=>hoInfo(p.maHo).phanLoai],namRaSoat:["Năm rà soát",p=>hoInfo(p.maHo).namRaSoat],nguyenNhan:["Nguyên nhân nghèo",p=>arr(hoInfo(p.maHo).nguyenNhan).join("; ")],hoTro:["Hộ được hỗ trợ",p=>(hoInfo(p.maHo).hoTro||[]).map(x=>[x.nam,x.chuongTrinh].filter(Boolean).join(" ")).join("; ")],
 ncc:["Người có công",p=>p.ncc],btxh:["Bảo trợ xã hội",p=>arr(p.btxh).join("; ")],ktMuc:["Khuyết tật",p=>[p.ktDang,p.ktMuc].filter(Boolean).join(", ")],
 bhytCo:["Thẻ BHYT",p=>BHTEXT[bhytState(p)]],bhytHan:["Hạn thẻ BHYT",p=>p.bhytHan],bhytDT:["Đối tượng BHYT",p=>p.bhytDT],
 nvqs:["NVQS",p=>p.gioiTinh==="Nam"?p.nvqs:""],anTT:["Tiền án, tiền sự",p=>p.anTT],anTD:["Tội danh, hành vi",p=>p.anTD],ghiChu:["Ghi chú",p=>p.ghiChu]};
const CORE=[["hoTen","Họ và tên"],["ngaySinh","Ngày sinh"],["tuoi","Tuổi","num"],["gioiTinh","Giới tính"],["maHo","Mã hộ","c"],["quanHe","Quan hệ"]];
const COL_DEF=["ngheNghiep","lop","tinhTrang"];

// Các ô lọc: g = nhóm; trong một ô lấy người thỏa một trong các mục đã tích; giữa các ô phải thỏa tất cả
const FGROUPS=[["nt","Nhân thân"],["hl","Học tập – lao động"],["ct","Chính trị – đoàn thể"],["as","An sinh – hành chính"]];
const FDEF=[
 {k:"gt",g:"nt",l:"Giới tính",o:()=>[["Nam","Nam"],["Nữ","Nữ"],["_trong","Chưa nhập"]],test:(p,v)=>v==="_trong"?!p.gioiTinh:p.gioiTinh===v},
 {k:"dt",g:"nt",l:"Dân tộc",cols:["danToc"],o:()=>[...DANTOC.filter(x=>x!=="Khác").map(x=>[x,x]),["Khác","Khác (ghi tay)"]],test:(p,v)=>v==="Khác"?!(DANTOC.includes(p.danToc||"Mông")&&p.danToc!=="Khác"):p.danToc===v},
 {k:"tg",g:"nt",l:"Tôn giáo",cols:["tonGiao"],o:()=>[["_trong","Chưa nhập"],...TONGIAO.filter(x=>x!=="Khác").map(x=>[x,x]),["Khác","Khác (ghi tay)"]],test:(p,v)=>kh(TONGIAO,v,p.tonGiao)},
 {k:"ct",g:"nt",l:"Cư trú",cols:["tinhTrang"],o:()=>[["active","Đang cư trú (thường trú, tạm trú, tạm vắng)"],...CUTRU.filter(c=>c!=="Khác").map(c=>[c,c])],test:(p,v)=>v==="active"?isActive(p):(p.tinhTrang||"Thường trú")===v},
 {k:"cap",g:"hl",l:"Cấp học, học vấn",cols:["hocVan","lop"],o:()=>[{g:"Đang đi học"},["d:Nhà trẻ","Nhà trẻ"],["d:Mầm non","Mẫu giáo"],["d:Tiểu học","Tiểu học"],["d:THCS","THCS"],["d:THPT","THPT"],{g:"Trình độ học vấn"},...HOCVAN.filter(x=>x!=="Khác").map(x=>["h:"+x,x])],
   test:(p,v)=>{if(v.startsWith("h:"))return p.hocVan===v.slice(2);const st=studying(p);return !!st&&st.cap===v.slice(2)}},
 {k:"lop",g:"hl",l:"Đang học lớp",cols:["lop"],o:()=>Array.from({length:12},(_,i)=>[String(i+1),"Lớp "+(i+1)]),test:(p,v)=>{const st=studying(p);return !!st&&st.g===+v}},
 {k:"daoTao",g:"hl",l:"Trình độ đào tạo",cols:["daoTao"],o:()=>[["_trong","Chưa nhập"],...[...DAOTAO].reverse().filter(x=>x!=="Khác").map(x=>[x,x]),["Khác","Khác (ghi tay)"]],test:(p,v)=>kh(DAOTAO,v,p.daoTao)},
 {k:"ngheNghiep",g:"hl",l:"Nghề nghiệp",cols:["ngheNghiep"],o:()=>[["_trong","Chưa nhập"],...NGHE.filter(x=>x!=="Khác").map(x=>[x,x]),["Khác","Khác (ghi tay)"]],test:(p,v)=>kh(NGHE,v,p.ngheNghiep)},
 {k:"noiLam",g:"hl",l:"Nơi làm việc",cols:["noiLam"],o:()=>[["_trong","Chưa nhập"],...NOILAM.filter(x=>x!=="Khác").map(x=>[x,x]),["Khác","Khác (ghi tay)"]],test:(p,v)=>kh(NOILAM,v,p.noiLam)},
 {k:"ldn",g:"hl",l:"Đào tạo nghề",cols:["daoTaoNghe","lopNghe","nhuCau"],o:()=>[["nghe","Đã qua lớp đào tạo nghề"],["chuaNghe","Chưa qua lớp đào tạo nghề"],["ncn","Có nhu cầu học nghề"]],test:(p,v)=>v==="nghe"?daNghe(p):v==="chuaNghe"?!daNghe(p):!!p.nhuCau},
 {k:"dang",g:"ct",l:"Đảng viên",cols:["dang","ngayVaoDang","ngayChinhThuc","chiBo","ngayHocNhanThuc"],o:()=>[["_co","Đảng viên (tất cả)"],["db","Đảng viên dự bị"],["ct","Đảng viên chính thức"],["mien","Đảng viên miễn sinh hoạt"],["qc","Quần chúng ưu tú"]],test:(p,v)=>v==="_co"?!!p.dangVien:dvStatus(p)===v},
 {k:"hv",g:"ct",l:"Hội viên, đoàn viên",cols:["doanThe"],o:()=>[["_co","Là hội viên, đoàn viên (bất kỳ)"],...HOIVIEN.filter(x=>x!=="Khác").map(x=>[x,x])],test:(p,v)=>v==="_co"?arr(p.doanThe).length>0:arr(p.doanThe).includes(v)},
 {k:"cv",g:"ct",l:"Chức vụ ở thôn",cols:["chucVu"],o:()=>[["_co","Có chức vụ (bất kỳ)"],...CHUCVU.filter(x=>x!=="Khác").map(x=>[x,x])],test:(p,v)=>v==="_co"?arr(p.chucVu).length>0:arr(p.chucVu).includes(v)},
 {k:"cs",g:"ct",l:"Chức sắc, uy tín",cols:["chucSac"],o:()=>[["_co","Có chức sắc, uy tín (bất kỳ)"],...CHUCSAC.filter(x=>x!=="Khác").map(x=>[x,x])],test:(p,v)=>v==="_co"?arr(p.chucSac).length>0:arr(p.chucSac).includes(v)},
 {k:"loaiHo",g:"as",l:"Phân loại hộ",cols:["loaiHo","namRaSoat","nguyenNhan"],o:()=>[["Hộ nghèo","Thuộc hộ nghèo"],["Hộ cận nghèo","Thuộc hộ cận nghèo"],["Hộ mới thoát nghèo","Thuộc hộ mới thoát nghèo"],["Không thuộc diện","Không thuộc diện"],["_trong","Hộ chưa phân loại"],["ht","Thuộc hộ được hỗ trợ"]],
   test:(p,v)=>{const h=hoInfo(p.maHo);return v==="ht"?(h.hoTro||[]).length>0:v==="_trong"?!h.phanLoai:h.phanLoai===v}},
 {k:"csxh",g:"as",l:"Chính sách xã hội",cols:["ncc","btxh","ktMuc"],o:()=>[["ncc","Người có công"],["_btxh","Hưởng bảo trợ xã hội (bất kỳ)"],...BTXH.filter(x=>x!=="Khác").map(x=>[x,x])],test:(p,v)=>v==="ncc"?!!p.ncc:v==="_btxh"?arr(p.btxh).length>0:arr(p.btxh).includes(v)},
 {k:"bhyt",g:"as",l:"Bảo hiểm y tế",cols:["bhytCo","bhytHan","bhytDT"],o:()=>Object.entries(BHTEXT),test:(p,v)=>bhytState(p)===v},
 {k:"dd2",g:"as",l:"Định danh mức 2",cols:["dinhDanh2"],o:()=>[["co","Đã kích hoạt"],["chua","Chưa kích hoạt"]],test:(p,v)=>v==="co"?!!p.dinhDanh2:!p.dinhDanh2},
 {k:"nvqs",g:"as",l:"Nghĩa vụ quân sự",cols:["nvqs"],o:()=>[["_trong","Chưa nhập"],...NVQS.filter(x=>x!=="Khác").map(x=>[x,x])],test:(p,v)=>p.gioiTinh==="Nam"&&kh(NVQS,v,p.nvqs)},
 {k:"an",g:"as",l:"An ninh",cols:["anTT","anTD"],o:()=>[["_co","Có tiền án, tiền sự, chấp hành án (bất kỳ)"],...ANNINH.filter(x=>x!=="Khác").map(x=>[x,x])],test:(p,v)=>v==="_co"?!!p.anTT:p.anTT===v}];
const FD=Object.fromEntries(FDEF.map(d=>[d.k,d]));
const optText=(k,v)=>{const o=FD[k].o().find(x=>Array.isArray(x)&&x[0]===v);return o?o[1]:v};
const shortOpt=(k,v)=>optText(k,v).replace(/ \((thường|bất kỳ|tất cả).*\)$/,"");

// Lọc nhanh có sẵn
const QF=[["Trẻ 6 – 14 tuổi",{tu:"6",den:"14"}],["Nam 17 – 25 tuổi (nghĩa vụ quân sự)",{tu:"17",den:"25",F:{gt:["Nam"]}}],["Thanh niên 16 – 30 tuổi",{tu:"16",den:"30"}],["Phụ nữ 15 – 49 tuổi",{tu:"15",den:"49",F:{gt:["Nữ"]}}],
 ["Người từ 60 tuổi",{tu:"60"}],["Đảng viên",{F:{dang:["_co"]}}],["Quần chúng ưu tú",{F:{dang:["qc"]}}],["Hộ nghèo chưa có thẻ BHYT",{F:{loaiHo:["Hộ nghèo"],bhyt:["chua","het","_trong"]}}],
 ["Từ 14 tuổi chưa kích hoạt định danh mức 2",{tu:"14",F:{dd2:["chua"]}}],["Chưa có việc làm",{F:{ngheNghiep:["Chưa có việc làm"]}}],["Thẻ BHYT hết hạn, sắp hết hạn",{F:{bhyt:["het","sap"]}}]];
let NKG=new Set(["nt"]);
function emptyF(){return Object.fromEntries(FDEF.map(d=>[d.k,d.k==="ct"?["active"]:[]]))}
function applyState(st){NK.q="";NK.tu=st.tu||"";NK.den=st.den||"";NK.F={...emptyF(),...JSON.parse(JSON.stringify(st.F||{}))};NK.adv={open:!!(st.adv&&st.adv.rows&&st.adv.rows.length),mode:(st.adv&&st.adv.mode)||"and",rows:JSON.parse(JSON.stringify((st.adv&&st.adv.rows)||[]))};NK.page=0;for(const d of FDEF)if(NK.F[d.k].length&&!(d.k==="ct"&&NK.F.ct.join()==="active")){NK.fg=d.g}}

function nkVal(p,k){if(k==="tuoi")return ageOf(p)??-1;if(k==="ngaySinh"){const o=parseNS(p.ngaySinh);return o?o.y*10000+(o.m||0)*100+(o.d||0):0}if(colDef(k)){const v=colDef(k)[1](p);return typeof v==="number"?v:String(v??"")}return p[k]||""}
function passQ(p){const q=norm(NK.q);if(!q)return true;return norm(p.hoTen).includes(q)||norm(p.tenKhac).includes(q)||norm(p.maHo).includes(q)||String(p.soDinhDanh||"").includes(q)||(q.replace(/\D/g,"")&&String(p.dienThoai||"").includes(q.replace(/\D/g,"")))}
function passAge(p){if(NK.tu===""&&NK.den==="")return true;const a=ageOf(p);if(a==null)return false;if(NK.tu!==""&&a<+NK.tu)return false;if(NK.den!==""&&a>+NK.den)return false;return true}
// skip: bỏ qua một ô lọc (dùng để đếm số lượng bên cạnh từng mục)
function nkList(skip){
  const L=P.filter(p=>{if(!passQ(p)||!passAge(p))return false;for(const d of FDEF){if(d.k===skip)continue;const V=NK.F[d.k];if(V&&V.length&&!V.some(v=>d.test(p,v)))return false}return typeof advPass!=="function"||advPass(p)});
  if(skip)return L;
  const k=NK.sort,d=NK.dir;
  const V=new Map(L.map(p=>[p,nkVal(p,k)]));   // tính trước giá trị dùng để xếp, mỗi người một lần
  L.sort((a,b)=>{const x=V.get(a),y=V.get(b);const r=typeof x==="number"?x-y:ssVN(String(x),String(y));return r*d||(REL_ORDER[a.quanHe]??99)-(REL_ORDER[b.quanHe]??99)});
  return L;
}
// Cột hiển thị = cột cốt lõi + cột của điều kiện đang lọc + cột người dùng chọn thêm
function activeF(){return FDEF.filter(d=>NK.F[d.k].length&&!(d.k==="ct"&&NK.F.ct.join()==="active"))}
const colDef=k=>COLX[k]||(k.startsWith("adv:")&&AF[k.slice(4)]?[AF[k.slice(4)].l,p=>{const v=AF[k.slice(4)].get(p);return v===true?"Có":v===false?"Không":Array.isArray(v)?v.join("; "):(v??"")}]:null);
function nkCols(){const out=[];const add=k=>{if(colDef(k)&&!out.includes(k))out.push(k)};for(const d of activeF())(d.cols||[]).forEach(add);
  if(typeof advActive==="function")for(const r of advActive()){const m={tuoi:null,hoTen:null,gioiTinh:null,maHo:null,quanHe:null,ngaySinh:null}[r.f];if(m===null)continue;add(COLX[r.f]?r.f:"adv:"+r.f)}
  (S.nkCols||COL_DEF).forEach(add);return out}
function nkTable(){return nhoHo(nkBang)}
function nkBang(){
  const L=nkList(),pages=Math.max(1,Math.ceil(L.length/PAGE));if(NK.page>=pages)NK.page=pages-1;
  const rows=L.slice(NK.page*PAGE,(NK.page+1)*PAGE),X=nkCols(),fx=new Set([...activeF().flatMap(d=>d.cols||[]),...(typeof advActive==="function"?advActive().map(r=>COLX[r.f]?r.f:"adv:"+r.f):[])]);
  const th=(k,l,c)=>`<th class="s ${c||""}${fx.has(k)?" fcol":""}" data-act="sort" data-k="${k}">${l}${NK.sort===k?(NK.dir>0?" ▲":" ▼"):""}</th>`;
  return `<div class="tw tall"><table><thead><tr><th class="num">TT</th>${CORE.map(([k,l,c])=>th(k,l,c)).join("")}${X.map(k=>th(k,colDef(k)[0])).join("")}</tr></thead>
  <tbody>${rows.length?rows.map((p,i)=>`<tr data-act="edit" data-id="${p.id}" class="${rowCls(p)}"><td class="num">${NK.page*PAGE+i+1}</td><td class="name">${avHtml(p)}${nameHtml(p)}${p.dangVien?' <span class="tag red">ĐV</span>':""}</td><td>${esc(p.ngaySinh)}</td><td class="num">${ageOf(p)??"?"}</td><td>${esc(p.gioiTinh||"?")}</td><td class="c">${esc(p.maHo)}</td><td>${esc(p.quanHe||"")}</td>${X.map(k=>`<td class="w${fx.has(k)?" fcol":""}">${esc(colDef(k)[1](p)??"")}</td>`).join("")}</tr>`).join(""):`<tr><td colspan="${7+X.length}" class="empty">Không có ai khớp bộ lọc.</td></tr>`}</tbody></table></div>
  <div class="pager"><span>${L.length} người · trang ${NK.page+1}/${pages}</span><button class="btn sm" data-act="pg" data-d="-1" ${NK.page?"":"disabled"}>Trang trước</button><button class="btn sm" data-act="pg" data-d="1" ${NK.page<pages-1?"":"disabled"}>Trang sau</button></div>`;
}
function msSummary(k){const V=NK.F[k];if(!V.length)return "Tất cả";const t=V.map(v=>shortOpt(k,v));return V.length===1?t[0]:`${V.length} mục: ${t.join("; ")}`}
function msBox(d){const V=NK.F[d.k];
  return `<div class="fl ms" data-ms="${d.k}"><span>${d.l}</span><button type="button" class="msb${V.length?" on":""}" data-act="msopen" data-k="${d.k}" title="${esc(msSummary(d.k))}"><span class="mst">${esc(msSummary(d.k))}</span><svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" stroke-width="2"><path d="M6 9l6 6 6-6"/></svg></button>
   <div class="msp" hidden><div class="msl">${d.o().map(o=>Array.isArray(o)?`<label class="msi"><input type="checkbox" data-msk="${d.k}" value="${esc(o[0])}" ${V.includes(o[0])?"checked":""}><span class="tick"></span><span class="mtx">${esc(o[1])}</span><span class="msc" data-c="${esc(o[0])}"></span></label>`:`<div class="msg">${esc(o.g)}</div>`).join("")}</div>
   <div class="msf"><button type="button" class="btn sm" data-act="msclr" data-k="${d.k}">Bỏ chọn</button><button type="button" class="btn sm primary" data-act="msclose">Xong</button></div></div></div>`}
// Số lượng bên cạnh từng mục, tính theo các điều kiện còn lại
function fillCounts(k){const box=document.querySelector(`.ms[data-ms="${k}"]`);if(!box||!FD[k])return;const base=nkList(k),d=FD[k];
  box.querySelectorAll(".msc").forEach(s=>{const v=s.dataset.c;s.textContent=base.reduce((n,p)=>n+(d.test(p,v)?1:0),0)})}
function nkChipList(){const C=[];
  if(NK.q.trim())C.push(["q","",`Tìm: ${NK.q.trim()}`]);
  if(NK.tu!==""||NK.den!=="")C.push(["age","",`Tuổi: ${NK.tu!==""?"từ "+NK.tu:""}${NK.tu!==""&&NK.den!==""?" ":""}${NK.den!==""?"đến "+NK.den:""}`]);
  for(const d of FDEF)for(const v of NK.F[d.k])C.push([d.k,v,`${d.l}: ${shortOpt(d.k,v)}`]);
  if(typeof advActive==="function"){const R=advActive();R.forEach((r,j)=>C.push(["adv",String(NK.adv.rows.indexOf(r)),`${j===0?"Nâng cao: ":NK.adv.mode==="or"?"hoặc ":""}${advText(r)}`]))}
  return C}
function nkChips(){const C=nkChipList().filter(c=>!(c[0]==="ct"&&c[1]==="active"&&NK.F.ct.length===1));if(!C.length)return "";
  return C.length?`<span class="chl">Đang lọc:</span> ${C.map(([k,v,t])=>`<span class="chip">${esc(t)}<button type="button" class="chx" data-act="nkchip" data-k="${k}" data-v="${esc(v)}" title="Bỏ điều kiện này" aria-label="Bỏ ${esc(t)}">×</button></span>`).join('<span class="chsep">;</span> ')}`:`<span class="muted small">Chưa lọc – đang hiện tất cả nhân khẩu.</span>`}
function nkCount(){let n=(NK.q.trim()?1:0)+(NK.tu!==""||NK.den!==""?1:0);for(const d of activeF())n+=NK.F[d.k].length;return n+(typeof advActive==="function"?advActive().length:0)}
function grpCount(g){return FDEF.filter(d=>d.g===g).reduce((n,d)=>n+(d.k==="ct"&&NK.F.ct.join()==="active"?0:NK.F[d.k].length),0)}
function qfPanel(){const sv=S.savedF||[];
  return `<div class="ms qf" data-ms="_qf"><button type="button" class="btn sm" data-act="msopen" data-k="_qf">Lọc nhanh ▾</button><div class="msp" hidden><div class="msl">
   <div class="msg">Có sẵn</div>${QF.map(([t],i)=>`<button type="button" class="qfi" data-act="qf" data-i="${i}">${esc(t)}</button>`).join("")}
   <div class="msg">Đã lưu</div>${sv.length?sv.map((x,i)=>`<div class="qfr"><button type="button" class="qfi" data-act="qfs" data-i="${i}">${esc(x.n)}</button><button type="button" class="qfx" data-act="qfdel" data-i="${i}" title="Xóa bộ lọc đã lưu">×</button></div>`).join(""):`<div class="muted small" style="padding:4px 8px">Chưa có. Lọc xong bấm “Lưu bộ lọc”.</div>`}</div></div></div>`}
function colPanel(){const C=S.nkCols||COL_DEF;
  return `<div class="ms" data-ms="_col"><button type="button" class="btn sm" data-act="msopen" data-k="_col">Chọn cột ▾</button><div class="msp right" hidden><div class="msl">${Object.entries(COLX).map(([k,[l]])=>`<label class="msi"><input type="checkbox" data-colk="${k}" ${C.includes(k)?"checked":""}><span class="tick"></span><span class="mtx">${esc(l)}</span></label>`).join("")}</div>
   <div class="msf"><button type="button" class="btn sm" data-act="colreset">Mặc định</button><button type="button" class="btn sm primary" data-act="msclose">Xong</button></div></div></div>`}
function basicCount(){return FGROUPS.reduce((n,[g])=>n+grpCount(g),0)}
function fBtnHtml(){const n=basicCount();return `<button type="button" class="btn sm fbtn${n||NK.fopen?" on":""}" id="fBtn" data-act="ftoggle" aria-expanded="${!!NK.fopen}"><svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="M4 6h16M7 12h10M10 18h4"/></svg> Bộ lọc${n?` (${n})`:""} ${NK.fopen?"▴":"▾"}</button>`}
function vNK(){
  const n=nkCount(),G=NK.fg||"nt";
  return `<div class="fpanel compact">
   <div class="frow1"><input id="nkq" type="search" placeholder="Tìm tên, biệt danh, mã hộ, số định danh, số điện thoại" value="${esc(NK.q)}">
    <span class="agebox"><span>Tuổi</span><input type="number" min="0" max="130" id="nkTu" value="${esc(NK.tu)}" placeholder="từ" aria-label="Tuổi từ"><span>–</span><input type="number" min="0" max="130" id="nkDen" value="${esc(NK.den)}" placeholder="đến" aria-label="Tuổi đến"></span>
    <div class="fbtns">${fBtnHtml()}${advBtnHtml()}${qfPanel()}<button class="btn sm" data-act="qfsave" ${n?"":"disabled"} title="Lưu bộ lọc hiện tại">Lưu</button>${colPanel()}<button class="btn sm" id="nkClr" data-act="nkclear" ${n?"":"disabled"}>Xóa lọc${n?` (${n})`:""}</button></div></div>
   <div class="fbox" id="fBox" ${NK.fopen?"":"hidden"}>
    <div class="ftabs" role="tablist">${FGROUPS.map(([g,l])=>{const c=grpCount(g);return `<button type="button" role="tab" data-act="fgtab" data-g="${g}" aria-selected="${g===G}">${l}<span class="gcnt${c?" on":""}" data-gc="${g}">${c||""}</span></button>`}).join("")}</div>
    ${FGROUPS.map(([g])=>`<div class="fgrid" data-fg="${g}" ${g===G?"":"hidden"}>${FDEF.filter(d=>d.g===g).map(msBox).join("")}</div>`).join("")}</div>
   ${advPanel()}
   ${(()=>{const c=nkChips();return `<div class="chips" id="nkChips" ${c?"":"hidden"}>${c}</div>`})()}</div>
  <div id="nkbody">${nkTable()}</div>`;
}

function nkRefresh(){const nb=document.getElementById("nkbody");if(!nb)return;nb.innerHTML=nkTable();const ch=document.getElementById("nkChips");if(ch)ch.innerHTML=nkChips();
  document.querySelectorAll(".ms[data-ms]").forEach(m=>{const k=m.dataset.ms;if(!FD[k])return;const b=m.querySelector(".msb");b.querySelector(".mst").textContent=msSummary(k);b.title=msSummary(k);b.classList.toggle("on",NK.F[k].length>0);m.querySelectorAll("[data-msk]").forEach(c=>c.checked=NK.F[k].includes(c.value))});
  document.querySelectorAll("[data-gc]").forEach(s=>{const c=grpCount(s.dataset.gc);s.textContent=c||"";s.classList.toggle("on",c>0)});{const fb=document.getElementById("fBtn");if(fb)fb.outerHTML=fBtnHtml()}{const ch=document.getElementById("nkChips");if(ch)ch.hidden=!ch.innerHTML.trim()}
  const open=document.querySelector(".ms[data-ms] .msp:not([hidden])");if(open)fillCounts(open.closest(".ms").dataset.ms);
  const b=document.getElementById("nkClr");if(b){const n=nkCount();b.disabled=!n;b.textContent="Xóa lọc"+(n?` (${n})`:"");const sv=document.querySelector('[data-act="qfsave"]');if(sv)sv.disabled=!n}}

// Xuất danh sách đang lọc: đúng các cột đang hiển thị, tiêu đề theo điều kiện lọc, ghi chú cuối biểu
const fslug=s=>String(s).normalize("NFD").replace(/[\u0300-\u036f]/g,"").replace(/đ/g,"d").replace(/Đ/g,"D").split(/[^A-Za-z0-9]+/).filter(Boolean).map(w=>w[0].toUpperCase()+w.slice(1)).join("");
function exportNK(pr){
  const L=nkList(),X=nkCols();
  const conds=nkChipList().filter(c=>!(c[0]==="ct"&&c[1]==="active")).map(c=>c[2]),all=nkChipList().map(c=>c[2]);
  const one=activeF().length===1&&NK.F[activeF()[0].k].length===1&&!NK.q.trim()&&NK.tu===""&&NK.den===""?shortOpt(activeF()[0].k,NK.F[activeF()[0].k][0]):"";
  const lead=one?(/^(Thuộc|Có|Chưa|Đã|Đi|Hưởng|Là|Thẻ|Không)(?=\s)/.test(one)?"nhân khẩu "+one.toLowerCase():one):"nhân khẩu";
  const thon=`${S.thon?" THÔN "+S.thon.toUpperCase():""}, XÃ ${XA().toUpperCase()}`;
  const title=one?`DANH SÁCH ${lead.toUpperCase()}${thon}`:`DANH SÁCH NHÂN KHẨU${thon}${conds.length?" – "+conds.join("; ").toUpperCase():""}`;
  const note=`Ghi chú: Danh sách được lọc theo các điều kiện: ${all.length?all.join("; "):"không lọc (toàn bộ nhân khẩu)"}. Tổng số: ${L.length} người. Xuất ngày ${todayStr} từ ứng dụng Sổ tay cán bộ thôn.`;
  const fn=`DS_${(one?fslug(lead):"NhanKhau"+(conds.length?"_"+fslug(conds.join(" ")):"")).slice(0,70)}_${todayStr.replace(/\//g,"-")}.xlsx`;
  // Tích sẵn: các cột đang hiện trên bảng; phần lớn là trẻ em thì thêm bố, mẹ, điện thoại phụ huynh
  const K0=new Set(XUP().flatMap(([,C])=>C).map(c=>c[0])),doi={"adv:boTen":"bo","adv:meTen":"me","adv:chuHo":""},X1=X.map(k=>k in doi?doi[k]:k).filter(Boolean),rieng=X1.filter(k=>!K0.has(k));
  const tre=laTre(L),goiY=[...new Set([...(tre?["bo","me","sdtPH"]:["dienThoai","sdtHo"]),...X1])],loc=nkChipList().filter(c=>!(c[0]==="ct"&&c[1]==="active")).map(c=>c[0]+c[1]).join();
  return xuatNguoi(L.map(p=>({p,a:{}})),{khoa:"nk|"+(loc||"tất cả"),ten:one?lead[0].toUpperCase()+lead.slice(1):"Danh sách nhân khẩu"+(conds.length?" – "+conds.join("; "):""),tieuDe:title,tep:fn,goiY,co:CONG("Quan hệ"),
    nhom:rieng.length?[["Theo bộ lọc",rieng.map(k=>[k,colDef(k)[0],colDef(k)[1]])]]:[],opt:{sub:`(${all.length?"Lọc: "+all.join("; ")+" – ":""}số liệu đến ngày ${todayStr})`,note,print:!!pr}})
}

NK.F=emptyF();NK0=JSON.parse(JSON.stringify(NK));

/* ---------- Nhắc việc: gom 6 trang theo dõi, lọc theo tháng, quý ---------- */
const NVG=["nvqs","hoc","hn","cccd","tho","cutru"];let NVM="";
const NV_MONTH=["nvqs","cccd","tho","cutru"];
function nvMonthOf(p,g){if(g==="cutru"){const d=toDate(p.ngayDi)||toDate(p.ngayDen)||toDate(p.ngayMat)||(p.tinhTrang===undefined?null:null);if(d)return d.getMonth()+1;const o=parseNS(p.ngaySinh);return o&&o.full&&o.y===CY?o.m:0}const o=parseNS(p.ngaySinh);return o&&o.full?o.m:0}
function nvMatch(p,g){if(!NVM||!NV_MONTH.includes(g))return true;const m=nvMonthOf(p,g);if(!m)return false;if(NVM[0]==="m")return m===+NVM.slice(1);const q=+NVM.slice(1);return Math.ceil(m/3)===q}
function nvMonthSel(g){if(!NV_MONTH.includes(g))return "";
  const opts=[["","Cả năm"],...Array.from({length:12},(_,i)=>["m"+(i+1),"Tháng "+(i+1)]),...[1,2,3,4].map(q=>["q"+q,"Quý "+["I","II","III","IV"][q-1]])];
  return `<label class="fl nvm"><span>${g==="cutru"?"Tháng biến động":"Tháng sinh"}</span><select id="nvMonth">${opts.map(([v,l])=>`<option value="${v}" ${NVM===v?"selected":""}>${l}</option>`).join("")}</select></label>${NVM?`<span class="muted small">Người chỉ ghi năm sinh (không có ngày, tháng) không hiện khi lọc theo tháng, quý.</span>`:""}`}

/* ---------- Biến động dân số trong năm ---------- */
const inYear=(s,y)=>{const d=toDate(s);return d&&d.getFullYear()===y};
function bienDong(y){return{sinh:P.filter(p=>{const o=parseNS(p.ngaySinh);return o&&o.y===y}),chet:P.filter(p=>p.tinhTrang==="Đã mất"&&inYear(p.ngayMat,y)),den:P.filter(p=>inYear(p.ngayDen,y)),di:P.filter(p=>p.tinhTrang==="Đã chuyển đi"&&inYear(p.ngayDi,y)),tv:P.filter(p=>p.tinhTrang==="Tạm vắng"),tt:P.filter(p=>p.tinhTrang==="Tạm trú")}}

/* ---------- Nhập nhanh cả hộ (bảng như Excel) ---------- */
const QK=[["hoTen","Họ và tên *","t"],["tenKhac","Tên gọi khác","t"],["ngaySinh","Ngày sinh *","t"],["gioiTinh","Giới tính *","s",["Nam","Nữ"]],["quanHe","Quan hệ *","s",QUANHE],["danToc","Dân tộc *","s",DANTOC],["tonGiao","Tôn giáo *","s",TONGIAO],["soDinhDanh","Số định danh","t"],["tinhTrang","Cư trú","s",CUTRU.filter(x=>x!=="Khác")]];
function qRow(p,i){const C=cfg();return `<tr data-qr="${i}" ${p.id?`data-id="${p.id}"`:""}><td class="num">${i+1}</td>${QK.map(([k,,t,L])=>{const v=p[k]??(k==="danToc"?C.mdDanToc:k==="tonGiao"?C.mdTonGiao:k==="tinhTrang"?"Thường trú":"")??"";
  return `<td>${t==="s"?`<select name="q_${i}_${k}"><option value=""></option>${L.map(x=>`<option ${x===v?"selected":""}>${esc(x)}</option>`).join("")}${v&&!L.includes(v)?`<option selected>${esc(v)}</option>`:""}</select>`:`<input type="text" name="q_${i}_${k}" value="${esc(v)}" ${k==="ngaySinh"?'placeholder="dd/mm/yyyy"':""}>`}</td>`}).join("")}</tr>`}
function openQuick(ho,isNew){
  const mem=P.filter(p=>p.maHo===ho&&isActive(p)).sort((a,b)=>(REL_ORDER[a.quanHe]??99)-(REL_ORDER[b.quanHe]??99));
  const rows=[...mem,...Array.from({length:isNew?6:3},(_,k)=>({quanHe:isNew&&k===0?"Chủ hộ":(isNew?"Con":"")}))];
  document.getElementById("layer").innerHTML=`<div class="overlay" data-act="bg"><div class="drawer wide" role="dialog" aria-modal="true" aria-labelledby="qtitle">
   <div class="drawer-h"><h3 id="qtitle">Nhập nhanh hộ ${esc(ho)}${mem.length?" – chủ hộ: "+esc(headOf(ho)):" (hộ mới)"}<span class="dsub">Mỗi dòng một người; bấm Tab để sang ô kế tiếp. Dòng để trống không được lưu. Thông tin chi tiết (bố mẹ của cháu, Đảng, chính sách…) bổ sung ở biểu mẫu từng người.</span></h3><button class="btn" data-act="close">Hủy</button><button class="btn primary" data-act="qsave">Lưu cả hộ</button></div>
   <form class="drawer-b" id="qf" onsubmit="return false"><div class="tw"><table class="qgrid"><thead><tr><th class="num">TT</th>${QK.map(([,l])=>`<th>${l}</th>`).join("")}</tr></thead><tbody id="qbody">${rows.map(qRow).join("")}</tbody></table></div>
   <button type="button" class="btn sm" data-act="qadd" style="margin-top:10px">Thêm dòng</button><div class="err" id="qerr"></div></form></div></div>`;
  const f=document.getElementById("qf");f._ho=ho;f._n=rows.length;setTimeout(()=>{const i=f.querySelector('[name="q_'+mem.length+'_hoTen"]');if(i)i.focus()},50);
}
function quickSave(){const f=document.getElementById("qf"),ho=f._ho,err=[],out=[];
  f.querySelectorAll("tr[data-qr]").forEach(tr=>{const i=tr.dataset.qr,g=k=>{const el=f.querySelector(`[name="q_${i}_${k}"]`);return el?el.value.trim():""};const r=Object.fromEntries(QK.map(([k])=>[k,g(k)]));
    const touched=r.hoTen||r.ngaySinh||r.soDinhDanh||r.tenKhac;if(!touched&&!tr.dataset.id)return;const m=[];
    if(!r.hoTen)m.push("họ tên");const o=parseNS(r.ngaySinh);if(!o)m.push("ngày sinh");if(!r.gioiTinh)m.push("giới tính");if(!r.quanHe)m.push("quan hệ");if(!r.danToc)m.push("dân tộc");if(!r.tonGiao)m.push("tôn giáo");
    if(r.tinhTrang==="Đã chuyển đi"){const o0=tr.dataset.id&&P.find(x=>x.id===tr.dataset.id);if(!o0||!(parseNS(o0.ngayDi)||{}).full)m.push("ngày chuyển đi (dùng nút “Chuyển đi” ở trang hộ hoặc biểu mẫu từng người)")}
    const sdd=r.soDinhDanh.replace(/\s/g,"");if(sdd&&!/^\d{12}$/.test(sdd))m.push("số định danh 12 chữ số");
    tr.classList.toggle("bad",m.length>0);if(m.length){err.push(`Dòng ${+i+1}: thiếu, sai ${m.join(", ")}`);return}
    out.push({id:tr.dataset.id||"",...r,hoTen:r.hoTen.replace(/\s+/g," "),ngaySinh:fmtNS(o),soDinhDanh:sdd})});
  if(err.length){document.getElementById("qerr").textContent=err.join(". ")+".";return null}
  if(!out.length){document.getElementById("qerr").textContent="Chưa có dòng nào được nhập.";return null}
  const heads=out.filter(x=>x.quanHe==="Chủ hộ"&&(x.tinhTrang||"Thường trú")!=="Đã chuyển đi"&&x.tinhTrang!=="Đã mất");if(heads.length!==1){document.getElementById("qerr").textContent=heads.length?"Hộ đang có nhiều hơn 01 chủ hộ.":"Hộ chưa có chủ hộ (chọn quan hệ “Chủ hộ” cho 01 người).";return null}
  const ids=[];for(const r of out){if(r.id){const k=P.findIndex(x=>x.id===r.id),old=P[k],np={...old,...r,capNhat:todayStr};const d=diffPerson(old,np);if(d){logAct("Sửa thông tin (nhập nhanh)",ho,np.hoTen,d);P[k]=np;ids.push(np.id)}}
    else{const np={...r,id:uid(),maHo:ho,tinhTrang:r.tinhTrang||"Thường trú",capNhat:todayStr};P.push(np);ids.push(np.id);logAct("Thêm người (nhập nhanh)",ho,np.hoTen,`Quan hệ: ${np.quanHe}; ngày sinh ${np.ngaySinh}`)}}
  resolveParents(P);return ids}

/* ---------- Tách hộ, chuyển khẩu ---------- */
// Gợi ý quan hệ của thành viên m với người x (chủ hộ mới / người chuyển)
function relGuess(m,x){
  if(m.boId===x.id||m.meId===x.id)return "Con";
  if(x.boId===m.id)return "Bố"; if(x.meId===m.id)return "Mẹ";
  if(x.quanHe==="Con"&&["Con dâu","Con rể"].includes(m.quanHe))return m.gioiTinh==="Nữ"?"Vợ":"Chồng";
  if(["Con dâu","Con rể"].includes(x.quanHe)&&m.quanHe==="Con")return m.gioiTinh==="Nữ"?"Vợ":"Chồng";
  if(x.quanHe===m.quanHe&&["Con","Con nuôi"].includes(m.quanHe))return "Anh, chị, em";
  if(m.quanHe==="Cháu"&&(m.boId===x.id||m.meId===x.id))return "Con";
  return "";
}
function relSel(name,val,noHead){return `<select name="${name}"><option value="">— Chọn —</option>${QUANHE.filter(q=>!noHead||q!=="Chủ hộ").map(q=>`<option ${q===val?"selected":""}>${q}</option>`).join("")}</select>`}
function openMove(x,mode){
  const old=x.maHo,mem=P.filter(m=>m.maHo===old&&m.id!==x.id&&isActive(m)).sort((a,b)=>(REL_ORDER[a.quanHe]??99)-(REL_ORDER[b.quanHe]??99));
  const isHead=x.quanHe==="Chủ hộ",tach=mode==="tach";
  if(tach&&isHead){ask("Không tách được",`<p><b>${esc(x.hoTen)}</b> đang là chủ hộ ${esc(old)}. Tách hộ dùng cho thành viên ra ở riêng.</p><p>Muốn chủ hộ này sang hộ khác, dùng <b>Chuyển sang hộ khác</b> (ứng dụng sẽ hỏi chủ hộ mới của hộ cũ).</p>`,[{t:"Đóng",v:0}]);return}
  const newHo=tach?nextHo():"",het=new Set(households().filter(([,m])=>hoHet(m)).map(x=>x[0])),others=Object.keys({...HH,...Object.fromEntries(P.map(p=>[p.maHo,1]))}).filter(h=>h&&h!==old&&!het.has(h)).sort((a,b)=>ssVN(a,b));
  const pick=mem.filter(m=>!(m.quanHe==="Chủ hộ"));
  const rows=pick.map(m=>`<tr><td class="c"><input type="checkbox" data-mv="${m.id}" aria-label="Chọn ${esc(m.hoTen)}"></td><td class="name">${nameHtml(m)}</td><td>${esc(m.ngaySinh)} (${ageOf(m)??"?"} tuổi)</td><td>${esc(m.quanHe)}</td><td>${relSel("rel_"+m.id,tach?relGuess(m,x):"",true)}</td></tr>`).join("");
  document.getElementById("layer").innerHTML=`<div class="overlay" data-act="bg"><div class="drawer" role="dialog" aria-modal="true" aria-labelledby="mvt">
   <div class="drawer-h"><h3 id="mvt">${tach?"Tách hộ":"Chuyển khẩu"}: ${esc(x.hoTen)}<span class="dsub">Đang ở hộ ${esc(old)} – chủ hộ: ${esc(headOf(old))} – quan hệ: ${esc(x.quanHe)}</span></h3><button class="btn" data-act="close">Hủy</button><button class="btn primary" data-act="mvsave">${tach?"Tách hộ":"Chuyển khẩu"}</button></div>
   <form class="drawer-b" id="mvf" onsubmit="return false">
   ${tach?`<fieldset><legend>Hộ mới</legend><div class="fg">${fld("Mã hộ mới (tự cấp)",`<input type="text" readonly class="ro" value="${esc(newHo)}">`)}${fld("Chủ hộ mới",`<input type="text" readonly class="ro" value="${esc(x.hoTen)}">`)}${fld("Ngày tách hộ",inp("mvNgay","","dd/mm/yyyy – không bắt buộc"))}</div>
     <label class="ck" style="margin-top:8px"><input type="checkbox" name="mvCopy"> Sao chép thông tin nhà ở, điện, nước sạch, nhà tiêu, Internet, mạng di động từ hộ cũ</label></fieldset>`
   :`<fieldset><legend>Hộ chuyển đến</legend><div class="fg">
     <div class="f full" style="grid-column:1/-1"><span>Chọn hộ *</span><input type="search" id="mvQ" placeholder="Gõ mã hộ hoặc tên chủ hộ để tìm"><select name="mvTo" id="mvTo" size="6" style="margin-top:6px">${others.map(h=>`<option value="${esc(h)}">${esc(h)} – ${esc(hoName(h)||"(chưa có chủ hộ)")}</option>`).join("")}</select></div>
     ${fld("Quan hệ với chủ hộ mới *",relSel("mvRel","",false))}${fld("Ngày chuyển",inp("mvNgay","","dd/mm/yyyy – không bắt buộc"))}</div>
     ${isHead&&mem.length?`<div class="fg" style="margin-top:8px">${fld("Chủ hộ mới của hộ cũ "+esc(old)+" *",`<select name="mvHead"><option value="">— Chọn —</option>${mem.map(m=>`<option value="${m.id}">${esc(m.hoTen)} (${esc(m.quanHe)}, ${ageOf(m)??"?"} tuổi)</option>`).join("")}</select>`)}</div><p class="hint">Người này đang là chủ hộ. Sau khi chuyển, nên mở lại hộ ${esc(old)} để sửa quan hệ của các thành viên còn lại theo chủ hộ mới.</p>`:""}</fieldset>`}
   <fieldset><legend>${tach?"Thành viên cùng tách sang hộ mới":"Thành viên chuyển cùng (nếu có)"}</legend>
    ${pick.length?`<p class="hint">Tích người đi cùng và chọn quan hệ với ${tach?"chủ hộ mới "+esc(x.hoTen):"chủ hộ của hộ chuyển đến"}. ${tach?"Ứng dụng đã gợi ý sẵn quan hệ (vợ, chồng, con…), anh kiểm tra lại.":""}</p>
     <div class="tw"><table><thead><tr><th class="c">Chọn</th><th>Họ và tên</th><th>Ngày sinh</th><th>Quan hệ cũ</th><th>Quan hệ mới</th></tr></thead><tbody>${rows}</tbody></table></div>`:`<p class="hint">Hộ ${esc(old)} không còn thành viên nào khác.</p>`}</fieldset>
   <div class="err" id="mverr"></div></form></div></div>`;
  const f=document.getElementById("mvf");f._x=x;f._mode=mode;f._new=newHo;
}
function mvFilter(){const q=norm(document.getElementById("mvQ").value);document.querySelectorAll("#mvTo option").forEach(o=>{o.hidden=q&&!norm(o.textContent).includes(q)})}
function moveSave(){
  const f=document.getElementById("mvf"),x=f._x,tach=f._mode==="tach",old=x.maHo,err=[],E=document.getElementById("mverr");
  const ngay=(f.mvNgay.value||"").trim();if(ngay&&!parseNS(ngay))err.push("ngày chưa đúng (dd/mm/yyyy)");
  const to=tach?f._new:(f.mvTo&&f.mvTo.value);if(!to)err.push("chưa chọn hộ chuyển đến");
  const rel=tach?"Chủ hộ":rx(f,"mvRel");if(!tach&&!rel)err.push("chưa chọn quan hệ với chủ hộ mới");
  if(!tach&&rel==="Chủ hộ"&&P.some(p=>p.maHo===to&&p.quanHe==="Chủ hộ"&&isActive(p)))err.push(`hộ ${to} đã có chủ hộ`);
  const newHeadId=f.mvHead?f.mvHead.value:"";if(f.mvHead&&!newHeadId)err.push("chưa chọn chủ hộ mới cho hộ cũ");
  const sel=[...f.querySelectorAll("[data-mv]:checked")].map(c=>c.dataset.mv),relOf={};
  for(const id of sel){const r=rx(f,"rel_"+id);if(!r){const m=P.find(p=>p.id===id);err.push(`chưa chọn quan hệ mới của ${m.hoTen}`)}relOf[id]=r}
  if(newHeadId&&sel.includes(newHeadId))err.push("chủ hộ mới của hộ cũ không được chuyển đi cùng");
  if(err.length){E.textContent="Chưa thực hiện được: "+err.join("; ")+".";return null}
  const ids=[x.id,...sel],moved=[];
  const upd=(id,q)=>{const k=P.findIndex(p=>p.id===id),o=P[k];P[k]={...o,maHo:to,quanHe:q,capNhat:todayStr};moved.push(`${o.hoTen} (${o.quanHe} → ${q})`)};
  upd(x.id,rel);for(const id of sel)upd(id,relOf[id]);
  if(newHeadId){const k=P.findIndex(p=>p.id===newHeadId);logAct("Đổi chủ hộ",old,P[k].hoTen,`${P[k].quanHe} → Chủ hộ (chủ hộ cũ ${x.hoTen} chuyển sang hộ ${to})`);P[k]={...P[k],quanHe:"Chủ hộ",capNhat:todayStr};ids.push(newHeadId)}
  if(tach){const h0=hoInfo(old),h={};if(f.mvCopy&&f.mvCopy.checked)for(const k of ["loaiNha","nuocSach","nhaTieu","coDien","internet","songNet","diDong","songDD"])if(h0[k]!=null)h[k]=JSON.parse(JSON.stringify(h0[k]));HH[to]=h}
  resolveParents(P);
  logAct(tach?"Tách hộ":"Chuyển khẩu",old,x.hoTen,`${tach?"Tách thành hộ mới":"Chuyển sang hộ"} ${to}${ngay?" ngày "+ngay:""}: ${moved.join("; ")}`);
  return {to,ids,tach}}
