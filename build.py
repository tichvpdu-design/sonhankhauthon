#!/usr/bin/env python3
"""Ghép mã nguồn thành trang giao diện để đóng gói vào ứng dụng Windows (thư mục desktop/).
Chạy: python3 build.py   →  tạo tệp trung gian trong dist/ (không phát hành, không đưa lên GitHub):
  SoNhanKhau_Thon.html               giao diện bản thường
  SoNhanKhau_Thon_DungThu30Ngay.html giao diện bản dùng thử 30 ngày
Tạo bộ cài .exe: xem desktop/HUONGDAN.md
"""
import os,json
B=os.path.dirname(os.path.abspath(__file__))
rd=lambda p:open(os.path.join(B,p),encoding="utf-8").read()
MODS=["core","lic","ui1","ui2","ui3","ui4","ui5","ui6","anh","excel","thuchi","log","drive","events"]   # thứ tự ghép bắt buộc
XLSX_TAG='<script src="https://cdn.jsdelivr.net/npm/xlsx-js-style@1.2.0/dist/xlsx.bundle.js"></script>'
NACL_TAG='<script src="https://cdn.jsdelivr.net/npm/tweetnacl@1.0.3/nacl.min.js"></script>'
def build(trial_days=0,gg=""):
    head=rd("assets/head.html")
    css=rd("assets/fonts.css")+"\n"+rd("assets/extra.css")
    head=head.replace("/*EXTRA-CSS*/\n/*END-EXTRA*/","/*EXTRA-CSS*/\n"+css+"\n/*END-EXTRA*/")
    head=head.replace(XLSX_TAG,"<script>/* xlsx-js-style 1.2.0 – Apache-2.0 */\n"+rd("assets/vendor/xlsx.bundle.js")+"\n</script>")
    head=head.replace(NACL_TAG,"<script>/* tweetnacl 1.0.3 – public domain */\n"+rd("assets/vendor/nacl.min.js")+"\n</script>")
    js="".join(rd(f"src/{m}.js") for m in MODS)
    if gg:
        assert js.count('const GGWEB="";')==1
        js=js.replace('const GGWEB="";','const GGWEB='+json.dumps(gg)+';')
    if trial_days:
        assert js.count("const TRIAL_TIME=0;")==1
        js=js.replace("const TRIAL_TIME=0;",f"const TRIAL_TIME={trial_days};")
    return head+'<script>\n(function(){\n"use strict";\n'+js
os.makedirs(os.path.join(B,"dist"),exist_ok=True)
for name,kw in [("SoNhanKhau_Thon.html",{}),("SoNhanKhau_Thon_DungThu30Ngay.html",{"trial_days":30})]:
    open(os.path.join(B,"dist",name),"w",encoding="utf-8").write(build(**kw)); print("đã tạo dist/"+name)
# Bản máy tính bảng, điện thoại (dist/web): cùng giao diện, mở bằng trình duyệt, đồng bộ qua Google Drive, chạy được khi mất mạng.
# Chỉ dựng khi google.json đã có mã ứng dụng Google cho bản web.
GW=os.environ.get("GOOGLE_WEB_ID") or json.load(open(os.path.join(B,"google.json"),encoding="utf-8"))["web"]["id"]
if GW:
    import re,shutil,hashlib
    W=os.path.join(B,"dist","web"); os.makedirs(W,exist_ok=True)
    html=re.sub(r'<link[^>]+(fonts\.googleapis\.com|fonts\.gstatic\.com)[^>]*>\s*','',build(gg=GW))
    csp="default-src 'self' 'unsafe-inline' data: blob:; connect-src 'self' https://www.googleapis.com; form-action 'none'; base-uri 'none'; object-src 'none'"
    head=rd("assets/web/dau.html").replace("{CSP}",csp)
    html=re.sub(r'(<meta[^>]*charset[^>]*>)',lambda m:m.group(1)+"\n"+head,html,count=1)
    open(os.path.join(W,"index.html"),"w",encoding="utf-8").write(html)
    sw=rd("assets/web/sw.js").replace("{BAN}",hashlib.sha256(html.encode()).hexdigest()[:12])
    open(os.path.join(W,"sw.js"),"w",encoding="utf-8").write(sw)
    for f in ("manifest.webmanifest","bieutuong-192.png","bieutuong-512.png"): shutil.copy(os.path.join(B,"assets/web",f),W)
    print("đã tạo dist/web (bản máy tính bảng)")
