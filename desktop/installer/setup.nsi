; Bộ cài Sổ tay trưởng thôn số – bản ứng dụng (Electron), dữ liệu lưu ra tệp trên máy.
; Dựng: makensis -DVER=1.0.0 -DSRC=<win-unpacked> -DICON=<icon.ico> -DOUTDIR=<thư mục ra> [-DTRIAL] setup.nsi
Unicode true
SetCompressor /SOLID lzma
!include "MUI2.nsh"
!include "LogicLib.nsh"

!ifndef VER
  !define VER "1.0.0"
!endif
!define APPNAME "Sổ tay trưởng thôn số"
!define EXE "SoTayTruongThonSo.exe"
!define REGKEY "Software\Microsoft\Windows\CurrentVersion\Uninstall\SoTayTruongThonSo"
!ifdef TRIAL
  !define KIND " (dùng thử 30 ngày)"
  !define OUTNAME "CaiDat_SoTayTruongThonSo_DungThu30Ngay_${VER}.exe"
!else
  !define KIND ""
  !define OUTNAME "CaiDat_SoTayTruongThonSo_${VER}.exe"
!endif

Name "${APPNAME}"
Caption "${APPNAME} ${VER}${KIND} – Cài đặt"
OutFile "${OUTDIR}/${OUTNAME}"
RequestExecutionLevel user
InstallDir "$LOCALAPPDATA\Programs\SoTayTruongThonSo"
InstallDirRegKey HKCU "${REGKEY}" "InstallLocation"
BrandingText "Giàng Văn Tịch – Ban Xây dựng Đảng xã Y Tý – ĐT, Zalo: 0866047286"

VIProductVersion "${VER}.0"
VIAddVersionKey /LANG=1066 "ProductName" "${APPNAME}"
VIAddVersionKey /LANG=1066 "CompanyName" "Giàng Văn Tịch – Đảng ủy xã Y Tý"
VIAddVersionKey /LANG=1066 "FileDescription" "Cài đặt ${APPNAME}${KIND}"
VIAddVersionKey /LANG=1066 "FileVersion" "${VER}"
VIAddVersionKey /LANG=1066 "ProductVersion" "${VER}"
VIAddVersionKey /LANG=1066 "LegalCopyright" "© 2026 Giàng Văn Tịch"

!define MUI_ICON "${ICON}"
!define MUI_UNICON "${ICON}"
!define MUI_ABORTWARNING
!define MUI_WELCOMEPAGE_TITLE "Cài đặt ${APPNAME} ${VER}${KIND}"
!define MUI_WELCOMEPAGE_TEXT "Sổ tay của trưởng thôn: hộ, nhân khẩu và việc của thôn.$\r$\n$\r$\n• Phần mềm chạy riêng, không cần Chrome, Edge, không cần Internet.$\r$\n• Dữ liệu lưu thành tệp trên máy, tự sao lưu mỗi ngày.$\r$\n• Không cần quyền quản trị. Cài đè bản cũ không mất dữ liệu.$\r$\n• Là phần mềm riêng, không ảnh hưởng đến Sổ nhân khẩu thôn đang có trên máy.$\r$\n$\r$\nTrước khi cài: đóng ứng dụng nếu đang mở.$\r$\n$\r$\nBấm Tiếp để tiếp tục."
!define MUI_FINISHPAGE_TITLE "Cài đặt xong"
!define MUI_FINISHPAGE_TEXT "Biểu tượng “${APPNAME}” đã có trên màn hình nền và trong menu Start.$\r$\n$\r$\nDữ liệu lưu tại: %APPDATA%\SoTayTruongThonSo\DuLieu.$\r$\n$\r$\nHỗ trợ: Giàng Văn Tịch – ĐT, Zalo: 0866047286."
!define MUI_FINISHPAGE_RUN "$INSTDIR\${EXE}"
!define MUI_FINISHPAGE_RUN_TEXT "Mở ${APPNAME}"

!insertmacro MUI_PAGE_WELCOME
!insertmacro MUI_PAGE_DIRECTORY
!insertmacro MUI_PAGE_INSTFILES
!insertmacro MUI_PAGE_FINISH
!insertmacro MUI_UNPAGE_CONFIRM
!insertmacro MUI_UNPAGE_INSTFILES
!insertmacro MUI_LANGUAGE "Vietnamese"

