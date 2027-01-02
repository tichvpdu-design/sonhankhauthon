
/* ---------- Bảng tích chọn thông tin khi xuất Excel, in danh sách ---------- */
// Danh sách nào cũng luôn có cột Chủ hộ. Mỗi loại danh sách có gợi ý riêng (học sinh: bố, mẹ, điện thoại phụ huynh…), người dùng bỏ bớt hoặc thêm;
// lựa chọn lần trước của từng loại được nhớ trên máy này, không ghi vào sổ.
const XU_K="snk-xuat";
const xuDoc=()=>{try{return JSON.parse(localStorage.getItem(XU_K))||{}}catch(_){return {}}};
// Điện thoại phụ huynh: của bố, mẹ hoặc người nhận nuôi; không có thì lấy của chủ hộ
const sdtPH=p=>{const q=parentsOf(p);for(const id of [q.bo&&q.bo.id,q.me&&q.me.id,p.nuoi1Id,p.nuoi2Id]){const x=pById(id);if(x&&isActive(x)&&x.dienThoai)return x.dienThoai}return hoPhone(p.maHo)};
// Vợ hoặc chồng đang cư trú cùng hộ: chủ hộ với vợ/chồng; người khác thì theo con chung đã ghi bố, mẹ. Không chắc thì để trống
function voChong(p){const M=nguoiO(p.maHo);let L=[];
  if(p.quanHe==="Chủ hộ")L=M.filter(x=>x.quanHe==="Vợ"||x.quanHe==="Chồng");else if(p.quanHe==="Vợ"||p.quanHe==="Chồng")L=M.filter(x=>x.quanHe==="Chủ hộ");
  else for(const c of cungHo(p.maHo)){const id=c.boId===p.id?c.meId:c.meId===p.id?c.boId:"",x=id&&M.find(y=>y.id===id);if(x&&!L.includes(x))L.push(x)}
  return L.length===1?L[0].hoTen:""}
const chuHoO=ho=>nguoiO(ho).find(p=>p.quanHe==="Chủ hộ")||{};
const demTuoi=(ho,a,b)=>nguoiO(ho).filter(p=>{const t=ageOf(p);return t!=null&&t>=a&&t<=b}).length||"";
const cX=(k,l)=>[k,l||COLX[k][0],COLX[k][1]];
const HCX=(k,l)=>[k,l||(HCOLS.find(c=>c[0]===k)||[])[1],h=>arr(hoInfo(h)[k]).join("; ")];
// Thông tin chọn thêm của từng người: [nhóm, [[khóa, tên cột, cách lấy]]]
const XUP=()=>[["Gia đình, liên hệ",[["bo","Họ tên bố",p=>(parentsOf(p).bo||{}).ten],["me","Họ tên mẹ",p=>(parentsOf(p).me||{}).ten],["sdtPH","Điện thoại phụ huynh",p=>fmtPhone(sdtPH(p))],["nuoi","Người nhận nuôi",p=>p.quanHe==="Con nuôi"?nuoiOf(p).join("; "):""],
   ["boNs","Ngày sinh bố",p=>(parentsOf(p).bo||{}).ns],["meNs","Ngày sinh mẹ",p=>(parentsOf(p).me||{}).ns],["vc","Vợ hoặc chồng",voChong],["dienThoai","Số điện thoại",p=>fmtPhone(p.dienThoai)],["sdtHo","Điện thoại chủ hộ",p=>fmtPhone(hoPhone(p.maHo))],
   ["soNguoiHo","Số người trong hộ",p=>nguoiO(p.maHo).length],cX("loaiHo")]],
  ["Nhân thân, cư trú",[["tenKhac","Tên gọi khác",p=>p.tenKhac],cX("danToc"),cX("tonGiao"),cX("soDinhDanh"),cX("dinhDanh2"),cX("tinhTrang"),cX("ngayDen"),cX("noiDen"),cX("ngayDi"),cX("noiDi"),cX("ngayMat"),cX("ghiChu")]],
  ["Học tập, việc làm",[cX("lop"),["diHoc","Tình trạng đi học",p=>p.diHoc],cX("hocVan"),cX("daoTao"),cX("ngheNghiep"),cX("noiLam"),cX("daoTaoNghe"),cX("lopNghe"),cX("nhuCau")]],
  ["Bảo hiểm y tế, chính sách",[cX("bhytCo"),["bhytMa","Mã số BHXH/BHYT",p=>p.bhytMa],cX("bhytDT"),cX("bhytHan"),["bhytNoi","Nơi KCB ban đầu",p=>p.bhytNoi],cX("ncc"),cX("btxh"),cX("ktMuc"),cX("namRaSoat"),cX("nguyenNhan"),cX("hoTro")]],
  ["Đảng, đoàn thể, quân sự",[cX("dang"),cX("ngayVaoDang"),cX("ngayChinhThuc"),["tuoiDang","Tuổi Đảng",p=>p.dangVien?yearsSince(p.ngayVaoDang):""],["soTheDang","Số thẻ đảng viên",p=>p.soTheDang],cX("chiBo"),cX("ngayHocNhanThuc"),cX("doanThe"),cX("chucVu"),cX("chucSac"),cX("nvqs")]],
  ["An ninh (thông tin nhạy cảm)",[cX("anTT"),cX("anTD"),["anXong","Ngày chấp hành xong",p=>p.anXong]]]];
