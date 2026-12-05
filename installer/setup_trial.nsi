Unicode true
SetCompressor /SOLID lzma
!include "MUI2.nsh"
!include "FileFunc.nsh"
!include "WordFunc.nsh"
!include "LogicLib.nsh"

!define APPNAME "Sổ nhân khẩu thôn"
!define VER "4.7.1"
!define REGKEY "Software\Microsoft\Windows\CurrentVersion\Uninstall\SoNhanKhauThon"

Name "${APPNAME}"
Caption "${APPNAME} ${VER} – Cài đặt bản dùng thử 30 ngày"
OutFile "CaiDat_SoNhanKhauThon_${VER}_DungThu30Ngay.exe"
RequestExecutionLevel user
InstallDir "$LOCALAPPDATA\Programs\SoNhanKhauThon"
InstallDirRegKey HKCU "${REGKEY}" "InstallLocation"
BrandingText "Giàng Văn Tịch – Ban Xây dựng Đảng xã Y Tý – ĐT, Zalo: 0866047286"

VIProductVersion "4.7.1.0"
VIAddVersionKey /LANG=1066 "ProductName" "Sổ nhân khẩu thôn"
VIAddVersionKey /LANG=1066 "CompanyName" "Giàng Văn Tịch – Đảng ủy xã Y Tý"
VIAddVersionKey /LANG=1066 "FileDescription" "Cài đặt Sổ nhân khẩu thôn – bản dùng thử 30 ngày"
VIAddVersionKey /LANG=1066 "FileVersion" "4.7.1"
VIAddVersionKey /LANG=1066 "ProductVersion" "4.7.1"
VIAddVersionKey /LANG=1066 "LegalCopyright" "© 2026 Giàng Văn Tịch"

!define MUI_ICON "files\UngDung\SoNhanKhau.ico"
!define MUI_UNICON "files\UngDung\SoNhanKhau.ico"
!define MUI_ABORTWARNING
!define MUI_WELCOMEPAGE_TITLE "Cài đặt ${APPNAME} ${VER} – bản dùng thử"
!define MUI_WELCOMEPAGE_TEXT "Ứng dụng quản lý sổ nhân khẩu cấp thôn – xã Y Tý.$\r$\n$\r$\n• Chạy trên máy tính, không cần Internet.$\r$\n• Bản dùng thử 30 ngày, đủ chức năng, không giới hạn số hộ; tính từ lần đầu mở ứng dụng.$\r$\n• Hết 30 ngày: chuyển sang chỉ xem, vẫn xuất được Excel, không mất dữ liệu; nhập mã kích hoạt để dùng tiếp.$\r$\n• Bản trắng: chưa có dữ liệu.$\r$\n• Không cần quyền quản trị.$\r$\n$\r$\nBấm Tiếp để tiếp tục."
!define MUI_FINISHPAGE_TITLE "Cài đặt xong"
!define MUI_FINISHPAGE_TEXT "Bản dùng thử 30 ngày – để dùng lâu dài, liên hệ tác giả xin mã kích hoạt.$\r$\n$\r$\nBiểu tượng “${APPNAME}” đã có trên màn hình nền và trong menu Start; ứng dụng có trong Cài đặt → Ứng dụng.$\r$\n$\r$\nGHIM VÀO TASKBAR, START (làm một lần): Start → All apps → nhấp chuột phải “${APPNAME}” → Pin to taskbar / Pin to Start.$\r$\n$\r$\nHỗ trợ: Giàng Văn Tịch – ĐT, Zalo: 0866047286."
!define MUI_FINISHPAGE_RUN
!define MUI_FINISHPAGE_RUN_TEXT "Mở ${APPNAME}"
!define MUI_FINISHPAGE_RUN_FUNCTION LaunchApp

!insertmacro MUI_PAGE_WELCOME
!insertmacro MUI_PAGE_DIRECTORY
!insertmacro MUI_PAGE_INSTFILES
!insertmacro MUI_PAGE_FINISH
!insertmacro MUI_UNPAGE_CONFIRM
!insertmacro MUI_UNPAGE_INSTFILES
!insertmacro MUI_LANGUAGE "Vietnamese"

Var Br
Var Url

Function FindBrowser
  StrCpy $Br ""
  ${If} ${FileExists} "$PROGRAMFILES64\Google\Chrome\Application\chrome.exe"
    StrCpy $Br "$PROGRAMFILES64\Google\Chrome\Application\chrome.exe"
  ${ElseIf} ${FileExists} "$PROGRAMFILES32\Google\Chrome\Application\chrome.exe"
    StrCpy $Br "$PROGRAMFILES32\Google\Chrome\Application\chrome.exe"
  ${ElseIf} ${FileExists} "$LOCALAPPDATA\Google\Chrome\Application\chrome.exe"
    StrCpy $Br "$LOCALAPPDATA\Google\Chrome\Application\chrome.exe"
  ${ElseIf} ${FileExists} "$PROGRAMFILES32\Microsoft\Edge\Application\msedge.exe"
    StrCpy $Br "$PROGRAMFILES32\Microsoft\Edge\Application\msedge.exe"
  ${ElseIf} ${FileExists} "$PROGRAMFILES64\Microsoft\Edge\Application\msedge.exe"
    StrCpy $Br "$PROGRAMFILES64\Microsoft\Edge\Application\msedge.exe"
  ${EndIf}
  ${WordReplace} "$INSTDIR\UngDung\SoNhanKhau_Thon.html" "\" "/" "+" $0
  StrCpy $Url "file:///$0"
FunctionEnd

