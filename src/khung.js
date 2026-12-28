/* KHUNG: lưu trữ, chuyển trang, hộp hỏi, hoàn lại, ô nhập liệu */
const VKEY="so-thon-v5";let V={};           // sổ việc thôn: để riêng, không lẫn với dữ liệu nhân khẩu bản 4.x
let LOADFAIL="",UNDO=null,VIEC_=null;
function moSo(){if(window.snkDesktop&&window.snkDesktop.info().loadFailed)LOADFAIL="Tệp dữ liệu bị lỗi";try{const r=localStorage.getItem(LKEY);if(r){const o=JSON.parse(r);S={...S,...(o.S||{})};HH=o.HH||{};P=Array.isArray(o.P)?resolveParents(o.P.map(migrate)):[];LOG=Array.isArray(o.LOG)?o.LOG:[];for(const k in HH)migrateHH(HH[k]);migrateHoPhone()}
    const v=localStorage.getItem(VKEY);if(v)V=JSON.parse(v)||{};refreshPL()}
  catch(e){console.error(e);LOADFAIL=String(e&&e.message||e)}}
function luuSo(){VIEC_=null;if(LOADFAIL)return false;try{localStorage.setItem(LKEY,JSON.stringify({S,P:P.map(compact),HH,LOG}));localStorage.setItem(VKEY,JSON.stringify(V));return true}
  catch(e){console.error(e);ask("Chưa lưu được","<p>Bộ nhớ đã đầy nên thay đổi vừa rồi <b>chưa được lưu</b>. Hãy vào Cài đặt, bấm <b>Sao lưu tất cả</b> rồi liên hệ tác giả.</p>",[{t:"Đã hiểu",v:0}]);return false}}
const persistSettings=()=>luuSo();
const chup=()=>JSON.stringify({P,HH,V,ng:S.ngNam||""});
/* Mọi thay đổi đi qua đây: kiểm tra quyền sửa, giữ bản trước để hoàn lại, ghi nhật ký, lưu */
function ghi(act,ho,ten,ct,fn){if(!guardEdit())return false;const snap=chup();fn();refreshPL();UNDO={snap,act,img:null};logAct(act,ho,ten,typeof ct==="function"?ct():ct);luuSo();return true}
async function hoanLai(){if(!UNDO)return;const u=UNDO;UNDO=null;const o=JSON.parse(u.snap);P=o.P;HH=o.HH;V=o.V;S.ngNam=o.ng;
  for(const [id,k,v] of u.img||[])try{await imgPut(id,k,v)}catch(e){console.error(e)}
  refreshPL();logAct("Hoàn lại","","",u.act);luuSo();document.querySelector(".bao")?.remove();ST=ST.filter(s=>!["wz","sua","xong"].includes(s.p)&&!(s.p==="tick"&&!(V[s.k]||[]).some(x=>x.id===s.id))&&!(s.p==="ng"&&!P.some(p=>p.id===s.id))&&!(s.p==="ho1"&&!P.some(p=>p.maHo===s.ho)));if(!ST.length)ST=[{p:"home"}];draw();toast("Đã hoàn lại như trước")}

