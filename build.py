#!/usr/bin/env python3
"""Ghép mã nguồn thành trang giao diện để đóng gói vào ứng dụng Windows (thư mục desktop/).
Chạy: python3 build.py   →  tạo tệp trung gian trong dist/ (không phát hành, không đưa lên GitHub):
  SoTayTruongThonSo.html               bản thường
  SoTayTruongThonSo_DungThu30Ngay.html bản dùng thử 30 ngày
Tạo bộ cài .exe: xem desktop/HUONGDAN.md
"""
import os
B=os.path.dirname(os.path.abspath(__file__))
rd=lambda p:open(os.path.join(B,p),encoding="utf-8").read()
# Thứ tự ghép bắt buộc: phần sau dùng hằng số của phần trước
MODS=["nen","banquyen","nhatky","anh","truong","khung","viec","doi","trang","danhsach","sothon","in","excel","thu","caidat","dungchung","chay"]
def build(trial_days=0):
    js="\n".join(rd(f"src/{m}.js") for m in MODS)
    if trial_days:
        assert js.count("const TRIAL_TIME=0;")==1
        js=js.replace("const TRIAL_TIME=0;",f"const TRIAL_TIME={trial_days};")
    return f"""<!DOCTYPE html>
<html lang="vi">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<title>Sổ tay trưởng thôn số</title>
<style>
{rd("assets/fonts.css")}
{rd("assets/giaodien.css")}
</style>
<script>/* xlsx-js-style 1.2.0 – Apache-2.0 */
{rd("assets/vendor/xlsx.bundle.js")}
</script>
<script>/* tweetnacl 1.0.3 – public domain */
{rd("assets/vendor/nacl.min.js")}
</script>
</head>
<body>
<div id="app"></div>
<script>
(function(){{
"use strict";
{js}
}})();
</script>
</body>
</html>
"""
os.makedirs(os.path.join(B,"dist"),exist_ok=True)
for name,days in [("SoTayTruongThonSo.html",0),("SoTayTruongThonSo_DungThu30Ngay.html",30)]:
    open(os.path.join(B,"dist",name),"w",encoding="utf-8").write(build(days)); print("đã tạo dist/"+name)