!macro MakeLnk LNK
  ${If} $Br != ""
    CreateShortcut "${LNK}" "$Br" '--app="$Url" --start-maximized' "$INSTDIR\UngDung\SoNhanKhau.ico" 0 SW_SHOWNORMAL "" "${APPNAME} – xã Y Tý"
  ${Else}
    CreateShortcut "${LNK}" "$INSTDIR\UngDung\SoNhanKhau_Thon.html" "" "$INSTDIR\UngDung\SoNhanKhau.ico" 0 SW_SHOWNORMAL "" "${APPNAME} – xã Y Tý"
  ${EndIf}
!macroend

Function LaunchApp
  ${If} $Br != ""
    Exec '"$Br" --app="$Url" --start-maximized'
  ${Else}
    ExecShell "open" "$INSTDIR\UngDung\SoNhanKhau_Thon.html"
  ${EndIf}
FunctionEnd

Section "Cài đặt"
  SetShellVarContext current
  SetOutPath "$INSTDIR\UngDung"
  File "files\UngDung\SoNhanKhau_Thon.html"
  File "files\UngDung\SoNhanKhau.ico"
  SetOutPath "$INSTDIR\HuongDan"
  File "files\HuongDan\HuongDanSuDung_SoNhanKhau.docx"
  SetOutPath "$INSTDIR\DuLieu"
  SetOverwrite off
  File "files\DuLieu\MauTrang_NhapLieu.xlsx"
  SetOverwrite on
  CreateDirectory "$INSTDIR\SaoLuu"
  SetOutPath "$INSTDIR"
  File "files\ThongTinTacGia.txt"
  WriteUninstaller "$INSTDIR\GoCaiDat.exe"

  Call FindBrowser
  Delete "$DESKTOP\So nhan khau thon.lnk"
  !insertmacro MakeLnk "$DESKTOP\${APPNAME}.lnk"
  CreateDirectory "$SMPROGRAMS\${APPNAME}"
  !insertmacro MakeLnk "$SMPROGRAMS\${APPNAME}\${APPNAME}.lnk"
  CreateShortcut "$SMPROGRAMS\${APPNAME}\Hướng dẫn sử dụng.lnk" "$INSTDIR\HuongDan\HuongDanSuDung_SoNhanKhau.docx"
  CreateShortcut "$SMPROGRAMS\${APPNAME}\Gỡ cài đặt ${APPNAME}.lnk" "$INSTDIR\GoCaiDat.exe" "" "$INSTDIR\UngDung\SoNhanKhau.ico" 0

  WriteRegStr HKCU "${REGKEY}" "DisplayName" "${APPNAME} – xã Y Tý (dùng thử 30 ngày)"
  WriteRegStr HKCU "${REGKEY}" "DisplayVersion" "${VER}"
  WriteRegStr HKCU "${REGKEY}" "Publisher" "Giàng Văn Tịch – Ban Xây dựng Đảng, Đảng ủy xã Y Tý"
  WriteRegStr HKCU "${REGKEY}" "DisplayIcon" "$INSTDIR\UngDung\SoNhanKhau.ico,0"
  WriteRegStr HKCU "${REGKEY}" "InstallLocation" "$INSTDIR"
  WriteRegStr HKCU "${REGKEY}" "UninstallString" '"$INSTDIR\GoCaiDat.exe"'
  WriteRegStr HKCU "${REGKEY}" "QuietUninstallString" '"$INSTDIR\GoCaiDat.exe" /S'
  WriteRegStr HKCU "${REGKEY}" "HelpTelephone" "0866047286"
  WriteRegDWORD HKCU "${REGKEY}" "NoModify" 1
  WriteRegDWORD HKCU "${REGKEY}" "NoRepair" 1
  ${GetSize} "$INSTDIR" "/S=0K" $0 $1 $2
  IntFmt $0 "0x%08X" $0
  WriteRegDWORD HKCU "${REGKEY}" "EstimatedSize" "$0"
  ${GetTime} "" "L" $0 $1 $2 $3 $4 $5 $6
  WriteRegStr HKCU "${REGKEY}" "InstallDate" "$2$1$0"
SectionEnd

Section "Uninstall"
  SetShellVarContext current
  MessageBox MB_YESNO|MB_ICONQUESTION "Gỡ cài đặt ${APPNAME}?$\r$\n$\r$\nLƯU Ý: Sổ nhân khẩu lưu trong trình duyệt, KHÔNG bị xóa khi gỡ. Nên vào Nhập, xuất dữ liệu → Tải toàn bộ sổ để sao lưu ra Excel trước khi gỡ." /SD IDYES IDYES +2
  Abort
  Delete "$DESKTOP\${APPNAME}.lnk"
  Delete "$DESKTOP\So nhan khau thon.lnk"
  RMDir /r "$SMPROGRAMS\${APPNAME}"
  DeleteRegKey HKCU "${REGKEY}"
  RMDir /r "$INSTDIR\UngDung"
  RMDir /r "$INSTDIR\HuongDan"
  Delete "$INSTDIR\ThongTinTacGia.txt"
  MessageBox MB_YESNO|MB_ICONQUESTION "Xóa luôn các tệp Excel trong thư mục DuLieu, SaoLuu?$\r$\n$INSTDIR$\r$\n$\r$\nChọn Không để giữ lại." /SD IDNO IDNO keep
    RMDir /r "$INSTDIR\DuLieu"
    RMDir /r "$INSTDIR\SaoLuu"
  keep:
  Delete "$INSTDIR\GoCaiDat.exe"
  RMDir "$INSTDIR"
SectionEnd
