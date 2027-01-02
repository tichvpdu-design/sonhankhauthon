/* ---------- Ảnh đại diện, ảnh hai mặt căn cước ---------- */
// Ảnh KHÔNG nằm trong localStorage (chỉ chứa khoảng 5 MB): bản HTML lưu ở IndexedDB, bản cài trên máy lưu thành tệp DuLieu\Anh.
// Khóa ảnh: <mã người>.<loại>; loại: av = đại diện, t = căn cước mặt trước, s = căn cước mặt sau. Ảnh lưu dạng data URL JPEG đã thu nhỏ.
const ANHK={av:["Ảnh đại diện",400],t:["Mặt trước",1400],s:["Mặt sau",1400]};
const ANH_RE=/^data:image\/jpeg;base64,[A-Za-z0-9+\/=]+$/;
const IMG={ok:false,keys:new Set(),av:new Map()};
const imgHas=(id,k)=>IMG.keys.has(id+"."+k);
function imgDb(){return new Promise((res,rej)=>{const r=indexedDB.open("nhankhau-anh",1);r.onupgradeneeded=()=>r.result.createObjectStore("a");r.onsuccess=()=>res(r.result);r.onerror=()=>rej(r.error)})}
async function imgTx(mode,fn){const d=await imgDb();try{return await new Promise((res,rej)=>{const t=d.transaction("a",mode),r=fn(t.objectStore("a"));t.oncomplete=()=>res(r&&r.result);t.onerror=t.onabort=()=>rej(t.error||new Error("Không ghi được ảnh"))})}finally{d.close()}}
const imgDesk=()=>XEMTHU?XTIMG:window.snkDesktop&&window.snkDesktop.img;
const IMGS={
  keys:()=>imgDesk()?imgDesk().keys():imgTx("readonly",s=>s.getAllKeys()),
  get:key=>imgDesk()?imgDesk().get(key):imgTx("readonly",s=>s.get(key)),
  set:(key,v)=>imgDesk()?imgDesk().set(key,v,imgTen([key.slice(0,key.lastIndexOf("."))])[key.slice(0,key.lastIndexOf("."))]):imgTx("readwrite",s=>s.put(v,key)),
  del:key=>imgDesk()?imgDesk().del(key):imgTx("readwrite",s=>s.delete(key))};
// Bản cài trên máy: tên tệp ảnh gồm mã hộ, chủ hộ, họ tên, loại ảnh; đổi theo khi sổ thay đổi (saveLocal gọi imgTenHen)
function imgTen(ids){const D=new Set(ids),T={},C={};for(const p of P)if(p.quanHe==="Chủ hộ"&&(!C[p.maHo]||(isActive(p)&&!isActive(C[p.maHo]))))C[p.maHo]=p;
  for(const p of P)if(D.has(p.id))T[p.id]={ho:p.maHo||"",chu:C[p.maHo]?C[p.maHo].hoTen:"",ten:p.hoTen||""};return T}
let IMGTEN="",imgTenT=null;
function imgTenHen(){if(!imgDesk()||!imgDesk().names||!IMG.ok||!IMG.keys.size)return;clearTimeout(imgTenT);imgTenT=setTimeout(()=>{const T=imgTen([...IMG.keys].map(k=>k.slice(0,k.lastIndexOf(".")))),j=JSON.stringify(T);if(j===IMGTEN)return;IMGTEN=j;imgDesk().names(T).catch(e=>{console.error(e);IMGTEN=""})},400)}
async function imgInit(){try{IMG.keys=new Set(await IMGS.keys());for(const key of IMG.keys)if(key.endsWith(".av")){const v=await IMGS.get(key);if(ANH_RE.test(v||""))IMG.av.set(key.slice(0,-3),v)}IMG.ok=true;imgTenHen()}catch(e){console.error(e);IMG.ok=false}
  if(IMG.keys.size&&!document.getElementById("layer").innerHTML)render()}
async function imgPut(id,k,v){const key=id+"."+k;if(v){await IMGS.set(key,v);IMG.keys.add(key);if(k==="av")IMG.av.set(id,v);try{if(!imgDesk()&&navigator.storage&&navigator.storage.persist)navigator.storage.persist()}catch(_){}}
  else{await IMGS.del(key);IMG.keys.delete(key);if(k==="av")IMG.av.delete(id)}}