/* ----- Hình ----- */
const HI={
 nha:'<path class="n" d="M4 11h16v10H4z"/><path d="M12 2 1.5 11.2l1.6 1.9L12 5.3l8.9 7.8 1.6-1.9zM10 14h4v7h-4z"/>',
 nguoi:'<path class="n" d="M3 22c0-5.5 4-9 9-9s9 3.500 9 9z"/><circle cx="12" cy="7" r="5"/>',
 nhom:'<path class="n" d="M12 20c0-4 2.500-7 6-7s6 3 6 7zM0 20c0-4 2.500-7 6-7s6 3 6 7z"/><circle cx="6" cy="8.500" r="3.500"/><circle cx="18" cy="8.500" r="3.500"/><path d="M5.500 23c0-4.500 2.700-7.500 6.500-7.500s6.500 3 6.500 7.500z"/><circle cx="12" cy="11" r="3.600"/>',
 doi:'<path class="n" d="M2 4h15v17H2z"/><path d="M5 8h9v2H5zM5 12h6v2H5zM20.500 6.500l2.500 2.500-9 9-3.500 1 1-3.500z"/>',
 viec:'<path class="n" d="M4 3h16v19H4z"/><path d="M8 1h8v4H8zM7.200 12.200l1.300-1.300 2.500 2.500 5-5 1.300 1.300-6.300 6.400z"/>',
 ds:'<path class="n" d="M3 2h18v20H3z"/><path d="M6 6h2.500v2.500H6zM10.500 6H18v2.500h-7.500zM6 11h2.500v2.500H6zM10.500 11H18v2.500h-7.500zM6 16h2.500v2.500H6zM10.500 16H18v2.500h-7.500z"/>',
 so:'<path class="n" d="M2 20h20v2H2z"/><path d="M3 12h4.500v7H3zM9.700 4h4.600v15H9.700zM16.500 9H21v10h-4.500z"/>',
 sach:'<path class="n" d="M2 4c4-1 7-.5 10 2 3-2.500 6-3 10-2v15c-4-1-7-.5-10 2-3-2.500-6-3-10-2z"/><path d="M11 6h2v15h-2zM4.500 8.500h4v1.800h-4zM15.500 8.500h4v1.800h-4zM4.500 12.500h4v1.800h-4zM15.500 12.500h4v1.800h-4z"/>',
 cai:'<path class="n" d="M12 1l2 3.500 4-.8.800 4L22 12l-3.200 4.300-.8 4-4-.800L12 23l-2-3.500-4 .8-.800-4L2 12l3.200-4.300.8-4 4 .800z"/><circle cx="12" cy="12" r="4.200"/>',
 tim:'<circle class="n" cx="10" cy="10" r="7"/><path d="M10 1a9 9 0 1 0 5.300 16.200l5.300 5.300 2-2-5.300-5.300A9 9 0 0 0 10 1zm0 2.700a6.300 6.300 0 1 1 0 12.600 6.300 6.300 0 0 1 0-12.600z"/>',
 sinh:'<path class="n" d="M5 13h14l-2 8H7z"/><circle cx="12" cy="7.500" r="5.500"/><path d="M4 14.500c3 2.500 13 2.500 16 0l-1 4c-3 1.500-11 1.500-14 0z"/>',
 mat:'<path class="n" d="M5 20h14v3H5z"/><path d="M11 7h2v13h-2zM12 0c2.500 2.500 2.500 4.500 0 6-2.500-1.500-2.500-3.500 0-6zM8 10h8v10H8z"/>',
 den:'<path class="n" d="M11 11h11v11H11z"/><path d="M16.500 3 8.500 10l1.400 1.600 6.600-5.800 6 5.300 1.300-1.600zM0 14.500h6v-3l5 4.500-5 4.500v-3H0z"/>',
 di:'<path class="n" d="M1 11h11v11H1z"/><path d="M7 3 0 9.500l1.300 1.600L7 5.800l5.800 5.300 1.300-1.600zM13 14.500h6v-3l5 4.500-5 4.500v-3h-6z"/>',
 vang:'<path class="n" d="M4 8h16v13H4z"/><path d="M8 3h8v5h-2.200V5.200h-3.600V8H8zM4 12h16v2.200H4zM10.500 11h3v5h-3z"/>',
 ve:'<path class="n" d="M6 10h15v12H6z"/><path d="M13.500 1 4 9.500l1.500 1.700 8-7 8 7L23 9.500zM11 21v-3H8l4.500-5 4.500 5h-3v3z"/>',
 cuoi:'<path class="n" d="M12 22 2.500 12.500a5.800 5.800 0 0 1 9.500-6 5.800 5.800 0 0 1 9.500 6z"/><path d="M12 17 6.500 11.500a3 3 0 0 1 5.500-2.200 3 3 0 0 1 5.500 2.200z"/>',
 tach:'<path class="n" d="M1 12h9v9H1zM14 12h9v9h-9z"/><path d="M5.500 7 0 11.800l1 1.300 4.500-3.800L10 13l1-1.200zM18.500 7 13 11.800l1 1.300 4.500-3.800L23 13l1-1.200zM11 1h2v9h-2z"/>',
 chu:'<path class="n" d="M4 22c0-5 3.500-8 8-8s8 3 8 8z"/><circle cx="12" cy="9.500" r="4.500"/><path d="M5 1l3.500 2.500L12 0l3.500 3.500L19 1l-1 5H6z"/>',
 them:'<path class="n" d="M1 22c0-5 3.500-8 8-8s8 3 8 8z"/><circle cx="9" cy="8" r="4.500"/><path d="M18 3h2.500v3.500H24V9h-3.500v3.500H18V9h-3.500V6.500H18z"/>',
 the:'<path class="n" d="M1 4h22v16H1z"/><circle cx="7.500" cy="10" r="2.600"/><path d="M3.500 17c0-2.500 1.700-4 4-4s4 1.500 4 4zM13.500 8h7v1.800h-7zM13.500 11.500h7v1.800h-7zM13.500 15h4.500v1.800h-4.500z"/>',
 yte:'<path class="n" d="M12 1.500l9 3v7c0 5.500-3.800 9.300-9 11-5.200-1.700-9-5.500-9-11v-7z"/><path d="M10.300 6.500h3.400v3.300H17v3.400h-3.300v3.300h-3.400v-3.300H7V9.800h3.300z"/>',
 hoc:'<path class="n" d="M5 11h14v6c-3 3-11 3-14 0z"/><path d="M12 3 0 9l12 6 9-4.500V17h2V9z"/>',
 tay:'<path class="n" d="M1 14h5l5 2h5c2 0 2 3 0 3h-5 5l6-3c1.500 0 2 1.500 1 2.500L15 23l-9-2H1z"/><path d="M12.500 13 7.500 8a3.200 3.200 0 0 1 5-4 3.200 3.200 0 0 1 5 4z"/>',
 hop:'<path class="n" d="M2 14h20v4H2z"/><circle cx="6" cy="6" r="2.800"/><circle cx="12" cy="5" r="2.800"/><circle cx="18" cy="6" r="2.800"/><path d="M2.500 13c0-2 1.500-3.500 3.500-3.500S9.500 11 9.500 13zM8.500 13c0-2.500 1.500-4 3.500-4s3.500 1.500 3.500 4zM14.500 13c0-2 1.500-3.500 3.500-3.500s3.500 1.500 3.500 3.500zM5 18h2v4H5zM17 18h2v4h-2z"/>',
 co:'<path class="n" d="M6 3h16l-3 5.500L22 14H6z"/><path d="M3 1h3v22H3zM13 5l.9 2.300 2.400.1-1.900 1.500.7 2.400L13 9.900l-2.100 1.400.7-2.400-1.900-1.500 2.400-.1z"/>',
 sao:'<circle class="n" cx="12" cy="12" r="11"/><path d="M12 4l2.200 5.400 5.800.4-4.500 3.700 1.500 5.700-5-3.100-5 3.100 1.500-5.700L4 9.800l5.800-.4z"/>',
 khoa:'<path class="n" d="M3 10h18v12H3z"/><path d="M6.500 10V7a5.500 5.500 0 0 1 11 0v3h-2.600V7a2.900 2.900 0 0 0-5.800 0v3zM12 13a2 2 0 0 1 1 3.700V19h-2v-2.300A2 2 0 0 1 12 13z"/>',
 trau:'<path class="n" d="M6 9h12l-1.500 9c-.5 3-2 4-4.500 4s-4-1-4.500-4z"/><path d="M6 10C2 10 .5 6 2 2c1 3 3 4.500 6 4.500h8C19 6.500 21 5 22 2c1.500 4 0 8-4 8zM8.500 11.500h2V14h-2zM13.500 11.500h2V14h-2zM9 17h6v3H9z"/>',
 song:'<path class="n" d="M7 1h10v22H7z"/><path d="M9 4h6v13H9zM11 19h2v2h-2zM3 7l1.700 1C3.500 10.500 3.500 13 4.700 15.500L3 16.500C1.300 13.500 1.300 10 3 7zM21 7l-1.700 1c1.200 2.500 1.200 5 0 7.500l1.700 1c1.700-3 1.700-6.500 0-9.500z"/>',
 qua:'<path class="n" d="M3 11h18v11H3z"/><path d="M2 6h20v5H2zM10.500 6h3v16h-3zM12 6C8 6 6 4.500 7 2.500S11 2 12 6c1-4 4-5.500 5-3.500S16 6 12 6z"/>',
 but:'<path class="n" d="M2 20h20v2H2z"/><path d="M17 1l5 5L9 19l-6 1 1-6z"/>',
 tien:'<path class="n" d="M1 5h22v14H1z"/><circle cx="12" cy="12" r="4"/><path d="M3 7h3v2H3zM18 15h3v2h-3z"/>',
 loa:'<path class="n" d="M3 8h7v8H3z"/><path d="M10 8l9-6v20l-9-6zM5 16h3l1.500 6h-3zM21 9c2 1.500 2 4.500 0 6z"/>',
 kim:'<path class="n" d="M6 9l9 9-3 3-9-9z"/><path d="M15 2l7 7-1.500 1.500-2-2-3 3-3-3 3-3-2-2zM8 7l9 9-1.500 1.500-9-9zM1 23l4-5 1 1z"/>',
 baodong:'<path class="n" d="M12 2 23 22H1z"/><path d="M10.700 9h2.600v7h-2.600zM10.700 17.500h2.600V20h-2.600z"/>',
 in:'<path class="n" d="M2 8h20v10H2z"/><path d="M6 2h12v5H6zM6 13h12v9H6z"/>',
 excel:'<path class="n" d="M4 1h12l5 5v17H4z"/><path d="M7 10h10v9H7zm2 2v1.500h2.200V12zm4 0v1.500h2V12zm-4 3.500V17h2.200v-1.500zm4 0V17h2v-1.500z" fill-rule="evenodd"/>',
 cat:'<path class="n" d="M2 3h16l4 4v14H2z"/><path d="M6 3h9v6H6zM6 13h12v8H6z"/>',
 trai:'<path d="M14.500 3.500 6 12l8.500 8.500 2.500-2.500-6-6 6-6z"/>',
 xong:'<path d="M9.500 19 2 11.500 4.700 8.800l4.800 4.800L19.300 3.800 22 6.500z"/>'
};
const hinh=(k,c)=>`<svg class="hi ${c||""}" viewBox="0 0 24 24" aria-hidden="true">${HI[k]||HI.ds}</svg>`;

