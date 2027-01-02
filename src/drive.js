/* ---------- Chế độ online: sổ và ảnh nằm trong thư mục Google Drive của thôn, nhiều máy tính dùng chung ---------- */
// Ứng dụng Google Drive trên máy lo phần gửi lên, tải về; phần mềm chỉ đọc, ghi thư mục đó (desktop/thumuc.js), không cần đăng nhập hay mã ứng dụng Google.
// Nguyên tắc: bản trên Google Drive là bản gốc. Máy còn giữ bản cũ không bao giờ ghi đè: phải cập nhật trước, rồi mới gửi
// đúng những chỗ vừa sửa trên máy đó. Hai máy sửa cùng một chỗ thì giữ theo Drive, phần của máy này báo ra và ghi vào nhật ký.
// Mỗi lần gửi là một tệp bản mới có mã riêng (rid), số bản (v) và chuỗi mã các bản trước (chuoi), nhờ vậy biết máy này đang ở bản nào.
// Hai máy cùng gửi khi Google Drive chưa kịp khớp: máy nào cũng chọn ra cùng một bản làm gốc, máy còn lại cập nhật rồi gửi lại phần của mình.
// Trên máy: khóa snk-drive (đi cùng tệp dữ liệu) ghi sổ này lấy từ bản nào; IndexedDB nhankhau-drive giữ các bản gốc để so chỗ đã sửa.
const DRK="snk-drive",DR_RIENG=["lastSeen","firstUse","nkCols"];   // phần của riêng từng máy, không đồng bộ
const DR={st:null,ok:false,loi:"",moi:null,ban:"",im:0,tam:false,nua:false,ly:"",luc:0,hen:null,tre:5000,tien:"",duyet:"",mang:true,cho:0,hua:null,lanDau:null,trung:[]};   // hua: đã chọn online nhưng chưa đẩy sổ lên lần đầu
const drCo=()=>!!(window.snkDesktop&&window.snkDesktop.kho),drOn=()=>!!(DR.st&&DR.st.on);
const drPtr=()=>{try{return localStorage.getItem(DRK)||""}catch(_){return""}};
const drId=()=>[...crypto.getRandomValues(new Uint8Array(6))].map(x=>x.toString(16).padStart(2,"0")).join("");
function drDb(){return new Promise((res,rej)=>{const r=indexedDB.open("nhankhau-drive",1);r.onupgradeneeded=()=>r.result.createObjectStore("t");r.onsuccess=()=>res(r.result);r.onerror=()=>rej(r.error)})}
async function drTx(mode,fn){const d=await drDb();try{return await new Promise((res,rej)=>{const t=d.transaction("t",mode),r=fn(t.objectStore("t"));t.oncomplete=()=>res(r&&r.result);t.onerror=t.onabort=()=>rej(t.error||new Error("Không ghi được trạng thái đồng bộ"))})}finally{d.close()}}
const drGhi=()=>drTx("readwrite",s=>s.put(DR.st,"tt"));

/* ----- Đọc, ghi thư mục Google Drive ----- */
class DrLoi extends Error{constructor(k,m){super(m||k);this.k=k}}   // k: mang, khong (không thấy Google Drive), mat (mất thư mục sổ), chua (Drive chưa tải xong), day, cho, khac
const drCho=ms=>new Promise(r=>setTimeout(r,ms));
async function drKho(k,...a){const r=await window.snkDesktop.kho(k,...a);if(r.loi)throw new DrLoi(r.loi,r.ly);return r.kq}
const drU8=s=>new TextEncoder().encode(s);
const drNen=async(u,K)=>new Uint8Array(await new Response(new Blob([u]).stream().pipeThrough(new K("gzip"))).arrayBuffer());
// Mất mạng thì không đọc, không gửi: thư mục trên máy lúc đó có thể đã cũ
async function drDau(){if(!navigator.onLine)throw new DrLoi("mang");const m=await drKho("dau");DR.trung=m.trung;return m}
async function drMoBan(rid){const u=await drKho("doc",rid);let o;try{o=JSON.parse(new TextDecoder().decode(await drNen(u,DecompressionStream)))}catch(e){throw new DrLoi("chua",e.message)}
  if(o.loai!=="so-tay-can-bo-thon"||!Array.isArray(o.D&&o.D.P)||o.rid!==rid)throw new DrLoi("khac","Tệp dữ liệu trong thư mục Google Drive không đúng cấu trúc");return o}
const drDoc=async()=>drMoBan((await drDau()).rid);
const drDong=(v,rid,chuoi,may,luc,D,anh)=>drNen(drU8(JSON.stringify({loai:"so-tay-can-bo-thon",v,rid,chuoi,may,luc,D,anh})),CompressionStream);
async function drBam(s){const h=await crypto.subtle.digest("SHA-256",drU8(s));return [...new Uint8Array(h)].slice(0,10).map(x=>x.toString(16).padStart(2,"0")).join("")}

/* ----- So sánh, trộn ----- */
const drTrong=v=>v===""||v==null||v===false||(Array.isArray(v)&&!v.length)||(typeof v==="object"&&!Array.isArray(v)&&!Object.keys(v).length);
const drChuan=v=>Array.isArray(v)?"["+v.map(drChuan).join(",")+"]":v&&typeof v==="object"?"{"+Object.keys(v).filter(k=>!drTrong(v[k])).sort().map(k=>JSON.stringify(k)+":"+drChuan(v[k])).join(",")+"}":JSON.stringify(v===undefined?null:v);
function drLay(){const s={...S};for(const k of DR_RIENG)delete s[k];return JSON.parse(JSON.stringify({S:s,P:P.map(compact),HH,LOG,TC}))}
const DR_BANG=[["P",D=>D.P.map(x=>[x.id,x])],["HH",D=>Object.entries(D.HH)],["S",D=>Object.entries(D.S)],["ql",D=>D.TC.ql.map(x=>[x.ten,x])],["quy",D=>D.TC.quy.map(x=>[x.id,x])],["gop",D=>D.TC.gop.map(x=>[x.id,x])],["khoa",D=>D.TC.khoa.map(x=>[String(x),x])]];
// Số chỗ khác nhau (không tính nhật ký: chỉ in, xem thì không cần gửi)
function drKhac(a,b){const r={n:0,xoa:0,nguoi:0};for(const [t,lay] of DR_BANG){const A=new Map(lay(a)),B=new Map(lay(b));for(const [k,v] of B)if(!A.has(k)||drChuan(A.get(k))!==drChuan(v)){if(!A.has(k)&&drTrong(v))continue;r.n++;if(t==="P")r.nguoi++}for(const [k,v] of A)if(!B.has(k)&&!drTrong(v)){r.n++;if(t==="P"){r.nguoi++;r.xoa++}}}return r}
const drMaHo=D=>new Set([...D.P.map(p=>p.maHo),...Object.keys(D.HH),...D.TC.quy.map(x=>x.ho),...D.TC.gop.flatMap(g=>Object.keys(g.ds||{}))].filter(Boolean));
function drDoiMaHo(D,T,moi){const t=h=>T[h]||h;for(const p of D.P)p.maHo=t(p.maHo);D.HH=Object.fromEntries(Object.entries(D.HH).map(([h,v])=>[t(h),v]));for(const x of D.TC.quy)if(x.ho)x.ho=t(x.ho);
  for(const g of D.TC.gop)for(const k of ["ds","mien"])if(g[k])g[k]=Object.fromEntries(Object.entries(g[k]).map(([h,v])=>[t(h),v]));for(const l of D.LOG)if(moi.has(drChuan(l)))l.ho=t(l.ho)}
