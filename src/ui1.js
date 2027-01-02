/* ---------- Điều hướng ---------- */
let route="home";
const NK={q:"",tu:"",den:"",F:null,sort:"maHo",dir:1,page:0};
let NK0=null;
const HO={q:"",sel:null};
const PAGE=50;
const ICON={
 hd:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M12 6.5C10 5 7 4.5 3.5 5v13.5c3.5-.5 6.5 0 8.5 1.5 2-1.5 5-2 8.5-1.5V5C17 4.5 14 5 12 6.5z"/><path d="M12 6.5V20"/></svg>',
 lh:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M4.5 14v-2a7.5 7.5 0 0 1 15 0v2"/><rect x="3" y="13" width="4" height="6" rx="1.5"/><rect x="17" y="13" width="4" height="6" rx="1.5"/><path d="M19 19c0 1.6-2 2.5-5 2.5"/></svg>',
 tien:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M4 7.5V18a1.5 1.5 0 0 0 1.5 1.5h13A1.5 1.5 0 0 0 20 18V9a1.5 1.5 0 0 0-1.5-1.5H4zm0 0A2 2 0 0 1 6 4.5h11v3"/><path d="M20 11.5h-4a2 2 0 0 0 0 4h4"/></svg>',
 home:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><rect x="3" y="3" width="7" height="9" rx="1.5"/><rect x="14" y="3" width="7" height="5" rx="1.5"/><rect x="14" y="12" width="7" height="9" rx="1.5"/><rect x="3" y="16" width="7" height="5" rx="1.5"/></svg>',
 ho:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M3 11l9-7 9 7v9a1 1 0 0 1-1 1h-5v-6H9v6H4a1 1 0 0 1-1-1z"/></svg>',
 nk:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><circle cx="9" cy="8" r="3.5"/><path d="M2.5 20c.8-3.6 3.4-5.5 6.5-5.5s5.7 1.9 6.5 5.5"/><circle cx="17" cy="9" r="2.5"/><path d="M16.5 14.5c2.6.2 4.4 1.9 5 4.5"/></svg>',
 data:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M9 11l2 2 4-4"/><rect x="4" y="3" width="16" height="18" rx="2"/></svg>',
 hoerr:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M3 11l9-7 9 7v9H3z"/><path d="M12 11v4M12 17.5v.2"/></svg>',
 nvqs:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M12 3l7 3v5c0 4.5-3 8.5-7 10-4-1.5-7-5.5-7-10V6z"/><path d="M12 8l1.2 2.5 2.8.4-2 2 .5 2.8L12 14.4l-2.5 1.3.5-2.8-2-2 2.8-.4z"/></svg>',
 hoc:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M2 9l10-5 10 5-10 5z"/><path d="M6 11v5c2 2 10 2 12 0v-5"/></svg>',
 hn:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><circle cx="9" cy="14" r="5"/><circle cx="15" cy="14" r="5"/><path d="M10 3h4l-2 3z"/></svg>',
 cccd:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><rect x="3" y="5" width="18" height="14" rx="2"/><circle cx="9" cy="11" r="2"/><path d="M6 16c.5-1.5 1.6-2 3-2s2.5.5 3 2M14 10h4M14 13h3"/></svg>',
 tho:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M12 21s-7-4.5-7-10a4 4 0 0 1 7-2.6A4 4 0 0 1 19 11c0 5.5-7 10-7 10z"/></svg>',
 cutru:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M4 7h13l-3-3M20 17H7l3 3"/></svg>',
 dang:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M5 21V4M5 4h12l-2.5 4L17 12H5"/></svg>',
 sxkd:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><circle cx="12" cy="9" r="5"/><path d="M8.5 13.5L7 21l5-3 5 3-1.5-7.5"/></svg>',
 cs:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M3 12h4l3 3h4a2 2 0 0 0 0-4h-3"/><path d="M7 12V9a3 3 0 0 1 3-3h2M14 15l5-3a1.8 1.8 0 0 1 2 2.8L15 20H8l-5-3"/></svg>',
 bhyt:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><rect x="3" y="5" width="18" height="14" rx="2"/><path d="M12 9v6M9 12h6"/></svg>',
 ld:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><rect x="3" y="7" width="18" height="13" rx="2"/><path d="M9 7V5a2 2 0 0 1 2-2h2a2 2 0 0 1 2 2v2M3 13h18"/></svg>',
 an:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M12 3l7 3v5c0 4.5-3 8.5-7 10-4-1.5-7-5.5-7-10V6z"/><path d="M9.5 12.5l2 2 3.5-4"/></svg>',
 ngheo:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M3 11l9-7 9 7"/><path d="M5 10v10h14V10"/><path d="M10 20v-5h4v5"/><path d="M15 6.5V4h2v4"/></svg>',
 canngheo:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M3 11l9-7 9 7"/><path d="M5 10v10h14V10"/><path d="M9 15h6"/><path d="M12 12v6"/></svg>',
 net:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M2 8.5a15 15 0 0 1 20 0M5 12a10 10 0 0 1 14 0M8.5 15.5a5 5 0 0 1 7 0"/><circle cx="12" cy="19" r="1.2" fill="currentColor"/></svg>',
 thoat:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M3 11l9-7 9 7"/><path d="M5 10v10h14V10"/><path d="M9 15l2 2 4-4"/></svg>',
 nhac:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M6 8a6 6 0 0 1 12 0c0 7 3 8 3 8H3s3-1 3-8"/><path d="M10 20a2 2 0 0 0 4 0"/></svg>',
 io:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M12 3v12M7 10l5 5 5-5"/><path d="M4 17v3h16v-3"/></svg>',
 clock:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/></svg>',
 set:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><circle cx="12" cy="12" r="3"/><path d="M12 2v3M12 19v3M2 12h3M19 12h3M4.9 4.9 7 7M17 17l2.1 2.1M4.9 19.1 7 17M17 7l2.1-2.1"/></svg>'
};
// Tên gọi của hộ kể cả khi không còn ai cư trú: "Tên chủ hộ (đã mất)", "Tên chủ hộ (đã chuyển đi)"
function hoName(ho){const h=headOf(ho),mem=cungHo(ho);if(h!=="—"||!mem.length||mem.some(isActive))return h;
  if(hoDi(mem)){const p=anyHead(mem)||mem.find(isDi);return p.hoTen+" (đã chuyển đi)"}const p=hetNg(mem);return `${p.hoTen} (${isMat(p)?"đã mất":"lưu trữ"})`}
