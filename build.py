#!/usr/bin/env python3
"""Ghép mã nguồn thành trang giao diện để đóng gói vào ứng dụng Windows (thư mục desktop/).
Chạy: python3 build.py   →  tạo tệp trung gian trong dist/ (không phát hành, không đưa lên GitHub):
  SoNhanKhau_Thon.html               giao diện bản thường
  SoNhanKhau_Thon_DungThu30Ngay.html giao diện bản dùng thử 30 ngày
Tạo bộ cài .exe: xem desktop/HUONGDAN.md
"""
import os,shutil
B=os.path.dirname(os.path.abspath(__file__))
rd=lambda p:open(os.path.join(B,p),encoding="utf-8").read()
MODS=["core","lic","ui1","ui2","ui3","ui4","ui5","ui6","anh","excel","thuchi","xuat","log","huongdan","events"]   # thứ tự ghép bắt buộc
XLSX_TAG='<script src="https://cdn.jsdelivr.net/npm/xlsx-js-style@1.2.0/dist/xlsx.bundle.js"></script>'
NACL_TAG='<script src="https://cdn.jsdelivr.net/npm/tweetnacl@1.0.3/nacl.min.js"></script>'
def build():
    head=rd("assets/head.html")
    css=rd("assets/fonts.css")+"\n"+rd("assets/extra.css")
    head=head.replace("/*EXTRA-CSS*/\n/*END-EXTRA*/","/*EXTRA-CSS*/\n"+css+"\n/*END-EXTRA*/")
    # Thư viện Excel (425 KB) để dạng chữ, chỉ chạy khi lần đầu xuất hoặc nhập Excel, để mở ứng dụng nhanh và đỡ tốn bộ nhớ
    head=head.replace(XLSX_TAG,'<script type="text/plain" id="xlsxjs">/* xlsx-js-style 1.2.0 – Apache-2.0 */\n'+rd("assets/vendor/xlsx.bundle.js")+"\n</script>\n"
      +"""<script>Object.defineProperty(window,"XLSX",{configurable:true,get(){delete window.XLSX;const t=document.getElementById("xlsxjs"),s=document.createElement("script");s.textContent=t.textContent;document.head.appendChild(s);s.remove();return window.XLSX}});</script>""")
    head=head.replace(NACL_TAG,"<script>/* tweetnacl 1.0.3 – public domain */\n"+rd("assets/vendor/nacl.min.js")+"\n</script>")
    js="".join(rd(f"src/{m}.js") for m in MODS)
    return head+'<script>\n(function(){\n"use strict";\n'+js
os.makedirs(os.path.join(B,"dist"),exist_ok=True)
name="SoNhanKhau_Thon.html"   # chỉ một bản: chưa kích hoạt thì dùng thử tối đa 100 hộ
open(os.path.join(B,"dist",name),"w",encoding="utf-8").write(build()); print("đã tạo dist/"+name)
# Ảnh của trang Hướng dẫn sử dụng để rời, chỉ đọc khi mở mục có ảnh
shutil.copytree(os.path.join(B,"assets/huongdan"),os.path.join(B,"dist/huongdan"),dirs_exist_ok=True)
