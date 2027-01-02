/* ---------- Bản xem thử trên web (chỉ ghép vào dist/xemthu/index.html, không có trong bộ cài) ---------- */
// 100 hộ giả định, chỉ nằm trong bộ nhớ của trang: không ghi gì vào trình duyệt, không gửi đi đâu, tải lại trang là về như đầu.
// Che localStorage của trình duyệt bằng bộ nhớ tạm, nên các mô-đun khác giữ nguyên cách lưu.
const XT_HO=100,XT_THEM=20,XT_TAI="https://github.com/tichvpdu-design/sonhankhauthon/releases/latest";
const XTM=new Map(),localStorage={getItem:k=>XTM.has(k)?XTM.get(k):null,setItem:(k,v)=>{XTM.set(k,String(v))},removeItem:k=>{XTM.delete(k)}};
const XTA=new Map(),XTIMG={keys:async()=>[...XTA.keys()],get:async k=>XTA.get(k),set:async(k,v)=>{XTA.set(k,v)},del:async k=>{XTA.delete(k)}};
function xtNap(){
  Object.assign(S,{thon:"Mẫu",xa:"Mẫu",tinh:"Lào Cai",firstUse:todayStr});
  const codes=Array.from({length:XT_HO},(_,i)=>fmtHo(i+1)),{L,H}=demoBuild(codes);
  // Trang công khai: đổi số điện thoại, số định danh, số thẻ sang dãy không cấp cho ai; số cố ý nhập sai, nhập trùng vẫn giữ tình huống
  const M={};let n=0;const so=(v,f)=>M[v]||(M[v]=f(String(++n).padStart(4,"0")));
  for(const p of L){
    if(/^0\d{9}$/.test(p.dienThoai||""))p.dienThoai=so(p.dienThoai,k=>"090000"+k);
    if(/^\d{12}$/.test(p.soDinhDanh||""))p.soDinhDanh=so(p.soDinhDanh,k=>p.soDinhDanh.slice(0,6)+"99"+k);
    if(p.bhytMa)p.bhytMa=so(p.bhytMa,k=>p.bhytMa.slice(0,5)+"000000"+k);
    if(p.soTheDang)p.soTheDang=so(p.soTheDang,k=>"00000"+k)}
  P=L;HH=H;refreshPL();xtThuChi();LOG=[];logAct("Mở bản xem thử","","",`${XT_HO} hộ, ${L.length} nhân khẩu – dữ liệu giả định`);HO.sel=codes[0]}
// Thu, chi mẫu: năm ngoái đủ cả năm, năm nay chia đều từ đầu năm đến hôm nay
function xtThuChi(){const N=CY-1,dau=new Date(CY,0,1),hn=new Date(CY,TODAY.getMonth(),TODAY.getDate()),qua=Math.max(0,Math.round((hn-dau)/864e5)),nay=t=>fmtD(new Date(CY,0,1+Math.round(qua*t)));
  TC.ql=[{ten:"Quỹ thôn",dau:"3500000"},{ten:"Quỹ khuyến học",dau:"1200000"}];
  const ghi=(loai,tien,ngay,nd,nguoi,quy)=>TC.quy.push({id:uid(),loai,tien:String(tien),nd,ngay,nguoi,quy:quy||"Quỹ thôn",so:tcSoPhieu(loai,ngay)});
  const gop=(ten,cach,muc,lap,han,quy,nop)=>{const g={id:uid(),ten,quy,cach,muc,han,hop:lap,ghi:"",lap};Object.assign(g,tcTinh(g,["Hộ nghèo","Hộ cận nghèo"]));TC.gop.push(g);
    Object.keys(g.ds).filter(h=>!g.mien[h]).forEach((h,i)=>{const x=nop(i);if(x)TC.quy.push({id:uid(),loai:"Thu",tien:String(Math.round(g.ds[h].t*x[0])),nd:ten,ngay:x[1],nguoi:hoName(h),quy,so:tcSoPhieu("Thu",x[1]),gop:g.id,ho:h})})};
  ghi("Thu",2000000,"10/02/"+N,"Ủng hộ làm đường","Nhà hảo tâm");ghi("Chi",1200000,"15/03/"+N,"Mua loa cho nhà văn hóa","Cửa hàng điện máy");
  gop("Quỹ thôn năm "+N,"khau",20000,"12/01/"+N,"31/12/"+N,"Quỹ thôn",i=>[1,`${pad(5+i%20)}/${pad(4+i%5)}/${N}`]);
  ghi("Chi",850000,"20/05/"+N,"Sửa mái nhà văn hóa","Thợ sửa");ghi("Chi",600000,"01/06/"+N,"Quà cho thiếu nhi","Chi đoàn thôn");ghi("Chi",1500000,"18/11/"+N,"Ngày hội Đại đoàn kết","Ban công tác Mặt trận thôn");
  ghi("Thu",1000000,nay(0),"Ủng hộ quỹ khuyến học","Nhà hảo tâm","Quỹ khuyến học");
  gop("Quỹ khuyến học năm "+CY,"ho",50000,nay(0),"31/12/"+CY,"Quỹ khuyến học",i=>i%3===2?null:[i%10===4?.5:1,nay(Math.min(1,.2+i/80))]);
  ghi("Chi",450000,nay(1),"Thưởng học sinh giỏi","Chi hội khuyến học","Quỹ khuyến học");
  try{localStorage.setItem(TCKEY,JSON.stringify(TC))}catch(_){}}