function headOf(ho){const h=cungHo(ho).find(p=>p.quanHe==="Chủ hộ"&&isActive(p));return h?h.hoTen:"—"}
const lastSx=ho=>{const L=(hoInfo(ho).sxkd||[]).filter(x=>x.cap).sort((a,b)=>gdStart(b.giaiDoan)-gdStart(a.giaiDoan)||CAPSX.indexOf(b.cap)-CAPSX.indexOf(a.cap));return L[0]};
const SECT={
 data:{nav:"Rà soát dữ liệu",title:"Rà soát dữ liệu nhập sai, thiếu",icon:"data",col:["Chi tiết",a=>a.d,"wrap"]},
 ho:{nav:"Kiểm tra hộ",title:"Kiểm tra chủ hộ, quan hệ trong hộ",icon:"hoerr",col:["Chi tiết",a=>a.d,"wrap"]},
 nvqs:{nav:"Nghĩa vụ quân sự",title:"Theo dõi nghĩa vụ quân sự",icon:"nvqs",col:["Tình trạng NVQS",(a,p)=>p.nvqs||"—"]},
 hoc:{nav:"Học tập, tuyển sinh",title:"Học tập, phổ cập và tuyển sinh",icon:"hoc",col:["Lớp, đi học",(a,p)=>{const s=schoolText(p);return [s,p.diHoc&&p.diHoc!==s?p.diHoc:""].filter(Boolean).join(" · ")||"—"}]},
 hn:{nav:"Hôn nhân, tảo hôn",title:"Theo dõi tảo hôn",icon:"hn",col:["Chi tiết",(a,p)=>a.d||headOf(p.maHo),"wrap"]},
 cccd:{nav:"Căn cước",title:"Mốc làm, đổi thẻ căn cước",icon:"cccd",col:["Số định danh",(a,p)=>p.soDinhDanh||"Chưa nhập"]},
 tho:{nav:"Mừng thọ",title:"Người cao tuổi đến tuổi mừng thọ",icon:"tho",col:["Chủ hộ",(a,p)=>headOf(p.maHo)]},
 cutru:{nav:"Biến động cư trú",title:"Biến động cư trú",icon:"cutru",col:["Ghi chú",(a,p)=>[p.ngayMat?"mất ngày "+p.ngayMat:"",p.ghiChu].filter(Boolean).join(" · "),"wrap"]},
 dang:{nav:"Đảng viên",title:"Đảng viên và đối tượng phát triển đảng",icon:"dang",col:["Đảng tịch",(a,p)=>p.dangVien?[p.ttDang,p.ngayVaoDang?"vào Đảng "+p.ngayVaoDang:"",dangInfo(p)?dangInfo(p).tuoi+" năm tuổi Đảng":""].filter(Boolean).join(" · "):(p.quanChung?["Quần chúng ưu tú",p.ngayHocNhanThuc?"học nhận thức "+p.ngayHocNhanThuc:"",p.doanTheGT?"do "+p.doanTheGT+" giới thiệu":""].filter(Boolean).join(" · "):""),"wrap"]},
 sxkd:{nav:"Hộ SXKD giỏi",title:"Hộ sản xuất, kinh doanh giỏi",icon:"sxkd"},
 cs:{nav:"Chính sách xã hội",title:"Đối tượng chính sách, bảo trợ xã hội",icon:"cs",col:["Diện chính sách",(a,p)=>[p.ncc,arr(p.btxh).join(", "),p.ktDang?"KT "+p.ktDang.toLowerCase()+(p.ktMuc?" ("+p.ktMuc.toLowerCase()+")":""):"",arr(p.chucSac).join(", ")].filter(Boolean).join(" · ")||"—","wrap"]},
 bhyt:{nav:"Bảo hiểm y tế",title:"Bảo hiểm y tế",icon:"bhyt",col:["Thẻ BHYT",(a,p)=>p.bhytCo==="Có"?[p.bhytDT,p.bhytHan?"hạn "+p.bhytHan:""].filter(Boolean).join(" · "):(p.bhytCo||"Chưa nhập"),"wrap"]},
 an:{nav:"An ninh, trật tự",title:"Người có tiền án, tiền sự và đối tượng quản lý tại cộng đồng",icon:"an",col:["Thông tin an ninh",(a,p)=>[p.anTD,p.anHP,p.anQD,p.anXong?"chấp hành xong "+p.anXong:""].filter(Boolean).join(" · ")||"—","wrap"]},
 ngheo:{nav:"Hộ nghèo",title:"Hộ nghèo",icon:"ngheo",col:["Thuộc hộ",(a,p)=>`${headOf(p.maHo)} (${hoInfo(p.maHo).phanLoai||""})`,"wrap"]},
 canngheo:{nav:"Hộ cận nghèo",title:"Hộ cận nghèo",icon:"canngheo",col:["Thuộc hộ",(a,p)=>`${headOf(p.maHo)} (${hoInfo(p.maHo).phanLoai||""})`,"wrap"]},
 thoatngheo:{nav:"Hộ mới thoát nghèo",title:"Hộ mới thoát nghèo",icon:"thoat",col:["Thuộc hộ",(a,p)=>headOf(p.maHo),"wrap"]},
 net:{nav:"Internet, mạng di động",title:"Internet, mạng di động của các hộ",icon:"net"},
 ld:{nav:"Lao động, việc làm",title:"Lao động, việc làm và đào tạo nghề",icon:"ld",col:["Việc làm, nghề",(a,p)=>[p.ngheNghiep,p.noiLam,(p.lopNghe||[]).length?(p.lopNghe.length+" lớp nghề"):"",p.nhuCau?"muốn học: "+p.nhuCau:""].filter(Boolean).join(" · ")||"—","wrap"]}
};
const byId=()=>Object.fromEntries(P.map(p=>[p.id,p]));
let ALERTS=[];

