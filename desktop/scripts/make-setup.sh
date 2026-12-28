#!/usr/bin/env bash
# Tạo 2 bộ cài .exe (bản thường, bản dùng thử 30 ngày) – chạy trên Linux hoặc Git Bash (cần makensis).
set -euo pipefail
cd "$(dirname "$0")/.."
VER=$(node -p "require('./package.json').version")
OUT="$PWD/release"; mkdir -p "$OUT"
for KIND in thuong dungthu; do
  if [ "$KIND" = thuong ]; then node scripts/prepare.js; EXTRA=""; else node scripts/prepare.js SoTayTruongThonSo_DungThu30Ngay.html; EXTRA="-DTRIAL"; fi
  rm -rf release/win-unpacked
  npx electron-builder --win dir --x64
  makensis -V2 -DVER="$VER" -DSRC="$PWD/release/win-unpacked" -DICON="$PWD/build/icon.ico" -DOUTDIR="$OUT" $EXTRA installer/setup.nsi
done
ls -la "$OUT"/CaiDat_*.exe