/* ----- Chuyển trang ----- */
let ST=[{p:"home"}];const PG={},LAM={};const cur=()=>ST[ST.length-1];
async function roi(){const s=cur();if(!s.d||!s.dirty)return true;return !!(await ask("Bỏ những gì vừa ghi?","<p>Bạn chưa bấm Lưu. Nếu rời đi bây giờ, những gì vừa ghi sẽ mất.</p>",[{t:"Ở lại ghi tiếp",v:0,cls:"primary"},{t:"Bỏ, không lưu",v:1,cls:"nguy"}]))}
async function nav(p,a){cur().sc=scrollY;ST.push({p,...a});draw(1)}
async function lui(){if(ST.length<2||!(await roi()))return;ST.pop();draw();scrollTo(0,cur().sc||0)}
async function veDau(){if(!(await roi()))return;ST=[{p:"home"}];draw(1)}
function xongViec(msg,nut,phu){const goc=ST.filter(s=>!["wz","sua","xong"].includes(s.p));ST=goc.length?goc:[{p:"home"}];ST.push({p:"xong",msg,nut:nut||[],phu});draw(1)}
function draw(top){const s=cur(),g=PG[s.p],b=document.getElementById("app");
  if(!S.thon&&s.p!=="khai"&&!LOADFAIL){ST=[{p:"khai",d:{thon:"",xa:S.xa||"",tinh:S.tinh||""}}];return draw(top)}
  if(top){const t=document.querySelector(".bao");if(t&&(["wz","sua","ngheo"].includes(s.p)||Date.now()-t._l>1200))t.remove()}
  const than=g.v(s);document.documentElement.dataset.chu=S.coChu||"vua";
  b.innerHTML=(s.p==="home"||s.p==="khai"?"":`<header class="tren"><div class="tr1"><button class="nut" data-a="lui">${hinh("trai")}Quay lại</button><h1>${esc(typeof g.t==="function"?g.t(s):g.t)}</h1><button class="nut" data-a="veDau">${hinh("nha")}Trang đầu</button></div></header>`)+`<main class="p-${s.p}">${than}</main>`;
  if(top)scrollTo(0,0);if(g.sau)g.sau(s);const f=b.querySelector("[autofocus]");if(f&&top)f.focus({preventScroll:true})}