// Thẻ giới thiệu ở đầu trang Tổng quan
const xtThe=()=>`<section class="xt"><div><h2>Đang xem thử với ${XT_HO} hộ giả định</h2><p>Cứ bấm, sửa, thêm thoải mái. Thay đổi chỉ nằm trong trang này, tải lại trang là về như đầu. Đừng nhập thông tin thật của bà con.</p></div>
  <div class="xtn">${[["ho","Mở sổ một hộ"],["nk","Tìm, lọc người"],["g:hoc","Việc cần làm"],["tc","Thu, chi của thôn"],["hd","Xem hướng dẫn"]].map(([r,t])=>`<button type="button" class="btn" data-act="go" data-r="${r}">${t}</button>`).join("")}</div>
  <p class="xtt">Dùng thật cho thôn thì cài trên máy tính Windows 10, 11, miễn phí đến 100 hộ. <a href="${XT_TAI}" target="_blank" rel="noopener">Tải bản cài</a></p></section>`;
const xtTaiThe=()=>`<div class="card" id="licCard"><h3>Dùng thật cho thôn</h3><p class="small">Đây là bản xem thử, thay đổi không được lưu lại. Bản cài trên máy tính Windows lưu dữ liệu ngay trên máy của thôn, miễn phí đến 100 hộ.</p><div class="bar2"><a class="btn primary" href="${XT_TAI}" target="_blank" rel="noopener">Tải bản cài</a><button class="btn" data-act="go" data-r="lh">Liên hệ hỗ trợ</button></div></div>`;
const xtData=()=>`<div class="card"><h3>Nhập từ Excel, sao lưu</h3><p class="small muted">Bản xem thử không nhận tệp, để không ai lỡ đưa danh sách thật của thôn lên đây. Bản cài trên máy tính có đủ: nhập từ Excel, tự cập nhật tệp Excel, sao lưu và khôi phục dữ liệu, ảnh.</p><div class="bar2"><a class="btn primary" href="${XT_TAI}" target="_blank" rel="noopener">Tải bản cài</a></div></div>
  <div class="card"><h3>Làm lại từ đầu</h3><p class="small muted">Bỏ mọi thay đổi vừa thử, về lại ${XT_HO} hộ ban đầu.</p><button class="btn" data-act="xtlai">Về như đầu</button></div>`;
// Nút quay lại của điện thoại: đóng hộp đang mở, biểu mẫu, menu, rồi về trang Tổng quan; ở Tổng quan mới rời trang
function xtLui(){let co=false;const dat=()=>{try{history.pushState({xt:1},"");co=true}catch(_){}};
  addEventListener("click",()=>{if(!co)dat()},true);
  addEventListener("popstate",()=>{co=false;const D=[...document.querySelectorAll(".dlgwrap")].pop();
    if(D){(D.querySelector(".acts")||D).dispatchEvent(new KeyboardEvent("keydown",{key:"Escape",bubbles:true}));if(D.isConnected)D.click()}
    else if(document.getElementById("layer").innerHTML)pfBack();
    else if(document.body.classList.contains("nav-open"))document.body.classList.remove("nav-open");
    else if(route!=="home")go("home");else return;
    dat()})}