Section "Cài đặt"
  ; Ứng dụng đang mở thì không ghi đè được tệp chạy
  retry:
  ClearErrors
  ${If} ${FileExists} "$INSTDIR\${EXE}"
    Delete "$INSTDIR\${EXE}"
    ${If} ${Errors}
      MessageBox MB_RETRYCANCEL|MB_ICONEXCLAMATION "“${APPNAME}” đang mở. Hãy đóng ứng dụng rồi bấm Thử lại." IDRETRY retry
      Abort
    ${EndIf}
  ${EndIf}
  SetOutPath "$INSTDIR"
  RMDir /r "$INSTDIR\resources"
  RMDir /r "$INSTDIR\locales"
  File /r "${SRC}/*.*"
  File "/oname=SoTayTruongThon.ico" "${ICON}"
  WriteUninstaller "$INSTDIR\GoCaiDat.exe"

  ; Lối tắt
  CreateShortcut "$DESKTOP\${APPNAME}.lnk" "$INSTDIR\${EXE}" "" "$INSTDIR\SoTayTruongThon.ico" 0 SW_SHOWNORMAL "" "${APPNAME} – xã Y Tý"
  CreateDirectory "$SMPROGRAMS\${APPNAME}"
  CreateShortcut "$SMPROGRAMS\${APPNAME}\${APPNAME}.lnk" "$INSTDIR\${EXE}" "" "$INSTDIR\SoTayTruongThon.ico" 0 SW_SHOWNORMAL "" "${APPNAME} – xã Y Tý"
  CreateShortcut "$SMPROGRAMS\${APPNAME}\Gỡ cài đặt.lnk" "$INSTDIR\GoCaiDat.exe"

  WriteRegStr HKCU "${REGKEY}" "DisplayName" "${APPNAME}${KIND}"
  WriteRegStr HKCU "${REGKEY}" "DisplayVersion" "${VER}"
  WriteRegStr HKCU "${REGKEY}" "Publisher" "Giàng Văn Tịch – Đảng ủy xã Y Tý"
  WriteRegStr HKCU "${REGKEY}" "DisplayIcon" "$INSTDIR\SoTayTruongThon.ico"
  WriteRegStr HKCU "${REGKEY}" "InstallLocation" "$INSTDIR"
  WriteRegStr HKCU "${REGKEY}" "UninstallString" '"$INSTDIR\GoCaiDat.exe"'
  WriteRegDWORD HKCU "${REGKEY}" "NoModify" 1
  WriteRegDWORD HKCU "${REGKEY}" "NoRepair" 1
  WriteRegDWORD HKCU "${REGKEY}" "EstimatedSize" 360000
SectionEnd

Section "Uninstall"
  ; Chỉ xóa các tệp của chương trình; KHÔNG xóa dữ liệu (%APPDATA%\SoTayTruongThonSo)
  RMDir /r "$INSTDIR\resources"
  RMDir /r "$INSTDIR\locales"
  !macro DelF F
    Delete "$INSTDIR\${F}"
  !macroend
  !insertmacro DelF "${EXE}"
  !insertmacro DelF "SoTayTruongThon.ico"
  !insertmacro DelF "LICENSE.electron.txt"
  !insertmacro DelF "LICENSES.chromium.html"
  !insertmacro DelF "chrome_100_percent.pak"
  !insertmacro DelF "chrome_200_percent.pak"
  !insertmacro DelF "resources.pak"
  !insertmacro DelF "icudtl.dat"
  !insertmacro DelF "snapshot_blob.bin"
  !insertmacro DelF "v8_context_snapshot.bin"
  !insertmacro DelF "*.dll"
  !insertmacro DelF "vk_swiftshader_icd.json"
  !insertmacro DelF "GoCaiDat.exe"
  RMDir "$INSTDIR"
  Delete "$DESKTOP\${APPNAME}.lnk"
  RMDir /r "$SMPROGRAMS\${APPNAME}"
  DeleteRegKey HKCU "${REGKEY}"
  MessageBox MB_ICONINFORMATION "Đã gỡ ${APPNAME}.$\r$\nDữ liệu sổ vẫn được giữ tại %APPDATA%\SoTayTruongThonSo\DuLieu (cài lại là dùng tiếp)."
SectionEnd