// Hai máy sửa cùng một người, một hộ nhưng khác ô: giữ cả hai. Trùng dù chỉ một ô thì lấy nguyên bản trên Drive, để các ô liên quan nhau không bị ghép lẫn
function drTronO(g,m,d){const r={...d};for(const k of new Set([...Object.keys(g),...Object.keys(m),...Object.keys(d)])){const a=drChuan(drTrong(g[k])?null:g[k]),b=drChuan(drTrong(m[k])?null:m[k]),c=drChuan(drTrong(d[k])?null:d[k]);
  if(b===a||b===c||k==="capNhat")continue;if(c!==a)return null;if(drTrong(m[k]))delete r[k];else r[k]=m[k]}return r}
// g: bản gốc chung, m: máy này, d: Google Drive. Trả về bản đã trộn và những chỗ phải báo cho người dùng
function drTron(g,m,d){m=JSON.parse(JSON.stringify(m));const bao={bo:[],ma:[],so:[],trung:[]},gl=new Map();for(const l of g.LOG)gl.set(drChuan(l),(gl.get(drChuan(l))||0)+1);
  const logMoi=m.LOG.filter(l=>{const k=drChuan(l),n=gl.get(k)||0;if(n){gl.set(k,n-1);return false}return true}),lm=new Set(logMoi.map(drChuan));
  // Hai máy cùng lập hộ mới, được cấp cùng một mã (kể cả mã trống do hộ cũ vừa xóa): hộ trên máy này nhận mã khác, không nhập hai nhà làm một.
  // Xét theo người: cùng mã mà không có ai chung thì là hai nhà. Chỉ tính người còn lại sau khi trộn.
  const cd=drMaHo(d),cm=drMaHo(m),T={},dung=new Set([...drMaHo(g),...cd,...cm]),GP=new Map(g.P.map(p=>[p.id,p])),con=p=>!GP.has(p.id)||drChuan(p)!==drChuan(GP.get(p.id));
  for(const h of cm)if(cd.has(h)){const a=m.P.filter(p=>p.maHo===h),b=d.P.filter(p=>p.maHo===h),B=new Set(b.map(p=>p.id));if(!a.some(con)||!b.some(con)||a.some(p=>B.has(p.id)))continue;
    const q=/^(.*?)(\d+)$/.exec(h);if(!q)continue;let n=1;while(dung.has(q[1]+String(n).padStart(q[2].length,"0")))n++;T[h]=q[1]+String(n).padStart(q[2].length,"0");dung.add(T[h]);bao.ma.push([h,T[h],(a.find(p=>p.quanHe==="Chủ hộ")||a[0]).hoTen])}
  if(Object.keys(T).length)drDoiMaHo(m,T,lm);
  const x={TC:{}},eq=(a,b)=>drChuan(a)===drChuan(b),them={};
  for(const [t,lay] of DR_BANG){const G=new Map(lay(g)),M=new Map(lay(m)),D=new Map(lay(d)),R=new Map(),them1=them[t]=new Set();
    for(const [k,v] of D){const coG=G.has(k),gv=G.get(k);
      if(M.has(k)){const mv=M.get(k);if(eq(mv,v)||(coG&&eq(mv,gv)))R.set(k,v);else if(coG&&eq(v,gv))R.set(k,mv);else{const o=coG&&(t==="P"||t==="HH")?drTronO(gv,mv,v):null;R.set(k,o||v);if(!o)bao.bo.push({t,k,m:mv,d:v,g:gv})}}
      else if(!coG)R.set(k,v);else if(!eq(v,gv)){R.set(k,v);bao.bo.push({t,k,m:null,d:v})}}
    for(const [k,v] of M)if(!D.has(k)){if(!G.has(k)){R.set(k,v);them1.add(k)}else if(!eq(v,G.get(k))&&!drTrong(v))bao.bo.push({t,k,m:v,d:null})}
    if(t==="P")x.P=[...R.values()];else if(t==="HH"||t==="S")x[t]=Object.fromEntries(R);else x.TC[t]=[...R.values()]}
  // Hộ mới dùng lại mã của hộ cũ: hồ sơ hộ là của hộ mới. Người còn ở lại thì hồ sơ hộ cũng phải còn
  for(const h of drMaHo(m)){const a=m.P.filter(p=>p.maHo===h);if(a.length&&m.HH[h]&&!a.some(p=>GP.has(p.id))&&x.P.some(p=>p.maHo===h&&p.id===a[0].id)){x.HH[h]=m.HH[h];bao.bo=bao.bo.filter(b=>!(b.t==="HH"&&b.k===h))}}
  for(const p of x.P)if(p.maHo&&!x.HH[p.maHo]&&d.HH[p.maHo])x.HH[p.maHo]=d.HH[p.maHo];
  // Hai máy cùng lập phiếu: số phiếu trùng thì phiếu của máy này nhận số kế tiếp; một hộ nộp ở cả hai máy thì báo để rà
  const nay=y=>y.loai+tcY(y.ngay),dm=d.TC.quy.filter(y=>!g.TC.quy.some(z=>z.id===y.id));x.TC.quy=x.TC.quy.map(y=>({...y}));
  for(const y of x.TC.quy)if(them.quy.has(y.id)){if(y.so&&x.TC.quy.some(z=>z!==y&&!them.quy.has(z.id)&&z.so===y.so&&nay(z)===nay(y))){const cu=y.so;y.so=cu.slice(0,2)+pad(1+Math.max(0,...x.TC.quy.filter(z=>nay(z)===nay(y)).map(z=>+String(z.so||"").slice(2)||0)));bao.so.push([cu,y.so,y.nd||"",y.nguoi||""])}
    if(y.gop&&dm.some(z=>z.gop===y.gop&&z.ho===y.ho))bao.trung.push([y.ho,y.nguoi||"",(x.TC.gop.find(z=>z.id===y.gop)||{}).ten||""])}
  const luc=l=>{const q=/^(\d+)\/(\d+)\/(\d+) (.*)$/.exec(l.t||"");return q?q[3]+q[2]+q[1]+q[4]:""};
  x.LOG=[...d.LOG,...logMoi].map((l,i)=>[luc(l),i,l]).sort((a,b)=>a[0]<b[0]?-1:a[0]>b[0]?1:a[1]-b[1]).map(z=>z[2]).slice(-LOG_MAX);return{x,bao}}