/* ----- Hộp hỏi, báo ----- */
function ask(title,msg,btns){return new Promise(res=>{const L=document.createElement("div");L.className="hop";L.innerHTML=`<div class="hopin" role="dialog" aria-modal="true" aria-label="${esc(title)}"><h2>${esc(title)}</h2><div>${msg}</div><div class="hnut">${btns.map((b,i)=>`<button class="nut ${b.cls||""}" data-i="${i}">${esc(b.t)}</button>`).join("")}</div></div>`;
  const cu=document.activeElement,het=v=>{L.remove();if(cu&&cu.isConnected)cu.focus();res(v)};
  L.addEventListener("click",e=>{e.stopPropagation();const b=e.target.closest("[data-i]");if(b)het(btns[+b.dataset.i].v)});
  L.addEventListener("keydown",e=>{if(e.key==="Escape"){e.stopPropagation();het(btns[0].v)}
    if(e.key==="Tab"){const N=[...L.querySelectorAll("button")],i=N.indexOf(document.activeElement);e.preventDefault();N[(i+(e.shiftKey?-1:1)+N.length)%N.length].focus()}});
  document.body.appendChild(L);(L.querySelector(".primary")||L.querySelector("button")).focus()})}
let tt;function toast(m,undo){document.querySelector(".bao")?.remove();const t=document.createElement("div");t.className="bao";t.setAttribute("role","status");t._l=Date.now();t.innerHTML=`<span>${esc(m)}</span>${undo&&UNDO?'<button class="nut" data-a="hoanLai">Hoàn lại</button>':""}`;document.body.appendChild(t);clearTimeout(tt);tt=setTimeout(()=>t.remove(),undo?15000:5000)}
const LIEN_HE="<p>Liên hệ tác giả Giàng Văn Tịch, ĐT, Zalo: <b>0866 047 286</b> để nhận mã kích hoạt. Nhớ gửi đúng tên thôn, tên xã.</p>",LIC_CONTACT=LIEN_HE;
function guardEdit(){if(LOADFAIL){ask("Không mở được dữ liệu","<p>Tệp dữ liệu bị lỗi nên ứng dụng không cho ghi, để tránh mất sổ cũ. Hãy về Trang đầu để lấy lại sổ từ bản sao lưu.</p>",[{t:"Đã hiểu",v:0}]);return false}const L=LIC();if(L.edit)return true;ask("Đang ở chế độ chỉ xem",`<p>${esc(L.text)}.</p><p>Bạn vẫn xem, in và lưu ra Excel được. Muốn ghi tiếp, vào <b>Cài đặt</b> nhập mã kích hoạt.</p>${LIEN_HE}`,[{t:"Đã hiểu",v:0}]);return false}
function guardNewHo(n){if(!guardEdit())return false;if(!hoLimited()||hoCount()+(n||1)<=TRIAL_HO)return true;ask("Đã đủ số hộ dùng thử",`<p>Khi chưa có mã kích hoạt, sổ ghi được nhiều nhất <b>${TRIAL_HO} hộ</b>.</p>${LIEN_HE}`,[{t:"Đã hiểu",v:0}]);return false}

