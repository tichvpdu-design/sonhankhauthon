#!/usr/bin/env bash
# Tạo bộ cài .exe (chưa kích hoạt thì dùng thử tối đa 100 hộ) – chạy trên Linux hoặc Git Bash (cần makensis).
set -euo pipefail
cd "$(dirname "$0")/.."
VER=$(node -p "require('./package.json').version")
OUT="$PWD/release"; mkdir -p "$OUT"
node scripts/prepare.js
rm -rf release/win-unpacked
npx electron-builder --win dir --x64
makensis -V2 -DVER="$VER" -DSRC="$PWD/release/win-unpacked" -DICON="$PWD/build/icon.ico" -DOUTDIR="$OUT" installer/setup.nsi
ls -la "$OUT"/CaiDat_*.exe