async function imgDelPeople(ids){const D=new Set(ids);for(const key of [...IMG.keys]){const i=key.lastIndexOf(".");if(D.has(key.slice(0,i)))try{await imgPut(key.slice(0,i),key.slice(i+1),null)}catch(e){console.error(e)}}}
// Ảnh nhỏ cạnh họ tên trong danh sách
// Dùng địa chỉ blob ngắn thay vì chép cả ảnh (hàng chục nghìn chữ) vào từng dòng; trình duyệt chỉ giải mã ảnh đang nhìn thấy
const AVU=new Map();
function avUrl(id){const v=IMG.av.get(id),c=AVU.get(id);if(c&&c.v===v)return c.u;if(c)URL.revokeObjectURL(c.u);
  const b=atob(v.slice(v.indexOf(",")+1)),a=new Uint8Array(b.length);for(let i=0;i<b.length;i++)a[i]=b.charCodeAt(i);const u=URL.createObjectURL(new Blob([a],{type:"image/jpeg"}));AVU.set(id,{v,u});return u}
const avHtml=p=>IMG.av.has(p.id)?`<img class="avs" src="${avUrl(p.id)}" alt="" loading="lazy" decoding="async">`:"";
// Thu nhỏ, chuyển JPEG; deg = góc xoay
function imgDraw(src,w,h,max,deg){const r=Math.min(1,max/Math.max(w,h)),W=Math.round(w*r),H=Math.round(h*r),q=deg%180!==0,c=document.createElement("canvas");c.width=q?H:W;c.height=q?W:H;
  const x=c.getContext("2d");x.fillStyle="#fff";x.fillRect(0,0,c.width,c.height);x.translate(c.width/2,c.height/2);x.rotate(deg*Math.PI/180);x.drawImage(src,-W/2,-H/2,W,H);return c.toDataURL("image/jpeg",.85)}
function imgLoad(url){return new Promise((res,rej)=>{const i=new Image();i.onload=()=>res(i);i.onerror=()=>rej(new Error("Không đọc được ảnh"));i.src=url})}
async function imgFromFile(file,k){const u=URL.createObjectURL(file);try{const i=await imgLoad(u);return imgDraw(i,i.naturalWidth,i.naturalHeight,ANHK[k][1],0)}finally{URL.revokeObjectURL(u)}}

/* ----- Ô ảnh trong biểu mẫu: thay đổi chỉ được ghi khi bấm Lưu ----- */
const imgCur=(f,k)=>k in f._img?f._img[k]:f._imgOld[k];
function imgBox(f,k){const v=imgCur(f,k),wait=!v&&!(k in f._img)&&imgHas(f._p.id,k),l=ANHK[k][0];
  return `<div class="ant">Căn cước – ${l.toLowerCase()}</div><div class="anh ancc">${v?`<button type="button" class="anv" data-act="anhxem" data-k="${k}" title="Xem ảnh lớn"><img src="${v}" alt="${l}"></button>`:`<span class="muted small">${wait?"Đang mở ảnh…":"Chưa có ảnh"}</span>`}</div>
   <div class="anb"><label class="btn sm">${v?"Đổi ảnh":"Chọn ảnh"}<input type="file" accept="image/*" data-anh="${k}" aria-label="${l}: chọn ảnh"></label>${v?`<button type="button" class="btn sm" data-act="anhxoay" data-k="${k}">Xoay</button><button type="button" class="btn sm danger" data-act="anhxoa" data-k="${k}">Bỏ ảnh</button>`:""}</div>`}
function imgShow(f,k){const b=f.querySelector(`[data-anhbox="${k}"]`);if(b)b.innerHTML=imgBox(f,k);if(k==="av")avTo(f)}
async function imgForm(f){f._img={};f._imgOld={av:IMG.av.get(f._p.id)};for(const k in ANHK)imgShow(f,k);
  for(const k of ["t","s"])if(imgHas(f._p.id,k)){let v=null;try{v=await IMGS.get(f._p.id+"."+k)}catch(e){console.error(e)}if(ANH_RE.test(v||""))f._imgOld[k]=v;else toast("Không mở được ảnh căn cước "+ANHK[k][0].toLowerCase());if(!(k in f._img))imgShow(f,k)}}
async function imgPick(inp){const f=document.getElementById("pf"),k=inp.dataset.anh,file=inp.files[0];inp.value="";if(!f||!file||f._lock)return;
  try{f._img[k]=await imgFromFile(file,k);imgShow(f,k)}catch(e){toast("Không đọc được ảnh này. Hãy dùng ảnh JPG hoặc PNG.")}}