function go(r){route=r;document.body.classList.remove("nav-open");NK.page=0;render();document.getElementById("main").scrollTo(0,0)}
// Thanh menu: mỗi nhóm một màu, biểu tượng trong ô màu, nhóm thu gọn được
// 4.7: thanh menu mẫu B – tối giản, một màu nhấn; 5 nhóm; gộp Hộ nghèo/cận nghèo/mới thoát nghèo và Rà soát dữ liệu/Kiểm tra hộ (chọn bằng thẻ trên trang)
// 4.8: menu còn 11 mục; các trang cùng loại gộp thành một mục, chọn trang con bằng thẻ ở đầu trang
const MG={viec:["data","ho","nvqs","hoc","hn","cccd","tho"],cs:["ngheo","canngheo","thoatngheo","cs","bhyt"],ld:["ld","sxkd","net"]};const MSUB={};
const mgOf=g=>Object.keys(MG).find(k=>MG[k].includes(g));
function renderSide(){
  const cnt={};for(const a of ALERTS){const c=cnt[a.grp]||(cnt[a.grp]={red:0,amber:0,blue:0});c[a.lv]++}
  for(const g of ["ngheo","canngheo"]){const L=grpAlerts(g);if(L.length){const c=cnt[g]={red:0,amber:0,blue:0};for(const x of L)c[x.lv]++}}
  const sum=ks=>{const t={red:0,amber:0,blue:0};for(const k of ks){const c=cnt[k];if(c){t.red+=c.red;t.amber+=c.amber;t.blue+=c.blue}}return t};
  const badgeOf=(c,cls)=>{cls=cls||"cnt";if(!c)return"";if(c.red)return`<span class="${cls} red" title="${c.red} vi phạm, ${c.amber} cần kiểm tra">${c.red+c.amber}</span>`;if(c.amber)return`<span class="${cls} amber" title="${c.amber} cần kiểm tra">${c.amber}</span>`;return c.blue?`<span class="${cls}" title="${c.blue} nhắc việc">${c.blue}</span>`:""};
  const g=route.startsWith("g:")?route.slice(2):"";
  const mg=mgOf(g),M=(k,t,ic)=>["g:"+(MSUB[k]||MG[k][0]),t,ic,sum(MG[k]),mg===k];
  const SB=[["Quản lý",[["home","Tổng quan","home",null,route==="home"],["ho","Hộ gia đình","ho",null,route==="ho"],["nk","Nhân khẩu","nk",null,route==="nk"],["g:cutru","Biến động cư trú","cutru",cnt.cutru,g==="cutru"],["tc","Thu, chi của thôn","tien",{red:0,amber:tcCanNhac().length,blue:0},route==="tc"]]],
    ["Theo dõi",[M("viec","Việc cần làm","nhac"),M("cs","Nghèo, chính sách","ngheo"),M("ld","Lao động, đời sống","ld"),["g:dang",SECT.dang.nav,"dang",cnt.dang,g==="dang"],["g:an",SECT.an.nav,"an",cnt.an,g==="an"]]],
    ["Hệ thống",[["io","Nhập, xuất dữ liệu","io",null,route==="io"],["set","Cài đặt","set",null,route==="set"||route==="log"],["hd","Hướng dẫn sử dụng","hd",null,route==="hd"],["lh","Liên hệ hỗ trợ","lh",null,route==="lh"]]]];
  const L=LIC();
  document.getElementById("side").innerHTML=`<div class="sbh"><div class="lg">${ICON.ho}</div><div style="min-width:0"><div class="t">Sổ tay cán bộ thôn</div><div class="s">${S.thon?"Thôn "+esc(S.thon):"Chưa đặt tên thôn"} · ${esc(XA())}</div></div></div>
  <nav class="sbn" aria-label="Menu chính">${SB.map(([l,its])=>`<div class="sbg">${l}</div>${its.map(([r,t,ic,c,on])=>`<button class="sbi" data-act="go" data-r="${r}" ${on?'aria-current="page"':""}>${ICON[ic]}<span class="x">${t}</span>${badgeOf(c,"sbc")}</button>`).join("")}`).join("")}</nav>
  <div class="sbf"><button class="sbl ${L.state}" data-act="go" data-r="set" title="${esc(L.text)}"><span class="dot"></span><span>${esc(L.text)}</span></button>
   ${XL.state==="on"?`<div class="ok">Excel tự cập nhật${XL.last?" "+XL.last.split(" ")[0]:""}</div>`:XL.state==="perm"?`<button class="xlbtn" data-act="xlresume">Bật lại tự cập nhật Excel</button>`:""}</div>`;
  // Thanh điều hướng dưới đáy (chỉ hiện trên điện thoại)
  const vr="g:"+(MSUB.viec||MG.viec[0]),cur=r=>r===route||(r===vr&&mg==="viec");
  let bn=document.getElementById("bnav");if(!bn){bn=document.createElement("nav");bn.id="bnav";bn.className="bnav";bn.setAttribute("aria-label","Điều hướng nhanh");document.body.appendChild(bn)}
  const bi=(r,l,ic,c)=>`<button data-act="go" data-r="${r}" ${cur(r)?'aria-current="page"':""}>${ICON[ic]}<span>${l}</span>${badgeOf(c)}</button>`;
  bn.innerHTML=bi("home","Tổng quan","home")+bi("ho","Hộ","ho")+bi("nk","Nhân khẩu","nk")+bi(vr,"Việc cần làm","nhac",sum(MG.viec))+`<button data-act="menu" aria-label="Mở menu">${ICB.menu}<span>Menu</span></button>`;
}
// Thẻ chọn trang con của mục gộp
function subBar(G,g,extra){return `<div class="nvbar"><div class="nvtabs" role="tablist">${G.map(k=>{const L=grpAlerts(k),r=L.filter(a=>a.lv==="red").length,am=L.filter(a=>a.lv==="amber").length,b=L.filter(a=>a.lv==="blue").length,n=r?r+am:am||b;return `<button type="button" data-act="go" data-r="g:${k}" role="tab" aria-selected="${k===g}">${esc(SECT[k].nav)}${n?`<span class="cnt ${r?"red":am?"amber":""}">${n}</span>`:""}</button>`}).join("")}</div>${extra||""}</div>`}
const setBar=()=>`<div class="nvbar"><div class="nvtabs" role="tablist">${[["set","Cài đặt chung"],["log","Nhật ký chỉnh sửa"]].map(([k,l])=>`<button type="button" data-act="go" data-r="${k}" role="tab" aria-selected="${route===k}">${l}</button>`).join("")}</div></div>`;
// Trang nhật ký chỉnh sửa (toàn bộ, mới nhất trước)
// Bảng dài: dựng trước một số dòng, cuộn gần hết mới dựng tiếp, để máy yếu không phải vẽ hàng nghìn dòng một lúc
const DAI={};
function dongDai(k,L,f,n){n=n||80;DAI[k]={L,f,i:n};return L.slice(0,n).map(f).join("")+(L.length>n?`<tr class="them" data-dai="${k}"><td colspan="30">Đang mở thêm…</td></tr>`:"")}
function daiThem(r){const D=DAI[r.dataset.dai];if(!D||!r.isConnected)return;const a=D.i;D.i+=150;r.insertAdjacentHTML("beforebegin",nhoHo(()=>D.L.slice(a,D.i).map((x,j)=>D.f(x,a+j)).join("")));
  if(D.i>=D.L.length){r.remove();return}daiMat.unobserve(r);daiMat.observe(r)}