/* ----- Ô nhập liệu ----- */
const lay=(d,k)=>k.split(".").reduce((o,x)=>o==null?o:o[x],d);
function dat(d,k,v){const a=k.split("."),z=a.pop();let o=d;for(const x of a)o=o[x]??(o[x]={});o[z]=v}
const khac=(v,o)=>v&&(v==="Khác"||!o.includes(v));
const nutChon=(k,v,l,on,a)=>`<button type="button" class="ch ${on?"on":""}" data-a="${a||"chon"}" data-k="${k}" data-v="${esc(v)}" aria-pressed="${!!on}">${on?hinh("xong"):""}<span>${l}</span></button>`;
function o_(k,f,d,af){const v=lay(d,k),A=af?" autofocus":"",id="i-"+k.replace(/\W/g,"-"),T=(x,ex)=>`<input id="${id}" type="text" data-k="${k}" value="${esc(x??"")}" placeholder="${esc(f.vd||"")}" autocomplete="off"${A} ${ex||""}>`;
  switch(f.t){
  case"chu":return T(v);
  case"dai":return `<textarea id="${id}" data-k="${k}" rows="${f.rows||4}"${A}>${esc(v??"")}</textarea>`;
  case"so":return T(v,`inputmode="numeric" class="ngan" data-so="1"`);
  case"tien":return T(v?(+String(v).replace(/\D/g,"")).toLocaleString("de-DE"):"",`inputmode="numeric" data-tien="1"`);
  case"sdt":case"cc":return T(v,`inputmode="numeric" maxlength="16"`);
  case"ngay":{const s=String(v||"").replace("!","").split("/"),p=s.length===3?s:s.length===2?["",...s]:["","",s[0]||""];return `<div class="ngay" id="${id}">${[["Ngày",2],["Tháng",2],["Năm",4]].map(([l,n],i)=>`<label><span>${l}</span><input type="text" inputmode="numeric" maxlength="${n}" data-dk="${k}" data-i="${i}" value="${esc(p[i])}"${i===0?A:""} aria-label="${l}"></label>`).join("")}${f.nay?`<button type="button" class="nut" data-a="homNay" data-k="${k}">Hôm nay</button>`:""}</div>`}
  case"co":return `<div class="chs">${nutChon(k,"1",f.c?f.c[0]:"Có",v===true,"chonCo")}${nutChon(k,"0",f.c?f.c[1]:"Không",v===false,"chonCo")}</div>`;
  case"mot":{const kh=khac(v,f.o);return `<div class="chs">${f.o.map(x=>nutChon(k,x,esc(x),x===v||x==="Khác"&&kh)).join("")}</div>${kh&&f.o.includes("Khác")?`<input type="text" class="khac" data-khac="${k}" value="${v==="Khác"?"":esc(v)}" placeholder="Ghi rõ là gì" aria-label="Ghi rõ">`:""}`}
  case"nhieu":{const L=arr(v),ng=L.filter(x=>x==="Khác"||!f.o.includes(x)),co=f.o.filter(x=>x!=="Khác");return `<div class="chs">${co.map(x=>nutChon(k,x,esc(x),L.includes(x),"chonN")).join("")}${f.kk?"":nutChon(k,"Khác","Khác",ng.length,"chonN")}</div>${ng.length&&!f.kk?`<input type="text" class="khac" data-khacn="${k}" value="${esc(ng.filter(x=>x!=="Khác").join("; "))}" placeholder="Ghi rõ là gì" aria-label="Ghi rõ">`:""}`}
  case"lop":{const x=v===""||v==null?"":String(v),cu=x!==""&&d.namHocGhi?Math.min(12,+x+SY-+d.namHocGhi):"";const gi=gradeInfo({...d,lopThucTe:"",namHocGhi:""});return `<div class="chs">${nutChon(k,"","Theo tuổi"+(gi&&gi.label?` (${gi.label})`:""),x==="","chonLop")}${Array.from({length:12},(_,i)=>nutChon(k,i+1,"Lớp "+(i+1),x!==""&&+cu===i+1,"chonLop")).join("")}</div>`}
  case"chon":return `<select id="${id}" data-k="${k}"><option value="">— Chọn —</option>${[...new Set([...f.o,...(v?[v]:[])])].map(x=>`<option ${x===v?"selected":""}>${esc(x)}</option>`).join("")}</select>`;
  case"o":return `<label class="tich"><input type="checkbox" data-k="${k}" ${v?"checked":""}><span>${esc(f.q)}</span></label>`;
  case"ds":return `<div class="dsd">${(v||[]).map((x,i)=>`<div class="dong">${Object.entries(f.f).map(([c,g])=>g.t==="o"?`<div class="od">${o_(`${k}.${i}.${c}`,g,d)}</div>`:`<div class="od"><label for="i-${k}-${i}-${c}">${g.q}</label>${o_(`${k}.${i}.${c}`,g,d)}</div>`).join("")}<button type="button" class="nut nho" data-a="boDong" data-k="${k}" data-i="${i}">Bỏ dòng này</button></div>`).join("")}<button type="button" class="nut" data-a="themDong" data-k="${k}">+ ${esc(f.them)}</button></div>`;
  case"cha":{const g=f.k==="bo"?"Nam":"Nữ",M=P.filter(x=>x.maHo===d.maHo&&x.id!==d.id&&x.gioiTinh===g&&!isArch(x)&&!((ageOf(x)??99)<13));if(v&&v.startsWith("id:")&&!M.some(x=>"id:"+x.id===v)){const x=P.find(x=>"id:"+x.id===v);if(x)M.push(x)}
    return `<div class="chs">${M.map(x=>nutChon(k,"id:"+x.id,`${esc(fullName(x))} <small>${esc(x.ngaySinh?"sinh "+x.ngaySinh:"")}</small>`,v==="id:"+x.id)).join("")}${nutChon(k,"ten:","Người khác",v&&v.startsWith("ten:"),"chonTen")}${nutChon(k,"kr","Không rõ",v==="kr")}</div>${v&&v.startsWith("ten:")?`<input type="text" class="khac" data-ten="${k}" value="${esc(v.slice(4))}" placeholder="Gõ họ tên" aria-label="Họ tên">`:""}`}
  case"nuoi":{const L=v||[],M=P.filter(x=>x.maHo===d.maHo&&x.id!==d.id&&!isArch(x)&&(ageOf(x)??0)>=18),t=L.find(x=>x.startsWith("ten:"));return `<div class="chs">${M.map(x=>nutChon(k,"id:"+x.id,esc(fullName(x)),L.includes("id:"+x.id),"chonNuoi")).join("")}${nutChon(k,"ten:","Người khác",t!=null,"chonNuoi")}</div>${t!=null?`<input type="text" class="khac" data-nuoi="${k}" value="${esc(t.slice(4))}" placeholder="Gõ họ tên" aria-label="Họ tên">`:""}`}
  case"anh":return `<div class="anhs">${[["av","Ảnh người"],["t","Căn cước mặt trước"],["s","Căn cước mặt sau"]].map(([a,l])=>{const x=d._img[a];return `<div class="anho"><b>${l}</b><div class="khung ${a}">${x?`<button type="button" data-a="xemAnh" data-v="${a}"><img src="${x}" alt="${l}"></button>`:"<span>Chưa có ảnh</span>"}</div><div class="anhn"><label class="nut">${x?"Đổi ảnh":"Chọn ảnh"}<input type="file" accept="image/*" data-anh="${a}"></label>${x?`<button type="button" class="nut" data-a="xoayAnh" data-v="${a}">Xoay</button><button type="button" class="nut" data-a="boAnh" data-v="${a}">Bỏ</button>`:""}</div></div>`}).join("")}</div>`;
  }return""}