async function imgAct(a,k){const f=document.getElementById("pf");if(!f||(f._lock&&a!=="anhxem"))return;const v=imgCur(f,k);if(!v)return;
  if(a==="anhxem")imgView(ANHK[k][0]+(k==="av"?"":" căn cước")+" – "+(f.hoTen.value.trim()||"(chưa có tên)"),v);
  else if(a==="anhxoa"){f._img[k]=null;imgShow(f,k);toast("Đã bỏ ảnh – bấm Lưu để ghi nhận")}
  else{const i=await imgLoad(v);f._img[k]=imgDraw(i,i.naturalWidth,i.naturalHeight,ANHK[k][1],90);imgShow(f,k)}}
function imgView(t,v){const L=document.createElement("div");L.className="dlgwrap";L.innerHTML=`<div class="dlg anlon" role="dialog" aria-modal="true"><h3>${esc(t)}</h3><img src="${v}" alt="${esc(t)}"><div class="acts"><button class="btn" data-i="0">Đóng</button></div></div>`;
  L.addEventListener("click",e=>{e.stopPropagation();if(e.target===L||e.target.closest("[data-i]"))L.remove()});L.addEventListener("keydown",e=>{if(e.key==="Escape"){e.stopPropagation();L.remove()}});document.body.appendChild(L);L.querySelector(".btn").focus()}
/* ----- Ảnh to ở trang cá nhân, trang hộ; đổi ảnh ngay bên ngoài, thẻ “Ảnh căn cước” chỉ có ảnh hai mặt căn cước ----- */
const avNut=(id,t)=>`<label class="btn sm avdoi">${t}<input type="file" accept="image/*" data-avdoi="${esc(id)}" aria-label="${t}"></label>`;
function avTo(f){const b=document.getElementById("pav"),n=document.getElementById("pavn");if(!b)return;const v=imgCur(f,"av");
  b.innerHTML=`<div class="pavo">${v?`<button type="button" class="anv" data-act="anhxem" data-k="av" title="Xem ảnh lớn"><img src="${v}" alt="Ảnh đại diện"></button>`:ICB.user}</div><div class="pavn">${avNut(f._p.id,v?"Đổi ảnh":"Thêm ảnh")}${v?`<button type="button" class="btn sm" data-act="avbo">Bỏ ảnh</button>`:""}</div>`;
  if(n)n.innerHTML=v?`<img class="avs" src="${v}" alt="">`:""}
// Xem trước ảnh vừa chọn, xoay nếu cần; trả về ảnh hoặc null nếu hủy
function avXem(ten,v,cho){return new Promise(res=>{const L=document.createElement("div");L.className="dlgwrap";
  L.innerHTML=`<div class="dlg avxem" role="dialog" aria-modal="true"><h3>Ảnh đại diện – ${esc(ten)}</h3><div class="pavo"><img src="${v}" alt="Ảnh vừa chọn"></div><div class="acts"><button type="button" class="btn" data-i="0">Hủy</button><button type="button" class="btn" data-i="2">Xoay</button><button type="button" class="btn primary" data-i="1">${cho?"Dùng ảnh này":"Lưu ảnh"}</button></div></div>`;
  L.addEventListener("click",async e=>{e.stopPropagation();const b=e.target.closest("[data-i]");if(!b)return;
    if(b.dataset.i==="2"){const i=await imgLoad(v);v=imgDraw(i,i.naturalWidth,i.naturalHeight,ANHK.av[1],90);L.querySelector("img").src=v;return}
    L.remove();res(b.dataset.i==="1"?v:null)});
  document.body.appendChild(L);L.querySelector(".primary").focus()})}
// Đang xem: ghi ảnh ngay. Đang sửa hoặc thêm người: ảnh chờ bấm Lưu cùng biểu mẫu
async function avDoi(inp){const id=inp.dataset.avdoi,file=inp.files[0],f=document.getElementById("pf"),cho=!!f&&!f._lock;inp.value="";if(!file||!guardEdit())return;
  if(!IMG.ok){toast("Máy này không cho lưu ảnh. Hãy dùng bản cài trên máy.");return}
  const p=cho?f._p:P.find(x=>x.id===id);if(!p)return;let v;
  try{v=await imgFromFile(file,"av")}catch(e){toast("Không đọc được ảnh này. Hãy dùng ảnh JPG hoặc PNG.");return}
  v=await avXem((cho?f.hoTen.value.trim():p.hoTen)||"(chưa có tên)",v,cho);if(!v||(f&&!f.isConnected))return;
  if(cho){f._img.av=v;imgShow(f,"av");toast("Đã chọn ảnh – bấm Lưu để ghi nhận");return}
  if(!await imgSave({av:v},p)){ask("Ảnh chưa lưu được","<p>Ổ đĩa hoặc bộ nhớ đã đầy. Giải phóng bớt dung lượng rồi chọn lại ảnh.</p>",[{t:"Đóng",v:0}]);return}
  if(f){f._imgOld.av=v;imgShow(f,"av")}render();toast("Đã lưu ảnh của "+p.hoTen)}
