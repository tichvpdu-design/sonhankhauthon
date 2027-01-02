#!/usr/bin/env python3
"""Ghép mã nguồn thành trang giao diện để đóng gói vào ứng dụng Windows (thư mục desktop/).
Chạy: python3 build.py   →  tạo trong dist/ (không đưa vào kho mã):
  SoNhanKhau_Thon.html   giao diện để đóng gói vào bộ cài
  xemthu/                bản xem thử trên web có sẵn 100 hộ giả định (index.html và ảnh), mở bằng điện thoại hoặc máy tính
Tạo bộ cài .exe: xem desktop/HUONGDAN.md
"""
import os,re,shutil
B=os.path.dirname(os.path.abspath(__file__))
rd=lambda p:open(os.path.join(B,p),encoding="utf-8").read()
MODS=["core","lic","ui1","ui2","ui3","ui4","ui5","ui6","anh","excel","thuchi","xuat","log","huongdan","events"]   # thứ tự ghép bắt buộc
XLSX_TAG='<script src="https://cdn.jsdelivr.net/npm/xlsx-js-style@1.2.0/dist/xlsx.bundle.js"></script>'
NACL_TAG='<script src="https://cdn.jsdelivr.net/npm/tweetnacl@1.0.3/nacl.min.js"></script>'
XT_URL="https://tichvpdu-design.github.io/sotaycanbothon/"
XT_MO="Xem thử phần mềm quản lý hộ, nhân khẩu, thu chi cho cán bộ thôn với 100 hộ giả định. Mở được trên điện thoại và máy tính."
XT_HEAD=f"""<title>Sổ tay cán bộ thôn – xem thử</title>
<meta name="description" content="{XT_MO}">
<meta property="og:type" content="website"><meta property="og:title" content="Sổ tay cán bộ thôn – xem thử"><meta property="og:description" content="{XT_MO}">
<meta property="og:url" content="{XT_URL}"><meta property="og:image" content="{XT_URL}xemtruoc.jpg">"""
def build(xemthu=False):
    head=rd("assets/head.html")
    css=rd("assets/fonts.css")+"\n"+rd("assets/extra.css")
    head=head.replace("/*EXTRA-CSS*/\n/*END-EXTRA*/","/*EXTRA-CSS*/\n"+css+"\n/*END-EXTRA*/")
    # Thư viện Excel (425 KB) để dạng chữ, chỉ chạy khi lần đầu xuất hoặc nhập Excel, để mở ứng dụng nhanh và đỡ tốn bộ nhớ
    head=head.replace(XLSX_TAG,'<script type="text/plain" id="xlsxjs">/* xlsx-js-style 1.2.0 – Apache-2.0 */\n'+rd("assets/vendor/xlsx.bundle.js")+"\n</script>\n"
      +"""<script>Object.defineProperty(window,"XLSX",{configurable:true,get(){delete window.XLSX;const t=document.getElementById("xlsxjs"),s=document.createElement("script");s.textContent=t.textContent;document.head.appendChild(s);s.remove();return window.XLSX}});</script>""")
    head=head.replace(NACL_TAG,"<script>/* tweetnacl 1.0.3 – public domain */\n"+rd("assets/vendor/nacl.min.js")+"\n</script>")
    js=f"const XEMTHU={'true' if xemthu else 'false'};\n"+"".join(rd(f"src/{m}.js") for m in (["xemthu"] if xemthu else [])+MODS)
    if xemthu:head=head.replace("<title>Sổ tay cán bộ thôn</title>",XT_HEAD)
    if xemthu:head=re.sub(r'<link [^>]*(googleapis|gstatic)[^>]*>\n',"",head)   # phông đã nhúng sẵn, trang không gọi ra ngoài
    return head+'<script>\n(function(){\n"use strict";\n'+js
os.makedirs(os.path.join(B,"dist"),exist_ok=True)
name="SoNhanKhau_Thon.html"   # chỉ một bản: chưa kích hoạt thì dùng thử tối đa 100 hộ
open(os.path.join(B,"dist",name),"w",encoding="utf-8").write(build()); print("đã tạo dist/"+name)
os.makedirs(os.path.join(B,"dist/xemthu"),exist_ok=True)
open(os.path.join(B,"dist/xemthu/index.html"),"w",encoding="utf-8").write(build(True)); print("đã tạo dist/xemthu/index.html")
# Ảnh của trang Hướng dẫn sử dụng để rời, chỉ đọc khi mở mục có ảnh
for d in ("dist/huongdan","dist/xemthu/huongdan"):shutil.copytree(os.path.join(B,"assets/huongdan"),os.path.join(B,d),dirs_exist_ok=True)
if os.path.exists(os.path.join(B,"assets/xemtruoc.jpg")):shutil.copy(os.path.join(B,"assets/xemtruoc.jpg"),os.path.join(B,"dist/xemthu/xemtruoc.jpg"))   # ảnh hiện khi gửi link qua Zalo, Facebook