const daiMat=new IntersectionObserver(E=>{for(const e of E)if(e.isIntersecting)daiThem(e.target)},{rootMargin:"500px 0px",scrollMargin:"500px 0px"});
function daiNhin(){daiMat.disconnect();document.querySelectorAll("[data-dai]").forEach(r=>daiMat.observe(r))}
function vLog(){const L=LOG.slice().reverse();
  return setBar()+`<div class="card"><h3>Nhật ký chỉnh sửa <span class="muted small" style="font-weight:400">(${LOG.length} lượt)</span></h3><p class="small muted">Mọi lần thêm, sửa, chuyển đi, tách hộ, nhập Excel, in… đều được ghi lại. Toàn bộ nhật ký nằm ở sheet “Nhật ký” khi tải toàn bộ sổ ra Excel.</p>
   ${L.length?`<div class="tw" style="max-height:calc(100vh - 250px)"><table class="logt"><thead><tr><th>Thời gian</th><th>Thao tác</th><th>Hộ</th><th>Người</th><th>Nội dung</th></tr></thead><tbody>${dongDai("log",L,x=>`<tr><td class="nw">${esc(x.t)}</td><td>${esc(x.a)}</td><td>${esc(x.ho)}</td><td>${esc(x.ten)}</td><td class="small">${esc(x.ct)}</td></tr>`)}</tbody></table></div>`:`<p class="small">Chưa có thay đổi nào.</p>`}</div>`}

