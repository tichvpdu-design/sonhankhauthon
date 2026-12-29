; Bộ cài Sổ tay cán bộ thôn (tên cũ: Sổ nhân khẩu thôn) – bản ứng dụng (Electron), dữ liệu lưu ra tệp trên máy.
; Dựng: makensis -DVER=4.9.1 -DSRC=<win-unpacked> -DICON=<icon.ico> -DOUTDIR=<thư mục ra> [-DTRIAL] setup.nsi
Unicode true
SetCompressor /SOLID lzma
!include "MUI2.nsh"
!include "LogicLib.nsh"

!ifndef VER
  !define VER "4.9.1"
!endif
!define APPNAME "Sổ tay cán bộ thôn"
!define TENCU "Sổ nhân khẩu thôn"   ; tên trước 4.9.0: chỉ để dọn lối tắt cũ. Thư mục cài, tệp chạy, khóa gỡ cài đặt, thư mục dữ liệu giữ tên cũ
!define EXE "SoNhanKhauThon.exe"
!define REGKEY "Software\Microsoft\Windows\CurrentVersion\Uninstall\SoNhanKhauThon"
!ifdef TRIAL
  !define KIND " (dùng thử 30 ngày)"
  !define OUTNAME "CaiDat_SoTayCanBoThon_DungThu30Ngay_${VER}.exe"
!else
  !define KIND ""
  !define OUTNAME "CaiDat_SoTayCanBoThon_${VER}.exe"
!endif

Name "${APPNAME}"
Caption "${APPNAME} ${VER}${KIND} – Cài đặt"
OutFile "${OUTDIR}/${OUTNAME}"
RequestExecutionLevel user
InstallDir "$LOCALAPPDATA\Programs\SoNhanKhauThon"
InstallDirRegKey HKCU "${REGKEY}" "InstallLocation"
BrandingText "Giàng Văn Tịch – ĐT, Zalo: 0866047286"

VIProductVersion "${VER}.0"
VIAddVersionKey /LANG=1066 "ProductName" "${APPNAME}"
VIAddVersionKey /LANG=1066 "CompanyName" "Giàng Văn Tịch"
VIAddVersionKey /LANG=1066 "FileDescription" "Cài đặt ${APPNAME}${KIND}"
VIAddVersionKey /LANG=1066 "FileVersion" "${VER}"
VIAddVersionKey /LANG=1066 "ProductVersion" "${VER}"
VIAddVersionKey /LANG=1066 "LegalCopyright" "© 2026 Giàng Văn Tịch"

!define MUI_ICON "${ICON}"
!define MUI_UNICON "${ICON}"
!define MUI_ABORTWARNING
!define MUI_WELCOMEPAGE_TITLE "Cài đặt ${APPNAME} ${VER}${KIND}"
!define MUI_WELCOMEPAGE_TEXT "Ứng dụng quản lý hộ, nhân khẩu, thu chi của thôn. Tên cũ: ${TENCU}.$\r$\n$\r$\n• Phần mềm chạy riêng, không cần Chrome, Edge, không cần Internet.$\r$\n• Dữ liệu lưu thành tệp trên máy, tự sao lưu mỗi ngày.$\r$\n• Không cần quyền quản trị. Cài đè bản cũ không mất dữ liệu đã lưu trong ứng dụng.$\r$\n$\r$\nTrước khi cài: đóng ứng dụng nếu đang mở.$\r$\n$\r$\nBấm Tiếp để tiếp tục."
!define MUI_FINISHPAGE_TITLE "Cài đặt xong"
!define MUI_FINISHPAGE_TEXT "Biểu tượng “${APPNAME}” đã có trên màn hình nền và trong menu Start.$\r$\n$\r$\nDữ liệu lưu tại: %APPDATA%\SoNhanKhauThon\DuLieu (menu Tệp → Mở thư mục dữ liệu).$\r$\n$\r$\nHỗ trợ: Giàng Văn Tịch – ĐT, Zalo: 0866047286."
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
  File "/oname=SoNhanKhau.ico" "${ICON}"
  WriteUninstaller "$INSTDIR\GoCaiDat.exe"

  ; Lối tắt; bỏ lối tắt mang tên cũ
  Delete "$DESKTOP\${TENCU}.lnk"
  RMDir /r "$SMPROGRAMS\${TENCU}"
  CreateShortcut "$DESKTOP\${APPNAME}.lnk" "$INSTDIR\${EXE}" "" "$INSTDIR\SoNhanKhau.ico" 0 SW_SHOWNORMAL "" "${APPNAME}"
  CreateDirectory "$SMPROGRAMS\${APPNAME}"
  CreateShortcut "$SMPROGRAMS\${APPNAME}\${APPNAME}.lnk" "$INSTDIR\${EXE}" "" "$INSTDIR\SoNhanKhau.ico" 0 SW_SHOWNORMAL "" "${APPNAME}"
  CreateShortcut "$SMPROGRAMS\${APPNAME}\Gỡ cài đặt.lnk" "$INSTDIR\GoCaiDat.exe"

  WriteRegStr HKCU "${REGKEY}" "DisplayName" "${APPNAME}${KIND}"
  WriteRegStr HKCU "${REGKEY}" "DisplayVersion" "${VER}"
  WriteRegStr HKCU "${REGKEY}" "Publisher" "Giàng Văn Tịch"
  WriteRegStr HKCU "${REGKEY}" "DisplayIcon" "$INSTDIR\SoNhanKhau.ico"
  WriteRegStr HKCU "${REGKEY}" "InstallLocation" "$INSTDIR"
  WriteRegStr HKCU "${REGKEY}" "UninstallString" '"$INSTDIR\GoCaiDat.exe"'
  WriteRegDWORD HKCU "${REGKEY}" "NoModify" 1
  WriteRegDWORD HKCU "${REGKEY}" "NoRepair" 1
  WriteRegDWORD HKCU "${REGKEY}" "EstimatedSize" 360000
SectionEnd

Section "Uninstall"
  ; Chỉ xóa các tệp của chương trình; KHÔNG xóa dữ liệu (%APPDATA%\SoNhanKhauThon)
  RMDir /r "$INSTDIR\resources"
  RMDir /r "$INSTDIR\locales"
  RMDir /r "$INSTDIR\UngDung"
  !macro DelF F
    Delete "$INSTDIR\${F}"
  !macroend
  !insertmacro DelF "${EXE}"
  !insertmacro DelF "SoNhanKhau.ico"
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
  MessageBox MB_ICONINFORMATION "Đã gỡ ${APPNAME}.$\r$\nDữ liệu sổ vẫn được giữ tại %APPDATA%\SoNhanKhauThon\DuLieu (cài lại là dùng tiếp)."
SectionEnd
