#!/usr/bin/env python3
"""Dựng ứng dụng Sổ nhân khẩu thôn từ mã nguồn.
Chạy: python3 build.py   →  tạo trong thư mục dist/:
  SoNhanKhau_Thon.html               bản cài trên máy (nhúng thư viện, phông; chạy không cần Internet)
  SoNhanKhau_Thon_DungThu30Ngay.html bản dùng thử 30 ngày (nhúng đầy đủ)
  SoNhanKhau_Thon_web.html           bản chạy trên mạng (thư viện tải từ CDN, không nhúng phông)
"""
import os
B=os.path.dirname(os.path.abspath(__file__))
rd=lambda p:open(os.path.join(B,p),encoding="utf-8").read()
MODS=["core","lic","ui1","ui2","ui3","ui4","ui5","ui6","anh","excel","log","events"]   # thứ tự ghép bắt buộc
XLSX_TAG='<script src="https://cdn.jsdelivr.net/npm/xlsx-js-style@1.2.0/dist/xlsx.bundle.js"></script>'
NACL_TAG='<script src="https://cdn.jsdelivr.net/npm/tweetnacl@1.0.3/nacl.min.js"></script>'
def build(offline=True,trial_days=0):
    head=rd("assets/head.html")
    css=(rd("assets/fonts.css")+"\n" if offline else "")+rd("assets/extra.css")
    head=head.replace("/*EXTRA-CSS*/\n/*END-EXTRA*/","/*EXTRA-CSS*/\n"+css+"\n/*END-EXTRA*/")
    if offline:
        head=head.replace(XLSX_TAG,"<script>/* xlsx-js-style 1.2.0 – Apache-2.0 */\n"+rd("assets/vendor/xlsx.bundle.js")+"\n</script>")
        head=head.replace(NACL_TAG,"<script>/* tweetnacl 1.0.3 – public domain */\n"+rd("assets/vendor/nacl.min.js")+"\n</script>")
    js="".join(rd(f"src/{m}.js") for m in MODS)
    if trial_days:
        assert js.count("const TRIAL_TIME=0;")==1
        js=js.replace("const TRIAL_TIME=0;",f"const TRIAL_TIME={trial_days};")
    return head+'<script>\n(function(){\n"use strict";\n'+js
os.makedirs(os.path.join(B,"dist"),exist_ok=True)
for name,kw in [("SoNhanKhau_Thon.html",{}),("SoNhanKhau_Thon_DungThu30Ngay.html",{"trial_days":30}),("SoNhanKhau_Thon_web.html",{"offline":False})]:
    open(os.path.join(B,"dist",name),"w",encoding="utf-8").write(build(**kw)); print("đã tạo dist/"+name)