// Đưa một bản dữ liệu vào phần mềm; không có rid thì chỉ nạp vào bộ nhớ, chưa ghi xuống máy.
// rid: bản trên Drive mà dữ liệu này dựa vào, ghi cùng chỗ với dữ liệu để hai thứ không lệch nhau
function drNap(D,rid){DR.im++;DR.tam=!rid;try{D=JSON.parse(JSON.stringify(D));const r={};for(const k of DR_RIENG)if(k in S)r[k]=S[k];const ts=rid?[S.trialStart,D.S.trialStart].filter(Boolean).sort()[0]:"";
  P=resolveParents(D.P.map(migrate));S={thon:"",xa:"",tinh:"",lic:{},...D.S,cfg:{...CFG_DEF,...(D.S.cfg||{})},...r};if(ts)S.trialStart=ts;HH=D.HH;LOG=D.LOG;for(const k in HH)migrateHH(HH[k]);
  TC={ql:[{ten:"Quỹ thôn",dau:"0"}],quy:[],gop:[],khoa:[],...D.TC};migrateHoPhone();refreshPL();if(!rid)return;QUOTA_WARNED=false;tcSave();
  if(QUOTA_WARNED||LOADFAIL||TCFAIL)throw new DrLoi("khac","Máy này không đủ chỗ để lưu sổ");localStorage.setItem(DRK,rid)}finally{DR.im--;DR.tam=false}}