// Thông tin chọn thêm của từng hộ (nhận mã hộ)
const XUH=()=>[["Chủ hộ, người trong hộ",[["sdtHo","Điện thoại chủ hộ",h=>fmtPhone(hoPhone(h))],["chuNs","Ngày sinh chủ hộ",h=>chuHoO(h).ngaySinh],["chuDD","Số định danh chủ hộ",h=>chuHoO(h).soDinhDanh],["chuDT","Dân tộc",h=>chuHoO(h).danToc],["chuNghe","Nghề nghiệp chủ hộ",h=>chuHoO(h).ngheNghiep],
   ["chuVC","Vợ hoặc chồng chủ hộ",h=>{const c=chuHoO(h);return c.id?voChong(c):""}],["soNguoi","Số người",h=>nguoiO(h).length],["thanhVien","Thành viên trong hộ",h=>nguoiO(h).filter(p=>p.quanHe!=="Chủ hộ").sort((a,b)=>(REL_ORDER[a.quanHe]??99)-(REL_ORDER[b.quanHe]??99)).map(p=>`${p.hoTen} (${p.quanHe.toLowerCase()})`).join("; ")],
   ["treEm","Số trẻ dưới 16 tuổi",h=>demTuoi(h,0,15)],["laoDong","Số người 15 – 59 tuổi",h=>demTuoi(h,15,59)],["caoTuoi","Số người từ 60 tuổi",h=>demTuoi(h,60,200)]]],
  ["Kinh tế, nhà ở",[HCX("phanLoai"),HCX("namRaSoat"),HCX("nguyenNhan"),HCX("thieuHut"),["ngLS","Hộ nghèo, cận nghèo theo năm",h=>ngHist(hoInfo(h))],HCX("loaiNha"),HCX("nuocSach"),HCX("nhaTieu"),HCX("coDien"),
   ["sxkd","Hộ SXKD giỏi",h=>(hoInfo(h).sxkd||[]).filter(x=>x.cap).map(x=>`${x.cap} (${x.giaiDoan||"?"})`).join("; ")],["hoTro","Được hỗ trợ",h=>(hoInfo(h).hoTro||[]).map(x=>[x.nam,x.chuongTrinh].filter(Boolean).join(" ")).join("; ")],HCX("gdvh"),HCX("ghiChu")]],
  ["Internet, di động",[HCX("internet"),HCX("songNet"),HCX("diDong"),HCX("songDD")]]];