// Bỏ ảnh đại diện: đang xem thì hỏi rồi xóa ngay, đang sửa thì chờ bấm Lưu
async function avBo(){const f=document.getElementById("pf");if(!f||!guardEdit())return;
  if(!f._lock){f._img.av=null;imgShow(f,"av");toast("Đã bỏ ảnh – bấm Lưu để ghi nhận");return}
  const p=P.find(x=>x.id===f._p.id);if(!p||!await ask("Bỏ ảnh đại diện?",`<p>Ảnh đại diện của <b>${esc(p.hoTen)}</b> sẽ bị xóa khỏi máy này.</p>`,[{t:"Hủy",v:0},{t:"Bỏ ảnh",v:1,cls:"primary"}]))return;
  if(!await imgSave({av:null},p)){toast("Chưa xóa được ảnh");return}f._imgOld.av=undefined;if(f.isConnected)imgShow(f,"av");render();toast("Đã bỏ ảnh của "+p.hoTen)}
// Ghi các ảnh đã đổi trong biểu mẫu; trả về false nếu có ảnh không ghi được
async function imgSave(img,p){const done=[];let ok=true;for(const k in img){if(!img[k]&&!imgHas(p.id,k))continue;try{await imgPut(p.id,k,img[k]);done.push(`${img[k]?"ghi":"bỏ"} ${k==="av"?"ảnh đại diện":"ảnh căn cước "+ANHK[k][0].toLowerCase()}`)}catch(e){console.error(e);ok=false}}
  if(done.length){logAct("Cập nhật ảnh",p.maHo,p.hoTen,done.join(", "));saveLocal()}return ok}

/* ----- Gắn ảnh với người khi nhập lại Excel, chuyển máy ----- */
// Tìm đúng một người khớp: theo số định danh, không có thì theo họ tên + ngày sinh + mã hộ
function imgMatch(list,x){const sd=String(x.soDinhDanh||"").replace(/\s/g,"");if(/^\d{12}$/.test(sd)){const m=list.filter(p=>p.soDinhDanh===sd);if(m.length===1)return m[0];if(m.length>1)return null}
  const m=list.filter(p=>norm(p.hoTen)===norm(x.hoTen)&&p.ngaySinh===x.ngaySinh&&p.maHo===x.maHo&&!(sd&&p.soDinhDanh&&p.soDinhDanh!==sd));return m.length===1?m[0]:null}
// Nhập Excel “Thay toàn bộ” sinh mã người mới: giữ lại mã cũ của người có ảnh để không mất ảnh
function imgKeepIds(old,list){const map={},used=new Set();for(const o of old){if(!["av","t","s"].some(k=>imgHas(o.id,k)))continue;const n=imgMatch(list,o);if(n&&!used.has(n.id)){used.add(n.id);map[n.id]=o.id}}
  for(const p of list){if(map[p.id])p.id=map[p.id];for(const k of ["boId","meId","nuoi1Id","nuoi2Id"])if(map[p[k]])p[k]=map[p[k]]}}
const imgOrphan=()=>{const ids=new Set(P.map(p=>p.id));return [...IMG.keys].filter(k=>!ids.has(k.slice(0,k.lastIndexOf("."))))};
async function imgExport(){const parts=['{"loai":"anh-so-nhan-khau","v":1,"items":['];let n=0;
  try{for(const p of P)for(const k in ANHK)if(imgHas(p.id,k)){const v=await IMGS.get(p.id+"."+k);if(!ANH_RE.test(v||""))throw new Error("Ảnh lỗi: "+p.hoTen);parts.push((n++?",":"")+JSON.stringify({id:p.id,k,maHo:p.maHo,hoTen:p.hoTen,ngaySinh:p.ngaySinh,soDinhDanh:p.soDinhDanh||"",anh:v}))}}
  catch(e){toast("Không sao lưu được ảnh. "+(e&&e.message||""));return}
  if(!n){toast("Sổ chưa có ảnh nào");return}parts.push("]}");const name=`Anh_SoNhanKhau_${hoPrefix()||"Thon"}_${todayStr.replace(/\//g,"-")}.json`,data=new Blob(parts,{type:"application/json"});
  try{const dl=window.claude&&window.claude.use?await window.claude.use("downloads"):null;if(dl)await dl.save({filename:name,data});else{const a=document.createElement("a");a.href=URL.createObjectURL(data);a.download=name;a.click();setTimeout(()=>URL.revokeObjectURL(a.href),60000)}logAct("Sao lưu ảnh","","",`${n} ảnh`);saveLocal();toast(`Đã xuất ${n} ảnh`)}catch(e){toast("Không tải được tệp ảnh.")}}