/* ---------- Biểu tượng cho nút: gắn tự động theo chức năng (data-act), một chỗ duy nhất ---------- */
const IC=(d,f)=>`<svg class="bi" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${d}</svg>`;
const ICB={minus:IC('<path d="M5 12h14"/>'),lock:IC('<rect x="5" y="11" width="14" height="9" rx="2"/><path d="M8 11V8a4 4 0 0 1 8 0v3"/>'),cam:IC('<path d="M4 8h3l1.6-2.5h6.8L17 8h3a1 1 0 0 1 1 1v9a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1V9a1 1 0 0 1 1-1z"/><circle cx="12" cy="13" r="3.4"/>'),user:IC('<circle cx="12" cy="8" r="4"/><path d="M4.5 20.5c.9-4 3.9-6 7.5-6s6.6 2 7.5 6"/>'),add:IC('<path d="M12 5v14M5 12h14"/>'),quick:IC('<path d="M9 6h11M9 12h11M9 18h11"/><path d="M4 6h.01M4 12h.01M4 18h.01"/>'),edit:IC('<path d="M4 20h4L19 9l-4-4L4 16z"/><path d="M13.5 6.5l4 4"/>'),
 print:IC('<path d="M7 9V3h10v6"/><rect x="3" y="9" width="18" height="8" rx="2"/><path d="M7 14h10v7H7z"/>'),xl:IC('<path d="M12 4v11M7 10l5 5 5-5M5 20h14"/>'),upload:IC('<path d="M12 20V9M7 14l5-5 5 5M5 4h14"/>'),
 file:IC('<path d="M14 3H6a1 1 0 0 0-1 1v16a1 1 0 0 0 1 1h12a1 1 0 0 0 1-1V8z"/><path d="M14 3v5h5"/>'),tach:IC('<path d="M6 3v5c0 3 2 4 6 5"/><path d="M18 3v5c0 3-2 4-6 5v8"/>'),chuyen:IC('<path d="M4 12h15M13 6l6 6-6 6"/>'),
 check:IC('<path d="M5 12.5l4.5 4.5L19 7.5"/>'),x:IC('<path d="M6 6l12 12M18 6L6 18"/>'),trash:IC('<path d="M4 7h16M10 11v6M14 11v6M6 7l1 13h10l1-13M9 7V4h6v3"/>'),
 box:IC('<rect x="3" y="4" width="18" height="5" rx="1"/><path d="M5 9v10a1 1 0 0 0 1 1h12a1 1 0 0 0 1-1V9M10 13h4"/>'),out:IC('<path d="M15 4h4v16h-4M10 8l-4 4 4 4M6 12h10"/>'),
 spark:IC('<path d="M12 3l1.8 4.7L18.5 9.5l-4.7 1.8L12 16l-1.8-4.7L5.5 9.5l4.7-1.8z"/><path d="M19 15l.7 1.8L21.5 17.5l-1.8.7L19 20l-.7-1.8-1.8-.7 1.8-.7z"/>'),key:IC('<circle cx="8" cy="15" r="4"/><path d="M11 12l9-9M16 7l3 3"/>'),
 unlink:IC('<path d="M9 15l-2 2a3 3 0 0 1-4-4l2-2M15 9l2-2a3 3 0 0 1 4 4l-2 2M8 4v2M4 8h2M16 20v-2M20 16h-2"/>'),folder:IC('<path d="M3 7a2 2 0 0 1 2-2h4l2 2h8a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/>'),
 save:IC('<path d="M5 3h11l4 4v13a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V4a1 1 0 0 1 1-1z"/><path d="M8 3v5h7M8 21v-7h8v7"/>'),pause:IC('<path d="M9 5v14M15 5v14"/>'),play:IC('<path d="M7 5l12 7-12 7z"/>'),
 wand:IC('<path d="M4 20L16 8M14 4v2M19 9h2M18 5l-1 1M10 4l.5 1.5"/>'),reset:IC('<path d="M4 4v6h6"/><path d="M4.5 13a8 8 0 1 0 2-7.2L4 10"/>'),filter:IC('<path d="M4 5h16l-6 7v6l-4 2v-8z"/>'),
 sliders:IC('<path d="M4 7h10M18 7h2M4 17h4M12 17h8"/><circle cx="16" cy="7" r="2"/><circle cx="10" cy="17" r="2"/>'),bookmark:IC('<path d="M6 3h12v18l-6-4-6 4z"/>'),
 left:IC('<path d="M15 6l-6 6 6 6"/>'),right:IC('<path d="M9 6l6 6-6 6"/>'),copy:IC('<rect x="8" y="8" width="12" height="12" rx="2"/><path d="M16 8V5a1 1 0 0 0-1-1H5a1 1 0 0 0-1 1v10a1 1 0 0 0 1 1h3"/>'),
 listc:IC('<path d="M10 6h10M10 12h10M10 18h10"/><path d="M3.5 6l1.5 1.5L7.5 5M3.5 12l1.5 1.5L7.5 11M3.5 18l1.5 1.5L7.5 17"/>'),card:IC('<rect x="3" y="5" width="18" height="14" rx="2"/><path d="M3 10h18M7 15h4"/>'),
 cols:IC('<rect x="3" y="4" width="18" height="16" rx="2"/><path d="M9 4v16M15 4v16"/>'),menu:IC('<path d="M4 6h16M4 12h16M4 18h16"/>'),arrowR:IC('<path d="M5 12h14M13 6l6 6-6 6"/>')};