// Câu chưa cần hỏi vẫn nằm sẵn trong trang nhưng ẩn: hiện ra ngay khi gõ, không phải vẽ lại nên không mất cú bấm
const oHoi=(k,f,d,af,an)=>{const e=(cur().er||{})[k];return `<div ${an?"hidden":""} class="hoi q-${f.t}${f.g?" gon":""} ${e?"sai":""}" data-hoi="${k}"><label class="cau" for="i-${k.replace(/\W/g,"-")}">${esc(f.q)}${f.r?' <em>bắt buộc</em>':""}</label>${f.h?`<p class="nho2">${esc(f.h)}</p>`:""}${o_(k,f,d,af)}${e?`<p class="loi" role="alert">${esc(e)}</p>`:""}</div>`};
/* Kiểm tra, sửa cho đúng dạng. Trả về {mã: câu báo lỗi} */
function kiemTra(L,d){const er={};for(const [k,f] of L){let v=lay(d,k);if(typeof v==="string"&&f.t!=="ngay"){v=v.trim();if(f.t==="chu")v=v.replace(/\s+/g," ");dat(d,k,v)}
  const rong=v==null||v===""||Array.isArray(v)&&!v.length;if(rong){if(f.r)er[k]="Chỗ này cần phải ghi.";continue}
  if(f.t==="ngay"){const o=v[0]==="!"?null:parseNS(v);if(!o)er[k]="Ngày này chưa đúng. Hãy xem lại ngày, tháng, năm.";else if(!o.full&&!f.n)er[k]="Cần ghi đủ ngày, tháng, năm.";else if(f.qk&&(o.full?toDate(v)>TODAY:o.y>CY))er[k]="Ngày này chưa tới. Hãy xem lại.";else if(o.y<1900)er[k]="Năm này quá xa. Hãy xem lại.";else dat(d,k,fmtNS(o))}
  if(f.t==="sdt"){const n=normPhone(v);if(n)dat(d,k,n);else er[k]="Số điện thoại cần có 10 số, bắt đầu bằng số 0."}
  if(f.t==="cc"){const n=v.replace(/\D/g,"");if(n.length!==12)er[k]=`Số căn cước cần đủ 12 số. Hiện mới có ${n.length} số.`;else{const x=P.find(x=>x.id!==d.id&&!isArch(x)&&x.soDinhDanh===n);if(x)er[k]=`Số này đang ghi cho ${x.hoTen} (${hoTenHo(x.maHo)}).`;else dat(d,k,n)}}
  if(f.t==="ds"){v.forEach((x,i)=>{for(const c in f.f){const g=f.f[c];if(g.t==="so"&&/nam/.test(c)&&x[c]&&!/^(19|20)\d\d$/.test(x[c]))er[k]="Năm cần ghi đủ 4 số, ví dụ "+CY+"."}});dat(d,k,v.filter(x=>Object.values(x).some(Boolean)));if(k==="ngheoLS"){const n=lay(d,k);if(n.some(x=>!x.nam||!x.dien))er[k]="Mỗi dòng cần ghi đủ năm và diện hộ.";else if(new Set(n.map(x=>x.nam)).size!==n.length)er[k]="Có hai dòng trùng một năm."}}
 }return er}