// Gợi ý theo chuyên đề
const GYN={data:["dienThoai","sdtHo"],ho:["dienThoai","sdtHo"],nvqs:["bo","me","dienThoai","sdtHo","soDinhDanh","hocVan","ngheNghiep"],hoc:["bo","me","sdtPH","danToc","loaiHo"],hn:["bo","me","vc","sdtPH","danToc"],cccd:["dienThoai","sdtHo","dinhDanh2"],tho:["vc","sdtHo","btxh"],
  dang:["ngayVaoDang","ngayChinhThuc","soTheDang","chiBo","chucVu","dienThoai"],cs:["dienThoai","sdtHo","loaiHo","bhytCo"],bhyt:["dienThoai","sdtHo","loaiHo","bhytMa","bhytNoi"],an:["bo","me","vc","dienThoai","ngheNghiep"],
  ngheo:["loaiHo","dienThoai","ngheNghiep","bhytCo"],canngheo:["loaiHo","dienThoai","ngheNghiep","bhytCo"],thoatngheo:["loaiHo","dienThoai","ngheNghiep","bhytCo"],ld:["dienThoai","sdtHo","hocVan","daoTao"]};
const GYH={data:["sdtHo","thanhVien"],ho:["sdtHo","thanhVien"],cs:["sdtHo","chuDT","thanhVien","loaiNha"],sxkd:["sdtHo","chuDT","chuNghe"],net:["sdtHo","internet","songNet","diDong","songDD"],
  ngheo:["sdtHo","chuDT","nguyenNhan","thieuHut","laoDong","loaiNha"],canngheo:["sdtHo","chuDT","nguyenNhan","thieuHut","laoDong","loaiNha"],thoatngheo:["sdtHo","chuDT","laoDong","loaiNha","hoTro"]};
// Danh sách phần lớn là người dưới 18 tuổi thì luôn gợi ý bố, mẹ, điện thoại phụ huynh
const laTre=L=>L.length>0&&L.filter(p=>{const a=ageOf(p);return a!=null&&a<18}).length*2>=L.length;
function goiYNguoi(g,t,L){let K=GYN[g]||[];
  if(g==="cutru")K=/mất|chết/i.test(t)?["ngayMat","vc","sdtHo"]:/tạm trú|đến/i.test(t)?["ngayDen","noiDen","dienThoai"]:/chuyển đi/i.test(t)?["ngayDi","noiDi","dienThoai"]:/tạm vắng/i.test(t)?["noiLam","dienThoai","sdtHo"]:["danToc"];
  if(laTre(L))K=["bo","me","sdtPH",...K.filter(k=>k!=="dienThoai"&&k!=="sdtHo"&&k!=="vc")];
  return [...(laTre(L)&&L.some(p=>p.quanHe==="Con nuôi")?["nuoi"]:[]),...new Set(K)]}