const ACT_IC={newho:"add",quicknew:"quick",addmem:"add",quickho:"quick",edho:"edit",exnk:"xl",exsect:"xl",prnk:"print",prsect:"print",prall:"print",hoprint:"print",hoxl:"xl",export:"xl",template:"file",
 demo:"spark",demodel:"trash",wipe:"trash",pback:"left",pedit:"edit",pcancel:"x",save:"check",saveho:"check",ngysave:"check",mvsave:"check",qsave:"check",savecfg:"check",savethon:"check",bhytghsave:"check",close:"x",del:"trash",
 tachho:"tach",hotach:"tach",chuyenkhau:"chuyen",hochuyen:"chuyen",setdi:"out",hodi:"out",archive:"box",ngyear:"listc",bhytgh:"card",ngcopy:"copy",licgo:"key",licnew:"key",licnewcancel:"x",licdel:"unlink",
 xlpick:"folder",xlnow:"save",xlstop:"pause",xlresume:"play",normcode:"wand",resetcfg:"reset",colreset:"reset",sxquick:"add",nkclear:"x",qfsave:"bookmark",ftoggle:"filter",advtoggle:"sliders",
 lnadd:"add",ngadd:"add",sxadd:"add",htadd:"add",qadd:"add",advadd:"add",lndel:"trash",ngdel:"trash",sxdel:"trash",htdel:"trash",advdel:"trash",msclr:"x",msclose:"check",go:"arrowR",anhxoay:"reset",anhxoa:"trash",anhxuat:"xl",anhdon:"trash"};
