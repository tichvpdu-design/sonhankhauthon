/* ===== DÙNG CHUNG TỆP VỚI SỔ NHÂN KHẨU THÔN =====
   Hai phần mềm giữ sổ riêng, đọc được Excel và tệp sao lưu .json của nhau.
   Sổ nhân khẩu thôn không có các mục dưới đây và bỏ mất khi sửa hộ, nên lấy tệp về phải giữ lại mục đang có. */
const HRIENG=["dienTich","xuLyRac","chiSo12","datRuong","datNuong","datRung","trau","bo","ngua","de","lon","giaCam","cho","gdvh"];
function giuRieng(cu,moi){let n=0;for(const h in moi){const a=cu[h];if(!a)continue;let co=0;for(const k of HRIENG)if(!(k in moi[h])&&a[k]!=null&&a[k]!==""){moi[h][k]=a[k];co=1}n+=co}return n}
const cungThon=o=>norm(o.thon)===norm(S.thon)&&norm(o.xa)===norm(S.xa);
const luc=t=>{const m=String(t).match(/^(\d+)\/(\d+)\/(\d+) (.*)$/);return m?m[3]+m[2]+m[1]+m[4]:""};
// Người này đã có trong danh sách chưa. Hai người ghi trùng số căn cước thì so thêm họ tên
const nguoiTrung=(L,x)=>{const m=imgMatch(L,x);if(m)return m;const t=norm(x.hoTen);return L.find(p=>norm(p.hoTen)===t&&(x.soDinhDanh&&p.soDinhDanh===x.soDinhDanh||p.maHo===x.maHo&&p.ngaySinh===x.ngaySinh))||null};
// Ghép sổ lấy từ Sổ nhân khẩu thôn với phần riêng của Sổ tay: việc thôn, vật nuôi, đất đai, mã kích hoạt, nhật ký
function ghepSo(o){const n={...o,S:{...S,...(o.S||{})},HH:o.HH||{}};if(!(n.S.lic&&n.S.lic.code)&&S.lic)n.S.lic=S.lic;giuRieng(HH,n.HH);
  const L=Array.isArray(o.LOG)?o.LOG:[],co=new Set(L.map(x=>JSON.stringify([x.t,x.a,x.ten,x.ct])));
  n.LOG=L.concat(LOG.filter(x=>!co.has(JSON.stringify([x.t,x.a,x.ten,x.ct])))).sort((a,b)=>luc(a.t)<luc(b.t)?-1:luc(a.t)>luc(b.t)?1:0);
  n.LOG=n.LOG.concat([{t:nowStr(),a:"Lấy sổ từ Sổ nhân khẩu thôn",ho:"",ten:"",ct:o.P.length+" người"}]).slice(-LOG_MAX);return n}
// Những gì chỉ có ở sổ này, lấy tệp về là mất: nói trước cho người dùng biết
function seMat(o){const bi=Object.fromEntries(o.P.map(p=>[p.id,p]));let moi=0;const chi=P.filter(p=>{if(isArch(p))return false;const q=bi[p.id]||nguoiTrung(o.P,p);if(!q)return true;const a=toDate(p.capNhat),b=toDate(q.capNhat);if(a&&(!b||a>b))moi++;return false});return{chi,moi}}
const canhMat=o=>{const {chi,moi}=seMat(o);return chi.length||moi?`<p class="canh vang">${hinh("baodong")}<span>${[chi.length?`<b>${chi.length} người</b> chỉ có ở sổ này: ${esc(chi.slice(0,4).map(p=>p.hoTen).join(", "))}${chi.length>4?"…":""}`:"",moi?`<b>${moi} người</b> ở sổ này ghi sau tệp`:""].filter(Boolean).join(". ")}. Lấy tệp về thì mất những chỗ đó.</span></p>`:""};
const theChung=()=>the("excel","Dùng chung với Sổ nhân khẩu thôn",`<p>Mỗi phần mềm giữ một sổ riêng. Ghi ở bên này xong thì chép tệp sang bên kia.</p><div class="nuts doc"><button class="nut" data-a="luuChung">Lưu tệp để mở ở Sổ nhân khẩu thôn</button>${IMG.keys.size?'<button class="nut" data-a="anhChung">Lưu ảnh để mở ở Sổ nhân khẩu thôn</button>':""}<label class="nut">Lấy tệp của Sổ nhân khẩu thôn<input type="file" accept=".json,.xlsx,.xls" data-doi="layChung"></label></div><p class="chua">Ở Sổ nhân khẩu thôn, bấm menu <b>Tệp</b>: chọn “Khôi phục từ bản sao lưu” để mở tệp lấy từ đây, chọn “Sao lưu dữ liệu ra tệp” để lưu tệp mang sang đây.</p>`);
Object.assign(LAM,{
 luuChung(){luuSo();taiVe(new Blob([JSON.stringify({[LKEY]:localStorage.getItem(LKEY)})],{type:"application/json"}),`SoNhanKhau_${hoPrefix()}_${todayISO}.json`);logAct("Lưu tệp cho Sổ nhân khẩu thôn","","",P.length+" người");luuSo();draw();toast("Đã lưu tệp. Mở Sổ nhân khẩu thôn, vào menu Tệp để lấy.")},
 async anhChung(){try{const parts=['{"loai":"anh-so-nhan-khau","v":1,"items":['];let n=0;for(const p of P)for(const k in ANHK)if(imgHas(p.id,k)){const v=await IMGS.get(p.id+"."+k);if(!ANH_RE.test(v||""))throw new Error("Ảnh lỗi: "+p.hoTen);parts.push((n++?",":"")+JSON.stringify({id:p.id,k,maHo:p.maHo,hoTen:p.hoTen,ngaySinh:p.ngaySinh,soDinhDanh:p.soDinhDanh||"",anh:v}))}
  if(!n)return toast("Sổ chưa có ảnh nào");parts.push("]}");taiVe(new Blob(parts,{type:"application/json"}),`Anh_SoNhanKhau_${hoPrefix()}_${todayISO}.json`);logAct("Lưu ảnh cho Sổ nhân khẩu thôn","","",n+" ảnh");luuSo();draw();toast(`Đã lưu ${n} ảnh`)}catch(e){console.error(e);toast("Chưa lưu được ảnh. Hãy thử lại.")}},
 layChung(t){const f=t.files[0];return LAM[f&&/\.xlsx?$/i.test(f.name)?"nhapExcel":"layLai"](t)}});
