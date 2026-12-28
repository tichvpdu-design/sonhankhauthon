/* ---------- Ảnh đại diện, ảnh hai mặt căn cước ---------- */
// Ảnh KHÔNG nằm trong localStorage (chỉ chứa khoảng 5 MB): bản HTML lưu ở IndexedDB, bản cài trên máy lưu thành tệp DuLieu\Anh.
// Khóa ảnh: <mã người>.<loại>; loại: av = đại diện, t = căn cước mặt trước, s = căn cước mặt sau. Ảnh lưu dạng data URL JPEG đã thu nhỏ.
const ANHK={av:["Ảnh đại diện",400],t:["Mặt trước",1400],s:["Mặt sau",1400]};
const ANH_RE=/^data:image\/jpeg;base64,[A-Za-z0-9+\/=]+$/;
const IMG={ok:false,keys:new Set(),av:new Map()};
const imgHas=(id,k)=>IMG.keys.has(id+"."+k);
function imgDb(){return new Promise((res,rej)=>{const r=indexedDB.open("nhankhau-anh",1);r.onupgradeneeded=()=>r.result.createObjectStore("a");r.onsuccess=()=>res(r.result);r.onerror=()=>rej(r.error)})}
async function imgTx(mode,fn){const d=await imgDb();try{return await new Promise((res,rej)=>{const t=d.transaction("a",mode),r=fn(t.objectStore("a"));t.oncomplete=()=>res(r&&r.result);t.onerror=t.onabort=()=>rej(t.error||new Error("Không ghi được ảnh"))})}finally{d.close()}}
const imgDesk=()=>window.snkDesktop&&window.snkDesktop.img;
const IMGS={
  keys:()=>imgDesk()?imgDesk().keys():imgTx("readonly",s=>s.getAllKeys()),
  get:key=>imgDesk()?imgDesk().get(key):imgTx("readonly",s=>s.get(key)),
  set:(key,v)=>imgDesk()?imgDesk().set(key,v):imgTx("readwrite",s=>s.put(v,key)),
  del:key=>imgDesk()?imgDesk().del(key):imgTx("readwrite",s=>s.delete(key))};
async function imgInit(){try{IMG.keys=new Set(await IMGS.keys());for(const key of IMG.keys)if(key.endsWith(".av")){const v=await IMGS.get(key);if(ANH_RE.test(v||""))IMG.av.set(key.slice(0,-3),v)}IMG.ok=true}catch(e){console.error(e);IMG.ok=false}
  if(IMG.keys.size&&!cur().d)draw()}
async function imgPut(id,k,v){const key=id+"."+k;if(v){await IMGS.set(key,v);IMG.keys.add(key);if(k==="av")IMG.av.set(id,v);try{if(!imgDesk()&&navigator.storage&&navigator.storage.persist)navigator.storage.persist()}catch(_){}}
  else{await IMGS.del(key);IMG.keys.delete(key);if(k==="av")IMG.av.delete(id)}}
async function imgDelPeople(ids){const D=new Set(ids);for(const key of [...IMG.keys]){const i=key.lastIndexOf(".");if(D.has(key.slice(0,i)))try{await imgPut(key.slice(0,i),key.slice(i+1),null)}catch(e){console.error(e)}}}
// Ảnh nhỏ cạnh họ tên trong danh sách
const avHtml=p=>IMG.av.has(p.id)?`<img class="avs" src="${IMG.av.get(p.id)}" alt="">`:"";
// Thu nhỏ, chuyển JPEG; deg = góc xoay
function imgDraw(src,w,h,max,deg){const r=Math.min(1,max/Math.max(w,h)),W=Math.round(w*r),H=Math.round(h*r),q=deg%180!==0,c=document.createElement("canvas");c.width=q?H:W;c.height=q?W:H;
  const x=c.getContext("2d");x.fillStyle="#fff";x.fillRect(0,0,c.width,c.height);x.translate(c.width/2,c.height/2);x.rotate(deg*Math.PI/180);x.drawImage(src,-W/2,-H/2,W,H);return c.toDataURL("image/jpeg",.85)}
function imgLoad(url){return new Promise((res,rej)=>{const i=new Image();i.onload=()=>res(i);i.onerror=()=>rej(new Error("Không đọc được ảnh"));i.src=url})}
async function imgFromFile(file,k){const u=URL.createObjectURL(file);try{const i=await imgLoad(u);return imgDraw(i,i.naturalWidth,i.naturalHeight,ANHK[k][1],0)}finally{URL.revokeObjectURL(u)}}

// Tìm đúng một người khớp: theo số định danh, không có thì theo họ tên + ngày sinh + mã hộ
function imgMatch(list,x){const sd=String(x.soDinhDanh||"").replace(/\s/g,"");if(/^\d{12}$/.test(sd)){const m=list.filter(p=>p.soDinhDanh===sd);if(m.length===1)return m[0];if(m.length>1)return null}
  const m=list.filter(p=>norm(p.hoTen)===norm(x.hoTen)&&p.ngaySinh===x.ngaySinh&&p.maHo===x.maHo&&!(sd&&p.soDinhDanh&&p.soDinhDanh!==sd));return m.length===1?m[0]:null}
// Nhập Excel “Thay toàn bộ” sinh mã người mới: giữ lại mã cũ của người có ảnh để không mất ảnh
function imgKeepIds(old,list){const map={},used=new Set();for(const o of old){if(!["av","t","s"].some(k=>imgHas(o.id,k)))continue;const n=imgMatch(list,o);if(n&&!used.has(n.id)){used.add(n.id);map[n.id]=o.id}}
  for(const p of list){if(map[p.id])p.id=map[p.id];for(const k of ["boId","meId","nuoi1Id","nuoi2Id"])if(map[p[k]])p[k]=map[p[k]]}}
const imgOrphan=()=>{const ids=new Set(P.map(p=>p.id));return [...IMG.keys].filter(k=>!ids.has(k.slice(0,k.lastIndexOf("."))))};