/* ----- Ảnh ----- */
const drAnhTen=key=>{const i=key.lastIndexOf("."),id=key.slice(0,i),t=imgTen([id])[id]||{},c=s=>String(s||"").replace(/[<>:"\/\\|?*\[\]]/g," ").trim();return [c(t.ho),t.chu&&"Hộ "+c(t.chu),c(t.ten),{av:"Ảnh đại diện",t:"CCCD mặt trước",s:"CCCD mặt sau"}[key.slice(i+1)]].filter(Boolean).join(" - ")+".jpg"};
function drAnhDoi(key){if(DR.im||!drOn())return;DR.st.doiAnh[key]=1;drGhi().catch(e=>console.error(e));drHen()}
const drB64=u=>{let s="";for(let i=0;i<u.length;i+=32768)s+=String.fromCharCode(...u.subarray(i,i+32768));return btoa(s)};
async function drAnhTai(key,a=DR.st.goc[0].anh[key]){if(!a)return null;const v="data:image/jpeg;base64,"+drB64(await drKho("anhDoc",a.id));if(!ANH_RE.test(v))return null;
  await IMGS.set(key,v);IMG.keys.add(key);if(key.endsWith(".av"))IMG.av.set(key.slice(0,-3),v);DR.st.co[key]=a.h;return v}
async function drAnhMo(key){if(!drOn()||DR.st.doiAnh[key])return null;const a=DR.st.goc[0]&&DR.st.goc[0].anh[key];if(!a)return null;try{const v=await drAnhTai(key);await drGhi();return v}catch(e){console.error(e);return null}}
// Cho ảnh trên máy khớp danh sách ảnh của bản vừa lấy về
async function drAnhKhop(cu,moi,bao){const st=DR.st;for(const key of new Set([...Object.keys(st.co),...Object.keys(moi),...Object.keys(st.doiAnh)])){const d=moi[key]&&moi[key].h,g=cu[key]&&cu[key].h;
    if(st.doiAnh[key]){if(d===g)continue;delete st.doiAnh[key];st.co[key]="bo";bao.anh.push(key)}                       // cùng đổi một ảnh: giữ ảnh trên Drive
    if(d===st.co[key])continue;if(st.co[key]||!d){await IMGS.del(key);delete st.co[key];if(key.endsWith(".av"))IMG.av.delete(key.slice(0,-3))}if(d)IMG.keys.add(key);else IMG.keys.delete(key)}}
async function drAnhNen(){if(DR.taiAnh||!drOn())return;DR.taiAnh=true;try{const M=DR.st.goc[0].anh,L=Object.keys(M).filter(k=>DR.st.co[k]!==M[k].h&&!DR.st.doiAnh[k]);let n=0,tai=0;
    for(const k of L){if(!drOn())return;try{await drAnhTai(k);tai++}catch(e){if(e.k!=="chua")throw e}if(++n%10===0){DR.tien=`ảnh ${n}/${L.length}`;drVe();await drGhi()}}
    if(tai){await drGhi();if(!document.getElementById("layer").innerHTML)render()}}catch(e){console.error(e)}finally{DR.taiAnh=false;DR.tien="";drVe()}}

/* ----- Gửi lên, lấy về ----- */
function drHen(){if(!drOn()||DR.im)return;DR.cho=1;drVe();clearTimeout(DR.hen);DR.hen=setTimeout(()=>drChay(drGui),DR.tre)}
// Mỗi lúc một việc; lỗi nào cũng đưa về trạng thái báo trên thanh trên cùng, dữ liệu trên máy vẫn còn
async function drChay(fn){if(!drOn())return;if(DR.ban){if(fn===drXem)return;if(fn===drGui){DR.nua=true;return}while(DR.ban)await drCho(120);if(!drOn())return}DR.ban=fn===drGui?"gui":fn===drCapNhat?"tai":"xem";drVe();
  try{await fn();DR.loi="";DR.mang=true;if(DR.lanDau!==null&&drOn()&&!DR.moi&&!DR.cho&&!Object.keys(DR.st.doiAnh).length){const n=DR.lanDau;DR.lanDau=null;ask("Đã đẩy xong vào thư mục Google Drive",`<p>Gồm <b>${P.length} người${n?`, ${n} ảnh`:""}</b>. Để máy bật và có mạng đến khi ứng dụng Google Drive báo đã đồng bộ xong, rồi mới mở sổ ở máy khác.</p>`,[{t:"Đã hiểu",v:1,cls:"primary"}])}}catch(e){console.error(e);DR.mang=e.k!=="mang";DR.loi=e.k==="mang"?"":e.k||"khac";DR.ly=e.message}
  finally{DR.ban="";DR.tien="";drVe();if(DR.nua&&!DR.loi&&DR.mang&&!DR.moi){DR.nua=false;drHen()}}}
const drGoc=()=>DR.st.goc.find(x=>x.rid===drPtr());
function drChotBan(rid,v,D,anh,chuoi){DR.st.goc=[{rid,v,D,anh,chuoi},...DR.st.goc.filter(x=>x.rid!==rid)].slice(0,4)}
async function drXem(){const m=await drDau();if(m.rid===drPtr()){DR.moi=null;if(DR.cho||Object.keys(DR.st.doiAnh).length)await drGui(m);else drAnhNen();return true}
  const t=DR.st.thu;if(t&&t.rid===m.rid){drChotBan(t.rid,t.v,t.D,t.anh,t.chuoi);for(const k in t.xong){if(t.xong[k])DR.st.co[k]=t.xong[k];else delete DR.st.co[k];delete DR.st.doiAnh[k]}DR.st.thu=null;await drGhi();localStorage.setItem(DRK,t.rid);return drXem()}   // lần trước đã gửi được nhưng mất mạng trước khi nhận trả lời
  DR.moi=m;return false}
async function drGui(dau){const st=DR.st;if(typeof dau!=="object"||!dau){if(!await drXem())return;if(!DR.cho&&!Object.keys(st.doiAnh).length)return}
  DR.ban="gui";drVe();let g=drGoc();if(!g)throw new DrLoi("khac","Chưa rõ sổ trên máy này dựa vào bản nào");
  for(;;){const D=drLay(),k=drKhac(g.D,D),A=Object.keys(st.doiAnh).slice(0,20);if(!k.n&&!A.length){DR.cho=0;return}
    if(k.nguoi>30&&(k.xoa>g.D.P.length*.2||k.nguoi>g.D.P.length*.5)&&DR.duyet!==g.rid){const r=await ask("Sổ trên máy này khác nhiều so với Google Drive",`<p>So với bản trên Google Drive, máy này thêm, sửa hoặc xóa <b>${k.nguoi} người</b>${k.xoa?`, trong đó xóa <b>${k.xoa} người</b>`:""}. Gửi lên thì mọi máy khác sẽ theo bản này.</p><p>Nếu không chủ ý thay đổi nhiều như vậy, hãy lấy lại theo Google Drive.</p>`,[{t:"Để sau",v:0},{t:"Gửi lên Google Drive",v:2},{t:"Lấy lại theo Google Drive",v:1,cls:"primary"}]);
      if(r===1){await drSaoLuu();st.doiAnh={};drNap(g.D,g.rid);DR.cho=0;await drGhi();render();return}if(r!==2)throw new DrLoi("cho","Chờ anh chị quyết định");DR.duyet=g.rid}
    const anh={...g.anh},xong={},bo=[];let i=0;for(const key of A){DR.tien=`ảnh ${++i}/${Object.keys(st.doiAnh).length}`;drVe();const v=await IMGS.get(key);
      if(ANH_RE.test(v||"")){const h=await drBam(v);if(!anh[key]||anh[key].h!==h){const cu=st.da[key];let id=cu&&cu.h===h?cu.id:"";if(!id){id=await drKho("anhGhi",drAnhTen(key).replace(/\.jpg$/,""),key.replace(".","-")+"-"+h.slice(0,8),Uint8Array.from(atob(v.slice(23)),c=>c.charCodeAt(0)));st.da[key]={id,h}}if(anh[key])bo.push(anh[key].id);anh[key]={id,h}}xong[key]=h}
      else{if(anh[key])bo.push(anh[key].id);delete anh[key];xong[key]=""}}
    const rid=drId(),v=g.v+1,chuoi=[g.rid,...(g.chuoi||[])].slice(0,300),luc=Date.now(),nd=await drDong(v,rid,chuoi,st.may,luc,D,anh);
    st.thu={rid,v,D,anh,chuoi,xong};await drGhi();
    if(st.rac.length){for(const id of st.rac)if(!Object.values(anh).some(a=>a.id===id))await drKho("anhXoa",id).catch(e=>console.error(e));st.rac=[]}     // ảnh cũ chỉ bỏ khi bản thay nó đã nằm trong thư mục
    if((await drKho("ghi",{v,rid,may:st.may,luc,nd,neu:g.rid})).doi){st.thu=null;DR.moi=await drDau();return}                          // máy khác vừa gửi: cập nhật trước
    drKho("don").catch(e=>console.error(e));
    drChotBan(rid,v,D,anh,chuoi);st.thu=null;for(const key in xong){if(xong[key])st.co[key]=xong[key];else delete st.co[key];if(st.doiAnh[key])delete st.doiAnh[key];delete st.da[key]}st.rac.push(...bo);await drGhi();localStorage.setItem(DRK,rid);DR.luc=luc;
    g=st.goc[0];if(DR.duyet)DR.duyet=rid;if(!drKhac(D,drLay()).n&&!Object.keys(st.doiAnh).length){DR.cho=0;return}}}
async function drSaoLuu(){await window.snkDesktop.saoLuu()}
async function drCapNhat(){const o=await drDoc(),st=DR.st;
  // Bản gốc chung: bản máy này đang dựa vào; nếu bản đó bị máy khác gửi chồng thì lùi về bản gần nhất mà Drive có nối tiếp
  const noi=x=>x.rid===o.rid||o.chuoi.includes(x.rid)||o.v-x.v>=300;let g=drGoc();if(g&&!noi(g)){const cu=g;g=st.goc.find(noi);
    if(!g){const x=(await drKho("ds")).find(b=>cu.chuoi.includes(b.rid)&&o.chuoi.includes(b.rid));if(x)g=await drMoBan(x.rid).catch(e=>{console.error(e);return null})}}   // rẽ nhánh đã lâu: lấy bản chung từ các bản cũ còn trong thư mục
  const m=drLay();let bao={bo:[],ma:[],so:[],trung:[],anh:[]};
  if(!g&&drKhac(o.D,m).n){const r=await ask("Sổ trên máy này là bản cũ",`<p>Máy này đang mở một bản cũ (thường do khôi phục từ tệp sao lưu), không rõ chỗ nào vừa sửa. Bản trên Google Drive có <b>${o.D.P.length} người</b>, máy này có <b>${m.P.length} người</b>.</p><p>Nên lấy theo Google Drive. Chỉ thay bản trên Drive khi sổ trên đó bị hỏng hoặc xóa nhầm.</p>`,[{t:"Để sau",v:0},{t:"Thay bản trên Drive bằng bản này",v:2},{t:"Lấy theo Google Drive",v:1,cls:"primary"}]);
    if(!r)return;if(r===2&&!await ask("Thay bản trên Google Drive?",`<p>Sổ trên Google Drive và trên mọi máy khác sẽ theo bản của máy này (${m.P.length} người).</p>`,[{t:"Hủy",v:0},{t:"Thay bản trên Drive",v:1,cls:"primary"}]))return;
    await drSaoLuu();if(r===2){drChotBan(o.rid,o.v,o.D,o.anh,o.chuoi);await drGhi();localStorage.setItem(DRK,o.rid);DR.moi=null;DR.duyet=o.rid;drHen();return}}
  // Ảnh đổi ở nhánh không được chọn cũng là chỗ sửa của máy này, phải gửi lại
  const nh=drGoc();if(g&&nh&&nh!==g)for(const key of new Set([...Object.keys(nh.anh),...Object.keys(g.anh)])){const h=x=>x[key]&&x[key].h,a=h(nh.anh);if(a===h(g.anh)||a===h(o.anh)||st.doiAnh[key])continue;
    if(a&&st.co[key]!==a)try{await drAnhTai(key,nh.anh[key])}catch(e){console.error(e);continue}st.doiAnh[key]=1}
  const truoc=g?g.D:m,sua=g?drKhac(g.D,m).n:0;
  await drAnhKhop(g?g.anh:{},o.anh,bao);
  drNap(o.D);const goc=drLay();let D=goc;if(sua){const t=drTron(g.D,m,goc);D=t.x;bao={...t.bao,anh:bao.anh}}
  bao.bo=bao.bo.filter(b=>!(b.m&&b.d&&b.t==="P"&&!diffPerson(b.g||b.d,b.m)));
  drChotBan(o.rid,o.v,goc,o.anh,o.chuoi);st.thu=null;await drGhi();drNap(D,o.rid);DR.moi=null;DR.luc=o.luc;DR.cho=sua?1:0;
  const tt=()=>{const k=drKhac(truoc,goc);return k.nguoi?`${k.nguoi} người thay đổi`:k.n?"có thay đổi":"không có gì khác"};
  for(const b of bao.bo)logAct("Bỏ sửa trùng khi đồng bộ",b.t==="P"?(b.m||b.d).maHo:b.t==="HH"?b.k:"",b.t==="P"?(b.m||b.d).hoTen:"",drMoTa(b));
  if(bao.bo.length){DR.im++;saveLocal();DR.im--}
  if(HO.sel&&!P.some(p=>p.maHo===HO.sel))HO.sel=null;if(!document.getElementById("pf"))render();
  toast(`Đã cập nhật theo Google Drive: ${tt()}`);if(bao.bo.length||bao.ma.length||bao.so.length||bao.trung.length||bao.anh.length)drBao(bao);
  drAnhNen();if(sua||Object.keys(st.doiAnh).length)DR.nua=true}
function drMoTa(b){if(!b.m)return"Máy này đã xóa, Google Drive vẫn giữ vì máy khác vừa sửa";if(!b.d)return"Máy khác đã xóa, chỗ sửa trên máy này không giữ";
  return "phần không dùng: "+(b.t==="P"?diffPerson(b.g||b.d,b.m):b.t==="HH"?diffHo(b.g||b.d,b.m)||"hồ sơ hộ":b.t==="S"?"Cài đặt: "+b.k:b.t==="quy"?`Phiếu ${b.d.so||""}: ${vndD(b.d.tien)} → ${vndD(b.m.tien)}`:b.t==="gop"?"Khoản đóng góp "+b.d.ten:"Quỹ "+(b.d.ten||b.k))}
function drBao(b){const ul=(t,L)=>L.length?`<p><b>${t}</b></p><ul>${L.slice(0,30).map(x=>`<li>${x}</li>`).join("")}${L.length>30?`<li>và ${L.length-30} chỗ khác, xem ở Cài đặt → Nhật ký chỉnh sửa</li>`:""}</ul>`:"";
  return ask("Đã cập nhật, có chỗ cần xem lại",ul("Hai máy cùng sửa một chỗ: giữ theo Google Drive, bỏ phần sửa trên máy này. Cần thì sửa lại.",b.bo.map(x=>`${x.t==="P"?esc(`${(x.m||x.d).hoTen}, hộ ${(x.m||x.d).maHo}`)+": ":x.t==="HH"?`Hộ ${esc(x.k)}: `:""}${esc(drMoTa(x))}`))
    +ul("Hai máy cùng lập hộ mới, bị trùng mã: hộ trên máy này được cấp mã khác.",b.ma.map(x=>`${esc(x[2])}: ${esc(x[0])} → <b>${esc(x[1])}</b>`))
    +ul("Trùng số phiếu: phiếu lập trên máy này đổi số. Đã in thì in lại.",b.so.map(x=>`${esc(x[0])} → <b>${esc(x[1])}</b> ${esc([x[2],x[3]].filter(Boolean).join(", "))}`))
    +ul("Một hộ được ghi nộp tiền ở cả hai máy, kiểm tra xem có ghi hai lần không.",b.trung.map(x=>`Hộ ${esc(x[0])} ${esc(x[1])}: ${esc(x[2])}`))
    +ul("Cùng đổi một ảnh: giữ ảnh trên Google Drive.",b.anh.map(k=>esc(drAnhTen(k).replace(/\.jpg$/,"")))),[{t:"Đã xem",v:1,cls:"primary"}])}

/* ----- Bật, tắt ----- */
// Tìm thư mục Google Drive trên máy; chưa thấy thì chỉ cách cài, hoặc để người dùng tự chọn thư mục
async function drTimKho(){for(;;){let r=await drKho("tim");if(r.goc.length)return r;
  const c=await ask("Chưa thấy Google Drive trên máy này",`<ol><li>Tải và cài <a href="https://www.google.com/drive/download/" target="_blank" rel="noopener">Google Drive cho máy tính</a> (miễn phí của Google).</li><li>Mở ứng dụng đó, đăng nhập tài khoản Google của thôn.</li><li>Quay lại đây, bấm <b>Tìm lại</b>.</li></ol><p>Đã cài mà vẫn không thấy thì bấm <b>Chọn thư mục</b> rồi chỉ vào thư mục <b>Drive của tôi</b>.</p>`,[{t:"Hủy",v:0},{t:"Chọn thư mục",v:2},{t:"Tìm lại",v:1,cls:"primary"}]);
  if(!c)return null;if(c===2&&(r=await drKho("chon")))return r}}
const drChon=async(t,m,L,chu)=>L.length<2?L[0]:L[(await ask(t,`<p>${m}</p><ol>${L.map(x=>`<li>${chu(x)}</li>`).join("")}</ol>`,[{t:"Hủy",v:0},...L.slice(0,4).map((_,i)=>({t:"Số "+(i+1),v:i+1}))]))-1];
const drChonSo=L=>drChon("Có nhiều thư mục sổ","Chọn thư mục đang dùng, thường là thư mục vừa sửa gần đây nhất:",L,x=>`<b>${esc(x.duong)}</b><br>${esc(x.may)} gửi ${esc(drLuc(x.luc))}, bản số ${x.v}`);
const drHua=h=>{DR.hua=h;return drTx("readwrite",s=>h?s.put(h,"hua"):s.delete("hua"))};
async function drBoHua(){if(!await ask("Thôi chuyển sang online?",`<p>Máy này chưa đẩy gì lên Google Drive. Phần mềm dùng như cũ, không online.</p>`,[{t:"Hủy",v:0},{t:"Thôi online",v:1,cls:"primary"}]))return;await drHua(null);await drKho("bo");render();drVe()}
// luon: tên máy, khi lập lại sổ đã mất trên Drive; vừa hỏi rồi nên không hỏi lại
async function drBat(da,luon){if(DR.ban)return;if(!da&&!await ask("Chuyển sang chế độ online?",`<p>Sổ và ảnh sẽ được lưu thêm trong một thư mục của Google Drive. Các máy tính cài Google Drive và đăng nhập cùng tài khoản Google thì dùng chung sổ này.</p><p><b>Bản trên Google Drive là bản gốc.</b> Máy còn giữ bản cũ phải bấm Cập nhật, không ghi đè lên Drive được.</p><p>Dữ liệu có số định danh, ảnh căn cước của người dân: dùng tài khoản riêng của thôn, bật xác minh 2 bước, không chia sẻ thư mục cho người khác.</p><p>Phần mềm hỏi lại trước khi đẩy dữ liệu lên.</p>`,[{t:"Hủy",v:0},{t:"Tiếp tục",v:1,cls:"primary"}]))return;
  DR.ban="xem";DR.tien="";drVe();const moi={on:true,may:"",duong:"",goc:[],co:{},doiAnh:{},da:{},rac:[],thu:null};
  try{const r=await drTimKho();if(!r)return;const coP=P.length,ten=x=>x.duong.normalize("NFC").split(/[\\/]/).pop().replace(/^Sổ tay cán bộ thôn - /,"").replace(/ \(\d+\)$/,""),cung=coP&&S.thon?r.so.filter(x=>thonCode(ten(x))===thonCode(S.thon)):[];
    if(r.so.length){const so=await drChonSo(cung.length?cung:r.so);if(!so)return;await drHua(null);await drKho("mo",so.duong);moi.duong=so.duong;const o=await drDoc(),khacThon=S.thon&&coP&&thonCode(S.thon)!==thonCode(o.D.S.thon);
      if(khacThon){await ask("Google Drive này đang giữ sổ của thôn khác",`<p>Thư mục <b>${esc(so.duong)}</b> là sổ thôn <b>${esc(o.D.S.thon)}</b>, còn máy này là thôn <b>${esc(S.thon)}</b>. Mỗi thôn dùng một tài khoản Google riêng.</p>`,[{t:"Đóng",v:1}]);return}
      if(coP&&!await ask("Lấy sổ từ Google Drive về máy này?",`<p>Google Drive đang có sổ thôn <b>${esc(o.D.S.thon)}</b>: <b>${o.D.P.length} người</b>, do ${esc(o.may)} gửi ${esc(drLuc(o.luc))}.</p><p>Máy này đang có <b>${coP} người</b>. Sổ trên máy này sẽ được <b>thay bằng bản trên Google Drive</b>; bản cũ được lưu lại thành một tệp trước khi thay.</p>`,[{t:"Hủy",v:0},{t:"Lấy theo Google Drive",v:1,cls:"primary"}]))return;
      if(!(moi.may=luon||await drTenMay()))return;
      if(coP)await drSaoLuu();const A=[...IMG.keys];DR.st=moi;drNap(o.D,o.rid);drChotBan(o.rid,o.v,drLay(),o.anh,o.chuoi);
      for(const key of A){const v=await IMGS.get(key),h=v&&await drBam(v);if(o.anh[key]&&o.anh[key].h===h)moi.co[key]=h;else{await IMGS.del(key);IMG.keys.delete(key);if(key.endsWith(".av"))IMG.av.delete(key.slice(0,-3))}}
      for(const key in o.anh)IMG.keys.add(key);await drGhi();DR.luc=o.luc;HO.sel=null;toast(`Đã lấy sổ thôn ${S.thon} từ Google Drive: ${P.length} người`)}
    else{if(!coP&&!S.thon){await ask("Google Drive chưa có sổ nào",`<p>Chưa thấy sổ của phần mềm này trong <b>${esc(r.goc.join(", "))}</b>, mà máy này cũng chưa có dữ liệu.</p><p>Hãy đẩy sổ lên từ máy đang giữ sổ trước. Nếu vừa đẩy xong, chờ vài phút cho Google Drive tải về máy này rồi thử lại.</p>`,[{t:"Đóng",v:1}]);return}
      const goc=DR.hua&&r.goc.includes(DR.hua.goc)?DR.hua.goc:await drChon("Dùng Google Drive nào?","Máy này có nhiều tài khoản Google Drive. Chọn tài khoản của thôn:",r.goc,x=>`<b>${esc(x)}</b>`);if(!goc)return;
      if(!await ensureThon()||!(moi.may=luon||DR.hua&&DR.hua.may||await drTenMay()))return;
      const ID=new Set(P.map(p=>p.id)),A=[...IMG.keys].filter(k=>ID.has(k.slice(0,k.lastIndexOf(".")))),nC=A.filter(k=>!k.endsWith(".av")).length;
      if(!luon){await drHua({goc,may:moi.may});
        if(!await ask("Đẩy dữ liệu lên Google Drive?",`<p>Phần mềm sẽ tạo thư mục <b>Sổ tay cán bộ thôn - ${esc(S.thon)}</b> trong <b>${esc(goc)}</b> và đẩy lên toàn bộ dữ liệu đang có trong máy này:</p><ul><li><b>${new Set(P.map(p=>p.maHo).filter(Boolean)).size} hộ, ${P.length} người</b>, kể cả người đã chuyển đi, đã mất</li><li>${TC.quy.length} phiếu thu, chi</li><li>${A.length} ảnh${nC?`, trong đó ${nC} ảnh căn cước`:""}</li></ul><p>Chỉ đẩy một lần này. Từ lần sau, sửa đến đâu phần mềm tự gửi đến đó.</p><p><b>Máy khác của thôn đã đẩy sổ lên rồi?</b> Chọn Để sau, chờ Google Drive tải xong về máy này rồi bấm lại.</p>`,[{t:"Để sau",v:0},{t:"Đẩy dữ liệu lên",v:1,cls:"primary"}])){toast("Chưa đẩy gì lên Google Drive");return}}
      DR.ban="gui";drVe();moi.duong=await drKho("tao",goc,S.thon);const rid=drId(),D=drLay(),luc=Date.now();
      if((await drKho("ghi",{v:1,rid,may:moi.may,luc,nd:await drDong(1,rid,[],moi.may,luc,D,{}),neu:""})).doi)throw new DrLoi("khac","Google Drive vừa tải về sổ do máy khác đẩy lên. Hãy bấm lại để lấy sổ đó về.");
      DR.st=moi;drChotBan(rid,1,D,{},[]);for(const key of A)moi.doiAnh[key]=1;await drGhi();await drHua(null);localStorage.setItem(DRK,rid);DR.luc=luc;DR.cho=A.length?1:0;DR.lanDau=A.length}
  }catch(e){console.error(e);if(DR.st&&!DR.st.goc.length)DR.st=null;ask("Chưa chuyển sang online được",`<p>${esc(drLoiChu(e.k,e.message))}</p><p>Sổ trên máy này vẫn giữ nguyên.</p>`,[{t:"Đóng",v:1}])}
  finally{DR.ban="";DR.loi="";if(!luon&&!drOn()&&!DR.hua)await drKho("bo").catch(e=>console.error(e));render();drVe();if(drOn())drChay(drXem)}}
const drTenMay=()=>askText("Đặt tên cho máy này","Tên này hiện ở các máy khác để biết máy nào vừa sửa sổ.","VD: Máy tính ở nhà","Máy tính ở nhà");
async function drTat(){if(DR.ban)return;const cho=DR.cho||Object.keys(DR.st.doiAnh).length;if(!await ask("Tắt chế độ online trên máy này?",`<p>${cho?"<b>Còn thay đổi chưa gửi lên Google Drive.</b> ":""}Máy này thôi đồng bộ, sổ trên máy vẫn còn. Sổ trên Google Drive và các máy khác không đổi.</p>`,[{t:"Hủy",v:0},{t:"Tắt online",v:1,cls:"primary"}]))return;
  clearTimeout(DR.hen);DR.st=null;DR.moi=null;DR.cho=0;DR.loi="";DR.trung=[];await drTx("readwrite",s=>s.delete("tt"));localStorage.removeItem(DRK);await drKho("bo");toast("Đã tắt chế độ online");render();drVe()}
// Không thấy thư mục Google Drive: thường do ứng dụng Google Drive chưa mở
async function drKhongThay(){const c=await ask("Không thấy thư mục Google Drive",`<p>Mở ứng dụng Google Drive trên máy, chờ đăng nhập xong rồi bấm <b>Thử lại</b>. Sổ trên máy này vẫn dùng bình thường, phần vừa sửa sẽ gửi sau.</p><p>Nếu Google Drive đã chuyển sang thư mục khác thì bấm <b>Chọn lại thư mục</b>.</p>`,[{t:"Đóng",v:0},{t:"Chọn lại thư mục",v:2},{t:"Thử lại",v:1,cls:"primary"}]);if(!c)return;
  if(c===2){try{const r=await drTimKho();if(!r)return;if(!r.so.length){toast("Trong thư mục đó chưa có sổ nào");return}const so=await drChonSo(r.so);if(!so)return;const cu=DR.st.duong;await drKho("mo",so.duong);const o=await drDoc().catch(async e=>{await drKho("mo",cu);throw e});if(thonCode(o.D.S.thon)!==thonCode(S.thon)){await drKho("mo",cu);toast(`Thư mục đó là sổ thôn ${o.D.S.thon}, không phải thôn ${S.thon}`);return}DR.st.duong=so.duong;await drGhi()}catch(e){console.error(e);toast(drLoiChu(e.k,e.message));return}}return drChay(drXem)}
const drHaiThuMuc=()=>ask("Google Drive có 2 thư mục sổ của thôn",`<p>Ngoài thư mục máy này đang dùng, còn có <b>${esc(DR.trung.join(", "))}</b>. Thường là do hai máy cùng bấm đẩy dữ liệu lên, nên mỗi máy đang ghi một nơi.</p><p>Trên máy giữ sổ <b>ít đầy đủ hơn</b>: vào Cài đặt, bấm <b>Tắt online</b>, bật lại và chọn thư mục của máy kia. Xong thì xóa thư mục không dùng trên Google Drive.</p>`,[{t:"Đã hiểu",v:1,cls:"primary"}]);
// Mất thư mục sổ trên Drive (bị xóa): lập lại từ sổ trên máy này
async function drLapLai(){if(!await ask("Lập lại sổ trên Google Drive?",`<p>Không thấy thư mục sổ trên Google Drive. Nếu vừa xóa nhầm, hãy vào <b>Thùng rác</b> của Google Drive khôi phục thư mục, rồi bấm lại nút trạng thái.</p><p>Nếu không còn, có thể lập thư mục mới từ sổ trên máy này (${P.length} người).</p>`,[{t:"Để sau",v:0},{t:"Lập lại từ máy này",v:1,cls:"primary"}]))return;const cu=DR.st;DR.st=null;DR.loi="";await drBat(true,cu.may);if(!drOn()){await drKho("mo",cu.duong);DR.st=cu;DR.loi="mat";drVe()}}

/* ----- Hiện trạng thái ----- */
const drLuc=t=>{if(!t)return"";const d=new Date(t),h=pad(d.getHours())+":"+pad(d.getMinutes());return isoD(d)===isoD(new Date())?"lúc "+h:`lúc ${h} ngày ${pad(d.getDate())}/${pad(d.getMonth()+1)}`};
const drLoiChu=(k,m)=>({mang:"Không có mạng Internet.",khong:"Không thấy thư mục Google Drive trên máy này. Mở ứng dụng Google Drive, chờ đăng nhập xong. Sổ vẫn dùng được, phần vừa sửa sẽ gửi sau.",chua:"Google Drive chưa tải xong bản mới về máy này. Chờ ít phút rồi thử lại.",day:"Ổ đĩa hoặc Google Drive đã hết chỗ chứa.",mat:"Không thấy thư mục sổ trên Google Drive, có thể đã bị xóa.",cho:"Có nhiều thay đổi đang chờ anh chị quyết định."})[k]||("Không đọc, ghi được thư mục Google Drive, phần mềm sẽ tự thử lại. "+(m||""));
function drTT(){if(!drOn())return DR.ban==="gui"?["chay","Đang đẩy dữ liệu lên"]:DR.ban?["chay","Đang xem Google Drive"]:DR.hua?["moi","Đẩy dữ liệu lên Drive"]:["tat","Chuyển sang online"];
  if(DR.loi==="khong")return["canh","Chưa thấy Google Drive"];if(DR.loi==="mat"||DR.loi==="day")return["canh",DR.loi==="day"?"Hết chỗ chứa":"Mất sổ trên Drive"];
  if(DR.ban==="gui")return["chay","Đang gửi lên Drive"+(DR.tien?` (${DR.tien})`:"")];if(DR.ban==="tai"||DR.tien)return["chay","Đang lấy về"+(DR.tien?` (${DR.tien})`:"")];if(DR.moi)return["moi","Cập nhật từ Drive"];
  const c=DR.cho||Object.keys(DR.st.doiAnh).length;if(!DR.mang)return["cho",c?"Mất mạng, có phần chờ gửi":"Mất mạng, sổ vẫn dùng được"];if(DR.loi)return["canh","Chưa đồng bộ được"];if(DR.trung.length)return["canh","Có 2 thư mục sổ"];return c?["cho","Chờ gửi lên Drive"]:["ok","Online, đã khớp Drive"]}
const DR_MAY='<svg class="bi" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M7 18.5h10a4.5 4.5 0 0 0 .6-8.96A6 6 0 0 0 6.1 11 3.8 3.8 0 0 0 7 18.5z"/></svg>';
function drVe(){const b=document.getElementById("drNut");if(!b)return;b.hidden=!drCo()||!DR.ok;if(b.hidden)return;const [k,t]=drTT();b.className="drnut "+k;b.innerHTML=DR_MAY+`<span>${esc(t)}</span>`;b.title=t;b.setAttribute("aria-label",t);
  const d=document.getElementById("drDai"),m=drOn()&&DR.moi&&!DR.ban,h=!drOn()&&DR.hua&&!DR.ban;d.hidden=!m&&!h;if(h)d.innerHTML=`<div><b>Dữ liệu trong máy này chưa lên Google Drive.</b> Đẩy lên xong thì máy khác mới lấy về được.</div><button class="btn primary" data-act="drday">Đẩy dữ liệu lên</button>`;if(m)d.innerHTML=`<div><b>Có bản mới trên Google Drive.</b> ${esc(DR.moi.may||"Máy khác")} vừa sửa sổ ${esc(drLuc(DR.moi.luc))}. Cập nhật xong mới sửa tiếp trên máy này.</div><button class="btn primary" data-act="drcap">Cập nhật</button>`;
  const c=document.getElementById("drThe");if(c)c.outerHTML=drCard()}
function drCard(){if(!drCo())return"";const on=drOn(),[,t]=drTT(),st=DR.st,nA=on?Object.keys((st.goc[0]||{}).anh||{}).length:0;
  return `<div class="card" id="drThe" style="grid-column:1/-1"><h3>Chế độ online (Google Drive)</h3>${on?`<p class="small"><span class="lic ${["moi","canh","cho"].includes(drTT()[0])?"trial":"active"}">${esc(t)}</span></p>
   <div class="kvs small"><p>Thư mục sổ: <b>${esc(st.duong)}</b></p><p>Tên máy này: <b>${esc(st.may)}</b></p><p>Bản đang dùng: <b>số ${(drGoc()||{}).v||"?"}</b>${DR.luc?", "+esc(drLuc(DR.luc)):""} · ${nA} ảnh trên Drive</p></div>
   ${DR.loi?`<p class="small" style="color:var(--red)">${esc(drLoiChu(DR.loi,DR.ly))}</p>`:""}
   <p class="small muted">Sửa trên máy này thì tự gửi lên Google Drive. Máy khác vừa sửa thì hiện nút <b>Cập nhật</b>. Ứng dụng Google Drive phải đang chạy và có mạng thì máy khác mới nhận được. Mất mạng vẫn sửa được, có mạng lại sẽ gửi sau. Không sửa, đổi tên hay chia sẻ thư mục sổ.</p>
   <div class="qrow2" style="margin-top:8px">${DR.moi?'<button class="btn primary" data-act="drcap">Cập nhật</button>':'<button class="btn" data-act="drxem">Kiểm tra bản mới</button>'}<button class="btn" data-act="drmo">Mở thư mục sổ</button><button class="btn" data-act="drtat">Tắt online</button></div>`
  :DR.hua?`<p class="small">Dữ liệu trong máy này <b>chưa lên Google Drive</b>.</p><div class="qrow2" style="margin-top:8px"><button class="btn primary" data-act="drday">Đẩy dữ liệu lên</button><button class="btn" data-act="drbohua">Thôi online</button></div>`
  :`<p class="small">Dùng chung một sổ trên nhiều máy tính: sửa ở máy này, sang máy kia bấm Cập nhật là có. Sổ và ảnh nằm trong một thư mục của Google Drive; mỗi máy cần cài ứng dụng Google Drive và đăng nhập cùng tài khoản.</p><div class="qrow2" style="margin-top:8px"><button class="btn primary" data-act="drbat">Chuyển sang online</button></div>`}</div>`}
// Có bản mới trên Drive thì cập nhật trước rồi mới sửa. Biểu mẫu đang mở dở vẫn lưu được, phần mềm trộn lại khi cập nhật
function drChoSua(){if(!drOn()||!DR.moi||document.getElementById("layer").innerHTML)return true;ask("Cập nhật trước khi sửa",`<p>${esc(DR.moi.may||"Máy khác")} vừa sửa sổ ${esc(drLuc(DR.moi.luc))}. Hãy lấy bản mới trên Google Drive về rồi sửa tiếp.</p>`,[{t:"Để sau",v:0},{t:"Cập nhật",v:1,cls:"primary"}]).then(r=>{if(r)drLayVe()});return false}
function drLayVe(){const f=document.getElementById("pf");if(document.getElementById("layer").innerHTML){if(f&&f._lock)closeLayer();else{toast("Lưu hoặc đóng biểu mẫu đang mở trước khi cập nhật");return}}return drChay(drCapNhat).then(()=>{if(DR.loi)toast(drLoiChu(DR.loi,DR.ly))})}
function drBam1(){if(!drOn())drBat(!!DR.hua);else if(DR.loi==="khong")drKhongThay();else if(DR.loi==="mat")drLapLai();else if(DR.moi)drLayVe();else if(DR.trung.length&&!DR.loi&&!DR.cho)drHaiThuMuc();else{DR.cho=DR.cho||(drGoc()&&drKhac(drGoc().D,drLay()).n?1:0);drChay(drXem).then(()=>{if(!DR.moi&&!DR.loi&&DR.mang)toast("Sổ trên máy này đã khớp với Google Drive")})}}
const DR_ACT={drnut:drBam1,drcap:drLayVe,drxem:drBam1,drbat:()=>drBat(),drday:()=>drBat(true),drbohua:drBoHua,drtat:drTat,drmo:()=>drKho("hien").catch(e=>toast(drLoiChu(e.k,e.message)))};
async function drInit(){if(!drCo()){drVe();return}try{DR.st=await drTx("readonly",s=>s.get("tt"))||null;if(DR.st&&!DR.st.duong)DR.st=null;if(!drOn())DR.hua=await drTx("readonly",s=>s.get("hua"))||null}catch(e){console.error(e);DR.ok=false;return}DR.ok=true;
  if(drOn()){const g=drGoc();for(const k in (DR.st.goc[0]||{}).anh||{})IMG.keys.add(k);DR.cho=g&&(drKhac(g.D,drLay()).n||Object.keys(DR.st.doiAnh).length)?1:0;drChay(drXem)}drVe();
  const nhin=()=>{if(drOn()&&!document.hidden&&!/^(mat|cho)$/.test(DR.loi))drChay(drXem)};setInterval(nhin,20000);addEventListener("focus",nhin);document.addEventListener("visibilitychange",nhin);
  addEventListener("online",()=>setTimeout(nhin,15000));addEventListener("offline",nhin);   // vừa có mạng lại: chờ ứng dụng Google Drive tải bản mới về trước
  // Đóng phần mềm: còn phần chưa gửi thì gửi nốt (bản máy tính chờ tối đa vài giây)
  window.__snkDongBo=async()=>{if(!drOn()||!DR.cho||DR.moi)return;clearTimeout(DR.hen);for(let i=0;DR.ban&&i<50;i++)await drCho(100);await drChay(drGui)}}