// Hộp chọn. o: {khoa: tên để nhớ lựa chọn, ten: tên danh sách, dem: số dòng, in: đang in, co: các cột luôn có, nhom: nhóm thông tin, goiY: khóa gợi ý,
//   coSo(k): thông tin có số liệu không, mau(K): {heads, rows} vài dòng đầu, ghi: lời giải thích}. Trả về danh sách khóa đã chọn theo thứ tự danh mục, hoặc null nếu hủy
function chonXuat(o){return new Promise(res=>{
  const seen=new Set(o.co),G=o.nhom.map(([t,C])=>[t,C.filter(([,l])=>!seen.has(l)&&seen.add(l))]).filter(([,C])=>C.length),ALL=G.flatMap(([,C])=>C),K=new Set(ALL.map(c=>c[0]));
  const so=nhoHo(()=>Object.fromEntries(ALL.map(([k])=>[k,o.coSo?o.coSo(k):true]))),gy=o.goiY.filter(k=>K.has(k)),gyS=o.goiY.filter(k=>K.has(k)&&so[k]).slice(0,o.in?Math.max(0,12-o.co.length):99),kh=o.khoa+(o.in?"|in":"");   // in ra giấy thì chỉ tích sẵn vừa khổ giấy
  const nho_=xuDoc()[kh],chon=new Set(Array.isArray(nho_)?nho_.filter(k=>K.has(k)):gyS),tren=ALL.filter(([k])=>gy.includes(k)||chon.has(k)),xep=()=>ALL.map(c=>c[0]).filter(k=>chon.has(k));
  const o1=([k,l])=>`<label class="msi${so[k]?"":" tr"}"><input type="checkbox" data-xu="${esc(k)}" ${chon.has(k)?"checked":""}><span class="tick"></span><span class="mtx">${esc(l)}${so[k]?"":` <span class="muted small">(chưa có số liệu)</span>`}</span></label>`;
  const conLai=G.map(([t,C])=>[t,C.filter(c=>!tren.includes(c))]).filter(([,C])=>C.length),W=document.createElement("div");W.className="dlgwrap";
  W.innerHTML=`<div class="dlg xu" role="dialog" aria-modal="true" aria-label="Chọn thông tin cần ${o.in?"in":"xuất"}"><div class="xub"><h3>Chọn thông tin cần ${o.in?"in":"xuất"}</h3><p class="small muted">${esc(o.ten)}${o.dem!=null?` · ${o.dem} dòng`:""}</p>
    ${o.ghi?`<p class="small">${esc(o.ghi)}</p>`:`<p class="small xuco"><b>Luôn có:</b> ${o.co.filter(x=>x!=="TT").map(esc).join(", ")}</p>`}
    ${tren.length?`<div class="xut">Thông tin liên quan</div><div class="xug">${tren.map(o1).join("")}</div>`:""}
    ${conLai.length?`<details class="xuk"${tren.length?"":" open"}><summary>Thêm thông tin khác (${conLai.reduce((n,[,C])=>n+C.length,0)})</summary>${conLai.map(([t,C])=>`<div class="xut">${esc(t)}</div><div class="xug">${C.map(o1).join("")}</div>`).join("")}</details>`:""}
    ${o.mau?`<div class="xut">Xem trước</div><div class="tw xum"></div>`:""}<p class="small xun" hidden></p></div>
    <div class="acts"><button type="button" class="btn" data-x="bo">Bỏ hết</button><button type="button" class="btn" data-x="gy">Theo gợi ý</button><span class="grow"></span><button type="button" class="btn" data-x="huy">Hủy</button><button type="button" class="btn primary" data-x="ok"></button></div></div>`;
  const q=s=>W.querySelector(s),ve=()=>{const k=xep(),n=o.co.length+k.length;q('[data-x="ok"] .bl')?q('[data-x="ok"] .bl').textContent=nut(n):q('[data-x="ok"]').textContent=nut(n);
    if(o.mau){const M=nhoHo(()=>o.mau(k));q(".xum").innerHTML=`<table><thead><tr>${M.heads.map(h=>`<th>${esc(h)}</th>`).join("")}</tr></thead><tbody>${M.rows.map(r=>`<tr>${r.map(v=>`<td>${esc(v??"")}</td>`).join("")}</tr>`).join("")}</tbody></table>`}
    const nh=q(".xun");nh.hidden=!(o.in&&n>12);nh.textContent=`Đang chọn ${n} cột: in ra giấy A4 chữ sẽ chật. Nên để từ 12 cột trở xuống.`};
  const nut=n=>o.nut||(o.in?`In (${n} cột)`:`Xuất Excel (${n} cột)`),dat=L=>{chon.clear();L.forEach(k=>chon.add(k));W.querySelectorAll("[data-xu]").forEach(c=>c.checked=chon.has(c.dataset.xu));ve()};
  const xong=v=>{W.remove();document.removeEventListener("keydown",esc_,true);if(v){const A=xuDoc();A[kh]=v;try{localStorage.setItem(XU_K,JSON.stringify(A))}catch(_){}}res(v)};
  const esc_=e=>{if(e.key==="Escape"){e.stopPropagation();xong(null)}};
  W.addEventListener("change",e=>{const c=e.target;if(!c.dataset.xu)return;c.checked?chon.add(c.dataset.xu):chon.delete(c.dataset.xu);ve()});
  W.addEventListener("click",e=>{e.stopPropagation();if(e.target===W){xong(null);return}const b=e.target.closest("[data-x]");if(!b)return;const x=b.dataset.x;x==="bo"?dat([]):x==="gy"?dat(gyS):xong(x==="ok"?xep():null)});
  ve();document.body.appendChild(W);document.addEventListener("keydown",esc_,true);q('[data-x="ok"]').focus()})}
