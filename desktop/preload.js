// Cầu nối an toàn giữa trang HTML và tiến trình chính (lưu dữ liệu ra tệp trên máy).
const { contextBridge, ipcRenderer } = require('electron');

let gen = 0;   // lượt dữ liệu trang này đã đọc; gửi kèm mỗi lệnh ghi

contextBridge.exposeInMainWorld('snkDesktop', {
  isDesktop: true,
  loadAll: () => { const r = ipcRenderer.sendSync('snk:loadAll'); gen = r.gen; return r.data; },        // đọc toàn bộ dữ liệu đã lưu (đồng bộ, trước khi ứng dụng chạy)
  set: (k, v) => ipcRenderer.send('snk:set', gen, k, v),
  remove: (k) => ipcRenderer.send('snk:remove', gen, k),
  clear: () => ipcRenderer.send('snk:clear', gen),
  sync: (obj) => ipcRenderer.send('snk:sync', gen, obj),          // đối chiếu toàn bộ localStorage
  img: {                                                       // ảnh đại diện, ảnh căn cước (tệp DuLieu\\Anh)
    keys: () => ipcRenderer.invoke('snk:imgKeys'),
    get: (key) => ipcRenderer.invoke('snk:imgGet', key),
    set: (key, v, ten) => ipcRenderer.invoke('snk:imgSet', key, v, ten),
    names: (T) => ipcRenderer.invoke('snk:imgNames', T),        // đặt lại tên tệp theo mã hộ, chủ hộ, họ tên
    del: (key) => ipcRenderer.invoke('snk:imgDel', key)
  },
  gg: {                                                        // chế độ online: đăng nhập và gọi Google Drive qua tiến trình chính
    co: ipcRenderer.sendSync('snk:ggCo'),
    nhap: ipcRenderer.sendSync('snk:ggNhap'),                  // bản thử: được nhập mã ứng dụng Google trong Cài đặt
    ma: (id, khoa) => ipcRenderer.invoke('snk:ggMa', id, khoa),
    vao: (email) => ipcRenderer.invoke('snk:ggVao', email),
    huy: () => ipcRenderer.invoke('snk:ggHuy'),
    thoat: () => ipcRenderer.invoke('snk:ggThoat'),
    goi: (rq) => ipcRenderer.invoke('snk:ggGoi', rq)
  },
  saoLuu: () => ipcRenderer.invoke('snk:saoLuu'),
  info: () => ipcRenderer.sendSync('snk:info')
});