const TXT_IC={"Ghi thu":"add","Ghi chi":"minus","Lập khoản đóng góp":"add","Lập khoản":"check","Thêm quỹ":"add","Sửa quỹ":"edit","Sửa khoản":"edit","In sổ quỹ":"print","In danh sách":"print","In bảng công khai":"print","In sổ quỹ chi tiết":"print","In phiếu":"print","In phiếu thu":"print","Excel":"xl","Tải Excel":"xl","Khóa sổ":"lock","Mở khóa sổ":"lock","Xóa":"trash","Xóa khoản":"trash","Đã nộp":"check","Nộp nốt":"check","Thêm vào khoản":"add","Hủy":"x","Lưu":"check","Đóng":"x","Tiếp tục":"arrowR","Xong":"check","Thêm":"add","Lưu cả hộ":"check","Kích hoạt":"key","In":"print","Chọn file Excel":"upload","Nhập từ Excel":"upload","Chọn ảnh":"cam","Đổi ảnh":"cam","Thêm ảnh":"cam","Đổi ảnh chủ hộ":"cam","Thêm ảnh chủ hộ":"cam","Xoay":"reset","Khôi phục ảnh":"upload"};
function decoBtn(b){if(b.dataset.ic||b.querySelector("svg"))return;b.dataset.ic="1";const a=b.dataset.act,t=b.textContent.trim();
  let k=a==="pg"?(+b.dataset.d<0?"left":"right"):a==="msopen"?(b.dataset.k==="_qf"?"bookmark":"cols"):ACT_IC[a];if(a==="go"&&!/Excel/.test(t))k=b.closest(".robanner")?"":"arrowR";if(/Excel/.test(t)&&a==="go")k="upload";if(TXT_IC[t]&&(!k||b.dataset.i!=null||b.tagName==="LABEL"))k=TXT_IC[t];
  if(!k||!ICB[k])return;const only=[...b.childNodes].every(n=>n.nodeType===3||(n.nodeType===1&&n.tagName==="INPUT"));
  if(only){for(const n of [...b.childNodes])if(n.nodeType===3&&n.textContent.trim()){const sp=document.createElement("span");sp.className="bl";sp.textContent=n.textContent.trim();n.replaceWith(sp)}}
  b.insertAdjacentHTML("afterbegin",ICB[k]);b.classList.add("hasic");if(!b.title&&t)b.title=t}
