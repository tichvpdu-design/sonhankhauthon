#!/usr/bin/env bash
# Tạo bộ cài .exe (chưa kích hoạt thì dùng thử tối đa 100 hộ) – chạy trên Linux hoặc Git Bash (cần makensis).
set -euo pipefail
cd "$(dirname "$0")/.."
SO=$(node -p "require('./package.json').version")   # dạng 2027.1.0, chỉ dùng cho thông tin tệp
VER=$(node phienban.js)                            # dạng 2027.01, hiện cho người dùng
OUT="$PWD/release"; mkdir -p "$OUT"
node scripts/prepare.js
rm -rf release/win-unpacked
npx electron-builder --win dir --x64
makensis -V2 -DVER="$VER" -DSO="$SO" -DSRC="$PWD/release/win-unpacked" -DICON="$PWD/build/icon.ico" -DOUTDIR="$OUT" installer/setup.nsi
ls -la "$OUT"/CaiDat_*.exe