const cotCua=(N,K)=>{const M=new Map(N.flatMap(([,C])=>C).map(c=>[c[0],c]));return K.map(k=>M.get(k))};
const gt=v=>v==null?"":typeof v==="number"?v:Array.isArray(v)?v.join("; "):String(v);

// Danh sách người: L = [{a, p}] (a: cảnh báo của chuyên đề). o: {khoa, ten (để hiện), tieuDe, tep, goiY, co: [[tên cột, (p, a, i) => giá trị]], nhom (nhóm cột riêng thêm vào), opt}
async function xuatNguoi(L,o){const N=[...(o.nhom||[]),...XUP()],pr=!!(o.opt&&o.opt.print),dem=(x,i,C)=>[...o.co.map(c=>gt(c[1](x.p,x.a,i))),...C.map(c=>gt(c[2](x.p)))];
  const M=new Map(N.flatMap(([,C])=>C).map(c=>[c[0],c[2]]));
  const K=await chonXuat({khoa:o.khoa,ten:o.ten,dem:L.length,in:pr,co:o.co.map(c=>c[0]),nhom:N,goiY:o.goiY,coSo:k=>L.some(x=>{const v=M.get(k)(x.p);return v!=null&&v!==""&&!(Array.isArray(v)&&!v.length)}),
    mau:K=>{const C=cotCua(N,K);return{heads:[...o.co,...C.map(c=>[c[1]])].map(c=>c[0]),rows:L.slice(0,3).map((x,i)=>dem(x,i,C))}}});
  if(!K)return;const C=cotCua(N,K);
  await exportRows(o.tieuDe,[...o.co.map(c=>c[0]),...C.map(c=>c[1])],nhoHo(()=>L.map((x,i)=>dem(x,i,C))),o.tep,L.map(x=>x.p.quanHe==="Chủ hộ"),o.opt)}
// Danh sách hộ: L = [{ho, a}]
async function xuatHo(L,o){const N=XUH(),pr=!!(o.opt&&o.opt.print),M=new Map(N.flatMap(([,C])=>C).map(c=>[c[0],c[2]])),dem=(x,i,C)=>[...o.co.map(c=>gt(c[1](x.ho,x.a,i))),...C.map(c=>gt(c[2](x.ho)))];
  const K=await chonXuat({khoa:o.khoa,ten:o.ten,dem:L.length,in:pr,co:o.co.map(c=>c[0]),nhom:N,goiY:o.goiY,coSo:k=>L.some(x=>{const v=M.get(k)(x.ho);return v!=null&&v!==""}),
    mau:K=>{const C=cotCua(N,K);return{heads:[...o.co.map(c=>c[0]),...C.map(c=>c[1])],rows:L.slice(0,3).map((x,i)=>dem(x,i,C))}}});
  if(!K)return;const C=cotCua(N,K);
  await exportRows(o.tieuDe,[...o.co.map(c=>c[0]),...C.map(c=>c[1])],nhoHo(()=>L.map((x,i)=>dem(x,i,C))),o.tep,null,o.opt)}
// Cột luôn có của mọi danh sách người
const CONG=qh=>[["TT",(p,a,i)=>i+1],["Họ và tên",p=>fullName(p)],["Ngày sinh",p=>p.ngaySinh],["Tuổi",p=>ageOf(p)??""],["Giới tính",p=>p.gioiTinh],["Mã hộ",p=>p.maHo],[qh||"Quan hệ với chủ hộ",p=>p.quanHe],["Chủ hộ",p=>hoName(p.maHo)]];
const khoaMuc=(g,t)=>g+"|"+norm(t).replace(/\d+/g,"").replace(/\s+/g," ").trim();