/* Ghi ô nhập vào bản nháp */
function nhapVao(t){const s=cur(),d=s.d;if(!d)return;const D=t.dataset;
  if(D.dk){const h=t.closest(".ngay"),I=[...h.querySelectorAll("[data-dk]")],x=I.map(i=>i.value.replace(/\D/g,""));I.forEach((e,i)=>{if(e.value!==x[i])e.value=x[i]});dat(d,D.dk,!x[0]&&!x[1]?x[2]:parseNS(x.join("/"))?`${pad(x[0])}/${pad(x[1])}/${x[2]}`:"!"+x.join("/"));const i=+D.i;if(i<2&&x[i].length===2&&document.activeElement===t)I[i+1].focus()}
  else if(D.khac!=null)dat(d,D.khac,t.value.trim()||"Khác");
  else if(D.khacn!=null){const f=timCau(D.khacn);dat(d,D.khacn,[...arr(lay(d,D.khacn)).filter(x=>x!=="Khác"&&f.o.includes(x)),...(t.value.split(";").map(x=>x.trim()).filter(Boolean).length?t.value.split(";").map(x=>x.trim()).filter(Boolean):["Khác"])])}
  else if(D.ten!=null)dat(d,D.ten,"ten:"+t.value);
  else if(D.nuoi!=null)dat(d,D.nuoi,[...(lay(d,D.nuoi)||[]).filter(x=>!x.startsWith("ten:")),"ten:"+t.value]);
  else if(D.k!=null){let v=t.type==="checkbox"?t.checked:t.value;if(D.so){v=v.replace(/[^\d]/g,"");if(t.value!==v)t.value=v}if(D.tien){v=v.replace(/\D/g,"");t.value=v?(+v).toLocaleString("de-DE"):""}dat(d,D.k,v)}
  else return;s.dirty=true;if(PG[s.p].an)PG[s.p].an(s)}