function decoAll(root){(root||document).querySelectorAll(".btn").forEach(decoBtn)}
function decoWatch(){decoAll();try{new MutationObserver(ms=>{for(const m of ms)for(const n of m.addedNodes)if(n.nodeType===1){if(n.classList&&n.classList.contains("btn"))decoBtn(n);if(n.querySelectorAll)decoAll(n)}}).observe(document.body,{childList:true,subtree:true})}catch(_){}}
/* ---------- Chủ đề sáng, tối (ghi nhớ trên máy, mặc định theo hệ điều hành) ---------- */
const THEME_K="snk-theme";
const SUN='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><circle cx="12" cy="12" r="4.2"/><path d="M12 2.5v2.2M12 19.3v2.2M4.6 4.6l1.6 1.6M17.8 17.8l1.6 1.6M2.5 12h2.2M19.3 12h2.2M4.6 19.4l1.6-1.6M17.8 6.2l1.6-1.6"/></svg>';
const MOON='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20.5 14.2A8.5 8.5 0 0 1 9.8 3.5a8.5 8.5 0 1 0 10.7 10.7z"/></svg>';
function curTheme(){const t=document.documentElement.dataset.theme;if(t==="dark"||t==="light")return t;try{return matchMedia("(prefers-color-scheme: dark)").matches?"dark":"light"}catch(_){return "light"}}
function themeBtn(){const b=document.getElementById("themeBtn");if(!b)return;const d=curTheme()==="dark";b.innerHTML=d?SUN:MOON;b.title=d?"Chuyển sang giao diện sáng":"Chuyển sang giao diện tối";b.setAttribute("aria-label",b.title)}
function toggleTheme(){const n=curTheme()==="dark"?"light":"dark";document.documentElement.dataset.theme=n;try{localStorage.setItem(THEME_K,n)}catch(_){}themeBtn()}
// Vẽ trang chỉ đọc sổ nên dùng chung danh sách từng hộ đã nhớ sẵn
function render(){nhoHo(veTrang)}
function veTrang(){
  themeBtn(); noteSeen(); refreshPL(); ALERTS=computeAlerts(); renderSide();
  let title="Tổng quan",html="",acts=route==="home"||route==="ho"||route==="nk"?`<button class="btn primary" data-act="newho">Thêm hộ mới</button>`:"";
  const sub=`${S.thon?"Thôn "+S.thon+", x":"X"}ã ${XA()}, tỉnh ${TINH()} · số liệu đến ngày ${todayStr}`;
  if(route==="home")html=vHome();
  else if(route==="ho"){title="Hộ gia đình";html=vHo();acts=`<button class="btn" data-act="quicknew">Nhập nhanh hộ mới</button> `+acts}
  else if(route==="nk"){title="Nhân khẩu";html=vNK();acts=`<button class="btn" data-act="prnk" title="In danh sách nhân khẩu đang lọc">In danh sách</button><button class="btn" data-act="exnk" title="Xuất danh sách nhân khẩu đang lọc ra Excel">Xuất Excel</button>`+acts}
  else if(route==="tc"){title="Thu, chi của thôn";html=vTC();acts=tcActs()}
  else if(route==="io"){title="Nhập, xuất dữ liệu";html=vData()}
  else if(route==="set"){title="Cài đặt";html=vSet()}
  else if(route==="hd"){title="Hướng dẫn sử dụng";html=vHD()}
  else if(route==="lh"){title="Liên hệ hỗ trợ";html=vLH()}
  else if(route==="log"){title="Nhật ký chỉnh sửa";html=vLog()}
  else if(route.startsWith("g:")){const g=route.slice(2);title=SECT[g].title;html=vGroup(g)}
  document.getElementById("ptitle").textContent=title;document.getElementById("psub").textContent=sub;
  document.getElementById("tactions").innerHTML=acts;
  const Lc=LIC();document.getElementById("view").innerHTML=(Lc.edit?"":`<div class="robanner">${esc(Lc.text)}. Vẫn xem, tra cứu, xuất Excel được; muốn thêm, sửa dữ liệu vào <a href="#" data-act="go" data-r="set">Cài đặt → Kích hoạt bản quyền</a>.</div>`)+html;
  if(route==="ho")fitActs();
  bindInputs();daiNhin();
}
// Gõ tìm kiếm: máy lọc nhanh thì hiện ngay theo từng phím; lần trước lọc lâu quá 30 phần nghìn giây thì chờ ngừng gõ một chút rồi mới lọc
const GO1={},GOT={};
function go1(k,fn){clearTimeout(GO1[k]);const f=()=>{const t=performance.now();fn();GOT[k]=performance.now()-t};if((GOT[k]||0)<30)f();else GO1[k]=setTimeout(f,120)}
function bindInputs(){
  const q=document.getElementById("nkq");if(q)q.addEventListener("input",e=>{NK.q=e.target.value;NK.page=0;go1("nk",nkRefresh)});
  for(const [id,k] of [["nkTu","tu"],["nkDen","den"]]){const el=document.getElementById(id);if(el)el.addEventListener("input",e=>{NK[k]=e.target.value.trim();NK.page=0;go1("nk",nkRefresh)})}
  const h=document.getElementById("hoq");if(h)h.addEventListener("input",e=>{HO.q=e.target.value;go1("ho",()=>{const u=document.getElementById("holistul");if(u)u.innerHTML=hoItems()})});
}

/* ---------- Chỉ số chuyên đề ---------- */
function stats(){
  const act=P.filter(isActive), hos=[...new Set(act.map(p=>p.maHo))];
  const dv=act.filter(p=>p.dangVien);
  const pl=k=>hos.filter(h=>hoInfo(h).phanLoai===k).length;
  const D0=new Date(CY,TODAY.getMonth(),TODAY.getDate()),bhOk=act.filter(p=>p.bhytCo==="Có"&&(!toDate(p.bhytHan)||toDate(p.bhytHan)>=D0)).length;
  const lf=act.filter(p=>{const a=ageOf(p);return a>=15&&p.ngheNghiep&&!NGOAI_LD.includes(p.ngheNghiep)});
  const trained=lf.filter(p=>(p.daoTao&&p.daoTao!=="Chưa qua đào tạo")||daNghe(p));
  const yMax=CUR_GD;
  const sx=c=>Object.values(HH).filter(h=>(h.sxkd||[]).some(x=>x.giaiDoan===CUR_GD&&x.cap===c)).length;
  return {act,hos,dv,pl,bhOk,lf,trained,yMax,sx,pct:(a,b)=>b?(a/b*100).toFixed(1).replace(".",",")+"%":"—"};
}