async function imgImport(file){let L;try{const o=JSON.parse(await file.text());if(o.loai!=="anh-so-nhan-khau"||!Array.isArray(o.items))throw 0;L=o.items.filter(x=>x&&ANHK[x.k]&&ANH_RE.test(x.anh||""))}catch(e){toast("Tệp này không phải tệp sao lưu ảnh của ứng dụng.");return}
  const bi=byId(),J=[];let miss=0;for(const x of L){const same=bi[x.id],p=same&&norm(same.hoTen)===norm(x.hoTen)?same:imgMatch(P,x);if(p)J.push([p.id,x.k,x.anh]);else miss++}
  if(!J.length){await ask("Không có ảnh nào khớp",`<p>Tệp có ${L.length} ảnh nhưng không khớp người nào trong sổ. Hãy nhập sổ từ Excel trước, rồi khôi phục ảnh.</p>`,[{t:"Đóng",v:0}]);return}
  const dup=J.filter(j=>imgHas(j[0],j[1])).length,m=await ask(`Khôi phục ${J.length} ảnh?`,`<p>${J.length} ảnh khớp với người trong sổ${miss?`; ${miss} ảnh không khớp ai, sẽ bỏ qua`:""}.</p>${dup?`<p>${dup} ảnh đã có sẵn trong sổ.</p>`:""}`,dup?[{t:"Hủy",v:null},{t:"Ghi đè ảnh đã có",v:"all"},{t:"Chỉ thêm ảnh còn thiếu",v:"new",cls:"primary"}]:[{t:"Hủy",v:null},{t:"Khôi phục",v:"all",cls:"primary"}]);if(!m)return;
  let n=0,err=0;for(const [id,k,v] of J){if(m==="new"&&imgHas(id,k))continue;try{await imgPut(id,k,v);n++}catch(e){console.error(e);err++}}
  logAct("Khôi phục ảnh","","",`${n} ảnh (tệp ${file.name})`);saveLocal();render();toast(err?`Đã khôi phục ${n} ảnh, ${err} ảnh không ghi được`:`Đã khôi phục ${n} ảnh`)}
async function imgClean(){const O=imgOrphan();if(!O.length)return;const r=await ask(`Xóa ${O.length} ảnh không còn gắn với ai?`,"<p>Đây là ảnh của người không còn trong sổ (thường do nhập Excel thay toàn bộ). Xóa rồi không khôi phục được.</p>",[{t:"Hủy",v:0},{t:"Xóa ảnh",v:1,cls:"primary"}]);if(!r)return;
  await imgDelPeople(O.map(k=>k.slice(0,k.lastIndexOf("."))));logAct("Xóa ảnh không còn gắn với ai","","",`${O.length} ảnh`);saveLocal();toast("Đã xóa ảnh");render()}
function imgCard(){const n=k=>P.filter(p=>imgHas(p.id,k)).length,o=imgOrphan().length;
  return `<div class="card" id="anhCard"><h3>Ảnh đại diện, ảnh căn cước</h3><p class="small">${n("av")} ảnh đại diện · ${n("t")} ảnh mặt trước · ${n("s")} ảnh mặt sau căn cước</p>
   <p class="small muted">Ảnh <b>không nằm trong file Excel</b>${imgDesk()?" và tệp sao lưu ở menu Tệp":""}, cần sao lưu riêng tại đây.${imgDesk()?" Tệp ảnh nằm ở menu <b>Tệp → Mở thư mục dữ liệu</b>, thư mục <b>Anh</b>, tên tệp ghi mã hộ, chủ hộ, họ tên và loại ảnh; không tự sửa phần trong ngoặc vuông ở cuối tên.":""} Chuyển sang máy khác: nhập sổ từ Excel trước, sau đó khôi phục ảnh. Tệp ảnh có hình căn cước, không gửi qua nhóm chung.</p>
   <div class="bar2"><button class="btn" data-act="anhxuat" ${IMG.keys.size?"":"disabled"}>Sao lưu ảnh</button><label class="btn">Khôi phục ảnh<input type="file" id="anhNhap" accept=".json" style="display:none"></label>${o?`<button class="btn danger" data-act="anhdon">Xóa ${o} ảnh không còn gắn với ai</button>`:""}</div></div>`}