function timCau(k){const s=cur();if(PG[s.p].cau)return PG[s.p].cau(s,k);return null}
/* Vẽ lại mà giữ chỗ đang đứng */
function veLai(){const y=scrollY,a=document.activeElement,q=a&&a.dataset&&a.dataset.k!=null?`[data-a="${a.dataset.a}"][data-k="${a.dataset.k}"][data-v="${CSS.escape(a.dataset.v||"")}"]`:"";draw();scrollTo(0,y);const o=document.querySelector(".khac:not([data-da])");if(q&&/^(chon|chonTen|chonN|chonNuoi)$/.test(a.dataset.a)&&(a.dataset.v==="Khác"||a.dataset.v==="ten:")){const h=document.querySelector(`[data-hoi="${a.dataset.k}"] .khac`);if(h){h.focus();return}}if(q){try{document.querySelector(q)?.focus({preventScroll:true})}catch(e){}}}
Object.assign(LAM,{lui,veDau,hoanLai,go:(b,x)=>nav(x.v),
 chon(b,x){const s=cur(),c=lay(s.d,x.k),f=timCau(x.k),bo=!(f&&f.r)&&!PG[s.p].giu&&(c===x.v||x.v==="Khác"&&khac(c,f&&f.o||[]));dat(s.d,x.k,bo?"":x.v);s.dirty=true;if(PG[s.p].chonXong&&PG[s.p].chonXong(s,x.k,bo?"":x.v))return;veLai()},
 chonCo(b,x){const s=cur(),v=x.v==="1";dat(s.d,x.k,!PG[s.p].giu&&lay(s.d,x.k)===v?"":v);s.dirty=true;if(PG[s.p].chonXong&&PG[s.p].chonXong(s,x.k,lay(s.d,x.k)))return;veLai()},
 chonN(b,x){const s=cur(),f=timCau(x.k);let L=arr(lay(s.d,x.k));if(x.v==="Khác")L=L.some(y=>y==="Khác"||!f.o.includes(y))?L.filter(y=>y!=="Khác"&&f.o.includes(y)):[...L,"Khác"];else L=L.includes(x.v)?L.filter(y=>y!==x.v):[...L,x.v];dat(s.d,x.k,L);s.dirty=true;veLai()},
 chonTen(b,x){const s=cur(),c=lay(s.d,x.k);dat(s.d,x.k,c&&c.startsWith("ten:")?"":"ten:");s.dirty=true;veLai()},
 chonNuoi(b,x){const s=cur();let L=(lay(s.d,x.k)||[]).slice();if(x.v==="ten:")L=L.some(y=>y.startsWith("ten:"))?L.filter(y=>!y.startsWith("ten:")):[...L.slice(-1),"ten:"];else L=L.includes(x.v)?L.filter(y=>y!==x.v):[...L.slice(-1),x.v];dat(s.d,x.k,L);s.dirty=true;veLai()},
 chonLop(b,x){const s=cur();s.d.lopThucTe=x.v;s.d.namHocGhi=x.v?String(SY):"";s.dirty=true;veLai()},
 homNay(b,x){const s=cur();dat(s.d,x.k,todayStr);s.dirty=true;veLai()},
 themDong(b,x){const s=cur(),L=lay(s.d,x.k)||[];dat(s.d,x.k,[...L,x.k==="ngheoLS"?{nam:String(CY),dien:""}:{}]);s.dirty=true;veLai()},
 boDong(b,x){const s=cur();lay(s.d,x.k).splice(+x.i,1);s.dirty=true;veLai()},
 async xoayAnh(b,x){const s=cur(),i=await imgLoad(s.d._img[x.v]);s.d._img[x.v]=imgDraw(i,i.naturalWidth,i.naturalHeight,ANHK[x.v][1],90);s.dirty=true;veLai()},
 boAnh(b,x){const s=cur();s.d._img[x.v]=null;s.dirty=true;veLai()},
 xemAnh(b,x){const s=cur();xemLon(s.d._img[x.v])},
 async xemAnhN(b,x){xemLon(await IMGS.get(x.v))}
});
function xemLon(v){if(ANH_RE.test(v||""))ask("Ảnh",`<img class="lon" src="${v}" alt="Ảnh phóng to">`,[{t:"Đóng",v:0}])}
document.addEventListener("click",e=>{const b=e.target.closest("[data-a]");if(b&&!b.disabled&&LAM[b.dataset.a]){Promise.resolve(LAM[b.dataset.a](b,b.dataset)).catch(er=>{console.error(er);toast("Có lỗi, chưa làm được. Hãy thử lại.")})}});
document.addEventListener("input",e=>{const t=e.target;if(t.dataset.tim!=null){const s=cur();s[t.dataset.tim]=t.value;PG[s.p].tim&&PG[s.p].tim(s,t);return}nhapVao(t)});
document.addEventListener("change",async e=>{const t=e.target,s=cur();
  if(t.dataset.anh&&t.files[0]){try{s.d._img[t.dataset.anh]=await imgFromFile(t.files[0],t.dataset.anh);s.dirty=true;veLai()}catch(er){console.error(er);toast("Không đọc được ảnh này. Hãy dùng ảnh JPG hoặc PNG.")}return}
  if(t.dataset.doi&&LAM[t.dataset.doi])LAM[t.dataset.doi](t,t.dataset)});
document.addEventListener("keydown",e=>{const t=e.target;if(e.key==="Enter"&&t.tagName==="INPUT"&&t.type!=="checkbox"&&cur().d&&!e.isComposing){const b=document.querySelector("[data-enter]");if(b){e.preventDefault();b.click()}}
  if(e.key==="Backspace"&&t.dataset&&t.dataset.dk&&!t.value&&+t.dataset.i>0){t.closest(".ngay").querySelectorAll("[data-dk]")[+t.dataset.i-1].focus()}
  if(e.key==="Escape"&&!document.querySelector(".hop"))lui()});
